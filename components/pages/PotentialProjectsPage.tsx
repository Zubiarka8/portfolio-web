import type { Locale } from "@/lib/i18n";
import { ArrowDownRight, ArrowLeft } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { ButtonLink } from "@/components/ui/Button";
import { routes } from "@/data/navigation";

type IdeaText = { category: string; description: string; features?: string[] };

const ideas: (IdeaText & { name: string; tags: string[] })[] = [
  { name: "Virtual Artenix", category: "Education / Community platform", description: "A learning platform combining Skool-style communities with the short-form, vertically scrolling experience of YouTube Shorts, TikTok and Instagram Reels. Users bring their own study materials into a continuous feed designed for learning.", features: ["Upload personal learning materials such as PDFs, videos and posts.", "Explore study content through a continuously scrolling feed of short, focused learning units.", "Bring learners together in communities to discuss topics and share knowledge.", "Organize learning around each user's own materials and subjects."], tags: ["E-learning", "Community", "Short-form content"] },
  { name: "YouTube in Rust", category: "Video / Cross-platform & web", description: "A privacy-focused YouTube client with a familiar interface, designed for watching and organizing content without a Google or Apple account.", features: ["Anonymous use with up to five local profiles and profile import/export.", "Local subscriptions organized into categories and subcategories, such as fitness, home fitness and gym fitness.", "Built-in ad blocking and a dedicated subscription manager."], tags: ["Rust", "Cross-platform", "Privacy"] },
  { name: "Pokémon Nuzlocke Emulator", category: "Gaming / DS & 3DS emulator", description: "A highly customizable emulator concept designed around Pokémon Nuzlocke challenges, bringing the game and its progress tracker into one visual experience.", features: ["Track the Pokémon in a run and their remaining lives.", "Personalize backgrounds, layouts and visual elements to suit each challenge.", "A challenge-focused interface for Nintendo DS and 3DS games."], tags: ["Emulation", "DS / 3DS", "Customization"] },
  { name: "Rust Browser", category: "Browser / Desktop", description: "A web browser concept built in Rust, focused on a clear interface and a responsive, dependable browsing experience.", features: ["A streamlined interface for navigating and managing tabs.", "Privacy-minded browsing controls and customizable settings.", "A Rust-based foundation designed with performance and maintainability in mind."], tags: ["Rust", "Browser", "Privacy"] },
  { name: "Community Learning Platform", category: "Community / Online learning", description: "A platform inspired by Skool that brings online communities, courses and events together in one place, giving creators a space to teach and members a place to connect.", features: ["Community spaces with discussions, comments and member profiles.", "Structured courses with lessons and progress tracking.", "An events calendar, notifications and engagement features such as points and levels.", "Tools for managing members, moderation and paid memberships."], tags: ["Community", "E-learning", "Memberships"] },
  { name: "Fieldnotes", category: "Productivity / Web app", description: "A quiet space to collect research, connect ideas and turn scattered notes into useful insights.", tags: ["Next.js", "TypeScript", "Search"] },
  { name: "Orbit", category: "Data / Dashboard", description: "A clear view of personal energy use, with trends and small actions that make everyday habits easier to understand.", tags: ["React", "Data visualization", "API"] },
  { name: "Common Ground", category: "Community / Platform", description: "A place for neighbors to share skills, organize local events and find ways to help each other.", tags: ["Full stack", "Maps", "Accessibility"] },
  { name: "Shelf Life", category: "Lifestyle / Web app", description: "A practical pantry companion that keeps track of ingredients and suggests ways to use what is already there.", tags: ["TypeScript", "Database", "Responsive"] },
  { name: "Waypoint", category: "Travel / Planner", description: "An intentional trip planner for saving places, shaping flexible itineraries and keeping the details together.", tags: ["Next.js", "Maps", "Design system"] },
  { name: "Signal", category: "Developer tools / SaaS", description: "A focused status dashboard that brings service health, incidents and updates into one readable timeline.", tags: ["Dashboard", "API", "Monitoring"] },
];

