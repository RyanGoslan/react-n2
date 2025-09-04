import React, { useState } from 'react';

const TodoList = ({ initialTasks = [], color = "black" }) => {
  const [tasks, setTasks] = useState(initialTasks);
  const [inputValue, setInputValue] = useState('');

  const addTask = () => {
    if (inputValue.trim()) {
      setTasks([...tasks, inputValue.trim()]);
      setInputValue('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  return (
    <>
      <style>{`
        .todo-container {
          padding: 24px;
          max-width: 400px;
          margin: 0 auto;
          background: white;
          border-radius: 8px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          font-family: Arial, sans-serif;
        }
        
        .todo-title {
          font-size: 24px;
          font-weight: bold;
          margin-bottom: 16px;
          color: #374151;
        }
        
        .input-container {
          display: flex;
          gap: 8px;
          margin-bottom: 16px;
        }
        
        .todo-input {
          flex: 1;
          padding: 8px 12px;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          font-size: 14px;
          outline: none;
        }
        
        .todo-input:focus {
          border-color: #3b82f6;
          box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2);
        }
        
        .add-button {
          padding: 8px 16px;
          background: #3b82f6;
          color: white;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-size: 14px;
        }
        
        .add-button:hover {
          background: #2563eb;
        }
        
        .add-button:focus {
          outline: none;
          box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2);
        }
        
        .task-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        
        .task-item {
          padding: 8px;
          background: #f9fafb;
          border-radius: 6px;
          margin-bottom: 8px;
        }
      `}</style>
      
      <div className="todo-container">
        <h1 className="todo-title">Todo List</h1>
        
        <div className="input-container">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Введіть завдання..."
            className="todo-input"
          />
          <button
            onClick={addTask}
            className="add-button"
          >
            Додати
          </button>
        </div>

        <ul className="task-list">
          {tasks.map((task, index) => (
            <li
              key={index}
              style={{ color }}
              className="task-item"
            >
              {task}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default function App() {
  return (
    <TodoList 
      initialTasks={["Купити молоко", "Прочитати книгу"]} 
      color="blue" 
    />
  );
}