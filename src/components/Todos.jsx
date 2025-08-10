import React from 'react'
import TodoItem from './TodoItem'

const Todos = (props) => {
  return (  
    <div className='conatiner'>
      <h3 className="text-center my-3">Todos List</h3>
      {
      props.todos.map((todo)=>{
        return <TodoItem todo={todo} key={todo.Sno} onDelete={props.onDelete}/>
      })}
      
    </div> 
  )
}

export default Todos
