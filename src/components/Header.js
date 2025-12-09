import React, { useState, useEffect } from 'react';
import resumeData from '../data/resume.json';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center space-x-reverse space-x-2">
          <div className="w-10 h-10 rounded-full overflow-hidden">
            <img 
              src={resumeData.personalInfo.photoUrl} 
              alt={resumeData.personalInfo.name} 
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-xl font-bold gradient-text">{resumeData.personalInfo.name}</span>
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-reverse space-x-8">
          {['home', 'about', 'skills', 'experience', 'education', 'projects', 'contact'].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              className="text-gray-700 hover:text-purple-600 transition-colors duration-300 font-medium"
            >
              {item === 'home' && 'خانه'}
              {item === 'about' && 'درباره من'}
              {item === 'skills' && 'مهارت‌ها'}
              {item === 'experience' && 'سوابق کاری'}
              {item === 'education' && 'تحصیلات'}
              {item === 'projects' && 'نمونه کارها'}
              {item === 'contact' && 'تماس'}
            </button>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-gray-700"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="md:hidden bg-white border-t">
          <div className="container mx-auto px-4 py-4 flex flex-col space-y-3">
            {['home', 'about', 'skills', 'experience', 'education', 'projects', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="text-gray-700 hover:text-purple-600 transition-colors duration-300 font-medium text-right py-2"
              >
                {item === 'home' && 'خانه'}
                {item === 'about' && 'درباره من'}
                {item === 'skills' && 'مهارت‌ها'}
                {item === 'experience' && 'سوابق کاری'}
                {item === 'education' && 'تحصیلات'}
                {item === 'projects' && 'نمونه کارها'}
                {item === 'contact' && 'تماس'}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;