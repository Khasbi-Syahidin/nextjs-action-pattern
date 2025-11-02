
export const ProductListSkeleton = () => {
    return (
        <div className="w-full h-fit grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 8 }).map((_, index) => (
                <div
                    key={index}
                    className="w-full h-80 bg-white rounded-lg shadow animate-pulse"
                >
                    <div className="w-full h-48 bg-gray-300 rounded-t-lg"></div>
                    <div className="p-4">
                        <div className="w-3/4 h-6 bg-gray-300 rounded mb-2"></div>
                        <div className="w-1/2 h-6 bg-gray-300 rounded"></div>
                    </div>
                </div>
            ))}
        </div>
    );
};