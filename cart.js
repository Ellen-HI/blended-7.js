import{g as s,S as c,a as n,r as i,b as r}from"./assets/render-function-CHmCLsU6.js";import"./assets/vendor-N5iQpiFS.js";const d=s(c.CART);async function m(){const t=await Promise.all(d.map(e=>n(e)));i(t);const a=t.reduce((e,o)=>e+o.price,0);r.totalPrice.textContent=a,r.totalItems.textContent=t.length}m();
//# sourceMappingURL=cart.js.map
