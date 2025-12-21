// import { Briefcase, MapPin, Calendar, TrendingUp, Code, Database, Zap } from "lucide-react";

// const ExperienceSection = () => {
//   const experiences = [
//     {
//       position: "Senior SAP Developer",
//       company: "Enterprise Solutions Inc.",
//       location: "Bangalore, India",
//       duration: "2022 - Present",
//       type: "Full-time",
//       description: "Leading SAP development initiatives for large-scale enterprise applications, specializing in S/4HANA migration and custom ABAP development.",
//       achievements: [
//         "Migrated 15+ legacy SAP modules to S/4HANA, improving system performance by 40%",
//         "Developed custom Fiori applications serving 1000+ daily active users",
//         "Led a team of 5 developers in delivering critical business solutions",
//         "Implemented OData services for seamless front-end integration"
//       ],
//       technologies: ["SAP ABAP", "S/4HANA", "Fiori", "OData", "CDS Views", "HANA"],
//       icon: "🚀",
//       color: "brand-orange-bright"
//     },
//     {
//       position: "Full Stack Java Developer",
//       company: "TechCorp Solutions",
//       location: "Pune, India", 
//       duration: "2020 - 2022",
//       type: "Full-time",
//       description: "Developed and maintained enterprise web applications using Java Spring Boot and React.js, focusing on scalable microservices architecture.",
//       achievements: [
//         "Built 10+ RESTful microservices handling 100K+ daily requests",
//         "Developed responsive React.js applications with 99.9% uptime",
//         "Optimized database queries reducing response time by 60%",
//         "Implemented CI/CD pipelines using Jenkins and Docker"
//       ],
//       technologies: ["Java", "Spring Boot", "React.js", "MySQL", "Docker", "AWS"],
//       icon: "☕",
//       color: "brand-purple"
//     },
//     {
//       position: "Software Developer",
//       company: "Innovation Labs",
//       location: "Chennai, India",
//       duration: "2019 - 2020", 
//       type: "Full-time",
//       description: "Entry-level position focusing on full-stack development and learning enterprise software development practices.",
//       achievements: [
//         "Developed 5+ web applications using modern JavaScript frameworks",
//         "Collaborated with senior developers on large-scale projects",
//         "Contributed to code reviews and maintained coding standards",
//         "Gained expertise in database design and optimization"
//       ],
//       technologies: ["JavaScript", "Node.js", "React", "PostgreSQL", "Git", "Agile"],
//       icon: "🌱",
//       color: "golden"
//     }
//   ];

//   const skills = [
//     { name: "Team Leadership", level: 85, icon: "👥" },
//     { name: "Problem Solving", level: 95, icon: "🧩" },
//     { name: "System Architecture", level: 80, icon: "🏗️" },
//     { name: "Agile Methodology", level: 90, icon: "🔄" }
//   ];

//   return (
//     <section id="experience" className="py-20 bg-gradient-to-br from-background to-gradient-skills relative overflow-hidden">
//       {/* Animated Background */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         {[...Array(5)].map((_, i) => (
//           <div
//             key={i}
//             className="absolute rounded-full opacity-5 animate-float-slow"
//             style={{
//               width: `${60 + i * 20}px`,
//               height: `${60 + i * 20}px`,
//               left: `${10 + i * 20}%`,
//               top: `${15 + (i % 2) * 40}%`,
//               animationDelay: `${i * 1.5}s`,
//               background: i % 3 === 0 ? 'var(--brand-orange-bright)' : 
//                          i % 3 === 1 ? 'var(--brand-purple)' : 'var(--golden)',
//               filter: 'blur(50px)',
//             }}
//           />
//         ))}
//       </div>

//       <div className="container mx-auto px-6 relative z-10">
//         {/* Section Header */}
//         <div className="text-center mb-16">
//           <h2 className="text-4xl lg:text-5xl font-bold mb-6">
//             <span className="bg-gradient-text bg-clip-text text-transparent">Professional Experience</span>
//           </h2>
//           <div className="w-20 h-1 bg-gradient-orange-glow rounded-full mx-auto mb-6"></div>
//           <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
//             A journey of growth, innovation, and technical excellence in enterprise software development
//           </p>
//         </div>

//         <div className="grid lg:grid-cols-3 gap-12">
//           {/* Experience Timeline */}
//           <div className="lg:col-span-2 space-y-8">
//             <div className="flex items-center gap-3 mb-8">
//               <Briefcase className="w-8 h-8 text-brand-orange-bright" />
//               <h3 className="text-2xl font-bold text-foreground">Career Journey</h3>
//             </div>

//             <div className="relative">
//               {/* Timeline Line */}
//               <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-orange-glow opacity-30"></div>

//               {experiences.map((exp, index) => (
//                 <div
//                   key={index}
//                   className="relative mb-12 group"
//                   style={{ animationDelay: `${index * 0.2}s` }}
//                 >
//                   {/* Timeline Node */}
//                   <div className="absolute left-4 top-6 z-10">
//                     <div className={`w-8 h-8 bg-gradient-to-br from-${exp.color} to-${exp.color}/80 rounded-full flex items-center justify-center text-lg shadow-lg group-hover:scale-125 transition-transform`}>
//                       {exp.icon}
//                     </div>
//                     <div className={`absolute inset-0 bg-${exp.color}/30 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity`}></div>
//                   </div>

//                   {/* Content Card */}
//                   <div className="ml-16 bg-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-border/50 hover:border-brand-orange-bright/30 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
//                     {/* Header */}
//                     <div className="flex flex-wrap items-start justify-between mb-4">
//                       <div>
//                         <h4 className="text-xl font-bold text-foreground mb-1 group-hover:text-brand-orange-bright transition-colors">
//                           {exp.position}
//                         </h4>
//                         <p className="text-brand-orange-bright font-semibold">{exp.company}</p>
//                       </div>
//                       <div className="text-right">
//                         <div className={`bg-${exp.color}/10 text-${exp.color} px-3 py-1 rounded-full text-sm font-medium mb-1`}>
//                           {exp.type}
//                         </div>
//                       </div>
//                     </div>

//                     {/* Meta Info */}
//                     <div className="flex flex-wrap gap-4 mb-4 text-muted-foreground">
//                       <div className="flex items-center gap-1">
//                         <Calendar className="w-4 h-4" />
//                         <span className="text-sm">{exp.duration}</span>
//                       </div>
//                       <div className="flex items-center gap-1">
//                         <MapPin className="w-4 h-4" />
//                         <span className="text-sm">{exp.location}</span>
//                       </div>
//                     </div>

//                     {/* Description */}
//                     <p className="text-muted-foreground mb-4">{exp.description}</p>

//                     {/* Achievements */}
//                     <div className="mb-4">
//                       <h5 className="font-semibold text-foreground mb-2 flex items-center gap-2">
//                         <TrendingUp className="w-4 h-4 text-brand-orange-bright" />
//                         Key Achievements
//                       </h5>
//                       <ul className="space-y-2">
//                         {exp.achievements.map((achievement, achIndex) => (
//                           <li key={achIndex} className="flex items-start gap-2 text-muted-foreground">
//                             <div className="w-1.5 h-1.5 bg-brand-orange-bright rounded-full mt-2 flex-shrink-0"></div>
//                             <span className="text-sm">{achievement}</span>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>

//                     {/* Technologies */}
//                     <div>
//                       <h5 className="font-semibold text-foreground mb-2 flex items-center gap-2">
//                         <Code className="w-4 h-4 text-brand-orange-bright" />
//                         Technologies Used
//                       </h5>
//                       <div className="flex flex-wrap gap-2">
//                         {exp.technologies.map((tech, techIndex) => (
//                           <span
//                             key={techIndex}
//                             className={`bg-${exp.color}/10 text-${exp.color} px-2 py-1 rounded-lg text-xs font-medium border border-${exp.color}/20 hover:scale-105 transition-transform`}
//                           >
//                             {tech}
//                           </span>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Skills Sidebar */}
//           <div className="space-y-8">
//             <div className="flex items-center gap-3 mb-8">
//               <Zap className="w-8 h-8 text-brand-orange-bright" />
//               <h3 className="text-2xl font-bold text-foreground">Core Skills</h3>
//             </div>

//             {/* Professional Skills */}
//             <div className="space-y-6">
//               {skills.map((skill, index) => (
//                 <div
//                   key={index}
//                   className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-border/50 hover:border-brand-orange-bright/30 transition-all duration-300 hover:shadow-xl"
//                   style={{ animationDelay: `${0.6 + index * 0.1}s` }}
//                 >
//                   <div className="flex items-center justify-between mb-3">
//                     <div className="flex items-center gap-3">
//                       <span className="text-2xl">{skill.icon}</span>
//                       <span className="font-semibold text-foreground">{skill.name}</span>
//                     </div>
//                     <span className="text-brand-orange-bright font-bold">{skill.level}%</span>
//                   </div>

//                   <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
//                     <div
//                       className="h-full bg-gradient-orange-glow rounded-full transition-all duration-1000 ease-out"
//                       style={{ width: `${skill.level}%` }}
//                     ></div>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* Experience Summary */}
//             <div className="bg-gradient-to-br from-brand-orange-bright/10 to-brand-purple/10 rounded-2xl p-6 border border-brand-orange-bright/20">
//               <div className="text-center">
//                 <Database className="w-12 h-12 text-brand-orange-bright mx-auto mb-4" />
//                 <h4 className="font-bold text-foreground mb-2">5+ Years</h4>
//                 <p className="text-muted-foreground text-sm mb-4">
//                   Enterprise Software Development
//                 </p>
//                 <div className="grid grid-cols-2 gap-4 text-center">
//                   <div>
//                     <div className="text-2xl font-bold text-brand-orange-bright">50+</div>
//                     <div className="text-xs text-muted-foreground">Projects</div>
//                   </div>
//                   <div>
//                     <div className="text-2xl font-bold text-brand-orange-bright">3</div>
//                     <div className="text-xs text-muted-foreground">Companies</div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ExperienceSection;


