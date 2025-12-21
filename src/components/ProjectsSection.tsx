

import { useState } from "react";
import { Eye, Code, Database, Cloud, Briefcase } from "lucide-react";
import { Badge } from "./ui/badge";

const ProjectsSection = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const projects = [
    {
      id: 1,
      title: "Cloud-Based Risk & Fraud Analytics Platform",
      description:
        "Built a risk and fraud detection pipeline that collected and analyzed financial transactions in real time using Azure Data Factory, Databricks, and AWS Lambda, helping the analytics team flag anomalies faster.",
      category: "cloud",
      technologies: ["Azure Data Factory", "Databricks", "AWS Lambda", "Terraform", "Azure DevOps", "Grafana", "CloudWatch"],
      imageUrl: "/cloud-fraud-analytics.svg",
      highlights: ["Real-time Analytics", "70% Faster Setup", "30% Faster Detection"],
      featured: true
    },
    {
      id: 2,
      title: "Cloud-Native Patient Data Integration System",
      description:
        "Designed a secure data processing workflow using Azure Functions, Event Grid, and Blob Storage to bring together patient information from EHR and wearable IoT devices in near real time with full HIPAA compliance.",
      category: "devsecops",
      technologies: ["Azure Functions", "Event Grid", "Blob Storage", "Azure Key Vault", "AKS", "GitHub Actions", "RBAC"],
      imageUrl: "/patient-data-integration.svg",
      highlights: ["99.9% Uptime", "HIPAA Compliant", "Automated Encryption"],
      featured: true
    }
  ];

  const filters = [
    { key: "all", label: "All Projects", icon: Code },
    { key: "cloud", label: "Cloud Infrastructure", icon: Cloud },
    { key: "devsecops", label: "DevSecOps", icon: Briefcase }
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section
      id="projects"
      className="py-10 bg-gradient-to-br from-background to-gradient-skills relative overflow-hidden"
    >
      {/* Background Glow Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute w-40 h-40 bg-brand-orange-bright rounded-full opacity-5 animate-rotate-3d"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 4}s`,
              filter: "blur(80px)"
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-text bg-clip-text text-transparent">Featured Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Showcasing cloud infrastructure automation, DevSecOps practices, and secure multi-cloud solutions.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => {
            const IconComponent = filter.icon;
            return (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`group relative px-6 py-3 rounded-2xl font-medium transition-all duration-300 transform hover:scale-105 ${activeFilter === filter.key
                  ? "bg-brand-orange-bright text-white shadow-orange-glow"
                  : "bg-card hover:bg-card/80 text-muted-foreground hover:text-foreground border border-border/50"
                  }`}
              >
                <div className="flex items-center gap-2">
                  <IconComponent className="w-5 h-5" />
                  <span>{filter.label}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className={`group relative bg-card rounded-3xl overflow-hidden shadow-card-3d hover:shadow-3d-hover transition-all duration-500 transform hover:-translate-y-4 hover:rotate-1 border border-border/50 ${project.featured ? "ring-2 ring-brand-orange-bright/30" : ""
                }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Background Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-orange-bright/5 to-brand-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Featured Badge */}
              {project.featured && (
                <div className="absolute top-4 right-4 z-20">
                  <Badge className="bg-brand-orange-bright text-white font-semibold px-3 py-1 shadow-lg animate-glow-pulse">
                    Featured
                  </Badge>
                </div>
              )}

              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              {/* Content */}
              <div className="p-6 relative z-10">
                <h3 className="text-xl font-bold mb-3 group-hover:text-brand-orange-bright transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Highlights */}
                <div className="mb-4 flex flex-wrap gap-2">
                  {project.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="text-xs bg-brand-orange-light/20 text-brand-orange-bright px-2 py-1 rounded-full font-medium"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="text-xs border-brand-orange-bright/30 text-muted-foreground hover:text-brand-orange-bright hover:border-brand-orange-bright transition-colors"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
