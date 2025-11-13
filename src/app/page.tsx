"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import MarketplacePage from "@/components/marketplace/MarketplacePage";
import BusinessManagementPage from "@/components/business/BusinessManagementPage";
import AIMeasurementPage from "@/components/ai-measurement/AIMeasurementPage";
import { 
  TreePine, 
  ShoppingCart, 
  BarChart3, 
  Camera, 
  Users, 
  Star,
  TrendingUp,
  MapPin,
  Phone,
  Mail,
  Building2,
  Truck,
  Calculator
} from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("home");
  const [showMarketplace, setShowMarketplace] = useState(false);
  const [showBusiness, setShowBusiness] = useState(false);
  const [showAIMeasurement, setShowAIMeasurement] = useState(false);

  const features = [
    {
      icon: ShoppingCart,
      title: "Marketplace",
      description: "Connect with verified timber suppliers and buyers across India",
      features: ["Product Listings", "Smart Search", "Secure Payments", "Order Tracking"]
    },
    {
      icon: Building2,
      title: "Business Management",
      description: "Manage your timber business operations digitally",
      features: ["Inventory Dashboard", "GST Billing", "Analytics", "Supplier Management"]
    },
    {
      icon: Camera,
      title: "AI Measurement",
      description: "Measure timber logs using AI-powered smartphone camera",
      features: ["Log Scanner", "Volume Calculation", "GPS Tagging", "QR Generation"]
    },
    {
      icon: BarChart3,
      title: "Analytics",
      description: "Get insights into market trends and business performance",
      features: ["Sales Reports", "Demand Forecast", "Price Trends", "Location Analytics"]
    }
  ];

  const stats = [
    { label: "Verified Sellers", value: "500+", icon: Users },
    { label: "Products Listed", value: "10K+", icon: TreePine },
    { label: "Successful Orders", value: "25K+", icon: ShoppingCart },
    { label: "States Covered", value: "28+", icon: MapPin }
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      business: "Kumar Timber Yard",
      content: "TimberX has revolutionized how we manage our timber business. The AI measurement tool saves us hours of work!",
      rating: 5
    },
    {
      name: "Priya Sharma",
      business: "Sharma Furniture",
      content: "Great platform for sourcing quality timber. The verification process ensures we get genuine suppliers.",
      rating: 5
    },
    {
      name: "Amit Patel",
      business: "Patel Sawmill",
      content: "The business management tools have helped us streamline our operations and improve profitability.",
      rating: 4
    }
  ];

  if (showMarketplace) {
    return (
      <div>
        <div className="bg-white shadow-sm border-b sticky top-0 z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <TreePine className="h-8 w-8 text-green-600 mr-2" />
                <span className="text-2xl font-bold text-gray-900">TimberX</span>
                <Badge variant="secondary" className="ml-2">Beta</Badge>
              </div>
              <nav className="hidden md:flex space-x-8">
                <button 
                  onClick={() => {
                    setShowMarketplace(false);
                    setShowBusiness(false);
                    setShowAIMeasurement(false);
                  }}
                  className="text-gray-700 hover:text-green-600 font-medium"
                >
                  Home
                </button>
                <button className="text-green-600 font-medium">Marketplace</button>
                <button 
                  onClick={() => {
                    setShowMarketplace(false);
                    setShowBusiness(true);
                    setShowAIMeasurement(false);
                  }}
                  className="text-gray-700 hover:text-green-600 font-medium"
                >
                  Business Tools
                </button>
                <button 
                  onClick={() => {
                    setShowMarketplace(false);
                    setShowBusiness(false);
                    setShowAIMeasurement(true);
                  }}
                  className="text-gray-700 hover:text-green-600 font-medium"
                >
                  AI Measurement
                </button>
                <a href="#" className="text-gray-700 hover:text-green-600 font-medium">Pricing</a>
              </nav>
              <div className="flex items-center space-x-4">
                <Button variant="ghost">Sign In</Button>
                <Button>Get Started</Button>
              </div>
            </div>
          </div>
        </div>
        <MarketplacePage />
      </div>
    );
  }

  if (showBusiness) {
    return (
      <div>
        <div className="bg-white shadow-sm border-b sticky top-0 z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <TreePine className="h-8 w-8 text-green-600 mr-2" />
                <span className="text-2xl font-bold text-gray-900">TimberX</span>
                <Badge variant="secondary" className="ml-2">Beta</Badge>
              </div>
              <nav className="hidden md:flex space-x-8">
                <button 
                  onClick={() => {
                    setShowMarketplace(false);
                    setShowBusiness(false);
                    setShowAIMeasurement(false);
                  }}
                  className="text-gray-700 hover:text-green-600 font-medium"
                >
                  Home
                </button>
                <button 
                  onClick={() => {
                    setShowMarketplace(true);
                    setShowBusiness(false);
                    setShowAIMeasurement(false);
                  }}
                  className="text-gray-700 hover:text-green-600 font-medium"
                >
                  Marketplace
                </button>
                <button className="text-green-600 font-medium">Business Tools</button>
                <button 
                  onClick={() => {
                    setShowMarketplace(false);
                    setShowBusiness(false);
                    setShowAIMeasurement(true);
                  }}
                  className="text-gray-700 hover:text-green-600 font-medium"
                >
                  AI Measurement
                </button>
                <a href="#" className="text-gray-700 hover:text-green-600 font-medium">Pricing</a>
              </nav>
              <div className="flex items-center space-x-4">
                <Button variant="ghost">Sign In</Button>
                <Button>Get Started</Button>
              </div>
            </div>
          </div>
        </div>
        <BusinessManagementPage />
      </div>
    );
  }

  if (showAIMeasurement) {
    return (
      <div>
        <div className="bg-white shadow-sm border-b sticky top-0 z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <TreePine className="h-8 w-8 text-green-600 mr-2" />
                <span className="text-2xl font-bold text-gray-900">TimberX</span>
                <Badge variant="secondary" className="ml-2">Beta</Badge>
              </div>
              <nav className="hidden md:flex space-x-8">
                <button 
                  onClick={() => {
                    setShowMarketplace(false);
                    setShowBusiness(false);
                    setShowAIMeasurement(false);
                  }}
                  className="text-gray-700 hover:text-green-600 font-medium"
                >
                  Home
                </button>
                <button 
                  onClick={() => {
                    setShowMarketplace(true);
                    setShowBusiness(false);
                    setShowAIMeasurement(false);
                  }}
                  className="text-gray-700 hover:text-green-600 font-medium"
                >
                  Marketplace
                </button>
                <button 
                  onClick={() => {
                    setShowMarketplace(false);
                    setShowBusiness(true);
                    setShowAIMeasurement(false);
                  }}
                  className="text-gray-700 hover:text-green-600 font-medium"
                >
                  Business Tools
                </button>
                <button className="text-green-600 font-medium">AI Measurement</button>
                <a href="#" className="text-gray-700 hover:text-green-600 font-medium">Pricing</a>
              </nav>
              <div className="flex items-center space-x-4">
                <Button variant="ghost">Sign In</Button>
                <Button>Get Started</Button>
              </div>
            </div>
          </div>
        </div>
        <AIMeasurementPage />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-amber-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <TreePine className="h-8 w-8 text-green-600 mr-2" />
              <span className="text-2xl font-bold text-gray-900">TimberX</span>
              <Badge variant="secondary" className="ml-2">Beta</Badge>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 hover:text-green-600 font-medium">Marketplace</a>
              <a href="#" className="text-gray-700 hover:text-green-600 font-medium">Business Tools</a>
              <a href="#" className="text-gray-700 hover:text-green-600 font-medium">AI Measurement</a>
              <a href="#" className="text-gray-700 hover:text-green-600 font-medium">Pricing</a>
            </nav>
            <div className="flex items-center space-x-4">
              <Button variant="ghost">Sign In</Button>
              <Button>Get Started</Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            India's Smart Timber Marketplace
            <span className="block text-green-600">Buy. Manage. Measure. Smarter.</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Connect with verified timber suppliers, manage your business operations digitally, 
            and use AI-powered tools to measure and track your timber inventory.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-green-600 hover:bg-green-700"
              onClick={() => setShowMarketplace(true)}
            >
              Explore Marketplace
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => setShowBusiness(true)}
            >
              Business Tools
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => setShowAIMeasurement(true)}
            >
              AI Measurement
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-2">
                  <stat.icon className="h-8 w-8 text-green-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Everything You Need for Your Timber Business
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive platform designed specifically for India's timber industry
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="marketplace">Marketplace</TabsTrigger>
              <TabsTrigger value="business">Business</TabsTrigger>
              <TabsTrigger value="ai">AI Tools</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            {features.map((feature, index) => (
              <TabsContent key={index} value={feature.title.toLowerCase()} className="mt-8">
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <div className="flex items-center mb-4">
                      <feature.icon className="h-10 w-10 text-green-600 mr-4" />
                      <div>
                        <CardTitle className="text-2xl">{feature.title}</CardTitle>
                        <CardDescription className="text-lg">{feature.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      {feature.features.map((feat, featIndex) => (
                        <div key={featIndex} className="flex items-center p-4 bg-green-50 rounded-lg">
                          <CheckIcon className="h-5 w-5 text-green-600 mr-3" />
                          <span className="font-medium">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Trusted by Timber Businesses Across India
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4 italic">"{testimonial.content}"</p>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.business}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-green-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Transform Your Timber Business?
          </h2>
          <p className="text-xl text-green-100 mb-8">
            Join thousands of timber businesses already using TimberX to grow their operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary"
              onClick={() => setShowMarketplace(true)}
            >
              Start Free Trial
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600">
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <TreePine className="h-8 w-8 text-green-400 mr-2" />
                <span className="text-xl font-bold">TimberX</span>
              </div>
              <p className="text-gray-400">
                India's Smart Timber Marketplace & Management Platform
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <button 
                    onClick={() => setShowMarketplace(true)}
                    className="hover:text-white"
                  >
                    Marketplace
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setShowBusiness(true)}
                    className="hover:text-white"
                  >
                    Business Tools
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setShowAIMeasurement(true)}
                    className="hover:text-white"
                  >
                    AI Measurement
                  </button>
                </li>
                <li><a href="#" className="hover:text-white">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Help Center</a></li>
                <li><a href="#" className="hover:text-white">Contact Us</a></li>
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contact Info</h3>
              <div className="space-y-2 text-gray-400">
                <div className="flex items-center">
                  <Phone className="h-4 w-4 mr-2" />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center">
                  <Mail className="h-4 w-4 mr-2" />
                  <span>support@timberx.in</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-2" />
                  <span>Mumbai, Maharashtra</span>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 TimberX. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
    </svg>
  );
}