import { IProduct } from '../../types';
import { EventEmitter } from '../base/Events';
export class Products {
  private cards: IProduct[] = [];
  private card: IProduct | null = null;
  constructor(private events: EventEmitter) {
    this.events = events;
  }

  public setItems(items: IProduct[]): void {
    this.cards = items;
    this.events.emit('products:changed', this.cards);
  }
  public getItems(): IProduct[] {
    return [...this.cards];
  }
  public getCardId(id: string): IProduct | undefined {
    return this.cards.find((el) => el.id === id);
  }
  public setSaveProduct(product: IProduct): void {
    this.card = product;
    this.events.emit('product:selected', this.card);
  }
  public getSaveProduct(): IProduct | null {
    return this.card;
  }
}
