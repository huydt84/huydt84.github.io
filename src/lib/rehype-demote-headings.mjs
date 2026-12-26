/**
 * Posts are written with `#` for their top-level sections, but the page title is
 * already the h1. If a post uses h1, shift all its headings down one level.
 */
export function rehypeDemoteHeadings() {
  return (tree) => {
    const headings = [];
    const walk = (node) => {
      if (node.type === "element" && /^h[1-6]$/.test(node.tagName)) headings.push(node);
      node.children?.forEach(walk);
    };
    walk(tree);

    if (!headings.some((node) => node.tagName === "h1")) return;
    for (const node of headings) {
      node.tagName = `h${Math.min(6, Number(node.tagName[1]) + 1)}`;
    }
  };
}
