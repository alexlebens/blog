import type { PostcardConfig, PostcardData } from '@/types/config';

function resolvePostcards(
  configs: PostcardConfig[],
  modules: Record<string, { default: ImageMetadata }>
): PostcardData[] {
  return configs.reduce<PostcardData[]>((acc, config) => {
    const matchedPath = Object.keys(modules).find((p) => p.endsWith('/' + config.image));
    if (matchedPath) {
      acc.push({
        src: modules[matchedPath].default,
        imageAlt: config.location,
        tag: config.tag,
        location: config.location,
        number: config.number,
      });
    }
    return acc;
  }, []);
}

export { resolvePostcards };
