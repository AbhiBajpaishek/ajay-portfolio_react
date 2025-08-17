import React from 'react';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToAbout = () => {
    const element = document.querySelector('#about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-emerald-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-100 rounded-full opacity-50"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-emerald-100 rounded-full opacity-40"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-orange-50 rounded-full opacity-30"></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-8 animate-fade-in-up">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
              <span className="block">Hi, I'm</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-600">
                Ajay Bajpai
              </span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed px-4">
              Senior Web Developer with 6+ years of experience crafting 
              <br className="hidden md:block" />
              exceptional digital experiences with modern technologies
            </p>
          </div>

          <div className="mb-12 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-4 text-xs sm:text-sm md:text-base text-gray-700 px-4">
              <span className="px-4 py-2 bg-white/70 backdrop-blur-sm rounded-full border border-gray-200">
                JavaScript/TypeScript
              </span>
              <span className="px-4 py-2 bg-white/70 backdrop-blur-sm rounded-full border border-gray-200">
                React/Next.js
              </span>
              <span className="px-4 py-2 bg-white/70 backdrop-blur-sm rounded-full border border-gray-200">
                Node.js/Express
              </span>
              <span className="px-4 py-2 bg-white/70 backdrop-blur-sm rounded-full border border-gray-200">
                AWS Cloud
              </span>
            </div>
          </div>

          <div className="flex justify-center space-x-6 mb-12 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 text-gray-700 hover:text-blue-600"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 text-gray-700 hover:text-blue-600"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:ajay.bajpai@example.com"
              className="p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 text-gray-700 hover:text-blue-600"
            >
              <Mail size={24} />
            </a>
          </div>

          <button
            onClick={scrollToAbout}
            className="animate-bounce animate-fade-in-up"
            style={{ animationDelay: '0.6s' }}
          >
            <ArrowDown className="mx-auto text-gray-500 hover:text-blue-600 transition-colors duration-300" size={32} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;