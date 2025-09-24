/** @format */
import './ToDoItem.css';

function ToDoItem({todo, onChange, onDelete}) {
  return (
    <li>
      <input
        type="checkbox"
        checked={todo.isCompleted}
        onChange={e =>
          onChange ({
            ...todo,
            isCompleted: e.target.checked,
          })}
      />
      <span>{todo.text}</span>
      <button
        onClick={() => {
          onDelete (todo);
        }}
      >
        x
      </button>
    </li>
  );
}

export default ToDoItem;
