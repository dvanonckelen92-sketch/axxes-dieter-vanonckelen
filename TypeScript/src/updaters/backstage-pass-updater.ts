import { BaseItemUpdater } from "./base-item-updater";

export class BackstagePassUpdater extends BaseItemUpdater {
    update() {
        this.item.sellIn--;
        if (this.item.sellIn < 0)        this.item.quality = 0;
        else if (this.item.sellIn < 5)   this.item.quality += 3;
        else if (this.item.sellIn < 10)  this.item.quality += 2;
        else                             this.item.quality += 1;
        this.clampQuality();
    }
}