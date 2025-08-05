import React from 'react';
import { Search, MapPin } from 'lucide-react';

const Hero = () => {
  return (
    <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-16 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 border border-white rounded-full"></div>
        <div className="absolute top-40 right-32 w-24 h-24 border border-white rounded-full"></div>
        <div className="absolute bottom-32 left-1/4 w-16 h-16 border border-white rounded-full"></div>
        <div className="absolute bottom-20 right-1/4 w-20 h-20 border border-white rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          {/* Left Content */}
          <div className="lg:w-1/2 mb-12 lg:mb-0">
            <div className="mb-8">
              <h1 className="text-4xl lg:text-5xl font-bold mb-4 leading-tight">
                India's <span className="text-orange-400 relative">
                  #1 platform
                  <div className="absolute -bottom-1 left-0 w-full h-1 bg-orange-400 rounded-full"></div>
                </span>
              </h1>
              <p className="text-xl lg:text-2xl text-blue-100 font-medium">
                For fresher jobs, internships and courses
              </p>
            </div>
            
            {/* Search Bar - Exact replica */}
            <div className="bg-white rounded-lg p-1 shadow-2xl max-w-2xl mb-8">
              <div className="flex flex-col md:flex-row gap-1">
                <div className="flex-1 flex items-center px-4 py-3 bg-white rounded-lg">
                  <Search className="h-5 w-5 text-gray-400 mr-3" />
                  <input
                    type="text"
                    placeholder="What are you looking for?"
                    className="flex-1 text-gray-700 bg-transparent focus:outline-none placeholder-gray-400"
                  />
                </div>
                <div className="flex items-center px-4 py-3 bg-white rounded-lg md:w-48 border-l border-gray-200">
                  <MapPin className="h-5 w-5 text-gray-400 mr-2" />
                  <select className="flex-1 text-gray-700 bg-transparent focus:outline-none">
                    <option>Location</option>
                    <option>Delhi</option>
                    <option>Mumbai</option>
                    <option>Bangalore</option>
                    <option>Hyderabad</option>
                    <option>Chennai</option>
                    <option>Pune</option>
                  </select>
                </div>
                <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium shadow-lg flex items-center">
                  <Search className="h-5 w-5 mr-2" />
                  Search
                </button>
              </div>
            </div>

            {/* Continue with Email Button */}
            <div className="flex items-center space-x-6">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-200 shadow-lg">
                Continue with Email
              </button>
              <p className="text-blue-200 text-sm">No spam, only opportunities</p>
            </div>
          </div>

          {/* Right Content - Hero Images */}
          <div className="lg:w-1/2 flex justify-center">
            <div className="relative">
              <div className="flex items-end space-x-4">
                {/* First Person */}
                <div className="relative">
                  <img 
                    src="https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=250&h=350&fit=crop" 
                    alt="Professional woman" 
                    className="rounded-2xl shadow-2xl w-48 h-64 object-cover border-4 border-white/20"
                  />
                </div>
                {/* Second Person */}
                <div className="relative -mb-8">
                  <img 
                    src="https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=250&h=350&fit=crop" 
                    alt="Professional man" 
                    className="rounded-2xl shadow-2xl w-48 h-64 object-cover border-4 border-white/20"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Company Logos Section */}
      <div className="mt-16 border-t border-blue-600/30 pt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-blue-200 mb-6 text-sm font-medium">10K+ companies trust us</p>
          <div className="flex justify-center items-center space-x-8 lg:space-x-12 opacity-80">
            <div className="text-white font-bold text-lg hover:text-orange-400 transition-colors duration-200 cursor-pointer">
              HCL
            </div>
            <div className="text-white font-bold text-lg hover:text-orange-400 transition-colors duration-200 cursor-pointer">
              Microsoft
            </div>
            <div className="text-white font-bold text-lg hover:text-orange-400 transition-colors duration-200 cursor-pointer">
              Amazon
            </div>
            <div className="text-white font-bold text-lg hover:text-orange-400 transition-colors duration-200 cursor-pointer">
              BYJU'S
            </div>
            <div className="text-white font-bold text-lg hover:text-orange-400 transition-colors duration-200 cursor-pointer">
              DECATHLON
            </div>
            <div className="text-white font-bold text-lg hover:text-orange-400 transition-colors duration-200 cursor-pointer">
              SAMSUNG
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;