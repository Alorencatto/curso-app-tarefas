"use client";

import { useEffect, useState } from "react";
import * as Sentry from "@sentry/nextjs";
import { STORAGE_KEY, initialTasks, type Task, type TaskStatus } from "./tasks";

const SAVE_DELAY_MS = 600; // atraso fixo para a demonstração ser previsível

export default function Page() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [loaded, setLoaded] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | TaskStatus>("all");
  const [saving, setSaving] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [confirmingTestError, setConfirmingTestError] = useState(false);
  const [testErrorStatus, setTestErrorStatus] = useState<string | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const visibleTasks = tasks.filter((task) => {
    const matchesStatus = statusFilter === "all" || task.status === statusFilter;
    const matchesQuery = !normalizedQuery
      || task.title.toLowerCase().includes(normalizedQuery)
      || (task.description ?? "").toLowerCase().includes(normalizedQuery);
    return matchesStatus && matchesQuery;
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setTasks(JSON.parse(raw) as Task[]);
    } catch {
      // dados inválidos: mantém os dados de exemplo
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks, loaded]);

  function handleSave(event: React.FormEvent) {
    event.preventDefault();
    const text = title.trim();
    if (!text) return;

    // Ignora cliques repetidos enquanto um salvamento está em andamento.
    if (saving) return;

    setSaving(true);
    setTimeout(() => {
      try {
        setTasks((current) => [
          { id: crypto.randomUUID(), title: text, description: description.trim(), status: "active", createdAt: new Date().toISOString() },
          ...current,
        ]);
        setTitle("");
        setDescription("");
      } finally {
        // Libera o botão mesmo se o salvamento falhar, permitindo nova tentativa.
        setSaving(false);
      }
    }, SAVE_DELAY_MS);
  }

  function archive(id: string) {
    setTasks((current) => current.map((t) => (t.id === id ? { ...t, status: "archived" } : t)));
    setSelectedTask(null);
  }

  function updateStatus(id: string, status: "active" | "completed") {
    setTasks((current) => current.map((t) => (t.id === id ? { ...t, status } : t)));
    setSelectedTask(null);
  }

  function openDetails(task: Task) {
    setSelectedTask(task);
  }

  function openEdit(task: Task) {
    setEditingTaskId(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description ?? "");
  }

  function saveEdit(event: React.FormEvent) {
    event.preventDefault();
    const title = editTitle.trim();
    if (!title || editingTaskId === null) return;
    setTasks((current) => current.map((task) => task.id === editingTaskId
      ? { ...task, title, description: editDescription.trim() }
      : task));
    setSelectedTask((current) => current?.id === editingTaskId
      ? { ...current, title, description: editDescription.trim() }
      : current);
    setEditingTaskId(null);
  }

  function resetData() {
    localStorage.removeItem(STORAGE_KEY);
    setTasks(initialTasks);
    setSelectedTask(null);
  }

  function generateTestError() {
    setConfirmingTestError(false);

    // O fingerprint fixo agrupa todos os erros de teste na mesma issue do Sentry,
    // evitando uma issue nova a cada clique.
    const eventId = Sentry.captureException(
      new Error("Erro de teste proposital para validar a captura no Sentry"),
      {
        tags: { origem: "botao-erro-teste", ambiente: "curso-app-tarefas" },
        fingerprint: ["erro-de-teste-app-tarefas"],
      },
    );

    setTestErrorStatus(
      eventId
        ? `Erro de teste enviado ao Sentry. ID do evento: ${eventId}`
        : "Erro de teste gerado, mas o Sentry está desativado (configure NEXT_PUBLIC_SENTRY_DSN).",
    );
  }

  return (
    <main className="container">
      <h1>Tarefas</h1>

      <form className="form" onSubmit={handleSave}>
        <input
          aria-label="Título da tarefa"
          placeholder="Nova tarefa"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          aria-label="Descrição da tarefa (opcional)"
          placeholder="Descrição da tarefa (opcional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
        />
        <button className="button-primary" type="submit" disabled={saving}>{saving ? "Salvando…" : "Salvar"}</button>
      </form>

      <section className="filters" aria-label="Buscar e filtrar tarefas">
        <div className="search-control">
          <label>
            <span>Buscar tarefas</span>
            <input
              type="search"
              aria-label="Buscar tarefas"
              placeholder="Buscar por título ou descrição"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
          </label>
          {searchQuery.length > 0 && (
            <button className="button-secondary" type="button" onClick={() => setSearchQuery("")}>
              Limpar busca
            </button>
          )}
        </div>
        <label>
          <span>Filtrar por status</span>
          <select
            aria-label="Filtrar por status"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value as "all" | TaskStatus)}
          >
            <option value="all">Todos</option>
            <option value="active">Ativas</option>
            <option value="completed">Concluídas</option>
            <option value="archived">Arquivadas</option>
          </select>
        </label>
      </section>

      <ul className="list">
        {visibleTasks.map((task) => (
          <li key={task.id} className={`item ${task.status}`}>
            <span className="title">{task.title}</span>
            <span className="badge">
              {task.status === "archived" ? "arquivada" : task.status === "completed" ? "concluída" : "ativa"}
            </span>
            <button className="button-secondary" type="button" onClick={() => openDetails(task)}>Detalhes</button>
            <button className="button-secondary" type="button" onClick={() => openEdit(task)}>Editar</button>
            {task.status === "active" && (
              <>
                <button className="button-primary" type="button" onClick={() => updateStatus(task.id, "completed")}>Concluir</button>
                <button className="button-danger" type="button" onClick={() => archive(task.id)}>Arquivar</button>
              </>
            )}
            {task.status === "completed" && (
              <button className="button-primary" type="button" onClick={() => updateStatus(task.id, "active")}>Reabrir</button>
            )}
          </li>
        ))}
      </ul>

      {tasks.length === 0 ? (
        <p role="status">Nenhuma tarefa cadastrada.</p>
      ) : visibleTasks.length === 0 ? (
        <p role="status">Nenhuma tarefa corresponde aos critérios selecionados.</p>
      ) : null}

      {selectedTask && (
        <section className="details" aria-labelledby="task-details-title">
          <div className="details-heading">
            <h2 id="task-details-title">{selectedTask.title}</h2>
            <button className="button-secondary" type="button" onClick={() => setSelectedTask(null)}>Fechar detalhes</button>
          </div>
          <p>{selectedTask.description?.trim() || "Esta tarefa não tem descrição."}</p>
        </section>
      )}

      {editingTaskId !== null && (
        <form className="form" aria-label="Editar tarefa" onSubmit={saveEdit}>
          <input aria-label="Título editado" value={editTitle} onChange={(event) => setEditTitle(event.target.value)} />
          <textarea aria-label="Descrição editada" value={editDescription} onChange={(event) => setEditDescription(event.target.value)} rows={2} />
          <button className="button-primary" type="submit">Salvar edição</button>
          <button className="button-secondary" type="button" onClick={() => setEditingTaskId(null)}>Cancelar edição</button>
        </form>
      )}

      <section className="test-error">
        <button
          className="button-secondary"
          type="button"
          onClick={() => {
            setTestErrorStatus(null);
            setConfirmingTestError(true);
          }}
        >
          Gerar erro de teste
        </button>

        {confirmingTestError && (
          <div role="alertdialog" aria-labelledby="test-error-titulo" aria-describedby="test-error-descricao">
            <p id="test-error-titulo"><strong>Gerar um erro proposital?</strong></p>
            <p id="test-error-descricao">
              Isso envia um erro proposital para o Sentry, para testar a captura e a triagem. Suas tarefas não são alteradas.
            </p>
            <button className="button-danger" type="button" onClick={generateTestError}>Gerar erro</button>
            <button className="button-secondary" type="button" onClick={() => setConfirmingTestError(false)}>Cancelar</button>
          </div>
        )}

        {testErrorStatus && <p role="status">{testErrorStatus}</p>}
      </section>

      <button type="button" className="link" onClick={resetData}>
        Restaurar dados de exemplo
      </button>
    </main>
  );
}
