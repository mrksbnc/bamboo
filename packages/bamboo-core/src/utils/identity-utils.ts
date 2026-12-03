import { getCurrentInstance, useId } from 'vue';

const SUFFIX_LENGTH = 9;

function generateSuffix(): string {
	if (getCurrentInstance()) {
		return useId();
	}
	// A random number can have fewer digits than the suffix.
	return Math.random()
		.toString(36)
		.slice(2, 2 + SUFFIX_LENGTH)
		.padEnd(SUFFIX_LENGTH, '0');
}

export function generateComponentId(descriptor?: string): string {
	return `${descriptor ? descriptor : 'bo-component'}-${generateSuffix()}`;
}

export function generateDataTestId(descriptor?: string): string {
	return `data-testid-${descriptor ? descriptor : 'bo-component'}-${generateSuffix()}`;
}
