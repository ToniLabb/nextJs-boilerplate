import { siteName, siteUrl } from "@/lib/site";

export function GET() {
  const content = `# ${siteName}\n\n> A multilingual Next.js starter with localized routing, SSR theme persistence and technical SEO.\n\n## Demo pages\n\n- [English home](${siteUrl})\n- [Spanish home](${siteUrl}/es)\n- [Localized route example](${siteUrl}/about)\n- [Ejemplo de ruta localizada](${siteUrl}/es/sobre-el-proyecto)\n`;
  return new Response(content, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
