import type { ImageMetadata } from 'astro';

const images = import.meta.glob<{ default: ImageMetadata }>('/src/assets/logos/*.{jpeg,jpg,png,gif,webp,svg}', {
  eager: true,
});

export const resolveLogo = (logoPath?: string | null): ImageMetadata | string | undefined => {
  if (!logoPath) return undefined;
  if (logoPath.startsWith('http') || logoPath.startsWith('/')) return logoPath;
  const match = images[`/src/assets/logos/${logoPath}`];
  return match ? match.default : logoPath;
};
