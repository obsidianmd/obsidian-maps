import { Component, FloatingButtonGroup, Menu, setIcon } from 'obsidian';
import { IControl } from 'maplibre-gl';
import { TileSet } from '../../settings';
import { hasFloatingButtons } from './floating';

export class BackgroundSwitcherControl implements IControl {
	private owner: Component;
	private containerEl: HTMLElement | null = null;
	private group: FloatingButtonGroup | null = null;
	private tileSets: TileSet[];
	private onSwitch: (tileSetId: string) => void;
	private currentTileSetId: string;

	constructor(
		owner: Component,
		tileSets: TileSet[],
		currentTileSetId: string,
		onSwitch: (tileSetId: string) => void
	) {
		this.owner = owner;
		this.tileSets = tileSets;
		this.currentTileSetId = currentTileSetId;
		this.onSwitch = onSwitch;
	}

	onAdd(): HTMLElement {
		if (hasFloatingButtons) {
			this.containerEl = createDiv('maplibregl-ctrl');
			this.group = new FloatingButtonGroup(this.containerEl);
			this.group.addMenuButton('layers', 'Switch background', (menu) => {
				this.populateMenu(menu);
			});
			this.owner.addChild(this.group);
			return this.containerEl;
		}

		this.containerEl = createDiv('maplibregl-ctrl maplibregl-ctrl-group canvas-control-group mod-raised');
		const button = this.containerEl.createDiv({
			cls: 'canvas-control-item',
			attr: { 'aria-label': 'Switch background' }
		});
		setIcon(button, 'layers');

		button.addEventListener('click', (evt) => {
			evt.stopPropagation();
			const menu = new Menu();
			this.populateMenu(menu);
			menu.showAtMouseEvent(evt);
		});

		return this.containerEl;
	}

	private populateMenu(menu: Menu): void {
		for (const tileSet of this.tileSets) {
			menu.addItem((item) => {
				item
					.setTitle(tileSet.name)
					.setChecked(this.currentTileSetId === tileSet.id)
					.onClick(() => {
						this.currentTileSetId = tileSet.id;
						this.onSwitch(tileSet.id);
					});
			});
		}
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

