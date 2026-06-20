import React from 'react';

const CreateTask = () => {
  return (
    <div className="p-8 bg-[#1c1c1c] mt-8 rounded-xl">
      <form className="flex flex-wrap w-full items-start justify-between gap-6">
        {/* Left Column */}
        <div className="w-full md:w-1/2">
          <div className="mb-5">
            <h3 className="text-base text-gray-300 mb-1">Task Title</h3>
            <input
              type="text"
              placeholder="Make a UI design"
              className="text-base py-2 px-3 w-full rounded-lg outline-none bg-transparent border border-gray-400 text-white placeholder-gray-500"
            />
          </div>
          <div className="mb-5">
            <h3 className="text-base text-gray-300 mb-1">Date</h3>
            <input
              type="date"
              className="text-base py-2 px-3 w-full rounded-lg outline-none bg-transparent border border-gray-400 text-white"
            />
          </div>
          <div className="mb-5">
            <h3 className="text-base text-gray-300 mb-1">Assign to</h3>
            <input
              type="text"
              placeholder="Employee name"
              className="text-base py-2 px-3 w-full rounded-lg outline-none bg-transparent border border-gray-400 text-white placeholder-gray-500"
            />
          </div>
          <div className="mb-5">
            <h3 className="text-base text-gray-300 mb-1">Category</h3>
            <input
              type="text"
              placeholder="design, dev, etc"
              className="text-base py-2 px-3 w-full rounded-lg outline-none bg-transparent border border-gray-400 text-white placeholder-gray-500"
            />
          </div>
        </div>

        {/* Right Column */}
        <div className="w-full md:w-2/5 flex flex-col items-start">
          <h3 className="text-base text-gray-300 mb-1">Description</h3>
          <textarea
            placeholder="Describe the task..."
            className="w-full h-52 text-base py-3 px-4 rounded-lg outline-none bg-transparent border border-gray-400 text-white placeholder-gray-500"
          ></textarea>
          <button
            type="submit"
            className="bg-emerald-500 py-3.5 hover:bg-emerald-600 px-6 rounded-lg text-base mt-6 w-full"
          >
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
