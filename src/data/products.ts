import { CATEGORIES, INDUSTRIES, type CategoryId, type IndustryId, type ProductItem } from './catalog-meta';
import { SPECIALTY_PRODUCTS } from './products-specialty';
import { INDUSTRIAL_PRODUCTS } from './products-industrial';

export { CATEGORIES, INDUSTRIES };
export type { CategoryId, IndustryId, ProductItem, CategoryMeta, IndustryMeta, ProductSpecRow } from './catalog-meta';

export const PRODUCTS: ProductItem[] = [...SPECIALTY_PRODUCTS, ...INDUSTRIAL_PRODUCTS];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: CategoryId): ProductItem[] {
  return PRODUCTS.filter((p) => p.category === category);
}

export function getFeaturedProducts(): ProductItem[] {
  return PRODUCTS.filter((p) => p.featured);
}

export function getCategoryMeta(id: CategoryId) {
  return CATEGORIES.find((c) => c.id === id)!;
}

export function getIndustryMeta(id: IndustryId) {
  return INDUSTRIES.find((i) => i.id === id)!;
}
