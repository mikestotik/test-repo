import { EmptyState } from "@/components/empty-state"

export interface Task {
  id: string
  title: string
}

interface TaskListProps {
  tasks: Task[]
  onCreateTask?: () => void
}

export function TaskList({ tasks, onCreateTask }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <EmptyState
        title="Пока нет задач"
        description="Создайте первую задачу, чтобы начать"
        actionLabel={onCreateTask ? "Создать задачу" : undefined}
        onAction={onCreateTask}
      />
    )
  }

  return (
    <ul className="flex flex-col gap-2">
      {tasks.map((task) => (
        <li
          key={task.id}
          className="rounded-lg border border-border px-3 py-2 text-sm"
        >
          {task.title}
        </li>
      ))}
    </ul>
  )
}
