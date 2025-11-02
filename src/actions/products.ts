import useSWR from 'swr';
import { useMemo } from 'react';
import { fetcher, endpoints } from '@/utils/axios';

// ----------------------------------------------------------------------

const swrOptions = {
    revalidateIfStale: false,
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
};

// ----------------------------------------------------------------------

export function useGetProducts() {
    
    const URL = endpoints.products.list;

    const { data, isLoading, error, isValidating, mutate } = useSWR(URL, fetcher, swrOptions);

    const memoizedValue = useMemo(
        () => ({
            products: data?.products,
            productsLoading: isLoading,
            productsError: error,
            productsValidating: isValidating,
            productsEmpty: !isLoading && !data?.products.length,
            mutate
        }),
        [data, error, isLoading, isValidating, mutate]
    );

    return memoizedValue;
}