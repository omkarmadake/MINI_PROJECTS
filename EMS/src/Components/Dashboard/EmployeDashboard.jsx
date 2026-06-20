import React from 'react'
import Header from '../other/Header'
import TaskListNumbers from '../other/TaskListNumber';
import TaskList from '../TaskList/TaskList';


const EmployeDashboard = () =>{
    return(
    <div>
        <Header />
        <TaskListNumbers />
        <TaskList />
    </div>
    )
} 

export default EmployeDashboard;