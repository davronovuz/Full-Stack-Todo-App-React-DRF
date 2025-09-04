import { useEffect, useState } from 'react';
import './App.css';
import axios from 'axios';

function App() {
  const [text,setText]=useState("");
  const [todos,setTodos]=useState([]);

  //Api dan to dolarni olish axios
  useEffect(()=>{
    axios.get('http://127.0.0.1:8000/todos/')
    .then(
      response=>{
        setTodos(response.data)
      }
    )

    .catch(
      error=>{
        console.error("To do larni olishda xatolik",error);
      }
    ),
    []})

  // Yangi to do qo'shish funksiyasi
  const addTodo=()=>{
    const t=text.trim();
    if (!t) return;

    axios.post('http://127.0.0.1:8000/todos/',{title:t,completed:false})
    .then(response=>{
      setTodos([response.data,...todos]);
      setText("");
    })

    .catch(error=>{
      console.error("To do qo'shishda xatolik",error)
    }
    )
  }

  // to do ni o'chirish 
  const deleteTodo=(id)=>{
      axios.delete(`http://127.0.0.1:8000/todos/${id}/`)
      .then(()=>{
        setTodos(todos.filter(todo=>todo.id!==id))
      })
      .catch(error=>{
        console.error("To do ni o'chirishda xatoli",error)
      }

      )
  }

  // to do ni bajarilgan qilib belgilash 
  const checkedTodo = (id, completed) => {
    axios.patch(`http://127.0.0.1:8000/todos/${id}/`, { completed: !completed })
      .then(response => {
        setTodos(todos.map(todo =>
          todo.id === id ? { ...todo, completed: response.data.completed } : todo
        ));
      })
      .catch(error => {
        console.error("Todo yangilashda xatolik:", error);
      });
  };



  const onkeyDown=(e)=>{
    if (e.key==="Enter") addTodo();
  };

  return (
    <>
      <div className="todo">
        <div className="header">Todo App React Ui & Backend DRF </div>

        <div className="content">
          <input value={text} type="text"
          onChange={(e)=>setText(e.target.value)}
          onKeyDown={onkeyDown}
          placeholder="Enter todo" />
           

          <button onClick={addTodo} >
            <i className="fa-solid fa-circle-plus"></i>
          </button>
        </div>

        <div className="todolist-container">
          {todos.map(todo=>

            <div key={todo.id} className="todolist">
              <input type="checkbox" checked={todo.completed}
              onChange={() => checkedTodo(todo.id, todo.completed)}/>
              <span>{todo.title}</span>
              <i className="fa-solid fa-trash" onClick={()=>deleteTodo(todo.id)}></i>
            </div>
          )}


        </div>

      </div>
    </>
  );
}

export default App;
