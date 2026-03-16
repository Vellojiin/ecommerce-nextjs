//Nota Mental: Este es el contato que debe traer la base de datos, basandose en la entidad Product y sus atributos

import { Product } from './Product';
export interface IProductRepository {
  getAll(): Promise<Product[]>;
  getById(id: string): Promise<Product | null>;
  getByCategory(categorySlug: string): Promise<Product[]>;
}