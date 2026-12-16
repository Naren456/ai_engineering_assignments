import { tool } from "langchain";
import { z } from "zod";
import {
    addExpense,
    getBudgetStatus,
    getCategoryTotal,
    getExpenseBreakdown,
    getTotalExpenses,
} from "../data/expenses.js";

export const getTotalExpensesTool = tool(
    () => {
        console.log("[tool] get_total_expenses");
        return JSON.stringify({
            currency: "INR",
            totalExpenses: getTotalExpenses(),
        });
    },
    {
        name: "get_total_expenses",
        description:
            "Get the total amount spent across all categories this month, in INR. Use for 'how much have I spent overall' questions.",
        schema: z.object({}),
    }
);

export const getCategoryExpensesTool = tool(
    ({ category }) => {
        console.log(`[tool] get_category_expenses category=${category}`);
        const total = getCategoryTotal(category);

        if (total === null) {
            return JSON.stringify({
                found: false,
                category: category.trim().toLowerCase(),
                message: `No recorded expenses for category "${category}".`,
            });
        }

        return JSON.stringify({
            found: true,
            category: category.trim().toLowerCase(),
            total,
            currency: "INR",
        });
    },
    {
        name: "get_category_expenses",
        description:
            "Get total spending for one category this month, in INR. Use for 'how much did I spend on food/travel/...' questions.",
        schema: z.object({
            category: z
                .string()
                .describe(
                    "Expense category name, e.g. food, travel, shopping, entertainment, utilities"
                ),
        }),
    }
);

export const getExpenseBreakdownTool = tool(
    () => {
        console.log("[tool] get_expense_breakdown");
        return JSON.stringify({
            currency: "INR",
            breakdown: getExpenseBreakdown(),
        });
    },
    {
        name: "get_expense_breakdown",
        description:
            "Get spending grouped by category (INR totals per category). Use for highest-category questions and grounded saving suggestions.",
        schema: z.object({}),
    }
);

export const getBudgetStatusTool = tool(
    ({ proposedAmount }) => {
        console.log(
            `[tool] get_budget_status proposedAmount=${proposedAmount ?? "none"}`
        );
        return JSON.stringify({
            currency: "INR",
            ...getBudgetStatus(proposedAmount),
        });
    },
    {
        name: "get_budget_status",
        description:
            "Get the monthly budget, total spent, and remaining balance (INR). Optionally pass proposedAmount (INR) to check whether an extra spend fits the remaining budget and by how much it exceeds it.",
        schema: z.object({
            proposedAmount: z
                .number()
                .nonnegative()
                .describe("Optional proposed extra spend in INR to check against the remaining budget")
                .optional(),
        }),
    }
);

// Bonus tool. Requires explicit user authorization in application logic
// (not just model instructions) before it may modify the in-memory data.
export const addExpenseTool = tool(
    ({ category, amount, authorized }) => {
        console.log(
            `[tool] add_expense category=${category} amount=${amount} authorized=${authorized}`
        );

        if (!authorized) {
            return JSON.stringify({
                added: false,
                message:
                    "Not authorized: explicit user authorization is required before modifying expenses.",
            });
        }

        const expense = addExpense(category, amount);
        const status = getBudgetStatus();

        return JSON.stringify({
            added: true,
            expense,
            totalExpenses: status.totalExpenses,
            remainingBudget: status.remainingBudget,
            note: "In-memory only — this change resets when the server restarts.",
        });
    },
    {
        name: "add_expense",
        description:
            "Add a new expense (INR) to this month's records. Only call this when the user explicitly asks to add or record an expense, and set authorized=true only when that explicit request is present in the conversation.",
        schema: z.object({
            category: z
                .string()
                .min(1)
                .describe("Expense category, e.g. food, travel, shopping"),
            amount: z
                .number()
                .positive()
                .finite()
                .describe("Amount spent, in INR, must be a positive number"),
            authorized: z
                .boolean()
                .describe(
                    "True only if the user explicitly asked to add/record this expense"
                ),
        }),
    }
);