// import { Briefcase, MapPin, Calendar, TrendingUp, Code, Database, Zap } from "lucide-react";

// const ExperienceSection = () => {
//   const experiences = [
//     {
//       position: "Data Analyst",
//       company: "Siri InfoSolutions",
//       location: "New Jersey, USA",
//       duration: "Sep 2023 – Present",
//       type: "Full-time",
//       description:
//         "Perform data analysis and reporting for business decision-making, focusing on cleaning, transforming, and visualizing datasets to uncover actionable insights.",
//       achievements: [
//         "Designed and maintained interactive dashboards in Power BI and Tableau for real-time business KPIs.",
//         "Automated ETL workflows using SQL and Python, reducing manual processing by 30%.",
//         "Collaborated with cross-functional teams to deliver ad-hoc analytical solutions.",
//         "Created advanced DAX calculations and data models to support predictive reporting."
//       ],
//       technologies: ["Power BI", "Tableau", "SQL", "Python", "Excel", "DAX"],
//       icon: "📊",
//       color: "brand-orange-bright"
//     },
//     {
//       position: "Graduate Assistant – Data Analytics",
//       company: "Sacred Heart University",
//       location: "Fairfield, CT, USA",
//       duration: "Jan 2023 – Aug 2023",
//       type: "Part-time",
//       description:
//         "Supported faculty in research projects and performed analytical tasks involving data visualization, statistical analysis, and reporting.",
//       achievements: [
//         "Cleaned and transformed large datasets for academic research purposes.",
//         "Developed Power BI dashboards to present research findings interactively.",
//         "Assisted in predictive modeling using Python and scikit-learn.",
//         "Trained graduate students on data analytics tools and best practices."
//       ],
//       technologies: ["Python", "Power BI", "Excel", "SQL", "Tableau"],
//       icon: "🎓",
//       color: "brand-purple"
//     },
//     {
//       position: "Data Analyst Intern",
//       company: "Siri InfoSolutions",
//       location: "New Jersey, USA",
//       duration: "Sep 2022 – Dec 2022",
//       type: "Internship",
//       description:
//         "Worked on client analytics projects focusing on business intelligence, data visualization, and automation.",
//       achievements: [
//         "Built Tableau dashboards to monitor workforce analytics.",
//         "Created SQL queries to extract, aggregate, and report KPIs.",
//         "Documented processes for data cleaning and validation.",
//         "Enhanced reports with calculated fields and filters."
//       ],
//       technologies: ["Tableau", "SQL", "Excel", "Python"],
//       icon: "📈",
//       color: "golden"
//     }
//   ];

//   const skills = [
//     { name: "Data Visualization", level: 95, icon: "📊" },
//     { name: "Data Cleaning & Transformation", level: 90, icon: "🧹" },
//     { name: "Statistical Analysis", level: 85, icon: "📐" },
//     { name: "Business Intelligence", level: 92, icon: "📈" }
//   ];

//   return (
//     <section
//       id="experience"
//       className="py-20 bg-gradient-to-br from-background to-gradient-skills relative overflow-hidden"
//     >
//       {/* Animated Background */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         {[...Array(5)].map((_, i) => (
//           <div
//             key={i}
//             className="absolute rounded-full opacity-5 animate-float-slow"
//             style={{
//               width: `${60 + i * 20}px`,
//               height: `${60 + i * 20}px`,
//               left: `${10 + i * 20}%`,
//               top: `${15 + (i % 2) * 40}%`,
//               animationDelay: `${i * 1.5}s`,
//               background:
//                 i % 3 === 0
//                   ? "var(--brand-orange-bright)"
//                   : i % 3 === 1
//                   ? "var(--brand-purple)"
//                   : "var(--golden)",
//               filter: "blur(50px)"
//             }}
//           />
//         ))}
//       </div>

//       <div className="container mx-auto px-6 relative z-10">
//         {/* Section Header */}
//         <div className="text-center mb-16">
//           <h2 className="text-4xl lg:text-5xl font-bold mb-6">
//             <span className="bg-gradient-text bg-clip-text text-transparent">
//               Professional Experience
//             </span>
//           </h2>
//           <div className="w-20 h-1 bg-gradient-orange-glow rounded-full mx-auto mb-6"></div>
//           <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
//             A journey of growth, data-driven decision-making, and delivering impactful analytics solutions
//           </p>
//         </div>

//         <div className="grid lg:grid-cols-3 gap-12">
//           {/* Experience Timeline */}
//           <div className="lg:col-span-2 space-y-8">
//             <div className="flex items-center gap-3 mb-8">
//               <Briefcase className="w-8 h-8 text-brand-orange-bright" />
//               <h3 className="text-2xl font-bold text-foreground">Career Journey</h3>
//             </div>

//             <div className="relative">
//               {/* Timeline Line */}
//               <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-orange-glow opacity-30"></div>

//               {experiences.map((exp, index) => (
//                 <div
//                   key={index}
//                   className="relative mb-12 group"
//                   style={{ animationDelay: `${index * 0.2}s` }}
//                 >
//                   {/* Timeline Node */}
//                   <div className="absolute left-4 top-6 z-10">
//                     <div
//                       className={`w-8 h-8 bg-gradient-to-br from-${exp.color} to-${exp.color}/80 rounded-full flex items-center justify-center text-lg shadow-lg group-hover:scale-125 transition-transform`}
//                     >
//                       {exp.icon}
//                     </div>
//                     <div
//                       className={`absolute inset-0 bg-${exp.color}/30 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity`}
//                     ></div>
//                   </div>

//                   {/* Content Card */}
//                   <div className="ml-16 bg-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-border/50 hover:border-brand-orange-bright/30 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
//                     {/* Header */}
//                     <div className="flex flex-wrap items-start justify-between mb-4">
//                       <div>
//                         <h4 className="text-xl font-bold text-foreground mb-1 group-hover:text-brand-orange-bright transition-colors">
//                           {exp.position}
//                         </h4>
//                         <p className="text-brand-orange-bright font-semibold">
//                           {exp.company}
//                         </p>
//                       </div>
//                       <div className="text-right">
//                         <div
//                           className={`bg-${exp.color}/10 text-${exp.color} px-3 py-1 rounded-full text-sm font-medium mb-1`}
//                         >
//                           {exp.type}
//                         </div>
//                       </div>
//                     </div>

//                     {/* Meta Info */}
//                     <div className="flex flex-wrap gap-4 mb-4 text-muted-foreground">
//                       <div className="flex items-center gap-1">
//                         <Calendar className="w-4 h-4" />
//                         <span className="text-sm">{exp.duration}</span>
//                       </div>
//                       <div className="flex items-center gap-1">
//                         <MapPin className="w-4 h-4" />
//                         <span className="text-sm">{exp.location}</span>
//                       </div>
//                     </div>

//                     {/* Description */}
//                     <p className="text-muted-foreground mb-4">{exp.description}</p>

//                     {/* Achievements */}
//                     <div className="mb-4">
//                       <h5 className="font-semibold text-foreground mb-2 flex items-center gap-2">
//                         <TrendingUp className="w-4 h-4 text-brand-orange-bright" />
//                         Key Achievements
//                       </h5>
//                       <ul className="space-y-2">
//                         {exp.achievements.map((achievement, achIndex) => (
//                           <li
//                             key={achIndex}
//                             className="flex items-start gap-2 text-muted-foreground"
//                           >
//                             <div className="w-1.5 h-1.5 bg-brand-orange-bright rounded-full mt-2 flex-shrink-0"></div>
//                             <span className="text-sm">{achievement}</span>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>

//                     {/* Technologies */}
//                     <div>
//                       <h5 className="font-semibold text-foreground mb-2 flex items-center gap-2">
//                         <Code className="w-4 h-4 text-brand-orange-bright" />
//                         Technologies Used
//                       </h5>
//                       <div className="flex flex-wrap gap-2">
//                         {exp.technologies.map((tech, techIndex) => (
//                           <span
//                             key={techIndex}
//                             className={`bg-${exp.color}/10 text-${exp.color} px-2 py-1 rounded-lg text-xs font-medium border border-${exp.color}/20 hover:scale-105 transition-transform`}
//                           >
//                             {tech}
//                           </span>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Skills Sidebar */}
//           <div className="space-y-8">
//             <div className="flex items-center gap-3 mb-8">
//               <Zap className="w-8 h-8 text-brand-orange-bright" />
//               <h3 className="text-2xl font-bold text-foreground">Core Skills</h3>
//             </div>

//             {/* Professional Skills */}
//             <div className="space-y-6">
//               {skills.map((skill, index) => (
//                 <div
//                   key={index}
//                   className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-border/50 hover:border-brand-orange-bright/30 transition-all duration-300 hover:shadow-xl"
//                   style={{ animationDelay: `${0.6 + index * 0.1}s` }}
//                 >
//                   <div className="flex items-center justify-between mb-3">
//                     <div className="flex items-center gap-3">
//                       <span className="text-2xl">{skill.icon}</span>
//                       <span className="font-semibold text-foreground">
//                         {skill.name}
//                       </span>
//                     </div>
//                     <span className="text-brand-orange-bright font-bold">
//                       {skill.level}%
//                     </span>
//                   </div>

