import React, { useState } from 'react';

function App() {
  const [input, setInput] = useState('');
  const [todos, setTodos] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === '') return;
    setTodos([...todos, input]);
    setInput('');
  };

  const handleDelete = (index) => {
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);
  };

  return (
    <div className="App min-h-screen bg-gray-100 p-4">
      
      <form
        onSubmit={handleSubmit}
        className="max-w-[700px] flex mx-auto my-20 gap-3"
      >
        <input
          type="text"
          placeholder="Enter your Todo"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          type="submit"
          className="basis-[30%] bg-[#1f1f84] text-white rounded hover:bg-[#151572] "
        >
          ADD ToDo
        </button>
      </form>

      
      <div className="max-w-[700px] mx-auto mt-4 space-y-3 ">
        {todos.map((todo, index) => (
          <div
            key={index}
            className="flex justify-between items-center bg-white p-3 rounded shadow"
          >
            <span>{todo}</span>
            <button
              onClick={() => handleDelete(index)}
              className="text-red-500 hover:text-red-700 font-bold text-lg"
            >
              ✕
            </button>
          </div>
        ))}
       
      </div>
    </div>
  );
}

export default App;

