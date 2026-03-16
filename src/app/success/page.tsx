import Link from 'next/link';

export default function SuccessPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center p-12 bg-white rounded-2xl shadow-lg max-w-md">
        <div className="text-7xl mb-6">🎉</div>
        <h1 className="text-3xl font-bold text-gray-900 mb-3">¡Pago Exitoso!</h1>
        <p className="text-gray-500 mb-8">Tu orden ha sido procesada. ¡Gracias por tu compra!</p>
        <Link href="/" className="bg-black text-white px-8 py-3 rounded-xl font-bold hover:bg-gray-800 transition-colors">
          Volver a la tienda
        </Link>
      </div>
    </main>
  );
}
