import {searchForm, searchFavoriteButton, searchAllButton, closeModal} from "./dom-elements.js";
import * as favoriteFunctionality from "./favorite-functionality.js";
import * as storage from "./storage.js";
import { displayAll } from "./search-engine.js";
import {changeModalImageSource, closeModalFunctionality, closeOnBackgroundClick} from "./modal.js";
import { searchFormFunctionality, windowPopEvent } from "./search-engine.js";
import {CreateTrendingGif} from "./api.js";


//This function inits the screen by taking data from storage
export function storageInit()
{
    storage.checkFavStorage();
    storage.setIndex();
    storage.addToFavFromLocalStorage();
    storage.checkSearchDataStorage();
    if(!window.__popListenerAdded)
    {
        CreateTrendingGif();
    }
    windowPopEvent();
}

//This function runs initializes all event listeners on all objects that need them
export function eventInit()
{
    searchForm.addEventListener('submit', searchFormFunctionality);

    
    searchFavoriteButton.addEventListener("click", favoriteFunctionality.searchFavorites);
    
    //This function adds to the searchAll functionality to the button
    searchAllButton.addEventListener("click", displayAll);

    favoriteFunctionality.favFunctionality();


    changeModalImageSource();
    closeModal.addEventListener('click', closeModalFunctionality);
    document.addEventListener('click', closeOnBackgroundClick);
}