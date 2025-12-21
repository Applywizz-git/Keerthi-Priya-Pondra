// import { useState } from "react";
// import { 
//   Code2, 
//   Database, 
//   Server, 
//   Cloud, 
//   Briefcase, 
//   Layers,
//   Brain,
//   Zap,
//   Settings,
//   Globe
// } from "lucide-react";

// const SkillsSection = () => {
//   const [activeCategory, setActiveCategory] = useState("sap");

//   const skillCategories = {
//     sap: {
//       title: "SAP Technologies",
//       icon: Briefcase,
//       color: "brand-orange-bright",
//       skills: [
//         { name: "SAP ABAP", level: 95, icon: "🚀" },
//         { name: "SAP S/4HANA", level: 90, icon: "⚡" },
//         { name: "SAP Fiori", level: 85, icon: "🎨" },
//         { name: "SAP OData", level: 88, icon: "🔗" },
//         { name: "SAP CDS Views", level: 82, icon: "📊" },
//         { name: "SAP Workflow", level: 80, icon: "🔄" }
//       ]
//     },
//     java: {
//       title: "Java & Backend",
//       icon: Code2,
//       color: "brand-purple",
//       skills: [
//         { name: "Core Java", level: 92, icon: "☕" },
//         { name: "Spring Boot", level: 88, icon: "🌱" },
//         { name: "Spring MVC", level: 85, icon: "🏗️" },
//         { name: "Hibernate/JPA", level: 83, icon: "🗃️" },
//         { name: "Microservices", level: 80, icon: "🧩" },
//         { name: "REST APIs", level: 90, icon: "🌐" }
//       ]
//     },
//     frontend: {
//       title: "Frontend & UI",
//       icon: Globe,
//       color: "golden",
//       skills: [
//         { name: "React.js", level: 85, icon: "⚛️" },
//         { name: "JavaScript", level: 88, icon: "📜" },
//         { name: "TypeScript", level: 80, icon: "📝" },
//         { name: "HTML/CSS", level: 90, icon: "🎨" },
//         { name: "Tailwind CSS", level: 82, icon: "💨" },
//         { name: "UI5", level: 75, icon: "🖼️" }
//       ]
//     },
//     database: {
//       title: "Database & Cloud",
//       icon: Database,
//       color: "brand-orange",
//       skills: [
//         { name: "SAP HANA", level: 85, icon: "💎" },
//         { name: "MySQL", level: 88, icon: "🐬" },
//         { name: "PostgreSQL", level: 80, icon: "🐘" },
//         { name: "AWS", level: 75, icon: "☁️" },
//         { name: "Docker", level: 78, icon: "🐳" },
//         { name: "Git", level: 90, icon: "🔧" }
//       ]
//     }
//   };

//   return (
//     <section id="skills" className="py-20 bg-gradient-to-br from-background to-gradient-skills relative overflow-hidden">
//       {/* Background 3D Elements */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         {[...Array(8)].map((_, i) => (
//           <div
//             key={i}
//             className="absolute w-32 h-32 bg-brand-orange-bright rounded-full opacity-5 animate-float-slow"
//             style={{
//               left: `${Math.random() * 100}%`,
//               top: `${Math.random() * 100}%`,
//               animationDelay: `${i * 3}s`,
//               filter: 'blur(60px)',
//             }}
//           />
//         ))}
//       </div>

//       <div className="container mx-auto px-6 relative z-10">
//         {/* Section Header */}
//         <div className="text-center mb-16">
//           <h2 className="text-4xl lg:text-5xl font-bold mb-6">
//             <span className="bg-gradient-text bg-clip-text text-transparent">Technical Expertise</span>
//           </h2>
//           <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
//             A comprehensive skill set spanning enterprise SAP solutions to modern full-stack development
//           </p>
//         </div>

