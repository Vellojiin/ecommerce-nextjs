//Nota Mental: Puente que trae los datos de la Infraestructura por tema de arquitectura hexagonal, Application no debe tener ningun contacto con Base de datos ni librerias.

import { Product } from '../domain/Product';
import { IProductRepository } from '../domain/IProductRepository';

export class GetProductsUseCase {
  constructor(private productRepository: IProductRepository) {}

  async execute(): Promise<Product[]> {
    // El caso de uso solo delega a la interfaz
    const products = await this.productRepository.getAll();
    return products;
  }

} //Fin Class getProductRepository
