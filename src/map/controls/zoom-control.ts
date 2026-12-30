import { Component, FloatingButtonGroup, setIcon } from 'obsidian';
import { IControl, Map } from 'maplibre-gl';
import { hasFloatingButtons } from './floating';

export class CustomZoomControl implements IControl {
	private owner: Component;
	private containerEl: HTMLElement | null = null;
	private group: FloatingButtonGroup | null = null;

	constructor(owner: Component) {
		this.owner = owner;
	}

	onAdd(map: Map): HTMLElement {
		if (hasFloatingButtons) {
			this.containerEl = createDiv('maplibregl-ctrl');
			this.group = new FloatingButtonGroup(this.containerEl);
			this.group.addButton('plus', 'Zoom in', () => map.zoomIn());
			this.group.addButton('minus', 'Zoom out', () => map.zoomOut());
			this.owner.addChild(this.group);
			return this.containerEl;
		}

		this.containerEl = createDiv('maplibregl-ctrl maplibregl-ctrl-group canvas-control-group mod-raised');

		const zoomInButton = this.containerEl.createDiv({
			cls: 'maplibregl-ctrl-zoom-in canvas-control-item',
			attr: { 'aria-label': 'Zoom in' }
		});
		setIcon(zoomInButton, 'plus');

		zoomInButton.addEventListener('click', () => {
			map.zoomIn();
		});

		const zoomOutButton = this.containerEl.createDiv({
			cls: 'maplibregl-ctrl-zoom-out canvas-control-item',
			attr: { 'aria-label': 'Zoom out' }
		});
		setIcon(zoomOutButton, 'minus');

		zoomOutButton.addEventListener('click', () => {
			map.zoomOut();
		});

		return this.containerEl;
	}

	onRemove(): void {
		if (this.group) {
			this.owner.removeChild(this.group);
			this.group = null;
		}
		this.containerEl?.detach();
		this.containerEl = null;
	}
}

