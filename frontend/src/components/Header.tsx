import React, { useState } from 'react';
import { Search, ChevronDown, Bell, Heart, Menu, X } from 'lucide-react';

const Header = () => {
  const [isInternshipsOpen, setIsInternshipsOpen] = useState(false);
  const [isJobsOpen, setIsJobsOpen] = useState(false);
  const [isCoursesOpen, setIsCoursesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const internshipDropdown = [
    'Engineering Internships',
    'MBA Internships', 
    'Media Internships',
    'Design Internships',
    'Data Science Internships',
    'Finance Internships',
    'Software Development Internships',
    'HR Internships',
    'Marketing Internships',
    'NGO Internships',
    'Architecture Internships',
    'Law Internships'
  ];

  const jobsDropdown = [
    'Fresher Jobs',
    'Remote Jobs',
    'Part-time Jobs',
    'Jobs by Category',
    'Jobs by Location',
    'Government Jobs'
  ];

  const coursesDropdown = [
    'Programming Courses',
    'Data Science Courses',
    'Web Development Courses',
    'Machine Learning Courses',
    'Digital Marketing Courses',
    'Design Courses',
    'Business Courses',
    'Language Courses'
  ];

  return (
     <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-8">
        <div className="flex justify-between items-center h-18">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-blue-600 hover:text-blue-800 transition-colors cursor-pointer">
                <div className="flex-shrink-0">
  <a href="/">
  <img
    src="/int.webp"
    alt="Internshala Logo"
    className="h-24 w-24 object-contain" // Increased from h-20 w-20 to h-28 w-28
  />
</a>
</div>
              </h1>
            </div>
          </div>
          {/* Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {/* Internships Dropdown */}
            <div className="relative">
              <button 
                className="flex items-center text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
                onClick={() => {
                  setIsInternshipsOpen(!isInternshipsOpen);
                  setIsJobsOpen(false);
                  setIsCoursesOpen(false);
                }}
              >
                Internships
                <ChevronDown className={`ml-1 h-4 w-4 transition-transform duration-200 ${isInternshipsOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isInternshipsOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-50">
                  {internshipDropdown.map((item, index) => (
                    <a
                      key={index}
                      href="#"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200"
                    >
                      {item}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Jobs Dropdown */}
            <div className="relative">
              <button 
                className="flex items-center text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
                onClick={() => {
                  setIsJobsOpen(!isJobsOpen);
                  setIsInternshipsOpen(false);
                  setIsCoursesOpen(false);
                }}
              >
                Jobs
                <ChevronDown className={`ml-1 h-4 w-4 transition-transform duration-200 ${isJobsOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isJobsOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-50">
                  {jobsDropdown.map((item, index) => (
                    <a
                      key={index}
                      href="#"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200"
                    >
                      {item}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Courses Dropdown */}
            <div className="relative">
              <button 
                className="flex items-center text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
                onClick={() => {
                  setIsCoursesOpen(!isCoursesOpen);
                  setIsInternshipsOpen(false);
                  setIsJobsOpen(false);
                }}
              >
                Courses
                <ChevronDown className={`ml-1 h-4 w-4 transition-transform duration-200 ${isCoursesOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isCoursesOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-50">
                  {coursesDropdown.map((item, index) => (
                    <a
                      key={index}
                      href="#"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200"
                    >
                      {item}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">
              Contact us
            </a>
          </nav>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-3">
              <Search className="h-5 w-5 text-gray-500 hover:text-blue-600 cursor-pointer transition-colors duration-200" />
            </div>
            
            <button className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 hidden sm:block">
              Login
            </button>
            
            <button className="bg-blue-600 text-white px-4 py-2 rounded font-medium hover:bg-blue-700 transition-colors duration-200">
              Register
            </button>

            {/* Mobile menu button */}
            <button 
              className="lg:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6 text-gray-600" />
              ) : (
                <Menu className="h-6 w-6 text-gray-600" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col space-y-3">
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium py-2">Internships</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium py-2">Jobs</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium py-2">Courses</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium py-2">Contact us</a>
              <div className="pt-2 border-t border-gray-100">
                <a href="#" className="text-gray-700 hover:text-blue-600 font-medium py-2 block">Login</a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Overlay for dropdowns */}
      {(isInternshipsOpen || isJobsOpen || isCoursesOpen) && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => {
            setIsInternshipsOpen(false);
            setIsJobsOpen(false);
            setIsCoursesOpen(false);
          }}
        />
      )}
    </header>
  );
};

export default Header;