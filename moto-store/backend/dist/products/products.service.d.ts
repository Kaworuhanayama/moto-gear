import { CreateProductDto } from './dto/create-product.dto';
export declare class ProductsService {
    private products;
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
