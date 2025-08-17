import React from 'react';
import { Code, Users, Lightbulb, Award } from 'lucide-react';

const About: React.FC = () => {
  const highlights = [
    {
      icon: <Code className="text-blue-600" size={24} />,
      title: "6+ Years Experience",
      description: "Extensive experience in full-stack web development with modern frameworks and technologies."
    },
    {
      icon: <Users className="text-emerald-600" size={24} />,
      title: "Team Leadership",
      description: "Led cross-functional teams and mentored junior developers in agile environments."
    },
    {
      icon: <Lightbulb className="text-orange-500" size={24} />,
      title: "Problem Solver",
      description: "Passionate about solving complex technical challenges with innovative solutions."
    },
    {
      icon: <Award className="text-purple-600" size={24} />,
      title: "Quality Focused",
      description: "Committed to writing clean, maintainable code following best practices and design patterns."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-emerald-600 mx-auto mb-8"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-50 rounded-2xl p-6 sm:p-8 md:p-12 mb-12">
            <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
              I'm a passionate Senior Web Developer with over 6 years of professional experience 
              building scalable web applications and leading development teams. My expertise spans 
              across the entire development stack, from crafting intuitive user interfaces with 
              React and Next.js to architecting robust backend systems with Node.js and Express.
            </p>
            <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
              I specialize in modern JavaScript/TypeScript development and have extensive experience 
              with AWS cloud services for deploying and scaling applications. I'm committed to 
              writing clean, maintainable code and staying current with the latest industry trends 
              and best practices.
            </p>
          </div>

          <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {highlights.map((highlight, index) => (
              <div 
                key={index}
                className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6 hover:shadow-lg hover:border-blue-200 transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 p-3 bg-gray-50 rounded-lg">
                    {highlight.icon}
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                      {highlight.title}
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                      {highlight.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;