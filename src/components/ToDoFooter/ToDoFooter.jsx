import './ToDoFooter.css';

function ToDoFooter({todo, clearCompleted}) {
  const completedSize = todo.filter (item => item.isCompleted).length;
  return (
    <div className="footer">
      <p>{completedSize}/{todo.length} Completed</p>
      <button onClick={clearCompleted}>Clear All Completed</button>
    </div>
  );
}
export default ToDoFooter;
