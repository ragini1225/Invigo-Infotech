import React, { useRef } from 'react';
import { TrendingUp, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const TrendingSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const trendingItems = [
    {
      id: 1,
      title: "Online Courses with Internship Guarantee",
      description: "Get certified and land your dream internship",
      color: "bg-gradient-to-br from-green-500 to-green-600",
      image: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop",
      badge: "Popular"
    },
    {
      id: 2,
      title: "Namaste!",
      description: "Welcome to your career journey",
      color: "bg-gradient-to-br from-blue-500 to-blue-600",
      image: "https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop",
      badge: "New"
    },
    {
      id: 3,
      title: "Premium Career Services",
      description: "Get expert guidance for your career",
      color: "bg-gradient-to-br from-purple-500 to-purple-600",
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop",
      badge: "Premium"
    },
    {
      id: 4,
      title: "AI-Powered Resume Builder",
      description: "Create professional resumes with AI",
      color: "bg-gradient-to-br from-orange-500 to-orange-600",
      image: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop",
      badge: "Trending"
    },
    {
      id: 5,
      title: "Skill Assessment Tests",
      description: "Test your skills and get certified",
      color: "bg-gradient-to-br from-pink-500 to-pink-600",
      image: "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop",
      badge: "Hot"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center">
            <h2 className="text-3xl font-bold text-gray-900 mr-3">Trending now</h2>
            <TrendingUp className="h-7 w-7 text-orange-500" />
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => scroll('left')}
              className="p-2 rounded-full bg-white shadow-lg hover:shadow-xl transition-all duration-200 border border-gray-200 hover:border-blue-300"
            >
              <ChevronLeft className="h-5 w-5 text-gray-600" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-2 rounded-full bg-white shadow-lg hover:shadow-xl transition-all duration-200 border border-gray-200 hover:border-blue-300"
            >
              <ChevronRight className="h-5 w-5 text-gray-600" />
            </button>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="flex space-x-6 overflow-x-auto scrollbar-hide pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {trendingItems.map((item) => (
            <div key={item.id} className="flex-shrink-0 w-80 bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
              <div className={`${item.color} h-40 relative overflow-hidden`}>
                <img src={item.image} alt={item.title} className="w-full h-full object-cover opacity-90 group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <div className="absolute top-4 right-4">
                  <span className="bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-xs font-semibold">
                    {item.badge}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-xl text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-200">{item.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{item.description}</p>
                <button className="flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-200 group-hover:translate-x-1">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingSection;