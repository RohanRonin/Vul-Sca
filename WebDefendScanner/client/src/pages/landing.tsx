import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Zap, BarChart3, AlertTriangle, Check, ArrowRight } from "lucide-react";
import heroImage from "@assets/generated_images/Cybersecurity_network_hero_image_c2b28ce0.png";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">WebDefend</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              How It Works
            </a>
            <a href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Pricing
            </a>
          </nav>
          <Button asChild data-testid="button-login">
            <a href="/api/login">Get Started</a>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/75 to-background" />
        </div>
        
        <div className="container relative z-10 px-6 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <Badge className="mx-auto" variant="secondary" data-testid="badge-hero">
              Trusted by Security Professionals
            </Badge>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              Protect Your Website from{" "}
              <span className="text-primary">Security Threats</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              Automated vulnerability scanning for OWASP Top 10, malware detection, and expert remediation recommendations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="text-lg px-8 py-6" asChild data-testid="button-start-scanning">
                <a href="/api/login">
                  Start Scanning Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 backdrop-blur-sm" asChild data-testid="button-view-demo">
                <a href="#how-it-works">See How It Works</a>
              </Button>
            </div>
            <div className="flex flex-wrap gap-6 justify-center items-center text-sm text-muted-foreground pt-8">
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-primary" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-primary" />
                <span>7-day free trial</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-primary" />
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-muted/30">
        <div className="container px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Comprehensive Security Scanning
            </h2>
            <p className="text-lg text-muted-foreground">
              Detect vulnerabilities before attackers do with our advanced scanning engine
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card className="border-2" data-testid="card-feature-owasp">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>OWASP Top 10 Detection</CardTitle>
                <CardDescription>
                  Automatically scan for SQL injection, XSS, CSRF, and other critical vulnerabilities
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2" data-testid="card-feature-realtime">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Real-time Monitoring</CardTitle>
                <CardDescription>
                  Get instant alerts when new vulnerabilities are detected on your websites
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2" data-testid="card-feature-analytics">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <BarChart3 className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Security Analytics</CardTitle>
                <CardDescription>
                  Visualize security trends and track improvements over time with detailed reports
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2" data-testid="card-feature-headers">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <AlertTriangle className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Security Headers Check</CardTitle>
                <CardDescription>
                  Ensure your site has proper security headers like CSP, HSTS, and X-Frame-Options
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2" data-testid="card-feature-ssl">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>SSL/TLS Analysis</CardTitle>
                <CardDescription>
                  Validate SSL certificates and identify encryption weaknesses
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2" data-testid="card-feature-recommendations">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <BarChart3 className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Fix Recommendations</CardTitle>
                <CardDescription>
                  Get expert guidance on how to remediate each detected vulnerability
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20">
        <div className="container px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Simple 4-Step Process
            </h2>
            <p className="text-lg text-muted-foreground">
              From scan to fix in minutes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              { step: 1, title: "Enter URL", desc: "Simply paste your website URL" },
              { step: 2, title: "Scan", desc: "Our engine analyzes your site" },
              { step: 3, title: "Review", desc: "Get detailed vulnerability report" },
              { step: 4, title: "Fix", desc: "Apply recommended solutions" },
            ].map((item) => (
              <div key={item.step} className="text-center space-y-4" data-testid={`step-${item.step}`}>
                <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-muted/30">
        <div className="container px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-lg text-muted-foreground">
              Choose the plan that fits your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {/* Free Trial */}
            <Card data-testid="pricing-free">
              <CardHeader className="space-y-4">
                <CardTitle className="text-2xl">Free Trial</CardTitle>
                <div>
                  <span className="text-4xl font-bold">₹0</span>
                  <span className="text-muted-foreground">/7 days</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">1 website</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">Basic OWASP scan</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">Email support</span>
                  </li>
                </ul>
                <Button className="w-full" variant="outline" asChild data-testid="button-trial">
                  <a href="/api/login">Start Free Trial</a>
                </Button>
              </CardContent>
            </Card>

            {/* Basic */}
            <Card data-testid="pricing-basic">
              <CardHeader className="space-y-4">
                <CardTitle className="text-2xl">Basic</CardTitle>
                <div>
                  <span className="text-4xl font-bold">₹799</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">1 website</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">Weekly scans</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">Basic report</span>
                  </li>
                </ul>
                <Button className="w-full" variant="outline" asChild data-testid="button-basic">
                  <a href="/api/login">Get Started</a>
                </Button>
              </CardContent>
            </Card>

            {/* Pro - Featured */}
            <Card className="border-primary border-2 relative" data-testid="pricing-pro">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
              </div>
              <CardHeader className="space-y-4">
                <CardTitle className="text-2xl">Pro</CardTitle>
                <div>
                  <span className="text-4xl font-bold">₹1,999</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">3 websites</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">Daily scans</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">Malware detection</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">PDF reports</span>
                  </li>
                </ul>
                <Button className="w-full" asChild data-testid="button-pro">
                  <a href="/api/login">Get Started</a>
                </Button>
              </CardContent>
            </Card>

            {/* Enterprise */}
            <Card data-testid="pricing-enterprise">
              <CardHeader className="space-y-4">
                <CardTitle className="text-2xl">Enterprise</CardTitle>
                <div>
                  <span className="text-4xl font-bold">Custom</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">10+ websites</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">API access</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">Compliance reports</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">24/7 support</span>
                  </li>
                </ul>
                <Button className="w-full" variant="outline" asChild data-testid="button-enterprise">
                  <a href="/api/login">Contact Sales</a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12">
        <div className="container px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              <span className="font-semibold">WebDefend</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 WebDefend. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
