export interface Product {
    id: number;
    name: string;
    category: string;
    price: number;
    stock: number;
    ram?: string;
}

// Fictional store catalogue for the assignment (prices/stock in INR).
export const products: Product[] = [
    { id: 1, name: "Lenovo IdeaPad", category: "laptop", price: 45000, stock: 8, ram: "8GB" },
    { id: 2, name: "ASUS Vivobook", category: "laptop", price: 55000, stock: 5, ram: "16GB" },
    { id: 3, name: "MacBook Air", category: "laptop", price: 90000, stock: 3, ram: "16GB" },
    { id: 4, name: "Dell Inspiron", category: "laptop", price: 60000, stock: 0, ram: "16GB" },
    { id: 5, name: "Logitech Mouse", category: "accessories", price: 1500, stock: 20 },
    { id: 6, name: "Mechanical Keyboard", category: "accessories", price: 3500, stock: 12 },
];

function normalize(value: string): string {
    return value.trim().toLowerCase().replace(/\s+/g, " ");
}

export function searchProduct(productName: string): Product | null {
    const normalized = normalize(productName);
    return (
        products.find((product) => normalize(product.name) === normalized) ??
        null
    );
}

export function parseRamGB(ram?: string): number | null {
    if (!ram) return null;
    const match = ram.match(/(\d+)/);
    return match ? Number(match[1]) : null;
}

export interface FilterProductsInput {
    category: string;
    maxPrice?: number;
    minRamGB?: number;
}

export function filterProducts({
    category,
    maxPrice,
    minRamGB,
}: FilterProductsInput): Product[] {
    return products.filter((product) => {
        if (normalize(product.category) !== normalize(category)) return false;
        // Inclusive budget: price equal to maxPrice still matches.
        if (maxPrice !== undefined && product.price > maxPrice) return false;
        if (minRamGB !== undefined) {
            const ram = parseRamGB(product.ram);
            if (ram === null || ram < minRamGB) return false;
        }
        return true;
    });
}

export interface StockResult {
    product: Product;
    inStock: boolean;
}

export function checkStock(productName: string): StockResult | null {
    const product = searchProduct(productName);
    if (!product) return null;
    return { product, inStock: product.stock > 0 };
}

export interface CombinedPriceItem {
    product: Product;
    quantity: number;
    lineTotal: number;
}

export interface CombinedPriceResult {
    items: CombinedPriceItem[];
    missing: string[];
    total: number;
    budget?: number;
    withinBudget?: boolean;
    exceedsBy?: number;
}

export function calculateCombinedPrice(
    productNames: string[],
    budget?: number,
    quantities?: number[]
): CombinedPriceResult {
    const items: CombinedPriceItem[] = [];
    const missing: string[] = [];

    productNames.forEach((name, index) => {
        const product = searchProduct(name);
        if (!product) {
            missing.push(name);
            return;
        }
        const rawQuantity = quantities?.[index] ?? 1;
        const quantity =
            Number.isInteger(rawQuantity) && rawQuantity > 0 ? rawQuantity : 1;
        items.push({
            product,
            quantity,
            lineTotal: product.price * quantity,
        });
    });

    const total = items.reduce((sum, item) => sum + item.lineTotal, 0);
    const result: CombinedPriceResult = { items, missing, total };

    if (budget !== undefined) {
        result.budget = budget;
        result.withinBudget = total <= budget;
        result.exceedsBy = Math.max(0, total - budget);
    }

    return result;
}
