
import '../css/todo.css';
import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api/todos/';

const Todo = () => {

    const [tasks, setTasks] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [description, setDescription] = useState('');
    const [editId, setEditId] = useState(null);

    // GET ALL TASKS
    const fetchTasks = async () => {
        try {
            const response = await axios.get(
                'http://127.0.0.1:8000/api/todos/'
            );

            console.log("Fetched Tasks:", response.data);

            setTasks(response.data);

        } catch (error) {
            console.error("Fetch Error:", error);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // ADD AND UPDATE TASK
    const addTask = async () => {
        try {
            if (!inputValue.trim() || !description.trim()) {
                alert('Please enter title and description');
                return;
            }

            const taskData = {
                title: inputValue,
                description: description,
                completed: false
            };

            if (editId !== null) {

                // UPDATE TASK
                const response = await axios.put(
                    `${API_URL}update/${editId}/`,
                    taskData
                );

                setTasks(tasks.map(task =>
                    task.id === editId ? response.data : task
                ));

                setEditId(null);

            } else {

                // ADD TASK
                const response = await axios.post(
                    `${API_URL}post/`,
                    taskData
                );

                setTasks([...tasks, response.data]);
            }

            setInputValue('');
            setDescription('');

        } catch (error) {
            console.error('Error saving task:', error.response?.data || error.message);
        }
    };

    // EDIT TASK
    const editTask = (task) => {
        setInputValue(task.title);
        setDescription(task.description);
        setEditId(task.id);
    };

    // DELETE TASK
    const deleteTask = async (id) => {
        try {
            await axios.delete(`${API_URL}delete/${id}/`);

            setTasks(tasks.filter(task => task.id !== id));

            if (editId === id) {
                setEditId(null);
                setInputValue('');
                setDescription('');
            }

        } catch (error) {
            console.error('Error deleting task:', error.response?.data || error.message);
        }
    };

    // MARK TASK COMPLETED / UNCOMPLETED
    const toggleCompleted = async (task) => {
        try {
            const response = await axios.patch(
                `${API_URL}update/${task.id}/`,
                {
                    completed: !task.completed
                }
            );

            setTasks(tasks.map(item =>
                item.id === task.id ? response.data : item
            ));

        } catch (error) {
            console.error('Error updating status:', error.response?.data || error.message);
        }
    };

    // CANCEL EDIT
    const cancelEdit = () => {
        setEditId(null);
        setInputValue('');
        setDescription('');
    };

    return (
        <div className="container">
            <div className="todo-app">

                <div className="app-title">
                    <h2>To-do app</h2>
                    <i className="fa-solid fa-book-bookmark"></i>
                </div>

                <div className="row">

                    <input
                        type="text"
                        placeholder="Add Title"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                    />

                    <input
                        type="text"
                        placeholder="Add Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />

                    <button onClick={addTask}>
                        {editId !== null ? 'Update' : 'Add'}
                    </button>

                    {editId !== null && (
                        <button className="cancel-btn" onClick={cancelEdit}>
                            Cancel
                        </button>
                    )}

                </div>

                <ul id="list-container">

                    {tasks.map((task) => (

                        <li
                            key={task.id}
                            className={task.completed ? 'checked' : ''}
                        >

                            <div
                                className="task-content"
                                onClick={() => toggleCompleted(task)}
                            >
                                <h3>{task.title}</h3>
                                <p>{task.description}</p>
                            </div>



                            <div className="task-actions">

                                <button
                                    type="button"
                                    className="edit-btn"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        editTask(task);
                                    }}
                                >
                                    Edit
                                </button>

                                <button
                                    type="button"
                                    className="delete-btn"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        deleteTask(task.id);
                                    }}
                                >
                                    Delete
                                </button>

                            </div>



                        </li>

                    ))}

                </ul>

            </div>
        </div>
    );
};

export default Todo;
