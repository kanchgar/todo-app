import { useState, FormEvent } from 'react';

type Props = {
  onAdd: (title: string, description?: string) => void;
};

export default function AddTaskForm({ onAdd }: Props) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title is required');
      return;
    }
    onAdd(title.trim(), description.trim() || undefined);
    setTitle('');
    setDescription('');
    setError('');
  };

  return (
    <form onSubmit={handleSubmit} data-testid="add-task-form">
      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        data-testid="task-title-input"
      />
      <input
        type="text"
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        data-testid="task-description-input"
      />
      <button type="submit" data-testid="add-task-button">Add Task</button>
      {error && <p data-testid="form-error" style={{ color: 'red' }}>{error}</p>}
    </form>
  );
}
