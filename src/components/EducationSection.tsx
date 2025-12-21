

import { GraduationCap, Award, Calendar, MapPin, ExternalLink } from "lucide-react";

const EducationSection = () => {
  const education = [
    {
      degree: "Master of Science",
      field: "Computer Science",
      institution: "University of Central Missouri",
      location: "Missouri, USA",
      year: "Jan 2023 - May 2024",
      grade: "",
      description:
        "Focused on Cloud Computing, Distributed Systems, and DevOps practices. Gained expertise in cloud architecture, automation, and containerization.",
      icon: "🎓"
    },
    {
      degree: "Bachelor of Science",
      field: "Computer Science",
      institution: "Annamacharya Institute of Technology",
      location: "Rajampet, India",
      year: "Aug 2017 - Jun 2021",
      grade: "",
      description:
        "Foundational studies in computer science, software engineering, and programming with strong focus on system design.",
      icon: "📊"
    },
  ];

  const certifications = [
    {
      title: "Continuous Integration and Continuous Deployment",
      issuer: "LinkedIn Learning",
      badge: "🔄",
      skills: ["CI/CD", "Jenkins", "Azure Pipelines", "Automation"]
    },
    {
      title: "Docker and Kubernetes for Developers",
      issuer: "Coursera",
      badge: "🐳",
      skills: ["Docker", "Kubernetes", "Containerization", "Orchestration"]
    },
    {
      title: "DevOps Foundations: Lean and Agile",
      issuer: "LinkedIn Learning",
      badge: "⚙️",
      skills: ["DevOps", "Agile", "Lean", "Continuous Improvement"]
    },
    {
      title: "Cloud Infrastructure and Services",
      issuer: "Coursera",
      badge: "☁️",
      skills: ["Cloud Architecture", "Azure", "AWS", "Infrastructure"]
    },
    {
      title: "Monitoring and Observability with Prometheus and Grafana",
      issuer: "LinkedIn Learning",
      badge: "📊",
      skills: ["Prometheus", "Grafana", "Monitoring", "Observability"]
    }
  ];

  return (
    <section
      id="education"
      className="py-20 bg-gradient-to-br from-gradient-skills via-background to-background relative overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-40 h-40 bg-brand-orange-bright/10 rounded-full blur-3xl animate-float-slow"></div>
        <div
          className="absolute bottom-20 right-10 w-60 h-60 bg-brand-purple/10 rounded-full blur-3xl animate-float-slow"
          style={{ animationDelay: "2s" }}
        ></div>
        <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-golden/10 rounded-full blur-2xl animate-pulse"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-text bg-clip-text text-transparent">
              Education & Certifications
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-orange-glow rounded-full mx-auto mb-6"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Academic achievements and professional certifications in Cloud Computing, DevOps, and Infrastructure Automation
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education Timeline */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="w-8 h-8 text-brand-orange-bright" />
              <h3 className="text-2xl font-bold text-foreground">Education</h3>
            </div>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-orange-glow opacity-30"></div>

              {education.map((edu, index) => (
                <div
                  key={index}
                  className="relative flex gap-6 mb-12 group"
                  style={{ animationDelay: `${index * 0.2} s` }}
                >
                  {/* Timeline Dot */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-brand-orange-bright to-brand-orange rounded-full flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform">
                      {edu.icon}
                    </div>
                    <div className="absolute inset-0 bg-brand-orange-bright/30 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>

                  {/* Content Card */}
                  <div className="flex-1 bg-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-border/50 hover:border-brand-orange-bright/30 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="text-xl font-bold text-foreground mb-1">
                          {edu.degree}
                        </h4>
                        <p className="text-brand-orange-bright font-semibold">
                          {edu.field}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="bg-brand-orange-bright/10 text-brand-orange-bright px-3 py-1 rounded-full text-sm font-medium">
                          {edu.year}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="w-4 h-4" />
                        <span>
                          {edu.institution}, {edu.location}
                        </span>
                      </div>
                    </div>

                    <p className="text-muted-foreground">{edu.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Grid */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 mb-8">
              <Award className="w-8 h-8 text-brand-orange-bright" />
              <h3 className="text-2xl font-bold text-foreground">
                Certifications
              </h3>
            </div>

            <div className="grid gap-6">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="group bg-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-border/50 hover:border-brand-orange-bright/30 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 relative overflow-hidden"
                  style={{ animationDelay: `${0.4 + index * 0.1} s` }}
                >
                  {/* Background Glow */}
                  <div className="absolute inset-0 bg-gradient-orange-glow opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>

                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{cert.badge}</span>
                        <div>
                          <h4 className="font-bold text-foreground group-hover:text-brand-orange-bright transition-colors">
                            {cert.title}
                          </h4>
                          <p className="text-muted-foreground">{cert.issuer}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        {/* <div className="bg-brand-purple/10 text-brand-purple px-3 py-1 rounded-full text-sm font-medium">
                          {cert.year}
                        </div> */}
                      </div>
                    </div>

                    {/* Skills Tags */}
                    <div className="flex flex-wrap gap-2">
                      {cert.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="bg-golden/10 text-golden px-2 py-1 rounded-lg text-xs font-medium border border-golden/20"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* Verify Link */}
                    {/* <div className="mt-4 pt-4 border-t border-border/30"> */}
                    {/* <button className="flex items-center gap-2 text-brand-orange-bright hover:text-brand-orange transition-colors text-sm font-medium"> */}
                    {/* <ExternalLink className="w-4 h-4" /> */}
                    {/* Verify Certificate */}
                    {/* </button> */}
                    {/* </div> */}
                  </div>
                </div>
              ))}
            </div>

            {/* Achievement Summary */}
            <div className="bg-gradient-to-r from-brand-orange-bright/10 to-brand-purple/10 rounded-2xl p-6 border border-brand-orange-bright/20 text-center">
              <div className="text-3xl mb-2">🎯</div>
              <h4 className="font-bold text-foreground mb-2">
                Continuous Learning
              </h4>
              <p className="text-muted-foreground text-sm">
                Dedicated to expanding my expertise in cloud platforms, DevOps automation,
                and infrastructure security through hands-on projects and industry
                certifications.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
