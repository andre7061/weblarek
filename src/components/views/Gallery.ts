import { Component } from '../base/Component';

interface IGalleryData {
  catalog: HTMLElement[];
}

export class Gallery extends Component<IGalleryData> {
  constructor(container: HTMLElement) {
    super(container);
  }

  set catalog(cards: HTMLElement[]) {
    this.container.innerHTML = '';
    cards.forEach((card) => this.container.append(card));
  }
}
