import Image from "next/image"

interface Props {
    product: ProductItem
}
export const ProductCard = ({ product }: Props) => {
    return (
        <div
            key={product.id}
            className="relative group rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 bg-white"
        >
            <div className="aspect-[4/5] relative">
                <Image
                    src={product.thumbnail}
                    alt={product.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-5 text-white z-10">
                <h2 className="text-xl font-semibold mb-1">{product.title}</h2>
                <p className="text-gray-300 text-sm">Stock: {product.stock}</p>
            </div>
        </div>
    )
}