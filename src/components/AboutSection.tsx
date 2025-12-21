// import { Code2, Database, Server, Award, Coffee, Lightbulb } from "lucide-react";

// const AboutSection = () => {
//   const highlights = [
//     { icon: Code2, text: "5+ Years SAP Development", color: "brand-orange-bright" },
//     { icon: Database, text: "Full Stack Java Expert", color: "brand-purple" },
//     { icon: Server, text: "Enterprise Solutions", color: "golden" },
//     { icon: Award, text: "Certified Professional", color: "brand-orange" }
//   ];

//   return (
//     <section id="about" className="py-20 bg-gradient-to-br from-background via-background to-gradient-skills relative overflow-hidden">
//       {/* Floating Background Elements */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         {[...Array(6)].map((_, i) => (
//           <div
//             key={i}
//             className="absolute w-20 h-20 rounded-full opacity-10 animate-float-slow"
//             style={{
//               left: `${20 + i * 15}%`,
//               top: `${10 + (i % 3) * 30}%`,
//               animationDelay: `${i * 2}s`,
//               background: i % 2 === 0 ? 'var(--brand-orange-bright)' : 'var(--brand-purple)',
//               filter: 'blur(40px)',
//             }}
//           />
//         ))}
//       </div>

//       <div className="container mx-auto px-6 relative z-10">
//         <div className="grid lg:grid-cols-2 gap-16 items-center">
//           {/* Content */}
//           <div className="space-y-8">
//             <div>
//               <h2 className="text-4xl lg:text-5xl font-bold mb-6">
//                 <span className="bg-gradient-text bg-clip-text text-transparent">About Me</span>
//               </h2>
//               <div className="w-20 h-1 bg-gradient-orange-glow rounded-full mb-8"></div>
//             </div>

//             <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
//               <p className="animate-fade-in">
//                 As a seasoned <span className="text-brand-orange-bright font-semibold">SAP Developer</span> and 
//                 <span className="text-brand-orange-bright font-semibold"> Full Stack Java Developer</span>, I bring over 5 years of enterprise-level experience in designing and implementing robust business solutions.
//               </p>

//               <p className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
//                 My expertise spans across <span className="text-golden font-semibold">SAP ABAP, S/4HANA, Fiori</span>, and modern 
//                 <span className="text-golden font-semibold"> Java technologies including Spring Boot, React.js</span>, enabling me to bridge the gap between traditional enterprise systems and modern web applications.
//               </p>

//               <p className="animate-fade-in" style={{ animationDelay: '0.4s' }}>
//                 I'm passionate about <span className="text-brand-purple font-semibold">optimizing business processes</span>, implementing scalable solutions, and staying at the forefront of emerging technologies in the enterprise development ecosystem.
//               </p>
//             </div>

//             {/* Highlights Grid */}
//             <div className="grid grid-cols-2 gap-4 mt-8">
//               {highlights.map((item, index) => {
//                 const IconComponent = item.icon;
//                 return (
//                   <div
//                     key={index}
//                     className="group bg-card/50 backdrop-blur-sm rounded-2xl p-4 border border-border/50 hover:border-brand-orange-bright/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
//                     style={{ animationDelay: `${0.6 + index * 0.1}s` }}
//                   >
//                     <div className="flex items-center gap-3">
//                       <div className={`p-2 rounded-lg bg-${item.color}/10`}>
//                         <IconComponent className={`w-5 h-5 text-${item.color}`} />
//                       </div>
//                       <span className="font-medium text-sm group-hover:text-brand-orange-bright transition-colors">
//                         {item.text}
//                       </span>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Stats & Visual Element */}
//           <div className="relative">
//             {/* Main Stats Card */}
//             <div className="bg-gradient-to-br from-card to-card/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-border/50 relative overflow-hidden">
//               {/* Background Glow */}
//               <div className="absolute inset-0 bg-gradient-orange-glow opacity-5 rounded-3xl"></div>

//               <div className="relative z-10 space-y-8">
//                 <div className="text-center">
//                   <Coffee className="w-12 h-12 text-brand-orange-bright mx-auto mb-4" />
//                   <h3 className="text-2xl font-bold text-foreground mb-2">Code Philosophy</h3>
//                   <p className="text-muted-foreground">Clean, Scalable, Efficient</p>
//                 </div>