//                   <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
//                     <div
//                       className="h-full bg-gradient-orange-glow rounded-full transition-all duration-1000 ease-out"
//                       style={{ width: `${skill.level}%` }}
//                     ></div>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* Experience Summary */}
//             <div className="bg-gradient-to-br from-brand-orange-bright/10 to-brand-purple/10 rounded-2xl p-6 border border-brand-orange-bright/20">
//               <div className="text-center">
//                 <Database className="w-12 h-12 text-brand-orange-bright mx-auto mb-4" />
//                 <h4 className="font-bold text-foreground mb-2">2+ Years</h4>
//                 <p className="text-muted-foreground text-sm mb-4">
//                   Professional Data Analytics & Business Intelligence Experience
//                 </p>
//                 <div className="grid grid-cols-2 gap-4 text-center">
//                   <div>
//                     <div className="text-2xl font-bold text-brand-orange-bright">15+</div>
//                     <div className="text-xs text-muted-foreground">Dashboards</div>
//                   </div>
//                   <div>
//                     <div className="text-2xl font-bold text-brand-orange-bright">3</div>
//                     <div className="text-xs text-muted-foreground">Organizations</div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ExperienceSection;

// import { Briefcase, MapPin, Calendar, TrendingUp, Code, Database, Zap } from "lucide-react";

// const ExperienceSection = () => {
//   const experiences = [
//     {
//       position: "Lead Database Analyst",
//       company: "Travelish Inc",
//       location: "Remote",
//       duration: "Mar 2023 – Present",
//       type: "Full-time",
//       description:
//         "Leading database optimization, ETL automation, and business intelligence integration to enhance booking conversions, reporting efficiency, and data security.",
//       achievements: [
//         "Redesigned MySQL schemas for WordPress travel platform, boosting query speed by 45% and booking conversions.",
//         "Developed ETL pipelines integrating WordPress with travel APIs and BI tools, reducing reporting latency by 60%.",
//         "Automated data extraction and reporting workflows using SQL and REST APIs, cutting manual efforts by 60%.",
//         "Built a monitoring system improving data reliability by 35%, optimizing marketing insights and targeting.",
//         "Optimized database queries, lowering server load by 30% and stabilizing performance during peak traffic.",
//         "Collaborated with marketing teams to develop BI dashboards, boosting campaign effectiveness by 20%.",
//         "Implemented role-based access control and encryption to meet GDPR compliance."
//       ],
//       technologies: ["MySQL", "SQL", "REST API", "Power BI", "Tableau", "ETL", "GDPR"],
//       icon: "🗄️",
//       color: "brand-orange-bright"
//     },
//     {
//       position: "Business Analytics Teaching Assistant",
//       company: "Sacred Heart University",
//       location: "CT, USA",
//       duration: "Sep 2022 – Dec 2022",
//       type: "Part-time",
//       description:
//         "Assisted in curriculum development, data analytics instruction, and hands-on BI tool training for graduate students.",
//       achievements: [
//         "Led workshops on AI for Business and Global Supply Chain Analytics, increasing participation by 30%.",
//         "Developed Lean Six Sigma and DMAIC curriculum, raising assignment scores by 25%.",
//         "Provided personalized Python, SQL, and Power BI support to 50+ students, boosting course pass rates by 15%.",
//         "Created and shared Tableau and Excel learning resources, improving assessment scores by 20%.",
//         "Reviewed predictive modeling projects, raising overall grades by 10%.",
//         "Conducted hands-on labs with Jupyter, Power BI, and Tableau to build student confidence.",
//         "Collaborated with faculty to align content with industry analytics standards."
//       ],
//       technologies: ["Python", "SQL", "Power BI", "Tableau", "Excel", "Jupyter"],
//       icon: "🎓",
//       color: "brand-purple"
//     },
//     {
//       position: "Data Analytics Developer",
//       company: "Pilog India Private Limited",
//       location: "India",
//       duration: "Mar 2021 – Apr 2022",
//       type: "Full-time",
//       description:
//         "Developed analytics dashboards, automated ETL processes, and implemented AI-driven insights for operational efficiency.",
//       achievements: [
//         "Leveraged Python (Pandas, NumPy) for exploratory analysis, reducing manual reporting by 30%.",
//         "Built dynamic Dash and Plotly dashboards, boosting operational responsiveness by 25%.",
//         "Automated ETL with Python and SQL, improving pipeline efficiency by 50%.",
//         "Created BI dashboards reducing executive prep time by 60%, enabling faster decisions.",
//         "Built Power BI language detection dashboard with 98% accuracy for multilingual support.",
//         "Constructed automated A/B testing dashboards in Tableau, improving campaign conversions by 25%.",
//         "Integrated Microsoft Bot Framework with Power BI for AI chatbot analytics."
//       ],
//       technologies: ["Python", "Pandas", "NumPy", "Dash", "Plotly", "Power BI", "Tableau", "SQL", "ETL"],
//       icon: "📊",
//       color: "golden"
//     },
//     {
//       position: "Data Analyst",
//       company: "Amigo Techno Park Pvt Ltd",
//       location: "India",
//       duration: "Jan 2020 – Dec 2021",
//       type: "Full-time",
//       description:
//         "Designed risk detection models, automated compliance reporting, and created BI dashboards for banking and finance.",
//       achievements: [
//         "Developed predictive risk and fraud detection models in Python, reducing loan defaults by 15% and boosting fraud detection to 98%.",
//         "Automated compliance workflows using Databricks and Azure Data Factory for Basel III & IFRS 9 reporting.",
//         "Created Power BI dashboards tracking credit transactions and churn, improving efficiency by 20%.",
//         "Led OCR and NLP-based KYC models, cutting processing times by 50%.",
//         "Applied sentiment analysis on digital banking data to enhance customer satisfaction.",
//         "Improved ML model reliability by 20% via thorough profiling and cleansing.",
//         "Integrated diverse datasets using SQL and Azure tools, enabling timely business reporting."
//       ],
//       technologies: ["Python", "Databricks", "Azure Data Factory", "Power BI", "SQL", "OCR", "NLP"],
//       icon: "💳",
//       color: "brand-orange-bright"
//     },
//     {
//       position: "Sales Data Analyst Intern",
//       company: "Avon Technologies Pvt Ltd",
//       location: "India",
//       duration: "May 2017 – Dec 2019",
//       type: "Internship",
//       description:
//         "Analyzed CRM sales data, identified growth opportunities, and created BI dashboards for strategic decision-making.",
//       achievements: [
//         "Leveraged SQL and Excel to extract CRM insights for sales growth strategy.",
//         "Created interactive Power BI dashboards to monitor performance trends.",
//         "Automated sales reporting workflows, improving accuracy by 18%.",
//         "Enhanced forecasting models for improved demand planning."
//       ],
//       technologies: ["SQL", "Excel", "Power BI", "CRM Analytics"],
//       icon: "📈",
//       color: "brand-purple"
//     }
//   ];

//   const skills = [
//     { name: "Data Visualization", level: 95, icon: "📊" },
//     { name: "Database Optimization", level: 90, icon: "🗄️" },
//     { name: "ETL Automation", level: 88, icon: "🔄" },
//     { name: "Machine Learning", level: 85, icon: "🤖" }
//   ];

//   // --- The rest of your component remains unchanged ---



//   return (
//     <section
//       id="experience"
//       className="py-20 bg-gradient-to-br from-background to-gradient-skills relative overflow-hidden"
//     >
//       {/* Animated Background */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         {[...Array(5)].map((_, i) => (
//           <div
//             key={i}
//             className="absolute rounded-full opacity-5 animate-float-slow"
//             style={{
//               width: `${60 + i * 20}px`,
//               height: `${60 + i * 20}px`,
//               left: `${10 + i * 20}%`,
//               top: `${15 + (i % 2) * 40}%`,
//               animationDelay: `${i * 1.5}s`,
//               background:
//                 i % 3 === 0
//                   ? "var(--brand-orange-bright)"
//                   : i % 3 === 1
//                   ? "var(--brand-purple)"
//                   : "var(--golden)",
//               filter: "blur(50px)"
//             }}
//           />
//         ))}
//       </div>

//       <div className="container mx-auto px-6 relative z-10">
//         {/* Section Header */}
//         <div className="text-center mb-16">
//           <h2 className="text-4xl lg:text-5xl font-bold mb-6">
//             <span className="bg-gradient-text bg-clip-text text-transparent">
//               Professional Experience
//             </span>
//           </h2>
//           <div className="w-20 h-1 bg-gradient-orange-glow rounded-full mx-auto mb-6"></div>
//           <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
//             A journey of growth, data-driven decision-making, and delivering impactful analytics solutions
//           </p>
//         </div>

//         <div className="grid lg:grid-cols-3 gap-12">
//           {/* Experience Timeline */}
//           <div className="lg:col-span-2 space-y-8">
//             <div className="flex items-center gap-3 mb-8">
//               <Briefcase className="w-8 h-8 text-brand-orange-bright" />
//               <h3 className="text-2xl font-bold text-foreground">Career Journey</h3>
//             </div>

//             <div className="relative">
//               {/* Timeline Line */}
//               <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-orange-glow opacity-30"></div>

//               {experiences.map((exp, index) => (
//                 <div
//                   key={index}
//                   className="relative mb-12 group"
//                   style={{ animationDelay: `${index * 0.2}s` }}
//                 >
//                   {/* Timeline Node */}
//                   <div className="absolute left-4 top-6 z-10">
//                     <div
//                       className={`w-8 h-8 bg-gradient-to-br from-${exp.color} to-${exp.color}/80 rounded-full flex items-center justify-center text-lg shadow-lg group-hover:scale-125 transition-transform`}
//                     >
//                       {exp.icon}
//                     </div>
//                     <div
//                       className={`absolute inset-0 bg-${exp.color}/30 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity`}
//                     ></div>
//                   </div>

