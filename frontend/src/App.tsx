import { useEffect, useState } from 'react';
import { Task, getTasks, createTask, updateTask, deleteTask } from './api/tasks';
import AddTaskForm from './components/AddTaskForm';
import TaskList from './components/TaskList';

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadTasks = async () => {
    try {
      setLoading(true);
      const data = await getTasks();
      setTasks(data);
      setError('');
    } catch (err) {
      setError('Could not load tasks. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleAdd = async (title: string, description?: string) => {
    await createTask(title, description);
    loadTasks();
  };

  const handleToggle = async (id: number, completed: boolean) => {
    await updateTask(id, { completed });
    loadTasks();
  };

  const handleDelete = async (id: number) => {
    await deleteTask(id);
    loadTasks();
  };

  return (
    <div style={{ maxWidth: 480, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Todo</h1>
      <AddTaskForm onAdd={handleAdd} />
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {loading ? <p>Loading...</p> : <TaskList tasks={tasks} onToggle={handleToggle} onDelete={handleDelete} />}
    </div>
  );
}
