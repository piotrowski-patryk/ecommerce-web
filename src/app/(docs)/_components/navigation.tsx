import Link from "next/link";
import type { ReactElement } from "react";

import Collapsible from "@/components/ui/collapsible";

import type { NavigationItem } from "../_lib/page-tree";

export default function Navigation({ items }: { items: NavigationItem[] }) {
  return items.length > 0 && (
    <nav aria-label="Nawigacja dokumentacji" className="text-sm/5 text-muted">
      <ul>{renderItems(items)}</ul>
    </nav>
  );
}

function renderItems(items: NavigationItem[]): ReactElement[] {
  return items.map(item => (
    <li
      key={item.id}
      className="relative before:pointer-events-none before:absolute before:inset-y-0 before:inset-s-0 before:border-primary has-[>a[aria-current=page]]:before:border-s"
    >
      {item.type === "link" ? (
        <Link
          href={item.href}
          aria-current={item.active ? "page" : undefined}
          className="block px-2.5 py-2 hover:text-strong focus-visible:outline-2 focus-visible:-outline-offset-2 aria-[current=page]:text-strong"
        >
          {item.label}
        </Link>
      ) : (
        <Collapsible
          label={item.label}
          open={item.open}
          summaryClassName="px-2.5 text-strong focus-visible:outline-2 focus-visible:-outline-offset-2"
        >
          <ul className="ms-5 border-s border-default ps-1.5 [&>li]:before:-inset-s-[calc(--spacing(1.5)+1px)]">
            {renderItems(item.items)}
          </ul>
        </Collapsible>
      )}
    </li>
  ));
}
