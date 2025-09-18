import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import ToDoForm from './pages/ToDoForm.jsx';
import ToDoList from './pages/ToDoList';


function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <header className="max-w-3xl mx-auto mb-6">
        <nav className="flex items-center justify-start">
          <h1 className="text-3xl font-semibold">ToDo</h1>
      </nav>
    </header>
    <main className="w-full h-full bg-white rounded-none shadow-none p-6">
      <Routes>
        <Route path="/" element={<ToDoList/>}/>
        <Route path="/new" element={<ToDoForm/>}/>
      </Routes>
    </main>
    </div >
  );
}

export default App;
