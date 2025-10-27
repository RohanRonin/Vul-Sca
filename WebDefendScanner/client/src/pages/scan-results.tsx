import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Shield, ArrowLeft, Download, AlertTriangle, AlertCircle, Info, CheckCircle, ExternalLink } from "lucide-react";
import type { Scan, Vulnerability } from "@shared/schema";
import { formatDistanceToNow, format } from "date-fns";

export default function ScanResults() {
  const { id } = useParams<{ id: string }>();
  
  const { data: scan, isLoading: scanLoading } = useQuery<Scan>({
    queryKey: ["/api/scans", id],
    enabled: !!id,
  });

  const { data: vulnerabilities, isLoading: vulnLoading } = useQuery<Vulnerability[]>({
    queryKey: ["/api/scans", id, "vulnerabilities"],
    enabled: !!id && scan?.status === 'completed',
  });

  const isLoading = scanLoading || vulnLoading;

  const getSeverityIcon = (severity: string) => {
    const icons = {
      critical: AlertTriangle,
      high: AlertCircle,
      medium: Info,
      low: CheckCircle,
    };
    return icons[severity as keyof typeof icons] || Info;
  };

  const getSeverityColor = (severity: string) => {
    const colors = {
      critical: "text-destructive",
      high: "text-orange-500",
      medium: "text-yellow-600",
      low: "text-blue-500",
    };
    return colors[severity as keyof typeof colors] || "text-muted-foreground";
  };

  const getSeverityBadge = (severity: string) => {
    const variants: Record<string, "default" | "destructive" | "secondary"> = {
      critical: "destructive",
      high: "destructive",
      medium: "secondary",
      low: "secondary",
    };
    return (
      <Badge variant={variants[severity] || "default"} className="uppercase text-xs" data-testid={`badge-severity-${severity}`}>
        {severity}
      </Badge>
    );
  };

  const handleDownloadReport = () => {
    if (!scan || !vulnerabilities) return;
    
    const report = {
      scan: {
        url: scan.targetUrl,
        date: scan.startedAt,
        totalVulnerabilities: scan.totalVulnerabilities,
      },
      summary: {
        critical: scan.criticalCount,
        high: scan.highCount,
        medium: scan.mediumCount,
        low: scan.lowCount,
      },
      vulnerabilities: vulnerabilities.map(v => ({
        type: v.type,
        severity: v.severity,
        title: v.title,
        description: v.description,
        recommendation: v.recommendation,
      })),
    };

    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `webdefend-scan-${scan.id}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container max-w-7xl mx-auto py-8 px-6 space-y-8">
          <Skeleton className="h-12 w-64" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-32" />
            ))}
          </div>
          <Skeleton className="h-96" />
        </div>
      </div>
    );
  }

  if (!scan) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Scan Not Found</CardTitle>
            <CardDescription>The scan you're looking for doesn't exist.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Dashboard
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const groupedVulnerabilities = {
    critical: vulnerabilities?.filter(v => v.severity === 'critical') || [],
    high: vulnerabilities?.filter(v => v.severity === 'high') || [],
    medium: vulnerabilities?.filter(v => v.severity === 'medium') || [],
    low: vulnerabilities?.filter(v => v.severity === 'low') || [],
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-7xl mx-auto py-8 px-6 space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <Button variant="ghost" asChild data-testid="button-back">
            <Link href="/">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Link>
          </Button>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="space-y-1">
              <h1 className="text-3xl md:text-4xl font-bold" data-testid="text-results-title">
                Scan Results
              </h1>
              <div className="flex items-center gap-2 flex-wrap">
                <code className="text-sm font-mono text-muted-foreground" data-testid="text-target-url">
                  {scan.targetUrl}
                </code>
                <span className="text-sm text-muted-foreground">•</span>
                <span className="text-sm text-muted-foreground" data-testid="text-scan-date">
                  {scan.startedAt && formatDistanceToNow(new Date(scan.startedAt), { addSuffix: true })}
                </span>
              </div>
            </div>
            {scan.status === 'completed' && (
              <Button onClick={handleDownloadReport} variant="outline" data-testid="button-download">
                <Download className="mr-2 h-4 w-4" />
                Download Report
              </Button>
            )}
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-l-4 border-l-destructive" data-testid="card-summary-critical">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Critical</CardTitle>
              <AlertTriangle className="h-5 w-5 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-destructive" data-testid="text-critical-total">
                {scan.criticalCount || 0}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Immediate action required
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-orange-500" data-testid="card-summary-high">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">High</CardTitle>
              <AlertCircle className="h-5 w-5 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-500" data-testid="text-high-total">
                {scan.highCount || 0}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Should be addressed soon
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-yellow-600" data-testid="card-summary-medium">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Medium</CardTitle>
              <Info className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600" data-testid="text-medium-total">
                {scan.mediumCount || 0}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Address when possible
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-500" data-testid="card-summary-low">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Low</CardTitle>
              <CheckCircle className="h-5 w-5 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-500" data-testid="text-low-total">
                {scan.lowCount || 0}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Minor improvements
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Results */}
        {scan.status === 'completed' && vulnerabilities && vulnerabilities.length > 0 ? (
          <div className="space-y-6">
            {['critical', 'high', 'medium', 'low'].map((severity) => {
              const vulns = groupedVulnerabilities[severity as keyof typeof groupedVulnerabilities];
              if (vulns.length === 0) return null;

              const Icon = getSeverityIcon(severity);
              const colorClass = getSeverityColor(severity);

              return (
                <Card key={severity} data-testid={`card-vulnerabilities-${severity}`}>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <Icon className={`h-6 w-6 ${colorClass}`} />
                      <div className="flex-1">
                        <CardTitle className="capitalize">{severity} Priority Vulnerabilities</CardTitle>
                        <CardDescription>{vulns.length} issue(s) detected</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="multiple" className="space-y-4">
                      {vulns.map((vuln, index) => (
                        <AccordionItem
                          key={vuln.id}
                          value={vuln.id}
                          className="border rounded-lg px-4"
                          data-testid={`vulnerability-${vuln.id}`}
                        >
                          <AccordionTrigger className="hover:no-underline">
                            <div className="flex items-start gap-3 text-left flex-1">
                              <Icon className={`h-5 w-5 mt-0.5 shrink-0 ${colorClass}`} />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 flex-wrap mb-1">
                                  <h4 className="font-semibold" data-testid={`text-vuln-title-${vuln.id}`}>
                                    {vuln.title}
                                  </h4>
                                  {getSeverityBadge(vuln.severity)}
                                </div>
                                <p className="text-sm text-muted-foreground font-mono">
                                  {vuln.type}
                                </p>
                              </div>
                            </div>
                          </AccordionTrigger>
                          <AccordionContent className="space-y-4 pt-4">
                            <div>
                              <h5 className="font-semibold mb-2">Description</h5>
                              <p className="text-sm text-muted-foreground" data-testid={`text-vuln-description-${vuln.id}`}>
                                {vuln.description}
                              </p>
                            </div>
                            
                            {vuln.affectedUrl && (
                              <div>
                                <h5 className="font-semibold mb-2">Affected Resource</h5>
                                <code className="text-sm bg-muted px-2 py-1 rounded block break-all">
                                  {vuln.affectedUrl}
                                </code>
                              </div>
                            )}

                            <div className="bg-muted/50 p-4 rounded-lg border-l-4 border-l-primary">
                              <div className="flex items-start gap-2 mb-2">
                                <Shield className="h-5 w-5 text-primary mt-0.5" />
                                <h5 className="font-semibold">Recommended Fix</h5>
                              </div>
                              <p className="text-sm" data-testid={`text-vuln-recommendation-${vuln.id}`}>
                                {vuln.recommendation}
                              </p>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : scan.status === 'completed' && (!vulnerabilities || vulnerabilities.length === 0) ? (
          <Card data-testid="card-no-vulnerabilities">
            <CardContent className="py-12 text-center space-y-4">
              <Shield className="h-16 w-16 text-primary mx-auto" />
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">No Vulnerabilities Found!</h3>
                <p className="text-muted-foreground">
                  Great news! Your website passed all security checks.
                </p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card data-testid="card-scan-in-progress">
            <CardContent className="py-12 text-center space-y-4">
              <AlertCircle className="h-16 w-16 text-muted-foreground mx-auto" />
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">Scan {scan.status}</h3>
                <p className="text-muted-foreground">
                  {scan.status === 'scanning' ? 'Your security scan is in progress. This may take a few minutes.' : 
                   scan.status === 'failed' ? 'The scan encountered an error. Please try again.' :
                   'Scan is pending.'}
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
