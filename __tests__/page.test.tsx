import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import Page from "../app/page";
import VersionLabel from "../app/version";
import { STORAGE_KEY, initialTasks, type Task } from "../app/tasks";
import packageJson from "../package.json";

const captureException = vi.hoisted(() =>
  vi.fn<(error: unknown, context?: unknown) => string | undefined>(() => "evento-teste-123"),
);

vi.mock("@sentry/nextjs", () => ({ captureException }));

// Obs.: a duplicação ao salvar (clique duplo) tem teste de regressão abaixo.

function items() {
  return screen.getAllByRole("listitem");
}

describe("Page", () => {
  it("filtra por status, combina os filtros e mantém a coleção e os indicadores globais", () => {
    const saved: Task[] = [
      { id: "filter-active", title: "Ativa filtro", status: "active", createdAt: "2026-12-01T10:00:00.000Z" },
      { id: "filter-completed", title: "Concluída filtro", status: "completed", createdAt: "2026-12-02T10:00:00.000Z" },
      { id: "filter-archived", title: "Arquivada filtro", status: "archived", createdAt: "2026-12-03T10:00:00.000Z" },
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    const { unmount } = render(<Page />);
    const filters = screen.getByRole("group", { name: "Filtrar tarefas por status" });
    const select = (name: string) => fireEvent.click(within(filters).getByRole("button", { name }));

    expect(within(filters).getByRole("button", { name: "Todos" }).getAttribute("aria-pressed")).toBe("true");
    expect(items()).toHaveLength(3);
    select("Ativas");
    expect(items()).toHaveLength(1);
    fireEvent.click(within(items()[0]).getByRole("button", { name: "Concluir" }));
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
    expect(screen.getByRole("status").textContent).toContain("Nenhuma tarefa corresponde aos filtros");

    select("Todos");
    select("Concluídas");
    expect(items()).toHaveLength(2);
    expect(screen.getByText("Concluída filtro")).toBeDefined();
    select("Todos");
    select("Arquivadas");
    expect(items()).toHaveLength(1);
    expect(screen.getByText("Arquivada filtro")).toBeDefined();


    select("Todos");
    fireEvent.click(screen.getByRole("checkbox", { name: "Ocultar concluídas" }));
    expect(items()).toHaveLength(1);
    expect(screen.queryByText("Concluída filtro")).toBeNull();
    select("Concluídas");
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
    expect(screen.getByRole("status").textContent).toMatch(/filtro|ocultar/i);
    expect(screen.queryByText("Nenhuma tarefa cadastrada")).toBeNull();
    expect(screen.getByText("Total: 3")).toBeDefined();
    expect(screen.getByRole("progressbar", { name: "Progresso de conclusão" }).getAttribute("aria-valuetext")).toBe("Concluídas: 2 de 2 (100%)");
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!)).toEqual([
      { ...saved[0], status: "completed" },
      saved[1],
      saved[2],
    ]);
    unmount();
    render(<Page />);
    expect(screen.getByRole("button", { name: "Todos" }).getAttribute("aria-pressed")).toBe("true");
    expect((screen.getByRole("checkbox", { name: "Ocultar concluídas" }) as HTMLInputElement).checked).toBe(false);
    expect(items()).toHaveLength(3);
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!)).toEqual([
      { ...saved[0], status: "completed" },
      saved[1],
      saved[2],
    ]);
  });

  it("mantém a mensagem de coleção vazia distinta do vazio causado pelo filtro", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
    render(<Page />);
    expect(screen.getByText("Nenhuma tarefa cadastrada")).toBeDefined();
    expect(screen.queryByRole("group", { name: "Filtrar tarefas por status" })).toBeDefined();
  });

  beforeEach(() => {
    vi.useFakeTimers();
    captureException.mockClear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renderiza o título e os dados de exemplo", () => {
    render(<Page />);
    expect(screen.getByRole("heading", { level: 1, name: "Tarefas" })).toBeDefined();
    expect(items()).toHaveLength(initialTasks.length);
    expect(screen.getByText("Revisar a issue #1 no GitHub")).toBeDefined();
  });

  it("aplica verde às ações principais e ao link de restauração, preservando estilos semânticos", () => {
    render(<Page />);

    expect(screen.getByRole("button", { name: "Salvar" }).className).toBe("button-primary");
    expect(screen.getAllByRole("button", { name: "Concluir" }).every((button) => button.className === "button-primary")).toBe(true);
    expect(screen.getAllByRole("button", { name: "Detalhes" }).every((button) => button.className === "button-secondary")).toBe(true);
    expect(screen.getAllByRole("button", { name: "Arquivar" }).every((button) => button.className === "button-danger")).toBe(true);
    expect(screen.getByRole("button", { name: "Restaurar dados de exemplo" }).className).toBe("link");
  });

  it("mantém visíveis o foco de teclado e a desabilitação das ações principais", () => {
    render(<Page />);
    fireEvent.change(screen.getByLabelText("Título da tarefa"), { target: { value: "Tarefa com foco" } });
    const save = screen.getByRole("button", { name: "Salvar" }) as HTMLButtonElement;

    save.focus();
    expect(document.activeElement).toBe(save);
    fireEvent.click(save);
    expect(screen.getByRole("button", { name: "Salvando…" }).hasAttribute("disabled")).toBe(true);
  });

  it("mostra a mensagem de lista vazia sem criar ou alterar dados após recarregar", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
    const { unmount } = render(<Page />);

    expect(screen.getByText("Total: 0")).toBeDefined();
    expect(screen.getByText("Nenhuma tarefa cadastrada")).toBeDefined();
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
    expect(localStorage.getItem(STORAGE_KEY)).toBe("[]");

    unmount();
    render(<Page />);

    expect(screen.getByText("Total: 0")).toBeDefined();
    expect(screen.getByText("Nenhuma tarefa cadastrada")).toBeDefined();
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
    expect(localStorage.getItem(STORAGE_KEY)).toBe("[]");
  });

  it("não mostra a mensagem de lista vazia quando há tarefas carregadas", () => {
    const saved: Task[] = [
      { id: "empty-state-1", title: "Tarefa existente", status: "active", createdAt: "2026-12-04T10:00:00.000Z" },
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    render(<Page />);

    expect(screen.getByText("Total: 1")).toBeDefined();
    expect(screen.getByText("Tarefa existente")).toBeDefined();
    expect(screen.queryByText("Nenhuma tarefa cadastrada")).toBeNull();
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!) as Task[]).toEqual(saved);
  });

  it("oculta somente tarefas concluídas e mantém dados e indicadores globais", () => {
    const saved: Task[] = [
      { id: "hide-active", title: "Ativa", status: "active", createdAt: "2026-12-01T10:00:00.000Z" },
      { id: "hide-completed", title: "Concluída", description: "Preservar descrição", status: "completed", createdAt: "2026-12-02T10:00:00.000Z" },
      { id: "hide-archived", title: "Arquivada", status: "archived", createdAt: "2026-12-03T10:00:00.000Z" },
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    const { unmount } = render(<Page />);
    const toggle = screen.getByRole("checkbox", { name: "Ocultar concluídas" }) as HTMLInputElement;

    expect(toggle.checked).toBe(false);
    expect(items()).toHaveLength(3);
    fireEvent.click(toggle);

    expect(items()).toHaveLength(2);
    expect(screen.getByText("Ativa")).toBeDefined();
    expect(screen.getByText("Arquivada")).toBeDefined();
    expect(screen.queryByText("Concluída")).toBeNull();
    expect(screen.getByText("Total: 3")).toBeDefined();
    expect(screen.getByText("Concluídas: 1 de 2 (50%)")).toBeDefined();
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!) as Task[]).toEqual(saved);
    expect(localStorage.length).toBe(1);

    fireEvent.click(toggle);
    expect(items()).toHaveLength(3);
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!) as Task[]).toEqual(saved);

    unmount();
    render(<Page />);
    expect((screen.getByRole("checkbox", { name: "Ocultar concluídas" }) as HTMLInputElement).checked).toBe(false);
    expect(screen.getByText("Concluída")).toBeDefined();
  });

  it.each(["active", "completed", "archived"] as const)(
    "duplica uma tarefa %s no topo como ativa e preserva os registros existentes",
    (status) => {
      const saved: Task[] = [
        { id: `duplicate-${status}`, title: `Tarefa ${status}`, description: "Descrição copiada", status, createdAt: "2026-12-01T10:00:00.000Z", ...(status === "archived" ? { archive: { archivedAt: "2026-12-02T10:00:00.000Z", reason: "feito" } } : {}) },
        { id: "duplicate-other", title: "Outra tarefa", status: "active", createdAt: "2026-12-03T10:00:00.000Z" },
      ];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
      const { unmount } = render(<Page />);

      const source = items().find((item) => within(item).queryByText(`Tarefa ${status}`))!;
      fireEvent.click(within(source).getByRole("button", { name: "Duplicar" }));

      const persisted = JSON.parse(localStorage.getItem(STORAGE_KEY)!) as Task[];
      expect(items()[0].textContent).toContain(`Tarefa ${status}`);
      expect(within(items()[0]).getByText("ativa")).toBeDefined();
      expect(persisted).toHaveLength(3);
      expect(persisted[0]).toMatchObject({ title: `Tarefa ${status}`, description: "Descrição copiada", status: "active" });
      expect(persisted[0].id).not.toBe(saved[0].id);
      expect(persisted[0].createdAt).not.toBe(saved[0].createdAt);
      expect(persisted.slice(1)).toEqual(saved);

      unmount();
      render(<Page />);
      expect(items()[0].textContent).toContain(`Tarefa ${status}`);
      expect(within(items()[0]).getByText("ativa")).toBeDefined();
      expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!) as Task[]).toEqual(persisted);
    },
  );

  it("duplica uma tarefa sem descrição sem adicionar texto aos detalhes", () => {
    const saved: Task[] = [
      { id: "duplicate-no-description", title: "Sem descrição", status: "active", createdAt: "2026-12-01T10:00:00.000Z" },
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    render(<Page />);

    const source = items()[0];
    fireEvent.click(within(source).getByRole("button", { name: "Duplicar" }));

    const persisted = JSON.parse(localStorage.getItem(STORAGE_KEY)!) as Task[];
    expect(persisted[0]).not.toHaveProperty("description");
    expect(screen.getAllByText("Sem descrição")).toHaveLength(2);
    fireEvent.click(within(items()[0]).getByRole("button", { name: "Detalhes" }));
    expect(screen.getByText("Esta tarefa não tem descrição.")).toBeDefined();
    expect(screen.queryByText("undefined")).toBeNull();
  });

  it("permite concluir com ocultação ligada e distingue a lista filtrada da coleção vazia", () => {
    const saved: Task[] = [
      { id: "filter-one", title: "Primeira", status: "completed", createdAt: "2026-12-01T10:00:00.000Z" },
      { id: "filter-two", title: "Segunda", status: "completed", createdAt: "2026-12-02T10:00:00.000Z" },
      { id: "filter-active", title: "Em andamento", status: "active", createdAt: "2026-12-03T10:00:00.000Z" },
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    render(<Page />);
    fireEvent.click(screen.getByRole("checkbox", { name: "Ocultar concluídas" }));
    fireEvent.click(within(items()[0]).getByRole("button", { name: "Concluir" }));

    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
    expect(screen.getByRole("status").textContent).toContain("Nenhuma tarefa corresponde aos filtros");
    expect(screen.queryByText("Nenhuma tarefa cadastrada")).toBeNull();
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!) as Task[]).toHaveLength(3);
    expect(screen.getByText("Total: 3")).toBeDefined();
    expect(screen.getByText("Concluídas: 3 de 3 (100%)")).toBeDefined();

    fireEvent.click(screen.getByRole("checkbox", { name: "Ocultar concluídas" }));
    const reopened = items().find((item) => within(item).queryByText("Em andamento"))!;
    fireEvent.click(within(reopened).getByRole("button", { name: "Reabrir" }));
    expect(screen.getByText("Em andamento")).toBeDefined();
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!) as Task[]).toHaveLength(3);
  });

  it("conta tarefas ativas, concluídas e arquivadas sem mudar com transições de estado", () => {
    const saved: Task[] = [
      { id: "count-active", title: "Ativa", status: "active", createdAt: "2026-12-01T10:00:00.000Z" },
      { id: "count-completed", title: "Concluída", status: "completed", createdAt: "2026-12-02T10:00:00.000Z" },
      { id: "count-archived", title: "Arquivada", status: "archived", createdAt: "2026-12-03T10:00:00.000Z" },
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    render(<Page />);

    expect(screen.getByText("Total: 3")).toBeDefined();

    fireEvent.click(within(items()[0]).getByRole("button", { name: "Concluir" }));
    expect(screen.getByText("Total: 3")).toBeDefined();

    fireEvent.click(within(items()[0]).getByRole("button", { name: "Reabrir" }));
    expect(screen.getByText("Total: 3")).toBeDefined();

    fireEvent.click(within(items()[0]).getByRole("button", { name: "Arquivar" }));
    expect(screen.getByText("Total: 3")).toBeDefined();
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!) as Task[]).toHaveLength(3);
    expect(localStorage.length).toBe(1);
  });

  it("incrementa o total ao criar uma tarefa e persiste somente a coleção", () => {
    render(<Page />);
    expect(screen.getByText("Total: 4")).toBeDefined();

    fireEvent.change(screen.getByLabelText("Título da tarefa"), { target: { value: "Nova tarefa contada" } });
    fireEvent.click(screen.getByRole("button", { name: "Salvar" }));
    act(() => {
      vi.advanceTimersByTime(600);
    });

    expect(screen.getByText("Total: 5")).toBeDefined();
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!) as Task[]).toHaveLength(5);
    expect(localStorage.length).toBe(1);
  });

  it("mantém o total coerente após recarregar e restaurar os dados de exemplo", () => {
    const saved: Task[] = [
      { id: "persisted-active", title: "Salva ativa", status: "active", createdAt: "2026-12-01T10:00:00.000Z" },
      { id: "persisted-archived", title: "Salva arquivada", status: "archived", createdAt: "2026-12-02T10:00:00.000Z" },
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    const { unmount } = render(<Page />);

    expect(screen.getByText("Total: 2")).toBeDefined();
    unmount();
    render(<Page />);
    expect(screen.getByText("Total: 2")).toBeDefined();

    fireEvent.click(screen.getByRole("button", { name: "Restaurar dados de exemplo" }));
    expect(screen.getByText("Total: 4")).toBeDefined();
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!) as Task[]).toHaveLength(4);
  });

  it("exibe progresso global, exclui arquivadas e arredonda a porcentagem", () => {
    const saved: Task[] = [
      { id: "progress-active-1", title: "Ativa 1", status: "active", createdAt: "2026-12-01T10:00:00.000Z" },
      { id: "progress-active-2", title: "Ativa 2", status: "active", createdAt: "2026-12-02T10:00:00.000Z" },
      { id: "progress-completed", title: "Concluída", status: "completed", createdAt: "2026-12-03T10:00:00.000Z" },
      { id: "progress-archived", title: "Arquivada", status: "archived", createdAt: "2026-12-04T10:00:00.000Z" },
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    render(<Page />);

    expect(screen.getByText("Concluídas: 1 de 3 (33%)")).toBeDefined();
    expect(screen.getByText("Total: 4")).toBeDefined();
    expect(screen.getByRole("progressbar", { name: "Progresso de conclusão" }).getAttribute("aria-valuenow")).toBe("33");
    expect(screen.getByRole("progressbar", { name: "Progresso de conclusão" }).getAttribute("aria-valuetext")).toBe("Concluídas: 1 de 3 (33%)");
    expect((screen.getByRole("progressbar", { name: "Progresso de conclusão" }).firstElementChild as HTMLElement).style.width).toBe("33%");
  });

  it("mostra progresso vazio e atualiza ao concluir, reabrir, arquivar e restaurar exemplos", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
    const { unmount } = render(<Page />);

    expect(screen.getByText("Concluídas: 0 de 0 (0%)")).toBeDefined();
    expect(screen.getByRole("progressbar", { name: "Progresso de conclusão" }).getAttribute("aria-valuenow")).toBe("0");
    expect((screen.getByRole("progressbar", { name: "Progresso de conclusão" }).firstElementChild as HTMLElement).style.width).toBe("0%");

    localStorage.setItem(STORAGE_KEY, JSON.stringify([
      { id: "progress-toggle", title: "Alternável", status: "active", createdAt: "2026-12-01T10:00:00.000Z" },
      { id: "progress-removable", title: "Arquivável", status: "active", createdAt: "2026-12-02T10:00:00.000Z" },
    ] satisfies Task[]));
    fireEvent.click(screen.getByRole("button", { name: "Restaurar dados de exemplo" }));
    expect(screen.getByText("Concluídas: 0 de 3 (0%)")).toBeDefined();

    const target = items().find((li) => within(li).queryByText("Revisar a issue #1 no GitHub"))!;
    fireEvent.click(within(target).getByRole("button", { name: "Concluir" }));
    expect(screen.getByText("Concluídas: 1 de 3 (33%)")).toBeDefined();
    fireEvent.click(within(target).getByRole("button", { name: "Reabrir" }));
    expect(screen.getByText("Concluídas: 0 de 3 (0%)")).toBeDefined();
    fireEvent.click(within(target).getByRole("button", { name: "Arquivar" }));
    expect(screen.getByText("Concluídas: 0 de 2 (0%)")).toBeDefined();
    expect(screen.getByText("Total: 4")).toBeDefined();

    unmount();
    render(<Page />);
    expect(screen.getByText("Concluídas: 0 de 2 (0%)")).toBeDefined();
  });

  it("marca tarefas arquivadas com o selo correto", () => {
    render(<Page />);
    const archived = items().find((li) => within(li).queryByText("Tarefa antiga já arquivada"));
    expect(archived).toBeDefined();
    expect(within(archived!).getByText("arquivada")).toBeDefined();
    // Tarefas arquivadas não oferecem o botão "Arquivar".
    expect(within(archived!).queryByRole("button", { name: "Arquivar" })).toBeNull();
  });

  it("mostra a descrição completa da tarefa selecionada e atualiza ao selecionar outra", () => {
    render(<Page />);

    const first = items().find((li) => within(li).queryByText("Revisar a issue #1 no GitHub"))!;
    fireEvent.click(within(first).getByRole("button", { name: "Detalhes" }));
    expect(screen.getByRole("region", { name: "Revisar a issue #1 no GitHub" }).textContent)
      .toContain("Conferir os critérios de aceite, identificar a causa do problema e registrar os próximos passos.");

    const second = items().find((li) => within(li).queryByText("Abrir PR com a correção"))!;
    fireEvent.click(within(second).getByRole("button", { name: "Detalhes" }));
    const details = screen.getByRole("region", { name: "Abrir PR com a correção" });
    expect(details.textContent).toContain("Enviar a mudança em uma branch própria");
    expect(screen.queryByRole("region", { name: "Revisar a issue #1 no GitHub" })).toBeNull();
  });

  it("informa quando a tarefa não tem descrição e permite fechar os detalhes", () => {
    render(<Page />);

    const task = items().find((li) => within(li).queryByText("Aprovar o preview na Vercel"))!;
    fireEvent.click(within(task).getByRole("button", { name: "Detalhes" }));

    expect(screen.getByText("Esta tarefa não tem descrição.")).toBeDefined();
    fireEvent.click(screen.getByRole("button", { name: "Fechar detalhes" }));
    expect(screen.queryByText("Esta tarefa não tem descrição.")).toBeNull();
    expect(items()).toHaveLength(initialTasks.length);
  });

  it("edita título e descrição, persiste os dados e cancela sem salvar", () => {
    const saved: Task[] = [
      { id: "edit-1", title: "Título original", description: "Descrição original", status: "completed", createdAt: "2026-11-25T10:00:00.000Z" },
      { id: "edit-2", title: "Outra tarefa", status: "active", createdAt: "2026-11-24T10:00:00.000Z" },
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    const { unmount } = render(<Page />);

    fireEvent.click(within(items()[0]).getByRole("button", { name: "Editar" }));
    expect((screen.getByLabelText("Título editado") as HTMLInputElement).value).toBe("Título original");
    expect((screen.getByLabelText("Descrição editada") as HTMLTextAreaElement).value).toBe("Descrição original");
    fireEvent.change(screen.getByLabelText("Título editado"), { target: { value: "Título corrigido" } });
    fireEvent.change(screen.getByLabelText("Descrição editada"), { target: { value: "Descrição original e complemento" } });
    fireEvent.click(screen.getByRole("button", { name: "Salvar edição" }));

    expect(within(items()[0]).getByText("Título corrigido")).toBeDefined();
    expect(within(items()[0]).getByText("concluída")).toBeDefined();
    fireEvent.click(within(items()[0]).getByRole("button", { name: "Detalhes" }));
    expect(screen.getByText("Descrição original e complemento")).toBeDefined();
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!) as Task[]).toEqual([
      { ...saved[0], title: "Título corrigido", description: "Descrição original e complemento" }, saved[1],
    ]);

    unmount();
    render(<Page />);
    expect(within(items()[0]).getByText("Título corrigido")).toBeDefined();
    fireEvent.click(within(items()[0]).getByRole("button", { name: "Editar" }));
    fireEvent.change(screen.getByLabelText("Título editado"), { target: { value: "Alteração descartada" } });
    fireEvent.click(screen.getByRole("button", { name: "Cancelar edição" }));
    expect(within(items()[0]).getByText("Título corrigido")).toBeDefined();
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!) as Task[]).toEqual([
      { ...saved[0], title: "Título corrigido", description: "Descrição original e complemento" }, saved[1],
    ]);
  });

  it("abre os detalhes de tarefas arquivadas sem falhar", () => {
    render(<Page />);

    const archived = items().find((li) => within(li).queryByText("Tarefa antiga já arquivada"))!;
    fireEvent.click(within(archived).getByRole("button", { name: "Detalhes" }));

    expect(screen.getByText("Esta tarefa foi concluída e arquivada como exemplo.")).toBeDefined();
  });

  it("não cria tarefa quando o título está vazio", () => {
    render(<Page />);
    fireEvent.change(screen.getByLabelText("Título da tarefa"), { target: { value: "   " } });
    fireEvent.click(screen.getByRole("button", { name: "Salvar" }));
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(items()).toHaveLength(initialTasks.length);
  });

  it("cria uma tarefa ativa no topo da lista após o atraso de salvamento", () => {
    render(<Page />);
    const input = screen.getByLabelText("Título da tarefa") as HTMLInputElement;
    const description = screen.getByLabelText("Descrição da tarefa (opcional)") as HTMLTextAreaElement;
    fireEvent.change(input, { target: { value: "  Escrever testes  " } });
    fireEvent.change(description, { target: { value: "  Cobrir a abertura dos detalhes.  " } });
    fireEvent.click(screen.getByRole("button", { name: "Salvar" }));

    // Durante o salvamento o botão indica progresso e a tarefa ainda não existe.
    expect(screen.getByRole("button", { name: "Salvando…" })).toBeDefined();
    expect(items()).toHaveLength(initialTasks.length);

    act(() => {
      vi.advanceTimersByTime(600);
    });

    expect(items()).toHaveLength(initialTasks.length + 1);
    const first = items()[0];
    expect(within(first).getByText("Escrever testes")).toBeDefined();
    expect(within(first).getByText("ativa")).toBeDefined();
    expect(input.value).toBe("");
    expect(description.value).toBe("");
    expect(screen.getByRole("button", { name: "Salvar" })).toBeDefined();

    fireEvent.click(within(items()[0]).getByRole("button", { name: "Detalhes" }));
    expect(screen.getByText("Cobrir a abertura dos detalhes.")).toBeDefined();
  });

  it("cria uma única tarefa com dois cliques rápidos em Salvar", () => {
    render(<Page />);
    const input = screen.getByLabelText("Título da tarefa") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "Tarefa única" } });

    const button = screen.getByRole("button", { name: "Salvar" }) as HTMLButtonElement;
    fireEvent.click(button);
    fireEvent.click(button);

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(screen.getAllByText("Tarefa única")).toHaveLength(1);
    expect(items()).toHaveLength(initialTasks.length + 1);
  });

  it("arquiva uma tarefa ativa", () => {
    render(<Page />);
    const target = items().find((li) => within(li).queryByText("Abrir PR com a correção"))!;
    fireEvent.click(within(target).getByRole("button", { name: "Arquivar" }));

    const updated = items().find((li) => within(li).queryByText("Abrir PR com a correção"))!;
    expect(within(updated).getByText("arquivada")).toBeDefined();
    expect(within(updated).queryByRole("button", { name: "Arquivar" })).toBeNull();
  });

  it("mostra o total e o botão de limpeza somente com tarefas arquivadas", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([
      { id: "active-1", title: "Ativa", status: "active", createdAt: "2026-11-25T10:00:00.000Z" },
      { id: "archived-1", title: "Arquivada 1", status: "archived", createdAt: "2026-11-24T10:00:00.000Z" },
      { id: "archived-2", title: "Arquivada 2", status: "archived", createdAt: "2026-11-23T10:00:00.000Z" },
    ]));
    render(<Page />);

    expect(screen.getByText("Total: 3")).toBeDefined();
    fireEvent.click(screen.getByRole("button", { name: "Limpar arquivadas (2)" }));
    expect(screen.getByRole("alertdialog")).toBeDefined();
    expect(screen.getByText(/2 tarefas arquivadas serão removidas em definitivo/i)).toBeDefined();
  });

  it("confirma a limpeza removendo apenas arquivadas e persistindo o resultado", () => {
    const saved: Task[] = [
      { id: "active-1", title: "Ativa", status: "active", createdAt: "2026-11-25T10:00:00.000Z" },
      { id: "completed-1", title: "Concluída", status: "completed", createdAt: "2026-11-24T10:00:00.000Z" },
      { id: "archived-1", title: "Arquivada", status: "archived", createdAt: "2026-11-23T10:00:00.000Z" },
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    const { unmount } = render(<Page />);

    fireEvent.click(screen.getByRole("button", { name: "Limpar arquivadas (1)" }));
    fireEvent.click(screen.getByRole("button", { name: "Confirmar" }));

    expect(items()).toHaveLength(2);
    expect(screen.getByText("Total: 2")).toBeDefined();
    expect(screen.queryByRole("button", { name: /Limpar arquivadas/ })).toBeNull();
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!) as Task[]).toEqual(saved.filter((task) => task.status !== "archived"));

    unmount();
    render(<Page />);
    expect(items()).toHaveLength(2);
    expect(screen.getByText("Ativa")).toBeDefined();
    expect(screen.getByText("Concluída")).toBeDefined();
  });

  it("cancelar ou pressionar Esc mantém as tarefas arquivadas", () => {
    const saved: Task[] = [
      { id: "active-1", title: "Ativa", status: "active", createdAt: "2026-11-25T10:00:00.000Z" },
      { id: "archived-1", title: "Arquivada", status: "archived", createdAt: "2026-11-23T10:00:00.000Z" },
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    render(<Page />);

    fireEvent.click(screen.getByRole("button", { name: "Limpar arquivadas (1)" }));
    fireEvent.click(screen.getByRole("button", { name: "Cancelar" }));
    expect(screen.queryByRole("alertdialog")).toBeNull();
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!) as Task[]).toEqual(saved);

    fireEvent.click(screen.getByRole("button", { name: "Limpar arquivadas (1)" }));
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("alertdialog")).toBeNull();
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!) as Task[]).toEqual(saved);
  });

  it("não mostra o botão sem arquivadas e mostra estado vazio ao remover a última tarefa", () => {
    const onlyArchived: Task[] = [
      { id: "archived-1", title: "Última arquivada", status: "archived", createdAt: "2026-11-23T10:00:00.000Z" },
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(onlyArchived));
    render(<Page />);

    expect(screen.getByText("Total: 1")).toBeDefined();
    fireEvent.click(screen.getByRole("button", { name: "Limpar arquivadas (1)" }));
    fireEvent.click(screen.getByRole("button", { name: "Confirmar" }));

    expect(screen.getByText("Nenhuma tarefa cadastrada")).toBeDefined();
    expect(screen.getByText("Total: 0")).toBeDefined();
    expect(screen.queryByRole("button", { name: /Limpar arquivadas/ })).toBeNull();
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!) as Task[]).toEqual([]);

    fireEvent.click(screen.getByRole("button", { name: "Restaurar dados de exemplo" }));
    expect(screen.queryByRole("button", { name: "Limpar arquivadas (1)" })).toBeDefined();
  });

  it("conclui e reabre uma tarefa preservando seus dados e estado salvo", () => {
    const saved: Task[] = [
      { id: "cycle-1", title: "Preparar entrega", description: "Validar a versão final", status: "active", createdAt: "2026-11-25T10:00:00.000Z" },
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    const { unmount } = render(<Page />);

    const active = items()[0];
    fireEvent.click(within(active).getByRole("button", { name: "Concluir" }));
    const completed = items()[0];
    expect(within(completed).getByText("concluída")).toBeDefined();
    expect(within(completed).getByRole("button", { name: "Reabrir" })).toBeDefined();
    expect(within(completed).queryByRole("button", { name: "Arquivar" })).toBeNull();
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!) as Task[]).toMatchObject([
      { ...saved[0], status: "completed" },
    ]);

    unmount();
    const reloaded = render(<Page />);
    expect(within(items()[0]).getByText("concluída")).toBeDefined();
    fireEvent.click(within(items()[0]).getByRole("button", { name: "Reabrir" }));
    expect(within(items()[0]).getByText("ativa")).toBeDefined();
    expect(within(items()[0]).getByRole("button", { name: "Concluir" })).toBeDefined();
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!) as Task[]).toEqual(saved);

    fireEvent.click(within(items()[0]).getByRole("button", { name: "Concluir" }));
    expect(within(items()[0]).getByText("concluída")).toBeDefined();
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!) as Task[]).toMatchObject([
      { ...saved[0], status: "completed" },
    ]);
    reloaded.unmount();
  });

  it("persiste as tarefas no localStorage", () => {
    render(<Page />);
    const target = items().find((li) => within(li).queryByText("Aprovar o preview na Vercel"))!;
    fireEvent.click(within(target).getByRole("button", { name: "Arquivar" }));

    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY)!) as Task[];
    expect(stored.find((t) => t.id === "seed-3")?.status).toBe("archived");
  });

  it("carrega as tarefas salvas no localStorage", () => {
    const saved: Task[] = [
      { id: "x1", title: "Tarefa salva", status: "active", createdAt: "2026-11-25T10:00:00.000Z" },
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));

    render(<Page />);
    expect(items()).toHaveLength(1);
    expect(screen.getByText("Tarefa salva")).toBeDefined();
  });

  it("ignora dados inválidos no localStorage e mantém os de exemplo", () => {
    localStorage.setItem(STORAGE_KEY, "{isso não é json");
    render(<Page />);
    expect(items()).toHaveLength(initialTasks.length);
  });

  it("restaura os dados de exemplo", () => {
    render(<Page />);
    const target = items().find((li) => within(li).queryByText("Revisar a issue #1 no GitHub"))!;
    fireEvent.click(within(target).getByRole("button", { name: "Arquivar" }));

    fireEvent.click(screen.getByRole("button", { name: "Restaurar dados de exemplo" }));

    const restored = items().find((li) => within(li).queryByText("Revisar a issue #1 no GitHub"))!;
    expect(within(restored).getByText("ativa")).toBeDefined();
    expect(items()).toHaveLength(initialTasks.length);
  });

  it("explica o erro proposital e cancela sem enviar evento ao Sentry", () => {
    render(<Page />);

    fireEvent.click(screen.getByRole("button", { name: "Gerar erro de teste" }));

    expect(screen.getByText(/erro proposital para o Sentry/i)).toBeDefined();
    fireEvent.click(screen.getByRole("button", { name: "Cancelar" }));

    expect(screen.queryByRole("alertdialog")).toBeNull();
    expect(captureException).not.toHaveBeenCalled();
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("envia um único erro de teste ao Sentry e preserva as tarefas", () => {
    render(<Page />);
    const before = items().length;

    fireEvent.click(screen.getByRole("button", { name: "Gerar erro de teste" }));
    fireEvent.click(screen.getByRole("button", { name: "Gerar erro" }));

    expect(captureException).toHaveBeenCalledTimes(1);
    const [error, context] = captureException.mock.calls[0];
    expect((error as Error).message).toMatch(/erro de teste/i);
    expect(context).toMatchObject({
      tags: { origem: "botao-erro-teste" },
      fingerprint: ["erro-de-teste-app-tarefas"],
    });

    // A confirmação fecha e o usuário vê o ID do evento para rastrear a issue.
    expect(screen.queryByRole("alertdialog")).toBeNull();
    expect(screen.getByRole("status").textContent).toContain("evento-teste-123");

    // Nenhuma tarefa é criada, removida ou alterada.
    expect(items()).toHaveLength(before);
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY)!) as Task[];
    expect(stored).toEqual(initialTasks);
  });
});

