import React, { useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, Users, Clock, Award } from 'lucide-react';

const CoursesSection = () => {
  const placementScrollRef = useRef<HTMLDivElement>(null);
  const certificationScrollRef = useRef<HTMLDivElement>(null);

  const scroll = (ref: React.RefObject<HTMLDivElement>, direction: 'left' | 'right') => {
    if (ref.current) {
      const scrollAmount = 320;
      ref.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const placementCourses = [
    {
      id: 1,
      title: "Full Stack Development Course",
      description: "Learn MERN stack development with placement guarantee",
      price: "₹4,999",
      originalPrice: "₹9,999",
      rating: 4.8,
      students: "10k+",
      duration: "6 months",
      image: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop",
      badge: "Bestseller",
      badgeColor: "bg-orange-500"
    },
    {
      id: 2,
      title: "Data Science Course",
      description: "Master Python, ML, and AI with guaranteed placement",
      price: "₹6,999",
      originalPrice: "₹12,999",
      rating: 4.7,
      students: "8k+",
      duration: "8 months",
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop",
      badge: "Popular",
      badgeColor: "bg-green-500"
    },
    {
      id: 3,
      title: "Machine Learning Course",
      description: "Advanced ML algorithms with placement support",
      price: "₹5,999",
      originalPrice: "₹10,999",
      rating: 4.9,
      students: "6k+",
      duration: "7 months",
      image: "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop",
      badge: "New",
      badgeColor: "bg-blue-500"
    },
    {
      id: 4,
      title: "Digital Marketing Course",
      description: "Complete digital marketing with placement guarantee",
      price: "₹3,999",
      originalPrice: "₹7,999",
      rating: 4.6,
      students: "12k+",
      duration: "4 months",
      image: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop",
      badge: "Trending",
      badgeColor: "bg-purple-500"
    }
  ];

  const certificationCourses = [
    {
      id: 1,
      title: "React Development",
      description: "Master React.js fundamentals",
      price: "₹1,999",
      duration: "2 months",
      icon: "⚛️"
    },
    {
      id: 2,
      title: "Python Programming",
      description: "Learn Python from scratch",
      price: "₹1,499",
      duration: "3 months",
      icon: "🐍"
    },
    {
      id: 3,
      title: "UI/UX Design",
      description: "Design beautiful interfaces",
      price: "₹2,499",
      duration: "4 months",
      icon: "🎨"
    },
    {
      id: 4,
      title: "Cloud Computing",
      description: "AWS and Azure fundamentals",
      price: "₹3,499",
      duration: "5 months",
      icon: "☁️"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Placement Guarantee Courses */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Placement guarantee courses</h2>
            <p className="text-xl text-gray-600">Get certified and get placed or get your money back</p>
          </div>

          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
              <h3 className="text-2xl font-semibold text-gray-900">Featured Courses</h3>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => scroll(placementScrollRef, 'left')}
                className="p-2 rounded-full bg-white shadow-lg hover:shadow-xl transition-all duration-200 border border-gray-200 hover:border-blue-300"
              >
                <ChevronLeft className="h-5 w-5 text-gray-600" />
              </button>
              <button
                onClick={() => scroll(placementScrollRef, 'right')}
                className="p-2 rounded-full bg-white shadow-lg hover:shadow-xl transition-all duration-200 border border-gray-200 hover:border-blue-300"
              >
                <ChevronRight className="h-5 w-5 text-gray-600" />
              </button>
            </div>
          </div>

          <div 
            ref={placementScrollRef}
            className="flex space-x-6 overflow-x-auto scrollbar-hide pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {placementCourses.map((course) => (
              <div key={course.id} className="flex-shrink-0 w-80 bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
                <div className="relative">
                  <img src={course.image} alt={course.title} className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  <span className={`absolute top-4 left-4 ${course.badgeColor} text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg`}>
                    {course.badge}
                  </span>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg">
                    <span className="text-sm font-semibold text-gray-800">{course.duration}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-xl text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-200">{course.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">{course.description}</p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm font-semibold text-gray-700 ml-1">{course.rating}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Users className="h-4 w-4 mr-1" />
                        <span className="text-sm">{course.students}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <span className="text-2xl font-bold text-gray-900">{course.price}</span>
                      <span className="text-sm text-gray-500 line-through ml-2">{course.originalPrice}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-green-600 font-semibold">50% OFF</div>
                    </div>
                  </div>

                  <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                    Enroll Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Popular Certification Courses */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Popular certification courses</h2>
            <p className="text-lg text-gray-600">Fastest way to learn any skill</p>
          </div>

          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <div className="w-1 h-8 bg-gradient-to-b from-orange-500 to-red-500 rounded-full"></div>
              <h3 className="text-2xl font-semibold text-gray-900">Quick Certifications</h3>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => scroll(certificationScrollRef, 'left')}
                className="p-2 rounded-full bg-white shadow-lg hover:shadow-xl transition-all duration-200 border border-gray-200 hover:border-orange-300"
              >
                <ChevronLeft className="h-5 w-5 text-gray-600" />
              </button>
              <button
                onClick={() => scroll(certificationScrollRef, 'right')}
                className="p-2 rounded-full bg-white shadow-lg hover:shadow-xl transition-all duration-200 border border-gray-200 hover:border-orange-300"
              >
                <ChevronRight className="h-5 w-5 text-gray-600" />
              </button>
            </div>
          </div>

          <div 
            ref={certificationScrollRef}
            className="flex space-x-6 overflow-x-auto scrollbar-hide pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {certificationCourses.map((course) => (
              <div key={course.id} className="flex-shrink-0 w-80 bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 group">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-200">
                    {course.icon}
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Clock className="h-4 w-4 mr-1" />
                    <span className="text-sm font-medium">{course.duration}</span>
                  </div>
                </div>
                
                <h3 className="font-bold text-xl text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-200">{course.title}</h3>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">{course.description}</p>
                
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-gray-900">{course.price}</span>
                  <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-xl text-sm font-semibold hover:from-orange-600 hover:to-red-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                    Start Learning
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;