//                   {/* Content Card */}
//                   <div className="ml-16 bg-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-border/50 hover:border-brand-orange-bright/30 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
//                     {/* Header */}
//                     <div className="flex flex-wrap items-start justify-between mb-4">
//                       <div>
//                         <h4 className="text-xl font-bold text-foreground mb-1 group-hover:text-brand-orange-bright transition-colors">
//                           {exp.position}
//                         </h4>
//                         <p className="text-brand-orange-bright font-semibold">
//                           {exp.company}
//                         </p>
//                       </div>
//                       <div className="text-right">
//                         <div
//                           className={`bg-${exp.color}/10 text-${exp.color} px-3 py-1 rounded-full text-sm font-medium mb-1`}
//                         >
//                           {exp.type}
//                         </div>
//                       </div>
//                     </div>

//                     {/* Meta Info */}
//                     <div className="flex flex-wrap gap-4 mb-4 text-muted-foreground">
//                       <div className="flex items-center gap-1">
//                         <Calendar className="w-4 h-4" />
//                         <span className="text-sm">{exp.duration}</span>
//                       </div>
//                       <div className="flex items-center gap-1">
//                         <MapPin className="w-4 h-4" />
//                         <span className="text-sm">{exp.location}</span>
//                       </div>
//                     </div>

//                     {/* Description */}
//                     <p className="text-muted-foreground mb-4">{exp.description}</p>

//                     {/* Achievements */}
//                     <div className="mb-4">
//                       <h5 className="font-semibold text-foreground mb-2 flex items-center gap-2">
//                         <TrendingUp className="w-4 h-4 text-brand-orange-bright" />
//                         Key Achievements
//                       </h5>
//                       <ul className="space-y-2">
//                         {exp.achievements.map((achievement, achIndex) => (
//                           <li
//                             key={achIndex}
//                             className="flex items-start gap-2 text-muted-foreground"
//                           >
//                             <div className="w-1.5 h-1.5 bg-brand-orange-bright rounded-full mt-2 flex-shrink-0"></div>
//                             <span className="text-sm">{achievement}</span>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>

//                     {/* Technologies */}
//                     <div>
//                       <h5 className="font-semibold text-foreground mb-2 flex items-center gap-2">
//                         <Code className="w-4 h-4 text-brand-orange-bright" />
//                         Technologies Used
//                       </h5>
//                       <div className="flex flex-wrap gap-2">
//                         {exp.technologies.map((tech, techIndex) => (
//                           <span
//                             key={techIndex}
//                             className={`bg-${exp.color}/10 text-${exp.color} px-2 py-1 rounded-lg text-xs font-medium border border-${exp.color}/20 hover:scale-105 transition-transform`}
//                           >
//                             {tech}
//                           </span>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Skills Sidebar */}
//           <div className="space-y-8">
//             <div className="flex items-center gap-3 mb-8">
//               <Zap className="w-8 h-8 text-brand-orange-bright" />
//               <h3 className="text-2xl font-bold text-foreground">Core Skills</h3>
//             </div>

//             {/* Professional Skills */}
//             <div className="space-y-6">
//               {skills.map((skill, index) => (
//                 <div
//                   key={index}
//                   className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-border/50 hover:border-brand-orange-bright/30 transition-all duration-300 hover:shadow-xl"
//                   style={{ animationDelay: `${0.6 + index * 0.1}s` }}
//                 >
//                   <div className="flex items-center justify-between mb-3">
//                     <div className="flex items-center gap-3">
//                       <span className="text-2xl">{skill.icon}</span>
//                       <span className="font-semibold text-foreground">
//                         {skill.name}
//                       </span>
//                     </div>
//                     <span className="text-brand-orange-bright font-bold">
//                       {skill.level}%
//                     </span>
//                   </div>

//                   <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
//                     <div
//                       className="h-full bg-gradient-orange-glow rounded-full transition-all duration-1000 ease-out"
//                       style={{ width: `${skill.level}%` }}
//                     ></div>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* Experience Summary */}
//             <div className="bg-gradient-to-br from-brand-orange-bright/10 to-brand-purple/10 rounded-2xl p-6 border border-brand-orange-bright/20">
//               <div className="text-center">
//                 <Database className="w-12 h-12 text-brand-orange-bright mx-auto mb-4" />
//                 <h4 className="font-bold text-foreground mb-2">2+ Years</h4>
//                 <p className="text-muted-foreground text-sm mb-4">
//                   Professional Data Analytics & Business Intelligence Experience
//                 </p>
//                 <div className="grid grid-cols-2 gap-4 text-center">
//                   <div>
//                     <div className="text-2xl font-bold text-brand-orange-bright">15+</div>
//                     <div className="text-xs text-muted-foreground">Dashboards</div>
//                   </div>
//                   <div>
//                     <div className="text-2xl font-bold text-brand-orange-bright">3</div>
//                     <div className="text-xs text-muted-foreground">Organizations</div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ExperienceSection;


// import { Briefcase, MapPin, Calendar, TrendingUp, Code, Database, Zap } from "lucide-react";

// const ExperienceSection = () => {
//   const experiences = [
//     {
//       position: "Lead Database Analyst",
//       company: "Travelish Inc",
//       location: "Remote",
//       duration: "Mar 2023 – Present",
//       type: "Full-time",
//       description:
//         "Leading database optimization, ETL automation, and business intelligence integration to enhance booking conversions, reporting efficiency, and data security.",
//       achievements: [
//         "Redesigned MySQL schemas for WordPress travel platform, boosting query speed by 45% and booking conversions.",
//         "Developed ETL pipelines integrating WordPress with travel APIs and BI tools, reducing reporting latency by 60%.",
//         "Built a monitoring system improving data reliability by 35%, optimizing marketing insights and targeting.",
//         "Implemented role-based access control and encryption to meet GDPR compliance."
//       ],
//       technologies: ["MySQL", "SQL", "REST API", "Power BI", "Tableau", "ETL", "GDPR"],
//       icon: "🗄️",
//       color: "brand-orange-bright"
//     },
//     {
//       position: "Business Analytics Teaching Assistant",
//       company: "Sacred Heart University",
//       location: "CT, USA",
//       duration: "Sep 2022 – Dec 2023",
//       type: "Part-time",
//       description:
//         "Assisted in curriculum development, data analytics instruction, and hands-on BI tool training for graduate students.",
//       achievements: [
//         "Led workshops on AI for Business and Global Supply Chain Analytics, increasing participation by 30%.",
//         "Developed Lean Six Sigma and DMAIC curriculum, raising assignment scores by 25%.",
//         "Provided personalized Python, SQL, and Power BI support to 50+ students, boosting course pass rates by 15%.",
//         "Created Tableau and Excel learning resources, improving analytics assessment scores by 20%."
//       ],
//       technologies: ["Python", "SQL", "Power BI", "Tableau", "Excel", "Jupyter"],
//       icon: "🎓",
//       color: "brand-purple"
//     },
//     {
//       position: "Data Analytics Developer",
//       company: "Pilog India Private Limited",
//       location: "India",
//       duration: "Mar 2021 – Apr 2022",
//       type: "Full-time",
//       description:
//         "Developed analytics dashboards, automated ETL processes, and implemented AI-driven insights for operational efficiency.",
//       achievements: [
//         "Leveraged Python (Pandas, NumPy) for exploratory analysis, reducing manual reporting by 30%.",
//         "Built dynamic Dash and Plotly dashboards, boosting operational responsiveness by 25%.",
//         "Automated ETL with Python and SQL, improving pipeline efficiency by 50%.",
//         "Created BI dashboards reducing executive prep time by 60%, enabling faster decisions."
//       ],
//       technologies: ["Python", "Pandas", "NumPy", "Dash", "Plotly", "Power BI", "Tableau", "SQL", "ETL"],
//       icon: "📊",
//       color: "golden"
//     },
//     {
//       position: "Data Analyst",
//       company: "Amigo Techno Park Pvt Ltd",
//       location: "India",
//       duration: "Jan 2020 – Dec 2020",
//       type: "Full-time",
//       description:
//         "Designed risk detection models, automated compliance reporting, and created BI dashboards for banking and finance.",
//       achievements: [
//         "Developed predictive risk and fraud detection models in Python, boosting fraud detection to 98%.",
//         "Automated compliance workflows using Databricks and Azure Data Factory for Basel III & IFRS 9 reporting.",
//         "Created Power BI dashboards tracking credit transactions and churn, improving efficiency by 20%.",
//         "Led OCR and NLP-based KYC models, cutting processing times by 50%."
//       ],
//       technologies: ["Python", "Databricks", "Azure Data Factory", "Power BI", "SQL", "OCR", "NLP"],
//       icon: "💳",
//       color: "brand-orange-bright"
//     },
//     {
//       position: "Sales Data Analyst Intern",
//       company: "Avon Technologies Pvt Ltd",
//       location: "India",
//       duration: "May 2017 – Dec 2019",
//       type: "Internship",
//       description:
//         "Analyzed CRM sales data, identified growth opportunities, and created BI dashboards for strategic decision-making.",
//       achievements: [
//         "Leveraged SQL and Excel to extract CRM insights for sales growth strategy.",
//         "Created interactive Power BI dashboards to monitor performance trends.",
//         "Automated sales reporting workflows, improving accuracy by 18%.",
//         "Enhanced forecasting models for improved demand planning."
//       ],
//       technologies: ["SQL", "Excel", "Power BI", "CRM Analytics"],
//       icon: "📈",
//       color: "brand-purple"
//     }
//   ];

//   const skills = [
//     { name: "Data Visualization", level: 95, icon: "📊" },
//     { name: "Database Optimization", level: 90, icon: "🗄️" },
//     { name: "ETL Automation", level: 88, icon: "🔄" },
//     { name: "Machine Learning", level: 85, icon: "🤖" }
//   ];

