import { categories } from './categories';

export type Offering = {
  id: string;
  title: string;
  category: string;
  description: string;
  note: string;
  image: string;
  alt: string;
  images: { image: string; alt: string; title: string }[];
};

export const offerings: Offering[] = categories.map((category) => ({
  id: category.id,
  title: category.title,
  category: 'Product collection',
  description: category.description,
  note: `${category.products.length} styles`,
  image: category.cover,
  alt: category.coverAlt,
  images: category.products
    .map((product) => ({ image: product.image, alt: product.alt, title: product.title }))
    .sort((a, b) => Number(b.image === category.homepageImage) - Number(a.image === category.homepageImage)),
}));
