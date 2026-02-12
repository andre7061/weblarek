import { Component } from '../base/Component';
import { EventEmitter, IEvents } from '../base/Events';
import { ensureElement } from './../../utils/utils';

interface IModal {
  content: HTMLElement;
}

export class Modal extends Component<IModal> {
  protected modalButton: HTMLButtonElement;
  protected content: HTMLElement;
  constructor(
    public events: IEvents,
    container: HTMLElement,
  ) {
    super(container);
    this.events = events || new EventEmitter();

    this.modalButton = ensureElement(
      '.modal__close',
      this.container,
    ) as HTMLButtonElement;
    this.content = ensureElement('.modal__content', this.container);

    this.modalButton.addEventListener('click', () =>
      this.events.emit('modal:close'),
    );
    this.container.addEventListener('click', (e) => {
      if (e.target === this.container) {
        this.close();
        this.events.emit('modal:close');
      }
    });
  }
  open(): void {
    this.container.classList.add('modal_active');
  }
  close(): void {
    this.content.innerHTML = '';
    this.container.classList.remove('modal_active');
  }
  setContent(card: HTMLElement): void {
    this.content.append(card);
  }
}
