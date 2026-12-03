/**
 * Returns the enabled items of a menu in document order. Items of nested menus aren't included.
 *
 * @param menu - The element with the `menu` role.
 */
export function getMenuItems(menu: HTMLElement | null | undefined): HTMLElement[] {
	if (!menu) {
		return [];
	}
	return [...menu.querySelectorAll<HTMLElement>('[role^="menuitem"]')].filter(
		(item) =>
			item.closest('[role="menu"]') === menu &&
			!item.hasAttribute('disabled') &&
			item.getAttribute('aria-disabled') !== 'true',
	);
}

/**
 * Moves focus between the items of a menu for the Arrow Down, Arrow Up, Home and End keys.
 *
 * @param event - The key event.
 * @param menu - The element with the `menu` role.
 * @returns `true` if the key belongs to the menu. The default action is then prevented.
 */
export function moveMenuFocus(event: KeyboardEvent, menu: HTMLElement | null | undefined): boolean {
	if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
		return false;
	}
	event.preventDefault();
	const items = getMenuItems(menu);
	const current = items.findIndex((item) => item.contains(document.activeElement));
	const last = items.length - 1;
	let next = 0;
	if (event.key === 'End') {
		next = last;
	} else if (event.key === 'ArrowDown') {
		next = current >= last ? 0 : current + 1;
	} else if (event.key === 'ArrowUp') {
		next = current <= 0 ? last : current - 1;
	}
	items[next]?.focus();
	return true;
}