describe("VersionLabel", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("exibe a versão definida no package.json e indica desenvolvimento local sem SHA", () => {
    vi.stubEnv("NEXT_PUBLIC_GIT_COMMIT_SHA", "");
    render(<VersionLabel />);

    expect(screen.getByRole("contentinfo", { name: "Versão da aplicação" }).textContent)
      .toBe(`Versão ${packageJson.version} · desenvolvimento local`);
  });

  it("mostra o SHA curto e vincula ao commit completo no GitHub", () => {
    const commitSha = "0123456789abcdef0123456789abcdef01234567";
    vi.stubEnv("NEXT_PUBLIC_GIT_COMMIT_SHA", commitSha);
    render(<VersionLabel />);

    expect(screen.getByRole("link", { name: `Commit ${commitSha}` })).toMatchObject({
      href: `https://github.com/Alorencatto/curso-app-tarefas/commit/${commitSha}`,
      textContent: commitSha.slice(0, 7),
    });
  });

  it("exibe a data e hora do commit em UTC junto ao link da versão", () => {
    const commitSha = "0123456789abcdef0123456789abcdef01234567";
    vi.stubEnv("NEXT_PUBLIC_GIT_COMMIT_SHA", commitSha);
    vi.stubEnv("NEXT_PUBLIC_GIT_COMMIT_DATE", "2026-11-27T20:10:27+00:00");
    render(<VersionLabel />);

    const footer = screen.getByRole("contentinfo", { name: "Versão da aplicação" });
    expect(footer.textContent).toContain("27/11/2026");
    expect(footer.textContent).toContain("UTC");
    expect(screen.getByRole("link", { name: `Commit ${commitSha}` }).getAttribute("href"))
      .toBe(`https://github.com/Alorencatto/curso-app-tarefas/commit/${commitSha}`);
  });
});
