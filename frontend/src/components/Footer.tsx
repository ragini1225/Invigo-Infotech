import React, { useState } from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Phone, MapPin, Send, Heart, ArrowUp, ExternalLink } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [showBackToTop, setShowBackToTop] = useState(true);

  const footerSections = {
    internships: {
      title: 'Internships by places',
      color: 'text-blue-400',
      links: [
        'Internships in Delhi', 'Internships in Pune', 'Internships in Chennai', 'Internships in Ahmedabad',
        'Internships in Jaipur', 'Internships in Kolkata', 'Internships in Indore', 'Internships in Gurugram',
        'Internships in Noida', 'Internships in Chandigarh', 'Internships in Lucknow', 'Internships in Nagpur',
        'Internships in Surat', 'Internships in Kochi', 'Internships in Bhopal', 'Internships in Vadodara'
      ]
    },
    jobs: {
      title: 'Jobs by places',
      color: 'text-teal-400',
      links: [
        'Jobs in Delhi', 'Jobs in Pune', 'Jobs in Chennai', 'Jobs in Ahmedabad',
        'Jobs in Jaipur', 'Jobs in Kolkata', 'Jobs in Indore', 'Jobs in Gurugram',
        'Jobs in Noida', 'Jobs in Chandigarh', 'Jobs in Lucknow', 'Jobs in Nagpur',
        'Jobs in Surat', 'Jobs in Kochi', 'Jobs in Bhopal', 'Jobs in Vadodara'
      ]
    },
    courses: {
      title: 'Online Courses',
      color: 'text-purple-400',
      links: [
        'Programming Courses', 'Data Science Courses', 'Web Development Courses', 'Digital Marketing Courses',
        'Creative Courses', 'Business Courses', 'MBA Courses', 'Engineering Courses',
        'Design Courses', 'Finance Courses', 'Medical Courses', 'Language Courses',
        'Photography Courses', 'Music Courses', 'Writing Courses', 'Cooking Courses'
      ]
    },
    resources: {
      title: 'Career Resources',
      color: 'text-yellow-400',
      links: [
        'Resume Templates', 'Interview Questions', 'Career Advice', 'Skill Tests',
        'Online Courses', 'Certification Courses', 'Free Courses', 'Career Guide',
        'Placement Papers', 'Company Reviews', 'Salary Calculator', 'Blog',
        'Career Counseling', 'Mock Interviews', 'Portfolio Builder', 'Job Alerts'
      ]
    }
  };

  const socialLinks = [
    { icon: Facebook, href: '#', color: 'hover:text-blue-500', label: 'Facebook' },
    { icon: Twitter, href: '#', color: 'hover:text-blue-400', label: 'Twitter' },
    { icon: Instagram, href: '#', color: 'hover:text-pink-500', label: 'Instagram' },
    { icon: Linkedin, href: '#', color: 'hover:text-blue-600', label: 'LinkedIn' },
    { icon: Youtube, href: '#', color: 'hover:text-red-500', label: 'YouTube' },
    { icon: Mail, href: '#', color: 'hover:text-green-500', label: 'Email' }
  ];

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    // Handle newsletter subscription
    setEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 relative">
        {/* Newsletter Section */}
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
            Stay Updated with Latest Opportunities
          </h3>
          <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
            Get the latest internships, jobs, and courses delivered straight to your inbox. Join 40+ million students already subscribed.
          </p>
          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 hover:scale-105 transform shadow-lg flex items-center justify-center"
            >
              <Send className="w-4 h-4 mr-2" />
              Subscribe
            </button>
          </form>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {Object.entries(footerSections).map(([key, section], sectionIndex) => (
            <div 
              key={key}
              className="animate-in fade-in slide-in-from-bottom-6"
              style={{ animationDelay: `${sectionIndex * 200}ms` }}
            >
              <h3 className={`font-semibold text-lg mb-6 ${section.color} flex items-center`}>
                {section.title}
                <ExternalLink className="w-4 h-4 ml-2 opacity-60" />
              </h3>
              <ul className="space-y-3">
                {section.links.map((link, index) => (
                  <li key={index}>
                    <a 
                      href="#" 
                      className="text-gray-300 hover:text-white transition-all duration-200 text-sm hover:underline hover:translate-x-1 transform inline-block group"
                    >
                      {link}
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 ml-1">→</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Company Info and Social Links */}
        <div className="border-t border-gray-800 pt-12">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center">
            {/* Company Info */}
            <div className="mb-8 lg:mb-0 animate-in fade-in slide-in-from-left-4 duration-700">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent mb-4">
                Internshala
              </h2>
              <p className="text-gray-400 text-sm max-w-md mb-4">
                India's #1 internship and training platform with 40+ million registered students and 4+ lakh opportunities!
              </p>
              <div className="space-y-2 text-sm text-gray-400">
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2 text-blue-400" />
                  <span>Gurugram, Haryana, India</span>
                </div>
                <div className="flex items-center">
                  <Phone className="w-4 h-4 mr-2 text-teal-400" />
                  <span>+91-9999999999</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-4 h-4 mr-2 text-purple-400" />
                  <span>hello@internshala.com</span>
                </div>
              </div>
            </div>

            {/* Social Links and Legal */}
            <div className="flex flex-col items-start lg:items-end animate-in fade-in slide-in-from-right-4 duration-700">
              <div className="flex space-x-4 mb-6">
                {socialLinks.map(({ icon: Icon, href, color, label }, index) => (
                  <a 
                    key={label}
                    href={href} 
                    className={`text-gray-400 ${color} transition-all duration-200 hover:scale-125 transform p-2 rounded-full hover:bg-gray-800`}
                    aria-label={label}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
              <div className="flex flex-col lg:flex-row space-y-2 lg:space-y-0 lg:space-x-6 text-sm text-gray-400 mb-4">
                <a href="#" className="hover:text-white transition-colors duration-200 hover:underline">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors duration-200 hover:underline">Terms & Conditions</a>
                <a href="#" className="hover:text-white transition-colors duration-200 hover:underline">Contact Us</a>
                <a href="#" className="hover:text-white transition-colors duration-200 hover:underline">About Us</a>
              </div>
              <div className="flex items-center space-x-4 text-xs text-gray-500">
                <span>Available on:</span>
                <div className="flex space-x-2">
                  <div className="bg-gray-800 px-3 py-1 rounded-md hover:bg-gray-700 transition-colors cursor-pointer">
                    iOS
                  </div>
                  <div className="bg-gray-800 px-3 py-1 rounded-md hover:bg-gray-700 transition-colors cursor-pointer">
                    Android
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="text-center mt-12 pt-8 border-t border-gray-800 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
          <p className="text-gray-500 text-sm flex items-center justify-center flex-wrap">
            © 2025 Internshala. All rights reserved. 
            <span className="ml-2 flex items-center">
              Made with <Heart className="w-4 h-4 mx-1 text-red-500 fill-current animate-pulse" /> in India
            </span>
          </p>
          <p className="text-gray-600 text-xs mt-2">
            Empowering careers since 2010 • Trusted by millions of students and professionals
          </p>
        </div>
      </div>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 transform z-50 animate-bounce"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </footer>
  );
};

export default Footer;