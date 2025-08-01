import React, { useState } from 'react'
import {BiEdit, BiCheckDouble, BiTrash, BiReset,BiRefresh, BiCheckCircle } from 'react-icons/bi'
import './Todolist.css';


function Home() {
    const [todos, setTodos]= useState([])
    const [inputvalue, setInputValue]= useState('')
    const [editIndex, setEditIndex]= useState(-1)
    
    const addTodo= ()=>{
        if(inputvalue.trim()!== ''){
         if(editIndex!== -1){
          const updateTodos=[...todos]
          updateTodos[editIndex]= {task: inputvalue,completed: updateTodos[editIndex].completed}
         setTodos(updateTodos)
         setInputValue('')
         setEditIndex(-1)
         }
         else{
            setTodos([...todos, {task: inputvalue, completed: false}])
            setInputValue('')
         }

        }
    }
    const startEdit =(index)=>{
     setInputValue(todos[index].task)
     setEditIndex(index)

    }
    const cancelEdit= ()=>{
        setInputValue('')
        setEditIndex(-1)

    }
    const removeTodo= (index)=>{
        const updateTodos= todos.filter((_, i)=> i !== index)
        setTodos(updateTodos)
    }
const togglecompleted =(index)=>{
    const updateTodos= [...todos]
    updateTodos[index].completed= !updateTodos[index].completed
}


  return (

<div className="todo-continer">
    <h1>To do List</h1>
    <div className="input-section">
        <input type="text" value={inputvalue} onChange={(e)=> setInputValue(e.target.value)} 
         placeholder='Enter new Task' 
         className="input-field" />
         {editIndex!== -1 ? (
        <>
        <button onClick={addTodo}   className="update-btn"><BiCheckDouble /> </button>
        <button onClick={cancelEdit} className="cancle-btn"><BiRefresh /> </button>
        
        </>
         ):(
             <button onClick={addTodo} className="add-btn">Add </button>

         )}
    </div>
    <ul className="todo-list">
        {
          todos.map((todo, index)=>(
            <li key={index} className={todo.completed ? 'completed': ''}>
                {todo.task}
                <div className="btn-group">
                    <button onClick={startEdit} className="btn-edit"><BiEdit /></button>
                    <button onClick={removeTodo}  className="btn-remove"><BiTrash /></button>
                    <button className="btn-done" onClick={()=> togglecompleted(index)}> 
                        {
                            todo.completed? <BiReset />: <BiCheckCircle />
                        }
                    </button>

                </div>

            </li>
          )
        )  
        }
    </ul>
</div>

   
  )
}

export default Home
