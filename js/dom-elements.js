import { GIF_CARD_CLASS, GIF_IMAGE_CLASS, BUTTON_OVERLAY_CLASS, FAV_BUTTON_CLASS, SHARE_BUTTON_CLASS, INFO_WRAPPER_CLASS, CARD_TITLE_CLASS, CARD_INFO_CLASS, FAV_BUTTON_HTML, SHARE_BUTTON_HTML } from "./constants.js";


export const grid = document.querySelector(".gif-grid");
export const searchForm = document.querySelector('.search-form');
export const searchInput = document.querySelector('.search-input');
export const searchButton = document.querySelector('.search-button');

export const searchFavoriteButton = document.querySelector('#search-fav-button');
export const searchAllButton = document.querySelector("#search-reset-button");

export const favoriteButtons = document.querySelectorAll(".btn-favorite");
export const allGifCards = document.querySelectorAll(".gif-card");

export const modal = document.getElementById('modal');
export const modalImage = document.getElementById('modal-image');
export const closeModal = document.getElementById('close-modal');


export function createGifHTML(gifTitle, imgSource)
{
    //Create elements
    const cardWrapper = document.createElement("div");
    const imageWrapper = document.createElement("div");
    const favWrapper = document.createElement("div");
    const infoWrapper = document.createElement("div");

    const img = document.createElement("img");

    const favButton = document.createElement("button");
    const shareButton = document.createElement("button");

    const title = document.createElement("h3");
    const info = document.createElement("p");

    //Add classes
    cardWrapper.classList.add(GIF_CARD_CLASS);
    imageWrapper.classList.add(GIF_IMAGE_CLASS);
    favWrapper.classList.add(BUTTON_OVERLAY_CLASS);
    infoWrapper.classList.add(INFO_WRAPPER_CLASS);

    favButton.classList.add(FAV_BUTTON_CLASS);
    shareButton.classList.add(SHARE_BUTTON_CLASS);

    title.classList.add(CARD_TITLE_CLASS);
    info.classList.add(CARD_INFO_CLASS);

    //Set values
    favButton.innerHTML = FAV_BUTTON_HTML;
    shareButton.innerHTML = SHARE_BUTTON_HTML;

    title.innerHTML = gifTitle;
    img.src = imgSource;
    //Add meta info

    //Connect together
    favWrapper.appendChild(favButton);
    favWrapper.appendChild(shareButton);

    imageWrapper.appendChild(img);
    imageWrapper.appendChild(favWrapper);

    infoWrapper.appendChild(title);
    infoWrapper.appendChild(info);

    cardWrapper.appendChild(imageWrapper);
    cardWrapper.appendChild(infoWrapper);

    return cardWrapper;
}