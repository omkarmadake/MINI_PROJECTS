import React from 'react';

const projects = [
  {
    title: "AI Chatbot Clone",
    img: "https://via.placeholder.com/300x180",
    description: "A chatbot built using OpenAI's GPT API with a React frontend.",
    tools: ["React", "OpenAI API", "Node.js"],
    github: "https://github.com/omkar/chatbot-clone"
  },
  {
    title: "Hand Gesture Detection",
    img: "https://via.placeholder.com/300x180",
    description: "Detect hand gestures using OpenCV and CNN models.",
    tools: ["Python", "OpenCV", "Keras"],
    github: "https://github.com/omkar/hand-gesture"
  },
  {
    title: "Email Verifier with PHP",
    img: "https://via.placeholder.com/300x180",
    description: "A web app to verify emails and fetch GitHub activity timeline.",
    tools: ["PHP", "CRON jobs", "HTML"],
    github: "https://github.com/omkar/email-verifier"
  }
];

const Projects = () => {
  return (
    <div id="projects" className="min-h-screen px-8 py-20 bg-white text-gray-900">
      <h2 className="text-4xl font-bold mb-10 text-center">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <div key={index} className="bg-gray-100 rounded-lg shadow p-4">
            <img src={project.img} alt={project.title} className="w-full h-40 object-cover rounded-md mb-4" />
            <h3 className="text-xl font-bold">{project.title}</h3>
            <p className="text-sm mt-2 mb-3">{project.description}</p>
            <p className="text-sm mb-2"><strong>Tools:</strong> {project.tools.join(', ')}</p>
            <a href={project.github} target="_blank" rel="noreferrer" className="text-blue-600 underline">
              View on GitHub
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
