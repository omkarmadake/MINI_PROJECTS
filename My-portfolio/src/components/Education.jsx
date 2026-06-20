import React from 'react';

const educationData = [
  {
    title: "Bachelor's in CSE (AI)",
    institution: "XYZ University",
    year: "2021 - 2025",
    description: "Specialization in Artificial Intelligence, covering ML, Deep Learning, and Data Science.",
  },
  {
    title: "HSC - Science Stream",
    institution: "ABC Junior College",
    year: "2019 - 2021",
    description: "Completed Higher Secondary Education with PCM and Computer Science.",
  },
  {
    title: "SSC - Secondary School",
    institution: "LMN High School",
    year: "2018 - 2019",
    description: "Completed 10th standard with distinction.",
  }
];

const Education = () => {
  return (
    <div id="education" className="min-h-screen px-8 py-20 bg-gray-100 text-gray-900">
      <h2 className="text-4xl font-bold mb-10 text-center">Education</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {educationData.map((edu, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-6 space-y-2">
            <h3 className="text-xl font-semibold">{edu.title}</h3>
            <p className="text-sm text-gray-600">{edu.institution}</p>
            <p className="text-sm text-gray-500">{edu.year}</p>
            <p className="text-sm">{edu.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Education;