//         {/* Category Navigation */}
//         <div className="flex flex-wrap justify-center gap-4 mb-12">
//           {Object.entries(skillCategories).map(([key, category]) => {
//             const IconComponent = category.icon;
//             return (
//               <button
//                 key={key}
//                 onClick={() => setActiveCategory(key)}
//                 className={`group relative px-6 py-3 rounded-2xl font-medium transition-all duration-300 transform hover:scale-105 ${
//                   activeCategory === key
//                     ? `bg-${category.color} text-white shadow-lg`
//                     : 'bg-card hover:bg-card/80 text-muted-foreground hover:text-foreground'
//                 }`}
//               >
//                 <div className="flex items-center gap-2">
//                   <IconComponent className="w-5 h-5" />
//                   <span>{category.title}</span>
//                 </div>
//                 {activeCategory === key && (
//                   <div className="absolute inset-0 rounded-2xl bg-gradient-orange-glow opacity-20 animate-pulse"></div>
//                 )}
//               </button>
//             );
//           })}
//         </div>

//         {/* Skills Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {skillCategories[activeCategory as keyof typeof skillCategories].skills.map((skill, index) => (
//             <div
//               key={skill.name}
//               className="group relative bg-card rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-border/50 hover:border-brand-orange-bright/30"
//               style={{ animationDelay: `${index * 0.1}s` }}
//             >
//               {/* 3D Background Effect */}
//               <div className="absolute inset-0 bg-gradient-to-br from-brand-orange-bright/5 to-brand-purple/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
//               {/* Skill Content */}
//               <div className="relative z-10">
//                 <div className="flex items-center justify-between mb-4">
//                   <div className="flex items-center gap-3">
//                     <span className="text-2xl">{skill.icon}</span>
//                     <h3 className="font-semibold text-foreground group-hover:text-brand-orange-bright transition-colors">
//                       {skill.name}
//                     </h3>
//                   </div>
//                   <span className="text-sm font-bold text-brand-orange-bright">
//                     {skill.level}%
//                   </span>
//                 </div>

//                 {/* 3D Progress Bar */}
//                 <div className="relative">
//                   <div className="w-full h-3 bg-muted rounded-full overflow-hidden shadow-inner">
//                     <div 
//                       className="h-full bg-gradient-orange-glow rounded-full relative transition-all duration-1000 ease-out shadow-lg"
//                       style={{ width: `${skill.level}%` }}
//                     >
//                       <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/30 rounded-full"></div>
//                       <div className="absolute right-0 top-0 w-2 h-full bg-white/50 rounded-full"></div>
//                     </div>
//                   </div>
                  
//                   {/* Glowing Effect */}
//                   <div 
//                     className="absolute top-0 left-0 h-3 bg-brand-orange-bright rounded-full opacity-30 blur-sm transition-all duration-1000"
//                     style={{ width: `${skill.level}%` }}
//                   ></div>
//                 </div>

//                 {/* Skill Level Indicator */}
//                 <div className="mt-3 flex justify-between text-xs text-muted-foreground">
//                   <span>Beginner</span>
//                   <span>Expert</span>
//                 </div>
//               </div>

//               {/* Hover Glow Effect */}
//               <div className="absolute -inset-1 bg-gradient-orange-glow rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl"></div>
//             </div>
//           ))}
//         </div>

//         {/* Certifications Highlight */}
//         <div className="mt-16 text-center">
//           <div className="inline-flex items-center gap-4 bg-gradient-to-r from-brand-orange-bright/10 to-brand-purple/10 rounded-2xl px-8 py-4 border border-brand-orange-bright/20">
//             <Zap className="w-6 h-6 text-brand-orange-bright" />
//             <span className="text-lg font-medium">
//               <span className="text-brand-orange-bright font-bold">5+ Years</span> of Enterprise Development Experience
//             </span>
//             <Brain className="w-6 h-6 text-brand-orange-bright" />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default SkillsSection;
// import { useState } from "react";
// import { 
//   Code2, 
//   Database, 
//   Globe, 
//   Briefcase, 
//   Brain, 
//   Zap 
// } from "lucide-react";

// // Simple SVG Gauge Component
// const Gauge = ({ value }: { value: number }) => {
//   const radius = 40;
//   const circumference = 2 * Math.PI * radius;
//   const offset = circumference - (value / 100) * circumference;

//   return (
//     <svg width="100" height="60" viewBox="0 0 100 60">
//       <path
//         d={`M10,50 A40,40 0 0,1 90,50`}
//         stroke="#e5e7eb"
//         strokeWidth="10"
//         fill="none"
//       />
//       <path
//         d={`M10,50 A40,40 0 0,1 90,50`}
//         stroke="#f97316"
//         strokeWidth="10"
//         fill="none"
//         strokeDasharray={circumference}
//         strokeDashoffset={offset}
//         strokeLinecap="round"
//       />
//     </svg>
//   );
// };

