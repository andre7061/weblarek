import { ICardAction, TCardCatalog } from '../../../types';
import { categoryMap, CDN_URL } from '../../../utils/constants';
import { ensureElement } from '../../../utils/utils';
import { Card } from './Card';
type TCategoryKey = keyof typeof categoryMap;

export class CardCatalog extends Card<TCardCatalog> {
  protected imageElement: HTMLImageElement;
  protected categoryElement: HTMLElement;
  constructor(container: HTMLElement, actions?: ICardAction) {
    super(container);
    if (actions) {
      this.container.addEventListener('click', actions.onClick);
    }

    this.imageElement = ensureElement<HTMLImageElement>(
      '.card__image',
      this.container,
    );
    this.categoryElement = ensureElement('.card__category', this.container);
  }

  set category(text: string) {
    this.categoryElement.textContent = text;

    for (const key in categoryMap) {
      this.categoryElement.classList.toggle(
        categoryMap[key as TCategoryKey],
        key === text,
      );
    }
  }

  set image(img: string) {
    this.setImage(
      this.imageElement,
      `${CDN_URL}${img.replace('svg', 'png')}`,
      this.title,
    );
  }
  render(data?: Partial<TCardCatalog>): HTMLElement {
    data?.image !== undefined && (this.image = data.image);
    data?.category !== undefined && (this.category = data.category);
    return super.render(data);
  }
}
