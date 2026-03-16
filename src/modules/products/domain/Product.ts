//Nota mental para Johan: Es la entidad con atributos que se utilizara para traer los datos de la base de datos mediante un contrato.

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  image: string;
  categoryId: string;
  createdAt?: Date;
  updatedAt?: Date;
}