

import { useState } from "react";
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "anushayelama1@gmail.com",
      href: "mailto:anushayelama1@gmail.com",
      color: "brand-orange-bright"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+1 (980) 895-1248",
      // href: "tel:+19808951248",
      color: "brand-purple"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Indianapolis, IN",
      // href: "#",
      color: "golden"
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      // href: "https://github.com/sowmyamogireddy", // from resume
      color: "text-foreground hover:text-brand-orange-bright"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/anusha-yelama",
      color: "text-foreground hover:text-brand-orange-bright"
    },
    // {
    //   icon: Twitter,
    //   label: "Twitter",
    //   href: "https://twitter.com/sowmyamogi", // if provided in resume
    //   color: "text-foreground hover:text-brand-orange-bright"
    // }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-gradient-skills via-background to-background relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-brand-orange-bright/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-brand-purple/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-golden/5 rounded-full blur-2xl animate-float-slow"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-text bg-clip-text text-transparent">Get In Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-orange-glow rounded-full mx-auto mb-6"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to discuss your next project or explore collaboration opportunities? Let's connect!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                <Send className="w-6 h-6 text-brand-orange-bright" />
                Send a Message
              </h3>
              <p className="text-muted-foreground">
                Fill out the form below and I'll get back to you as soon as possible.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-foreground">
                    Full Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-card/50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-orange-bright/50 focus:border-brand-orange-bright transition-all duration-300"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-foreground">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-card/50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-orange-bright/50 focus:border-brand-orange-bright transition-all duration-300"
                    placeholder="your.email@example.com"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium text-foreground">
                  Subject *
                </label>
                <input
                  id="subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 bg-card/50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-orange-bright/50 focus:border-brand-orange-bright transition-all duration-300"
                  placeholder="What's this about?"
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-foreground">
                  Message *
                </label>
                <textarea
                  id="message"
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-card/50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-orange-bright/50 focus:border-brand-orange-bright transition-all duration-300 resize-none"
                  placeholder="Tell me about your project or how I can help..."
                  required
                />
              </div>

              <Button
                type="submit"
                variant="hero"
                size="lg"
                className="w-full group"
              >
                <Send className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform" />
                Send Message
              </Button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                <Phone className="w-6 h-6 text-brand-orange-bright" />
                Contact Information
              </h3>
              <p className="text-muted-foreground">
                Prefer to reach out directly? Here are my contact details.
              </p>
            </div>

            {/* Contact Cards */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon;
                return (
                  <a
                    key={index}
                    href={info.href}
                    className="group block bg-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-border/50 hover:border-brand-orange-bright/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-xl bg-${info.color}/10 group-hover:scale-110 transition-transform`}>
                        <IconComponent className={`w-6 h-6 text-${info.color}`} />
                      </div>
                      <div>
                        <div className="font-medium text-muted-foreground text-sm">{info.label}</div>
                        <div className="font-semibold text-foreground group-hover:text-brand-orange-bright transition-colors">
                          {info.value}
                        </div>
                      </div>
                      {/* <ExternalLink className="w-4 h-4 text-muted-foreground ml-auto opacity-0 group-hover:opacity-100 transition-opacity" /> */}
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Social Links */}
            <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-border/50">
              <h4 className="font-bold text-foreground mb-4">Connect on Social Media</h4>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-3 rounded-xl bg-muted/50 ${social.color} transition-all duration-300 hover:scale-110 hover:shadow-lg`}
                      aria-label={social.label}
                    >
                      <IconComponent className="w-6 h-6" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Availability Status */}
            <div className="bg-gradient-to-r from-brand-orange-bright/10 to-brand-purple/10 rounded-2xl p-6 border border-brand-orange-bright/20 text-center">
              <div className="w-4 h-4 bg-green-500 rounded-full mx-auto mb-3 animate-pulse"></div>
              <h4 className="font-bold text-foreground mb-2">Available for New Projects</h4>
              <p className="text-muted-foreground text-sm">
                Currently accepting new Cloud, DevOps, and Infrastructure Automation projects
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-brand-orange-bright/5 to-brand-purple/5 rounded-3xl p-8 border border-brand-orange-bright/10">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Whether you need to build secure cloud infrastructure or automate your delivery pipelines,
              I am equipped to transform your operations with scalable DevOps solutions and cloud-native architectures.
            </p>
            {/* <Button variant="hero" size="lg" className="group">
              <Mail className="w-5 h-5 mr-2" />
              Let's Discuss Your Project
            </Button> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
