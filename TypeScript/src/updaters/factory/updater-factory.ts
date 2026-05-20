import { ITEM_NAMES } from "../../constants/constants";
import { Item } from "../../item";
import { BackstagePassUpdater } from "../backstage-pass-updater";
import { BaseItemUpdater } from "../base-item-updater";
import { GoodWineUpdater } from "../good-wine-updater";
import { LegendaryItemUpdater } from "../legendary-item-updater";
import { NormalItemUpdater } from "../normal-item-updater";
import { SmellyItemUpdater } from "../smelly-item-updater";

export function createUpdater(item: Item): BaseItemUpdater {
    switch (item.name) {
        case ITEM_NAMES.GOOD_WINE:
            return new GoodWineUpdater(item);
        case ITEM_NAMES.BACKSTAGE_REFACTOR:
        case ITEM_NAMES.BACKSTAGE_HAXX:
            return new BackstagePassUpdater(item);
        case ITEM_NAMES.B_DAWG:
            return new LegendaryItemUpdater(item);
        default:
            if (ITEM_NAMES.SMELLY.includes(item.name)) {
                return new SmellyItemUpdater(item);
            }
            return new NormalItemUpdater(item);
    }
}