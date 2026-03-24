import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type ProductId = bigint;
export interface CartItem {
    quantity: bigint;
    product: Product;
}
export interface Product {
    id: ProductId;
    name: string;
    description: string;
    category: Category;
    price: bigint;
}
export enum Category {
    men = "men",
    newArrivals = "newArrivals",
    women = "women"
}
export interface backendInterface {
    addProduct(product: Product): Promise<void>;
    addToCart(productId: ProductId, quantity: bigint): Promise<void>;
    clearCart(): Promise<void>;
    getAllProducts(): Promise<Array<Product>>;
    getCart(): Promise<Array<CartItem>>;
    getProduct(id: ProductId): Promise<Product>;
    getProductsByCategory(category: Category): Promise<Array<Product>>;
    removeFromCart(productId: ProductId): Promise<void>;
}
