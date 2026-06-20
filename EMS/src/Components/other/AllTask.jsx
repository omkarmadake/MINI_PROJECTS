import React from 'react';

const AllTask = () => {
  // Placeholder data for UI demonstration
  const dummyData = [
    {
      name: 'John Doe',
      new: 3,
      active: 2,
      completed: 5,
      failed: 1,
    },
    {
      name: 'Jane Smith',
      new: 2,
      active: 4,
      completed: 6,
      failed: 0,
    },
  ];

  return (
    <div className="bg-[#1c1c1c] p-6 rounded-lg mt-6 text-white">
      {/* Header Row */}
      <div className="bg-gray-700 mb-4 py-3 px-4 flex justify-between items-center rounded-lg text-white font-semibold text-base">
        <h2 className="w-1/5 text-left">Employee Name</h2>
        <h3 className="w-1/5 text-center">New Task</h3>
        <h3 className="w-1/5 text-center">Active Task</h3>
        <h3 className="w-1/5 text-center">Completed</h3>
        <h3 className="w-1/5 text-center">Failed</h3>
      </div>

      {/* Task Rows */}
      {dummyData.map((user, idx) => (
        <div
          key={idx}
          className="border border-emerald-500 py-3 px-4 mb-3 flex justify-between items-center rounded-lg text-sm bg-[#2b2b2b]"
        >
          <p className="w-1/5 text-left">{user.name}</p>
          <p className="w-1/5 text-center text-blue-400">{user.new}</p>
          <p className="w-1/5 text-center text-yellow-400">{user.active}</p>
          <p className="w-1/5 text-center text-green-400">{user.completed}</p>
          <p className="w-1/5 text-center text-red-500">{user.failed}</p>
        </div>
      ))}
    </div>
  );
};

export default AllTask;
