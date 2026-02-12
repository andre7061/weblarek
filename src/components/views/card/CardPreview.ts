import { IProduct, TCardCatalog } from '../../../types';
import { ensureElement } from '../../../utils/utils';
import { EventEmitter } from '../../base/Events';
import { CardCatalog } from './CardCatalog';

export class CardPreview extends CardCatalog {
  protected subTitle: HTMLElement;
  protected basketButton: HTMLButtonElement;
  protected _id: string = '';
  protected _product: IProduct | null = null;
  constructor(
    container: HTMLElement,
    protected events: EventEmitter,
  ) {
    super(container);
    this.subTitle = ensureElement('.card__text', this.container);
    this.basketButton = ensureElement(
      '.card__button',
      this.container,
    ) as HTMLButtonElement;
    this.basketButton.addEventListener('click', () => {
      this._product && events.emit('product:buttonClick', this._product);
    });
  }
  set product(value: IProduct) {
    this._product = value;
  }

  set description(text: string) {
    this.subTitle.textContent = text;
  }

  set id(text: string) {
    this._id = text;
  }

  set buttonText(text: string) {
    this.basketButton.textContent = text;
  }
  set buttonDisabled(hasPrice: boolean) {
    this.basketButton.disabled = hasPrice;
  }

  set buttonState(state: { text: string; disabled: boolean }) {
    this.basketButton.textContent = state.text;
    this.basketButton.disabled = state.disabled;
  }
  render(
    data?: Partial<
      TCardCatalog & {
        description?: string;
        buttonText?: string;
        buttonDisabled?: boolean;
        product?: IProduct;
      }
    >,
  ): HTMLElement {
    const result = super.render(data);

    if (data?.description) {
      this.description = data.description;
    }
    if (data?.product) {
      this.product = data.product;
    }

    return result;
  }
}
