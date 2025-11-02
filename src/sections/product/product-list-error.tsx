
export const ProductListError = () => {
    return (
        <div className="w-full py-8 bg-red-100 text-red-700 text-center rounded">
            <p className="font-medium">An error occurred while fetching the data.</p>
            <p className="font-medium">Please try again later.</p>
        </div>
    );
};