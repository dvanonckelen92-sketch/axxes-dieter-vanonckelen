import { BaseItemUpdater} from "./base-item-updater"

export class NormalItemUpdater extends BaseItemUpdater {

    update(): void {
        this.item.sellIn--;
        this.item.quality -= this.item.sellIn < 0 ? 2 : 1;
        this.clampQuality();
    }
}