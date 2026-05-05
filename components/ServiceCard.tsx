import { ExternalLink, ChevronRight } from "lucide-react";
import type { ServiceLink } from "@/lib/data";
import { scopeLabels } from "@/lib/data";
import Link from "next/link";

interface Props {
  service: ServiceLink;
}

const scopeStyles: Record<string, React.CSSProperties> = {
  municipal: { backgroundColor: "#dcfce7", color: "#14532d", borderColor: "#bbf7d0" },
  estadual: { backgroundColor: "#dbeafe", color: "#1e3a8a", borderColor: "#bfdbfe" },
  federal: { backgroundColor: "#fef9c3", color: "#713f12", borderColor: "#fde68a" },
};

const categoryIcons: Record<string, string> = {
  "Serviços públicos municipais": "🏛️",
  "Justiça e fiscalização": "⚖️",
  "Energia e projetos sociais": "⚡",
  "Provedora de conexão à internet": "🌐",
  "Segurança pública": "🛡️",
  "Trânsito e veículos": "🚗",
  "Documentos pessoais e cidadania": "🪪",
  "Emprego": "💼",
  "Justiça eleitoral": "🗳️",
  "Educação": "🎓",
  "Previdência social": "👴",
  "Benefícios e finanças": "💰",
  "Saúde pública": "🏥",
  "Serviços fiscais e documentos": "📄",
  "Finanças": "🏦",
  "Defesa do consumidor": "🛒",
};

export function ServiceCard({ service }: Props) {
  const icon = categoryIcons[service.category] ?? "🔗";
  const badge = scopeStyles[service.scope];

  return (
    <div
      className="card-hover"
      style={{
        backgroundColor: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius)",
        padding: "1.25rem",
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
        <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
          <span style={{ fontSize: "1.5rem", lineHeight: 1, flexShrink: 0, marginTop: 2 }}>{icon}</span>
          <div>
            <h3
              style={{
                fontFamily: "Georgia, serif",
                fontWeight: 700,
                fontSize: "1rem",
                color: "var(--text)",
                margin: 0,
                lineHeight: 1.3,
              }}
            >
              {service.name}
            </h3>
            <span
              style={{
                display: "inline-block",
                fontSize: "0.7rem",
                fontWeight: 600,
                padding: "2px 8px",
                borderRadius: 99,
                border: "1px solid",
                marginTop: 4,
                ...badge,
              }}
            >
              {scopeLabels[service.scope]}
            </span>
          </div>
        </div>
        <Link
          href={service.mainUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            backgroundColor: "var(--accent-light)",
            color: "var(--accent)",
            padding: "6px 12px",
            borderRadius: 8,
            fontSize: "0.75rem",
            fontWeight: 600,
            textDecoration: "none",
            whiteSpace: "nowrap",
            flexShrink: 0,
            transition: "background-color 0.15s",
          }}
        >
          Acessar <ExternalLink size={12} />
        </Link>
      </div>

      {/* Description */}
      <p
        style={{
          fontSize: "0.82rem",
          color: "var(--text-muted)",
          margin: 0,
          lineHeight: 1.5,
        }}
      >
        {service.description}
      </p>

      {/* Sub-links */}
      {service.subLinks.length > 0 && (
        <div
          style={{
            borderTop: "1px solid var(--border)",
            paddingTop: 10,
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          <p
            style={{
              fontSize: "0.7rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "var(--text-muted)",
              margin: "0 0 4px 0",
            }}
          >
            Serviços disponíveis
          </p>
          {service.subLinks.map((sub) => (
            <a
              key={`${sub.url}-${sub.label}`}
              href={sub.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontSize: "0.8rem",
                color: "var(--accent)",
                textDecoration: "none",
                padding: "3px 0",
              }}
            >
              <ChevronRight size={12} style={{ flexShrink: 0 }} />
              {sub.label}
            </a>
          ))}
        </div>
      )}

      {/* How to use */}
      {service.howToUse && (
        <div
          style={{
            backgroundColor: "#fffbeb",
            border: "1px solid #fde68a",
            borderRadius: 8,
            padding: "8px 10px",
            fontSize: "0.78rem",
            color: "#92400e",
            lineHeight: 1.5,
          }}
        >
          <strong>Como usar:</strong> {service.howToUse}
        </div>
      )}

      {/* Category tag */}
      <div style={{ marginTop: "auto" }}>
        <span
          style={{
            fontSize: "0.7rem",
            color: "var(--text-muted)",
            backgroundColor: "var(--surface-2)",
            padding: "2px 8px",
            borderRadius: 99,
          }}
        >
          {service.category}
        </span>
      </div>
    </div>
  );
}
