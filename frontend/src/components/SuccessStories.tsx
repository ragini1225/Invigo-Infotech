import React from 'react';

const SuccessStories = () => {
  const stories = [
    {
      id: 1,
      name: "Adithya Singh",
      role: "Student at IIT Delhi",
      story: "Got 38 positions for students and working professionals have found opportunities with us.",
      avatar: "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&fit=crop"
    },
    {
      id: 2,
      name: "Prashant Gangaraju",
      role: "Computer Science Student",
      story: "Got my dream job at Amazon! Internshala helped me find the perfect opportunity to start my career.",
      avatar: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&fit=crop"
    },
    {
      id: 3,
      name: "Anuj Jain",
      role: "Engineering Graduate",
      story: "Training courses and internships available here are of the best quality. Highly recommended platform.",
      avatar: "https://images.pexels.com/photos/1040881/pexels-photo-1040881.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&fit=crop"
    }
  ];

  return (
    <section className="py-16 bg-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">28,48,723 + placements - read their stories</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stories.map((story) => (
            <div key={story.id} className="bg-white rounded-lg p-6 shadow-md">
              <p className="text-gray-700 mb-6 italic">"{story.story}"</p>
              <div className="flex items-center">
                <img src={story.avatar} alt={story.name} className="w-12 h-12 rounded-full mr-4" />
                <div>
                  <h4 className="font-semibold text-gray-900">{story.name}</h4>
                  <p className="text-gray-600 text-sm">{story.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;