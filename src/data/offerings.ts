import { categories } from './categories';

export type Offering = {
  id: string;
  title: string;
  category: string;
  description: string;
  note: string;
  image: string;
  alt: string;
};

export const offerings: Offering[] = categories.map((category) => ({
  id: category.id,
  title: category.title,
  category: 'Product collection',
  description: category.description,
  note: `${category.products.length} styles`,
  image: category.cover,
  alt: category.coverAlt,
}));