// const SkillsSection = () => {
//   const [activeCategory, setActiveCategory] = useState("sap");

//   const skillCategories = {
//     sap: {
//       title: "SAP Technologies",
//       icon: Briefcase,
//       color: "brand-orange-bright",
//       skills: [
//         { name: "SAP ABAP", level: 95, icon: "🚀" },
//         { name: "SAP S/4HANA", level: 90, icon: "⚡" },
//         { name: "SAP Fiori", level: 85, icon: "🎨" },
//         { name: "SAP OData", level: 88, icon: "🔗" },
//         { name: "SAP CDS Views", level: 82, icon: "📊" },
//         { name: "SAP Workflow", level: 80, icon: "🔄" }
//       ]
//     },
//     java: {
//       title: "Java & Backend",
//       icon: Code2,
//       color: "brand-purple",
//       skills: [
//         { name: "Core Java", level: 92, icon: "☕" },
//         { name: "Spring Boot", level: 88, icon: "🌱" },
//         { name: "Spring MVC", level: 85, icon: "🏗️" },
//         { name: "Hibernate/JPA", level: 83, icon: "🗃️" },
//         { name: "Microservices", level: 80, icon: "🧩" },
//         { name: "REST APIs", level: 90, icon: "🌐" }
//       ]
//     },
//     frontend: {
//       title: "Frontend & UI",
//       icon: Globe,
//       color: "golden",
//       skills: [
//         { name: "React.js", level: 85, icon: "⚛️" },
//         { name: "JavaScript", level: 88, icon: "📜" },
//         { name: "TypeScript", level: 80, icon: "📝" },
//         { name: "HTML/CSS", level: 90, icon: "🎨" },
//         { name: "Tailwind CSS", level: 82, icon: "💨" },
//         { name: "UI5", level: 75, icon: "🖼️" }
//       ]
//     },
//     database: {
//       title: "Database & Cloud",
//       icon: Database,
//       color: "brand-orange",
//       skills: [
//         { name: "Database Optimization", level: 90, icon: "🗄️" },
//         { name: "ETL Automation", level: 88, icon: "🔄" },
//         { name: "Machine Learning", level: 85, icon: "🤖" },
//         { name: "Data Visualization", level: 92, icon: "📊" }
//       ]
//     }
//   };

//   // Specialized subtopics from resume
//   const specializedSkills = {
//     "Data Visualization": [
//       { name: "Tableau", level: 95 },
//       { name: "Power BI", level: 92 },
//       { name: "Excel", level: 85 },
//       { name: "Dash", level: 80 },
//       { name: "Plotly", level: 78 }
//     ],
//     "Database Optimization": [
//       { name: "MySQL", level: 90 },
//       { name: "SAP HANA", level: 88 },
//       { name: "PostgreSQL", level: 85 },
//       { name: "Azure SQL", level: 82 }
//     ],
//     "ETL Automation": [
//       { name: "Python", level: 92 },
//       { name: "Pandas", level: 90 },
//       { name: "NumPy", level: 85 },
//       { name: "SQL", level: 88 },
//       { name: "Azure Data Factory", level: 80 }
//     ],
//     "Machine Learning": [
//       { name: "NLP", level: 85 },
//       { name: "AI Models", level: 88 },
//       { name: "Fraud Detection", level: 90 },
//       { name: "Sentiment Analysis", level: 83 }
//     ]
//   };

//   const activeSkills = skillCategories[activeCategory as keyof typeof skillCategories].skills;

//   return (
//     <section id="skills" className="py-20 bg-gradient-to-br from-background to-gradient-skills relative overflow-hidden">
//       <div className="container mx-auto px-6 relative z-10">
//         {/* Section Header */}
//         <div className="text-center mb-16">
//           <h2 className="text-4xl lg:text-5xl font-bold mb-6">
//             <span className="bg-gradient-text bg-clip-text text-transparent">Technical Expertise</span>
//           </h2>
//           <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
//             A comprehensive skill set spanning enterprise SAP solutions to modern full-stack development
//           </p>
//         </div>

