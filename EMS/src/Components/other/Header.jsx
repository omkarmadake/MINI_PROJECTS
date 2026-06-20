import React from 'react';

const Header = () => {
  const handleLogout = () => {
    // Add logout functionality here
    console.log("Logged out");
  };

  return (
    <div className="sticky top-0 z-50 bg-bl flex justify-between items-center p-4  m-4 rounded-b-lg shadow-md">
      <div className='text-white'>
        <h1 className="text-lg font-medium">Hello </h1>
        <h2 className="text-2xl font-bold">Omkar <span>👋</span></h2>
      </div>
      <button 
        onClick={handleLogout}
        className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-md text-sm font-medium text-white"
      >
        Log Out
      </button>
    </div>
  );
};

export default Header;
