
import { ensureElement } from '../../../utils/utils';
import { EventEmitter } from '../../base/Events';
import { Card } from './Card';

export interface ICardBasketData {
  index: number;
  total?: number;
  id: string;
}

export class CardBasket extends Card<ICardBasketData> {
  protected spanElementIndex: HTMLElement;
  protected spanElementPrice: HTMLElement;
  protected buttonElement: HTMLElement;
  private _id: string = '';
  constructor(container: HTMLElement, events: EventEmitter) {
    super(container);
    this.spanElementIndex = ensureElement(
      '.basket__item-index',
      this.container,
    );
    this.spanElementPrice = ensureElement('.card__price', this.container);
    this.buttonElement = ensureElement('.basket__item-delete', this.container);
    this.buttonElement.addEventListener('click', () => {
      events.emit('card:delete', { id: this._id });
    });
  }
  set index(num: number) {
    this.spanElementIndex.textContent = String(num);
  }
  set total(num: number) {
    this.spanElementPrice.textContent = String(num);
  }
   set id(value: string) { 
    this._id = value;
  }
 
render(data?: ICardBasketData): HTMLElement {
  if (data?.index !== undefined) this.index = data.index;
  if (data?.total !== undefined) this.total = data.total; 
  if (data?.id) this.id = data.id;
  
  return super.render(data);
}
}
