
export const parseDateToEN_USString = (date: Date): string => {
    return date.toLocaleDateString('en-us', { month: "2-digit", day: "2-digit", year: "numeric" });
}

export const parseDateToEN_CAString = (date: Date): string => {
    return date.toLocaleDateString('en-CA', { month: "2-digit", day: "2-digit", year: "numeric" });
}