/**
 * GFM task lists render bare <input type="checkbox" disabled>, which screen
 * readers announce without context. Give each one an accessible name.
 */
export default function rehypeTaskListLabels() {
  const walk = (node) => {
    if (node.tagName === 'input' && node.properties?.type === 'checkbox') {
      node.properties.ariaLabel = node.properties.checked ? 'Completed' : 'Not completed';
    }
    node.children?.forEach(walk);
  };
  return (tree) => walk(tree);
}
