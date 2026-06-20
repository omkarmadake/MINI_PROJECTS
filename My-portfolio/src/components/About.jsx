import React from 'react';

const About = () => {
  return (
    <div id="about" className="min-h-screen px-8 py-20 bg-white text-gray-800">
      <h2 className="text-4xl font-bold mb-6 text-center">About Me</h2>
      <div className="max-w-4xl mx-auto text-lg space-y-4">
        <p>
          I’m Omkar Madake, a Computer Science (AI) student passionate about building smart and scalable web applications. 
          I enjoy working on both frontend and backend technologies, as well as learning new concepts in Machine Learning and AI.
        </p>
        <p>
          My strengths lie in Full Stack Development, React.js, Python, C++, and Data Structures & Algorithms.
        </p>
        <p><strong>Email:</strong> omkar@example.com</p>
        <p><strong>Phone:</strong> +91-9876543210</p>
      </div>
    </div>
  );
};

export default About;
