import { refs } from './refs';

import {
  getCategories,
  getProducts,
  getProductsByCategory,
  getProductById,
  searchProducts,
} from './products-api';

import {
  renderCategories,
  renderProducts,
  clearProducts,
  renderModalProduct,
} from './render-function';

import { openModal } from './modal';

import { getFromStorage, saveToStorage } from './storage';

import { STORAGE_KEYS } from './constants';

/* ===================== STATE ===================== */

let currentPage = 1;
let currentCategory = 'all';
let currentSearchQuery = '';

/* ===================== INIT ===================== */

if (refs.loadMoreBtn) {
  refs.loadMoreBtn.addEventListener('click', handleLoadMore);
}

export async function initHomePage() {
  try {
    const categories = await getCategories();
    renderCategories(categories);

    const { products } = await getProducts(currentPage);
    renderProducts(products);

    refs.categoryList.addEventListener('click', handleCategoryClick);
    refs.productsList.addEventListener('click', handleProductClick);
    refs.searchForm.addEventListener('submit', handleSearch);
    refs.searchClearBtn.addEventListener('click', handleClearSearch);
    refs.searchInput.addEventListener('input', handleSearchInput);
  } catch (err) {
    console.error('Init error:', err);
  }
}

/* ===================== SEARCH INPUT ===================== */

export function handleSearchInput(e) {
  const value = e.target.value.trim();
  if (refs.searchClearBtn) {
    refs.searchClearBtn.hidden = !value;
  }
}

/* ===================== CATEGORY ===================== */

export async function handleCategoryClick(event) {
  const button = event.target;

  if (!button.classList.contains('categories__btn')) return;

  const category = button.textContent;

  currentCategory = category;
  currentSearchQuery = '';
  currentPage = 1;

  if (refs.searchInput) refs.searchInput.value = '';

  const active = refs.categoryList.querySelector('.categories__btn--active');
  if (active) active.classList.remove('categories__btn--active');

  button.classList.add('categories__btn--active');

  try {
    const { products } =
      category === 'all'
        ? await getProducts(currentPage)
        : await getProductsByCategory(category, currentPage);

    clearProducts();

    const empty = products.length === 0;

    if (refs.notFound) {
      refs.notFound.classList.toggle('not-found--visible', empty);
    }

    if (refs.loadMoreBtn) {
      refs.loadMoreBtn.classList.toggle('is-hidden', products.length < 12);
    }

    if (empty) return;

    renderProducts(products);
  } catch (err) {
    console.error(err);
  }
}

/* ===================== LOAD MORE ===================== */

export async function handleLoadMore() {
  currentPage += 1;

  try {
    let response;

    if (currentSearchQuery) {
      response = await searchProducts(currentSearchQuery, currentPage);
    } else if (currentCategory === 'all') {
      response = await getProducts(currentPage);
    } else {
      response = await getProductsByCategory(currentCategory, currentPage);
    }

    const { products } = response;

    renderProducts(products);

    if (refs.loadMoreBtn) {
      refs.loadMoreBtn.classList.toggle('is-hidden', products.length < 12);
    }
  } catch (err) {
    console.error(err);
  }
}

/* ===================== PRODUCT CLICK ===================== */

export async function handleProductClick(event) {
  const card = event.target.closest('.products__item');
  if (!card) return;

  try {
    const product = await getProductById(card.dataset.id);

    renderModalProduct(product);

    const wishlistBtn = document.querySelector('.modal-product__wishlist-btn');
    const cartBtn = document.querySelector('.modal-product__cart-btn');

    if (!wishlistBtn || !cartBtn) return;

    const wishlist = getFromStorage(STORAGE_KEYS.WISHLIST);
    const cart = getFromStorage(STORAGE_KEYS.CART);

    const updateButtons = () => {
      wishlistBtn.textContent = wishlist.includes(product.id)
        ? 'Remove from Wishlist'
        : 'Add to Wishlist';

      cartBtn.textContent = cart.includes(product.id)
        ? 'Remove from Cart'
        : 'Add to Cart';
    };

    updateButtons();

    wishlistBtn.onclick = () => {
      const isAdded = toggleWishlist(product.id);
      updateButtons();
    };

    cartBtn.onclick = () => {
      const isAdded = toggleCart(product.id);
      updateButtons();
    };

    openModal();
  } catch (err) {
    console.error(err);
  }
}

/* ===================== SEARCH ===================== */

export async function handleSearch(e) {
  e.preventDefault();

  const query = refs.searchInput.value.trim();
  if (!query) return;

  currentSearchQuery = query;
  currentCategory = 'all';
  currentPage = 1;

  try {
    const { products } = await searchProducts(query, currentPage);

    clearProducts();

    const empty = products.length === 0;

    if (refs.notFound) {
      refs.notFound.classList.toggle('not-found--visible', empty);
    }

    if (refs.loadMoreBtn) {
      refs.loadMoreBtn.classList.add('is-hidden');
    }

    if (!empty) renderProducts(products);
  } catch (err) {
    console.error(err);
  }
}

/* ===================== CLEAR SEARCH ===================== */

export async function handleClearSearch() {
  refs.searchInput.value = '';
  currentSearchQuery = '';
  currentCategory = 'all';
  currentPage = 1;

  clearProducts();

  const { products } = await getProducts(1);

  if (refs.loadMoreBtn) {
    refs.loadMoreBtn.classList.remove('is-hidden');
  }

  renderProducts(products);
}

/* ===================== WISHLIST ===================== */

export function toggleWishlist(productId) {
  const list = getFromStorage(STORAGE_KEYS.WISHLIST);

  const exists = list.includes(productId);

  const updated = exists
    ? list.filter(id => id !== productId)
    : [...list, productId];

  saveToStorage(STORAGE_KEYS.WISHLIST, updated);

  return !exists;
}

/* ===================== CART ===================== */

export function toggleCart(productId) {
  const list = getFromStorage(STORAGE_KEYS.CART);

  const exists = list.includes(productId);

  const updated = exists
    ? list.filter(id => id !== productId)
    : [...list, productId];

  saveToStorage(STORAGE_KEYS.CART, updated);

  return !exists;
}
