// Vulnerability scanner service
import https from 'https';
import http from 'http';
import { URL } from 'url';

export interface VulnerabilityResult {
  type: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  description: string;
  recommendation: string;
  affectedUrl?: string;
}

export class SecurityScanner {
  private async fetchHeaders(targetUrl: string): Promise<{ headers: any; statusCode?: number; error?: string }> {
    try {
      const url = new URL(targetUrl);
      const protocol = url.protocol === 'https:' ? https : http;
      
      return new Promise((resolve) => {
        const req = protocol.get(targetUrl, { timeout: 10000 }, (res) => {
          resolve({
            headers: res.headers,
            statusCode: res.statusCode,
          });
          res.resume(); // Consume response data to free up memory
        });
        
        req.on('error', (error) => {
          resolve({ headers: {}, error: error.message });
        });
        
        req.on('timeout', () => {
          req.destroy();
          resolve({ headers: {}, error: 'Request timeout' });
        });
      });
    } catch (error: any) {
      return { headers: {}, error: error.message };
    }
  }

  async scanWebsite(targetUrl: string): Promise<VulnerabilityResult[]> {
    const vulnerabilities: VulnerabilityResult[] = [];
    
    // Fetch headers for analysis
    const { headers, statusCode, error } = await this.fetchHeaders(targetUrl);
    
    if (error) {
      vulnerabilities.push({
        type: 'connection-error',
        severity: 'high',
        title: 'Connection Failed',
        description: `Unable to connect to the target website: ${error}`,
        recommendation: 'Ensure the website URL is correct and the server is accessible. Check if the website is online and not blocking automated requests.',
        affectedUrl: targetUrl,
      });
      return vulnerabilities;
    }

    // Check for security headers
    const securityHeaders = this.checkSecurityHeaders(headers, targetUrl);
    vulnerabilities.push(...securityHeaders);

    // Check SSL/TLS
    if (targetUrl.startsWith('http://')) {
      vulnerabilities.push({
        type: 'insecure-protocol',
        severity: 'critical',
        title: 'Insecure HTTP Protocol',
        description: 'The website is using HTTP instead of HTTPS, which means all data transmitted is unencrypted and can be intercepted by attackers.',
        recommendation: 'Implement HTTPS by obtaining an SSL/TLS certificate from a trusted Certificate Authority (e.g., Let\'s Encrypt). Configure your web server to redirect all HTTP traffic to HTTPS.',
        affectedUrl: targetUrl,
      });
    }

    // Check for common misconfigurations
    const misconfigurations = this.checkMisconfigurations(headers, targetUrl);
    vulnerabilities.push(...misconfigurations);

    return vulnerabilities;
  }

