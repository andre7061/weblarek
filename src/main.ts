import './scss/styles.scss';
import { Products } from './components/Models/Products';
import { Basket } from './components/Models/Basket';
import { Buyer } from './components/Models/Buyer';
import { WebLarekApi } from './components/Models/Api/WebLarekApi';
import { API_URL } from './utils/constants';
import { Api } from './components/base/Api';
import { Header } from './components/views/Header';
import { EventEmitter } from './components/base/Events';
import { cloneTemplate, ensureElement } from './utils/utils';
import { CardCatalog } from './components/views/card/CardCatalog';
import { Modal } from './components/views/Modal';
import { CardPreview } from './components/views/card/CardPreview';
import { BasketList } from './components/views/BasketList';
import {  IOrder, IProduct } from './types/index';
import { CardBasket } from './components/views/card/CardBasket';
import { Gallery } from './components/views/Gallery';
import { Order } from './components/views/Order';
import { Contact } from './components/views/Contact';
import { Success } from './components/views/Success';

const events = new EventEmitter();
const productsModel = new Products(events);
const basketModel = new Basket(events);
const buyerModel = new Buyer(events);
const apiClient = new Api(API_URL);
const modal = new Modal(events, ensureElement('.modal'));
const preview = new CardPreview(cloneTemplate('#card-preview'), events);
const gallery = new Gallery(ensureElement('.gallery'));
const basketList = new BasketList(events, cloneTemplate('#basket'));
const headerBlock = new Header(events, ensureElement('header'));
const order = new Order(cloneTemplate('#order'), events);
const contact = new Contact(cloneTemplate('#contacts'), events);
const success = new Success(cloneTemplate('#success'), events);

const larekApi = new WebLarekApi(apiClient);
larekApi
  .getProductList()
  .then((products) => {
    productsModel.setItems(products);
  })
  .catch((error) => {
    console.error(error);
  });

events.on('products:changed', () => {
  const cards = productsModel.getItems().map((element) => {
    const card = new CardCatalog(cloneTemplate('#card-catalog'), {
      onClick: () => productsModel.setSaveProduct(element),
    });
    return card.render(element);
  });
  gallery.render({ catalog: cards });
});

events.on('product:selected', (el: IProduct) => {
  const isInBasket = basketModel.isAvailable(el.id);
  const buttonText =
    el.price === null
      ? 'Недоступно'
      : isInBasket
        ? 'Удалить из корзины'
        : 'Купить';
  modal.setContent(
    preview.render({
      ...el,
      product: el,
      buttonText: buttonText,
      buttonDisabled: el.price === null,
    }),
  );
  modal.open();
});

events.on('modal:close', () => {
  modal.close();
});

events.on('basket:changed', () => {
  headerBlock.counter = basketModel.getQuantityProducts();
});

events.on('basket:render', () => {
  const data = basketModel.getProduct().map((el, index) => {
    return new CardBasket(cloneTemplate('#card-basket'), events).render({
      ...el,
      index: index + 1,
      id: el.id,
    });
  });
  modal.setContent(
    basketList.render({
      catalog: data,
      total: basketModel.getTotalPrice(),
      isDisabled: data.length === 0,
    }),
  );
  modal.open();
});

events.on('product:buttonClick', (data: IProduct) => {
  basketModel.isAvailable(data.id)
    ? basketModel.removeProduct(data)
    : basketModel.addProduct(data);
  modal.close();
});

events.on('card:delete', (data: { id: string }) => {
  const product = basketModel
    .getProduct()
    .find((element) => element.id === data.id);

  if (product) {
    basketModel.removeProduct(product);
    events.emit('basket:render');
  }
});

events.on('basket:order', () => {
  modal.close();
  buyerModel.clearBuyerData();
  modal.setContent(order.render());
  modal.open();
});

events.on('order:payment', (data: { payment: 'card' | 'cash' | '' }) => {
  buyerModel.setBuyerPayment(data.payment);
});

events.on('order:address', (data: { address: string }) => {
  buyerModel.setBuyerAddress(data.address);
});

events.on('buyer:changed', () => {
  const { address, payment, email, phone } = buyerModel.getBuyerData();
  order.address = address;
  order.payment = payment;
  contact.email = email;
  contact.phone = phone;
  order.title =
    buyerModel.hasValidityAddress() || buyerModel.hasValidityPayment() || '';
  order.disable = !buyerModel.isFirstStepValid();
  contact.error =
    buyerModel.hasValidityEmail() || buyerModel.hasValidityPhone() || '';
  contact.disable = !buyerModel.isSecondStepValid();
});

events.on('order:submit', () => {
  modal.close();
  modal.setContent(contact.render());
  modal.open();
});

events.on('contact:email', (date: { email: string }) => {
  buyerModel.setBuyerEmail(date.email);
});

events.on('contact:phone', (date: { phone: string }) => {
  buyerModel.setBuyerPhone(date.phone);
});

events.on('contact:submit', async () => {
  const orderData: IOrder = {
    payment: buyerModel.getBuyerData().payment,
    address: buyerModel.getBuyerData().address,
    email: buyerModel.getBuyerData().email,
    phone: buyerModel.getBuyerData().phone,

    total: basketModel.getTotalPrice(),
    items: basketModel.getProduct().map((item) => item.id),
  };
  try {
    const result = await larekApi.createOrder(orderData);
    success.title = result.total;
    basketModel.clearBasket();
    buyerModel.clearBuyerData();
    modal.close();
    modal.setContent(success.render());
    modal.open();
  } catch (error) {
    contact.error = 'Не удалось оформить заказ';
  }
});
events.on('success:close', () => {
  modal.close();
});
