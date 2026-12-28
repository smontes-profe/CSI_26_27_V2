import { AppHeader } from "./components/AppHeader"
import { TaskList } from "./components/TaskList"
import { TaskStats } from "./components/TaskStats"
import { tasks } from "./data/tasks"

function App() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
        <AppHeader />
        <TaskStats tasks={tasks} />
        <TaskList tasks={tasks} />
      </div>
    </main>
  )
}

export default App
