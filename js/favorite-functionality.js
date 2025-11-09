import {ACTIVE_BUTTON_CLASS, FAV_CLASS, FAV_INDEX, ACTIVE_FAV_COLOR} from "./constants.js";

import {favoriteButtons} from "./dom-elements.js";

import {emptyFoundList, addFavoriteList, showCurrentSearchList} from "./search-engine.js";

import {removeFavButtonFromDB, insertFavButtonToDB} from "./storage.js";

//This function adds an event to the favorites button. it makes the page display all favorites
export function searchFavorites(e)
{
    emptyFoundList();
    addFavoriteList();
    showCurrentSearchList();
}

//This function adds the gifCard to favorites via its favorite button info
export function addToFav(button)
{
    const gifCard = button.closest(".gif-card");
    const index = gifCard.dataset.originalIndex;
    if(button.classList.contains(ACTIVE_BUTTON_CLASS))
    {
        button.classList.remove(ACTIVE_BUTTON_CLASS);
        button.style.color = "";
        gifCard.classList.remove(FAV_CLASS);
        gifCard.style.order = index;
        removeFavButtonFromDB(index);
    }
    else
    {
        button.classList.add(ACTIVE_BUTTON_CLASS);
        button.style.color = ACTIVE_FAV_COLOR;
        gifCard.classList.add(FAV_CLASS);
        gifCard.style.order = FAV_INDEX;
        insertFavButtonToDB(index);
    }
}

//This function adds the onclick function to a favorite buttons
function favOnClick(e)
{
    e.stopPropagation();
    addToFav(e.target);
}

//This function adds the onclick function to all favorite buttons
export function favFunctionality()
{
    favoriteButtons.forEach(button => {
        button.addEventListener("click", favOnClick);
    });
}
