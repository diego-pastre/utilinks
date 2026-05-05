import Link from "next/link";
import { Link2 } from "lucide-react";

export function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "var(--surface)",
        borderTop: "1px solid var(--border)",
        padding: "2.5rem 1.5rem",
        marginTop: "auto",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: 24,
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div
            style={{
              backgroundColor: "var(--accent)",
              borderRadius: 6,
              width: 28,
              height: 28,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Link2 size={14} color="white" />
          </div>
          <span
            style={{
              fontFamily: "Georgia, serif",
              fontWeight: 700,
              fontSize: "1.1rem",
            }}
          >
            Utilinks
          </span>
        </div>

        <p
          style={{
            color: "var(--text-muted)",
            fontSize: "0.875rem",
            maxWidth: 480,
            lineHeight: 1.6,
            margin: 0,
          }}
        >
          Acesso fácil e seguro a serviços governamentais para os cidadãos de Açailândia, Maranhão.
        </p>

        <nav style={{ display: "flex", gap: 24, flexWrap: "wrap", justifyContent: "center" }}>
          {[
            { href: "/", label: "Início" },
            { href: "/links", label: "Serviços" },
            { href: "/plans", label: "Planos" },
            { href: "/dashboard", label: "Dashboard" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="nav-link"
              style={{ fontSize: "0.85rem" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <p style={{ color: "var(--text-muted)", fontSize: "0.75rem", margin: 0 }}>
          © {new Date().getFullYear()} Utilinks. Feito para Açailândia 🌿
        </p>
      </div>
    </footer>
  );
}
