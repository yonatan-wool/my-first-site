import {FAV_CLASS, SITE_URL} from "./constants.js";
import {allGifCards, searchInput} from "./dom-elements.js";
import {addToFavFromLocalStorage} from "./storage.js";

import {createGifHTMLFromData} from "./html-creator.js";
//temp?
import {getGifData, createGifCards, objectListFromAllGifs, CreateTrendingGif} from "./api.js";
import { insertAllGifCards } from "./html-creator.js";

let foundList = [];

//This function empties foundList
export function emptyFoundList()
{
    foundList = [];
}

//This function displays all gifs
export function displayAll()
{
    allGifCards.forEach(gifCard => {
        gifCard.style.display = "block";
    });
}

//this function adds to the foundList all the favorite gifs
export function addFavoriteList()
{
    allGifCards.forEach((gifCard) => {
        if(gifCard.classList.contains(FAV_CLASS))
        {
            foundList.push(gifCard);
        }
    });
}

//this function shows to the screen only the cards in the foundList
export function showCurrentSearchList()
{
    if(!foundList)
    {
        //display the didnt find anything paragraph
        console.log("Didn't find anything");
    }
    allGifCards.forEach(gifCard => {
        if(!foundList.includes(gifCard))
        {
            gifCard.style.display = "none";
        }
        else
        {
            gifCard.style.display = "block";
        }
    });
}

//This function runs all the search engine logic
function searchEngineLogic(searchTermList)
{
    const searchData = getSearchData();
    console.log(searchTermList);
    let breakFromSearchEngine = false;
    searchTermList.forEach(desc => {
        if(searchData.includes(desc) && !breakFromSearchEngine)
        {
            if(foundList.length === 0)
            {
                allGifCards.forEach(gifCard => {
                        const metaInfo = gifCard.querySelector(".gif-meta").innerHTML;
                        if(metaInfo.includes(desc))
                        {
                            foundList.push(gifCard);
                        }
                    });
            }
            else
            {
                //remove from foundList those that dont have the right description if the description is in the session data
                const deletedIndexes = [];
                foundList.forEach(gifCard => {
                    const metaInfo = gifCard.querySelector(".gif-meta").innerHTML;
                    if(!metaInfo.includes(desc))
                    {
                        deletedIndexes.push(foundList.indexOf(gifCard));
                    }
                });
                //need to delete all info which means the search term is too specific for all gifs already found
                if(deletedIndexes.length === foundList.length)
                {
                    foundList = [];
                    breakFromSearchEngine = true;
                }
                else
                {
                    deletedIndexes.forEach(index => {
                        foundList.splice(index ,1)
                        for(let i=0; i < deletedIndexes.length; i++)
                        {
                            deletedIndexes[i]--;
                        }
                    });
                }
            }
        }
    });
}

//This function runs all the code for the search engine functionality
export async function searchFormFunctionality(e) {
    e.preventDefault();

    const searchTerm = searchInput.value.trim().toLowerCase();
    foundList = [];

    if(!searchTerm)
    {
        alert("Please enter a valid search term.");
        return;
    }

    if (searchTerm.length < 2)
    {
        alert('Search term must be at least 2 characters.');
        return;
    }

    allGifCards.forEach(gifCard => {
        gifCard.style.display = "block";
    });
/*
    if(searchTerm.includes(FAV_TERM))
    {
        addFavoriteList();
    }

    searchTerm.replace(FAV_TERM, "");
    const searchTermList = searchTerm.split(" ");

    searchEngineLogic(searchTermList);

    showCurrentSearchList();
*/
    foundList = await getGifData(searchTerm);
    createGifCards(foundList);

    changeUrlState(searchTerm);
}

//This function changes the url and pushes the old one
function changeUrlState(searchTerm)
{
    const gifList = objectListFromAllGifs(allGifCards);//returns a list of {title, url} objects
    window.history.pushState({q: searchTerm, gifs: gifList}, "", `${SITE_URL}?q=${searchTerm}`);
}

//This function is used when the popState event fires
function onPopEvent(e)
{
    e.preventDefault();
    const page = e.state;
    if(page)
    {
        searchInput.value = page.q;
        allGifCards.forEach(gif => {
            gif.remove();
        });

        page.gifs.forEach(gif => {
            createGifHTMLFromData(gif.id, gif.title, gif.source);
        });
    }
    else
    {
        allGifCards.forEach(gif => {
            gif.remove();
        });
        addToFavFromLocalStorage();
        CreateTrendingGif();
    }
}

//This function adds the event to the window
export function windowPopEvent() {
    if (!window._popListenerAdded) {
        window.addEventListener("popstate", onPopEvent);
        window._popListenerAdded = true;
    }
}