//Логіка сторінки Cart
import { getProductById } from './js/products-api';

import { getFromStorage } from './js/storage';

import { STORAGE_KEYS } from './js/constants';

import { renderProducts } from './js/render-function';
import { refs } from './js/refs';

const cartIds = getFromStorage(STORAGE_KEYS.CART);

async function initCartPage() {
  const products = await Promise.all(cartIds.map(id => getProductById(id)));

  renderProducts(products);

  const totalPrice = products.reduce(
    (total, product) => total + product.price,
    0
  );

  refs.totalPrice.textContent = totalPrice;

  refs.totalItems.textContent = products.length;
}

initCartPage();