//                 {/* Stats */}
//                 <div className="grid grid-cols-2 gap-6">
//                   <div className="text-center group">
//                     <div className="text-3xl font-bold text-brand-orange-bright mb-1 group-hover:scale-110 transition-transform">5+</div>
//                     <div className="text-sm text-muted-foreground">Years Experience</div>
//                   </div>
//                   <div className="text-center group">
//                     <div className="text-3xl font-bold text-brand-orange-bright mb-1 group-hover:scale-110 transition-transform">50+</div>
//                     <div className="text-sm text-muted-foreground">Projects Completed</div>
//                   </div>
//                   <div className="text-center group">
//                     <div className="text-3xl font-bold text-brand-orange-bright mb-1 group-hover:scale-110 transition-transform">10+</div>
//                     <div className="text-sm text-muted-foreground">Technologies</div>
//                   </div>
//                   <div className="text-center group">
//                     <div className="text-3xl font-bold text-brand-orange-bright mb-1 group-hover:scale-110 transition-transform">100%</div>
//                     <div className="text-sm text-muted-foreground">Satisfaction</div>
//                   </div>
//                 </div>

//                 {/* Achievement Badge */}
//                 <div className="bg-gradient-to-r from-brand-orange-bright/10 to-brand-purple/10 rounded-2xl p-4 text-center border border-brand-orange-bright/20">
//                   <Lightbulb className="w-6 h-6 text-brand-orange-bright mx-auto mb-2" />
//                   <div className="text-sm font-medium">Innovation-Driven Developer</div>
//                   <div className="text-xs text-muted-foreground mt-1">Always learning, always improving</div>
//                 </div>
//               </div>
//             </div>

//             {/* Floating Elements */}
//             <div className="absolute -top-4 -right-4 w-24 h-24 bg-brand-orange-bright/20 rounded-full blur-2xl animate-pulse"></div>
//             <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-brand-purple/20 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutSection;

// 

// import { Code2, Database, Server, Award, Coffee, Lightbulb } from "lucide-react";

// const AboutSection = () => {
//   const highlights = [
//     { icon: Code2, text: "5+ Years Data Analytics & Development", color: "brand-orange-bright" },
//     { icon: Database, text: "SQL, Python, Power BI/Tableau Expert", color: "brand-purple" },
//     { icon: Server, text: "Azure Data Factory & ETL Solutions", color: "golden" },
//     { icon: Award, text: "Certified Data & BI Professional", color: "brand-orange" }
//   ];

//   return (
//     <section
//       id="about"
//       className="py-20 bg-gradient-to-br from-background via-background to-gradient-skills relative overflow-hidden"
//     >
//       {/* Floating Background Elements */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         {[...Array(6)].map((_, i) => (
//           <div
//             key={i}
//             className="absolute w-20 h-20 rounded-full opacity-10 animate-float-slow"
//             style={{
//               left: `${20 + i * 15}%`,
//               top: `${10 + (i % 3) * 30}%`,
//               animationDelay: `${i * 2}s`,
//               background:
//                 i % 2 === 0
//                   ? "var(--brand-orange-bright)"
//                   : "var(--brand-purple)",
//               filter: "blur(40px)",
//             }}
//           />
//         ))}
//       </div>

//       <div className="container mx-auto px-6 relative z-10">
//         <div className="grid lg:grid-cols-2 gap-16 items-center">
//           {/* Content */}
//           <div className="space-y-8">
//             {/* Center-aligned Heading */}
//             <div className="text-center">
//               <h2 className="text-4xl lg:text-5xl font-bold mb-6">
//                 <span className="bg-gradient-text bg-clip-text text-transparent">
//                   About Me
//                 </span>
//               </h2>
//               <div className="w-20 h-1 bg-gradient-orange-glow rounded-full mx-auto mb-8"></div>
//             </div>

//             <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
//               <p className="animate-fade-in">
//                 As a{" "}
//                 <span className="text-brand-orange-bright font-semibold">
//                   Data Analyst
//                 </span>{" "}
//                 and{" "}
//                 <span className="text-brand-orange-bright font-semibold">
//                   Machine Learning & Forecasting
//                 </span>
//                 , I bring over 5 years of experience delivering enterprise-grade
//                 solutions across analytics, BI, and application development.
//               </p>

//               <p
//                 className="animate-fade-in"
//                 style={{ animationDelay: "0.2s" }}
//               >
//                 My expertise spans{" "}
//                 <span className="text-brand-orange-bright font-semibold">
//                   SQL, Python, Power BI, Tableau, Azure Data Factory
//                 </span>{" "}
//                 along with{" "}
//                 <span className="text-brand-orange-bright font-semibold">
//                   databases & cloud plateforms
//                 </span>
//                 . I specialize in building scalable ETL pipelines, designing
//                 optimized data models, and creating interactive BI dashboards
//                 that drive measurable business impact.
//               </p>

