/** @format */
import ToDoItem from '../ToDoItem/ToDoItem';
import './ToDoList.css';

function ToDoList({todo, onChange, onDelete}) {
  return (
    <ul className="todo-list">
      {todo.map (item => (
        <ToDoItem
          key={item.id}
          todo={item}
          onChange={onChange}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default ToDoList;
