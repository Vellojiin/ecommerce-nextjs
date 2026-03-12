//Nota mental: Aqui se adapta la base de datos con el contrato para traer los datos

import { PrismaClient } from '@prisma/client';
import { Product } from '../domain/Product';
import { IProductRepository } from '../domain/IProductRepository';

export class PrismaProductRepository implements IProductRepository {
  private prisma: PrismaClient;

  constructor(prisma: PrismaClient) {
    this.prisma = prisma;
  }

  async getAll(): Promise<Product[]> {

    const products = await this.prisma.product.findMany();
    return products;
  }

  async getById(id: string): Promise<Product | null> {
    const product = await this.prisma.product.findUnique({
      where: { id }
    });
    return product;
  }

  async getByCategory(categorySlug: string): Promise<Product[]> {
    const products = await this.prisma.product.findMany({
      where: {
        category: {
          slug: categorySlug
        }
      }
    });
    return products;
  }
} //Fin Class GetProductUseCase
