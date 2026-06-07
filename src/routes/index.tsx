import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Nav } from "@/components/portfolio/Nav";
import { FloatingWhatsApp } from "@/components/portfolio/FloatingWhatsApp";
import heroBg from "@/assets/hero-bg.jpg";
import saegusaAsset from "@/assets/portfolio/advocacia.png";
import starcromeAsset from "@/assets/portfolio/star.png";
import larmagicoAsset from "@/assets/portfolio/eliti.png";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Breno Nunes Visual Design — Sites Modernos para Negócios" },
      {
        name: "description",
        content:
          "Designer e desenvolvedor freelancer. Sites modernos, landing pages, identidade visual e presença digital para empresas que querem se destacar.",
      },
      { property: "og:title", content: "Breno Nunes Visual Design" },
      {
        property: "og:description",
        content: "Sites modernos para negócios que querem se destacar.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

const WHATSAPP =
  "https://w.app/21gxur";
const EMAIL = "brenonofc@gmail.com";

const services = [
  {
    title: "Desenvolvimento de Sites",
    desc: "Sites institucionais rápidos, modernos e otimizados para conversão.",
    icon: "01",
  },
  {
    title: "Landing Pages",
    desc: "Páginas focadas em vendas, captação de leads e campanhas.",
    icon: "02",
  },
  {
    title: "Design Gráfico",
    desc: "Peças digitais, redes sociais e materiais com identidade forte.",
    icon: "03",
  },
  {
    title: "Identidade Visual",
    desc: "Logotipo, paleta, tipografia e diretrizes para sua marca.",
    icon: "04",
  },
  {
    title: "Sites de Apresentação",
    desc: "Cartão de visitas digital para apresentar serviços e diferenciais.",
    icon: "05",
  },
  {
    title: "Otimização para SEO Local",
    desc: "Estrutura técnica e conteúdo para sua empresa aparecer na região.",
    icon: "06",
  },
  {
    title: "Perfil do Google da Empresa",
    desc: "Otimização do Google Business para atrair clientes locais.",
    icon: "07",
  },
];

const projects = [
  {
    title: "Lar Mágico Design",
    category: "Interior Design",
    desc: "Site conceitual com foco em apresentação premium, elegância visual e experiência moderna.",
    url: "https://lar-magico-design.lovable.app",
    image: larmagicoAsset,
  },
  {
    title: "Saegusa Advocacia",
    category: "Escritório de Advocacia",
    desc: "Site conceitual desenhado para comunicar profissionalismo, autoridade e confiança.",
    url: "https://saegusa-advocacia-zenith.lovable.app",
    image: saegusaAsset,
  },
  {
    title: "StarCrome Industrial Shine",
    category: "Empresa Industrial",
    desc: "Site conceitual para negócio industrial com foco em credibilidade e apresentação corporativa.",
    url: "https://starcrome-industrial-shine.lovable.app",
    image: starcromeAsset,
  },
];

const process = [
  { step: "01", title: "Conversa Inicial", desc: "Entendo seu negócio, objetivos e público-alvo." },
  { step: "02", title: "Protótipo Gratuito", desc: "Crio uma prévia visual sem compromisso." },
  { step: "03", title: "Feedback e Ajustes", desc: "Refinamos juntos cada detalhe do design." },
  { step: "04", title: "Desenvolvimento Completo", desc: "Codifico o site completo e responsivo." },
  { step: "05", title: "Lançamento e Suporte", desc: "Publicação, ajustes finais e suporte contínuo." },
];

const reasons = [
  { title: "Atendimento Personalizado", desc: "Você fala diretamente comigo, sem intermediários." },
  { title: "Design Moderno", desc: "Padrão visual de agência, com identidade única." },
  { title: "Sites Responsivos", desc: "Funciona perfeitamente em celular, tablet e desktop." },
  { title: "Entrega Rápida", desc: "Cronograma claro e prazos cumpridos." },
  { title: "Comunicação Direta", desc: "Resposta rápida no WhatsApp e por e-mail." },
  { title: "Apresentação Profissional", desc: "Seu negócio com cara de marca consolidada." },
  { title: "Foco em Crescimento", desc: "Cada decisão pensada para gerar resultado." },
];

function Section({
  id,
  eyebrow,
  title,
  children,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  title?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`relative px-5 py-16 sm:px-6 sm:py-24 lg:px-10 lg:py-32 ${className}`}>
      <div className="mx-auto max-w-7xl">
        {(eyebrow || title) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-10 max-w-3xl sm:mb-16"
          >
            {eyebrow && (
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                  {eyebrow}
                </span>
              </div>
            )}
            {title && (
              <h2 className="text-balance text-3xl font-semibold leading-[1.1] sm:text-5xl lg:text-6xl">
                {title}
              </h2>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-40">
      <div
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: `radial-gradient(1200px 600px at 80% 60%, oklch(0.78 0.16 65 / 0.18), transparent 60%), url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/40 via-background/70 to-background" />
      <div
        className="absolute inset-0 -z-10 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="mx-auto max-w-7xl px-5 pb-16 sm:px-6 sm:pb-24 lg:px-10 lg:pb-40">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-5xl"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-brand" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              Breno Nunes Visual Design
            </span>
          </div>
          <h1 className="text-balance text-4xl font-semibold leading-[1] sm:text-6xl lg:text-[5.5rem]">
            Sites modernos para negócios que querem{" "}
            <span className="italic text-gradient-brand">se destacar.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base text-muted-foreground sm:mt-8 sm:text-xl">
            Designer e desenvolvedor freelancer. Crio sites, landing pages e
            identidade visual com foco em credibilidade, experiência do usuário
            e crescimento do seu negócio.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand px-7 py-4 text-sm font-semibold text-brand-foreground transition-transform hover:scale-[1.02] glow-brand sm:w-auto"
            >
              Solicitar Protótipo Gratuito
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#projects"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-border bg-surface/40 px-7 py-4 text-sm font-semibold text-foreground transition-colors hover:bg-surface sm:w-auto"
            >
              Ver Projetos
            </a>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-border pt-8 sm:mt-20 sm:gap-8 sm:pt-10 sm:grid-cols-4">
            {[
              ["100%", "Foco em conversão"],
              ["Mobile", "Responsivo"],
              ["SEO", "Otimizado"],
              ["Free", "Protótipo inicial"],
            ].map(([k, v]) => (
              <div key={v}>
                <div className="font-display text-2xl font-semibold text-brand sm:text-3xl">{k}</div>
                <div className="mt-1 text-sm text-muted-foreground">{v}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <Section
      id="about"
      eyebrow="Sobre"
      title={
        <>
          Design e desenvolvimento{" "}
          <span className="text-muted-foreground">
            pensados para o seu negócio crescer.
          </span>
        </>
      }
    >
      <div className="grid gap-10 lg:grid-cols-5 lg:gap-12">
        <div className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg lg:col-span-3">
          <p>
            Sou <span className="text-foreground">Breno Nunes</span>, web
            designer e desenvolvedor freelancer focado em ajudar empresas a
            modernizarem sua presença digital — através de sites, landing
            pages, branding e design visual de alto padrão.
          </p>
          <p>
            Cada projeto é desenvolvido com foco em credibilidade, experiência
            do usuário, responsividade mobile e crescimento de negócio.
            Trabalho de perto com cada cliente para entregar resultados que
            realmente impactam.
          </p>
        </div>
        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-border bg-surface/60 p-6 backdrop-blur sm:p-8">
            <div className="font-display text-6xl font-semibold text-gradient-brand sm:text-7xl">B.</div>
            <div className="mt-6 space-y-2">
              <div className="text-sm text-muted-foreground">Atendimento</div>
              <div className="text-foreground">São Paulo · Atendimento Brasil</div>
            </div>
            <div className="mt-4 space-y-2">
              <div className="text-sm text-muted-foreground">Especialidade</div>
              <div className="text-foreground">Sites premium para negócios locais</div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Services() {
  return (
    <Section
      id="services"
      eyebrow="Serviços"
      title="Tudo que sua empresa precisa para crescer online."
    >
      <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="group relative bg-background p-6 transition-colors hover:bg-surface sm:p-8"
          >
            <div className="mb-8 font-display text-sm text-brand">{s.icon}</div>
            <h3 className="text-xl font-semibold">{s.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            <div className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100" />
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projetos em Destaque"
      title="Projetos conceituais que mostram o padrão de entrega."
    >
      <div className="space-y-8">
        {projects.map((p, i) => (
          <motion.a
            key={p.title}
            href={p.url}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          className={`group grid gap-6 rounded-2xl border border-border bg-surface/40 p-4 transition-all hover:bg-surface sm:gap-8 sm:rounded-3xl sm:p-6 lg:grid-cols-12 lg:gap-12 lg:p-8 ${
              i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
            }`}
          >
            <div className="overflow-hidden rounded-xl border border-border bg-surface sm:rounded-2xl lg:col-span-7">
              <div className="flex items-center gap-1.5 border-b border-border bg-background/60 px-3 py-2 sm:px-4 sm:py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-3 hidden truncate text-[10px] text-muted-foreground sm:inline">
                  {p.url.replace(/^https?:\/\//, "")}
                </span>
              </div>
              <div className="bg-surface">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="block max-h-[520px] w-full object-contain object-top transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
            </div>
            <div className="flex flex-col justify-center lg:col-span-5">
              <div className="mb-3 flex items-center gap-2">
                <span className="rounded-full border border-brand/30 bg-brand-soft px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-brand">
                  Projeto Conceitual
                </span>
                <span className="text-xs uppercase tracking-wider text-muted-foreground">
                  {p.category}
                </span>
              </div>
              <h3 className="text-2xl font-semibold sm:text-3xl lg:text-4xl">{p.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground sm:mt-4 sm:text-base">{p.desc}</p>
              <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                Ver projeto ao vivo
                <span className="transition-transform group-hover:translate-x-1">↗</span>
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </Section>
  );
}

function Process() {
  return (
    <Section
      id="process"
      eyebrow="Processo de Trabalho"
      title="Um caminho claro do briefing ao lançamento."
    >
      <div className="relative">
        <div className="absolute left-6 top-0 hidden h-full w-px bg-border md:block" />
        <div className="space-y-10">
          {process.map((p, i) => (
            <motion.div
              key={p.step}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="relative grid gap-6 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-3">
                <div className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background font-display text-sm font-semibold text-brand">
                  {p.step}
                </div>
              </div>
              <div className="md:col-span-9">
                <h3 className="text-2xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-muted-foreground">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Reasons() {
  return (
    <Section
      id="reasons"
      eyebrow="Por que trabalhar comigo"
      title="Atenção de freelancer, padrão de agência."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map((r, i) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.04 }}
            className="rounded-2xl border border-border bg-surface/40 p-5 transition-colors hover:border-brand/40 sm:p-6"
          >
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-soft text-brand">
              ✓
            </div>
            <h3 className="text-lg font-semibold">{r.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{r.desc}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function PortfolioCTA() {
  return (
    <section className="px-5 py-16 sm:px-6 sm:py-24 lg:px-10">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-border bg-surface p-6 sm:rounded-3xl sm:p-12 lg:p-20">
        <div
          className="pointer-events-none absolute -z-10"
          aria-hidden
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <h2 className="max-w-3xl text-balance text-3xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            Quer ver como sua empresa{" "}
            <span className="text-gradient-brand italic">ficaria online?</span>
          </h2>
          <p className="mt-5 max-w-2xl text-base text-muted-foreground sm:mt-6 sm:text-lg">
            Solicite um protótipo gratuito e descubra novas possibilidades para
            a presença digital da sua empresa.
          </p>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand px-8 py-4 text-sm font-semibold text-brand-foreground transition-transform hover:scale-[1.02] glow-brand sm:mt-10 sm:w-auto"
          >
            Solicitar Protótipo Gratuito →
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function ContactCTA() {
  return (
    <Section
      id="contact"
      eyebrow="Contato"
      title={
        <>
          Vamos conversar sobre o{" "}
          <span className="text-gradient-brand italic">seu projeto.</span>
        </>
      }
    >
      <div className="grid gap-10 lg:grid-cols-5 lg:gap-12">
        <div className="space-y-6 lg:col-span-3">
          <p className="text-base text-muted-foreground sm:text-lg">
            Precisa de um site moderno para sua empresa? Entre em contato
            diretamente pelo WhatsApp e solicite um protótipo gratuito.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand px-7 py-4 text-sm font-semibold text-brand-foreground transition-transform hover:scale-[1.02] glow-brand sm:w-auto"
            >
              Chamar no WhatsApp →
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-border bg-surface/40 px-7 py-4 text-sm font-semibold text-foreground transition-colors hover:bg-surface sm:w-auto"
            >
              Enviar E-mail
            </a>
          </div>
        </div>
        <div className="space-y-4 lg:col-span-2">
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-xl border border-border bg-surface/40 p-5 transition-colors hover:border-brand/40"
          >
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">
                WhatsApp
              </div>
              <div className="mt-1 font-semibold">(11) 96740-3447</div>
            </div>
            <span className="text-brand">↗</span>
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="flex items-center justify-between rounded-xl border border-border bg-surface/40 p-5 transition-colors hover:border-brand/40"
          >
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">
                E-mail
              </div>
              <div className="mt-1 font-semibold break-all">{EMAIL}</div>
            </div>
            <span className="text-brand">↗</span>
          </a>
        </div>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border px-6 py-12 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <div className="text-sm font-semibold">Breno Nunes Visual Design</div>
          <div className="text-xs text-muted-foreground">© 2026 — Todos os direitos reservados</div>
        </div>
        <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
          <a href="#services" className="hover:text-foreground">Serviços</a>
          <a href="#projects" className="hover:text-foreground">Projetos</a>
          <a href="#contact" className="hover:text-foreground">Contato</a>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <About />
      <Services />
      <Projects />
      <Process />
      <Reasons />
      <PortfolioCTA />
      <ContactCTA />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
