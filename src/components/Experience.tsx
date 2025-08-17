import React from 'react';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';

const Experience: React.FC = () => {
  const experiences = [
    {
      position: "Senior Web Developer",
      company: "Tech Solutions Inc.",
      location: "San Francisco, CA",
      period: "2022 - Present",
      description: "Leading a team of 5 developers in building scalable web applications using React, Node.js, and AWS. Architected microservices infrastructure that improved system performance by 40%.",
      achievements: [
        "Led migration to TypeScript reducing bugs by 60%",
        "Implemented automated testing increasing code coverage to 90%",
        "Mentored 3 junior developers and conducted code reviews"
      ],
      technologies: ["React", "TypeScript", "Node.js", "AWS", "Docker"]
    },
    {
      position: "Full Stack Developer",
      company: "Digital Innovations LLC",
      location: "Austin, TX",
      period: "2020 - 2022",
      description: "Developed and maintained multiple client applications using modern JavaScript frameworks. Collaborated with design and product teams to deliver user-centric solutions.",
      achievements: [
        "Built responsive web applications serving 50K+ users",
        "Optimized database queries reducing load times by 35%",
        "Integrated third-party APIs and payment gateways"
      ],
      technologies: ["React", "Next.js", "Express", "MongoDB", "Stripe"]
    },
    {
      position: "Frontend Developer",
      company: "Creative Web Studio",
      location: "Denver, CO",
      period: "2019 - 2020",
      description: "Focused on creating pixel-perfect, responsive user interfaces and implementing complex frontend logic. Worked closely with designers to bring creative visions to life.",
      achievements: [
        "Developed reusable component library used across 10+ projects",
        "Improved website performance scores to 95+ on Lighthouse",
        "Collaborated with UX team to implement accessibility standards"
      ],
      technologies: ["JavaScript", "React", "CSS3", "Webpack", "Figma"]
    },
    {
      position: "Junior Web Developer",
      company: "StartUp Ventures",
      location: "Remote",
      period: "2018 - 2019",
      description: "Started my professional journey building websites and web applications. Gained experience in both frontend and backend development while working in a fast-paced startup environment.",
      achievements: [
        "Built company website increasing online presence by 200%",
        "Developed internal tools improving team productivity",
        "Learned modern development practices and agile methodology"
      ],
      technologies: ["HTML5", "CSS3", "JavaScript", "Node.js", "MySQL"]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Professional Experience
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-emerald-600 mx-auto mb-8"></div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            6+ years of progressive growth in web development, from junior developer to senior technical lead
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 sm:left-8 md:left-1/2 transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-emerald-500"></div>

            {experiences.map((exp, index) => (
              <div key={index} className={`relative mb-12 sm:mb-16 ${index % 2 === 0 ? 'md:ml-auto md:pl-12' : 'md:mr-auto md:pr-12'} md:w-1/2`}>
                {/* Timeline dot */}
                <div className={`absolute top-6 w-4 h-4 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full ${
                  index % 2 === 0 ? 'left-4 sm:left-6 md:-left-2' : 'left-4 sm:left-6 md:-right-2'
                }`}></div>

                <div className="ml-12 sm:ml-16 md:ml-0">
                  <div className="bg-gray-50 rounded-2xl p-6 sm:p-8 hover:shadow-lg transition-shadow duration-300">
                    <div className="mb-4">
                      <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">{exp.position}</h3>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 text-gray-600 mb-2">
                        <div className="flex items-center mb-1 sm:mb-0">
                          <ArrowRight size={16} className="mr-2" />
                          <span className="text-sm sm:text-base font-semibold">{exp.company}</span>
                        </div>
                        <div className="flex items-center mb-1 sm:mb-0">
                          <MapPin size={16} className="mr-2" />
                          <span className="text-sm sm:text-base">{exp.location}</span>
                        </div>
                        <div className="flex items-center">
                          <Calendar size={16} className="mr-2" />
                          <span className="text-sm sm:text-base">{exp.period}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-gray-700 mb-6 leading-relaxed">{exp.description}</p>

                    <div className="mb-6">
                      <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-3">Key Achievements:</h4>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, achIndex) => (
                          <li key={achIndex} className="flex items-start">
                            <ArrowRight size={16} className="text-emerald-500 mr-2 mt-1 flex-shrink-0" />
                            <span className="text-sm sm:text-base text-gray-700">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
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
      </div>
    </section>
  );
};

export default Experience;