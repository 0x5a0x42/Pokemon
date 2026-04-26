import { ItemCategory } from "./item-category.model";

export interface Item {
    id: number;
    name: string;
    image_url?: string;
    // category: ItemCategory;
}