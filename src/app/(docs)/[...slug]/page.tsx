import { notFound } from "next/navigation";

import TableOfContents from "../_components/table-of-contents";
import { source } from "../_lib/source";

import "../prose.css";

export async function generateMetadata({ params }: PageProps<"/[...slug]">) {
  const data = source.getPage((await params).slug)?.data;

  return {
    title: data?.title,
    description: data?.description,
  };
}

export default async function Page({ params }: PageProps<"/[...slug]">) {
  const { slug } = await params;
  const { title, description, body: Content, toc } = source.getPage(slug)?.data ?? notFound();

  return (
    <>
      <article className="prose mx-auto w-full min-w-0 px-6 min-[1200px]:px-8 xl:max-w-195 xl:-translate-x-5">
        <h1 className="lg:text-[2.5rem]/12">{title}</h1>
        <p className="mt-3 text-muted empty:hidden">{description}</p>

        <Content />
      </article>

      {toc.length > 0 && (
        <aside className="px-6 min-[1200px]:sticky min-[1200px]:top-8 min-[1200px]:max-h-[calc(100dvh-4rem)] min-[1200px]:w-67 min-[1200px]:overflow-y-auto min-[1200px]:pr-4 min-[1200px]:pl-0.5">
          <TableOfContents items={toc} />
        </aside>
      )}
    </>
  );
}
