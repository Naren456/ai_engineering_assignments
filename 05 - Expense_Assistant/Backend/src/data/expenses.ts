export interface Expense {
    id: number;
    category: string;
    amount: number;
}

// Starter data for the assignment (one simulated month, amounts in INR).
// In-memory only: changes made through add_expense reset on server restart.
export const expenses: Expense[] = [
    { id: 1, category: "food", amount: 450 },
    { id: 2, category: "travel", amount: 1200 },
    { id: 3, category: "shopping", amount: 2500 },
    { id: 4, category: "food", amount: 800 },
    { id: 5, category: "entertainment", amount: 1500 },
    { id: 6, category: "travel", amount: 600 },
    { id: 7, category: "food", amount: 950 },
    { id: 8, category: "shopping", amount: 3000 },
    { id: 9, category: "utilities", amount: 1800 },
    { id: 10, category: "entertainment", amount: 700 },
];

export const monthlyBudget = 20000;

export function getTotalExpenses(): number {
    return expenses.reduce((sum, expense) => sum + expense.amount, 0);
}

export function getCategoryTotal(category: string): number | null {
    const normalized = category.trim().toLowerCase();
    const matching = expenses.filter(
        (expense) => expense.category.toLowerCase() === normalized
    );

    if (matching.length === 0) return null;

    return matching.reduce((sum, expense) => sum + expense.amount, 0);
}

export function getExpenseBreakdown(): Record<string, number> {
    return expenses.reduce<Record<string, number>>((breakdown, expense) => {
        breakdown[expense.category] =
            (breakdown[expense.category] ?? 0) + expense.amount;
        return breakdown;
    }, {});
}

export interface BudgetStatus {
    budget: number;
    totalExpenses: number;
    remainingBudget: number;
    proposedAmount?: number;
    remainingAfter?: number;
    exceedsBy?: number;
}

export function getBudgetStatus(proposedAmount?: number): BudgetStatus {
    const totalExpenses = getTotalExpenses();
    const remainingBudget = monthlyBudget - totalExpenses;
    const status: BudgetStatus = {
        budget: monthlyBudget,
        totalExpenses,
        remainingBudget,
    };

    if (proposedAmount !== undefined) {
        status.proposedAmount = proposedAmount;
        status.remainingAfter = remainingBudget - proposedAmount;
        status.exceedsBy = Math.max(0, proposedAmount - remainingBudget);
    }

    return status;
}

export function addExpense(category: string, amount: number): Expense {
    const expense: Expense = {
        id: Math.max(0, ...expenses.map((item) => item.id)) + 1,
        category: category.trim().toLowerCase(),
        amount,
    };
    expenses.push(expense);
    return expense;
}
