const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']

// "Nov 2018", "June 2025", "November 2019" -> sortable number; undated -> null
// A bare year ("2021") counts as December, like year-only dates in latestWork.
export function dateValue(issued) {
    if (!issued) return null
    const words = issued.trim().split(/\s+/)
    const [month, year] = words.length === 1 && /^\d{4}$/.test(words[0]) ? ['dec', words[0]] : words
    const m = MONTHS.indexOf((month || '').slice(0, 3).toLowerCase())
    const y = parseInt(year, 10)
    if (Number.isNaN(y)) return null
    return y * 12 + (m === -1 ? 0 : m)
}

// Undated items always sort last; ties fall back to title.
export function byDate(direction) {
    return (a, b) => {
        const da = dateValue(a.issued)
        const db = dateValue(b.issued)
        if (da === null && db === null) return a.title.localeCompare(b.title)
        if (da === null) return 1
        if (db === null) return -1
        return direction * (da - db) || a.title.localeCompare(b.title)
    }
}

export const newestFirst = byDate(-1)
