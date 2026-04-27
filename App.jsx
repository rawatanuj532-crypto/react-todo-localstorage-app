import { useState,useEffect } from 'react'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from "uuid";

function App() {

  const [Todo, setTodo] = useState("")
  const [Todos, setTodos] = useState([])
  const [showFinished, setshowFinished] = useState(true);
  

const toggleFinished=(e)=>{

  setshowFinished(!showFinished);

}

  const handleChange=(e)=>{
setTodo(e.target.value);

  }
  const handleAdd=()=>{
    setTodos([...Todos,{id:uuidv4(),text: Todo, isCompleted:false}])
    setTodo("")
    setLocalStorage();
  } 
  
  const handleEdit=(id)=>{
    let t = Todos.find(i => i.id === id);
    setTodo(t.text);

    const newTodos= Todos.filter((item)=>{

      return item.id !== id;
    });
    setTodos(newTodos);
    setLocalStorage();
  }

   

  const handleDelete = (id)=> {
    
    const newTodos= Todos.filter((item)=>{

      return item.id !== id;
    });
    setTodos(newTodos);
    setLocalStorage();
    
  };
  
  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = Todos.findIndex((item)=>{
      return item.id===id;
    })

    let newtodos = [...Todos];
    newtodos[index].isCompleted = !newtodos[index].isCompleted
    setTodos(newtodos);
    setLocalStorage();
  }
  
  useEffect(() => {

  let todoString= localStorage.getItem("todos");
     
  if(todoString){
    let todos = JSON.parse(localStorage.getItem("todos"));
    setTodos(todos);
    }

  }, [])
  
  
  const setLocalStorage = ()=>{
    localStorage.setItem("todos",JSON.stringify(Todos));
  }
  return (
    <>
 <Navbar/>
 <div className="container bg-blue-200 rounded-2xl min-h-[80vh] m-5 p-5 ">
 <div className="addtask">
<h3 className="heading font-bold">Add a Todo</h3>
<input onChange={handleChange} value={Todo} type="text" className="border p-1 mr-1 min-w-[60vw] bg-amber-50 rounded-md mt-2" placeholder='enter todo..' />
<button  onClick={handleAdd} disabled={Todo.length<2} className='bg-blue-600 p-2 py-1 hover:bg-blue-800 rounded-xl'>Add</button>
  </div>
  <input onChange={toggleFinished} type="checkbox" className='my-3' checked={showFinished} /> Show Finished Task
  <div className='yourtodos my-5'>
    <h2 className='font-bold'>Your Todos</h2>

    {Todos.map(item=>{
    return (showFinished || !item.isCompleted) && <div key={item.id} className="tasks flex gap-1 w-1/4 my-3">
      <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} id="" />
    <h3 className={item.isCompleted? "line-through" :""} >{item.text}</h3>
    <button onClick={()=>handleEdit(item.id)} className='bg-blue-500 p-2 py-1 rounded-xl'>Edit</button>
    <button onClick={() => handleDelete(item.id)} className='bg-red-500 p-2 py-1 rounded-xl'>Delete</button>
    </div>
    })}
  </div>
 </div>
    </>
  )
}

export default App
