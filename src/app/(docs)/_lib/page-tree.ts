import { findPath, type Folder, type Item, type Node } from "fumadocs-core/page-tree";

import { source } from "./source";

export type NavigationItem =
  | { type: "link"; id?: string; label: Item["name"]; href: string; active: boolean }
  | { type: "group"; id?: string; label: string; open: boolean; items: NavigationItem[] };

export function getNavigationItems(slug: string[]): NavigationItem[] {
  const page = source.getPage(slug);
  if (!page) return [];

  const tree = source.getPageTree();
  const path = findPath(tree.children, node => node.type === "page" && node.url === page.url);
  if (!path) return [];

  const section = path.findLast(
    (node): node is Folder => node.type === "folder" && Boolean(node.root)
  ) ?? tree;

  return getItems(section, path);
}

function getItems(
  { index, children }: Pick<Folder, "index" | "children">,
  path: readonly Node[]
): NavigationItem[] {
  return (index ? [index, ...children] : children).flatMap<NavigationItem>(node => {
    const active = path.includes(node);

    if (node.type === "page") {
      return [{
        type: "link",
        id: node.$id,
        label: node.name,
        href: node.url,
        active,
      }];
    }

    if (node.type !== "folder" || node.root) return [];

    const items = getItems(node, path);
    if (!items.length) return [];

    return [{
      type: "group",
      id: node.$id,
      label: String(node.name),
      open: active || node.defaultOpen === true,
      items,
    }];
  });
}
