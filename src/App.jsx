import { useState } from "react";
import TaskInput from "./TaskInput";
import TaskList from "./TaskList";

function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = (task) => {
    if (task.trim() === "") return;
    setTasks([...tasks, task]);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    // 1. min-h-screen: Makes the background fill the whole window height
    // 2. flex: Enables flexbox layout
    // 3. items-center: Centers the card vertically
    // 4. justify-center: Centers the card horizontally
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 to-indigo-600">
      
      {/* This is the white card containing the app */}
      <div className="bg-white w-full max-w-md p-6 rounded-2xl shadow-xl">
        
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-4">
          Task Master
        </h1>

        <TaskInput onAddTask={addTask} />

        <TaskList tasks={tasks} onDeleteTask={deleteTask} />

        <p className="text-center text-sm text-gray-500 mt-4">
          You have {tasks.length} pending task(s).
        </p>

      </div>
    </div>
  );
}

export default App;