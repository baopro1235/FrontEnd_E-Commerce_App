export interface Category {
    id: string | number;
    name: string;
    slug: string;
    description: string;
    color?: string;
    label?: string;
    image?: string;
    productCount?: number;
}