//               <p
//                 className="animate-fade-in"
//                 style={{ animationDelay: "0.4s" }}
//               >
//                 I’m passionate about{" "}
//                 <span className="text-purple-700 font-semibold">
//                   transforming data into actionable insights
//                 </span>
//                 , enhancing business processes, and delivering solutions that
//                 bridge the gap between backend systems and user-friendly
//                 frontends.
//               </p>
//             </div>

//             {/* Highlights Grid */}
//             <div className="grid grid-cols-2 gap-4 mt-8">
//               {highlights.map((item, index) => {
//                 const IconComponent = item.icon;
//                 return (
//                   <div
//                     key={index}
//                     className="group bg-card/50 backdrop-blur-sm rounded-2xl p-4 border border-border/50 hover:border-brand-orange-bright/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
//                     style={{ animationDelay: `${0.6 + index * 0.1}s` }}
//                   >
//                     <div className="flex items-center gap-3">
//                       <div className={`p-2 rounded-lg bg-${item.color}/10`}>
//                         <IconComponent className={`w-5 h-5 text-${item.color}`} />
//                       </div>
//                       <span className="font-medium text-sm group-hover:text-brand-orange-bright transition-colors">
//                         {item.text}
//                       </span>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Stats & Visual Element */}
//           <div className="relative">
//             {/* Main Stats Card */}
//             <div className="bg-gradient-to-br from-card to-card/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-border/50 relative overflow-hidden">
//               {/* Background Glow */}
//               <div className="absolute inset-0 bg-gradient-orange-glow opacity-5 rounded-3xl"></div>

//               <div className="relative z-10 space-y-8">
//                 <div className="text-center">
//                   <Coffee className="w-12 h-12 text-brand-orange-bright mx-auto mb-4" />
//                   <h3 className="text-2xl font-bold text-foreground mb-2">
//                     Data & Code Philosophy
//                   </h3>
//                   <p className="text-muted-foreground">
//                     Accurate, Scalable, Impactful
//                   </p>
//                 </div>

//                 {/* Stats */}
//                 <div className="grid grid-cols-2 gap-6">
//                   <div className="text-center group">
//                     <div className="text-3xl font-bold text-brand-orange-bright mb-1 group-hover:scale-110 transition-transform">
//                       5+
//                     </div>
//                     <div className="text-sm text-muted-foreground">
//                       Years Experience
//                     </div>
//                   </div>
//                   <div className="text-center group">
//                     <div className="text-3xl font-bold text-brand-orange-bright mb-1 group-hover:scale-110 transition-transform">
//                       6+
//                     </div>
//                     <div className="text-sm text-muted-foreground">
//                       Projects Delivered
//                     </div>
//                   </div>
//                   <div className="text-center group">
//                     <div className="text-3xl font-bold text-brand-orange-bright mb-1 group-hover:scale-110 transition-transform">
//                       10+
//                     </div>
//                     <div className="text-sm text-muted-foreground">
//                       Technologies Used
//                     </div>
//                   </div>
//                   <div className="text-center group">
//                     <div className="text-3xl font-bold text-brand-orange-bright mb-1 group-hover:scale-110 transition-transform">
//                       100%
//                     </div>
//                     <div className="text-sm text-muted-foreground">
//                       Client Satisfaction
//                     </div>
//                   </div>
//                 </div>

//                 {/* Achievement Badge */}
//                 <div className="bg-gradient-to-r from-brand-orange-bright/10 to-brand-purple/10 rounded-2xl p-4 text-center border border-brand-orange-bright/20">
//                   <Lightbulb className="w-6 h-6 text-brand-orange-bright mx-auto mb-2" />
//                   <div className="text-sm font-medium">
//                     Insight-Driven Innovator
//                   </div>
//                   <div className="text-xs text-muted-foreground mt-1">
//                     Turning complex data into business value
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Floating Elements */}
//             <div className="absolute -top-4 -right-4 w-24 h-24 bg-brand-orange-bright/20 rounded-full blur-2xl animate-pulse"></div>
//             <div
//               className="absolute -bottom-4 -left-4 w-32 h-32 bg-brand-purple/20 rounded-full blur-2xl animate-pulse"
//               style={{ animationDelay: "1s" }}
//             ></div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutSection;


import { Code2, Database, Server, Award, Coffee, Lightbulb } from "lucide-react";

