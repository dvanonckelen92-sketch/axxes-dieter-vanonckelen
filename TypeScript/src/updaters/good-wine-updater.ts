import { BaseItemUpdater } from "./base-item-updater";

export class GoodWineUpdater extends BaseItemUpdater {
    update() {
        this.item.sellIn--;

        this.item.quality += 1;

        this.clampQuality();
    }
}