import { PrismaProductRepository } from '../modules/products/infrastructure/PrismaProductRepository';
import { GetProductsUseCase } from '../modules/products/application/getProductRepository';
import { prisma } from '../lib/prisma';
import { ProductCard } from '../modules/products/ui/components/ProductCard';

export default async function HomePage() {
  
  const repository = new PrismaProductRepository(prisma); //Inicializar Db
  const getProductsUseCase = new GetProductsUseCase(repository); //Traer los datos
  const products = await getProductsUseCase.execute(); //Puente para los datos

  return (
    <main className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-7xl mx-auto mb-12">
        <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight mt-10">
          Novedades de la Semana
        </h1>
        <p className="text-xl text-gray-500 mt-4">Descubre lo último en moda y estilo.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {products.map((product) => (
          /* Aquí importamos el Client Component! */
          <ProductCard key={product.id} product={product} /> 
        ))}
      </div>
    </main>
  );
}
