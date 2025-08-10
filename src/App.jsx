
import Navbar from './components/Navbar'
import TodoItem from './components/TodoItem'
import Todos from './components/Todos'


function App () {

const onDelete = () => {
  console.log("i am onDelete of todo,todo");
}

  let todos = [
    {
      Sno:1,
      title:"Go to market1",
      desc:"you need to done this work1",
    },
    {
      Sno:2,
      title:"Go to market2",
      desc:"you need to done this work2",
    },
    {
      Sno:3,
      title:"Go to market3",
      desc:"you need to done this work3 6",
    },
  ]
  
  return (
    <div> 
      <Navbar Title ="My Todo List"/>
      <Todos todos ={todos} onDelete={onDelete}/>
      <TodoItem /> 
    </div>
  ) 
}

export default App
