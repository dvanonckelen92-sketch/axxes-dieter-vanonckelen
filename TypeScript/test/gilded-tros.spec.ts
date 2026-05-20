import { Item } from '../src/item';
import { GildedTros } from '../src/gilded-tros';

describe('Normal items', () => {
    it('verlaagt quality voor de sell by date', () => {
        const app = new GildedTros([new Item('foo', 10, 20)]);
        app.updateQuality();
        expect(app.items[0].quality).toBe(19);
    });

    it('verlaagt sellIn elke dag', () => {
        const app = new GildedTros([new Item('foo', 10, 20)]);
        app.updateQuality();
        expect(app.items[0].sellIn).toBe(9);
    });

    it('verlaagt quality 2x zo snel na de sell by date', () => {
        const app = new GildedTros([new Item('foo', -1, 20)]);
        app.updateQuality();
        expect(app.items[0].quality).toBe(18);
    });

    it('quality daalt nooit onder 0', () => {
        const app = new GildedTros([new Item('foo', 5, 0)]);
        app.updateQuality();
        expect(app.items[0].quality).toBe(0);
    });

    it('quality daalt nooit onder 0 na de sell by date', () => {
        const app = new GildedTros([new Item('foo', -1, 1)]);
        app.updateQuality();
        expect(app.items[0].quality).toBe(0);
    });
});

describe('Good Wine', () => {
    it('stijgt in quality naarmate het ouder wordt', () => {
        const app = new GildedTros([new Item('Good Wine', 10, 20)]);
        app.updateQuality();
        expect(app.items[0].quality).toBe(21);
    });

    it('quality stijgt nooit boven 50', () => {
        const app = new GildedTros([new Item('Good Wine', 10, 50)]);
        app.updateQuality();
        expect(app.items[0].quality).toBe(50);
    });

    it('quality stijgt nooit boven 50 na de sell by date', () => {
        const app = new GildedTros([new Item('Good Wine', -1, 49)]);
        app.updateQuality();
        expect(app.items[0].quality).toBe(50);
    });
});

describe('B-DAWG Keychain', () => {
    it('quality blijft altijd 80', () => {
        const app = new GildedTros([new Item('B-DAWG Keychain', 10, 80)]);
        app.updateQuality();
        expect(app.items[0].quality).toBe(80);
    });

    it('sellIn verandert niet', () => {
        const app = new GildedTros([new Item('B-DAWG Keychain', 10, 80)]);
        app.updateQuality();
        expect(app.items[0].sellIn).toBe(10);
    });

    it('corrigeert quality naar 80 als die verkeerd is', () => {
        const app = new GildedTros([new Item('B-DAWG Keychain', 10, 50)]);
        app.updateQuality();
        expect(app.items[0].quality).toBe(80);
    });
});

describe('Backstage passes', () => {
    it('quality +1 bij meer dan 10 dagen (Re:Factor)', () => {
        const app = new GildedTros([new Item('Backstage passes for Re:Factor', 15, 20)]);
        app.updateQuality();
        expect(app.items[0].quality).toBe(21);
    });

    it('quality +2 bij exact 10 dagen (Re:Factor)', () => {
        const app = new GildedTros([new Item('Backstage passes for Re:Factor', 10, 20)]);
        app.updateQuality();
        expect(app.items[0].quality).toBe(22);
    });

    it('quality +3 bij exact 5 dagen (Re:Factor)', () => {
        const app = new GildedTros([new Item('Backstage passes for Re:Factor', 5, 20)]);
        app.updateQuality();
        expect(app.items[0].quality).toBe(23);
    });

    it('quality wordt 0 na het concert (Re:Factor)', () => {
        const app = new GildedTros([new Item('Backstage passes for Re:Factor', 0, 20)]);
        app.updateQuality();
        expect(app.items[0].quality).toBe(0);
    });

    it('quality +1 bij meer dan 10 dagen (HAXX)', () => {
        const app = new GildedTros([new Item('Backstage passes for HAXX', 15, 20)]);
        app.updateQuality();
        expect(app.items[0].quality).toBe(21);
    });

    it('quality +2 bij exact 10 dagen (HAXX)', () => {
        const app = new GildedTros([new Item('Backstage passes for HAXX', 10, 20)]);
        app.updateQuality();
        expect(app.items[0].quality).toBe(22);
    });

    it('quality +3 bij exact 5 dagen (HAXX)', () => {
        const app = new GildedTros([new Item('Backstage passes for HAXX', 5, 20)]);
        app.updateQuality();
        expect(app.items[0].quality).toBe(23);
    });

    it('quality wordt 0 na het concert (HAXX)', () => {
        const app = new GildedTros([new Item('Backstage passes for HAXX', 0, 20)]);
        app.updateQuality();
        expect(app.items[0].quality).toBe(0);
    });

    it('quality stijgt nooit boven 50', () => {
        const app = new GildedTros([new Item('Backstage passes for Re:Factor', 5, 49)]);
        app.updateQuality();
        expect(app.items[0].quality).toBe(50);
    });
});

describe('Smelly items', () => {
    it('quality daalt 2x zo snel voor de sell by date (Duplicate Code)', () => {
        const app = new GildedTros([new Item('Duplicate Code', 10, 20)]);
        app.updateQuality();
        expect(app.items[0].quality).toBe(18);
    });

    it('quality daalt 2x zo snel voor de sell by date (Long Methods)', () => {
        const app = new GildedTros([new Item('Long Methods', 10, 20)]);
        app.updateQuality();
        expect(app.items[0].quality).toBe(18);
    });

    it('quality daalt 2x zo snel voor de sell by date (Ugly Variable Names)', () => {
        const app = new GildedTros([new Item('Ugly Variable Names', 10, 20)]);
        app.updateQuality();
        expect(app.items[0].quality).toBe(18);
    });

    it('quality daalt 4x zo snel na de sell by date', () => {
        const app = new GildedTros([new Item('Duplicate Code', -1, 20)]);
        app.updateQuality();
        expect(app.items[0].quality).toBe(16);
    });

    it('quality daalt nooit onder 0', () => {
        const app = new GildedTros([new Item('Duplicate Code', 5, 1)]);
        app.updateQuality();
        expect(app.items[0].quality).toBe(0);
    });
});