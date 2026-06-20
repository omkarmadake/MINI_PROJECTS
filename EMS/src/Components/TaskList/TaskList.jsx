import React from 'react';

const TaskList = () => {
  return (
    <div id="tasklist" className="h-[55vh] w-full overflow-x-auto mt-13 py-5 px-5">
      <div className="flex flex-nowrap gap-5 h-full">
        <div className="h-full w-[300px] bg-rose-400 rounded-xl flex-shrink-0"></div>
        <div className="h-full w-[300px] bg-rose-400 rounded-xl flex-shrink-0"></div>
        <div className="h-full w-[300px] bg-rose-400 rounded-xl flex-shrink-0"></div>
        <div className="h-full w-[300px] bg-rose-400 rounded-xl flex-shrink-0"></div>
        <div className="h-full w-[300px] bg-rose-400 rounded-xl flex-shrink-0"></div>
        <div className="h-full w-[300px] bg-rose-400 rounded-xl flex-shrink-0"></div>
        <div className="h-full w-[300px] bg-rose-400 rounded-xl flex-shrink-0"></div>
        <div className="h-full w-[300px] bg-rose-400 rounded-xl flex-shrink-0"></div>
      </div>
    </div>
  );
};

export default TaskList;
