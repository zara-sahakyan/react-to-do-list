/** @format */
import { useState } from "react";
import "./App.css";
import ToDoList from "./components/ToDoList/ToDoList";
import ToDoForm from "./components/ToDoForm/ToDoForm";
import ToDoFooter from "./components/ToDoFooter/ToDoFooter";

function App() {
	const [todo, setTodo] = useState([
		{
			id: Math.random(),
			text: "Learn JS",
			isCompleted: false,
		},
		{
			id: Math.random(),
			text: "Learn CSS",
			isCompleted: false,
		},
		{
			id: Math.random(),
			text: "Learn React",
			isCompleted: false,
		},
	]);
	return (
		<div className="App">
			<h2>Todo List</h2>
			<ToDoForm
				onAdd={(text) => {
					setTodo([
						...todo,
						{ id: Math.random(), text: text, isCompleted: false },
					]);
				}}
			/>
			<ToDoList
				todo={todo}
				onDelete={(todoToDelete) => {
					setTodo(
						todo.filter((t) => t.id !== todoToDelete.id) // ✅ now returns a filtered array
					);
				}}
				onChange={(newTodo) => {
					setTodo(
						todo.map((todo) => {
							if (todo.id == newTodo.id) {
								return newTodo;
							}
							return todo;
						})
					);
				}}
			/>
			<ToDoFooter
				todo={todo}
				clearCompleted={() => {
					setTodo(todo.filter((item) => !item.isCompleted));
				}}
			/>
		</div>
	);
}

export default App;
