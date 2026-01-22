/**
 * Importa hooks do React
 *
 * useState → controla estados mutáveis
 * useMemo  → memoriza valores derivados
 */
import { useMemo, useState } from "react";

/**
 * ============================
 * TIPOS (TypeScript)
 * ============================
 */

/**
 * Union Type
 * Define exatamente quais valores
 * "priority" pode assumir
 */
type Priority = "low" | "medium" | "high";

/**
 * Estrutura de uma tarefa (Todo)
 *
 * Isso garante tipagem forte
 * em toda a aplicação
 */
type Todo = {
  id: string; // identificador único
  title: string; // texto da tarefa
  done: boolean; // concluída ou não
  priority: Priority; // prioridade
  createdAt: number; // timestamp de criação
};

/**
 * Lista de prioridades disponíveis
 *
 * Centraliza:
 * - valor lógico
 * - texto exibido
 * - estilo visual
 */
const priorities: {
  value: Priority;
  label: string;
  className: string;
}[] = [
  {
    value: "low",
    label: "Baixa",
    className: "bg-emerald-100 text-emerald-700",
  },
  {
    value: "medium",
    label: "Média",
    className: "bg-amber-100 text-amber-700",
  },
  {
    value: "high",
    label: "Alta",
    className: "bg-rose-100 text-rose-700",
  },
];

function App() {
  /**
   * ============================
   * STATES (ESTADOS)
   * ============================
   */

  /**
   * title → texto digitado no input
   * controla o campo do formulário
   */
  const [title, setTitle] = useState("");

  /**
   * priority → prioridade selecionada
   * já tipada como Priority
   */
  const [priority, setPriority] = useState<Priority>("medium");

  /**
   * todos → lista de tarefas
   *
   * useState<Todo[]> garante
   * que só entrem objetos válidos
   */
  const [todos, setTodos] = useState<Todo[]>([
    {
      id: "seed-1",
      title: "Revisar aulas de React",
      done: false,
      priority: "high",
      createdAt: Date.now() - 1000 * 60 * 60,
    },
    {
      id: "seed-2",
      title: "Organizar tarefas da semana",
      done: true,
      priority: "medium",
      createdAt: Date.now() - 1000 * 60 * 60 * 2,
    },
  ]);

  /**
   * ============================
   * ESTADO DERIVADO (useMemo)
   * ============================
   *
   * summary não é salvo no state.
   * Ele é calculado a partir dos todos.
   */
  const summary = useMemo(() => {
    const total = todos.length;

    // filtra só os concluídos
    const done = todos.filter((todo) => todo.done).length;

    const remaining = total - done;

    return { total, done, remaining };
  }, [todos]); // recalcula só quando "todos" mudar

  /**
   * ============================
   * HANDLERS (FUNÇÕES)
   * ============================
   */

  /**
   * Adiciona nova tarefa
   * Chamado no submit do formulário
   */
  function addTodo(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); // evita reload da página

    // impede tarefas vazias
    if (!title.trim()) return;

    /**
     * Cria um novo objeto Todo
     */
    const newTodo: Todo = {
      id: crypto.randomUUID(), // gera ID único
      title: title.trim(),
      done: false,
      priority,
      createdAt: Date.now(),
    };

    /**
     * Atualização imutável:
     * cria novo array, não altera o antigo
     */
    setTodos((prev) => [newTodo, ...prev]);

    // limpa o formulário
    setTitle("");
    setPriority("medium");
  }

  /**
   * Alterna o status done/undone
   */
  function toggleTodo(id: string) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? { ...todo, done: !todo.done } // cria novo objeto
          : todo,
      ),
    );
  }

  /**
   * Remove tarefa pelo id
   */
  function removeTodo(id: string) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  /**
   * ============================
   * RENDER (TSX)
   * ============================
   */

  return (
    <div className="min-h-screen px-5 py-10 md:px-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
        {/* HEADER */}
        <header className="flex flex-col gap-3 text-left">
          <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Todo List</p>

          <h1 className="text-4xl font-semibold text-slate-900 md:text-6xl">Organize o dia sem perder o ritmo.</h1>

          <p className="max-w-2xl text-base text-slate-600 md:text-lg">
            Uma lista de tarefas estilizada em React + TypeScript.
          </p>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          {/* ===== FORMULÁRIO ===== */}
          <div className="rounded-3xl border border-slate-200 bg-white/80 p-8">
            <h2 className="text-xl font-semibold text-slate-900">Nova tarefa</h2>

            <form className="mt-6 flex flex-col gap-4" onSubmit={addTodo}>
              {/* INPUT */}
              <label className="flex flex-col gap-2 text-sm font-medium text-slate-600">
                Tarefa
                <input
                  className="rounded-2xl border border-slate-200 px-4 py-3"
                  onChange={(event) => setTitle(event.target.value)}
                  value={title}
                  placeholder="Ex.: Revisar commits"
                />
              </label>

              {/* PRIORIDADE */}
              <label className="flex flex-col gap-2 text-sm font-medium text-slate-600">
                Prioridade
                <div className="flex flex-wrap gap-2">
                  {priorities.map((option) => (
                    <button
                      key={option.value}
                      className={`rounded-full border px-4 py-2 ${
                        option.value === priority
                          ? "border-slate-900 bg-slate-900 text-white"
                          : "border-slate-200 bg-white text-slate-600"
                      }`}
                      onClick={() => setPriority(option.value)}
                      type="button"
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </label>

              {/* SUBMIT */}
              <button className="rounded-2xl bg-slate-900 px-5 py-3 text-white" type="submit">
                Adicionar tarefa
              </button>
            </form>
          </div>

          {/* ===== LISTA ===== */}
          <div className="flex flex-col gap-6 rounded-3xl border border-slate-200 bg-white/70 p-6">
            {/* RESUMO */}
            <div>
              <p className="text-xs uppercase text-slate-500">Progresso</p>

              <p className="mt-2 text-3xl font-semibold text-slate-900">
                {summary.done} / {summary.total}
              </p>

              <p className="text-sm text-slate-500">{summary.remaining} pendentes</p>
            </div>

            {/* LISTA */}
            <div className="space-y-3">
              {/* ESTADO VAZIO */}
              {todos.length === 0 ? (
                <div className="text-center text-sm text-slate-500">Tudo em ordem! Adicione uma nova tarefa.</div>
              ) : (
                /* RENDERIZA CADA TODO */
                todos.map((todo) => {
                  // busca classe da prioridade
                  const priorityStyle = priorities.find((item) => item.value === todo.priority)?.className ?? "";

                  return (
                    <article
                      key={todo.id}
                      className="flex items-center justify-between gap-4 rounded-2xl border px-4 py-3"
                    >
                      {/* TOGGLE */}
                      <button
                        className="flex flex-1 items-center gap-3 text-left"
                        onClick={() => toggleTodo(todo.id)}
                        type="button"
                      >
                        <span
                          className={`h-3 w-3 rounded-full border ${todo.done ? "bg-slate-900" : "border-slate-300"}`}
                        />

                        <span
                          className={`text-sm font-medium ${
                            todo.done ? "line-through text-slate-400" : "text-slate-900"
                          }`}
                        >
                          {todo.title}
                        </span>
                      </button>

                      {/* PRIORIDADE */}
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${priorityStyle}`}>
                        {priorities.find((item) => item.value === todo.priority)?.label}
                      </span>

                      {/* REMOVER */}
                      <button
                        className="rounded-full border px-3 py-1 text-xs text-slate-500"
                        onClick={() => removeTodo(todo.id)}
                        type="button"
                      >
                        Remover
                      </button>
                    </article>
                  );
                })
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;
