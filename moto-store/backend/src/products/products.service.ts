import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';

@Injectable()
export class ProductsService {
  private products = [
    { id: 1, name: 'Llanta Deportiva Michelin Pilot Street 2', price: 120.99, category: 'Neumáticos', image: 'https://images.unsplash.com/photo-1620023405391-7db1387d7b32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 2, name: 'Kit de Arrastre Racing', price: 85.50, category: 'Transmisión', image: 'https://images.unsplash.com/photo-1599815041495-2aa06316ef5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 3, name: 'Filtro de Aire Alto Flujo K&N', price: 45.00, category: 'Motor', image: 'https://images.unsplash.com/photo-1600122756317-a006c4b2b3ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 4, name: 'Pastillas de Freno Sintetizadas', price: 35.99, category: 'Frenos', image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 5, name: 'Escape Deportivo Acero Inoxidable', price: 299.99, category: 'Accesorios', image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 6, name: 'Aceite Sintético 10W-40 4T', price: 22.50, category: 'Mantenimiento', image: 'https://images.unsplash.com/photo-1610492196696-6e469b6dc67b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }
  ];

  findAll() {
    return this.products;
  }

  create(createProductDto: CreateProductDto) {
    const newProduct = {
      id: this.products.length + 1,
      ...createProductDto,
    };
    this.products.push(newProduct);
    return newProduct;
  }
}
