# Next.js API Call Best Practices

This project demonstrates a sample implementation of best practices for making API calls in a Next.js application. It showcases how to handle data fetching, loading states, error handling, and more, using a clean and organized project structure.

## Features

*   **Data Fetching with SWR:** Utilizes the `swr` library for efficient data fetching and caching.
*   **Centralized API Logic:** Consolidates all API-related logic in a dedicated `actions` directory.
*   **Custom Hooks for Data:** Provides custom hooks to easily access and manage data in your components.
*   **Clear Project Structure:** Organizes files and folders in a logical and maintainable way.
*   **Loading and Error States:** Implements proper loading and error handling for a better user experience.
*   **TypeScript Integration:** Uses TypeScript for type safety and improved developer experience.

## Technologies Used

*   [Next.js](https://nextjs.org/) - The React framework for production.
*   [SWR](https://swr.vercel.app/) - A React Hooks library for data fetching.
*   [Axios](https://axios-http.com/) - A promise-based HTTP client for the browser and Node.js.
*   [TypeScript](https://www.typescriptlang.org/) - A typed superset of JavaScript that compiles to plain JavaScript.

## Project Structure

The project is structured as follows:

```
/src
|-- /actions
|   `-- products.ts       # Contains custom hooks for fetching product data
|-- /app
|   |-- page.tsx          # The main page of the application
|   `-- layout.tsx        # The main layout of the application
|-- /components
|   `-- /ui
|       `-- card.tsx      # UI component for displaying a card
|-- /lib
|   `-- utils.ts          # Utility functions
|-- /routes
|   |-- paths.ts          # Defines the application's routes
|   `-- ...
|-- /sections
|   `-- /sample
|       |-- sample-list-product.tsx # Renders the list of products
|       |-- sample-list-skeleton.tsx # Renders a skeleton loader
|       |-- sample-list-error.tsx   # Renders an error message
|       |-- sample-list-not-found.tsx # Renders a "not found" message
|       `-- /view
|           `-- sample-view.tsx     # The main view for the sample section
|-- /types
|   `-- product.ts        # TypeScript types for the product data
`-- /utils
    `-- axios.ts          # Axios instance and configuration
```

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

*   Node.js (v18.x or later)
*   npm or yarn

### Installation

1.  Clone the repo
    ```sh
    git clone https://github.com/your_username/sample-next-app.git
    ```
2.  Install NPM packages
    ```sh
    npm install
    ```
3.  Run the development server
    ```sh
    npm run dev
    ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## API Endpoints

The API endpoints are defined in `src/utils/axios.ts`. The base URL for the API is configured in `src/config-global.ts`.

```typescript
// src/utils/axios.ts

export const endpoints = {
  products: {
    list: '/products',
    detail: (id: number | string) => `/products/${id}`,
  },
};
```

## Data Fetching

Data fetching is handled by custom hooks located in the `src/actions` directory. These hooks use the `swr` library to fetch data from the API and manage the state of the data (loading, error, etc.).

```typescript
// src/actions/products.ts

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
```

## Error Handling

Error handling is implemented in the `sample-list-error.tsx` component. If an error occurs while fetching the data, the `productsError` variable in the `useGetProducts` hook will be populated, and the `SampleListError` component will be rendered.

## Loading States

Loading states are handled by the `sample-list-skeleton.tsx` component. While the data is being fetched, the `productsLoading` variable in the `useGetProducts` hook will be `true`, and the `SampleListSkeleton` component will be rendered to provide a visual cue to the user.