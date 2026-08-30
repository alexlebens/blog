import type { ImageMetadata } from 'astro';

const logoImages = import.meta.glob<{ default: ImageMetadata }>('/src/assets/logos/*.{jpeg,jpg,png,gif,webp,svg}', {
  eager: true,
});

const generalImages = import.meta.glob<{ default: ImageMetadata }>('/src/assets/images/*.{jpeg,jpg,png,gif,webp,svg}', {
  eager: true,
});

export const resolveLogo = (logoPath?: string | null): ImageMetadata | string | undefined => {
  if (!logoPath) return undefined;
  if (logoPath.startsWith('http') || logoPath.startsWith('/')) return logoPath;
  const match = logoImages[`/src/assets/logos/${logoPath}`] || generalImages[`/src/assets/images/${logoPath}`];
  return match ? match.default : logoPath;
};