//   return (
//     <section id="experience" className="py-20 bg-gradient-to-br from-background to-gradient-skills relative overflow-hidden">
//       {/* Animated Background */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         {[...Array(5)].map((_, i) => (
//           <div
//             key={i}
//             className="absolute rounded-full opacity-5 animate-float-slow"
//             style={{
//               width: `${60 + i * 20}px`,
//               height: `${60 + i * 20}px`,
//               left: `${10 + i * 20}%`,
//               top: `${15 + (i % 2) * 40}%`,
//               animationDelay: `${i * 1.5}s`,
//               background: i % 3 === 0 ? 'var(--brand-orange-bright)' : 
//                          i % 3 === 1 ? 'var(--brand-purple)' : 'var(--golden)',
//               filter: 'blur(50px)',
//             }}
//           />
//         ))}
//       </div>

//       <div className="container mx-auto px-6 relative z-10">
//         {/* Section Header */}
//         <div className="text-center mb-16">
//           <h2 className="text-4xl lg:text-5xl font-bold mb-6">
//             <span className="bg-gradient-text bg-clip-text text-transparent">Professional Experience</span>
//           </h2>
//           <div className="w-20 h-1 bg-gradient-orange-glow rounded-full mx-auto mb-6"></div>
//           <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
//             A journey of growth, innovation, and technical excellence in enterprise software development
//           </p>
//         </div>

//         <div className="grid lg:grid-cols-3 gap-12">
//           {/* Experience Timeline */}
//           <div className="lg:col-span-2 space-y-8">
//             <div className="flex items-center gap-3 mb-8">
//               <Briefcase className="w-8 h-8 text-brand-orange-bright" />
//               <h3 className="text-2xl font-bold text-foreground">Career Journey</h3>
//             </div>

//             <div className="relative">
//               <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-orange-glow opacity-30"></div>

//               {experiences.map((exp, index) => (
//                 <div key={index} className="relative mb-12 group" style={{ animationDelay: `${index * 0.2}s` }}>
//                   <div className="absolute left-4 top-6 z-10">
//                     <div className={`w-8 h-8 bg-gradient-to-br from-${exp.color} to-${exp.color}/80 rounded-full flex items-center justify-center text-lg shadow-lg group-hover:scale-125 transition-transform`}>
//                       {exp.icon}
//                     </div>
//                     <div className={`absolute inset-0 bg-${exp.color}/30 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity`}></div>
//                   </div>

//                   <div className="ml-16 bg-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-border/50 hover:border-brand-orange-bright/30 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
//                     <div className="flex flex-wrap items-start justify-between mb-4">
//                       <div>
//                         <h4 className="text-xl font-bold text-foreground mb-1 group-hover:text-brand-orange-bright transition-colors">
//                           {exp.position}
//                         </h4>
//                         <p className="text-brand-orange-bright font-semibold">{exp.company}</p>
//                       </div>
//                       <div className="text-right">
//                         <div className={`bg-${exp.color}/10 text-${exp.color} px-3 py-1 rounded-full text-sm font-medium mb-1`}>
//                           {exp.type}
//                         </div>
//                       </div>
//                     </div>

//                     <div className="flex flex-wrap gap-4 mb-4 text-muted-foreground">
//                       <div className="flex items-center gap-1">
//                         <Calendar className="w-4 h-4" />
//                         <span className="text-sm">{exp.duration}</span>
//                       </div>
//                       <div className="flex items-center gap-1">
//                         <MapPin className="w-4 h-4" />
//                         <span className="text-sm">{exp.location}</span>
//                       </div>
//                     </div>

//                     <p className="text-muted-foreground mb-4">{exp.description}</p>

//                     <div className="mb-4">
//                       <h5 className="font-semibold text-foreground mb-2 flex items-center gap-2">
//                         <TrendingUp className="w-4 h-4 text-brand-orange-bright" />
//                         Key Achievements
//                       </h5>
//                       <ul className="space-y-2">
//                         {exp.achievements.map((achievement, achIndex) => (
//                           <li key={achIndex} className="flex items-start gap-2 text-muted-foreground">
//                             <div className="w-1.5 h-1.5 bg-brand-orange-bright rounded-full mt-2 flex-shrink-0"></div>
//                             <span className="text-sm">{achievement}</span>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>

//                     <div>
//                       <h5 className="font-semibold text-foreground mb-2 flex items-center gap-2">
//                         <Code className="w-4 h-4 text-brand-orange-bright" />
//                         Technologies Used
//                       </h5>
//                       <div className="flex flex-wrap gap-2">
//                         {exp.technologies.map((tech, techIndex) => (
//                           <span
//                             key={techIndex}
//                             className={`bg-${exp.color}/10 text-${exp.color} px-2 py-1 rounded-lg text-xs font-medium border border-${exp.color}/20 hover:scale-105 transition-transform`}
//                           >
//                             {tech}
//                           </span>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Skills Sidebar */}
//           <div className="space-y-8">
//             <div className="flex items-center gap-3 mb-8">
//               <Zap className="w-8 h-8 text-brand-orange-bright" />
//               <h3 className="text-2xl font-bold text-foreground">Core Skills</h3>
//             </div>

//             <div className="space-y-6">
//               {skills.map((skill, index) => (
//                 <div
//                   key={index}
//                   className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-border/50 hover:border-brand-orange-bright/30 transition-all duration-300 hover:shadow-xl"
//                   style={{ animationDelay: `${0.6 + index * 0.1}s` }}
//                 >
//                   <div className="flex items-center justify-between mb-3">
//                     <div className="flex items-center gap-3">
//                       <span className="text-2xl">{skill.icon}</span>
//                       <span className="font-semibold text-foreground">{skill.name}</span>
//                     </div>
//                     <span className="text-brand-orange-bright font-bold">{skill.level}%</span>
//                   </div>
//                   <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
//                     <div
//                       className="h-full bg-gradient-orange-glow rounded-full transition-all duration-1000 ease-out"
//                       style={{ width: `${skill.level}%` }}
//                     ></div>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <div className="bg-gradient-to-br from-brand-orange-bright/10 to-brand-purple/10 rounded-2xl p-6 border border-brand-orange-bright/20">
//               <div className="text-center">
//                 <Database className="w-12 h-12 text-brand-orange-bright mx-auto mb-4" />
//                 <h4 className="font-bold text-foreground mb-2">5+ Years</h4>
//                 <p className="text-muted-foreground text-sm mb-4">
//                   Enterprise Data Analytics & Software Development
//                 </p>
//                 <div className="grid grid-cols-2 gap-4 text-center">
//                   <div>
//                     <div className="text-2xl font-bold text-brand-orange-bright">50+</div>
//                     <div className="text-xs text-muted-foreground">Projects</div>
//                   </div>
//                   <div>
//                     <div className="text-2xl font-bold text-brand-orange-bright">5</div>
//                     <div className="text-xs text-muted-foreground">Companies</div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ExperienceSection;

// import { jsxDEV as _jsxDEV } from "react/jsx-dev-runtime";
// import { Briefcase, MapPin, Calendar, TrendingUp, Code, Database, Zap } from "lucide-react";
// import GaugeChart from "react-gauge-chart";

// const experiences = [
//   {
//     position: "Lead Database Analyst",
//     company: "Travelish Inc",
//     location: "Remote",
//     duration: "Mar 2023 - Present",
//     type: "Full-time",
//     description: "Leading database architecture and optimization for travel platforms, enhancing performance and analytics.",
//     achievements: [
//       "Redesigned MySQL schemas improving query speed by 45% and booking conversions.",
//       "Automated workflows with SQL, REST APIs, cutting manual effort by 60%.",
//       "Developed monitoring system improving data reliability by 35%.",
//       "Implemented role-based access and encryption for GDPR compliance."
//     ],
//     technologies: ["MySQL", "SQL", "REST APIs", "Power BI", "Tableau", "GDPR"],
//     icon: "🚀",
//     color: "brand-orange-bright"
//   },
//   {
//     position: "Business Analytics Teaching Assistant",
//     company: "Sacred Heart University",
//     location: "CT, USA",
//     duration: "Sep 2022 - Dec 2022",
//     type: "Part-time",
//     description: "Supported teaching and curriculum design for analytics courses, enhancing student engagement.",
//     achievements: [
//       "Led workshops on AI for Business and Global Supply Chain Analytics.",
//       "Developed Lean Six Sigma and DMAIC curriculum, boosting project quality by 25%.",
//       "Provided personalized support in Python, SQL, Power BI to 50+ students.",
//       "Created interactive Tableau dashboards and Excel models."
//     ],
//     technologies: ["Python", "SQL", "Power BI", "Tableau", "Excel", "Lean Six Sigma"],
//     icon: "📚",
//     color: "brand-purple"
//   },
//   {
//     position: "Data Analytics Developer",
//     company: "Pilog India Pvt Ltd",
//     location: "India",
//     duration: "Mar 2021 - Apr 2022",
//     type: "Full-time",
//     description: "Built analytics dashboards and automated workflows for operational efficiency.",
//     achievements: [
//       "Leveraged Python, NumPy, Pandas for exploratory analytics cutting manual reporting by 30%.",
//       "Built KPI dashboards with Dash & Plotly boosting responsiveness by 25%.",
//       "Automated ETL workflows increasing pipeline efficiency by 50%.",
//       "Developed language detection dashboard with 98% accuracy."
//     ],
//     technologies: ["Python", "Pandas", "NumPy", "Dash", "Plotly", "Power BI", "Tableau"],
//     icon: "📊",
//     color: "golden"
//   },
//   {
//     position: "Data Analyst",
//     company: "Amigo Techno Park Pvt Ltd",
//     location: "India",
//     duration: "Jan 2020 - Dec 2021",
//     type: "Full-time",
//     description: "Developed AI-driven fraud detection and regulatory compliance models.",
//     achievements: [
//       "Built fraud detection models boosting accuracy to 98%.",
//       "Automated compliance workflows using Databricks & Azure Data Factory.",
//       "Created BI dashboards for churn tracking improving efficiency by 20%.",
//       "Enhanced model reliability by 20% with advanced data profiling."
//     ],
//     technologies: ["Python", "Databricks", "Azure Data Factory", "Power BI", "Tableau", "AI/ML"],
//     icon: "🛡️",
//     color: "brand-orange-bright"
//   },
//   {
//     position: "Sales Data Analyst Intern",
//     company: "Avon Technologies Pvt Ltd",
//     location: "India",
//     duration: "May 2017 - Dec 2017",
//     type: "Internship",
//     description: "Analyzed CRM sales data to support growth strategies.",
//     achievements: [
//       "Extracted and cleaned CRM data for actionable insights.",
//       "Developed Tableau & Power BI dashboards improving accuracy by 15%.",
//       "Identified revenue growth opportunities from data trends.",
//       "Collaborated with marketing to enhance targeting strategies."
//     ],
//     technologies: ["SQL", "Tableau", "Power BI", "CRM Analytics"],
//     icon: "📈",
//     color: "brand-purple"
//   }
// ];

