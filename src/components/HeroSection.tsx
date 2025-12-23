

import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { ChevronDown, Download, MapPin, Mail, Phone } from "lucide-react";
import profileImage from "/profile.jpg";

const HeroSection = () => {
  const [text, setText] = useState("");
  const fullText = "Keerthi Priya Pondra";
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
        setTimeout(() => setShowContent(true), 500);
      }
    }, 100);

    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-cream to-brand-orange-light overflow-hidden">
      {/* Floating 3D Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-20 h-20 bg-gradient-orange-glow rounded-full opacity-20 animate-float-slow"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 2}s`,
              filter: "blur(40px)",
            }}
          />
        ))}
      </div>

      {/* 3D Geometric Shapes */}
      <div className="absolute top-20 left-10 w-16 h-16 bg-brand-orange rotate-45 opacity-30 animate-pulse-slow"></div>
      <div className="absolute bottom-20 right-20 w-24 h-24 bg-brand-purple rounded-full opacity-20 animate-bounce-slow"></div>
      <div className="absolute top-1/2 left-5 w-8 h-32 bg-gradient-to-b from-brand-orange-bright to-transparent opacity-40 transform rotate-12 animate-sway"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-orange-glow text-white rounded-full text-sm font-medium shadow-lg animate-fade-in-up">
                <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                Open to New Opportunities
              </div>


              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                <span className="block text-foreground">Hello, I'm</span>
                <span className="block bg-gradient-text bg-clip-text text-transparent min-h-[1.2em] leading-[1.3]">
                  <span>{text}</span>
                  <span className="animate-blink">|</span>
                </span>
              </h1>

              <div
                className={`space-y-4 transition-all duration-1000 ${showContent
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
                  }`}
              >
                <span></span>
                <p className="text-xl lg:text-2xl text-muted-foreground font-medium">
                  Data Scientist
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                  Data Scientist with 2+ years of experience in exploratory analysis, data preparation, and building machine learning models for classification and regression tasks. Skilled in{" "}
                  <span className="text-brand-orange-bright font-semibold">
                    Python
                  </span>
                  ,{" "}
                  <span className="text-brand-orange-bright font-semibold">
                    SQL
                  </span>
                  ,{" "}
                  <span className="text-brand-orange-bright font-semibold">
                    Pandas
                  </span>
                  , and{" "}
                  <span className="text-brand-orange-bright font-semibold">
                    Scikit-learn
                  </span>{" "}
                  for feature engineering, model development, and evaluation using metrics such as ROC-AUC and F1.
                </p>
              </div>
            </div>

            {/* Quick Info Cards */}
            <div
              className={`grid grid-cols-1 md:grid-cols-3 gap-4 transition-all duration-1000 delay-500 ${showContent
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
                }`}
            >

            </div>

            {/* Action Buttons */}
            <div
              className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-700 ${showContent
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
                }`}
            >
              <Button
                variant="hero"
                size="lg"
                onClick={() => scrollToSection("projects")}
                className="group relative overflow-hidden"
              >
                <span className="relative z-10">View My Work</span>
                <div className="absolute inset-0 bg-gradient-to-r from-brand-orange-bright to-brand-orange scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </Button>
              <a href="public/AWL-4201-10122025-0243-resume_keerthi-priya-pondra_ds.pdf" download> <Button
                variant="outline"
                size="lg"
                className="group border-brand-orange-bright text-brand-orange-bright hover:bg-brand-orange-bright hover:text-white transition-all duration-300"
              >

                <Download className="w-4 h-4 mr-2 group-hover:animate-bounce" />
                Download CV

              </Button>
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div
            className={`relative transition-all duration-500 delay-300 ${showContent
              ? "opacity-100 translate-x-0"
              : "opacity-0 translate-x-8"
              }`}
          >
            <div className="relative">
              {/* 3D Background Effects */}
              <div className="absolute -inset-4 bg-gradient-orange-glow rounded-3xl opacity-30 blur-2xl animate-pulse-slow"></div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-brand-purple rounded-full opacity-20 animate-float"></div>
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-brand-orange-bright rounded-full opacity-30 animate-float-reverse"></div>

              {/* Profile Image Container */}
              <div className="relative bg-gradient-to-br from-white to-cream rounded-3xl p-2 shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 hover:rotate-1 max-w-[320px] mx-auto">
                <div className="rounded-2xl overflow-hidden relative group">
                  <img
                    src={profileImage}
                    alt="Keerthi Priya Pondra - Data Scientist"
                    className="w-full h-[380px] object-cover object-center group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-orange/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>


              {/* Floating Tech Icons */}

              <div className="absolute -top-2 left-2 bg-white rounded-full p-2 shadow-lg animate-float">
                <span className="text-brand-orange-bright font-bold text-xs">
                  Python
                </span>
              </div>
              <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-2 shadow-lg animate-float-reverse">
                <span className="text-brand-orange-bright font-bold text-xs">
                  ML
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>


      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown
          className="w-6 h-6 text-brand-orange-bright cursor-pointer hover:text-brand-orange transition-colors"
          onClick={() => scrollToSection("about")}
        />
      </div>
    </section>
  );
};

export default HeroSection;

