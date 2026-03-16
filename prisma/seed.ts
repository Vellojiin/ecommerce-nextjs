import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Iniciando carga de datos de prueba de ropa...')

  // 1. Limpiamos datos previos (ideal para desarrollo)
  await prisma.product.deleteMany()
  await prisma.category.deleteMany()

  // 2. Creamos Categorías
  const catHombre = await prisma.category.create({ data: { name: 'Hombre', slug: 'hombre' } })
  const catMujer = await prisma.category.create({ data: { name: 'Mujer', slug: 'mujer' } })
  const catAccesorios = await prisma.category.create({ data: { name: 'Accesorios', slug: 'accesorios' } })

  // 3. Creamos Productos de Ropa Demo
  const products = [
    {
      name: 'Camiseta Básica Blanca',
      description: 'Camiseta de algodón orgánico, ajuste perfecto para el día a día.',
      price: 19.99,
      stock: 50,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop', // Imagen de prueba
      categoryId: catHombre.id,
    },
    {
      name: 'Chaqueta de Cuero Vintage',
      description: 'Chaqueta estilo biker. Un clásico que nunca muere.',
      price: 129.50,
      stock: 15,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop',
      categoryId: catHombre.id,
    },
    {
      name: 'Vestido Floral de Verano',
      description: 'Ligero, fresco y con un estampado floral hermoso.',
      price: 45.00,
      stock: 30,
      image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=800&auto=format&fit=crop',
      categoryId: catMujer.id,
    },
    {
      name: 'Pantalón Vaquero High Rise',
      description: 'Jeans de tiro alto oscuro, corte recto clásico.',
      price: 59.99,
      stock: 45,
      image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop',
      categoryId: catMujer.id,
    },
    {
      name: 'Gafas de Sol Elegantes',
      description: 'Protección UV400 con un diseño minimalista.',
      price: 25.00,
      stock: 100,
      image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=800&auto=format&fit=crop',
      categoryId: catAccesorios.id,
    }
  ]

  // Insertamos los productos
  for (const p of products) {
    await prisma.product.create({ data: p })
  }

  console.log('✅ ¡Base de datos poblada exitosamente con el inventario de prueba!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
