import { useState } from "react";

function App(){
const [tasks,setTask]=useState([])
const [text,setText]=useState("")

const addTask=()=>{
setTask([...tasks,{name:text,completed:false}])
setText("")
}
const deleteTask=(index)=>{
setTask(tasks.filter((_,i)=>i !== index))
}
  return(
    <>
    <h1>To-Do List</h1>
    <input
    value={text}
    onChange={(e)=>setText(e.target.value)}
    placeholder="Enter task"
    />
    <button onClick={addTask}>Add</button>
    <ul>
      {tasks.map((task,index)=>(
        <li key={index}>
        <input type="checkbox"
        checked={tasks.cpmpleted}
        />
          <span>{task.name}</span>
          <button onClick={()=>deleteTask(index)}>delete</button>
        </li>
      ))}
      
    </ul>
    </>

  )
}
export default App;