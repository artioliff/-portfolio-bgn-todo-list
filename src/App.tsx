import { useMemo, useState } from 'react'

type Priority = 'low' | 'medium' | 'high'

type Todo = {
  id: string
  title: string
  done: boolean
  priority: Priority
  createdAt: number
}

const priorities: { value: Priority; label: string; className: string }[] = [
  { value: 'low', label: 'Baixa', className: 'bg-emerald-100 text-emerald-700' },
  { value: 'medium', label: 'Média', className: 'bg-amber-100 text-amber-700' },
  { value: 'high', label: 'Alta', className: 'bg-rose-100 text-rose-700' },
]

function App() {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')
  const [todos, setTodos] = useState<Todo[]>([
    {
      id: 'seed-1',
      title: 'Revisar aulas de React',
      done: false,
      priority: 'high',
      createdAt: Date.now() - 1000 * 60 * 60,
    },
    {
      id: 'seed-2',
      title: 'Organizar tarefas da semana',
      done: true,
      priority: 'medium',
      createdAt: Date.now() - 1000 * 60 * 60 * 2,
    },
  ])

  const summary = useMemo(() => {
    const total = todos.length
    const done = todos.filter((todo) => todo.done).length
    const remaining = total - done
    return { total, done, remaining }
  }, [todos])

  function addTodo(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!title.trim()) return

    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title: title.trim(),
      done: false,
      priority,
      createdAt: Date.now(),
    }

    setTodos((prev) => [newTodo, ...prev])
    setTitle('')
    setPriority('medium')
  }

  function toggleTodo(id: string) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    )
  }

  function removeTodo(id: string) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  return (
    <div className="min-h-screen px-5 py-10 md:px-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
        <header className="flex flex-col gap-3 text-left">
          <p className="text-xs uppercase tracking-[0.35em] text-slate-500">
            Todo List
          </p>
          <h1 className="text-4xl font-semibold text-slate-900 md:text-6xl">
            Organize o dia sem perder o ritmo.
          </h1>
          <p className="max-w-2xl text-base text-slate-600 md:text-lg">
            Uma lista de tarefas estilizada em React + TypeScript. Ajuste a
            prioridade, acompanhe o progresso e mantenha o foco.
          </p>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-[0_30px_60px_-45px_rgba(15,23,42,0.3)] backdrop-blur">
            <h2 className="text-xl font-semibold text-slate-900">
              Nova tarefa
            </h2>

            <form className="mt-6 flex flex-col gap-4" onSubmit={addTodo}>
              <label className="flex flex-col gap-2 text-sm font-medium text-slate-600">
                Tarefa
                <input
                  className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 outline-none transition focus:border-slate-400"
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="Ex.: Revisar commits do projeto"
                  value={title}
                />
              </label>

              <label className="flex flex-col gap-2 text-sm font-medium text-slate-600">
                Prioridade
                <div className="flex flex-wrap gap-2">
                  {priorities.map((option) => (
                    <button
                      key={option.value}
                      className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                        option.value === priority
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-400'
                      }`}
                      onClick={() => setPriority(option.value)}
                      type="button"
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </label>

              <button
                className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800"
                type="submit"
              >
                Adicionar tarefa
              </button>
            </form>
          </div>

          <div className="flex flex-col gap-6 rounded-3xl border border-slate-200 bg-white/70 p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                  Progresso
                </p>
                <p className="mt-2 text-3xl font-semibold text-slate-900">
                  {summary.done} / {summary.total}
                </p>
                <p className="text-sm text-slate-500">
                  {summary.remaining} pendentes
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-right text-sm text-slate-600">
                Clique no item para marcar como concluÃ­do.
              </div>
            </div>

            <div className="space-y-3">
              {todos.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-200 bg-white/60 px-5 py-6 text-center text-sm text-slate-500">
                  Tudo em ordem! Adicione uma nova tarefa.
                </div>
              ) : (
                todos.map((todo) => {
                  const priorityStyle =
                    priorities.find((item) => item.value === todo.priority)
                      ?.className ?? ''

                  return (
                    <article
                      key={todo.id}
                      className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-4 py-3"
                    >
                      <button
                        className="flex flex-1 items-center gap-3 text-left"
                        onClick={() => toggleTodo(todo.id)}
                        type="button"
                      >
                        <span
                          className={`h-3 w-3 rounded-full border ${
                            todo.done
                              ? 'border-slate-900 bg-slate-900'
                              : 'border-slate-300'
                          }`}
                        />
                        <span
                          className={`text-sm font-medium ${
                            todo.done
                              ? 'text-slate-400 line-through'
                              : 'text-slate-900'
                          }`}
                        >
                          {todo.title}
                        </span>
                      </button>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${priorityStyle}`}
                      >
                        {priorities.find((item) => item.value === todo.priority)
                          ?.label ?? ''}
                      </span>

                      <button
                        className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-500 transition hover:border-slate-400 hover:text-slate-900"
                        onClick={() => removeTodo(todo.id)}
                        type="button"
                      >
                        Remover
                      </button>
                    </article>
                  )
                })
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default App
