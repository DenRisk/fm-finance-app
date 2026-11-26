import {Transaction} from '../types/data'

/**
 * The sample data ends in August 2024. All "this month" and "due soon" logic is measured
 * from the newest transaction, so the app tells the same story whenever it is opened.
 */
export const referenceDate = (transactions: Transaction[]) =>
    new Date(Math.max(...transactions.map(t => new Date(t.date).getTime())));

const sameMonth = (a: Date, b: Date) =>
    a.getUTCFullYear() === b.getUTCFullYear() && a.getUTCMonth() === b.getUTCMonth();

const byNewest = (a: Transaction, b: Transaction) => new Date(b.date).getTime() - new Date(a.date).getTime();

/** Money spent in a category during the reference month. */
export const spentInCategory = (category: string, transactions: Transaction[]) => {
    const ref = referenceDate(transactions);
    return transactions
        .filter(t => t.category === category && t.amount < 0 && sameMonth(new Date(t.date), ref))
        .reduce((sum, t) => sum - t.amount, 0);
};

export const latestInCategory = (category: string, transactions: Transaction[], count = 3) =>
    transactions.filter(t => t.category === category).sort(byNewest).slice(0, count);

export const categories = (transactions: Transaction[]) =>
    [...new Set(transactions.map(t => t.category))].sort();

export type BillStatus = 'paid' | 'soon' | 'upcoming';

export type Bill = {
    name: string;
    avatar: string;
    amount: number;
    dueDay: number;
    status: BillStatus;
    lastPaid: string;
};

const DUE_SOON_DAYS = 5;

/** One entry per recurring payee, using its newest payment for amount and due day. */
export const recurringBills = (transactions: Transaction[]): Bill[] => {
    const ref = referenceDate(transactions);
    const latest = new Map<string, Transaction>();
    for (const t of transactions.filter(t => t.recurring).sort(byNewest)) {
        if (!latest.has(t.name)) latest.set(t.name, t);
    }

    return [...latest.values()].map(t => {
        const date = new Date(t.date);
        const dueDay = date.getUTCDate();
        const daysUntilDue = dueDay - ref.getUTCDate();
        const status: BillStatus = sameMonth(date, ref)
            ? 'paid'
            : daysUntilDue > 0 && daysUntilDue <= DUE_SOON_DAYS
                ? 'soon'
                : 'upcoming';
        return {name: t.name, avatar: t.avatar, amount: Math.abs(t.amount), dueDay, status, lastPaid: t.date};
    });
};

export const billSummary = (bills: Bill[]) => {
    const total = (list: Bill[]) => list.reduce((sum, b) => sum + b.amount, 0);
    const paid = bills.filter(b => b.status === 'paid');
    const upcoming = bills.filter(b => b.status !== 'paid');
    const soon = bills.filter(b => b.status === 'soon');
    return {
        total: total(bills),
        paid: {count: paid.length, amount: total(paid)},
        upcoming: {count: upcoming.length, amount: total(upcoming)},
        soon: {count: soon.length, amount: total(soon)},
    };
};

export type SortId = 'latest' | 'oldest' | 'az' | 'za' | 'highest' | 'lowest';

export const sortOptions: { id: SortId; label: string }[] = [
    {id: 'latest', label: 'Latest'},
    {id: 'oldest', label: 'Oldest'},
    {id: 'az', label: 'A to Z'},
    {id: 'za', label: 'Z to A'},
    {id: 'highest', label: 'Highest'},
    {id: 'lowest', label: 'Lowest'},
];

/** Sorts anything with a name, an amount and a date-like key. */
export const sortBy = <T, >(list: T[], sort: SortId, get: { name: (x: T) => string; amount: (x: T) => number; time: (x: T) => number }) => {
    const copy = [...list];
    const compare: Record<SortId, (a: T, b: T) => number> = {
        latest: (a, b) => get.time(b) - get.time(a),
        oldest: (a, b) => get.time(a) - get.time(b),
        az: (a, b) => get.name(a).localeCompare(get.name(b)),
        za: (a, b) => get.name(b).localeCompare(get.name(a)),
        highest: (a, b) => get.amount(b) - get.amount(a),
        lowest: (a, b) => get.amount(a) - get.amount(b),
    };
    return copy.sort(compare[sort]);
};

export const themes = [
    {color: '#277C78', name: 'Green'},
    {color: '#F2CDAC', name: 'Yellow'},
    {color: '#82C9D7', name: 'Cyan'},
    {color: '#626070', name: 'Navy'},
    {color: '#C94736', name: 'Red'},
    {color: '#826CB0', name: 'Purple'},
    {color: '#AF81BA', name: 'Pink'},
    {color: '#597C7C', name: 'Turquoise'},
    {color: '#93674F', name: 'Brown'},
    {color: '#934F6F', name: 'Magenta'},
    {color: '#3F82B2', name: 'Blue'},
    {color: '#97A0AC', name: 'Navy Grey'},
    {color: '#7F9161', name: 'Army Green'},
    {color: '#CAB361', name: 'Gold'},
    {color: '#BE6C49', name: 'Orange'},
];
