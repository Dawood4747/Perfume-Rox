import data from './products.json';

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageId: string;
  imageUrl?: string | null;
  status: 'active' | 'inactive';
  stock: number;
};

export const ProductsData: Product[] = data.products.map(p => ({
  ...p,
  imageUrl: null, // Add imageUrl property to existing data
  status: p.status as 'active' | 'inactive'
}));
