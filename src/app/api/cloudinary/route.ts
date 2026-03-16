import { NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';

// Configuramos Cloudinary con nuestras credenciales del .env
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST() {
  try {
    // Generamos un timestamp (marca de tiempo) y una firma criptográfica
    // Esto le demuestra a Cloudinary que la subida viene de nuestro servidor
    const timestamp = Math.round(new Date().getTime() / 1000);
    const folder = 'ecommerce-products'; // Carpeta donde guardaremos las imágenes

    const signature = cloudinary.utils.api_sign_request(
      { timestamp, folder },
      process.env.CLOUDINARY_API_SECRET!
    );

    // Devolvemos la firma y los datos necesarios al Frontend
    return NextResponse.json({
      signature,
      timestamp,
      folder,
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