// const skills = [
//   {
//     name: "Data Visualization",
//     icon: "📊",
//     level: 0.95,
//     subtopics: ["Power BI", "Tableau", "Dash", "Plotly", "Excel"]
//   },
//   {
//     name: "Database Optimization",
//     icon: "🗄️",
//     level: 0.90,
//     subtopics: ["MySQL", "SQL", "Azure Data Factory", "Databricks"]
//   },
//   {
//     name: "ETL Automation",
//     icon: "🔄",
//     level: 0.88,
//     subtopics: ["Python (Pandas, NumPy)", "SQL", "Azure Data Factory", "REST APIs"]
//   },
//   {
//     name: "Machine Learning",
//     icon: "🤖",
//     level: 0.85,
//     subtopics: ["Python (scikit-learn, NLP)", "OCR Models", "Sentiment Analysis", "Fraud Detection"]
//   }
// ];

// const ExperienceSection = () => {
//   return (
//     <section id="experience" className="py-20 bg-gradient-to-br from-background to-gradient-skills relative overflow-hidden">
//       {/* Background Animation */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         {[...Array(5)].map((_, i) => (
//           <div
//             key={i}
//             className="absolute rounded-full opacity-5 animate-float-slow"
//             style={{
//               width: `${60 + i * 20}px`,
//               height: `${60 + i * 20}px`,
//               left: `${10 + i * 20}%`,
//               top: `${15 + (i % 2) * 40}%`,
//               animationDelay: `${i * 1.5}s`,
//               background: i % 3 === 0 ? 'var(--brand-orange-bright)' : 
//                          i % 3 === 1 ? 'var(--brand-purple)' : 'var(--golden)',
//               filter: 'blur(50px)',
//             }}
//           />
//         ))}
//       </div>

//       <div className="container mx-auto px-6 relative z-10">
//         {/* Section Header */}
//         <div className="text-center mb-16">
//           <h2 className="text-4xl lg:text-5xl font-bold mb-6">
//             <span className="bg-gradient-text bg-clip-text text-transparent">Professional Experience</span>
//           </h2>
//           <div className="w-20 h-1 bg-gradient-orange-glow rounded-full mx-auto mb-6"></div>
//           <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
//             A proven track record in data analytics, database optimization, and enterprise solution development.
//           </p>
//         </div>

//         <div className="grid lg:grid-cols-3 gap-12">
//           {/* Experience Timeline */}
//           <div className="lg:col-span-2 space-y-8">
//             <div className="flex items-center gap-3 mb-8">
//               <Briefcase className="w-8 h-8 text-brand-orange-bright" />
//               <h3 className="text-2xl font-bold text-foreground">Career Journey</h3>
//             </div>

//             <div className="relative">
//               <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-orange-glow opacity-30"></div>

//               {experiences.map((exp, index) => (
//                 <div key={index} className="relative mb-12 group">
//                   {/* Timeline Node */}
//                   <div className="absolute left-4 top-6 z-10">
//                     <div className={`w-8 h-8 bg-gradient-to-br from-${exp.color} to-${exp.color}/80 rounded-full flex items-center justify-center text-lg shadow-lg`}>
//                       {exp.icon}
//                     </div>
//                   </div>

//                   {/* Content Card */}
//                   <div className="ml-16 bg-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-border/50">
//                     <div className="flex flex-wrap items-start justify-between mb-4">
//                       <div>
//                         <h4 className="text-xl font-bold text-foreground">{exp.position}</h4>
//                         <p className="text-brand-orange-bright font-semibold">{exp.company}</p>
//                       </div>
//                       <div className="text-right">
//                         <div className={`bg-${exp.color}/10 text-${exp.color} px-3 py-1 rounded-full text-sm font-medium mb-1`}>
//                           {exp.type}
//                         </div>
//                       </div>
//                     </div>

//                     <div className="flex flex-wrap gap-4 mb-4 text-muted-foreground">
//                       <div className="flex items-center gap-1">
//                         <Calendar className="w-4 h-4" />
//                         <span className="text-sm">{exp.duration}</span>
//                       </div>
//                       <div className="flex items-center gap-1">
//                         <MapPin className="w-4 h-4" />
//                         <span className="text-sm">{exp.location}</span>
//                       </div>
//                     </div>

//                     <p className="text-muted-foreground mb-4">{exp.description}</p>

//                     {/* Achievements */}
//                     <div className="mb-4">
//                       <h5 className="font-semibold text-foreground mb-2 flex items-center gap-2">
//                         <TrendingUp className="w-4 h-4 text-brand-orange-bright" /> Key Achievements
//                       </h5>
//                       <ul className="space-y-2">
//                         {exp.achievements.map((ach, idx) => (
//                           <li key={idx} className="flex items-start gap-2 text-muted-foreground">
//                             <div className="w-1.5 h-1.5 bg-brand-orange-bright rounded-full mt-2"></div>
//                             <span className="text-sm">{ach}</span>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>

//                     {/* Technologies */}
//                     <div>
//                       <h5 className="font-semibold text-foreground mb-2 flex items-center gap-2">
//                         <Code className="w-4 h-4 text-brand-orange-bright" /> Technologies Used
//                       </h5>
//                       <div className="flex flex-wrap gap-2">
//                         {exp.technologies.map((tech, idx) => (
//                           <span key={idx} className={`bg-${exp.color}/10 text-${exp.color} px-2 py-1 rounded-lg text-xs font-medium border border-${exp.color}/20`}>
//                             {tech}
//                           </span>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Skills Sidebar with Gauges */}
//           <div className="space-y-8">
//             <div className="flex items-center gap-3 mb-8">
//               <Zap className="w-8 h-8 text-brand-orange-bright" />
//               <h3 className="text-2xl font-bold text-foreground">Core Skills</h3>
//             </div>

//             {skills.map((skill, index) => (
//               <div key={index} className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-border/50">
//                 <div className="flex items-center gap-3 mb-3">
//                   <span className="text-2xl">{skill.icon}</span>
//                   <span className="font-semibold text-foreground">{skill.name}</span>
//                 </div>
//                 <GaugeChart
//                   id={`gauge-${index}`}
//                   nrOfLevels={20}
//                   colors={["#FF6A00", "#FFD300", "#00C853"]}
//                   arcWidth={0.3}
//                   percent={skill.level}
//                   textColor="#fff"
//                   style={{ width: "100%" }}
//                 />
//                 <div className="mt-4 flex flex-wrap gap-2">
//                   {skill.subtopics.map((sub, idx) => (
//                     <span key={idx} className="bg-golden/10 text-golden px-2 py-1 rounded-lg text-xs font-medium border border-golden/20">
//                       {sub}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             ))}

//             {/* Experience Summary */}
//             <div className="bg-gradient-to-br from-brand-orange-bright/10 to-brand-purple/10 rounded-2xl p-6 border border-brand-orange-bright/20">
//               <div className="text-center">
//                 <Database className="w-12 h-12 text-brand-orange-bright mx-auto mb-4" />
//                 <h4 className="font-bold text-foreground mb-2">5+ Years</h4>
//                 <p className="text-muted-foreground text-sm mb-4">Enterprise Data & Analytics Experience</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ExperienceSection;


// import { Briefcase, MapPin, Calendar, TrendingUp, Code, Database, Zap } from "lucide-react";
// import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LabelList } from "recharts";

