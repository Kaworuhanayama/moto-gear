import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    findAll(): {
        id: number;
        name: string;
        price: number;
        category: string;
        image: string;
    }[];
    create(createProductDto: CreateProductDto): {
        name: string;
        price: number;
        category: string;
        image: string;
        id: number;
    };
}
