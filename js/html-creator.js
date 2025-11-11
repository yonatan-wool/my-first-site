import { GIF_CARD_CLASS, GIF_IMAGE_CLASS, BUTTON_OVERLAY_CLASS, FAV_BUTTON_CLASS, SHARE_BUTTON_CLASS, INFO_WRAPPER_CLASS, CARD_TITLE_CLASS, CARD_INFO_CLASS, FAV_BUTTON_HTML, SHARE_BUTTON_HTML } from "./constants.js";
import {grid, allGifCards} from "./dom-elements.js";
import {favOnClick} from "./favorite-functionality.js";


//This function creates HTML from gif title and source
//Later this will also get meta info
export function createGifHTMLFromData(id, gifTitle, imgSource)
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
    cardWrapper.dataset.id = id;
    favButton.innerHTML = FAV_BUTTON_HTML;
    shareButton.innerHTML = SHARE_BUTTON_HTML;

    title.innerHTML = gifTitle;
    img.src = imgSource;
    //Add meta info

    //Connect together
    favWrapper.appendChild(favButton);
    favWrapper.addEventListener("click", favOnClick);
    favWrapper.appendChild(shareButton);

    imageWrapper.appendChild(img);
    imageWrapper.appendChild(favWrapper);

    infoWrapper.appendChild(title);
    infoWrapper.appendChild(info);

    cardWrapper.appendChild(imageWrapper);
    cardWrapper.appendChild(infoWrapper);

    grid.appendChild(cardWrapper);
    insertAllGifCards(cardWrapper);
    return cardWrapper;
}

export function insertAllGifCards(gif)
{
    allGifCards.push(gif);
}