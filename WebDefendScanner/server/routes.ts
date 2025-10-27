// API routes - referencing javascript_log_in_with_replit blueprint
import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertScanSchema } from "@shared/schema";
import { SecurityScanner } from "./scanner";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Scan routes
  app.get("/api/scans", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const scans = await storage.getUserScans(userId);
      res.json(scans);
    } catch (error) {
      console.error("Error fetching scans:", error);
      res.status(500).json({ message: "Failed to fetch scans" });
    }
  });

  app.get("/api/scans/:id", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const scan = await storage.getScan(req.params.id);
      
      if (!scan) {
        return res.status(404).json({ message: "Scan not found" });
      }
      
      if (scan.userId !== userId) {
        return res.status(403).json({ message: "Access denied" });
      }
      
      res.json(scan);
    } catch (error) {
      console.error("Error fetching scan:", error);
      res.status(500).json({ message: "Failed to fetch scan" });
    }
  });

  app.post("/api/scans", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validatedData = insertScanSchema.parse(req.body);
      
      // Create scan
      const scan = await storage.createScan(userId, validatedData);
      
      // Start scanning in the background
      performScan(scan.id, validatedData.targetUrl).catch(error => {
        console.error(`Scan ${scan.id} failed:`, error);
        storage.updateScan(scan.id, { 
          status: 'failed',
          completedAt: new Date(),
        });
      });
      
      res.json(scan);
    } catch (error: any) {
      console.error("Error creating scan:", error);
      res.status(400).json({ message: error.message || "Failed to create scan" });
    }
  });

  app.get("/api/scans/:id/vulnerabilities", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const scan = await storage.getScan(req.params.id);
      
      if (!scan) {
        return res.status(404).json({ message: "Scan not found" });
      }
      
      if (scan.userId !== userId) {
        return res.status(403).json({ message: "Access denied" });
      }
      
      const vulnerabilities = await storage.getScanVulnerabilities(scan.id);
      res.json(vulnerabilities);
    } catch (error) {
      console.error("Error fetching vulnerabilities:", error);
      res.status(500).json({ message: "Failed to fetch vulnerabilities" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

// Background scan function
async function performScan(scanId: string, targetUrl: string) {
  try {
    // Update scan status to scanning
    await storage.updateScan(scanId, { 
      status: 'scanning',
      startedAt: new Date(),
    });
    
    // Perform the security scan
    const scanner = new SecurityScanner();
    const vulnerabilities = await scanner.scanWebsite(targetUrl);
    
    // Count vulnerabilities by severity
    const counts = {
      critical: vulnerabilities.filter(v => v.severity === 'critical').length,
      high: vulnerabilities.filter(v => v.severity === 'high').length,
      medium: vulnerabilities.filter(v => v.severity === 'medium').length,
      low: vulnerabilities.filter(v => v.severity === 'low').length,
    };
    
    // Save vulnerabilities to database
    if (vulnerabilities.length > 0) {
      await storage.createVulnerabilities(
        vulnerabilities.map(v => ({
          scanId,
          type: v.type,
          severity: v.severity,
          title: v.title,
          description: v.description,
          recommendation: v.recommendation,
          affectedUrl: v.affectedUrl,
        }))
      );
    }
    
    // Update scan as completed
    await storage.updateScan(scanId, {
      status: 'completed',
      totalVulnerabilities: vulnerabilities.length,
      criticalCount: counts.critical,
      highCount: counts.high,
      mediumCount: counts.medium,
      lowCount: counts.low,
      completedAt: new Date(),
    });
    
    console.log(`Scan ${scanId} completed: ${vulnerabilities.length} vulnerabilities found`);
  } catch (error) {
    console.error(`Scan ${scanId} failed:`, error);
    await storage.updateScan(scanId, { 
      status: 'failed',
      completedAt: new Date(),
    });
    throw error;
  }
}
