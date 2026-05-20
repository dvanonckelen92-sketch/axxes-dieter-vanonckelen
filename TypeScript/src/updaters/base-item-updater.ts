import { QUALITY } from '../constants/constants';
import { Item } from '../item';


// Shared logic so prefer abstract class, with an interface you have duplicate implementations for the same clampQuality
export abstract class BaseItemUpdater {
    constructor(protected item: Item) { }

    abstract update(): void;

    // Protected, subclasses can only access this method
    // MIN --> O
    // MAX --> 50
    protected clampQuality() {
        this.item.quality = Math.min(QUALITY.MAX, Math.max(QUALITY.MIN, this.item.quality));
    }
}