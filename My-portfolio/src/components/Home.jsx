import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import profileImg from '../assets/your-photo.jpg'; // replace with your actual image

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-center px-10 pt-28 bg-gray-100" id="home">
      <div className="w-full md:w-1/2 space-y-4 text-center md:text-left">
        <h1 className="text-4xl font-bold">Hi, I'm Omkar Madake</h1>
        <p className="text-lg">CSE Student | AI/ML Enthusiast | Full Stack Developer</p>
        <div className="flex justify-center md:justify-start gap-4 mt-4">
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            <FaGithub size={30} />
          </a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
            <FaLinkedin size={30} />
          </a>
        </div>
      </div>
      <div className="w-full md:w-1/2 flex justify-center mt-6 md:mt-0">
        <img
          src={profileImg}
          alt="Omkar"
          className="w-64 h-64 rounded-full border-4 border-gray-700 object-cover"
        />
      </div>
    </div>
  );
};

export default Home;
