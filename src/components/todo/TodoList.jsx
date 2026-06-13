import React, { useState, useEffect } from 'react';
import { db } from '../../firebase';
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from 'firebase/firestore';

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');

  // Todo 읽기 (Read)
  const fetchTodos = async () => {
    // const querySnapshot = await getDocs(collection(db, "todos"));
    // setTodos(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // Todo 쓰기 (Create)
  const handleAddTodo = async (e) => {
    e.preventDefault();
    // await addDoc(collection(db, "todos"), { text: newTodo, completed: false });
    // setNewTodo('');
    // fetchTodos();
  };

  // Todo 수정 (Update)
  const handleToggleTodo = async (id, completed) => {
    // await updateDoc(doc(db, "todos", id), { completed: !completed });
    // fetchTodos();
  };

  // Todo 삭제 (Delete)
  const handleDeleteTodo = async (id) => {
    // await deleteDoc(doc(db, "todos", id));
    // fetchTodos();
  };

  return (
    <div className="todo-container">
      <h2>할 일 목록</h2>
      <form onSubmit={handleAddTodo}>
        <input 
          type="text" 
          value={newTodo} 
          onChange={(e) => setNewTodo(e.target.value)} 
          placeholder="새로운 할 일..." 
        />
        <button type="submit">추가</button>
      </form>
      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
              {todo.text}
            </span>
            <button onClick={() => handleToggleTodo(todo.id, todo.completed)}>완료/취소</button>
            <button onClick={() => handleDeleteTodo(todo.id)}>삭제</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
