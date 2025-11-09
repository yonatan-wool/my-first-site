import {LOCAL_STORAGE_FAV_INDEXES_KEY, LOCAL_STORAGE_SEARCH_DATA_KEY} from "./constants.js";
import {allGifCards} from "./dom-elements.js";
import {addToFav} from "./favorite-functionality.js";

//check if the localStorage is empty
export function checkFavStorage()
{
    if (localStorage.getItem(LOCAL_STORAGE_FAV_INDEXES_KEY) === null)
    {
        localStorage.setItem(LOCAL_STORAGE_FAV_INDEXES_KEY, ",");
    }
}

//This function creates all original indexes for the gifs
export function setIndex()
{
    let index = 0;
    allGifCards.forEach(card => {
        card.dataset.originalIndex = index;
        card.style.order = index;
        index++;
    });
}


//This function checks the local storage to add all needed items to the favorites
export function addToFavFromLocalStorage()
{
    const localList = localStorage.getItem(LOCAL_STORAGE_FAV_INDEXES_KEY).split(',');
    localList.forEach(index => {
        for(const gifCard of allGifCards)
        {
            if(gifCard.dataset.originalIndex === index)
            {
                const btn = gifCard.querySelector(".btn-favorite");
                addToFav(btn);
                break;
            }
        }
    });
}


//This function updates the searchData there is only a need for this to run once on every session
function setSearchData()
{
    const searchMeta = []
    allGifCards.forEach(gifCard => {
        const metaInfo = gifCard.querySelector(".gif-meta").innerHTML;
        const metaList = metaInfo.trim().split("#");
        metaList.forEach(desc => {
            if(desc.trim() !== "" && !searchMeta.includes(desc))
            {
                searchMeta.push(desc);
            }
        })
    });
    localStorage.setItem(LOCAL_STORAGE_SEARCH_DATA_KEY, searchMeta.join(","));
}

//This function sets the local storage search data if it doesnt exist
export function checkSearchDataStorage()
{
    if(localStorage.getItem(LOCAL_STORAGE_SEARCH_DATA_KEY) === null)
    {
        setSearchData();
        console.log(localStorage.getItem(LOCAL_STORAGE_SEARCH_DATA_KEY));
    }
}

//This function removes a favorite button with the given index from the local storage
export function removeFavButtonFromDB(index)
{
    if(localStorage.getItem(LOCAL_STORAGE_FAV_INDEXES_KEY).includes("," + index + ","))
    {
        localStorage.setItem(LOCAL_STORAGE_FAV_INDEXES_KEY, localStorage.getItem(LOCAL_STORAGE_FAV_INDEXES_KEY).replace(index + ",", ""));
    }
}

//This function inserts a favorite button with the given index to the local storage
export function insertFavButtonToDB(index)
{
    if(!localStorage.getItem(LOCAL_STORAGE_FAV_INDEXES_KEY).includes("," + index + ","))
    {
        localStorage.setItem(LOCAL_STORAGE_FAV_INDEXES_KEY, localStorage.getItem(LOCAL_STORAGE_FAV_INDEXES_KEY) + index + ",");
    }
}

//This function returns the local storage search data
export function getSearchData()
{
    return localStorage.getItem(LOCAL_STORAGE_SEARCH_DATA_KEY);
}