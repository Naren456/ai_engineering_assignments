import { tool } from "langchain";
import { z } from "zod";
import {
    calculateCombinedPrice,
    checkStock,
    filterProducts,
    searchProduct,
} from "../data/products.js";

export const searchProductTool = tool(
    ({ productName }) => {
        console.log(`[tool] search_product productName=${productName}`);
        const product = searchProduct(productName);

        return JSON.stringify(
            product
                ? { found: true, product }
                : {
                      found: false,
                      message: `No product named "${productName}" in the store catalogue.`,
                  }
        );
    },
    {
        name: "search_product",
        description:
            "Look up one product by its exact name in the internal store catalogue (price, stock, specs). Use for exact product price/name questions.",
        schema: z.object({
            productName: z
                .string()
                .min(1)
                .describe("Exact product name, e.g. MacBook Air, ASUS Vivobook"),
        }),
    }
);

export const filterProductsTool = tool(
    ({ category, maxPrice, minRamGB }) => {
        console.log(
            `[tool] filter_products category=${category} maxPrice=${maxPrice ?? "none"} minRamGB=${minRamGB ?? "none"}`
        );
        const matches = filterProducts({ category, maxPrice, minRamGB });

        return JSON.stringify({ count: matches.length, products: matches });
    },
    {
        name: "filter_products",
        description:
            "Filter the internal store catalogue by category, optional maximum price (INR, inclusive) and optional minimum RAM (GB). Returns matching products including their stock levels. Use for budget/category/RAM recommendation questions.",
        schema: z.object({
            category: z
                .string()
                .min(1)
                .describe("Product category, e.g. laptop, accessories"),
            maxPrice: z
                .number()
                .nonnegative()
                .describe("Maximum price in INR (inclusive)")
                .optional(),
            minRamGB: z
                .number()
                .positive()
                .describe("Minimum RAM required, in GB")
                .optional(),
        }),
    }
);

export const checkStockTool = tool(
    ({ productName }) => {
        console.log(`[tool] check_stock productName=${productName}`);
        const result = checkStock(productName);

        return JSON.stringify(
            result
                ? { found: true, ...result }
                : {
                      found: false,
                      message: `No product named "${productName}" in the store catalogue.`,
                  }
        );
    },
    {
        name: "check_stock",
        description:
            "Check whether one named product is in stock in the internal store catalogue, and how many units there are.",
        schema: z.object({
            productName: z
                .string()
                .min(1)
                .describe("Exact product name to check stock for, e.g. Dell Inspiron"),
        }),
    }
);

// Bonus tool: combined price of several selected products vs a budget.
export const calculateCombinedPriceTool = tool(
    ({ productNames, budget, quantities }) => {
        console.log(
            `[tool] calculate_combined_price products=${productNames.join(",")} quantities=${quantities?.join(",") ?? "1 each"} budget=${budget ?? "none"}`
        );

        if (quantities !== undefined && quantities.length !== productNames.length) {
            return JSON.stringify({
                error: "quantities must have the same length as productNames.",
            });
        }

        return JSON.stringify(
            calculateCombinedPrice(productNames, budget, quantities)
        );
    },
    {
        name: "calculate_combined_price",
        description:
            "Calculate the combined store price (INR) of multiple selected products, optionally compared against a total budget. Use for bundle/laptop-plus-accessories questions instead of doing arithmetic yourself.",
        schema: z.object({
            productNames: z
                .array(z.string().min(1))
                .min(1)
                .describe("Exact product names to total up"),
            budget: z
                .number()
                .nonnegative()
                .describe("Optional total budget in INR to compare against")
                .optional(),
            quantities: z
                .array(z.number().int().positive())
                .optional()
                .describe(
                    "Optional quantity per product, in the same order as productNames. Defaults to 1 each."
                ),
        }),
    }
);
