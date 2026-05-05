import Link from "next/link";
import { ArrowRight, Shield, Search, Zap } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServiceCard } from "@/components/ServiceCard";
import { services, stats } from "@/lib/data";

export default function HomePage() {
  const featured = services.slice(0, 3);

  const phrases = [
    "Acesso rápido",
    "Links verificados",
    "Tudo em um só lugar",
  ]

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Navbar />

      <main style={{ flex: 1 }}>
        {/* Hero */}
        <section
          style={{
            background: "linear-gradient(135deg, #0d5e2e 0%, #1a5c38 50%, #0f4a2a 100%)",
            padding: "5rem 1.5rem",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Decorative circles */}
          <div
            style={{
              position: "absolute",
              top: -80,
              right: -80,
              width: 300,
              height: 300,
              borderRadius: "50%",
              backgroundColor: "rgba(255,255,255,0.04)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: -120,
              left: -60,
              width: 400,
              height: 400,
              borderRadius: "50%",
              backgroundColor: "rgba(255,255,255,0.03)",
              pointerEvents: "none",
            }}
          />

          <div style={{ maxWidth: 720, margin: "0 auto", textAlign: "center", position: "relative" }}>
            <span
              style={{
                display: "inline-block",
                backgroundColor: "rgba(255,255,255,0.12)",
                color: "#a7f3d0",
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                padding: "6px 16px",
                borderRadius: 99,
                border: "1px solid rgba(255,255,255,0.15)",
                marginBottom: "1.5rem",
                fontFamily: "Trebuchet MS, sans-serif",
              }}
            >
              Açailândia, Maranhão
            </span>

            <h1
              style={{
                fontFamily: "Georgia, serif",
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                fontWeight: 700,
                color: "#ffffff",
                lineHeight: 1.15,
                margin: "0 0 1.25rem 0",
                letterSpacing: "-0.02em",
              }}
            >
              Serviços do governo{" "}
              <br/>
              <em style={{ color: "#6ee7b7", fontStyle: "italic" }}>sem complicação</em>
            </h1>

            <p
              style={{
                color: "rgba(255,255,255,0.75)",
                fontSize: "1.1rem",
                lineHeight: 1.7,
                margin: "0 0 2.5rem 0",
                fontFamily: "Trebuchet MS, sans-serif",
              }}
            >
              Acesse mais de {stats.totalLinks} serviços municipais, estaduais e federais em um único
              lugar. Rápido, seguro e pensado para os cidadãos de Açailândia.
            </p>

            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <Link
                href="/links"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  backgroundColor: "#ffffff",
                  color: "#0d5e2e",
                  padding: "14px 28px",
                  borderRadius: 10,
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  textDecoration: "none",
                  fontFamily: "Trebuchet MS, sans-serif",
                }}
              >
                Ver todos os serviços <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* Stats bar */}
        <section
          style={{
            backgroundColor: "var(--surface)",
            borderBottom: "1px solid var(--border)",
            padding: "1.5rem",
          }}
        >
          <div
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              display: "flex",
              justifyContent: "center",
              gap: "clamp(24px, 6vw, 80px)",
              flexWrap: "wrap",
            }}
          >
            {[
              { value: stats.totalServices, label: "Serviços" },
              { value: stats.municipal, label: "Municipais" },
              { value: stats.estadual, label: "Estaduais" },
              { value: stats.federal, label: "Federais" },
              { value: stats.totalLinks, label: "Links diretos" },
            ].map((s) => (
              <div key={s.label} style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontFamily: "Georgia, serif",
                    fontSize: "2rem",
                    fontWeight: 700,
                    color: "var(--accent)",
                    lineHeight: 1,
                  }}
                >
                  {s.value}
                </div>
                <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: 4, fontFamily: "Trebuchet MS, sans-serif" }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="py-24 px-6">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-14">
              <h2 className="font-serif text-4xl font-bold text-stone-800 text-balance">
                Por que usar o Utilinks?
              </h2>
              
              {/* Subtle decorative line */}
              <div className="flex items-center justify-center gap-2 mt-6">
                <div className="w-12 h-px bg-stone-300" />
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <div className="w-12 h-px bg-stone-300" />
              </div>
            </div>

            {/* Signature Phrases */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 lg:gap-16">
              {phrases.map((phrase, index) => (
                <div key={index} className="flex items-center gap-3 group">
                  {/* Checkmark with subtle shadow */}
                  <span className="flex items-center justify-center w-7 h-7 rounded-full bg-emerald-600 text-white shadow-md shadow-emerald-600/25 shrink-0">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  
                  {/* Phrase with underline accent */}
                  <span className="relative font-serif text-lg md:text-xl text-emerald-700 italic tracking-wide">
                    {phrase}
                    <span className="absolute -bottom-1 left-0 w-full h-px bg-linear-to-r from-emerald-400/60 to-transparent" />
                  </span>

                  {/* Separator dot (desktop only, not on last item) */}
                  {index < phrases.length - 1 && (
                    <span className="hidden md:block ml-6 lg:ml-10 w-1 h-1 rounded-full bg-stone-400" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured services */}
        <section style={{ padding: "4rem 1.5rem", backgroundColor: "var(--surface-2)" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginBottom: "2rem",
                flexWrap: "wrap",
                gap: 12,
              }}
            >
              <h2
                style={{
                  fontFamily: "Georgia, serif",
                  fontSize: "clamp(1.4rem, 2.5vw, 1.9rem)",
                  fontWeight: 700,
                  color: "var(--text)",
                  margin: 0,
                }}
              >
                Serviços em destaque
              </h2>
              <Link
                href="/links"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: "0.875rem",
                  color: "var(--accent)",
                  textDecoration: "none",
                  fontWeight: 600,
                  fontFamily: "Trebuchet MS, sans-serif",
                }}
              >
                Ver todos <ArrowRight size={14} />
              </Link>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                gap: 20,
              }}
            >
              {featured.map((s) => (
                <ServiceCard key={s.id} service={s} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ padding: "4rem 1.5rem", backgroundColor: "var(--bg)", textAlign: "center" }}>
          <div style={{ maxWidth: 560, margin: "0 auto" }}>
            <h2
              style={{
                fontFamily: "Georgia, serif",
                fontSize: "clamp(1.5rem, 3vw, 2rem)",
                fontWeight: 700,
                color: "var(--text)",
                margin: "0 0 1rem 0",
              }}
            >
              Tem alguma dúvida ou sugestão?
            </h2>
            <p
              style={{
                color: "var(--text-muted)",
                fontSize: "1rem",
                lineHeight: 1.6,
                margin: "0 0 2rem 0",
                fontFamily: "Trebuchet MS, sans-serif",
              }}
            >
              Estamos sempre prontos para ajudar. Entre em contato conosco.
            </p>
            <Link
              href="mailto:contato@utilinks.com"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                backgroundColor: "var(--accent)",
                color: "white",
                padding: "14px 32px",
                borderRadius: 10,
                fontWeight: 700,
                fontSize: "0.95rem",
                textDecoration: "none",
                fontFamily: "Trebuchet MS, sans-serif",
              }}
            >
              Entrar em contato <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
