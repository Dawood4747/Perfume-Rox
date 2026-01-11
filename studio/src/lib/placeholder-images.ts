import data from './placeholder-images.json';

export type PlaceholderImage = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  isPrimaryProduct?: boolean;
};

export const PlaceHolderImages: PlaceholderImage[] = data.placeholderImages.map((img) => {
  const isPrimaryProduct = img.id === 'product-1';
  return { ...img, isPrimaryProduct };
});

export const FeaturedProductImage = PlaceHolderImages.find((img) => img.isPrimaryProduct) ?? PlaceHolderImages[0];
