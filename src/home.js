//Логіка сторінки Home

import { refs } from './js/refs';
import { closeModal } from './js/modal';
import { initHomePage } from './js/handlers';
document.addEventListener('DOMContentLoaded', initHomePage);
refs.modalCloseBtn.addEventListener('click', closeModal);