const AboutSection = () => {
  const highlights = [
    { icon: Code2, text: "3+ Years Cloud & DevOps Experience", color: "brand-orange-bright" },
    { icon: Database, text: "Azure, AWS, Terraform, Kubernetes", color: "brand-purple" },
    { icon: Server, text: "CI/CD & Infrastructure as Code", color: "golden" },
    { icon: Award, text: "HIPAA & SOX Compliance Expert", color: "brand-orange" }
  ];

  return (
    <section
      id="about"
      className="py-10 bg-gradient-to-br from-background via-background to-gradient-skills relative overflow-hidden"
    >
      {/* Floating Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-20 h-20 rounded-full opacity-10 animate-float-slow"
            style={{
              left: `${20 + i * 15}%`,
              top: `${10 + (i % 3) * 30}%`,
              animationDelay: `${i * 2}s`,
              background:
                i % 2 === 0
                  ? "var(--brand-orange-bright)"
                  : "var(--brand-purple)",
              filter: "blur(40px)",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Center-aligned Heading across full width */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-text bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-orange-glow rounded-full mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p className="animate-fade-in">
                As a{" "}
                <span className="text-brand-orange-bright font-semibold">
                  Cloud & DevOps Engineer
                </span>{" "}
                with{" "}
                <span className="text-brand-orange-bright font-semibold">
                  3+ years of experience
                </span>
                , I bring expertise in automating and securing multi-cloud
                environments across healthcare and financial domains.
              </p>

              <p className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
                My expertise spans{" "}
                <span className="text-brand-orange-bright font-semibold">
                  Azure, AWS, Terraform, Kubernetes, and CI/CD automation
                </span>{" "}
                along with{" "}
                <span className="text-brand-orange-bright font-semibold">
                  DevSecOps practices and compliance frameworks
                </span>
                . I specialize in building scalable Infrastructure as Code,
                implementing secure cloud architectures, and creating
                monitoring solutions that drive operational excellence.
              </p>

              <p className="animate-fade-in" style={{ animationDelay: "0.4s" }}>
                I'm passionate about{" "}
                <span className="text-purple-700 font-semibold">
                  cloud modernization and continuous delivery
                </span>
                , ensuring HIPAA and SOX compliance, and delivering
                cost-efficient solutions that enable teams to deploy with
                confidence and speed.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {highlights.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={index}
                    className="group bg-card/50 backdrop-blur-sm rounded-2xl p-4 border border-border/50 hover:border-brand-orange-bright/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                    style={{ animationDelay: `${0.6 + index * 0.1}s` }}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg bg-${item.color}/10`}>
                        <IconComponent className={`w-5 h-5 text-${item.color}`} />
                      </div>
                      <span className="font-medium text-sm group-hover:text-brand-orange-bright transition-colors">
                        {item.text}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Stats & Visual Element */}
          <div className="relative">
            <div className="bg-gradient-to-br from-card to-card/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-border/50 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-orange-glow opacity-5 rounded-3xl"></div>

              <div className="relative z-10 space-y-8">
                <div className="text-center">
                  <Coffee className="w-12 h-12 text-brand-orange-bright mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    Cloud & DevOps Philosophy
                  </h3>
                  <p className="text-muted-foreground">
                    Secure, Scalable, Automated
                  </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center group">
                    <div className="text-3xl font-bold text-brand-orange-bright mb-1 group-hover:scale-110 transition-transform">
                      3+
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Years Experience
                    </div>
                  </div>
                  <div className="text-center group">
                    <div className="text-3xl font-bold text-brand-orange-bright mb-1 group-hover:scale-110 transition-transform">
                      10+
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Cloud Projects
                    </div>
                  </div>
                  <div className="text-center group">
                    <div className="text-3xl font-bold text-brand-orange-bright mb-1 group-hover:scale-110 transition-transform">
                      10+
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Technologies Used
                    </div>
                  </div>
                  <div className="text-center group">
                    <div className="text-3xl font-bold text-brand-orange-bright mb-1 group-hover:scale-110 transition-transform">
                      100%
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Client Satisfaction
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-brand-orange-bright/10 to-brand-purple/10 rounded-2xl p-4 text-center border border-brand-orange-bright/20">
                  <Lightbulb className="w-6 h-6 text-brand-orange-bright mx-auto mb-2" />
                  <div className="text-sm font-medium">
                    Cloud-First Innovator
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    Automating infrastructure, ensuring compliance
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-brand-orange-bright/20 rounded-full blur-2xl animate-pulse"></div>
            <div
              className="absolute -bottom-4 -left-4 w-32 h-32 bg-brand-purple/20 rounded-full blur-2xl animate-pulse"
              style={{ animationDelay: "1s" }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

