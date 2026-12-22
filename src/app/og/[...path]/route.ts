import { notFound } from "next/navigation";
import { publishedArticles } from "@/lib/articles";
import { projectKinds } from "@/lib/project-kinds";
import { publishedProjects } from "@/lib/projects";
import { heroImage, homeShareImage, shareImagePath } from "@/lib/seo";
import {
  renderShareImage,
  renderSharePhoto,
  type ShareCard,
} from "@/lib/share-image";

export const dynamic = "force-static";
export const dynamicParams = false;

function cards(): Map<string, ShareCard> {
  return new Map<string, ShareCard>([
    ...publishedProjects().map((project): [string, ShareCard] => [
      shareImagePath(project),
      {
        title: project.title,
        label: projectKinds[project.kind],
        cover: project.cover,
      },
    ]),
    ...publishedArticles().map((article): [string, ShareCard] => [
      shareImagePath(article),
      { title: article.title, label: "Artikel", cover: article.cover },
    ]),
  ]);
}

export function generateStaticParams() {
  return [homeShareImage, ...cards().keys()].map((path) => ({
    path: path.split("/").slice(2),
  }));
}

export async function GET(
  _: Request,
  { params }: RouteContext<"/og/[...path]">,
) {
  const { path } = await params;
  const pathname = "/og/" + path.join("/");
  const card = cards().get(pathname);
  if (!card && pathname !== homeShareImage) notFound();
  const image = await (card
    ? renderShareImage(card)
    : renderSharePhoto(heroImage.src));
  return new Response(new Uint8Array(image), {
    headers: { "Content-Type": "image/jpeg" },
  });
}
