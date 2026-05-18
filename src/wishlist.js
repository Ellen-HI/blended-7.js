//Логіка сторінки Wishlist
import { getProductById } from './js/products-api';

import { getFromStorage } from './js/storage';

import { STORAGE_KEYS } from './js/constants';

import { renderProducts } from './js/render-function';
import { refs } from './js/refs';

const wishlistIds = getFromStorage(STORAGE_KEYS.WISHLIST);

async function initWishlistPage() {
  const products = await Promise.all(wishlistIds.map(id => getProductById(id)));

  renderProducts(products);
}

initWishlistPage();
