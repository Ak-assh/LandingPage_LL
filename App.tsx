import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { VideoModal } from './components/VideoModal';
import { FeatureCard } from './components/FeatureCard';
import { KPIPill } from './components/KPIPill';
import { ROICalculator } from './components/ROICalculator';
import { TimelineStep } from './components/TimelineStep';
import { Button } from './components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './components/ui/accordion';
import { Input } from './components/ui/input';
import { Label } from './components/ui/label';
import { Textarea } from './components/ui/textarea';
import { 
  Play, 
  Upload, 
  Database, 
  Brain, 
  Bot, 
  BarChart, 
  CheckCircle, 
  Shield, 
  Eye, 
  FileCheck, 
  AlertTriangle,
  Users,
  Clock,
  TrendingUp,
  Mail,
  Phone,
  MapPin
} from 'lucide-react';

const translations = {
  en: {
    heroTitle: "Logic Leap AI: Covers all kinds of workflows, not just invoices or finance.",
    heroSubtitle: "Hit ≥60% STP in 2 weeks. 12-field extraction ≥95% accuracy. Full audit trail.",
    primaryCTA: "Get the 10-day rollout",
    secondaryCTA: "Watch 90-sec demo",
    // ... add more translations as needed
  },
  hi: {
    heroTitle: "एपी ऑटोमेशन को-पायलट: इनवॉइस से ईआरपी तक मिनटों में।",
    heroSubtitle: "2 सप्ताह में ≥60% STP हासिल करें। 12-फील्ड एक्सट्रैक्शन ≥95% सटीकता। पूरा ऑडिट ट्रेल।",
    primaryCTA: "10-दिन का रोलआउट प्राप्त करें",
    secondaryCTA: "90-सेकंड डेमो देखें",
  }
  // Add more language translations as needed
};

