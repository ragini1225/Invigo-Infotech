import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Clock, GraduationCap, DollarSign } from 'lucide-react';

const JobCategories = () => {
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
    { name: "Engineering", count: "12.5k", color: "bg-blue-500" },
    { name: "Non-Technical", count: "8.2k", color: "bg-green-500" },
    { name: "Part-Time", count: "5.8k", color: "bg-purple-500" },
    { name: "MBA", count: "3.2k", color: "bg-orange-500" },
    { name: "Sales", count: "1.8k", color: "bg-pink-500" },
    { name: "Design", count: "1.5k", color: "bg-indigo-500" },
    { name: "Data Science", count: "1.2k", color: "bg-red-500" },
    { name: "Marketing", count: "2.1k", color: "bg-yellow-500" }
  ];

  const jobs = [
    {
      id: 1,
      title: "Software Developer",
      company: "Tech Innovators",
      location: "Mumbai, Delhi, Bangalore",
      salary: "₹3-5 LPA",
      experience: "0-2 years",
      type: "Full-time",
      logo: "https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&fit=crop"
    },
    {
      id: 2,
      title: "Frontend Developer",
      company: "Digital Solutions",
      location: "Hyderabad, Pune",
      salary: "₹4-6 LPA",
      experience: "1-3 years",
      type: "Full-time",
      logo: "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&fit=crop"
    },
    {
      id: 3,
      title: "Data Analyst",
      company: "Analytics Pro",
      location: "Chennai, Kolkata",
      salary: "₹3.5-5.5 LPA",
      experience: "0-2 years",
      type: "Full-time",
      logo: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&fit=crop"
    },
    {
      id: 4,
      title: "UI/UX Designer",
      company: "Creative Studio",
      location: "Gurgaon, Noida",
      salary: "₹4-7 LPA",
      experience: "1-4 years",
      type: "Full-time",
      logo: "https://images.pexels.com/photos/1040881/pexels-photo-1040881.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&fit=crop"
    },
    {
      id: 5,
      title: "Marketing Executive",
      company: "Brand Masters",
      location: "Mumbai, Delhi",
      salary: "₹2.5-4 LPA",
      experience: "0-2 years",
      type: "Full-time",
      logo: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&fit=crop"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-bold text-gray-900">What are you looking for today?</h2>
        </div>
        
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-semibold text-gray-900">Fresher Jobs</h3>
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
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>

        {/* Job Listings */}
        <div 
          ref={scrollRef}
          className="flex space-x-6 overflow-x-auto scrollbar-hide pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {jobs.map((job) => (
            <div key={job.id} className="flex-shrink-0 w-80 bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 group">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-3">
                  <img src={job.logo} alt={job.company} className="w-12 h-12 rounded-lg object-cover" />
                  <div>
                    <h4 className="font-bold text-lg text-gray-900 group-hover:text-blue-600 transition-colors duration-200">{job.title}</h4>
                    <p className="text-gray-600 font-medium">{job.company}</p>
                  </div>
                </div>
                <span className="bg-gradient-to-r from-green-500 to-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                  {job.salary}
                </span>
              </div>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-gray-600">
                  <MapPin className="h-4 w-4 mr-2 text-blue-500" />
                  <span className="text-sm">{job.location}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <GraduationCap className="h-4 w-4 mr-2 text-green-500" />
                  <span className="text-sm">{job.experience}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Clock className="h-4 w-4 mr-2 text-orange-500" />
                  <span className="text-sm">{job.type}</span>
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

export default JobCategories;