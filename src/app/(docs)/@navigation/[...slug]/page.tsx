import Navigation from "../../_components/navigation";
import { getNavigationItems } from "../../_lib/page-tree";

export default async function NavigationPage({ params }: PageProps<"/[...slug]">) {
  const { slug } = await params;

  return <Navigation items={getNavigationItems(slug)} />;
}
