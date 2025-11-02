import { ProductList } from "../product-list-product";

export function ProductView() {
    return (
        <section className="w-full h-fit min-h-screen py-16 bg-gray-50">
            <ProductList />
        </section>
    )
}