  private checkSecurityHeaders(headers: any, targetUrl: string): VulnerabilityResult[] {
    const vulnerabilities: VulnerabilityResult[] = [];

    // Check for missing Strict-Transport-Security
    if (!headers['strict-transport-security']) {
      vulnerabilities.push({
        type: 'missing-hsts',
        severity: 'high',
        title: 'Missing Strict-Transport-Security Header',
        description: 'The HTTP Strict-Transport-Security (HSTS) header is not set. This header forces browsers to use HTTPS connections, preventing protocol downgrade attacks.',
        recommendation: 'Add the following header to your web server configuration: Strict-Transport-Security: max-age=31536000; includeSubDomains; preload',
        affectedUrl: targetUrl,
      });
    }

    // Check for missing X-Frame-Options
    if (!headers['x-frame-options']) {
      vulnerabilities.push({
        type: 'missing-x-frame-options',
        severity: 'medium',
        title: 'Missing X-Frame-Options Header',
        description: 'The X-Frame-Options header is not set, making the site vulnerable to clickjacking attacks where malicious sites can embed your pages in iframes.',
        recommendation: 'Add the X-Frame-Options header with value "DENY" or "SAMEORIGIN" to prevent your site from being embedded in iframes on other domains.',
        affectedUrl: targetUrl,
      });
    }

    // Check for missing Content-Security-Policy
    if (!headers['content-security-policy']) {
      vulnerabilities.push({
        type: 'missing-csp',
        severity: 'high',
        title: 'Missing Content-Security-Policy Header',
        description: 'No Content Security Policy (CSP) is configured. CSP helps prevent Cross-Site Scripting (XSS) and other code injection attacks by controlling which resources can be loaded.',
        recommendation: 'Implement a Content-Security-Policy header that restricts resource loading. Start with a restrictive policy like: Content-Security-Policy: default-src \'self\'; script-src \'self\'; object-src \'none\'',
        affectedUrl: targetUrl,
      });
    }

    // Check for missing X-Content-Type-Options
    if (!headers['x-content-type-options']) {
      vulnerabilities.push({
        type: 'missing-x-content-type-options',
        severity: 'medium',
        title: 'Missing X-Content-Type-Options Header',
        description: 'The X-Content-Type-Options header is not set. This allows browsers to MIME-sniff content, potentially executing malicious files.',
        recommendation: 'Add the header X-Content-Type-Options: nosniff to prevent browsers from MIME-sniffing responses.',
        affectedUrl: targetUrl,
      });
    }

    // Check for missing Referrer-Policy
    if (!headers['referrer-policy']) {
      vulnerabilities.push({
        type: 'missing-referrer-policy',
        severity: 'low',
        title: 'Missing Referrer-Policy Header',
        description: 'No Referrer-Policy is set, which may leak sensitive information in the referrer header when users navigate to other sites.',
        recommendation: 'Set a Referrer-Policy header such as "no-referrer" or "strict-origin-when-cross-origin" to control what referrer information is sent.',
        affectedUrl: targetUrl,
      });
    }

    // Check for missing Permissions-Policy
    if (!headers['permissions-policy'] && !headers['feature-policy']) {
      vulnerabilities.push({
        type: 'missing-permissions-policy',
        severity: 'low',
        title: 'Missing Permissions-Policy Header',
        description: 'The Permissions-Policy (formerly Feature-Policy) header is not configured, which allows potentially dangerous browser features to be used without restriction.',
        recommendation: 'Implement a Permissions-Policy header to control which browser features can be used: Permissions-Policy: geolocation=(), microphone=(), camera=()',
        affectedUrl: targetUrl,
      });
    }

    return vulnerabilities;
  }

  private checkMisconfigurations(headers: any, targetUrl: string): VulnerabilityResult[] {
    const vulnerabilities: VulnerabilityResult[] = [];

    // Check for server header disclosure
    if (headers['server']) {
      vulnerabilities.push({
        type: 'server-disclosure',
        severity: 'low',
        title: 'Server Version Disclosure',
        description: `The server header reveals server information: "${headers['server']}". This information can help attackers identify known vulnerabilities in your server software.`,
        recommendation: 'Remove or obfuscate the Server header to avoid disclosing server technology and version information. Configure your web server to suppress this header.',
        affectedUrl: targetUrl,
      });
    }

    // Check for X-Powered-By header disclosure
    if (headers['x-powered-by']) {
      vulnerabilities.push({
        type: 'technology-disclosure',
        severity: 'low',
        title: 'Technology Stack Disclosure',
        description: `The X-Powered-By header reveals technology information: "${headers['x-powered-by']}". This helps attackers target specific vulnerabilities.`,
        recommendation: 'Remove the X-Powered-By header from your server configuration to avoid disclosing your technology stack.',
        affectedUrl: targetUrl,
      });
    }

    // Check for weak/missing cache control on sensitive endpoints
    if (targetUrl.includes('/api/') || targetUrl.includes('/admin')) {
      if (!headers['cache-control'] || !headers['cache-control'].includes('no-store')) {
        vulnerabilities.push({
          type: 'cache-misconfiguration',
          severity: 'medium',
          title: 'Insufficient Cache Control',
          description: 'Sensitive endpoints may not have proper cache control headers, potentially allowing browsers or proxies to cache sensitive data.',
          recommendation: 'Set Cache-Control: no-store, no-cache, must-revalidate for sensitive endpoints to prevent caching of sensitive information.',
          affectedUrl: targetUrl,
        });
      }
    }

    return vulnerabilities;
  }
}
