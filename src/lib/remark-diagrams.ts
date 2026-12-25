import type { Code, Nodes, Root, RootContent } from 'mdast';

const textOf = (node: Nodes): string => ('value' in node ? node.value : 'children' in node ? node.children.map(textOf).join('') : '');

/**
 * Puts each ```mermaid block of a guide inside `<Diagram>` (src/components/docs/diagram.tsx), with the heading above it as
 * its name. The block itself stays inside: it is what the reader sees when the drawing cannot be made.
 */
export function remarkDiagrams() {
  return (tree: Root) => {
    let heading = '';
    let count = 0;
    const visit = (parent: { children: RootContent[] }) => {
      parent.children.forEach((node, at) => {
        if (node.type === 'heading') heading = textOf(node);
        if (node.type === 'code' && node.lang === 'mermaid') {
          count += 1;
          parent.children[at] = wrap(node, `diagram-${count}`, heading);
        } else if ('children' in node) visit(node as { children: RootContent[] });
      });
    };
    visit(tree);
  };
}

function wrap(code: Code, id: string, title: string): RootContent {
  const attributes = Object.entries({ id, title, chart: code.value }).map(([name, value]) => ({ type: 'mdxJsxAttribute', name, value }));
  return { type: 'mdxJsxFlowElement', name: 'Diagram', attributes, children: [code] } as unknown as RootContent;
}
