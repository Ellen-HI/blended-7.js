import { refs } from './refs';

export function renderCategories(categories) {
  const allCategories = ['all', ...categories];
  const markup = allCategories
    .map((category, idx) => {
      const buttonClass = idx === 0 ? 'categories__btn--active' : '';
      return `<li class="categories__item">
        <button class="categories__btn ${buttonClass}" type="button">${category}</button>
        </li>`;
    })
    .join('');
  refs.categoryList.innerHTML = markup;
}

export function renderProducts(products) {
  const markup = products
    .map(
      ({ id, thumbnail, title, brand, category, price }) =>
        `<li class="products__item" data-id="${id}">
    <img class="products__image" src="${thumbnail}" alt="${title}"/>
    <p class="products__title">${title}</p>
    <p class="products__brand"><span class="products__brand--bold">Brand:</span> ${brand}</p>
    <p class="products__category">Category: ${category}</p>
    <p class="products__price">Price: ${price}$</p>
 </li>`
    )
    .join('');
  refs.productsList.insertAdjacentHTML('beforeend', markup);
}

export function clearProducts() {
  refs.productsList.innerHTML = '';
}
export function renderModalProduct(product) {
  const {
    thumbnail,
    title,
    tags,
    description,
    shippingInformation,
    returnPolicy,
    price,
  } = product;

  const tagsMarkup = tags
    .map(tag => `<li class="modal-product__tag">${tag}</li>`)
    .join('');

  refs.modalProduct.innerHTML = `
  <img class="modal-product__img" src="${thumbnail}" alt="${title}" />

  <div class="modal-product__content">
    <p class="modal-product__title">${title}</p>

    <ul class="modal-product__tags">
      ${tagsMarkup}
    </ul>

    <p class="modal-product__description">
      ${description}
    </p>

    <p class="modal-product__shipping-information">
      Shipping: ${shippingInformation}
    </p>

    <p class="modal-product__return-policy">
      Return Policy: ${returnPolicy}
    </p>

    <p class="modal-product__price">
      Price: $${price}
    </p>

    <button class="modal-product__wishlist-btn" type="button">
      Add to Wishlist
    </button>

    <button class="modal-product__cart-btn" type="button">
      Add to Cart
    </button>
  </div>
  `;
}
