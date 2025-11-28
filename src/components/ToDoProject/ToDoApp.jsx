import { useState } from 'react'

import TodoInput from './ToDoInput'
import TodoList from './ToDoList'

function TodoApp() {
  const [todos, setTodos] = useState([]);

  const addTodo = (todo) => {
    setTodos([...todos, todo]);
  };

  const clearAll = () => {
    setTodos([]);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '500px' }}>
      <h2>My Todo List</h2>
      <TodoInput onAdd={addTodo} />
      <TodoList todos={todos} />
      {todos.length > 0 && (
        <button onClick={clearAll} style={{ marginTop: '10px', padding: '10px' }}>
          Clear All
        </button>
      )}
    </div>
  );
}

export default TodoApp;