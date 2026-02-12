import { ensureElement } from '../../utils/utils';
import { Component } from '../base/Component';
import { EventEmitter } from '../base/Events';

export interface IContact {
  email: string;
  phone: string;
  valid?: boolean;
  error?: string;
}

export class Contact extends Component<IContact> {
  protected emailInput: HTMLInputElement;
  protected phoneInput: HTMLInputElement;
  protected errorContainer: HTMLElement;
  protected buttonElement: HTMLButtonElement;
  constructor(container: HTMLElement, events: EventEmitter) {
    super(container);

    this.buttonElement = ensureElement(
      '.button',
      this.container,
    ) as HTMLButtonElement;

    this.buttonElement.addEventListener('click', (e) => {
      e.preventDefault();
      events.emit('contact:submit');
    });

    this.errorContainer = ensureElement('.form__errors', this.container);

    this.emailInput = ensureElement(
      'input[name="email"]',
      this.container,
    ) as HTMLInputElement;

    this.phoneInput = ensureElement<HTMLInputElement>(
      'input[name="phone"]',
      this.container,
    );

    this.emailInput.addEventListener('input', (e) => {
      const input = e.target as HTMLInputElement;
      events.emit('contact:email', { email: input.value });
    });

  
    this.phoneInput.addEventListener('input', (e) => {
      const input = e.target as HTMLInputElement;
      events.emit('contact:phone', { phone: input.value });
    });
  }
  set error(message: string) {
    this.errorContainer.textContent = message;
  }

  set email(value: string) {
    this.emailInput.value = value;
  }

  set phone(value: string) {
    this.phoneInput.value = value;
  }

  set disable(has: boolean) {
    this.buttonElement.disabled = has;
  }
}
