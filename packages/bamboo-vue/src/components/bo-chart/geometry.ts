export interface Point {
	x: number;
	y: number;
}

export interface Scale {
	min: number;
	max: number;
	ticks: number[];
}

/** Returns a scale that holds every value and zero, with about four steps of a round size. */
export function roundScale(values: number[]): Scale {
	const low = Math.min(0, ...values);
	const top = Math.max(0, ...values);
	const high = top === low ? 1 : top;
	const span = high - low;
	const magnitude = 10 ** Math.floor(Math.log10(span / 4));
	const size = [1, 2, 2.5, 5, 10].find((factor) => factor * magnitude >= span / 4) ?? 10;
	const step = size * magnitude;
	const first = Math.floor(low / step);
	const last = Math.max(Math.ceil(high / step), first + 1);
	const ticks = Array.from({ length: last - first + 1 }, (_, index) =>
		Number(((first + index) * step).toPrecision(12)),
	);
	return { min: ticks[0]!, max: ticks.at(-1)!, ticks };
}

export function linePath(points: Point[]): string {
	return points.map(({ x, y }, index) => `${index === 0 ? 'M' : 'L'} ${x} ${y}`).join(' ');
}

/** A rectangle that has rounded corners at the end that shows the value. */
export function barPath(
	x: number,
	y: number,
	width: number,
	height: number,
	rounded?: 'top' | 'bottom',
): string {
	const radius = rounded ? Math.min(4, width / 2, height) : 0;
	const top = rounded === 'top' ? radius : 0;
	const bottom = rounded === 'bottom' ? radius : 0;
	const right = x + width;
	const end = y + height;
	return [
		`M ${x} ${y + top}`,
		`Q ${x} ${y} ${x + top} ${y}`,
		`H ${right - top}`,
		`Q ${right} ${y} ${right} ${y + top}`,
		`V ${end - bottom}`,
		`Q ${right} ${end} ${right - bottom} ${end}`,
		`H ${x + bottom}`,
		`Q ${x} ${end} ${x} ${end - bottom}`,
		'Z',
	].join(' ');
}

/** A slice of a circle. If `inner` isn't `0`, the slice is a part of a ring. */
export function slicePath(
	center: Point,
	start: number,
	end: number,
	outer: number,
	inner: number,
): string {
	const { x: cx, y: cy } = center;
	if (end - start >= Math.PI * 2 - 0.0001) {
		const ring = (radius: number, sweep: 0 | 1) =>
			`M ${cx} ${cy - radius} A ${radius} ${radius} 0 1 ${sweep} ${cx} ${cy + radius} A ${radius} ${radius} 0 1 ${sweep} ${cx} ${cy - radius}`;
		return inner === 0 ? `${ring(outer, 1)} Z` : `${ring(outer, 1)} ${ring(inner, 0)} Z`;
	}
	const at = (angle: number, radius: number) =>
		`${cx + Math.cos(angle) * radius} ${cy + Math.sin(angle) * radius}`;
	const large = end - start > Math.PI ? 1 : 0;
	const arc = `${at(start, outer)} A ${outer} ${outer} 0 ${large} 1 ${at(end, outer)}`;
	return inner === 0
		? `M ${cx} ${cy} L ${arc} Z`
		: `M ${arc} L ${at(end, inner)} A ${inner} ${inner} 0 ${large} 0 ${at(start, inner)} Z`;
}
