# 🛍️ HexaStore — E-commerce con Arquitectura Hexagonal

Proyecto de e-commerce de ropa construido con **Next.js 16**, implementando **Arquitectura Hexagonal** y **Vertical Slicing** como patrón principal de diseño de software.

Este repositorio es un proyecto de aprendizaje práctico que integra un stack moderno de producción real.

---

## 🧠 Conceptos Clave Aplicados

### Arquitectura Hexagonal (Puertos y Adaptadores)
Cada módulo de negocio separa su código en 3 capas:

| Capa | Carpeta | Responsabilidad |
|---|---|---|
| **Domain** | `domain/` | Entidades puras e Interfaces (contratos). **No depende de nada externo.** |
| **Application** | `application/` | Casos de uso. Orquesta la lógica de negocio usando los puertos del dominio. |
| **Infrastructure** | `infrastructure/` | Adaptadores reales: Prisma para la DB, componentes UI de React. |

### Vertical Slicing
En lugar de separar el código por tipo técnico (todos los controllers juntos, todos los services juntos), el código se agrupa por **funcionalidad de negocio**:

```
src/modules/
  ├── products/   ← Todo lo relacionado con productos vive aquí
  ├── checkout/   ← Todo lo relacionado con pagos y el carrito
  └── users/      ← Todo lo relacionado con los usuarios
```

---

## 🏗️ Estructura del Proyecto

```
ecommerce-hexagonal/
├── prisma/
│   ├── schema.prisma       # Modelos de base de datos (Category, Product)
│   ├── seed.ts             # Script para llenar la DB con datos de prueba
│   └── migrations/         # Historial de cambios en la base de datos
│
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── page.tsx                  # Página principal (Server Component)
│   │   ├── layout.tsx                # Molde raíz con Header global
│   │   ├── cart/page.tsx             # Página del carrito de compras
│   │   ├── success/page.tsx          # Página de pago exitoso (Stripe)
│   │   └── api/
│   │       ├── checkout/route.ts     # Endpoint: Crea sesión de pago en Stripe
│   │       └── cloudinary/route.ts   # Endpoint: Genera firma segura para subir imágenes
│   │
│   ├── modules/                      # ← El corazón de la Arquitectura Hexagonal
│   │   ├── products/
│   │   │   ├── domain/
│   │   │   │   ├── Product.ts              # Entidad: ¿Cómo luce un Producto?
│   │   │   │   └── IProductRepository.ts   # Puerto: ¿Qué métodos necesitamos?
│   │   │   ├── application/
│   │   │   │   └── getProductRepository.ts # Caso de Uso: Obtener productos
│   │   │   ├── infrastructure/
│   │   │   │   └── PrismaProductRepository.ts # Adaptador: Implementa el puerto con Prisma
│   │   │   └── ui/
│   │   │       └── components/
│   │   │           └── ProductCard.tsx     # Tarjeta de producto + Modal (Client Component)
│   │   │
│   │   ├── checkout/
│   │   │   └── store/
│   │   │       └── cartStore.ts      # Estado global del carrito (Zustand)
│   │   │
│   │   └── users/                    # (Módulo preparado para Auth.js)
│   │
│   ├── shared/
│   │   └── ui/
│   │       └── Header.tsx            # Componente compartido: Logo + Carrito global
│   │
│   └── lib/
│       └── prisma.ts                 # Singleton del cliente de Prisma
│
└── .env                              # Variables de entorno (NO subir a Git)
```

---

## 🛠️ Tech Stack

| Tecnología | Uso |
|---|---|
| **Next.js 16** (App Router) | Framework full-stack con Server y Client Components |
| **TypeScript** | Tipado estático en todo el codebase |
| **Prisma ORM v6** | Acceso a base de datos con tipado automático |
| **PostgreSQL** (via Supabase) | Base de datos relacional en la nube |
| **Zustand** | Gestión de estado global para el carrito |
| **Stripe** | Pasarela de pagos con Checkout hosted |
| **Cloudinary** | Almacenamiento y optimización de imágenes |
| **Axios** | Cliente HTTP (patrón Adapter en la capa de infra) |
| **Tailwind CSS v4** | Estilos utilitarios |
| **Vercel** | Plataforma de despliegue |

---

## 🚀 Cómo correr el proyecto localmente

### 1. Clonar el repositorio
```bash
git clone https://github.com/Vellojiin/ecommerce-nextjs.git
cd ecommerce-hexagonal
```

### 2. Instalar dependencias
```bash
pnpm install
```

### 3. Configurar las variables de entorno
Crea un archivo `.env` en la raíz del proyecto y completa los valores:

```env
# Base de datos (Supabase)
DATABASE_URL="postgres://..."
DIRECT_URL="postgres://..."

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."

# Cloudinary
CLOUDINARY_CLOUD_NAME="..."
CLOUDINARY_API_KEY="..."
CLOUDINARY_API_SECRET="..."
```

### 4. Correr las migraciones y llenar la base de datos
```bash
# Crea las tablas en tu base de datos
npx prisma migrate dev

# Llena la base de datos con productos de prueba
npx prisma db seed
```

### 5. Iniciar el servidor de desarrollo
```bash
pnpm run dev
```

Visita [http://localhost:3000](http://localhost:3000) 🎉

---

## 💳 Probar el Checkout con Stripe (Modo Test)

Puedes simular un pago exitoso usando la tarjeta de prueba de Stripe:

| Campo | Valor |
|---|---|
| Número de tarjeta | `4242 4242 4242 4242` |
| Fecha de expiración | Cualquier fecha futura (ej: `12/29`) |
| CVC | Cualquier número de 3 dígitos (ej: `123`) |
| Nombre / Dirección | Cualquier valor |

---

## 📖 Flujo de datos (Cómo funciona una petición)

```
Usuario visita /  
  → Next.js Server Component (page.tsx)
    → Instancia PrismaProductRepository  (Infraestructura)
      → Pasa al GetProductsUseCase      (Application)
        → Llama a repository.getAll()   (Puerto del Dominio)
          → Prisma consulta Supabase    (Adaptador)
            → Devuelve Product[]        (Entidad del Dominio)
              → Se renderiza ProductCard.tsx en el HTML
```

---

## 📝 Próximas mejoras sugeridas

- [ ] Módulo de usuarios con autenticación (**Auth.js**)
- [ ] Panel de administración para crear/editar productos con subida de imágenes (**Cloudinary**)
- [ ] Página de detalle individual por producto (`/products/[id]`)
- [ ] Filtro por categoría en la tienda
- [ ] Webhook de Stripe para confirmar pedidos en la base de datos
- [ ] Tests unitarios para los Casos de Uso (la capa más fácil de testear gracias a la arquitectura)

---

## 👨‍💻 Autor

**Johan** — Proyecto de aprendizaje para dominar Next.js full-stack con Arquitectura Hexagonal.
