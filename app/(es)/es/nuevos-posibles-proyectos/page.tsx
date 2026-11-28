import { PotentialProjectsPage } from "@/components/pages/PotentialProjectsPage";
import { routes } from "@/data/navigation";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ locale: "es", title: "Posibles proyectos", description: "Ideas de productos por explorar, desde herramientas de privacidad hasta experiencias de juego personalizables.", paths: { es: routes.potentialProjects("es"), en: routes.potentialProjects("en") } });

export default function Page() {
  return <PotentialProjectsPage locale="es" />;
}
