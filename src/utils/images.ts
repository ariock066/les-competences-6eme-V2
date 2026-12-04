const modules = import.meta.glob('../assets/images/*.{png,jpg,jpeg,webp,gif,svg}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const byFilename: Record<string, string> = {};

for (const [path, url] of Object.entries(modules)) {
  const filename = path.split('/').pop();
  if (filename) {
    byFilename[filename] = url;
  }
}

export function resolveImageSrc(src: string | undefined | null): string {
  if (!src) return '';
  if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('data:')) {
    return src;
  }
  const cleanPath = src.split('?')[0];
  const filename = cleanPath.split('/').pop();
  if (filename && byFilename[filename]) {
    return byFilename[filename];
  }
  return src;
}
