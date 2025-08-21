import React from "react"
import { useState } from "react";
function Todo(){
const[task, setTask] = useState("")
const[todos, setTodos] = useState([]);

const handleadd = () =>{
if(task.trim() !== "")
{
    setTodos([...todos,task]);
    setTask("")
}
}
const handleDelete =(index) =>{
    const newTodos = todos.filter((_,i) => i !== index)
    setTodos(newTodos)
}

return(
  <div>
    <h1>My To-Do List</h1>
<input type="text" placeholder="Type the task" value={task} onChange={(e)=>setTask(e.target.value)}>

</input>
<button onClick={handleadd}>Add</button>

<ul>
    
        {todos.map((t,index) => (

        <li key={index}>{t}<button onClick={() => handleDelete(index)}>Delete</button></li>
        
        ))
}
    
</ul>
  </div>
)
}

export default Todo;