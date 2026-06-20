import React from "react";
import Header from "../other/Header";
import CreateTask from "../other/CreateTask";
import AllTask from "../other/AllTask";

const AdminDashboard = () => {
  return (
    <div className="p-6  min-h-screen">
      <Header />
      <CreateTask />
      <AllTask />
    </div>
      
  );
};

export default AdminDashboard;
