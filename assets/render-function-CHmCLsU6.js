import{a as n}from"./vendor-N5iQpiFS.js";(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))c(t);new MutationObserver(t=>{for(const r of t)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&c(a)}).observe(document,{childList:!0,subtree:!0});function s(t){const r={};return t.integrity&&(r.integrity=t.integrity),t.referrerPolicy&&(r.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?r.credentials="include":t.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function c(t){if(t.ep)return;t.ep=!0;const r=s(t);fetch(t.href,r)}})();const m="https://dummyjson.com/products",l={CATEGORIES:"/category-list",PRODUCTS:"",PRODUCTS_BY_CATEGORY:"/category/"},g={WISHLIST:"wishlist",CART:"cart"};n.defaults.baseURL=m;async function f(){const{data:e}=await n.get(l.CATEGORIES);return e}async function y(e=1){const o=(e-1)*12,{data:s}=await n.get(`${l.PRODUCTS}?limit=12&skip=${o}`);return s}async function S(e,o=1){const s=(o-1)*12,{data:c}=await n.get(`${l.PRODUCTS_BY_CATEGORY}${e}?limit=12&skip=${s}`);return c}async function b(e){const{data:o}=await n.get(`/${e}`);return o}async function $(e,o=1){const s=(o-1)*12,{data:c}=await n.get(`/search?q=${e}&limit=12&skip=${s}`);return c}function P(e){return JSON.parse(localStorage.getItem(e))||[]}function h(e,o){localStorage.setItem(e,JSON.stringify(o))}const i={categoryList:document.querySelector(".categories"),productsList:document.querySelector(".products"),modal:document.querySelector(".modal"),modalCloseBtn:document.querySelector(".modal__close-btn"),notFound:document.querySelector(".not-found"),loadMoreBtn:document.querySelector(".load-more-btn"),modalProduct:document.querySelector(".modal-product"),searchForm:document.querySelector(".search-form"),searchInput:document.querySelector(".search-form__input"),searchClearBtn:document.querySelector(".search-form__btn-clear"),totalPrice:document.querySelector("[data-price]"),totalItems:document.querySelector("[data-count]")};function C(e){const s=["all",...e].map((c,t)=>`<li class="categories__item">
        <button class="categories__btn ${t===0?"categories__btn--active":""}" type="button">${c}</button>
        </li>`).join("");i.categoryList.innerHTML=s}function O(e){const o=e.map(({id:s,thumbnail:c,title:t,brand:r,category:a,price:u})=>`<li class="products__item" data-id="${s}">
    <img class="products__image" src="${c}" alt="${t}"/>
    <p class="products__title">${t}</p>
    <p class="products__brand"><span class="products__brand--bold">Brand:</span> ${r}</p>
    <p class="products__category">Category: ${a}</p>
    <p class="products__price">Price: ${u}$</p>
 </li>`).join("");i.productsList.insertAdjacentHTML("beforeend",o)}function T(){i.productsList.innerHTML=""}function L(e){const{thumbnail:o,title:s,tags:c,description:t,shippingInformation:r,returnPolicy:a,price:u}=e,d=c.map(p=>`<li class="modal-product__tag">${p}</li>`).join("");i.modalProduct.innerHTML=`
  <img class="modal-product__img" src="${o}" alt="${s}" />

  <div class="modal-product__content">
    <p class="modal-product__title">${s}</p>

    <ul class="modal-product__tags">
      ${d}
    </ul>

    <p class="modal-product__description">
      ${t}
    </p>

    <p class="modal-product__shipping-information">
      Shipping: ${r}
    </p>

    <p class="modal-product__return-policy">
      Return Policy: ${a}
    </p>

    <p class="modal-product__price">
      Price: $${u}
    </p>

    <button class="modal-product__wishlist-btn" type="button">
      Add to Wishlist
    </button>

    <button class="modal-product__cart-btn" type="button">
      Add to Cart
    </button>
  </div>
  `}export{g as S,b as a,i as b,y as c,S as d,f as e,C as f,P as g,T as h,L as i,h as j,O as r,$ as s};
//# sourceMappingURL=render-function-CHmCLsU6.js.map
