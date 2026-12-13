"use client";

import { useEffect, useState } from "react";
import * as Sentry from "@sentry/nextjs";
import { STORAGE_KEY, initialTasks, type Task, type TaskStatus } from "./tasks";

const SAVE_DELAY_MS = 600; // atraso fixo para a demonstração ser previsível

export default function Page() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [loaded, setLoaded] = useState(false);
  const [hideCompleted, setHideCompleted] = useState(false);
  const [statusFilter, setStatusFilter] = useState<TaskStatus | "all">("all");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [confirmingTestError, setConfirmingTestError] = useState(false);
  const [testErrorStatus, setTestErrorStatus] = useState<string | null>(null);
  const [confirmingArchivedClear, setConfirmingArchivedClear] = useState(false);
  const archivedCount = tasks.filter((task) => task.status === "archived").length;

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

  useEffect(() => {
    if (!confirmingArchivedClear) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setConfirmingArchivedClear(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [confirmingArchivedClear]);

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

  function duplicate(task: Task) {
    const copy: Task = {
      id: crypto.randomUUID(),
      title: task.title,
      ...(task.description === undefined ? {} : { description: task.description }),
      status: "active",
      createdAt: new Date().toISOString(),
    };
    setTasks((current) => [copy, ...current]);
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
    setConfirmingArchivedClear(false);
  }

  function clearArchivedTasks() {
    setTasks((current) => current.filter((task) => task.status !== "archived"));
    setSelectedTask((current) => current?.status === "archived" ? null : current);
    setEditingTaskId((current) => {
      if (current === null) return null;
      return tasks.find((task) => task.id === current)?.status === "archived" ? null : current;
    });
    setConfirmingArchivedClear(false);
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

  const countableTasks = tasks.filter((task) => task.status !== "archived");
  const completedCount = countableTasks.filter((task) => task.status === "completed").length;
  const progressPercent = countableTasks.length === 0
    ? 0
    : Math.round((completedCount / countableTasks.length) * 100);
  const progressText = `Concluídas: ${completedCount} de ${countableTasks.length} (${progressPercent}%)`;
  const visibleTasks = tasks.filter((task) =>
    (statusFilter === "all" || task.status === statusFilter)
      && (!hideCompleted || task.status !== "completed"));

  return (
    <main className="container">
      <div className="page-heading">
        <h1>Tarefas</h1>
        {loaded && <span className="task-total">Total: {tasks.length}</span>}
      </div>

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

      <div className="task-summary">
        {archivedCount > 0 && (
          <button
            className="button-danger"
            type="button"
            onClick={() => setConfirmingArchivedClear(true)}
          >
            Limpar arquivadas ({archivedCount})
          </button>
        )}
      </div>

      {confirmingArchivedClear && (
        <div
          className="archived-confirmation"
          role="alertdialog"
          aria-labelledby="archived-clear-title"
          aria-describedby="archived-clear-description"
        >
          <p id="archived-clear-title"><strong>Limpar tarefas arquivadas?</strong></p>
          <p id="archived-clear-description">
            {archivedCount === 1
              ? "1 tarefa arquivada será removida em definitivo."
              : `${archivedCount} tarefas arquivadas serão removidas em definitivo.`}
          </p>
          <button className="button-danger" type="button" onClick={clearArchivedTasks}>Confirmar</button>
          <button className="button-secondary" type="button" onClick={() => setConfirmingArchivedClear(false)}>Cancelar</button>
        </div>
      )}

      {loaded && (
        <section className="task-progress" aria-label="Progresso das tarefas">
          <p>{progressText}</p>
          <div
            className="task-progress-track"
            role="progressbar"
            aria-label="Progresso de conclusão"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progressPercent}
            aria-valuetext={progressText}
          >
            <div className="task-progress-fill" style={{ width: `${progressPercent}%` }} />
          </div>
        </section>
      )}

      <label className="task-filter">
        <input
          type="checkbox"
          checked={hideCompleted}
          onChange={(event) => setHideCompleted(event.target.checked)}
        />
        Ocultar concluídas
      </label>

      <div className="status-filters" role="group" aria-label="Filtrar tarefas por status">
        {([
          ["all", "Todos"],
          ["active", "Ativas"],
          ["completed", "Concluídas"],
          ["archived", "Arquivadas"],
        ] as const).map(([status, label]) => (
          <button
            key={status}
            className={statusFilter === status ? "button-primary" : "button-secondary"}
            type="button"
            aria-pressed={statusFilter === status}
            onClick={() => setStatusFilter(status)}
          >
            {label}
          </button>
        ))}
      </div>

      <ul className="list">
        {visibleTasks.map((task) => (
          <li key={task.id} className={`item ${task.status}`}>
            <span className="title">{task.title}</span>
            <span className="badge">
              {task.status === "archived" ? "arquivada" : task.status === "completed" ? "concluída" : "ativa"}
            </span>
            <button className="button-secondary" type="button" onClick={() => openDetails(task)}>Detalhes</button>
            <button className="button-secondary" type="button" onClick={() => openEdit(task)}>Editar</button>
            <button className="button-secondary" type="button" onClick={() => duplicate(task)}>Duplicar</button>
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
      {loaded && tasks.length === 0 && <p role="status">Nenhuma tarefa cadastrada</p>}
      {loaded && tasks.length > 0 && visibleTasks.length === 0 && (
        <p role="status">Nenhuma tarefa corresponde aos filtros. Troque o status ou desative “Ocultar concluídas”.</p>
      )}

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
