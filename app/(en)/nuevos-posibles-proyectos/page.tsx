import { PotentialProjectsPage } from "@/components/pages/PotentialProjectsPage";
import { routes } from "@/data/navigation";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ locale: "en", title: "Potential projects", description: "Product ideas to explore, from privacy-focused tools to customizable gaming experiences.", paths: { es: routes.potentialProjects("es"), en: routes.potentialProjects("en") } });

export default function Page() {
  return <PotentialProjectsPage locale="en" />;
}