// const experiences = [
//   {
//     position: "Lead Database Analyst",
//     company: "Travelish Inc",
//     location: "Remote",
//     duration: "Mar 2023 - Present",
//     type: "Full-time",
//     description:
//       "Leading database architecture and optimization for travel platforms, enhancing performance and analytics.",
//     achievements: [
//       "Redesigned MySQL schemas improving query speed by 45% and booking conversions.",
//       "Automated workflows with SQL, REST APIs, cutting manual effort by 60%.",
//       "Developed monitoring system improving data reliability by 35%.",
//       "Implemented role-based access and encryption for GDPR compliance.",
//     ],
//     technologies: ["MySQL", "SQL", "REST APIs", "Power BI", "Tableau", "GDPR"],
//     icon: "🚀",
//     color: "brand-orange-bright",
//   },
//   {
//     position: "Business Analytics Teaching Assistant",
//     company: "Sacred Heart University",
//     location: "CT, USA",
//     duration: "Sep 2022 - Dec 2022",
//     type: "Part-time",
//     description:
//       "Supported teaching and curriculum design for analytics courses, enhancing student engagement.",
//     achievements: [
//       "Led workshops on AI for Business and Global Supply Chain Analytics.",
//       "Developed Lean Six Sigma and DMAIC curriculum, boosting project quality by 25%.",
//       "Provided personalized support in Python, SQL, Power BI to 50+ students.",
//       "Created interactive Tableau dashboards and Excel models.",
//     ],
//     technologies: ["Python", "SQL", "Power BI", "Tableau", "Excel", "Lean Six Sigma"],
//     icon: "📚",
//     color: "brand-purple",
//   },
//   {
//     position: "Data Analytics Developer",
//     company: "Pilog India Pvt Ltd",
//     location: "India",
//     duration: "Mar 2021 - Apr 2022",
//     type: "Full-time",
//     description:
//       "Built analytics dashboards and automated workflows for operational efficiency.",
//     achievements: [
//       "Leveraged Python, NumPy, Pandas for exploratory analytics cutting manual reporting by 30%.",
//       "Built KPI dashboards with Dash & Plotly boosting responsiveness by 25%.",
//       "Automated ETL workflows increasing pipeline efficiency by 50%.",
//       "Developed language detection dashboard with 98% accuracy.",
//     ],
//     technologies: ["Python", "Pandas", "NumPy", "Dash", "Plotly", "Power BI", "Tableau"],
//     icon: "📊",
//     color: "golden",
//   },
//   {
//     position: "Data Analyst",
//     company: "Amigo Techno Park Pvt Ltd",
//     location: "India",
//     duration: "Jan 2020 - Dec 2021",
//     type: "Full-time",
//     description:
//       "Developed AI-driven fraud detection and regulatory compliance models.",
//     achievements: [
//       "Built fraud detection models boosting accuracy to 98%.",
//       "Automated compliance workflows using Databricks & Azure Data Factory.",
//       "Created BI dashboards for churn tracking improving efficiency by 20%.",
//       "Enhanced model reliability by 20% with advanced data profiling.",
//     ],
//     technologies: ["Python", "Databricks", "Azure Data Factory", "Power BI", "Tableau", "AI/ML"],
//     icon: "🛡️",
//     color: "brand-orange-bright",
//   },
//   {
//     position: "Sales Data Analyst Intern",
//     company: "Avon Technologies Pvt Ltd",
//     location: "India",
//     duration: "May 2017 - Dec 2017",
//     type: "Internship",
//     description: "Analyzed CRM sales data to support growth strategies.",
//     achievements: [
//       "Extracted and cleaned CRM data for actionable insights.",
//       "Developed Tableau & Power BI dashboards improving accuracy by 15%.",
//       "Identified revenue growth opportunities from data trends.",
//       "Collaborated with marketing to enhance targeting strategies.",
//     ],
//     technologies: ["SQL", "Tableau", "Power BI", "CRM Analytics"],
//     icon: "📈",
//     color: "brand-purple",
//   },
// ];

// const skills = [
//   {
//     name: "Data Visualization",
//     icon: "📊",
//     level: 95,
//     subtopics: ["Power BI", "Tableau", "Dash", "Plotly", "Excel"],
//   },
//   {
//     name: "Database Optimization",
//     icon: "🗄️",
//     level: 90,
//     subtopics: ["MySQL", "SQL", "Azure Data Factory", "Databricks"],
//   },
//   {
//     name: "ETL Automation",
//     icon: "🔄",
//     level: 88,
//     subtopics: ["Python (Pandas, NumPy)", "SQL", "Azure Data Factory", "REST APIs"],
//   },
//   {
//     name: "Machine Learning",
//     icon: "🤖",
//     level: 85,
//     subtopics: ["Python (scikit-learn, NLP)", "OCR Models", "Sentiment Analysis", "Fraud Detection"],
//   },
// ];

// const ExperienceSection = () => {
//   return (
//     <section
//       id="experience"
//       className="py-20 bg-gradient-to-br from-background to-gradient-skills relative overflow-hidden"
//     >
//       {/* Background Animation */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         {[...Array(5)].map((_, i) => (
//           <div
//             key={i}
//             className="absolute rounded-full opacity-5 animate-float-slow"
//             style={{
//               width: `${60 + i * 20}px`,
//               height: `${60 + i * 20}px`,
//               left: `${10 + i * 20}%`,
//               top: `${15 + (i % 2) * 40}%`,
//               animationDelay: `${i * 1.5}s`,
//               background:
//                 i % 3 === 0
//                   ? "var(--brand-orange-bright)"
//                   : i % 3 === 1
//                   ? "var(--brand-purple)"
//                   : "var(--golden)",
//               filter: "blur(50px)",
//             }}
//           />
//         ))}
//       </div>

//       <div className="container mx-auto px-6 relative z-10">
//         {/* Section Header */}
//         <div className="text-center mb-16">
//           <h2 className="text-4xl lg:text-5xl font-bold mb-6">
//             <span className="bg-gradient-text bg-clip-text text-transparent">
//               Professional Experience
//             </span>
//           </h2>
//           <div className="w-20 h-1 bg-gradient-orange-glow rounded-full mx-auto mb-6"></div>
//           <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
//             A proven track record in data analytics, database optimization, and enterprise
//             solution development.
//           </p>
//         </div>

//         <div className="grid lg:grid-cols-3 gap-12">
//           {/* Experience Timeline */}
//           <div className="lg:col-span-2 space-y-8">
//             <div className="flex items-center gap-3 mb-8">
//               <Briefcase className="w-8 h-8 text-brand-orange-bright" />
//               <h3 className="text-2xl font-bold text-foreground">Career Journey</h3>
//             </div>

//             <div className="relative">
//               <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-orange-glow opacity-30"></div>

//               {experiences.map((exp, index) => (
//                 <div key={index} className="relative mb-12 group">
//                   {/* Timeline Node */}
//                   <div className="absolute left-4 top-6 z-10">
//                     <div
//                       className={`w-8 h-8 bg-gradient-to-br from-${exp.color} to-${exp.color}/80 rounded-full flex items-center justify-center text-lg shadow-lg`}
//                     >
//                       {exp.icon}
//                     </div>
//                   </div>

//                   {/* Content Card */}
//                   <div className="ml-16 bg-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-border/50">
//                     <div className="flex flex-wrap items-start justify-between mb-4">
//                       <div>
//                         <h4 className="text-xl font-bold text-foreground">{exp.position}</h4>
//                         <p className="text-brand-orange-bright font-semibold">{exp.company}</p>
//                       </div>
//                       <div className="text-right">
//                         <div
//                           className={`bg-${exp.color}/10 text-${exp.color} px-3 py-1 rounded-full text-sm font-medium mb-1`}
//                         >
//                           {exp.type}
//                         </div>
//                       </div>
//                     </div>

//                     <div className="flex flex-wrap gap-4 mb-4 text-muted-foreground">
//                       <div className="flex items-center gap-1">
//                         <Calendar className="w-4 h-4" />
//                         <span className="text-sm">{exp.duration}</span>
//                       </div>
//                       <div className="flex items-center gap-1">
//                         <MapPin className="w-4 h-4" />
//                         <span className="text-sm">{exp.location}</span>
//                       </div>
//                     </div>

//                     <p className="text-muted-foreground mb-4">{exp.description}</p>

//                     {/* Achievements */}
//                     <div className="mb-4">
//                       <h5 className="font-semibold text-foreground mb-2 flex items-center gap-2">
//                         <TrendingUp className="w-4 h-4 text-brand-orange-bright" /> Key Achievements
//                       </h5>
//                       <ul className="space-y-2">
//                         {exp.achievements.map((ach, idx) => (
//                           <li
//                             key={idx}
//                             className="flex items-start gap-2 text-muted-foreground"
//                           >
//                             <div className="w-1.5 h-1.5 bg-brand-orange-bright rounded-full mt-2"></div>
//                             <span className="text-sm">{ach}</span>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>

//                     {/* Technologies */}
//                     <div>
//                       <h5 className="font-semibold text-foreground mb-2 flex items-center gap-2">
//                         <Code className="w-4 h-4 text-brand-orange-bright" /> Technologies Used
//                       </h5>
//                       <div className="flex flex-wrap gap-2">
//                         {exp.technologies.map((tech, idx) => (
//                           <span
//                             key={idx}
//                             className={`bg-${exp.color}/10 text-${exp.color} px-2 py-1 rounded-lg text-xs font-medium border border-${exp.color}/20`}
//                           >
//                             {tech}
//                           </span>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Core Skills as Bar Charts */}
//           <div className="space-y-8">
//             <div className="flex items-center gap-3 mb-8">
//               <Zap className="w-8 h-8 text-brand-orange-bright" />
//               <h3 className="text-2xl font-bold text-foreground">Core Skills</h3>
//             </div>

//             {skills.map((skill, index) => (
//               <div
//                 key={index}
//                 className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-border/50"
//               >
//                 {/* Title */}
//                 <div className="flex items-center gap-3 mb-3">
//                   <span className="text-2xl">{skill.icon}</span>
//                   <span className="font-semibold text-foreground">{skill.name}</span>
//                 </div>

//                 {/* Bar Chart */}
//                 <ResponsiveContainer width="100%" height={60}>
//                   <BarChart
//                     layout="vertical"
//                     data={[{ name: skill.name, value: skill.level }]}
//                     margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
//                   >
//                     <XAxis type="number" domain={[0, 100]} hide />
//                     <YAxis type="category" dataKey="name" hide />
//                     <Tooltip cursor={{ fill: "transparent" }} />
//                     <Bar
//                       dataKey="value"
//                       fill="url(#barGradient)"
//                       radius={[8, 8, 8, 8]}
//                       barSize={25}
//                     >
//                       <LabelList dataKey="value" position="right" formatter={(val) => `${val}%`} />
//                     </Bar>
//                     <defs>
//                       <linearGradient id="barGradient" x1="0" y1="0" x2="1" y2="0">
//                         <stop offset="0%" stopColor="#FF6A00" />
//                         <stop offset="100%" stopColor="#FFD300" />
//                       </linearGradient>
//                     </defs>
//                   </BarChart>
//                 </ResponsiveContainer>

//                 {/* Subtopics */}
//                 <div className="mt-4 flex flex-wrap gap-2">
//                   {skill.subtopics.map((sub, idx) => (
//                     <span
//                       key={idx}
//                       className="bg-golden/10 text-golden px-2 py-1 rounded-lg text-xs font-medium border border-golden/20"
//                     >
//                       {sub}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             ))}

