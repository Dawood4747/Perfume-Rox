import { Product } from './products';
import { PlaceHolderImages } from './placeholder-images';

export function getProductImageUrl(product: Product): string {
  // Priority: uploaded image URL > placeholder image by ID > fallback
  if (product.imageUrl) {
    return product.imageUrl;
  }
  
  if (product.imageId) {
    const placeholderImage = PlaceHolderImages.find(img => img.id === product.imageId);
    if (placeholderImage) {
      return placeholderImage.imageUrl;
    }
  }
  
  // Fallback to first placeholder image
  return PlaceHolderImages[0]?.imageUrl || '';
}

export function getProductImageAlt(product: Product): string {
  if (product.imageUrl) {
    return `${product.name} product image`;
  }
  
  if (product.imageId) {
    const placeholderImage = PlaceHolderImages.find(img => img.id === product.imageId);
    if (placeholderImage) {
      return placeholderImage.description;
    }
  }
  
  return product.name;
}