const spanishIdeas: IdeaText[] = [
  { category: "Educación / Plataforma de comunidades", description: "Una plataforma de aprendizaje que combina las comunidades de Skool con el formato breve y el desplazamiento vertical de YouTube Shorts, TikTok e Instagram Reels. Cada usuario aporta sus propios materiales a un feed continuo diseñado para estudiar.", features: ["Subida de materiales de estudio personales, como PDF, vídeos y publicaciones.", "Exploración del contenido mediante un feed de desplazamiento continuo con unidades de aprendizaje breves y concretas.", "Comunidades donde los estudiantes pueden debatir temas y compartir conocimientos.", "Organización del aprendizaje a partir de los materiales y asignaturas de cada usuario."] },
  { category: "Vídeo / Multiplataforma y web", description: "Un cliente de YouTube centrado en la privacidad y con una interfaz familiar, pensado para ver y organizar contenido sin una cuenta de Google o Apple.", features: ["Uso anónimo con hasta cinco perfiles locales e importación y exportación de perfiles.", "Suscripciones locales organizadas en categorías y subcategorías, como fitness, fitness en casa y gimnasio.", "Bloqueador de anuncios integrado y gestor de suscripciones dedicado."] },
  { category: "Videojuegos / Emulador de DS y 3DS", description: "Un concepto de emulador muy personalizable para desafíos Nuzlocke de Pokémon, que reúne el juego y el seguimiento del progreso en una misma experiencia visual.", features: ["Seguimiento de los Pokémon de la partida y sus vidas restantes.", "Fondos, distribución y elementos visuales personalizables para cada desafío.", "Una interfaz centrada en los retos para juegos de Nintendo DS y 3DS."] },
  { category: "Navegador / Escritorio", description: "Un concepto de navegador web desarrollado en Rust, centrado en una interfaz clara y una experiencia de navegación ágil y fiable.", features: ["Una interfaz sencilla para navegar y gestionar pestañas.", "Controles de privacidad y ajustes personalizables.", "Una base en Rust pensada para el rendimiento y el mantenimiento."] },
  { category: "Comunidad / Formación online", description: "Una plataforma inspirada en Skool que reúne comunidades, cursos y eventos en un mismo lugar, para que los creadores enseñen y sus miembros conecten.", features: ["Espacios de comunidad con debates, comentarios y perfiles de miembros.", "Cursos estructurados en lecciones con seguimiento del progreso.", "Calendario de eventos, notificaciones y funciones de participación como puntos y niveles.", "Herramientas para gestionar miembros, moderación y membresías de pago."] },
  { category: "Productividad / Aplicación web", description: "Un espacio para reunir investigaciones, conectar ideas y convertir notas dispersas en información útil." },
  { category: "Datos / Panel", description: "Una visión clara del consumo de energía, con tendencias y pequeñas acciones para entender los hábitos diarios." },
  { category: "Comunidad / Plataforma", description: "Un lugar donde compartir habilidades, organizar eventos y encontrar formas de ayudar a los vecinos." },
  { category: "Vida diaria / Aplicación web", description: "Un asistente para gestionar la despensa y sugerir maneras de aprovechar los ingredientes disponibles." },
  { category: "Viajes / Planificador", description: "Un planificador para guardar lugares, crear itinerarios flexibles y reunir los detalles de cada viaje." },
  { category: "Herramientas de desarrollo / SaaS", description: "Un panel que reúne el estado de los servicios, incidencias y novedades en una línea temporal clara." },
];

export function PotentialProjectsPage({ locale }: { locale: Locale }) {
  const es = locale === "es";
  return (
    <SiteShell locale={locale} onHome={false} alternateHref={routes.potentialProjects(es ? "en" : "es")}>
      <div className="mx-auto max-w-[var(--container)] px-[var(--gutter)] pb-24 pt-32 md:pb-32 md:pt-40">
        <ButtonLink href={routes.section(locale, "projects", false)} variant="ghost" icon={<ArrowLeft aria-hidden="true" className="size-4" />}>
          {es ? "Volver a proyectos" : "Back to projects"}
        </ButtonLink>
        <header className="mt-12 grid gap-8 border-t border-line pt-6 md:grid-cols-12">
          <p className="font-mono text-xs text-fg-muted md:col-span-2"><span className="text-accent">●</span> {es ? "TABLERO DE IDEAS" : "THE IDEA BOARD"}</p>
          <div className="md:col-span-10 lg:col-span-7">
            <h1 className="text-display text-[clamp(3rem,7vw,7rem)] text-fg">{es ? "Posibles proyectos" : "Potential projects"}<span className="text-accent">.</span></h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-fg-secondary">{es ? "Ideas de productos por explorar, desde herramientas centradas en la privacidad hasta experiencias de juego personalizables." : "Product ideas to explore, from privacy-focused tools to customizable gaming experiences."}</p>
          </div>
          <p className="font-mono text-xs leading-relaxed text-fg-muted md:col-span-10 md:col-start-3 lg:col-span-3 lg:col-start-auto lg:pt-2">{String(ideas.length).padStart(2, "0")} {es ? "CONCEPTOS" : "CONCEPTS"}<br />{es ? "Ideas por explorar; aún no son proyectos terminados." : "Ideas to explore; these are not completed projects."}</p>
        </header>

        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {ideas.map((idea, index) => (
            <li key={idea.name}>
              <article className="flex h-full flex-col overflow-hidden rounded-md border border-line-soft bg-surface">
                <div aria-hidden="true" className="dot-grid flex aspect-[16/9] items-center justify-between border-b border-line-soft bg-background px-7">
                  <span className="font-dot text-[clamp(4rem,8vw,7rem)] font-bold leading-none text-accent">{String(index + 1).padStart(2, "0")}</span>
                  <ArrowDownRight className="size-10 text-fg-muted" strokeWidth={1} />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-xs text-fg-muted">{es ? spanishIdeas[index].category : idea.category}</p>
                  {index >= 5 && <p className="mt-2 font-mono text-[11px] text-fg-muted">{es ? "EJEMPLO ILUSTRATIVO" : "ILLUSTRATIVE EXAMPLE"}</p>}
                  <h2 className="mt-3 font-dot text-3xl font-bold leading-none text-fg">{idea.name}</h2>
                  <p className="mt-4 flex-1 leading-relaxed text-fg-secondary">{es ? spanishIdeas[index].description : idea.description}</p>
                  {(es ? spanishIdeas[index].features : idea.features)?.length ? (
                    <ul className="mt-5 list-disc space-y-2 pl-4 text-sm leading-relaxed text-fg-secondary">
                      {(es ? spanishIdeas[index].features : idea.features)?.map((feature) => <li key={feature}>{feature}</li>)}
                    </ul>
                  ) : null}
                  <ul aria-label={es ? "Tecnologías y enfoque" : "Technologies and focus"} className="mt-6 flex flex-wrap gap-1.5">
                    {idea.tags.map((tag) => <li key={tag} className="rounded-sm border border-line-soft px-2 py-1 font-mono text-[11px] text-fg-secondary">{tag}</li>)}
                  </ul>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </SiteShell>
  );
}
