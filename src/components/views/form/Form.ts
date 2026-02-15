import { Component } from '../../base/Component';
import { ensureElement } from '../../../utils/utils';
interface IForm {
  valid: boolean;
  errors: string;
}
export class Form extends Component<IForm> {
  protected submitButton: HTMLButtonElement;
  protected errorsElement: HTMLElement;

  constructor(container: HTMLElement) {
    super(container);

    this.submitButton = ensureElement<HTMLButtonElement>(
      'button[type="submit"]',
      container,
    );
    this.errorsElement = ensureElement<HTMLElement>('.form__errors', container);
  }

  set title(text: string) {
    this.errorsElement.textContent = text;
  }
  set disable(has: boolean) {
    this.submitButton.disabled = has;
  }
}
