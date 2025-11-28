function TodoList({ todos }) {
  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {todos.map((todo, index) => (
        <li key={index} style={{ 
          padding: '10px', 
          backgroundColor: '#495a6bff',
          margin: '5px 0',
          borderRadius: '5px'
        }}>
          {todo}
        </li>
      ))}
    </ul>
  );
}

export default TodoList;