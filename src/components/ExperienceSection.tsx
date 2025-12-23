import { Briefcase, MapPin, Calendar, TrendingUp, Code, Database, Zap } from "lucide-react";

const ExperienceSection = () => {
  const experiences = [
    {
      position: "Graduate Assistant - Data Analytics",
      company: "University of Bridgeport",
      location: "Bridgeport, CT",
      duration: "Oct 2023 - Present",
      type: "Full-time",
      description:
        "Analyzing multi-year event data using Python, Pandas, and SQL to identify participation trends and seasonal patterns, improving planning decisions and raising forecasting accuracy by 30%.",
      achievements: [
        "Analyzed multi-year event data using Python, Pandas, and SQL to identify participation trends and seasonal patterns, improving planning decisions and raising forecasting accuracy by 30%.",
        "Built Python based cleaning and transformation routines that standardized attendance datasets, reducing manual preparation time by 20% and improving reporting consistency.",
        "Designed Power BI dashboards to illustrate engagement metrics, demographic patterns, and resource usage, enabling clearer data driven scheduling decisions.",
        "Applied Scikit-learn classification methods to segment student groups by engagement levels, strengthening targeted outreach and increasing repeat participation rates.",
        "Automated weekly and monthly reporting workflows with Python and SQL, cutting repetitive workload by 40% and accelerating delivery of insights to academic teams.",
        "Improved data access efficiency by restructuring SQL extraction queries, increasing retrieval speed by 25% for analytics and modeling tasks.",
        "Partnered with IT teams to stabilize data ingestion pipelines and resolve workflow issues, achieving a 95% processing success rate and ensuring availability of reliable datasets."
      ],
      technologies: ["Python", "Pandas", "SQL", "Power BI", "Scikit-learn", "PostgreSQL", "MySQL"],
      icon: "📊",
      color: "brand-orange-bright"
    },
    {
      position: "Data Scientist",
      company: "ADP India",
      location: "Hyderabad, India",
      duration: "Jun 2022 - Dec 2022",
      type: "Full-time",
      description:
        "Audited pension datasets with Python, Pandas, and SQL to identify inconsistent entries, improving anomaly detection accuracy by 18% and strengthening audit reliability.",
      achievements: [
        "Audited pension datasets with Python, Pandas, and SQL to identify inconsistent entries, improving anomaly detection accuracy by 18% and strengthening audit reliability.",
        "Cleaned and standardized 20,000+ financial records using structured preprocessing steps, increasing dataset accuracy to 99.9% and ensuring reliable inputs for downstream analytics and modeling.",
        "Engineered features and performed statistical checks to improve model stability, helping analysts interpret irregular financial patterns more clearly.",
        "Built Python scripts to automate validation and cleaning workflows, reducing manual verification by 40% and accelerating preparation of daily analysis files.",
        "Optimized 20+ SQL queries by restructuring joins and indexing tables, cutting execution time and improving access to updated pension metrics for operations teams.",
        "Documented preprocessing logic, feature rules, and model assumptions in clear technical notes to maintain consistency across compliance focused analytics processes.",
        "Collaborated with analytics and engineering teams to integrate validated datasets and model outputs into dashboards, improving visibility of pension trends for decision makers."
      ],
      technologies: ["Python", "Pandas", "SQL", "NumPy", "Data Cleaning", "Feature Engineering"],
      icon: "💼",
      color: "brand-purple"
    }
  ];

  const skills = [
    { name: "Machine Learning", level: 85, icon: "🤖" },
    { name: "Data Visualization", level: 90, icon: "📊" },
    { name: "Statistical Analysis", level: 88, icon: "📐" },
    { name: "Feature Engineering", level: 92, icon: "🔧" }
  ];

  return (
    <section
      id="experience"
      className="py-20 bg-gradient-to-br from-background to-gradient-skills relative overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full opacity-5 animate-float-slow"
            style={{
              width: `${60 + i * 20}px`,
              height: `${60 + i * 20}px`,
              left: `${10 + i * 20}%`,
              top: `${15 + (i % 2) * 40}%`,
              animationDelay: `${i * 1.5}s`,
              background:
                i % 3 === 0
                  ? "var(--brand-orange-bright)"
                  : i % 3 === 1
                    ? "var(--brand-purple)"
                    : "var(--golden)",
              filter: "blur(50px)"
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-text bg-clip-text text-transparent">
              Professional Experience
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-orange-glow rounded-full mx-auto mb-6"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A journey of growth, data-driven decision-making, and delivering impactful analytics solutions
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Experience Timeline */}
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center gap-3 mb-8">
              <Briefcase className="w-8 h-8 text-brand-orange-bright" />
              <h3 className="text-2xl font-bold text-foreground">Career Journey</h3>
            </div>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-orange-glow opacity-30"></div>

              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className="relative mb-12 group"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  {/* Timeline Node */}
                  <div className="absolute left-4 top-6 z-10">
                    <div
                      className={`w-8 h-8 bg-gradient-to-br from-${exp.color} to-${exp.color}/80 rounded-full flex items-center justify-center text-lg shadow-lg group-hover:scale-125 transition-transform`}
                    >
                      {exp.icon}
                    </div>
                    <div
                      className={`absolute inset-0 bg-${exp.color}/30 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity`}
                    ></div>
                  </div>

                  {/* Content Card */}
                  <div className="ml-16 bg-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-border/50 hover:border-brand-orange-bright/30 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between mb-4">
                      <div>
                        <h4 className="text-xl font-bold text-foreground mb-1 group-hover:text-brand-orange-bright transition-colors">
                          {exp.position}
                        </h4>
                        <p className="text-brand-orange-bright font-semibold">
                          {exp.company}
                        </p>
                      </div>
                      <div className="text-right">
                        <div
                          className={`bg-${exp.color}/10 text-${exp.color} px-3 py-1 rounded-full text-sm font-medium mb-1`}
                        >
                          {exp.type}
                        </div>
                      </div>
                    </div>

                    {/* Meta Info */}
                    <div className="flex flex-wrap gap-4 mb-4 text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">{exp.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{exp.location}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-muted-foreground mb-4">{exp.description}</p>

                    {/* Achievements */}
                    <div className="mb-4">
                      <h5 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-brand-orange-bright" />
                        Key Achievements
                      </h5>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, achIndex) => (
                          <li
                            key={achIndex}
                            className="flex items-start gap-2 text-muted-foreground"
                          >
                            <div className="w-1.5 h-1.5 bg-brand-orange-bright rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-sm">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h5 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                        <Code className="w-4 h-4 text-brand-orange-bright" />
                        Technologies Used
                      </h5>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className={`bg-${exp.color}/10 text-${exp.color} px-2 py-1 rounded-lg text-xs font-medium border border-${exp.color}/20 hover:scale-105 transition-transform`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Sidebar */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 mb-8">
              <Zap className="w-8 h-8 text-brand-orange-bright" />
              <h3 className="text-2xl font-bold text-foreground">Core Skills</h3>
            </div>

            {/* Professional Skills */}
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-border/50 hover:border-brand-orange-bright/30 transition-all duration-300 hover:shadow-xl"
                  style={{ animationDelay: `${0.6 + index * 0.1}s` }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{skill.icon}</span>
                      <span className="font-semibold text-foreground">
                        {skill.name}
                      </span>
                    </div>
                    <span className="text-brand-orange-bright font-bold">
                      {skill.level}%
                    </span>
                  </div>

                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-orange-glow rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Experience Summary */}
            <div className="bg-gradient-to-br from-brand-orange-bright/10 to-brand-purple/10 rounded-2xl p-6 border border-brand-orange-bright/20">
              <div className="text-center">
                <Database className="w-12 h-12 text-brand-orange-bright mx-auto mb-4" />
                <h4 className="font-bold text-foreground mb-2">2+ Years</h4>
                <p className="text-muted-foreground text-sm mb-4">
                  Professional Data Science & Analytics Experience
                </p>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-brand-orange-bright">5+</div>
                    <div className="text-xs text-muted-foreground">ML Projects</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-brand-orange-bright">2</div>
                    <div className="text-xs text-muted-foreground">Organizations</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
