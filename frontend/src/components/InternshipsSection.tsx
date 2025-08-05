import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Calendar, Clock, DollarSign } from 'lucide-react';

const InternshipsSection = () => {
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

  const categories = [
    { name: "Engineering", color: "bg-blue-500" },
    { name: "Non-Technical", color: "bg-green-500" },
    { name: "Part-Time", color: "bg-purple-500" },
    { name: "MBA", color: "bg-orange-500" },
    { name: "Design", color: "bg-pink-500" },
    { name: "Sales", color: "bg-indigo-500" },
    { name: "Data Science", color: "bg-red-500" },
    { name: "Marketing", color: "bg-yellow-500" }
  ];

  const internships = [
    {
      id: 1,
      title: "Web Development",
      company: "StartUp Co.",
      location: "Work from home",
      duration: "3 months",
      stipend: "₹10k/month",
      deadline: "31 Dec",
      logo: "https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&fit=crop",
      badge: "Popular"
    },
    {
      id: 2,
      title: "Mobile App Development",
      company: "Tech Solutions",
      location: "Bangalore",
      duration: "4 months",
      stipend: "₹15k/month",
      deadline: "25 Dec",
      logo: "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&fit=crop",
      badge: "New"
    },
    {
      id: 3,
      title: "Digital Marketing",
      company: "Marketing Pro",
      location: "Mumbai",
      duration: "2 months",
      stipend: "₹8k/month",
      deadline: "28 Dec",
      logo: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&fit=crop",
      badge: "Trending"
    },
    {
      id: 4,
      title: "Data Science",
      company: "Analytics Hub",
      location: "Delhi",
      duration: "6 months",
      stipend: "₹20k/month",
      deadline: "30 Dec",
      logo: "https://images.pexels.com/photos/1040881/pexels-photo-1040881.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&fit=crop",
      badge: "High Stipend"
    },
    {
      id: 5,
      title: "UI/UX Design",
      company: "Design Studio",
      location: "Hyderabad",
      duration: "3 months",
      stipend: "₹12k/month",
      deadline: "2 Jan",
      logo: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&fit=crop",
      badge: "Creative"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-bold text-gray-900">Internships</h2>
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
        
        <div className="flex flex-wrap gap-3 mb-8">
          {categories.map((category) => (
            <button
              key={category.name}
              className={`${category.color} text-white px-6 py-3 rounded-full text-sm font-semibold hover:opacity-90 transition-all duration-200 transform hover:scale-105 shadow-lg`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div 
          ref={scrollRef}
          className="flex space-x-6 overflow-x-auto scrollbar-hide pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {internships.map((internship) => (
            <div key={internship.id} className="flex-shrink-0 w-80 bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 group">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-3">
                  <img src={internship.logo} alt={internship.company} className="w-12 h-12 rounded-lg object-cover" />
                  <div>
                    <h4 className="font-bold text-lg text-gray-900 group-hover:text-blue-600 transition-colors duration-200">{internship.title}</h4>
                    <p className="text-gray-600 font-medium">{internship.company}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  <span className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                    {internship.stipend}
                  </span>
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                    {internship.badge}
                  </span>
                </div>
              </div>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-gray-600">
                  <MapPin className="h-4 w-4 mr-2 text-blue-500" />
                  <span className="text-sm">{internship.location}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Calendar className="h-4 w-4 mr-2 text-green-500" />
                  <span className="text-sm">{internship.duration}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Clock className="h-4 w-4 mr-2 text-orange-500" />
                  <span className="text-sm">Apply by {internship.deadline}</span>
                </div>
              </div>
              
              <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InternshipsSection;