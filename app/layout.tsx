import type { Metadata } from "next";
import "./globals.css";
import VersionLabel from "./version";

export const metadata: Metadata = {
  title: "App de Tarefas",
  description: "App mínimo para demonstrar a entrega de software da issue à produção.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <header className="site-header">
          <div className="site-header-content">
            <span className="site-brand">App de Tarefas</span>
            <a className="site-nav-link" href="#nova-tarefa">Nova tarefa</a>
          </div>
        </header>
        {children}
        <VersionLabel />
      </body>
    </html>
  );
}
