// Drop product photos into src/assets/products/ named to match a menu
// item's id (see src/data/menu.ts), e.g. src/assets/products/latte.jpg —
// they'll be picked up automatically, no code changes needed.
const modules = import.meta.glob('../assets/products/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const imagesById: Record<string, string> = {};
for (const path in modules) {
  const id = path.split('/').pop()!.replace(/\.[^.]+$/, '');
  imagesById[id] = modules[path];
}

export function getProductImage(itemId: string): string | undefined {
  return imagesById[itemId];
}
