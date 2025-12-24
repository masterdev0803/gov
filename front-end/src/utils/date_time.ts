import { TFunction } from "i18next";

export const summarizeDate = (date_str: string, t: TFunction<"translation", undefined>): string => {
    const date = new Date(date_str);
    const beforeDate = new Date(date.getFullYear(), date.getMonth(), date.getDate())

    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const diffMiliseconds = today.getTime() - beforeDate.getTime();

    const dateStr = summarizeDateStr(diffMiliseconds, t);

    return dateStr
}

export const summarizeDateStr = (diffMiliseconds: number, t: TFunction<"translation", undefined>): string => {
    let dateStr = t("unknown_date");
    if (diffMiliseconds >= 0) {
        diffMiliseconds = Math.floor(Math.abs(diffMiliseconds));
        if (diffMiliseconds < 1000) {
            dateStr = t("past_milis", { diff: diffMiliseconds })
        } else {
            const diffSeconds = Math.floor(diffMiliseconds / 1000);
            if (diffSeconds < 60) {
                dateStr = t("past_seconds", { diff: diffSeconds })
            } else {
                const diffMinutes = Math.floor(diffSeconds / 60);
                if (diffMinutes < 60) {
                    dateStr = t("past_minutes", { diff: diffMinutes })
                } else {
                    const diffHours = Math.floor(diffMinutes / 60);
                    if (diffHours < 24) {
                        dateStr = t("past_hours", { diff: diffHours })
                    } else {
                        const diffDays = Math.floor(diffHours / 24);
                        if (diffDays < 30) {
                            dateStr = t("past_days", { diff: diffDays })
                        } else {
                            const diffMonth = Math.floor(diffDays / 30);
                            if (diffMonth < 12) {
                                dateStr = t("past_months", { diff: diffMonth })
                            } else {
                                const diffYear = Math.floor(diffMonth / 12);
                                dateStr = t("past_years", { diff: diffYear })
                            }
                        }
                    }
                }
            }
        }
    } else {
        diffMiliseconds = Math.floor(Math.abs(diffMiliseconds));
        if (diffMiliseconds < 1000) {
            dateStr = t("in_milis", { diff: diffMiliseconds })
        } else {
            const diffSeconds = Math.floor(diffMiliseconds / 1000);
            if (diffSeconds < 60) {
                dateStr = t("in_seconds", { diff: diffSeconds })
            } else {
                const diffMinutes = Math.floor(diffSeconds / 60);
                if (diffMinutes < 60) {
                    dateStr = t("in_minutes", { diff: diffMinutes })
                } else {
                    const diffHours = Math.floor(diffMinutes / 60);
                    if (diffHours < 24) {
                        dateStr = t("in_hours", { diff: diffHours })
                    } else {
                        const diffDays = Math.floor(diffHours / 24);
                        if (diffDays < 30) {
                            dateStr = t("in_days", { diff: diffDays })
                        } else {
                            const diffMonth = Math.floor(diffDays / 30);
                            if (diffMonth < 12) {
                                dateStr = t("in_months", { diff: diffMonth })
                            } else {
                                const diffYear = Math.floor(diffMonth / 12);
                                dateStr = t("in_years", { diff: diffYear })
                            }
                        }
                    }
                }
            }
        }
    }
    return dateStr
}