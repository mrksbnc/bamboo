import { describe, expect, it } from 'vitest';
import { effectScope, nextTick, ref } from 'vue';
import { useFlip } from '#/composables/internal/use-flip.js';

/** Creates a trigger with the given box, and content of 200 by 300 pixels. */
async function flip(box: { top: number; left: number }, align: 'start' | 'end', direction = 'ltr') {
	const trigger = document.createElement('button');
	trigger.style.direction = direction;
	trigger.getBoundingClientRect = () => new DOMRect(box.left, box.top, 100, 36);
	const content = document.createElement('div');
	Object.defineProperty(content, 'offsetWidth', { value: 200 });
	Object.defineProperty(content, 'offsetHeight', { value: 300 });
	document.body.append(trigger, content);
	const open = ref(false);
	const scope = effectScope();
	const result = scope.run(() => useFlip({ open, trigger, content, align }))!;
	open.value = true;
	await nextTick();
	await nextTick();
	scope.stop();
	return { side: result.side.value, align: result.align.value };
}

describe('useFlip', () => {
	it('keeps the preferred position if the content fits', async () => {
		expect(await flip({ top: 10, left: 400 }, 'end')).toEqual({ side: 'bottom', align: 'end' });
	});

	it('opens to the top if only the top has room', async () => {
		expect((await flip({ top: 700, left: 400 }, 'end')).side).toBe('top');
	});

	it('stays below if neither side has room', async () => {
		const height = window.innerHeight;
		window.innerHeight = 320;
		expect((await flip({ top: 100, left: 400 }, 'end')).side).toBe('bottom');
		window.innerHeight = height;
	});

	it('aligns with the other edge if the content leaves the viewport', async () => {
		expect((await flip({ top: 10, left: 0 }, 'end')).align).toBe('start');
		expect((await flip({ top: 10, left: 920 }, 'start')).align).toBe('end');
	});

	it('mirrors the edges in right-to-left text', async () => {
		expect((await flip({ top: 10, left: 0 }, 'start', 'rtl')).align).toBe('end');
	});
});
