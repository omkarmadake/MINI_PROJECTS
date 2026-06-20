import React from 'react';
import html from '../assets/html.png';
import css from '../assets/css.png';
import js from '../assets/js.png';
import react from '../assets/react.png';
import python from '../assets/python.png';
import cpp from '../assets/cpp.png';

const skills = [
  { name: 'HTML', img: html },
  { name: 'CSS', img: css },
  { name: 'JavaScript', img: js },
  { name: 'React.js', img: react },
  { name: 'Python', img: python },
  { name: 'C++', img: cpp },
];

const Skills = () => {
  return (
    <div id="skills" className="min-h-screen px-8 py-20 bg-gray-100 text-gray-900">
      <h2 className="text-4xl font-bold mb-10 text-center">Skills & Abilities</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10 max-w-4xl mx-auto">
        {skills.map((skill, index) => (
          <div key={index} className="flex flex-col items-center space-y-2">
            <img src={skill.img} alt={skill.name} className="w-20 h-20" />
            <p className="font-medium">{skill.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
