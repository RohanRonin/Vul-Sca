// Database storage implementation - referencing javascript_database and javascript_log_in_with_replit blueprints
import {
  users,
  scans,
  vulnerabilities,
  type User,
  type UpsertUser,
  type Scan,
  type InsertScan,
  type Vulnerability,
  type InsertVulnerability,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Scan operations
  createScan(userId: string, scanData: InsertScan): Promise<Scan>;
  getScan(id: string): Promise<Scan | undefined>;
  getUserScans(userId: string): Promise<Scan[]>;
  updateScan(id: string, updates: Partial<Scan>): Promise<Scan>;
  
  // Vulnerability operations
  createVulnerability(vulnData: InsertVulnerability): Promise<Vulnerability>;
  createVulnerabilities(vulnData: InsertVulnerability[]): Promise<Vulnerability[]>;
  getScanVulnerabilities(scanId: string): Promise<Vulnerability[]>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Scan operations
  async createScan(userId: string, scanData: InsertScan): Promise<Scan> {
    const [scan] = await db
      .insert(scans)
      .values({
        userId,
        targetUrl: scanData.targetUrl,
        status: 'pending',
      })
      .returning();
    return scan;
  }

  async getScan(id: string): Promise<Scan | undefined> {
    const [scan] = await db.select().from(scans).where(eq(scans.id, id));
    return scan;
  }

  async getUserScans(userId: string): Promise<Scan[]> {
    return await db
      .select()
      .from(scans)
      .where(eq(scans.userId, userId))
      .orderBy(desc(scans.startedAt));
  }

  async updateScan(id: string, updates: Partial<Scan>): Promise<Scan> {
    const [scan] = await db
      .update(scans)
      .set(updates)
      .where(eq(scans.id, id))
      .returning();
    return scan;
  }

  // Vulnerability operations
  async createVulnerability(vulnData: InsertVulnerability): Promise<Vulnerability> {
    const [vuln] = await db
      .insert(vulnerabilities)
      .values(vulnData)
      .returning();
    return vuln;
  }

  async createVulnerabilities(vulnData: InsertVulnerability[]): Promise<Vulnerability[]> {
    if (vulnData.length === 0) return [];
    return await db
      .insert(vulnerabilities)
      .values(vulnData)
      .returning();
  }

  async getScanVulnerabilities(scanId: string): Promise<Vulnerability[]> {
    return await db
      .select()
      .from(vulnerabilities)
      .where(eq(vulnerabilities.scanId, scanId))
      .orderBy(desc(vulnerabilities.detectedAt));
  }
}

export const storage = new DatabaseStorage();
