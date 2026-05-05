"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServiceCard } from "@/components/ServiceCard";
import { services, scopeLabels, type LinkScope } from "@/lib/data";

type Filter = LinkScope | "all";

export default function LinksPage() {
  const [search, setSearch] = useState("");
  const [scope, setScope] = useState<Filter>("all");

  const filtered = useMemo(() => {
    return services.filter((s) => {
      const matchScope = scope === "all" || s.scope === scope;
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q);
      return matchScope && matchSearch;
    });
  }, [search, scope]);

  const filters: { value: Filter; label: string }[] = [
    { value: "all", label: "Todos" },
    { value: "municipal", label: scopeLabels.municipal },
    { value: "estadual", label: scopeLabels.estadual },
    { value: "federal", label: scopeLabels.federal },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Navbar />

      <main style={{ flex: 1 }}>
        {/* Header */}
        <section
          style={{
            backgroundColor: "var(--surface)",
            borderBottom: "1px solid var(--border)",
            padding: "2.5rem 1.5rem",
          }}
        >
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <h1
              style={{
                fontFamily: "Georgia, serif",
                fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                fontWeight: 700,
                color: "var(--text)",
                margin: "0 0 0.5rem 0",
              }}
            >
              Todos os Serviços
            </h1>
            <p style={{ color: "var(--text-muted)", margin: "0 0 1.75rem 0", fontFamily: "Trebuchet MS, sans-serif" }}>
              {services.length} serviços governamentais reunidos para você.
            </p>

            {/* Search */}
            <div style={{ position: "relative", maxWidth: 480, marginBottom: "1.25rem" }}>
              <Search
                size={16}
                style={{
                  position: "absolute",
                  left: 14,
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "var(--text-muted)",
                }}
              />
              <input
                type="text"
                placeholder="Buscar serviço ou categoria..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px 14px 10px 40px",
                  borderRadius: 8,
                  border: "1px solid var(--border)",
                  backgroundColor: "var(--bg)",
                  fontSize: "0.9rem",
                  color: "var(--text)",
                  outline: "none",
                  fontFamily: "Trebuchet MS, sans-serif",
                }}
              />
            </div>

            {/* Scope filters */}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {filters.map((f) => (
                <button
                  key={f.value}
                  onClick={() => setScope(f.value)}
                  style={{
                    padding: "7px 18px",
                    borderRadius: 99,
                    border: "1px solid",
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "Trebuchet MS, sans-serif",
                    transition: "all 0.15s",
                    ...(scope === f.value
                      ? {
                          backgroundColor: "var(--accent)",
                          color: "white",
                          borderColor: "var(--accent)",
                        }
                      : {
                          backgroundColor: "var(--surface)",
                          color: "var(--text-muted)",
                          borderColor: "var(--border)",
                        }),
                  }}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Grid */}
        <section style={{ padding: "2.5rem 1.5rem" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            {filtered.length === 0 ? (
              <div style={{ textAlign: "center", padding: "3rem", color: "var(--text-muted)" }}>
                <p style={{ fontFamily: "Trebuchet MS, sans-serif" }}>
                  Nenhum serviço encontrado para &ldquo;{search}&rdquo;.
                </p>
              </div>
            ) : (
              <>
                <p
                  style={{
                    fontSize: "0.82rem",
                    color: "var(--text-muted)",
                    marginBottom: "1.25rem",
                    fontFamily: "Trebuchet MS, sans-serif",
                  }}
                >
                  {filtered.length} resultado{filtered.length !== 1 ? "s" : ""}
                </p>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                    gap: 20,
                  }}
                >
                  {filtered.map((s) => (
                    <ServiceCard key={s.id} service={s} />
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
