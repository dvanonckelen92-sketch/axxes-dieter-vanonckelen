import { BaseItemUpdater } from "./base-item-updater";

export class SmellyItemUpdater extends BaseItemUpdater {
    update(): void {
        this.item.sellIn--;
        this.item.quality -= this.item.sellIn < 0 ? 4 : 2;
        this.clampQuality();
    }
}