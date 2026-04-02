import React, {useState} from 'react'

function ToDoList() 
{
    const [tasks, setTasks]  = useState([]);
    const [newTask, setNewTask] = useState("");
    function handleInputChange(event){
        setNewTask(event.target.value)

    }
    function addTask()
    {
        setTasks(t=>[...t, newTask]);
        setNewTask("");
        
    
    }
    function deleteTask(index)
    {
        const updatedTasks = tasks.filter((_, i)=> i!==index);
        setTasks(updatedTasks);

    }
   
    return(<div className="to-do-list">
        <h1> To-Do-List</h1>
        <div className="container">
            <input
            type="text"
            placeholder="Enter a Task..." 
            value={newTask}
            onChange={handleInputChange}
            />
            <button className="add_button"
            onClick={addTask}>
             Add</button>
             </div>
            <ul>
                 {tasks.map((task, index) =>
                 <li key={index}>
                    <span className="text"> {task} </span>
                    <button className="delete_button"
                     onClick={()=> deleteTask(index)}>
                   Delete</button>

                 </li>
                 )}
            </ul>

    </div>);

}
export default ToDoList