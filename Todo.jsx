import React, { useState } from 'react';
import './Todo.css';
function ToDo() {
    const [tasks, setTasks] = useState(["Buy groceries", "Walk the dog", "Read a book"]);
    const [newTask, setNewTask] = useState("");
    function handleInputChange(e) {
        setNewTask(e.target.value);
    }
    function addTask() {
        if(newTask.trim() !== ""){
            setTasks(t=>[...tasks, newTask]);
            setNewTask("");
        }
    }
    function removeTask(index) {
        const updatetasks=tasks.filter((_,i)=>i!==index);
        setTasks(updatetasks);
    }
    function moveTaskUp(index) {
        if(index>0){
            const updatedTasks=[...tasks];
            [updatedTasks[index],updatedTasks[index-1]]=[updatedTasks[index-1],updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }
    function moveTaskDown(index) {
        const updatedTasks=[...tasks];
        if(index<tasks.length-1){
            [updatedTasks[index],updatedTasks[index+1]]=[updatedTasks[index+1],updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }
    return (
        <div className="todo">
            <h1>To-Do List:</h1>
            <input type="text" 
            value={newTask}
            placeholder="Enter a new task"
            onChange={handleInputChange}></input>
            <button className="add-task" onClick={addTask}>Add Task</button>
            <ul className="container">{tasks.map((task,index)=><li key={index}><span className="task">{task}</span><br></br>
            <button  className="remove-task"onClick={() => removeTask(index)}>Remove</button>
            <button className="move-task" onClick={() => moveTaskUp(index)}>Move Up</button>
            <button className="move-task" onClick={() => moveTaskDown(index)}>Move Down</button>
            </li>)}</ul>
        </div>);
}
export default ToDo;