//             {/* Experience Summary */}
//             <div className="bg-gradient-to-br from-brand-orange-bright/10 to-brand-purple/10 rounded-2xl p-6 border border-brand-orange-bright/20">
//               <div className="text-center">
//                 <Database className="w-12 h-12 text-brand-orange-bright mx-auto mb-4" />
//                 <h4 className="font-bold text-foreground mb-2">5+ Years</h4>
//                 <p className="text-muted-foreground text-sm mb-4">
//                   Enterprise Data & Analytics Experience
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ExperienceSection;

// 

import {
  Briefcase,
  MapPin,
  Calendar,
  TrendingUp,
  Code,
  Database,
  Zap,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from "recharts";
import GaugeChart from "react-gauge-chart";

const experiences = [
  {
    position: "Cloud & DevOps Engineer",
    company: "Cigna Healthcare",
    location: "USA",
    duration: "Jun 2024 - Present",
    type: "Full-time",
    description:
      "Designing and deploying HIPAA-compliant Azure infrastructure and automating multi-cloud environments for healthcare delivery.",
    achievements: [
      "Designed HIPAA-compliant Azure infrastructure using Terraform and Azure DevOps, cutting provisioning time by 65%.",
      "Automated real-time data synchronization with Azure Functions and AWS Lambda, reducing manual tasks by 60%.",
      "Integrated SAST, DAST, and dependency scans in GitHub Actions, reducing post-deployment security issues by 40%.",
      "Containerized EHR and claims APIs using Docker and AKS, improving deployment reliability by 35%.",
      "Created Grafana and Azure Monitor dashboards, enabling 25% faster anomaly detection.",
      "Configured KEDA autoscaling and load balancing, saving 30% on cloud costs during low usage.",
    ],
    technologies: ["Azure", "AWS", "Terraform", "Docker", "Kubernetes", "AKS", "GitHub Actions", "Grafana", "Azure Monitor"],
    icon: "☁️",
    color: "brand-orange-bright",
  },
  {
    position: "Cloud Engineer",
    company: "DXC Technologies",
    location: "Bangalore, India",
    duration: "Jun 2021 - Dec 2022",
    type: "Full-time",
    description:
      "Migrated legacy applications to Azure and built CI/CD pipelines for banking and insurance domains.",
    achievements: [
      "Migrated payment and claims applications to Azure App Services and Azure SQL, improving transaction speed by 22%.",
      "Developed Terraform templates reducing cloud provisioning from 5 hours to under 40 minutes.",
      "Built Jenkins CI/CD pipelines integrated with Azure DevOps, reducing manual release effort by 65%.",
      "Integrated SonarQube and Trivy for security scanning, improving SOX audit readiness by 30%.",
      "Implemented Azure AD RBAC and conditional access, lowering unauthorized access alerts by 40%.",
      "Configured Azure Recovery Vaults for automated backups, achieving zero data loss during DR drills.",
    ],
    technologies: ["Azure", "Terraform", "Jenkins", "Azure DevOps", "SonarQube", "Trivy", "Azure AD", "Azure SQL"],
    icon: "⚙️",
    color: "brand-purple",
  },
  {
    position: "Cloud Operations Intern",
    company: "Bharath Cloud",
    location: "Hyderabad, India",
    duration: "Jan 2021 - Jun 2021",
    type: "Internship",
    description: "Assisted in deploying and managing test environments on Azure and AWS.",
    achievements: [
      "Deployed test and dev environments on Azure and AWS, reducing setup time by 25%.",
      "Created PowerShell and Python scripts for VM provisioning and storage cleanup, cutting manual work by 50%.",
      "Configured Jenkins build jobs supporting automated builds and reducing integration issues by 20%.",
      "Monitored system health using Azure Monitor and CloudWatch, minimizing test environment downtime.",
    ],
    technologies: ["Azure", "AWS", "PowerShell", "Python", "Jenkins", "Azure Monitor", "CloudWatch"],
    icon: "🌱",
    color: "golden",
  },
];

const skills = [
  {
    name: "Cloud Platforms",
    icon: "☁️",
    level: 92,
    subtopics: [
      { name: "Azure (AKS, Functions, Key Vault)", level: 95 },
      { name: "AWS (EC2, S3, Lambda)", level: 88 },
      { name: "Azure Monitor", level: 90 },
      { name: "CloudWatch", level: 85 },
    ],
  },
  {
    name: "Infrastructure as Code",
    icon: "🏗️",
    level: 90,
    subtopics: [
      { name: "Terraform", level: 93 },
      { name: "Ansible", level: 85 },
      { name: "Helm", level: 88 },
      { name: "ARM Templates", level: 82 },
    ],
  },
  {
    name: "CI/CD & DevSecOps",
    icon: "🔄",
    level: 88,
    subtopics: [
      { name: "GitHub Actions", level: 92 },
      { name: "Jenkins", level: 90 },
      { name: "Azure Pipelines", level: 89 },
      { name: "SAST/DAST/SCA", level: 85 },
    ],
  },
  {
    name: "Containers & Orchestration",
    icon: "🐳",
    level: 90,
    subtopics: [
      { name: "Docker", level: 93 },
      { name: "Kubernetes", level: 90 },
      { name: "AKS", level: 91 },
      { name: "KEDA Autoscaling", level: 85 },
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section
      id="experience"
      className="py-10 bg-gradient-to-br from-background to-gradient-skills relative overflow-hidden"
    >
      {/* Background Animation */}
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
              filter: "blur(50px)",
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
            A journey of cloud modernization, infrastructure automation, and delivering secure, scalable solutions.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Experience Timeline */}
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center gap-3 mb-8">
              <Briefcase className="w-8 h-8 text-brand-orange-bright" />
              <h3 className="text-2xl font-bold text-foreground">
                Career Journey
              </h3>
            </div>

            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-orange-glow opacity-30"></div>

              {experiences.map((exp, index) => (
                <div key={index} className="relative mb-12 group">
                  {/* Timeline Node */}
                  <div className="absolute left-4 top-6 z-10">
                    <div
                      className={`w-8 h-8 bg-gradient-to-br from-${exp.color} to-${exp.color}/80 rounded-full flex items-center justify-center text-lg shadow-lg`}
                    >
                      {exp.icon}
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className="ml-16 bg-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-border/50">
                    <div className="flex flex-wrap items-start justify-between mb-4">
                      <div>
                        <h4 className="text-xl font-bold text-foreground">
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

                    <p className="text-muted-foreground mb-4">
                      {exp.description}
                    </p>

                    {/* Achievements */}
                    <div className="mb-4">
                      <h5 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-brand-orange-bright" />{" "}
                        Key Achievements
                      </h5>
                      <ul className="space-y-2">
                        {exp.achievements.map((ach, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-muted-foreground"
                          >
                            <div className="w-1.5 h-1.5 bg-brand-orange-bright rounded-full mt-2"></div>
                            <span className="text-sm">{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h5 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                        <Code className="w-4 h-4 text-brand-orange-bright" />{" "}
                        Technologies Used
                      </h5>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className={`bg-${exp.color}/10 text-${exp.color} px-2 py-1 rounded-lg text-xs font-medium border border-${exp.color}/20`}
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

          {/* Core Skills with bar + sub-skill gauges */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 mb-8">
              <Zap className="w-8 h-8 text-brand-orange-bright" />
              <h3 className="text-2xl font-bold text-foreground">Core Skills</h3>
            </div>

            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-border/50"
              >
                {/* Title */}
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">{skill.icon}</span>
                  <span className="font-semibold text-foreground">
                    {skill.name}
                  </span>
                </div>

                {/* Main Skill as Bar Chart */}
                <ResponsiveContainer width="100%" height={60}>
                  <BarChart
                    layout="vertical"
                    data={[{ name: skill.name, value: skill.level }]}
                    margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
                  >
                    <XAxis type="number" domain={[0, 100]} hide />
                    <YAxis type="category" dataKey="name" hide />
                    <Tooltip cursor={{ fill: "transparent" }} />
                    <Bar
                      dataKey="value"
                      fill="url(#barGradient)"
                      radius={[8, 8, 8, 8]}
                      barSize={25}
                    >
                      <LabelList
                        dataKey="value"
                        position="right"
                        formatter={(val) => `${val}%`}
                      />
                    </Bar>
                    <defs>
                      <linearGradient id="barGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#FF6A00" />
                        <stop offset="100%" stopColor="#FFD300" />
                      </linearGradient>
                    </defs>
                  </BarChart>
                </ResponsiveContainer>

                {/* Sub-Skills as Small Speedometers */}
                <div className="grid grid-cols-2 gap-4 mt-6">
                  {skill.subtopics.map((sub, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col items-center justify-center bg-card/60 rounded-xl p-3 shadow-md"
                    >
                      <GaugeChart
                        id={`sub-skill-${skill.name}-${idx}`}
                        nrOfLevels={20}
                        colors={["#FF6A00", "#FFD300", "#00C853"]}
                        arcWidth={0.2}
                        percent={sub.level / 100}
                        textColor="#fff"
                        style={{ width: "100px" }}
                      />
                      <span className="text-sm font-medium text-foreground mt-2">
                        {sub.name}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {sub.level}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Experience Summary */}
            <div className="bg-gradient-to-br from-brand-orange-bright/10 to-brand-purple/10 rounded-2xl p-6 border border-brand-orange-bright/20">
              <div className="text-center">
                <Database className="w-12 h-12 text-brand-orange-bright mx-auto mb-4" />
                <h4 className="font-bold text-foreground mb-2">3+ Years</h4>
                <p className="text-muted-foreground text-sm mb-4">
                  Cloud & DevOps Engineering Experience
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
