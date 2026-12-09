import { AnchorProvider, TOCItem, type TOCItemType } from "fumadocs-core/toc";

export default function TableOfContents({ items }: { items: TOCItemType[] }) {
  return (
    <AnchorProvider toc={items}>
      <nav aria-label="Spis treści" className="text-sm/5 text-muted">
        <p className="font-medium text-strong">
          Na tej stronie
        </p>

        <ul className="ms-2.5 mt-3">
          {items.map(({ title, url, depth }) => (
            <li
              key={url}
              className={`first:mt-2 ${["ms-2", "ms-4", "ms-6", "ms-8"][depth - 3] ?? ""}`}
            >
              <TOCItem
                href={url}
                className="block border-s border-default py-1.5 ps-3.5 hover:text-strong focus-visible:text-strong focus-visible:outline-2 focus-visible:-outline-offset-2 data-[active=true]:border-current data-[active=true]:text-strong motion-safe:transition-colors"
              >
                {title}
              </TOCItem>
            </li>
          ))}
        </ul>
      </nav>
    </AnchorProvider>
  );
}
