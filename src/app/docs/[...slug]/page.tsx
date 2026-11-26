export default async function Page({ params }: PageProps<"/docs/[...slug]">) {
  const { slug } = await params;
  const { default: Content } = await import(`../_content/${slug.join("/")}.mdx`);

  return (
    <article className="prose">
      <Content />
    </article>
  );
}
