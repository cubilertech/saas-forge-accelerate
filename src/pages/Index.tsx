import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import ahmadZaheerAvatar from "@/assets/ahmad-zaheer-avatar.png";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import {
  Rocket,
  Building2,
  Plus,
  CheckCircle,
  TrendingUp,
  Users,
  Target,
  Search,
  MapPin,
  Zap,
  ArrowRight,
  Quote,
  Menu,
  X,
  Play,
  ExternalLink,
  Bot,
  AlertCircle,
  Sparkles,
  Mic,
  Scan,
  Database,
  Brain,
  Mail,
  Calendar,
  Star,
  Clock,
  BarChart3,
  Smartphone,
  Code2,
  Settings,
  Palette,
} from "lucide-react";
import { useEffect, useState } from "react";
import ProjectsMarquee from "@/components/ProjectsMarquee";


const Index = () => {
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isUserInteracting, setIsUserInteracting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState<string>("");
  const [videoError, setVideoError] = useState<string>("");
  const [isVideoLoading, setIsVideoLoading] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.1 },
    );

    const sections = document.querySelectorAll("[data-animate]");
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Handle scroll for header state
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Optimized auto-advance testimonials with user interaction pause
  useEffect(() => {
    if (isPaused || isUserInteracting) return;

    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused, isUserInteracting]);

  // Reset user interaction after delay
  useEffect(() => {
    if (isUserInteracting) {
      const timeout = setTimeout(() => {
        setIsUserInteracting(false);
      }, 8000);
      return () => clearTimeout(timeout);
    }
  }, [isUserInteracting]);

  // Handle navigation clicks with pause
  const handleTestimonialNavigation = (index: number) => {
    setCurrentTestimonial(index);
    setIsUserInteracting(true);
  };

  const handlePrevious = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsUserInteracting(true);
  };

  const handleNext = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    setIsUserInteracting(true);
  };

  const isVisible = (id: string) => visibleSections.has(id);

  const strategyCallUrl = "https://cal.com/mbilal/cubiler-tech";

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  const testimonials = [
    {
      id: 1,
      quote:
        "Before, our business ran on a chaotic mix of spreadsheets and paper. It was slow, and costly errors were a constant problem. The custom platform Cubiler Technologies built for us completely transformed our operations. Our quoting is now fast and accurate, and I have a clear view of my entire business. They are a true partner I can trust.",
      name: "Ahmad Zaheer",
      company: "Project Manager at GC Glass inc.",
      image: ahmadZaheerAvatar,
      videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      hasVideo: false,
    },
  ];

  // Handle video modal
  const handleVideoPlay = (videoUrl: string) => {
    if (!videoUrl) {
      setVideoError("Video URL is not available");
      return;
    }

    setIsVideoLoading(true);
    setVideoError("");
    setCurrentVideoUrl(videoUrl);
    setIsVideoModalOpen(true);
  };

  const handleVideoModalClose = () => {
    setIsVideoModalOpen(false);
    setCurrentVideoUrl("");
    setVideoError("");
    setIsVideoLoading(false);
  };

  const handleVideoLoad = () => {
    setIsVideoLoading(false);
  };

  const handleVideoError = () => {
    setVideoError("Failed to load video. Please try again later.");
    setIsVideoLoading(false);
  };

  const portfolioItems = [
    {
      id: 1,
      name: "AfterHire",
      description:
        "A comprehensive HR onboarding platform that automates employee workflows, document management, and integration processes.",
      industry: "Human Resources",
      techStack: ["React", "Node.js", "PostgreSQL", "AWS"],
      image: "/lovable-uploads/dashboard-afterHire.png",
      results: ["50% faster onboarding", "200+ companies"],
      liveUrl: "https://afterhire.com",
    },
    {
      id: 2,
      name: "PriceUp",
      description:
        "An intelligent estimation and invoicing platform for service industries with dynamic pricing models and automated billing.",
      industry: "Business Services",
      techStack: ["Next.js", "TypeScript", "MongoDB", "Vercel"],
      image: "/lovable-uploads/cde0d446-bc0e-4104-a6a4-fdd973f8ef18.png",
      results: ["40% more accurate quotes", "150+ businesses"],
      liveUrl: "https://priceup.com",
    },
    {
      id: 3,
      name: "Pipa",
      description:
        "A specialized CRM and task management system for agriculture industry with real-time updates and mobile accessibility.",
      industry: "Agriculture Technology",
      techStack: ["React Native", "Express.js", "MySQL", "Firebase"],
      image: "/lovable-uploads/aa7e3655-ae93-4d12-9d84-a267b0cb2e02.png",
      results: ["60% improved efficiency", "500+ farms"],
      liveUrl: "https://pipa.com",
    },
  ];

  const processSteps = [
    {
      number: "01",
      title: "Define the Blueprint",
      description: "Get strategic clarity on user, problem, and scope.",
      details:
        "We start by becoming experts in your business. We dive deep into your goals, your users, and your metrics for success.",
      icon: <Target className="h-6 w-6" />,
    },
    {
      number: "02",
      title: "The Build Sprint",
      description: "Build with senior-led teams using the right AI boosts.",
      details:
        "You get constant visibility with regular check-ins and direct access to a project manager. Working software every two weeks.",
      icon: <Code2 className="h-6 w-6" />,
    },
    {
      number: "03",
      title: "Launch & Learn",
      description: "Deliver, measure, iterate with feedback loop built in.",
      details:
        "Rigorous testing ensures your platform is reliable, bug-free, and ready for your first users. We handle the deployment.",
      icon: <Rocket className="h-6 w-6" />,
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-primary/5 to-transparent rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute top-1/2 right-20 w-96 h-96 bg-gradient-to-l from-primary/3 to-transparent rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-20 left-1/3 w-80 h-80 bg-gradient-to-t from-primary/3 to-transparent rounded-full blur-3xl animate-float"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      {/* Transparent Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "py-3" : "py-6"}`}>
        <div
          className={`max-w-6xl mx-auto px-6 transition-all duration-300 ${
            isScrolled ? "bg-background/60 backdrop-blur-md border border-border/30 rounded-full py-2" : ""
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img
                src="/lovable-uploads/b2c5f819-1256-4a43-892f-c6b656d73bf5.png"
                alt="Cubiler Technologies"
                className="h-10 w-auto"
              />
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection("services")}
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection("case-studies")}
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                Articles
              </button>
              <button
                onClick={() => scrollToSection("process")}
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                Contact
              </button>
              <Button
                onClick={() => window.open(strategyCallUrl, "_blank")}
                className={`bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-medium transition-all duration-300 ${
                  isScrolled ? "w-10 h-10 p-0" : "px-6 py-2"
                }`}
              >
                {isScrolled ? (
                  <ArrowRight className="h-5 w-5 rotate-45" />
                ) : (
                  <span className="flex items-center gap-2">
                    CONTACT <ArrowRight className="h-4 w-4 rotate-45" />
                  </span>
                )}
              </Button>
            </nav>

            {/* Mobile menu button */}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 rounded-lg glass-effect">
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 space-y-4">
              <button
                onClick={() => {
                  scrollToSection("services");
                  setIsMenuOpen(false);
                }}
                className="block text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                Services
              </button>
              <button
                onClick={() => {
                  scrollToSection("case-studies");
                  setIsMenuOpen(false);
                }}
                className="block text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                Work
              </button>
              <button
                onClick={() => {
                  scrollToSection("process");
                  setIsMenuOpen(false);
                }}
                className="block text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                Process
              </button>
              <Button
                onClick={() => {
                  window.open(strategyCallUrl, "_blank");
                  setIsMenuOpen(false);
                }}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-lg font-medium"
              >
                Get Started
              </Button>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center px-6 pt-32 pb-16 md:pt-24 overflow-hidden bg-gradient-hero bg-mesh">
        {/* Animated background shapes - matching mobile dev page */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Large orbiting rings */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-primary/10 animate-[spin_40s_linear_infinite]"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-primary/5 animate-[spin_60s_linear_infinite_reverse]"></div>

          {/* Floating gradient blobs */}
          <div className="absolute top-[15%] left-[15%] w-40 h-40 rounded-full bg-primary/8 blur-3xl animate-float-slow"></div>
          <div className="absolute top-[60%] right-[10%] w-56 h-56 rounded-full bg-primary/6 blur-3xl animate-float-slow" style={{ animationDelay: "2s" }}></div>
          <div className="absolute bottom-[15%] left-[30%] w-48 h-48 rounded-full bg-primary/5 blur-3xl animate-float-slow" style={{ animationDelay: "4s" }}></div>

          {/* Glowing orbs */}
          <div className="absolute top-[25%] right-[20%] w-3 h-3 rounded-full bg-primary/40 animate-pulse-glow"></div>
          <div className="absolute top-[70%] left-[20%] w-2 h-2 rounded-full bg-primary/30 animate-pulse-glow" style={{ animationDelay: "1.5s" }}></div>
          <div className="absolute top-[40%] left-[8%] w-4 h-4 rounded-full bg-primary/20 animate-pulse-glow" style={{ animationDelay: "3s" }}></div>

          {/* Radial gradient center glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-br from-primary/10 via-primary/5 to-transparent rounded-full blur-3xl animate-pulse-glow"></div>
        </div>

        <div className="relative max-w-7xl mx-auto w-full">
          <div className="flex flex-col items-center gap-8">
            {/* Hero Content - Centered */}
            <div className="flex-1 text-center animate-fade-in max-w-4xl mx-auto">
              {/* Enhanced Badge with Sparkle */}
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-effect border border-primary/30 mb-6 md:mb-8 animate-float backdrop-blur-xl">
                <Zap className="w-4 h-4 text-primary animate-sparkle" />
                <span className="text-sm font-semibold text-primary tracking-wide">Your Tech Partner</span>
              </div>

              {/* Gradient Headline with Text Shadow */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-black mb-4 md:mb-6 leading-tight">
                <span className="block text-gradient-primary animate-gradient-shift drop-shadow-[0_0_30px_rgba(32,186,230,0.3)]">
                  AI Product & Automation
                </span>
                <span className="block mt-2">Agency</span>
              </h1>

              {/* Enhanced Description */}
              <p className="text-base sm:text-lg md:text-xl lg:text-xl xl:text-2xl text-muted-foreground/90 mb-8 md:mb-10 max-w-2xl mx-auto leading-relaxed font-medium">
                We help founders <span className="text-primary font-semibold">Build, Validate, and Scale</span>{" "}
                Production-Grade AI Products and Automation, Faster
              </p>

              {/* Enhanced Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  onClick={() => window.open(strategyCallUrl, "_blank")}
                  className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground px-8 md:px-10 py-5 md:py-6 text-base md:text-lg font-bold rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-primary/40 hover:scale-105 group relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center">
                    Free Strategy Session
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-glow to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Button>

                <Button
                  variant="outline"
                  onClick={() => scrollToSection("case-studies")}
                  className="w-full sm:w-auto glass-effect border-primary/30 text-foreground px-8 py-5 md:py-6 text-base md:text-lg font-semibold rounded-xl hover:bg-primary/10 hover:border-primary/50 transition-all duration-300 backdrop-blur-xl group"
                >
                  <span className="flex items-center justify-center">
                    View Our Work
                    <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </Button>
              </div>

              {/* Hero Stats Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4 pt-10 max-w-3xl mx-auto">
                {[
                  { value: "50+", label: "Products Shipped", icon: <Rocket className="h-5 w-5" /> },
                  { value: "4.9★", label: "Client Rating", icon: <Star className="h-5 w-5" /> },
                  { value: "4 Wks", label: "Avg. to Launch", icon: <Clock className="h-5 w-5" /> },
                  { value: "99%", label: "Project Success", icon: <BarChart3 className="h-5 w-5" /> },
                ].map((stat, i) => (
                  <div key={i} className="text-center p-3 rounded-xl bg-card/60 backdrop-blur-sm border border-border/30 hover-glow">
                    <div className="flex items-center justify-center text-primary mb-1">{stat.icon}</div>
                    <div className="text-xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section - Optimized Performance */}

      {/* Services Section - AI-Powered Solutions */}
      <section
        id="services"
        data-animate
        className={`px-6 py-20 transition-all duration-1000 ${isVisible("services") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="text-primary border-primary/20 bg-accent px-3 py-1 text-xs font-medium mb-4">
              WHAT WE BUILD
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Engineered for <span className="text-primary">Impact.</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We provide elite-level development for the critical pillars of modern, AI-powered business.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Service 1: AI Web & SaaS Platforms */}
            <Card className="bg-gradient-card hover-glow group overflow-hidden border border-border/10">
              <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/20 via-background to-background">
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <div className="w-full h-full rounded-lg border border-primary/20 bg-background/40 backdrop-blur-sm p-4 flex flex-col">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-red-500/60"></div>
                        <div className="w-2 h-2 rounded-full bg-yellow-500/60"></div>
                        <div className="w-2 h-2 rounded-full bg-green-500/60"></div>
                      </div>
                      <Sparkles className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="h-2 bg-primary/20 rounded w-3/4"></div>
                      <div className="h-2 bg-primary/10 rounded w-full"></div>
                      <div className="h-2 bg-primary/10 rounded w-2/3"></div>
                      <div className="mt-4 p-3 bg-primary/10 rounded border border-primary/20">
                        <div className="flex items-center gap-2 mb-2">
                          <Bot className="h-3 w-3 text-primary" />
                          <div className="h-1.5 bg-primary/30 rounded w-20"></div>
                        </div>
                        <div className="h-1.5 bg-primary/20 rounded w-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-3">AI Web & SaaS Platforms</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  We architect and build intelligent, scalable SaaS products. From strategic pilots to enterprise-ready platforms, we embed Generative AI at the core to create defensible, market-leading web applications.
                </p>
              </CardContent>
            </Card>

            {/* Service 2: AI-Native Mobile Apps */}
            <Link to="/services/mobile-app-development" className="block">
            <Card className="bg-gradient-card hover-glow group overflow-hidden border border-border/10 cursor-pointer">
              <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/20 via-background to-background">
                <div className="absolute inset-0 flex items-center justify-center gap-4 p-6">
                  {/* iOS Device */}
                  <div className="w-20 h-32 rounded-2xl border-2 border-primary/30 bg-background/60 backdrop-blur-sm p-1 transform -rotate-6 group-hover:rotate-0 transition-transform duration-500">
                    <div className="w-full h-full rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 p-2 flex flex-col">
                      <div className="w-8 h-1 bg-foreground/20 rounded-full mx-auto mb-2"></div>
                      <div className="flex-1 space-y-1">
                        <div className="h-1 bg-primary/30 rounded w-3/4"></div>
                        <div className="h-1 bg-primary/20 rounded w-full"></div>
                        <div className="mt-2 p-1.5 bg-primary/20 rounded flex items-center gap-1">
                          <Mic className="h-2 w-2 text-primary" />
                          <div className="h-0.5 bg-primary/40 rounded flex-1"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Android Device */}
                  <div className="w-20 h-32 rounded-2xl border-2 border-primary/30 bg-background/60 backdrop-blur-sm p-1 transform rotate-6 group-hover:rotate-0 transition-transform duration-500">
                    <div className="w-full h-full rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 p-2 flex flex-col">
                      <div className="flex gap-1 mb-2">
                        <div className="w-1 h-1 bg-foreground/20 rounded-full"></div>
                        <div className="w-1 h-1 bg-foreground/20 rounded-full"></div>
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="h-1 bg-primary/30 rounded w-3/4"></div>
                        <div className="h-1 bg-primary/20 rounded w-full"></div>
                        <div className="mt-2 p-1.5 bg-primary/20 rounded flex items-center justify-center">
                          <Scan className="h-3 w-3 text-primary animate-pulse" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-3">AI-Native Mobile Apps</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  We build beautiful, high-performance mobile apps for iOS & Android using Flutter. We specialize in integrating on-device AI and cloud-based intelligence to create mobile experiences that feel like magic.
                </p>
              </CardContent>
            </Card>
            </Link>

            {/* Service 3: AI Business Automation */}
            <Card className="bg-gradient-card hover-glow group overflow-hidden border border-border/10">
              <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/20 via-background to-background">
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <div className="w-full h-full flex flex-col items-center justify-center gap-3">
                    {/* Input Node */}
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
                        <Database className="h-4 w-4 text-primary" />
                      </div>
                      <ArrowRight className="h-4 w-4 text-primary/60" />
                    </div>
                    
                    {/* AI Brain */}
                    <div className="relative">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 border-2 border-primary/40 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Brain className="h-7 w-7 text-primary animate-pulse" />
                      </div>
                      <div className="absolute -inset-2 border-2 border-primary/20 rounded-full animate-ping opacity-20"></div>
                    </div>
                    
                    {/* Output Nodes */}
                    <div className="flex items-center gap-2">
                      <ArrowRight className="h-4 w-4 text-primary/60" />
                      <div className="flex gap-2">
                        <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
                          <Mail className="h-4 w-4 text-primary" />
                        </div>
                        <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
                          <Calendar className="h-4 w-4 text-primary" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-3">AI Business Automation</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  We design and deploy custom AI agents that automate repetitive business operations end-to-end. Our agents integrate seamlessly with your existing systems and can operate across voice, chat, and internal workflows—reducing manual effort and improving operational efficiency at scale.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Process Section - New List Design */}
      <section
        id="process"
        data-animate
        className={`relative px-6 py-20 bg-grid-pattern transition-all duration-1000 ${isVisible("process") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        {/* Background overlay */}
        <div className="absolute inset-0 bg-background/95"></div>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-30">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
              linear-gradient(hsl(var(--border)) 1px, transparent 1px),
              linear-gradient(90deg, hsl(var(--border)) 1px, transparent 1px)
            `,
              backgroundSize: "20px 20px",
            }}
          ></div>
        </div>

        <div className="relative max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="text-primary border-primary/20 bg-accent px-3 py-1 text-xs font-medium mb-4">
              HOW WE WORK
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Launch-Ready Process <span className="text-primary">Powered by AI</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We streamline every step with AI, taking you from concept to live product fast and ready for your first
              users in 4 weeks.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 relative">
            {/* Connecting line behind cards (desktop) */}
            <div className="hidden md:block absolute top-12 left-[16.6%] right-[16.6%] h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

            {processSteps.map((step) => (
              <Card
                key={step.number}
                className="relative bg-gradient-card hover-glow border border-border/10 group overflow-hidden"
              >
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      {step.icon}
                    </div>
                    <span className="text-3xl font-black text-primary/15 group-hover:text-primary/30 transition-colors">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                  <p className="text-xs text-muted-foreground/80 leading-relaxed pt-1 border-t border-border/30">
                    {step.details}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Speed & Cost Advantage Section */}
      <section
        id="speed-advantage"
        data-animate
        className={`relative px-6 py-20 transition-all duration-1000 ${isVisible("speed-advantage") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="max-w-6xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent/40 via-background to-accent/20 border border-border/40 p-8 md:p-14">
            <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
            <div className="absolute -top-24 -right-24 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <Badge variant="secondary" className="text-primary border-primary/20 bg-accent px-3 py-1 text-xs font-medium mb-4">
                  SPEED & SAVINGS
                </Badge>
                <h2 className="text-3xl md:text-5xl font-bold mb-5 leading-tight">
                  We Reduce the Timeline and Cost by{" "}
                  <span className="text-gradient-primary">40–50%</span>.
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  We use the latest AI-powered tools to boost productivity, ship projects faster,
                  and pass the savings on to you — without compromising quality.
                </p>
                <div className="grid grid-cols-2 gap-4 max-w-md">
                  <div className="bg-card/80 backdrop-blur border border-border/40 rounded-2xl p-4">
                    <div className="text-3xl font-black text-gradient-primary">2x</div>
                    <div className="text-xs text-muted-foreground mt-1">Faster delivery</div>
                  </div>
                  <div className="bg-card/80 backdrop-blur border border-border/40 rounded-2xl p-4">
                    <div className="text-3xl font-black text-gradient-primary">~45%</div>
                    <div className="text-xs text-muted-foreground mt-1">Lower cost</div>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-4 text-center lg:text-left">
                  Powered by industry-leading AI tools
                </p>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { name: "Cursor", logo: "https://cdn.simpleicons.org/cursor" },
                    { name: "Claude Code", logo: "https://cdn.simpleicons.org/claude" },
                    { name: "ChatGPT", logo: "https://cdn.simpleicons.org/openai" },
                    { name: "Lovable", logo: "https://cdn.simpleicons.org/lovable" },
                    { name: "GitHub Copilot", logo: "https://cdn.simpleicons.org/githubcopilot" },
                    { name: "v0", logo: "https://cdn.simpleicons.org/vercel" },
                  ].map((tool) => (
                    <div
                      key={tool.name}
                      className="group bg-card/90 backdrop-blur border border-border/40 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 hover-glow transition-all"
                    >
                      <img
                        src={tool.logo}
                        alt={`${tool.name} logo`}
                        loading="lazy"
                        className="h-8 w-8 object-contain group-hover:scale-110 transition-transform"
                      />
                      <span className="text-xs font-medium text-foreground/80 text-center">
                        {tool.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Section - Improved Portfolio */}
      <section
        id="case-studies"
        data-animate
        className={`px-6 py-16 transition-all duration-1000 ${isVisible("case-studies") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="text-primary border-primary/20 bg-accent px-3 py-1 text-xs font-medium mb-4">
              CASE STUDIES
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Our Success <span className="text-primary">Stories</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Real projects, real results. See how we've helped founders transform their ideas into successful products.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioItems.map((item) => (
              <Card
                key={item.id}
                className="bg-gradient-card card-blur hover-glow group cursor-pointer border border-border/20 overflow-hidden h-full"
              >
                <div className="relative">
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <img
                      src={item.image}
                      alt={`${item.name} project preview`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    <div className="absolute top-3 right-3">
                      <Badge className="bg-primary/20 text-primary border-primary/30 text-xs">{item.industry}</Badge>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3">
                      <h3 className="text-white font-bold text-lg mb-1">{item.name}</h3>
                    </div>
                  </div>
                </div>

                <CardContent className="p-4 space-y-4">
                  <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">{item.description}</p>

                  {/* Tech Stack */}
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-primary uppercase tracking-wider">Tech Stack</p>
                    <div className="flex flex-wrap gap-1">
                      {item.techStack.slice(0, 3).map((tech) => (
                        <Badge key={tech} className="bg-muted text-muted-foreground border-border px-2 py-1 text-xs">
                          {tech}
                        </Badge>
                      ))}
                      {item.techStack.length > 3 && (
                        <Badge className="bg-muted text-muted-foreground border-border px-2 py-1 text-xs">
                          +{item.techStack.length - 3}
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Case Study Button */}
                  <div className="pt-2">
                    <Button
                      size="sm"
                      className="bg-primary hover:bg-primary/90 text-primary-foreground px-3 py-2 text-xs rounded-lg font-medium w-full"
                      onClick={() => {
                        if (item.name === "AfterHire") {
                          window.location.href = "/case-study/afterhire";
                        } else if (item.name === "PriceUp") {
                          window.location.href = "/case-study/priceup";
                        } else if (item.name === "Pipa") {
                          window.location.href = "/case-study/pipa";
                        }
                      }}
                    >
                      View Case Study
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* View All Projects Button */}
          <div className="text-center mt-8">
            <Button
              variant="outline"
              className="glass-effect border-primary/30 text-primary hover:bg-primary/10 px-6 py-3 rounded-xl font-medium group"
            >
              View All Projects
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      <section
        id="testimonials"
        data-animate
        className={`px-6 py-24 bg-gradient-to-r from-muted/20 via-background to-muted/20 transition-all duration-1000 ${isVisible("testimonials") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <Badge variant="secondary" className="text-primary border-primary/20 bg-accent px-3 py-1 text-xs font-medium mb-4">
              TESTIMONIALS
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Trusted by <span className="text-primary">Our Clients</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Hear from clients who transformed their ideas into successful products.
            </p>
          </div>

          {/* Optimized Testimonial Display */}
          <div className="relative max-w-5xl mx-auto">
            <div className="overflow-hidden rounded-2xl">
              <div
                className="flex will-change-transform"
                style={{
                  transform: `translate3d(-${currentTestimonial * 100}%, 0, 0)`,
                  transition: "transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                }}
              >
                {testimonials.map((testimonial, index) => (
                  <div
                    key={testimonial.id}
                    className="w-full flex-shrink-0"
                    style={{
                      contain: "layout style paint",
                      opacity: Math.abs(index - currentTestimonial) <= 1 ? 1 : 0.3,
                      transition: "opacity 0.3s ease-out",
                    }}
                  >
                    <Card className="bg-gradient-card card-blur hover-glow border-0 shadow-lg overflow-hidden">
                      <CardContent className="p-0">
                        <div className="grid md:grid-cols-5 gap-0 items-center min-h-[280px]">
                          {/* Left side - Avatar */}
                          <div className="md:col-span-2 relative h-full">
                            <div className="w-full h-full bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center p-6 md:p-8">
                              <img
                                src={testimonial.image}
                                alt={testimonial.name}
                                className="w-32 h-32 md:w-40 md:h-40 object-cover rounded-full shadow-lg border-4 border-background"
                              />
                            </div>
                          </div>

                          {/* Right side - Content */}
                          <div className="md:col-span-3 p-6 md:p-8 flex flex-col justify-center h-full">
                            {/* Quote Icon */}
                            <div className="mb-4">
                              <Quote className="h-8 w-8 text-primary opacity-30" />
                            </div>

                            {/* Testimonial Quote */}
                            <blockquote className="text-sm md:text-base font-light text-foreground mb-5 leading-relaxed">
                              "{testimonial.quote}"
                            </blockquote>

                            {/* Author Info */}
                            <div>
                              <h4 className="text-lg font-bold text-foreground mb-1">{testimonial.name}</h4>
                              <p className="text-muted-foreground text-sm">{testimonial.company}</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>

            {/* Enhanced Navigation */}
            <div className="flex justify-center items-center space-x-6 mt-12">
              {/* Previous Button */}
              <button
                onClick={handlePrevious}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                className="w-12 h-12 rounded-full glass-effect border border-primary/20 flex items-center justify-center text-primary hover:bg-primary/10 transition-all duration-300 group"
                aria-label="Previous testimonial"
              >
                <ArrowRight className="h-5 w-5 rotate-180 group-hover:-translate-x-1 transition-transform" />
              </button>

              {/* Progress Dots */}
              <div
                className="flex space-x-3"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
              >
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => handleTestimonialNavigation(index)}
                    className={`transition-all duration-300 ${
                      index === currentTestimonial
                        ? "w-12 h-4 bg-primary rounded-full"
                        : "w-4 h-4 bg-muted hover:bg-primary/50 rounded-full hover:scale-110"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              {/* Next Button */}
              <button
                onClick={handleNext}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                className="w-12 h-12 rounded-full glass-effect border border-primary/20 flex items-center justify-center text-primary hover:bg-primary/10 transition-all duration-300 group"
                aria-label="Next testimonial"
              >
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section
        id="contact"
        data-animate
        className={`px-6 py-20 transition-all duration-1000 ${isVisible("contact") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary to-primary/80 p-12 text-center">
            <div className="absolute inset-0 bg-grid-pattern opacity-5" />
            <div className="relative space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground">
                Ready to Turn Your Vision into a High-Growth SaaS Business?
              </h2>
              <p className="text-primary-foreground/80 max-w-lg mx-auto">
                Book a free 30-minute strategy call and let's map out your project — from concept to launch.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a href={strategyCallUrl} target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 rounded-xl px-8 gap-2 font-bold transition-all duration-300 hover:shadow-2xl hover:scale-105">
                    Book Strategy Call <ArrowRight className="h-4 w-4" />
                  </Button>
                </a>
                <a href="#projects">
                  <Button size="lg" variant="outline" className="rounded-xl px-8 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                    View Portfolio
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border/30">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link to="/" className="flex items-center">
            <img
              src="/lovable-uploads/b2c5f819-1256-4a43-892f-c6b656d73bf5.png"
              alt="Cubiler Technologies"
              className="h-8 w-auto"
            />
          </Link>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Cubiler Technologies. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Video Modal */}
      <Dialog open={isVideoModalOpen} onOpenChange={handleVideoModalClose}>
        <DialogContent className="max-w-4xl w-full p-0">
          <DialogTitle className="sr-only">Video Testimonial</DialogTitle>
          <div className="relative bg-black rounded-lg overflow-hidden">
            {isVideoLoading && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-10">
                <div className="text-white text-center">
                  <div className="animate-spin h-8 w-8 border-2 border-white border-t-transparent rounded-full mx-auto mb-2"></div>
                  <p>Loading video...</p>
                </div>
              </div>
            )}

            {videoError ? (
              <div className="aspect-video flex items-center justify-center bg-black text-white p-8">
                <div className="text-center">
                  <AlertCircle className="h-12 w-12 mx-auto mb-4 text-red-500" />
                  <p className="text-lg mb-4">{videoError}</p>
                  <Button
                    onClick={() => {
                      setVideoError("");
                      setIsVideoLoading(true);
                    }}
                    variant="outline"
                    className="text-white border-white hover:bg-white hover:text-black"
                  >
                    Try Again
                  </Button>
                </div>
              </div>
            ) : currentVideoUrl ? (
              <video
                className="w-full aspect-video"
                controls
                autoPlay
                onLoadStart={handleVideoLoad}
                onError={handleVideoError}
                onCanPlay={() => setIsVideoLoading(false)}
              >
                <source src={currentVideoUrl} type="video/mp4" />
                <source src={currentVideoUrl} type="video/webm" />
                <source src={currentVideoUrl} type="video/ogg" />
                Your browser does not support the video tag.
              </video>
            ) : null}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Index;
