import './scss/styles.scss';
import { Products } from './components/Models/Products';
import { apiProducts } from './utils/data';
import { Basket } from './components/Models/Basket';
import { Buyer } from './components/Models/Buyer';
import { WebLarekApi } from './components/Models/Api/WebLarekApi';
import { API_URL } from './utils/constants';
import { Api } from './components/base/Api';

const productsModel = new Products();
productsModel.setItems(apiProducts.items);
console.log('Массив товаров из каталога: ', productsModel.getItems()); //проверка метода сполучение массива товаров из модели

console.log(
  'получение одного товара по его id ',
  productsModel.getCardId('854cef69-976d-4c2a-a18c-2aa45046c390')
); //проверка метода получение одного товара по его id
productsModel.setSaveProduct(apiProducts.items[2]); //сохранение товара для подробного отображения
console.log(
  'получение товара для подробного отображения',
  productsModel.getSaveProduct()
); //проверка метода получение товара для подробного отображения

//------------------------------------------//

const basketModel = new Basket();
basketModel.addProduct(apiProducts.items[3]);
basketModel.addProduct(apiProducts.items[1]); //добавление товара, который был получен в параметре, в массив корзины;
basketModel.removeProduct(apiProducts.items[1]); //удаление товара, полученного в параметре из массива корзины
basketModel.clearBasket(); //очистка корзины
basketModel.addProduct(apiProducts.items[1]);
basketModel.addProduct(apiProducts.items[2]);
basketModel.addProduct(apiProducts.items[3]);
console.log(
  'массив товаров, которые находятся в корзине',
  basketModel.getProduct()
); //получение массива товаров, которые находятся в корзине
console.log('стоимость всех товаров', basketModel.getTotalPrice()); //получение стоимости всех товаров в корзине
console.log('количества товаров в корзине ', basketModel.getQuantityProducts()); //получение количества товаров в корзине
console.log(
  'наличия товара в корзине по его id',
  basketModel.isAvailable('c101ab44-ed99-4a54-990d-47aa2bb4e7d9')
); //проверка наличия товара в корзине по его id, полученного в параметр метода.
basketModel.clearBasket();
//------------------------------------------------------//

const buyerModel = new Buyer();
buyerModel.setBuyerAddress('Russia'); //сохранение данных в модели
buyerModel.setBuyerEmail('olgi83@yandex.ru'); //сохранение данных в модели
buyerModel.setBuyerPhone('101'); //сохранение данных в модели
buyerModel.setBuyerPayment('cash'); //сохранение данных в модели
console.log('получение всех данных покупателя', buyerModel.getBuyerData()); //получение всех данных покупателя
buyerModel.clearBuyerData(); //очистка данных покупателя
console.log('получение всех данных покупателя', buyerModel.getBuyerData());
console.log('валидация данных', buyerModel.hasValidityAddress());
console.log(buyerModel.hasValidityAll());
buyerModel.setBuyerAddress('Russia');
console.log('валидация данных', buyerModel.hasValidityAddress());

//--------------------------------------------//

const apiClient = new Api(API_URL);
console.log(apiClient);
const webLarekApi = new WebLarekApi(apiClient);
webLarekApi
  .getProductList()
  .then((products) => {
    productsModel.setItems(products);
    console.log(
      'Массив товаров из каталога через api: ',
      productsModel.getItems()
    );

    console.log(
      'массив товаров, которые находятся в корзине',
      basketModel.getProduct()
    );
    basketModel.addProduct(products[3]);
    basketModel.addProduct(products[1]);
    const selectedProducts = basketModel.getProduct();
    const total = basketModel.getTotalPrice();
    const itemIds = selectedProducts.map((product) => product.id);
    const orderData = {
      payment: 'card' as const,
      address: 'Москва, ул. Тестовая, д. 1',
      email: 'test@example.com',
      phone: '+79991234567',
      total: total,
      items: itemIds,
    };

    webLarekApi
      .createOrder(orderData)
      .then((result) => {
        console.log('Заказ успешно создан!');
        console.log('ID заказа:', result.id);
        console.log('Сумма заказа:', result.total);
      })
      .catch((error) => {
        console.error('Ошибка при создании заказа:', error);
      });
  })
  .catch((error) => {
    console.error('Ошибка при получении товаров:', error);
  });
