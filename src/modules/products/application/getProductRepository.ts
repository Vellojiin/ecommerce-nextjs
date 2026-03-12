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

  /*Ejemplo para implementar otra logica
  
  async execute(): Promise<Product[]>{
  1. Primero traemos todos los datos
    const products = await this.productRepository.getAll(); 
2. Hacemos la logica que queramos, en este caso filtrar sin stock
  const noStock = products.filter(products => products.Stock = 0)
  }
3. retornamos los datos
  return noStock
  */

} //Fin Class getProductRepository
