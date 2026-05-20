import { QUALITY } from "../constants/constants";
import { BaseItemUpdater } from "./base-item-updater";

export class LegendaryItemUpdater extends BaseItemUpdater {
    update(): void {
        this.item.quality = QUALITY.LEGENDARY;
    }

    // Override for LegendaryItems, Quality is fixed for Legendary != not a calculation
    protected clampQuality(): void {
        this.item.quality = QUALITY.LEGENDARY;
    }
}