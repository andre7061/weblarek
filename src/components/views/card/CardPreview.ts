import { ICardAction, IProduct, TCardCatalog } from '../../../types';
import { ensureElement } from '../../../utils/utils';

import { CardCatalog } from './CardCatalog';

export class CardPreview extends CardCatalog {
  protected subTitle: HTMLElement;
  protected basketButton: HTMLButtonElement;

  constructor(container: HTMLElement, actions?: ICardAction) {
    super(container, actions);
    this.subTitle = ensureElement('.card__text', this.container);
    this.basketButton = ensureElement(
      '.card__button',
      this.container,
    ) as HTMLButtonElement;
    if (actions?.onClick) {
      this.basketButton.addEventListener('click', (e) => {
        e.stopPropagation();
        actions.onClick?.(e);
      });
    }
  }

  set description(text: string) {
    this.subTitle.textContent = text;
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

    if (data?.description) this.description = data.description;
    if (data?.buttonText) this.buttonText = data.buttonText;
    if (data?.buttonDisabled !== undefined)
      this.buttonDisabled = data.buttonDisabled;

    return result;
  }
}
