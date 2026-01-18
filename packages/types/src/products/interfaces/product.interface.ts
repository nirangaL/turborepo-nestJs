import { CreateProductRequestDto } from "../dto/create-product.request.dto";

export interface IProduct extends CreateProductRequestDto {
    id: number;
}