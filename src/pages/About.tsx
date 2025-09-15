import React from 'react';
import { Code, Lightbulb, Target, Heart, Award, BookOpen, Coffee, Zap } from 'lucide-react';

const About: React.FC = () => {
  const skills = [
    { name: 'React & Next.js', level: 95 },
    { name: 'Node.js & Express', level: 90 },
    { name: 'TypeScript', level: 88 },
    { name: 'Python & Django', level: 85 },
    { name: 'MongoDB & PostgreSQL', level: 92 },
    { name: 'AWS & Cloud Services', level: 80 },
  ];

  const values = [
    {
      icon: Code,
      title: 'Clean Code',
      description: 'I believe in writing maintainable, scalable, and well-documented code that stands the test of time.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Always exploring new technologies and methodologies to deliver cutting-edge solutions.'
    },
    {
      icon: Target,
      title: 'Results-Driven',
      description: 'Focused on delivering measurable results that drive business growth and user satisfaction.'
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'Passionate about creating digital experiences that make a positive impact on people\'s lives.'
    },
  ];

  const journey = [
    {
      year: '2019',
      title: 'Started Programming Journey',
      description: 'Began learning web development with HTML, CSS, and JavaScript'
    },
    {
      year: '2020',
      title: 'First Professional Project',
      description: 'Completed my first client project - an e-commerce website'
    },
    {
      year: '2021',
      title: 'Full Stack Mastery',
      description: 'Mastered React, Node.js, and database technologies'
    },
    {
      year: '2022',
      title: 'Freelance Success',
      description: 'Built a successful freelance business with 50+ satisfied clients'
    },
    {
      year: '2023',
      title: 'Advanced Technologies',
      description: 'Specialized in cloud technologies and modern development practices'
    },
    {
      year: '2024',
      title: 'Digital Solutions Expert',
      description: 'Established as a trusted partner for comprehensive digital solutions'
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                About{' '}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Jitendra Chaudhary
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                I'm a passionate Full Stack Developer with over 5 years of experience creating 
                innovative digital solutions. My journey in technology has been driven by curiosity, 
                creativity, and a commitment to excellence.
              </p>
              <div className="flex items-center space-x-6 text-gray-600">
                <div className="flex items-center space-x-2">
                  <Coffee className="w-5 h-5 text-blue-600" />
                  <span>Coffee Enthusiast</span>
                </div>
                <div className="flex items-center space-x-2">
                  <BookOpen className="w-5 h-5 text-blue-600" />
                  <span>Continuous Learner</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Zap className="w-5 h-5 text-blue-600" />
                  <span>Problem Solver</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/public/6442a965-6d6f-421f-ad1e-28ad7f0d0810.jpeg"
                alt="Jitendra Chaudhary"
                className="w-full max-w-md mx-auto rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                <Award className="w-12 h-12 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              My Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These principles guide every project I work on and every relationship I build.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-xl bg-gray-50 hover:bg-white hover:shadow-lg transition-all duration-300 group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-4 group-hover:scale-110 transition-transform duration-200">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Technical Expertise
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                I continuously update my skills to stay current with the latest technologies 
                and best practices in web development.
              </p>
              
              <div className="space-y-6">
                {skills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-900 font-medium">{skill.name}</span>
                      <span className="text-blue-600 font-semibold">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-blue-600 to-purple-600 h-3 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Quick Facts</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-600">Experience</span>
                  <span className="font-semibold text-gray-900">5+ Years</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-600">Projects Completed</span>
                  <span className="font-semibold text-gray-900">200+</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-600">Happy Clients</span>
                  <span className="font-semibold text-gray-900">150+</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-600">Location</span>
                  <span className="font-semibold text-gray-900">Mumbai, India</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-gray-600">Availability</span>
                  <span className="font-semibold text-green-600">Available</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              My Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From curious beginner to experienced professional - here's how my story unfolded.
            </p>
          </div>
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-600 to-purple-600 rounded-full"></div>
            
            <div className="space-y-12">
              {journey.map((item, index) => (
                <div
                  key={index}
                  className={`flex items-center ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                    <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                      <div className="text-blue-600 font-bold text-lg mb-2">{item.year}</div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                  
                  <div className="relative z-10 w-4 h-4 bg-white border-4 border-blue-600 rounded-full"></div>
                  
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;