import React from 'react';
import { Linkedin, Github, User, MessageCircle, Mail } from 'lucide-react';
import himanchalKaushale from './himanchal-kaushale.jpg';

// Main portfolio component with animated elements and social links
function App() {
  const handleButtonClick = (type: string) => {
    switch (type) {
      case 'linkedin':
        window.open('https://linkedin.com/in/himanchal-kaushale', '_blank');
        break;
      case 'github':
        window.open('https://github.com/himanchalkaushale', '_blank');
        break;
      case 'portfolio':
        // Navigate to portfolio page
        console.log('Navigate to portfolio');
        break;
      case 'contact':
        window.open('https://wa.me/916268491745', '_blank');
        break;
    }
  };

  const handleGmailClick = () => {
    window.open('mailto:himanchalkaushale432@gmail.com', '_blank');
  };

  // Decorative dot pattern component for top section
  const DotPattern = () => (
    <div className="absolute">
      <div className="grid grid-cols-3 gap-2">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="w-2 h-2 bg-black rounded-full opacity-30"></div>
        ))}
      </div>
    </div>
  );



 const LinePattern = () => (
   <div className="absolute inset-0 flex items-center justify-center">
     <div className="w-1/2 h-px bg-black opacity-20"></div>
   </div>
 );



  const AnimatedGradient = () => (
    <div className="absolute inset-0 bg-gradient-to-br from-amber-400/10 via-transparent to-amber-400/5 animate-pulse-custom z-0"></div>
  );

  const GlowingOrb = () => (
    <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-amber-400/20 rounded-full blur-3xl animate-pulse-custom z-0"></div>
  );



  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-400 via-amber-400 to-amber-400 font-inter">
      {/* Top Orange Section */}
      <div className="relative h-32 bg-amber-400 overflow-hidden">
        {/* Decorative Dots - Top Left */}
        <div className="absolute top-8 left-8">
          <DotPattern />
        </div>
        
        {/* Decorative Dots - Top Right */}
        <div className="absolute top-8 right-8">
          <DotPattern />
        </div>
       <LinePattern />
     </div>
     <div className="relative">
       <div className="absolute inset-x-0 -top-8 h-16 bg-black" style={{clipPath: 'polygon(0 100%, 100% 100%, 100% 0, 0 0)'}}></div>
     </div>

      {/* Main Black Section */}
      <div className="bg-black min-h-[600px] pt-32 pb-16 px-6 relative">
        {/* Animated Background Elements */}
        <AnimatedGradient />
        <GlowingOrb />
        
        {/* Profile Image Container - Positioned at border */}
        <div className="absolute left-1/2 transform -translate-x-1/2 -top-20 z-20" style={{pointerEvents: 'none'}}>
          <div className="w-40 h-40 rounded-full border-6 border-amber-400 bg-gray-200 overflow-hidden shadow-2xl animate-float animate-glow">
            <img 
              src={himanchalKaushale}
              alt="Profile" 
              className="w-full h-full object-cover object-center"
            />
          </div>
          {/* Decorative rings around profile */}
          <div className="absolute inset-0 w-40 h-40 rounded-full border-2 border-amber-400/20 animate-spin"></div>
          <div className="absolute inset-0 w-48 h-48 rounded-full border border-amber-400/10 animate-spin" style={{animationDirection: 'reverse', animationDuration: '4s'}}></div>
        </div>

        {/* Name and Title */}
        <div className="text-center mb-8 mt-8 relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold text-amber-400 tracking-wider mb-4 animate-neon">
            Himanchal Kaushale
          </h1>
          <p className="text-2xl md:text-3xl text-white font-light tracking-wide animate-fade-in-up" style={{animationDelay: '0.5s'}}>
            Full Stack Engineer
          </p>
        </div>

        {/* Buttons */}
        <div className="max-w-md mx-auto space-y-6 relative z-10">
          <button
            onClick={() => handleButtonClick('linkedin')}
            className="w-full bg-amber-400 hover:bg-amber-500 text-black font-bold py-5 px-8 rounded-full text-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3 shadow-lg hover:shadow-amber-400/50 animate-slide-in"
            style={{animationDelay: '0.2s'}}
          >
            <Linkedin className="w-6 h-6 animate-wave" />
            LINKEDIN
          </button>
          
          <button
            onClick={() => handleButtonClick('github')}
            className="w-full bg-white hover:bg-gray-100 text-black font-bold py-5 px-8 rounded-full text-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3 shadow-lg hover:shadow-white/50 animate-slide-in"
            style={{animationDelay: '0.4s'}}
          >
            <Github className="w-6 h-6 animate-bounce" />
            GITHUB
          </button>
          
          <button
            onClick={() => handleButtonClick('portfolio')}
            className="w-full bg-amber-400 hover:bg-amber-500 text-black font-bold py-5 px-8 rounded-full text-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3 shadow-lg hover:shadow-amber-400/50 animate-slide-in"
            style={{animationDelay: '0.6s'}}
          >
            <User className="w-6 h-6 animate-pulse-custom" />
            PORTFOLIO
          </button>
          
          <button
            onClick={() => handleButtonClick('contact')}
            className="w-full bg-white hover:bg-gray-100 text-black font-bold py-5 px-8 rounded-full text-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3 shadow-lg hover:shadow-white/50 animate-slide-in"
            style={{animationDelay: '0.8s'}}
          >
            <MessageCircle className="w-6 h-6 animate-spin" />
            CONTACT ME
          </button>
        </div>

        {/* Description */}
        <div className="max-w-lg mx-auto text-center mt-16 relative z-10">
          <p className="text-white text-lg md:text-xl leading-relaxed font-light animate-fade-in-up" style={{animationDelay: '1s'}}>
            Full-stack developer with a strong focus on back-end technologies and expertise in React.js and Springboot, creating scalable
 applications.
          </p>
        </div>
      </div>

      {/* Bottom Orange Section */}
      <div className="bg-amber-400 py-4">
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={handleGmailClick}
            className="flex items-center gap-3 hover:scale-105 transition-transform duration-300 animate-bounce"
          >
            <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow duration-300">
              <Mail className="w-6 h-6 text-white animate-wave" />
            </div>
            <span className="text-black font-semibold text-lg">@himanchalkaushale</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default App; 