import { NextRequest, NextResponse } from 'next/server';
import { productManager } from '@/lib/product-manager';

export async function GET(request: NextRequest) {
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
  try {
    const searchParams = request.nextUrl.searchParams;
    const productId = searchParams.get('productId') || 'tshirt-classic-cotton';

    console.log('Testing product manager for:', productId);

    const product = await productManager.getProductById(productId);

    if (!product) {
      return NextResponse.json({
        success: false,
        error: 'Product not found',
        productId
      });
    }

    return NextResponse.json({
      success: true,
      product: {
        id: product.id,
        productId: product.productId,
        name: product.name,
        mainImage: product.mainImage,
        showcaseImages: product.showcaseImages,
        colorImages: product.colorImages
      }
    });

  } catch (error) {
    console.error('Test API error:', error);
    return NextResponse.json({
      success: false,
      error: String(error)
    });
  }
}
