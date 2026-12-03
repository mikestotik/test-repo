import { TaskList, type Task } from "@/components/task-list"

const tasks: Task[] = []

export function App() {
  return (
    <div className="mx-auto flex min-h-svh w-full max-w-2xl flex-col gap-6 p-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-lg font-medium">Задачи</h1>
        <p className="text-sm text-muted-foreground">Рабочее пространство</p>
      </header>
      <TaskList tasks={tasks} />
    </div>
  )
}

export default App