//         {/* Category Navigation */}
//         <div className="flex flex-wrap justify-center gap-4 mb-12">
//           {Object.entries(skillCategories).map(([key, category]) => {
//             const IconComponent = category.icon;
//             return (
//               <button
//                 key={key}
//                 onClick={() => setActiveCategory(key)}
//                 className={`group relative px-6 py-3 rounded-2xl font-medium transition-all duration-300 transform hover:scale-105 ${
//                   activeCategory === key
//                     ? `bg-${category.color} text-white shadow-lg`
//                     : 'bg-card hover:bg-card/80 text-muted-foreground hover:text-foreground'
//                 }`}
//               >
//                 <div className="flex items-center gap-2">
//                   <IconComponent className="w-5 h-5" />
//                   <span>{category.title}</span>
//                 </div>
//               </button>
//             );
//           })}
//         </div>

//         {/* Main Skills Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {activeSkills.map((skill, index) => (
//             <div
//               key={skill.name}
//               className="bg-card rounded-2xl p-6 shadow-lg border border-border/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
//             >
//               <div className="flex items-center justify-between mb-4">
//                 <div className="flex items-center gap-3">
//                   <span className="text-2xl">{skill.icon}</span>
//                   <h3 className="font-semibold">{skill.name}</h3>
//                 </div>
//                 <span className="text-sm font-bold text-brand-orange-bright">{skill.level}%</span>
//               </div>
//               <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
//                 <div
//                   className="h-full bg-gradient-orange-glow rounded-full"
//                   style={{ width: `${skill.level}%` }}
//                 ></div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Specialized Subtopics Gauges */}
//         {activeSkills.some(s => specializedSkills[s.name]) && (
//           <div className="mt-16">
//             <h3 className="text-2xl font-bold text-center mb-8">Specialized Skills</h3>
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
//               {activeSkills
//                 .filter(s => specializedSkills[s.name])
//                 .flatMap(s => specializedSkills[s.name])
//                 .map((sub, idx) => (
//                   <div key={idx} className="bg-card rounded-2xl p-4 text-center shadow-lg border border-border/50">
//                     <Gauge value={sub.level} />
//                     <p className="mt-2 font-medium">{sub.name}</p>
//                     <span className="text-sm text-muted-foreground">{sub.level}%</span>
//                   </div>
//                 ))}
//             </div>
//           </div>
//         )}

//         {/* Experience Highlight */}
//         <div className="mt-16 text-center">
//           <div className="inline-flex items-center gap-4 bg-gradient-to-r from-brand-orange-bright/10 to-brand-purple/10 rounded-2xl px-8 py-4 border border-brand-orange-bright/20">
//             <Zap className="w-6 h-6 text-brand-orange-bright" />
//             <span className="text-lg font-medium">
//               <span className="text-brand-orange-bright font-bold">5+ Years</span> of Enterprise Development Experience
//             </span>
//             <Brain className="w-6 h-6 text-brand-orange-bright" />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default SkillsSection;


import { useState } from "react";
import { Code2, Database, Globe, Layers, Brain, Zap } from "lucide-react";

/** ----- Reusable SVG Gauge (no external deps) ----- */
const Gauge = ({ value, label }: { value: number; label: string }) => {
  // 0..100 -> -90..+90 degrees
  const angle = -90 + (value / 100) * 180;
  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 200 120" width="180" height="110" className="drop-shadow-sm">
        <defs>
          <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(249,115,22,0.2)" />
            <stop offset="100%" stopColor="rgba(249,115,22,0.9)" />
          </linearGradient>
        </defs>

        {/* track */}
        <path
          d="M20,100 A80,80 0 0 1 180,100"
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="14"
          strokeLinecap="round"
        />
        {/* value */}
        <path
          d="M20,100 A80,80 0 0 1 180,100"
          fill="none"
          stroke="url(#gaugeGrad)"
          strokeWidth="14"
          strokeLinecap="round"
          style={{ strokeDasharray: 251, strokeDashoffset: 251 - (value / 100) * 251 }}
        />
        {/* ticks */}
        {Array.from({ length: 11 }).map((_, i) => {
          const a = (-90 + i * 18) * (Math.PI / 180);
          const x1 = 100 + Math.cos(a) * 72;
          const y1 = 100 + Math.sin(a) * 72;
          const x2 = 100 + Math.cos(a) * 80;
          const y2 = 100 + Math.sin(a) * 80;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#d1d5db" strokeWidth="2" />;
        })}
        {/* needle */}
        <g transform={`rotate(${angle} 100 100)`}>
          <line x1="100" y1="100" x2="100" y2="28" stroke="#111827" strokeWidth="3" />
          <circle cx="100" cy="100" r="6" fill="#f97316" />
        </g>
        {/* value text */}
        <text x="100" y="112" textAnchor="middle" fontSize="14" fill="#6b7280" fontWeight="600">
          {value}%
        </text>
      </svg>
      <div className="mt-1 text-sm font-medium">{label}</div>
    </div>
  );
};

