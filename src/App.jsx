import React, { useState } from 'react';
import AddTask from './components/AddTask';
import TaskList from './components/TaskList';
import ClassTimer from './components/ClassTimer';
export default function App() {
  
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Learn JSX', done: false },
    { id: 2, text: 'Practice props & state', done: false }
  ]);

  function addTask(text) {
    const newTask = { id: Date.now(), text, done: false };
    setTasks(prev => [newTask, ...prev]);
  }

  function toggleTask(id) {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  }

  function removeTask(id) {
    setTasks(prev => prev.filter(t => t.id !== id));
  }

   return (
  
    <>
      <header className="app-header">
        <h1>Basic React Curriculum — Task Manager</h1>
        <p className="subtitle">A small app to demonstrate core React concepts</p>
      </header>

      <main className="container">
        <section className="left">
          <AddTask onAdd={addTask} />
          <TaskList tasks={tasks} onToggle={toggleTask} onRemove={removeTask} />
        </section>

        <aside className="right">
          <ClassTimer startSeconds={10} />
          <div className="notes">
            <h3>What this demonstrates</h3>
            <ul>
              <li>Virtual DOM & JSX </li>
              <li>useState for local component state</li>
              <li>Props: passing data and callbacks</li>
              <li>Functional components (most files) & Class component (timer)</li>
              <li>Lifecycle methods in class component</li>
              <li>Fragments to avoid extra wrappers</li>
              <li>Event handlers for forms and buttons</li>
            </ul>
          </div>
        </aside>
      </main>

      <footer className="footer"> <a target='blank' href="https://github.com/fay-ehi/Task-3" /> </footer>
    </>
  );
}