export default function App() {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  // Auto-detect language based on browser/region
  useEffect(() => {
    const detectLanguage = () => {
      const browserLang = navigator.language.split('-')[0];
      const supportedLanguages = ['en', 'hi', 'es', 'fr', 'de', 'zh', 'ja'];
      
      if (supportedLanguages.includes(browserLang)) {
        setCurrentLanguage(browserLang);
      }
    };
    
    detectLanguage();
  }, []);

  const t = translations[currentLanguage as keyof typeof translations] || translations.en;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header 
        currentLanguage={currentLanguage} 
        onLanguageChange={setCurrentLanguage}
      />

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 bg-dark-gradient overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(rgba(37, 99, 235, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(37, 99, 235, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}></div>
        </div>

        <div className="container relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-surface leading-tight">
                  {t.heroTitle}
                </h1>
                <p className="text-xl text-surface/80 leading-relaxed">
                  {t.heroSubtitle}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-surface">
                  {t.primaryCTA}
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="bg-transparent border-surface/20 text-surface hover:bg-surface/10"
                  onClick={() => setIsVideoModalOpen(true)}
                >
                  <Play className="w-5 h-5 mr-2" />
                  {t.secondaryCTA}
                </Button>
              </div>

              <div className="flex flex-wrap gap-4">
                <KPIPill value="≥60%" label="STP" variant="success" />
                <KPIPill value="≥95%" label="12 fields" variant="accent" />
                <KPIPill value="3" label="intents live" variant="warning" />
                <KPIPill value="100%" label="audit" variant="success" />
              </div>
            </div>

            {/* Illustration */}
            <div className="relative">
              <Card className="bg-surface/10 border-surface/20 backdrop-blur-sm">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <div className="flex items-center space-x-3 p-4 bg-surface/5 rounded-lg">
                      <Upload className="w-6 h-6 text-accent" />
                      <span className="text-surface">Invoice → Extraction</span>
                      <Badge className="bg-success/20 text-success">95% confidence</Badge>
                    </div>
                    
                    <div className="flex items-center space-x-3 p-4 bg-surface/5 rounded-lg">
                      <Brain className="w-6 h-6 text-accent" />
                      <span className="text-surface">Rules Engine</span>
                      <Badge className="bg-warning/20 text-warning">3-way match</Badge>
                    </div>
                    
                    <div className="flex items-center space-x-3 p-4 bg-surface/5 rounded-lg">
                      <Database className="w-6 h-6 text-accent" />
                      <span className="text-surface">ERP Posted ✓</span>
                      <Badge className="bg-success/20 text-success">Audit trail</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Product in 60 seconds */}
      <section id="product" className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-semibold mb-4">Product in 60 seconds</h2>
            <p className="text-xl text-muted-foreground">Five core capabilities that transform your AP process</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              title="Ingest & Extract"
              description="Email/S3 watcher → JSON + confidences; threshold routing to review when <0.92."
              icon={Upload}
              variant="emphasis"
            />
            <FeatureCard
              title="Act in ERP (Safe)"
              description="Idempotent post_invoice(), link_grn(), update_status() with retries and compensating actions."
              icon={Database}
            />
            <FeatureCard
              title="Reason & Route"
              description="Policies for duplicates, vendor-unknown, 3-way mismatch. PRE routes with SLAs and escalations."
              icon={Brain}
            />
            <FeatureCard
              title="Co-Pilot (In-App)"
              description="Intents live: 'Post invoices', 'Reconcile unmatched POs', 'Invoice status {#}'. Explainability trace included."
              icon={Bot}
              variant="emphasis"
            />
            <FeatureCard
              title="Mini CoE Dashboard"
              description="Volume, STP%, Cycle time trend, Top exceptions. CSV export & alerting hooks."
              icon={BarChart}
            />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-16 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-semibold mb-4">How it works</h2>
            <p className="text-xl text-muted-foreground">Six-step flow from invoice to posting</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Mail, title: "Email/S3 Ingestion", desc: "Automated monitoring and intake" },
              { icon: Brain, title: "AI Extraction", desc: "12-field extraction with confidence scores" },
              { icon: CheckCircle, title: "Rule Validation", desc: "Business logic and policy checks" },
              { icon: Users, title: "Exception Routing", desc: "SLA-based human review queues" },
              { icon: Database, title: "ERP Integration", desc: "Secure, idempotent posting" },
              { icon: FileCheck, title: "Audit & Monitor", desc: "Complete trail and dashboards" }
            ].map((step, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-accent/10 text-accent rounded-lg flex items-center justify-center flex-shrink-0">
                  <step.icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold mb-2">{step.title}</h4>
                  <p className="text-muted-foreground text-sm">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DoD Checklist */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-semibold mb-4">Definition of Done</h2>
            <p className="text-xl text-muted-foreground">What you'll have after 10 days</p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-4">
              {[
                "≥ 60% STP on the week-2 validation set",
                "Extraction accuracy ≥95% on 12 key fields after tuning",
                "Audit log 100% coverage of agent actions & human reviews",
                "Three Co-Pilot intents live in UI: \"Post invoice,\" \"Reconcile,\" \"Status\"",
                "Mini CoE dashboard with Volume, STP, Top Exceptions, Cycle Time"
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-3 p-4 bg-success/5 rounded-lg border border-success/20">
                  <CheckCircle className="w-6 h-6 text-success flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Exceptions & Safeguards */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-semibold mb-4">Exceptions & Safeguards</h2>
            <p className="text-xl text-muted-foreground">Built-in protection for edge cases</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertTriangle className="w-5 h-5 text-warning" />
                  <span>Duplicate Detection</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Block by vendor+number+amount (90-day window) with prior posting link.</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-warning" />
                  <span>Vendor-Unknown</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Queue with nearest matches + reason codes; analyst verify.</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileCheck className="w-5 h-5 text-warning" />
                  <span>3-Way Mismatch</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Checklist + SLA (8 business hours) → escalation if untouched.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Security */}
      <section id="security" className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-semibold mb-4">Enterprise Security</h2>
            <p className="text-xl text-muted-foreground">Bank-grade security for your financial data</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <Badge variant="outline" className="p-4 text-center">
                <Shield className="w-6 h-6 mx-auto mb-2" />
                SSO & RBAC
              </Badge>
              <Badge variant="outline" className="p-4 text-center">
                <Eye className="w-6 h-6 mx-auto mb-2" />
                PII Redaction
              </Badge>
              <Badge variant="outline" className="p-4 text-center">
                <FileCheck className="w-6 h-6 mx-auto mb-2" />
                Immutable Audit
              </Badge>
            </div>

            <div className="space-y-4">
              {[
                "SSO & RBAC (basic) - Role-based access control with single sign-on",
                "PII redaction in logs - Sensitive data automatically masked in all logs",
                "Immutable audit trail - Document hash, agent/human steps, timestamps"
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-3 p-4 bg-card rounded-lg border">
                  <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section id="timeline" className="py-16 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-semibold mb-4">10-Day Implementation Timeline</h2>
            <p className="text-xl text-muted-foreground">From kickoff to production in just 10 days</p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-0">
              <TimelineStep day={1} title="Kickoff & Discovery" description="Requirements gathering, system access, and data samples" />
              <TimelineStep day={2} title="Environment Setup" description="Staging environment, API connections, and security config" />
              <TimelineStep day={3} title="Data Integration" description="ERP connections, email monitoring, and S3 setup" />
              <TimelineStep day={4} title="Model Training" description="Field extraction training with your invoice samples" />
              <TimelineStep day={5} title="Rules Configuration" description="Business logic, approval workflows, and exception handling" />
              <TimelineStep day={6} title="Testing & Validation" description="End-to-end testing with real data samples" />
              <TimelineStep day={7} title="User Training" description="Dashboard training, exception handling, and Co-Pilot usage" />
              <TimelineStep day={8} title="Production Deploy" description="Go-live with monitoring and support" />
              <TimelineStep day={9} title="Performance Tuning" description="Optimize extraction accuracy and routing rules" />
              <TimelineStep day={10} title="DoD Validation" description="Validate all acceptance criteria and handover" isLast />
            </div>
          </div>
        </div>
      </section>

      {/* Demo */}
      <section id="demo" className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-semibold mb-4">See it in Action</h2>
            <p className="text-xl text-muted-foreground">90-second walkthrough of the complete process</p>
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <div 
                className="aspect-video bg-slate rounded-lg flex items-center justify-center cursor-pointer hover:bg-slate/80 transition-colors"
                onClick={() => setIsVideoModalOpen(true)}
              >
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto">
                    <Play className="w-10 h-10 text-surface" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-surface mb-2">Play 90-sec Demo</h4>
                    <p className="text-surface/80">See the complete AP automation flow</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ROI Calculator */}
      <section id="roi-calculator" className="py-16 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-semibold mb-4">ROI Calculator</h2>
            <p className="text-xl text-muted-foreground">Calculate your potential savings</p>
          </div>

          <ROICalculator />
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-semibold mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-muted-foreground">Everything you need to know</p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="erp-support" className="border rounded-lg px-6">
                <AccordionTrigger>What ERPs do you support?</AccordionTrigger>
                <AccordionContent>
                  We support major ERPs including SAP, Oracle, NetSuite, Microsoft Dynamics, and QuickBooks. Our API-first approach allows integration with any system that has REST/SOAP APIs.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="accuracy" className="border rounded-lg px-6">
                <AccordionTrigger>How do you reach ≥95% extraction accuracy on 12 fields?</AccordionTrigger>
                <AccordionContent>
                  Our AI models are trained on millions of invoices and fine-tuned for your specific vendor formats. We use ensemble methods, confidence scoring, and continuous learning from corrections.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="exceptions" className="border rounded-lg px-6">
                <AccordionTrigger>What happens on duplicates or 3-way mismatches?</AccordionTrigger>
                <AccordionContent>
                  Duplicates are automatically blocked with clear linkage to previous postings. 3-way mismatches go to a structured review queue with predefined checklists and SLA escalations.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="security" className="border rounded-lg px-6">
                <AccordionTrigger>How is data secured (PII, audit, secrets)?</AccordionTrigger>
                <AccordionContent>
                  All PII is redacted from logs, secrets are encrypted at rest and in transit, and we maintain an immutable audit trail with document hashes and timestamped actions.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="rollout" className="border rounded-lg px-6">
                <AccordionTrigger>What's included in the 10-day rollout?</AccordionTrigger>
                <AccordionContent>
                  Complete setup including ERP integration, model training, user training, testing, and go-live support. You'll have a fully operational system meeting all DoD criteria.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="data-requirements" className="border rounded-lg px-6">
                <AccordionTrigger>Do we need 500 invoices to start?</AccordionTrigger>
                <AccordionContent>
                  500 invoices are recommended for optimal baselining and accuracy tuning, but we can bootstrap with fewer samples and improve accuracy over time through active learning.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="cta" className="py-16 bg-dark-gradient">
        <div className="container text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl lg:text-4xl font-bold text-surface">
              Ready for ≥60% STP in 10 days?
            </h2>
            <p className="text-xl text-surface/80">
              Join leading enterprises who've transformed their AP process with Logic Leap AI
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-surface">
                Schedule Your 10-Day Rollout
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="bg-transparent border-surface/20 text-surface hover:bg-surface/10"
              >
                Download One-Pager
              </Button>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mt-12 pt-8 border-t border-surface/20">
              <div className="text-center">
                <Clock className="w-8 h-8 text-accent mx-auto mb-3" />
                <h4 className="font-semibold text-surface mb-2">10-Day Implementation</h4>
                <p className="text-surface/80 text-sm">From kickoff to production</p>
              </div>
              
              <div className="text-center">
                <TrendingUp className="w-8 h-8 text-success mx-auto mb-3" />
                <h4 className="font-semibold text-surface mb-2">≥60% STP Guaranteed</h4>
                <p className="text-surface/80 text-sm">Or we'll work until you get there</p>
              </div>
              
              <div className="text-center">
                <Shield className="w-8 h-8 text-accent mx-auto mb-3" />
                <h4 className="font-semibold text-surface mb-2">Enterprise Security</h4>
                <p className="text-surface/80 text-sm">Bank-grade protection</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-background border-t border-border">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center">
                <img 
                  src="figma:asset/8c80bc8c75e242a820ea896a62dbcb05089c9c03.png"
                  alt="Logic Leap AI"
                  className="h-10 w-auto object-contain"
                />
              </div>
              <p className="text-muted-foreground leading-relaxed">
                We eliminate time-consuming manual tasks, reduce operational bottlenecks, and free up your team to focus on strategic growth initiatives.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#product" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#security" className="hover:text-foreground transition-colors">Security</a></li>
                <li><a href="#timeline" className="hover:text-foreground transition-colors">Implementation</a></li>
                <li><a href="#roi-calculator" className="hover:text-foreground transition-colors">ROI Calculator</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="space-y-3 text-muted-foreground">
                <div className="flex items-start space-x-3">
                  <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span className="break-all">leaplogic4@gmail.com</span>
                </div>
                <div className="flex items-start space-x-3">
                  <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>+91 80 1234 5678</span>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>Hosa Road, Sarjapur, Bangalore, India</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-border text-center text-muted-foreground">
            <p>&copy; 2024 Logic Leap AI Pvt Ltd. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <VideoModal 
        isOpen={isVideoModalOpen} 
        onClose={() => setIsVideoModalOpen(false)} 
      />
    </div>
  );
}