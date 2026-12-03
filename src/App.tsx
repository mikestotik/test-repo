import { TaskList, type Task } from "@/components/task-list"
import { Button } from "@/components/ui/button"
import { buildTasksCsv } from "@/lib/csv"
import { downloadCsv } from "@/lib/csv-download"

const tasks: Task[] = []

function handleExportCsv() {
  downloadCsv("tasks.csv", buildTasksCsv(tasks))
}

export function App() {
  return (
    <div className="mx-auto flex min-h-svh w-full max-w-2xl flex-col gap-6 p-6">
      <header className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h1 className="text-lg font-medium">Задачи</h1>
          <p className="text-sm text-muted-foreground">Рабочее пространство</p>
        </div>
        <div data-slot="board-toolbar" className="flex items-center gap-2">
          <Button variant="outline" onClick={handleExportCsv}>
            Экспорт CSV
          </Button>
        </div>
      </header>
      <TaskList tasks={tasks} />
    </div>
  )
}

export default App
