import { Item } from './item';
import { createUpdater } from './updaters/factory/updater-factory';

export class GildedTros {

    constructor(public items: Array<Item>) {

    }
    
    public updateQuality(): void {
        for (const item of this.items) {
            createUpdater(item).update();
        }
    }
}

