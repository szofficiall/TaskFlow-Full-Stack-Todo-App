
import '../css/todo.css';
import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api/todos/';

const Todo = () => {
    const [tasks, setTasks] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [description, setDescription] = useState('');
    const [editId, setEditId] = useState(null);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    // FETCH TASKS
    const fetchTasks = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`${API_URL}list/`);
            setTasks(response.data);
            setError('');
        } catch (err) {
            setError('Unable to load tasks. Please check your server.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // ADD / UPDATE TASK
    const addTask = async (e) => {
        e.preventDefault();

        if (!inputValue.trim() || !description.trim()) {
            setError('Please enter both title and description.');
            return;
        }

        try {
            setSaving(true);
            setError('');

            const taskData = {
                title: inputValue.trim(),
                description: description.trim(),
                completed: false
            };

            if (editId !== null) {
                const response = await axios.put(
                    `${API_URL}update/${editId}/`,
                    taskData
                );

                setTasks(prev =>
                    prev.map(task =>
                        task.id === editId ? response.data : task
                    )
                );
            } else {
                const response = await axios.post(
                    `${API_URL}post/`,
                    taskData
                );

                setTasks(prev => [...prev, response.data]);
            }

            cancelEdit();

        } catch (err) {
            setError('Unable to save task. Please try again.');
            console.error(err.response?.data || err);
        } finally {
            setSaving(false);
        }
    };

    // EDIT TASK
    const editTask = (task) => {
        setInputValue(task.title);
        setDescription(task.description);
        setEditId(task.id);
        setError('');

        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // DELETE TASK
    const deleteTask = async (id) => {
        if (!window.confirm('Are you sure you want to delete this task?')) {
            return;
        }

        try {
            await axios.delete(`${API_URL}delete/${id}/`);

            setTasks(prev => prev.filter(task => task.id !== id));

            if (editId === id) {
                cancelEdit();
            }
        } catch (err) {
            setError('Unable to delete task.');
            console.error(err);
        }
    };

    // COMPLETE / UNCOMPLETE
    const toggleCompleted = async (task) => {
        try {
            const response = await axios.patch(
                `${API_URL}update/${task.id}/`,
                { completed: !task.completed }
            );

            setTasks(prev =>
                prev.map(item =>
                    item.id === task.id ? response.data : item
                )
            );
        } catch (err) {
            setError('Unable to update task status.');
            console.error(err);
        }
    };

    // CANCEL EDIT
    const cancelEdit = () => {
        setEditId(null);
        setInputValue('');
        setDescription('');
    };

    // FILTER TASKS
    const filteredTasks = tasks.filter(task =>
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description.toLowerCase().includes(search.toLowerCase())
    );

    const completedCount = tasks.filter(task => task.completed).length;
    const pendingCount = tasks.length - completedCount;

    return (
        <div className="taskflow">

            {/* NAVBAR */}
            <nav className="navbar">
                <a href="/" className="brand">
                    <span className="brand-icon">T</span>
                    TaskFlow<span className="brand-dot">.</span>
                </a>

                <div className="nav-label">
                    TASK MANAGEMENT
                </div>

                <div className="nav-status">
                    <span className="status-dot"></span>
                    Workspace Active
                </div>
            </nav>

            <main className="main-content">

                {/* HERO */}
                <section className="hero">
                    <div className="hero-text">
                        <span className="eyebrow">
                            YOUR PRODUCTIVITY SPACE
                        </span>

                        <h1>
                            Make every day
                            <span> productive.</span>
                        </h1>

                        <p>
                            Organize your work, manage your priorities
                            and accomplish more with TaskFlow.
                        </p>
                    </div>

                    <div className="hero-decoration">
                        <div className="hero-circle">
                            <span>✓</span>
                        </div>
                    </div>
                </section>

                {/* STATS */}
                <section className="stats-grid">

                    <div className="stat-card total-stat">
                        <div className="stat-icon">▤</div>
                        <div>
                            <span>Total Tasks</span>
                            <h2>{tasks.length}</h2>
                        </div>
                    </div>

                    <div className="stat-card pending-stat">
                        <div className="stat-icon">◷</div>
                        <div>
                            <span>Pending Tasks</span>
                            <h2>{pendingCount}</h2>
                        </div>
                    </div>

                    <div className="stat-card completed-stat">
                        <div className="stat-icon">✓</div>
                        <div>
                            <span>Completed</span>
                            <h2>{completedCount}</h2>
                        </div>
                    </div>

                </section>

                {/* TASK SECTION */}
                <section className="workspace">

                    {/* FORM */}
                    <div className="form-panel">

                        <div className="section-heading">
                            <div>
                                <span className="eyebrow">
                                    TASK EDITOR
                                </span>

                                <h2>
                                    {editId !== null
                                        ? 'Update your task'
                                        : 'Create a new task'}
                                </h2>
                            </div>

                            <span className="heading-icon">✎</span>
                        </div>

                        <form onSubmit={addTask}>

                            <label>Task Title</label>

                            <input
                                type="text"
                                placeholder="What needs to be done?"
                                value={inputValue}
                                onChange={e => setInputValue(e.target.value)}
                            />

                            <label>Description</label>

                            <textarea
                                placeholder="Add some details about your task..."
                                value={description}
                                onChange={e => setDescription(e.target.value)}
                                rows="4"
                            />

                            {error && (
                                <div className="error-message">
                                    {error}
                                </div>
                            )}

                            <button
                                type="submit"
                                className="submit-btn"
                                disabled={saving}
                            >
                                {saving
                                    ? 'Please wait...'
                                    : editId !== null
                                        ? '✓ Update Task'
                                        : '+ Add New Task'}
                            </button>

                            {editId !== null && (
                                <button
                                    type="button"
                                    className="cancel-btn"
                                    onClick={cancelEdit}
                                >
                                    Cancel Editing
                                </button>
                            )}

                        </form>

                    </div>

                    {/* TASK LIST */}
                    <div className="tasks-panel">

                        <div className="tasks-header">
                            <div>
                                <span className="eyebrow">
                                    YOUR WORKSPACE
                                </span>
                                <h2>My Tasks</h2>
                            </div>

                            <span className="task-count">
                                {tasks.length} Tasks
                            </span>
                        </div>

                        {/* SEARCH */}
                        <div className="search-box">
                            <span>⌕</span>

                            <input
                                type="text"
                                placeholder="Search your tasks..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                            />
                        </div>

                        {/* TASK LIST */}
                        <div className="task-list">

                            {loading ? (
                                <div className="empty-state">
                                    <div className="loader"></div>
                                    <p>Loading your tasks...</p>
                                </div>
                            ) : filteredTasks.length === 0 ? (
                                <div className="empty-state">
                                    <div className="empty-icon">✦</div>
                                    <h3>
                                        {search
                                            ? 'No matching tasks'
                                            : 'No tasks yet'}
                                    </h3>
                                    <p>
                                        {search
                                            ? 'Try searching with another keyword.'
                                            : 'Create your first task and get started!'}
                                    </p>
                                </div>
                            ) : (
                                filteredTasks.map((task, index) => (

                                    <article
                                        className={`task-card ${
                                            task.completed ? 'completed' : ''
                                        }`}
                                        key={task.id}
                                        style={{
                                            animationDelay: `${index * 0.07}s`
                                        }}
                                    >

                                        <button
                                            type="button"
                                            className="check-btn"
                                            onClick={() => toggleCompleted(task)}
                                            title="Toggle completion"
                                        >
                                            {task.completed ? '✓' : ''}
                                        </button>

                                        <div className="task-details">
                                            <h3>{task.title}</h3>
                                            <p>{task.description}</p>

                                            <span className={`task-status ${
                                                task.completed
                                                    ? 'done'
                                                    : 'pending'
                                            }`}>
                                                {task.completed
                                                    ? 'Completed'
                                                    : 'In Progress'}
                                            </span>
                                        </div>

                                        <div className="task-actions">

                                            <button
                                                type="button"
                                                className="action-edit"
                                                onClick={() => editTask(task)}
                                                title="Edit Task"
                                            >
                                                ✎
                                            </button>

                                            <button
                                                type="button"
                                                className="action-delete"
                                                onClick={() => deleteTask(task.id)}
                                                title="Delete Task"
                                            >
                                                ×
                                            </button>

                                        </div>

                                    </article>

                                ))
                            )}

                        </div>

                    </div>

                </section>

                {/* FOOTER */}
                <footer className="footer">
                    <p>
                        © {new Date().getFullYear()} TaskFlow.
                        Built for better productivity.
                    </p>
                    <span>React.js + Django REST Framework</span>
                </footer>

            </main>
        </div>
    );
};

export default Todo;
