

type ProductItem = {
    id: number;
    title: string;
    description: string;
    price: number;
    category: string;
    brand: string;
    rating: number;
    stock: number;
    thumbnail: string;
    images: string[];
}


type ProductList = {
    products: ProductItem[];
}