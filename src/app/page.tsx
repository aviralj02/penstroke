import { StructuredData } from "@/components/seo/structured-data";
import { Studio } from "@/components/studio/studio";

export default function Home() {
  return (
    <main className="stage relative min-h-dvh overflow-x-clip pb-6">
      <h1 className="sr-only">Penstroke: draw or type your signature and save it as an animated SVG</h1>
      <Studio />
      <StructuredData />
    </main>
  );
}
