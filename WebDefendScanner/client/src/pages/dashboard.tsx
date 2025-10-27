import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/useAuth";
import { Shield, AlertTriangle, AlertCircle, Info, Plus, ExternalLink } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { Link } from "wouter";
import type { Scan } from "@shared/schema";
import { formatDistanceToNow } from "date-fns";

const SEVERITY_COLORS = {
  critical: "hsl(var(--chart-4))",
  high: "hsl(var(--chart-5))",
  medium: "hsl(var(--chart-2))",
  low: "hsl(var(--chart-1))",
};

export default function Dashboard() {
  const { user } = useAuth();
  const { data: scans, isLoading } = useQuery<Scan[]>({
    queryKey: ["/api/scans"],
  });

  const stats = {
    totalScans: scans?.length || 0,
    criticalIssues: scans?.reduce((acc, scan) => acc + (scan.criticalCount || 0), 0) || 0,
    highIssues: scans?.reduce((acc, scan) => acc + (scan.highCount || 0), 0) || 0,
    sitesProtected: new Set(scans?.map(s => s.targetUrl)).size || 0,
    lastScan: scans?.[0]?.startedAt,
  };

  const chartData = scans?.slice(0, 5).reverse().map((scan, index) => ({
    name: `Scan ${index + 1}`,
    Critical: scan.criticalCount || 0,
    High: scan.highCount || 0,
    Medium: scan.mediumCount || 0,
    Low: scan.lowCount || 0,
  })) || [];

  const totalVulnerabilities = {
    critical: scans?.reduce((acc, s) => acc + (s.criticalCount || 0), 0) || 0,
    high: scans?.reduce((acc, s) => acc + (s.highCount || 0), 0) || 0,
    medium: scans?.reduce((acc, s) => acc + (s.mediumCount || 0), 0) || 0,
    low: scans?.reduce((acc, s) => acc + (s.lowCount || 0), 0) || 0,
  };

  const pieData = [
    { name: 'Critical', value: totalVulnerabilities.critical, color: SEVERITY_COLORS.critical },
    { name: 'High', value: totalVulnerabilities.high, color: SEVERITY_COLORS.high },
    { name: 'Medium', value: totalVulnerabilities.medium, color: SEVERITY_COLORS.medium },
    { name: 'Low', value: totalVulnerabilities.low, color: SEVERITY_COLORS.low },
  ].filter(item => item.value > 0);

  const getSeverityBadge = (severity: string) => {
    const variants: Record<string, "default" | "destructive" | "secondary"> = {
      critical: "destructive",
      high: "destructive",
      medium: "secondary",
      low: "secondary",
    };
    return (
      <Badge variant={variants[severity] || "default"} className="uppercase text-xs" data-testid={`badge-${severity}`}>
        {severity}
      </Badge>
    );
  };

  const getStatusBadge = (status: string) => {
    const config: Record<string, { variant: "default" | "destructive" | "secondary"; icon: any }> = {
      completed: { variant: "default", icon: Shield },
      scanning: { variant: "secondary", icon: AlertCircle },
      failed: { variant: "destructive", icon: AlertTriangle },
      pending: { variant: "secondary", icon: Info },
    };
    const { variant, icon: Icon } = config[status] || config.pending;
    
    return (
      <Badge variant={variant} className="gap-1" data-testid={`badge-status-${status}`}>
        <Icon className="h-3 w-3" />
        {status}
      </Badge>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-7xl mx-auto py-8 px-6 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold" data-testid="text-dashboard-title">
              Security Dashboard
            </h1>
            <p className="text-muted-foreground mt-1">
              Welcome back, {user?.firstName || user?.email}
            </p>
          </div>
          <Button asChild size="lg" data-testid="button-new-scan">
            <Link href="/scan">
              <Plus className="h-5 w-5 mr-2" />
              New Scan
            </Link>
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card data-testid="card-stat-total-scans">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Scans</CardTitle>
              <Shield className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold" data-testid="text-total-scans">{stats.totalScans}</div>
              <p className="text-xs text-muted-foreground mt-1">
                All time
              </p>
            </CardContent>
          </Card>

          <Card data-testid="card-stat-critical">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Critical Issues</CardTitle>
              <AlertTriangle className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-destructive" data-testid="text-critical-count">{stats.criticalIssues}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Require immediate attention
              </p>
            </CardContent>
          </Card>

          <Card data-testid="card-stat-high">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">High Priority</CardTitle>
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold" data-testid="text-high-count">{stats.highIssues}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Should be addressed soon
              </p>
            </CardContent>
          </Card>

          <Card data-testid="card-stat-sites">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Sites Protected</CardTitle>
              <Shield className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold" data-testid="text-sites-count">{stats.sitesProtected}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {stats.lastScan ? `Last scan ${formatDistanceToNow(new Date(stats.lastScan), { addSuffix: true })}` : 'No scans yet'}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card data-testid="card-chart-history">
            <CardHeader>
              <CardTitle>Recent Scan History</CardTitle>
              <CardDescription>Vulnerabilities detected in your last 5 scans</CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-80 w-full" />
              ) : chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height={320}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis dataKey="name" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '0.375rem',
                      }}
                    />
                    <Legend />
                    <Bar dataKey="Critical" fill={SEVERITY_COLORS.critical} />
                    <Bar dataKey="High" fill={SEVERITY_COLORS.high} />
                    <Bar dataKey="Medium" fill={SEVERITY_COLORS.medium} />
                    <Bar dataKey="Low" fill={SEVERITY_COLORS.low} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-80 flex items-center justify-center text-muted-foreground">
                  No scan data available
                </div>
              )}
            </CardContent>
          </Card>

          <Card data-testid="card-chart-distribution">
            <CardHeader>
              <CardTitle>Vulnerability Distribution</CardTitle>
              <CardDescription>Total vulnerabilities by severity level</CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-80 w-full" />
              ) : pieData.length > 0 ? (
                <ResponsiveContainer width="100%" height={320}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '0.375rem',
                      }}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-80 flex items-center justify-center text-muted-foreground">
                  No vulnerability data available
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Recent Scans */}
        <Card data-testid="card-recent-scans">
          <CardHeader>
            <CardTitle>Recent Scans</CardTitle>
            <CardDescription>Your latest security scans</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-20 w-full" />
                ))}
              </div>
            ) : scans && scans.length > 0 ? (
              <div className="space-y-4">
                {scans.slice(0, 10).map((scan) => (
                  <div
                    key={scan.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-lg border hover-elevate"
                    data-testid={`scan-item-${scan.id}`}
                  >
                    <div className="flex-1 min-w-0 space-y-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <code className="text-sm font-mono font-medium truncate" data-testid={`text-url-${scan.id}`}>
                          {scan.targetUrl}
                        </code>
                        {getStatusBadge(scan.status)}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
                        <span data-testid={`text-date-${scan.id}`}>
                          {formatDistanceToNow(new Date(scan.startedAt!), { addSuffix: true })}
                        </span>
                        {scan.status === 'completed' && (
                          <span className="flex items-center gap-2">
                            <span data-testid={`text-vulnerabilities-${scan.id}`}>
                              {scan.totalVulnerabilities} vulnerabilities
                            </span>
                            {scan.criticalCount! > 0 && (
                              <Badge variant="destructive" className="text-xs">
                                {scan.criticalCount} critical
                              </Badge>
                            )}
                          </span>
                        )}
                      </div>
                    </div>
                    {scan.status === 'completed' && (
                      <Button variant="outline" size="sm" asChild data-testid={`button-view-${scan.id}`}>
                        <Link href={`/results/${scan.id}`}>
                          View Results
                          <ExternalLink className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 space-y-4">
                <Shield className="h-12 w-12 text-muted-foreground mx-auto" />
                <div className="space-y-2">
                  <p className="text-lg font-medium">No scans yet</p>
                  <p className="text-sm text-muted-foreground">Start your first security scan to protect your website</p>
                </div>
                <Button asChild data-testid="button-first-scan">
                  <Link href="/scan">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Your First Scan
                  </Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
