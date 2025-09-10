"use client";
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Truck, Ship, Plane, Package, Globe, Clock, Shield, Star, MapPin, Phone, Mail } from "lucide-react"
import { useRouter } from "next/navigation"
export default function LogisticsHomepage() {
  const router = useRouter()
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Truck className="h-8 w-8" />
            <span className="text-2xl font-bold">{process.env.NEXT_PUBLIC_MY_APP_NAME}</span>
          </div>
          <nav className="hidden md:flex space-x-6">
            <a href="#services" className="hover:text-accent transition-colors">
              Services
            </a>
            <a href="#about" className="hover:text-accent transition-colors">
              About
            </a>
            <a href="#partners" className="hover:text-accent transition-colors">
              Partners
            </a>
            <a href="#testimonials" className="hover:text-accent transition-colors">
              Testimonials
            </a>
            <a href="#contact" className="hover:text-accent transition-colors">
              Contact
            </a>
          </nav>
          <Button variant="secondary" size="sm" className="cursor-pointer" onClick={() => router.push("/auth") }>
            Login
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-primary text-primary-foreground py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70"></div>
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: `url('/global-logistics-cargo-ships-planes-containers.jpg')`,
          }}
        ></div>
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">{(process.env.NEXT_PUBLIC_MY_APP_NAME ?? 'safili').charAt(0).toUpperCase() + process.env.NEXT_PUBLIC_MY_APP_NAME?.slice(1).toLowerCase()} Solutions You Can Trust</h1>
          <p className="text-xl md:text-2xl mb-8 text-balance max-w-3xl mx-auto opacity-90">
            Connecting businesses worldwide with reliable, efficient, and secure transportation services across land,
            sea, and air.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
              Track Shipment
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-3 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
            >
              Request Quote
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Comprehensive logistics solutions tailored to meet your business needs
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Truck className="h-12 w-12 text-accent mb-4" />
                <CardTitle>Ground Transportation</CardTitle>
                <CardDescription>Reliable trucking services for domestic and cross-border deliveries</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Full truckload (FTL) services</li>
                  <li>• Less than truckload (LTL) options</li>
                  <li>• Temperature-controlled transport</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Ship className="h-12 w-12 text-accent mb-4" />
                <CardTitle>Ocean Freight</CardTitle>
                <CardDescription>Cost-effective sea freight solutions for international shipping</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Full container load (FCL)</li>
                  <li>• Less than container load (LCL)</li>
                  <li>• Port-to-port delivery</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Plane className="h-12 w-12 text-accent mb-4" />
                <CardTitle>Air Cargo</CardTitle>
                <CardDescription>Fast and secure air freight for time-sensitive shipments</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Express delivery options</li>
                  <li>• Specialized cargo handling</li>
                  <li>• Global airport network</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Package className="h-12 w-12 text-accent mb-4" />
                <CardTitle>Warehousing</CardTitle>
                <CardDescription>Secure storage and distribution center services</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Climate-controlled facilities</li>
                  <li>• Inventory management</li>
                  <li>• Pick and pack services</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Globe className="h-12 w-12 text-accent mb-4" />
                <CardTitle>Customs Clearance</CardTitle>
                <CardDescription>Expert customs brokerage and trade compliance services</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Import/export documentation</li>
                  <li>• Duty optimization</li>
                  <li>• Regulatory compliance</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Clock className="h-12 w-12 text-accent mb-4" />
                <CardTitle>Supply Chain Management</CardTitle>
                <CardDescription>End-to-end supply chain optimization and consulting</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Route optimization</li>
                  <li>• Real-time tracking</li>
                  <li>• Performance analytics</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">About {(process.env.NEXT_PUBLIC_MY_APP_NAME ?? 'safili').charAt(0).toUpperCase() + process.env.NEXT_PUBLIC_MY_APP_NAME?.slice(1).toLowerCase()}</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                With over 25 years of experience in the logistics industry, {(process.env.NEXT_PUBLIC_MY_APP_NAME ?? 'safili').charAt(0).toUpperCase() + process.env.NEXT_PUBLIC_MY_APP_NAME?.slice(1).toLowerCase()} has established itself as a
                trusted partner for businesses worldwide. We pride ourselves on delivering reliable, efficient, and
                cost-effective transportation solutions.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Our commitment to excellence, combined with cutting-edge technology and a global network of partners,
                ensures that your cargo reaches its destination safely and on time, every time.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-2">25+</div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-2">150+</div>
                  <div className="text-sm text-muted-foreground">Countries Served</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-2">10K+</div>
                  <div className="text-sm text-muted-foreground">Happy Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-2">99.8%</div>
                  <div className="text-sm text-muted-foreground">On-Time Delivery</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/logistics-team-warehouse-operations.jpg"
                alt="Safiri team and operations"
                className="rounded-lg shadow-lg w-full"
              />
              <div className="absolute -bottom-6 -left-6 bg-accent text-accent-foreground p-6 rounded-lg shadow-lg">
                <Shield className="h-8 w-8 mb-2" />
                <div className="font-semibold">ISO Certified</div>
                <div className="text-sm opacity-90">Quality Assured</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section id="partners" className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Trusted Partners</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              We collaborate with industry leaders to provide you with the best logistics solutions
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
            {[
              { name: "DHL", logo: "/dhl-logo.png" },
              { name: "FedEx", logo: "/fedex-logo.png" },
              { name: "UPS", logo: "/generic-delivery-logo.png" },
              { name: "Maersk", logo: "/maersk-logo.jpg" },
              { name: "COSCO", logo: "/cosco-shipping-logo.jpg" },
              { name: "Emirates", logo: "/emirates-cargo-logo.jpg" },
              { name: "Lufthansa", logo: "/lufthansa-cargo-logo.jpg" },
              { name: "MSC", logo: "/msc-shipping-logo.jpg" },
              { name: "CMA CGM", logo: "/cma-cgm-logo.jpg" },
              { name: "Hapag-Lloyd", logo: "/hapag-lloyd-logo.jpg" },
              { name: "OOCL", logo: "/oocl-shipping-logo.jpg" },
              { name: "Evergreen", logo: "/evergreen-shipping-logo.jpg" },
            ].map((partner, index) => (
              <div
                key={index}
                className="flex items-center justify-center p-4 bg-card rounded-lg hover:shadow-md transition-shadow"
              >
                <img
                  src={partner.logo || "/placeholder.svg"}
                  alt={`${partner.name} logo`}
                  className="max-h-12 w-auto opacity-70 hover:opacity-100 transition-opacity"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Don't just take our word for it - hear from our satisfied customers
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <CardTitle className="text-lg">Exceptional Service</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {(process.env.NEXT_PUBLIC_MY_APP_NAME ?? 'safili').charAt(0).toUpperCase() + process.env.NEXT_PUBLIC_MY_APP_NAME?.slice(1).toLowerCase()} "has been our go-to partner for international shipping. Their reliability and customer
                  service are unmatched."
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-accent-foreground font-semibold">
                    JD
                  </div>
                  <div>
                    <div className="font-semibold">John Davis</div>
                    <div className="text-sm text-muted-foreground">CEO, TechCorp</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <CardTitle className="text-lg">Always On Time</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  "We've never had a late delivery with {(process.env.NEXT_PUBLIC_MY_APP_NAME ?? 'safili').charAt(0).toUpperCase() + process.env.NEXT_PUBLIC_MY_APP_NAME?.slice(1).toLowerCase()}. Their tracking system keeps us informed every
                  step of the way."
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-accent-foreground font-semibold">
                    SM
                  </div>
                  <div>
                    <div className="font-semibold">Sarah Martinez</div>
                    <div className="text-sm text-muted-foreground">Operations Manager, RetailPlus</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <CardTitle className="text-lg">Cost-Effective Solutions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  "They helped us optimize our supply chain and reduce costs by 30% while improving delivery times.
                  Highly recommended!"
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-accent-foreground font-semibold">
                    MR
                  </div>
                  <div>
                    <div className="font-semibold">Michael Rodriguez</div>
                    <div className="text-sm text-muted-foreground">Supply Chain Director, ManufacturingCo</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Ready to streamline your logistics? Contact us for a personalized quote
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12">
            <Card>
              <CardHeader>
                <CardTitle>Send Us a Message</CardTitle>
                <CardDescription>Fill out the form below and we'll get back to you within 24 hours</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">First Name</label>
                    <Input placeholder="John" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Last Name</label>
                    <Input placeholder="Doe" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Email</label>
                  <Input type="email" placeholder="john@company.com" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Company</label>
                  <Input placeholder="Your Company Name" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Message</label>
                  <Textarea placeholder="Tell us about your logistics needs..." rows={4} />
                </div>
                <Button className="w-full">Send Message</Button>
              </CardContent>
            </Card>

            <div className="space-y-8">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <MapPin className="h-6 w-6 text-accent mt-1" />
                    <div>
                      <h3 className="font-semibold mb-2">Headquarters</h3>
                      <p className="text-muted-foreground">
                        123 Logistics Avenue
                        <br />
                        Global Trade Center
                        <br />
                        New York, NY 10001
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <Phone className="h-6 w-6 text-accent mt-1" />
                    <div>
                      <h3 className="font-semibold mb-2">Phone</h3>
                      <p className="text-muted-foreground">
                        +1 (555) 123-4567
                        <br />
                        24/7 Customer Support
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <Mail className="h-6 w-6 text-accent mt-1" />
                    <div>
                      <h3 className="font-semibold mb-2">Email</h3>
                      <p className="text-muted-foreground">
                        info@safiri.com
                        <br />
                        quotes@safirilogistics.com
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="bg-accent text-accent-foreground p-6 rounded-lg">
                <h3 className="font-semibold mb-2 flex items-center">
                  <Clock className="h-5 w-5 mr-2" />
                  Business Hours
                </h3>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span>Monday - Friday:</span>
                    <span>8:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday:</span>
                    <span>9:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday:</span>
                    <span>Emergency Only</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Truck className="h-8 w-8" />
                <span className="text-2xl font-bold">{process.env.NEXT_PUBLIC_MY_APP_NAME}</span>
              </div>
              <p className="text-primary-foreground/80 mb-4 leading-relaxed">
                Your trusted partner for {(process.env.NEXT_PUBLIC_MY_APP_NAME ?? 'safili').charAt(0).toUpperCase() + process.env.NEXT_PUBLIC_MY_APP_NAME?.slice(1).toLowerCase()} solutions. Connecting businesses worldwide with reliable
                transportation services.
              </p>
              <div className="flex space-x-4">
                <Badge variant="secondary">ISO 9001</Badge>
                <Badge variant="secondary">ISO 14001</Badge>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-primary-foreground/80">
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Ground Transportation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Ocean Freight
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Air Cargo
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Warehousing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Customs Clearance
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-primary-foreground/80">
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    News & Updates
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Sustainability
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-primary-foreground/80">
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Track Shipment
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Customer Portal
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Emergency Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-primary-foreground/80">
            <p>&copy; 2024 {(process.env.NEXT_PUBLIC_MY_APP_NAME ?? 'safili').charAt(0).toUpperCase() + process.env.NEXT_PUBLIC_MY_APP_NAME?.slice(1).toLowerCase()}. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