const SkillsSection = () => {
  // categories aligned to resume
  const [activeCategory, setActiveCategory] = useState<"viz" | "etl" | "ml" | "db">("viz");

  const skillCategories: Record<
    "viz" | "etl" | "ml" | "db",
    {
      title: string;
      icon: any;
      color: string; // uses your theme tokens like brand-orange-bright
      skills: { name: string; level: number; icon: string }[];
    }
  > = {
    viz: {
      title: "Data Visualization",
      icon: Globe,
      color: "brand-orange-bright",
      skills: [
        { name: "Data Visualization", level: 92, icon: "📊" },
        { name: "Dashboard Design", level: 90, icon: "📈" },
        { name: "Analytics Storytelling", level: 85, icon: "🗣️" },
        { name: "A/B Testing (Tableau)", level: 82, icon: "🧪" },
        { name: "Executive Reporting", level: 88, icon: "🧭" },
        { name: "Self-Service BI Enablement", level: 84, icon: "🧰" }
      ]
    },
    etl: {
      title: "ETL & Automation",
      icon: Layers,
      color: "brand-purple",
      skills: [
        { name: "ETL Automation", level: 90, icon: "🔄" },
        { name: "Data Quality & Profiling", level: 88, icon: "🧼" },
        { name: "Pipeline Orchestration", level: 85, icon: "🧱" },
        { name: "Scheduling & Monitoring", level: 82, icon: "⏱️" },
        { name: "Reporting Efficiency", level: 86, icon: "⚡" },
        { name: "API/REST Integrations", level: 80, icon: "🔗" }
      ]
    },
    ml: {
      title: "Machine Learning & Analytics",
      icon: Brain,
      color: "golden",
      skills: [
        { name: "Machine Learning", level: 85, icon: "🤖" },
        { name: "Fraud/Risk Models", level: 90, icon: "🛡️" },
        { name: "NLP & OCR", level: 85, icon: "🗂️" },
        { name: "Churn & KYC Analytics", level: 84, icon: "📉" },
        { name: "Predictive Analytics", level: 88, icon: "🔮" },
        { name: "Sentiment Analysis", level: 83, icon: "💬" }
      ]
    },
    db: {
      title: "Databases & Cloud",
      icon: Database,
      color: "brand-orange",
      skills: [
        { name: "Database Optimization", level: 92, icon: "🗄️" },
        { name: "MySQL Schema Design", level: 90, icon: "🐬" },
        { name: "Query Performance (SQL)", level: 92, icon: "⚙️" },
        { name: "Azure SQL & Storage", level: 82, icon: "☁️" },
        { name: "Data Security & RBAC", level: 86, icon: "🔒" },
        { name: "Monitoring & Reliability", level: 88, icon: "📡" }
      ]
    }
  };

  /** Subtopic “speedometers” pulled from the resume */
  const subtopicGauges: Record<
    "viz" | "etl" | "ml" | "db",
    { name: string; value: number }[]
  > = {
    viz: [
      { name: "Tableau", value: 95 },
      { name: "Power BI", value: 92 },
      { name: "Excel (BI)", value: 85 },
      { name: "Dash", value: 80 },
      { name: "Plotly", value: 78 }
    ],
    etl: [
      { name: "Python", value: 92 },
      { name: "Pandas", value: 90 },
      { name: "NumPy", value: 85 },
      { name: "SQL ETL", value: 88 },
      { name: "Azure Data Factory", value: 80 },
      { name: "Databricks", value: 78 }
    ],
    ml: [
      { name: "Fraud Detection", value: 90 },
      { name: "NLP", value: 85 },
      { name: "OCR", value: 84 },
      { name: "Churn Models", value: 82 },
      { name: "Sentiment", value: 83 }
    ],
    db: [
      { name: "MySQL Tuning", value: 90 },
      { name: "Schema Redesign", value: 92 },
      { name: "Azure SQL", value: 82 },
      { name: "Indexing/Partitioning", value: 88 },
      { name: "RBAC & Encryption", value: 86 }
    ]
  };

  const active = skillCategories[activeCategory];

  return (
    <section id="skills" className="py-10 bg-gradient-to-br from-background to-gradient-skills relative overflow-hidden">
      {/* Floating background elements (kept exactly as your pattern) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-32 h-32 bg-brand-orange-bright rounded-full opacity-5 animate-float-slow"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 3}s`,
              filter: "blur(60px)"
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-text bg-clip-text text-transparent">Technical Expertise</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Analytics-first skill set across data visualization, ETL automation, databases, and machine learning
          </p>
        </div>

        {/* Category tabs (unchanged behavior) */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {(
            Object.entries(skillCategories) as [
              "viz" | "etl" | "ml" | "db",
              (typeof skillCategories)["viz"]
            ][]
          ).map(([key, category]) => {
            const Icon = category.icon;
            return (
              <button
                key={key}
                onClick={() => setActiveCategory(key)}
                className={`group relative px-6 py-3 rounded-2xl font-medium transition-all duration-300 transform hover:scale-105 ${
                  activeCategory === key
                    ? `bg-${category.color} text-white shadow-lg`
                    : "bg-card hover:bg-card/80 text-muted-foreground hover:text-foreground"
                }`}
              >
                <div className="flex items-center gap-2">
                  <Icon className="w-5 h-5" />
                  <span>{category.title}</span>
                </div>
                {activeCategory === key && (
                  <div className="absolute inset-0 rounded-2xl bg-gradient-orange-glow opacity-20 animate-pulse" />
                )}
              </button>
            );
          })}
        </div>

        {/* Main skills grid (kept structure/animations) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {active.skills.map((skill, index) => (
            <div
              key={skill.name}
              className="group relative bg-card rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-border/50 hover:border-brand-orange-bright/30"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-orange-bright/5 to-brand-purple/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{skill.icon}</span>
                    <h3 className="font-semibold text-foreground group-hover:text-brand-orange-bright transition-colors">
                      {skill.name}
                    </h3>
                  </div>
                  <span className="text-sm font-bold text-brand-orange-bright">{skill.level}%</span>
                </div>

                {/* Progress bar */}
                <div className="relative">
                  <div className="w-full h-3 bg-muted rounded-full overflow-hidden shadow-inner">
                    <div
                      className="h-full bg-gradient-orange-glow rounded-full relative transition-all duration-1000 ease-out shadow-lg"
                      style={{ width: `${skill.level}%` }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/30 rounded-full" />
                      <div className="absolute right-0 top-0 w-2 h-full bg-white/50 rounded-full" />
                    </div>
                  </div>
                  <div
                    className="absolute top-0 left-0 h-3 bg-brand-orange-bright rounded-full opacity-30 blur-sm transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>

                <div className="mt-3 flex justify-between text-xs text-muted-foreground">
                  <span>Beginner</span>
                  <span>Expert</span>
                </div>
              </div>
              <div className="absolute -inset-1 bg-gradient-orange-glow rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl" />
            </div>
          ))}
        </div>

        {/* Subtopic “speedometers” */}
        {/* <div className="mt-16">
          <h3 className="text-2xl font-bold text-center mb-8">Specialized Sub-topics</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {subtopicGauges[activeCategory].map((t) => (
              <div
                key={t.name}
                className="bg-card/80 backdrop-blur-sm rounded-2xl p-4 border border-border/50 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <Gauge value={t.value} label={t.name} />
              </div>
            ))}
          </div>
        </div> */}

        {/* Highlight footer (kept) */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 bg-gradient-to-r from-brand-orange-bright/10 to-brand-purple/10 rounded-2xl px-8 py-4 border border-brand-orange-bright/20">
            <Zap className="w-6 h-6 text-brand-orange-bright" />
            <span className="text-lg font-medium">
              <span className="text-brand-orange-bright font-bold">5+ Years</span> in Data & Analytics
            </span>
            <Code2 className="w-6 h-6 text-brand-orange-bright" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
