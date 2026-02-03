function TaskList({ tasks, onDeleteTask }) {
  return (
    <ul className="space-y-2">
      {tasks.map((task, index) => (
        <li
          key={index}
          className="flex justify-between items-center bg-gray-100 px-3 py-2 rounded-lg"
        >
          <span className="text-gray-700">{task}</span>
          <button
            onClick={() => onDeleteTask(index)}
            className="text-red-500 hover:text-red-700"
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;