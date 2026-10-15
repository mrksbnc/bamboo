/**
 * Local-time date helpers for the calendar components.
 *
 * Calendar days are local dates. Never derive a day key from `toISOString()`: it converts to UTC,
 * so in time zones ahead of UTC the local midnight of a day falls on the previous UTC day.
 */

/** Returns the local midnight of `date`. */
export function startOfDay(date: Date): Date {
	return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

/** Returns the first day of the month of `date`, at local midnight. */
export function startOfMonth(date: Date): Date {
	return new Date(date.getFullYear(), date.getMonth(), 1);
}

/** Returns `date` moved by `days` calendar days, at local midnight. */
export function addDays(date: Date, days: number): Date {
	return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

/** Returns `true` if both dates fall on the same local calendar day. */
export function isSameDay(first: Date, second: Date): boolean {
	return (
		first.getFullYear() === second.getFullYear() &&
		first.getMonth() === second.getMonth() &&
		first.getDate() === second.getDate()
	);
}

/** Returns the local calendar day of `date` as `YYYY-MM-DD`. */
export function dateKey(date: Date): string {
	const year = String(date.getFullYear()).padStart(4, '0');
	const month = String(date.getMonth() + 1).padStart(2, '0');
	const day = String(date.getDate()).padStart(2, '0');
	return `${year}-${month}-${day}`;
}
