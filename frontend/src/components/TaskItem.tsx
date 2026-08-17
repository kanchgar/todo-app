import { Task } from '../api/tasks';

type Props = {
  task: Task;
  onToggle: (id: number, completed: boolean) => void;
  onDelete: (id: number) => void;
};

export default function TaskItem({ task, onToggle, onDelete }: Props) {
  return (
    <li data-testid={`task-item-${task.id}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id, !task.completed)}
        data-testid={`task-checkbox-${task.id}`}
      />
      <span
        style={{ textDecoration: task.completed ? 'line-through' : 'none' }}
        data-testid={`task-title-${task.id}`}
      >
        {task.title}
      </span>
      {task.description && <p>{task.description}</p>}
      <button onClick={() => onDelete(task.id)} data-testid={`task-delete-${task.id}`}>
        Delete
      </button>
    </li>
  );
}
