import { PublicationsExplorer } from "@/components/publications-explorer";
import { SiteFooter, SiteHeader } from "@/components/site-header";

export default function ResearchPage() {
  return <main><SiteHeader active="research" /><PublicationsExplorer /><SiteFooter /></main>;
}
