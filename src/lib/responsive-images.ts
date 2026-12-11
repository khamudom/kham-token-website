const imageWidths: Partial<Record<string, readonly number[]>> = {
  "/images/luminora.jpg": [480, 800, 1200, 1600],
  "/images/athletic-home-desktop.webp": [480, 800, 1200, 1440],
  "/images/recipe-room-cookbook.webp": [480, 800, 1200, 1320],
  "/images/edge-shopping.jpg": [480, 800, 892],
  "/images/xbox-2015-home.jpg": [480, 800, 1072],
};

export function responsiveSrcset(src: string): string | undefined {
  const widths = imageWidths[src];
  if (!widths) return undefined;
  const stem = src.slice("/images/".length, src.lastIndexOf("."));
  return widths.map((width, index) => {
    const file = index === widths.length - 1 ? src : `/images/responsive/${stem}-${width}.webp`;
    return `${file} ${width}w`;
  }).join(", ");
}
