import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Shield, ArrowLeft, Loader2 } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertScanSchema, type InsertScan } from "@shared/schema";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function Scan() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();

  const form = useForm<InsertScan>({
    resolver: zodResolver(insertScanSchema),
    defaultValues: {
      targetUrl: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: InsertScan) => {
      return await apiRequest("POST", "/api/scans", data);
    },
    onSuccess: (scan) => {
      toast({
        title: "Scan started!",
        description: "Your security scan is now in progress.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/scans"] });
      setLocation("/");
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Failed to start scan",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertScan) => {
    mutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-4xl mx-auto py-8 px-6 space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <Button variant="ghost" asChild data-testid="button-back">
            <Link href="/">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold" data-testid="text-scan-title">
              New Security Scan
            </h1>
            <p className="text-muted-foreground mt-1">
              Enter a website URL to begin vulnerability scanning
            </p>
          </div>
        </div>

        {/* Scan Form */}
        <Card className="border-2" data-testid="card-scan-form">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-2xl">Start Security Scan</CardTitle>
                <CardDescription>
                  We'll analyze your website for OWASP Top 10 vulnerabilities, security headers, and SSL configuration
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="targetUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Website URL</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="https://example.com"
                          {...field}
                          disabled={mutation.isPending}
                          data-testid="input-url"
                          className="text-base font-mono h-12"
                        />
                      </FormControl>
                      <FormDescription>
                        Enter the full URL including https:// or http://
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  size="lg"
                  disabled={mutation.isPending}
                  className="w-full"
                  data-testid="button-submit-scan"
                >
                  {mutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Starting Scan...
                    </>
                  ) : (
                    <>
                      <Shield className="mr-2 h-5 w-5" />
                      Start Security Scan
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card data-testid="card-info-checks">
            <CardHeader className="space-y-1">
              <CardTitle className="text-base">Security Checks</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <ul className="space-y-2">
                <li>• OWASP Top 10 vulnerabilities</li>
                <li>• Security headers analysis</li>
                <li>• SSL/TLS configuration</li>
                <li>• Common misconfigurations</li>
              </ul>
            </CardContent>
          </Card>

          <Card data-testid="card-info-time">
            <CardHeader className="space-y-1">
              <CardTitle className="text-base">Scan Duration</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <p>Most scans complete in 30-60 seconds. Complex sites may take up to 5 minutes.</p>
            </CardContent>
          </Card>

          <Card data-testid="card-info-privacy">
            <CardHeader className="space-y-1">
              <CardTitle className="text-base">Privacy & Safety</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <p>We perform read-only scans. Your website content and data are never modified or stored.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
