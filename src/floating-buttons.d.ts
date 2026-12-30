import 'obsidian';

declare module 'obsidian' {
	/** A group of buttons that floats over a view's content. Since 1.17.0. */
	export class FloatingButtonGroup extends Component {
		containerEl: HTMLElement;
		constructor(parentEl: HTMLElement);
		addButton(icon: IconName, tooltip: string, callback: () => any): FloatingButton;
		addMenuButton(icon: IconName, tooltip: string, onMenu: (menu: Menu) => any): FloatingButton;
	}
	export class FloatingButton {
		buttonEl: HTMLButtonElement;
		setIcon(icon: IconName): this;
		setTooltip(tooltip: string): this;
		setActive(active: boolean): this;
		setDisabled(disabled: boolean): this;
		remove(): void;
	}
}
