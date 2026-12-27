import { Studio } from "@/components/studio/studio";

export default function Home() {
  return (
    <main className="stage relative min-h-dvh overflow-x-clip pb-6">
      <h1 className="sr-only">Penstroke: sign, and save it as an animated SVG</h1>
      <Studio />
    </main>
  );
}
