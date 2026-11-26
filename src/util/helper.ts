const currency = (decimals: number) =>
    new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
    });

/** `$1,234.56` (or `$1,235` without decimals); negative values keep their minus sign. */
export const formatCurrency = (value: number | undefined, useDecimal: boolean = false): string => {
    if (value === undefined) {
        return '';
    }
    return currency(useDecimal ? 2 : 0).format(value);
};

/** Transaction amount with an explicit sign: `+$75.50` or `-$55.50`. */
export const formatSignedAmount = (value: number): string =>
    `${value < 0 ? '-' : '+'}${currency(2).format(Math.abs(value))}`;

export const formatDate = (dateString: string) => {
    const date = new Date(dateString);

    const day = date.getDate();
    const month = date.toLocaleString("en-US", {month: "short"});
    const year = date.getFullYear();

    return `${day} ${month} ${year}`;
}

/** 1st, 2nd, 3rd, 4th … */
export const ordinal = (day: number) => {
    const tens = day % 100;
    const suffixes: Record<number, string> = {1: 'st', 2: 'nd', 3: 'rd'};
    const suffix = tens >= 11 && tens <= 13 ? 'th' : suffixes[day % 10] ?? 'th';
    return `${day}${suffix}`;
}

export const percent = (part: number, whole: number) => (whole > 0 ? Math.min(100, (part / whole) * 100) : 0);
