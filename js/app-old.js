const FAV_TERM = "favorite";
const FAV_CLASS = "favorite";
const ACTIVE_FAV_COLOR = "red";
const ACTIVE_BUTTON_CLASS = "active";
const FAV_INDEX = -1;
const LOCAL_STORAGE_FAV_INDEXES_KEY = "favoriteIndexes";
const SESSION_STORAGE_SEARCH_DATA_KEY = "searchData";

const grid = document.querySelector(".gif-grid");
const searchForm = document.querySelector('.search-form');
const searchInput = document.querySelector('.search-input');
const searchButton = document.querySelector('.search-button');

const searchFavoriteButton = document.querySelector('#search-fav-button');
const searchAllButton = document.querySelector("#search-reset-button");

const favoriteButtons = document.querySelectorAll(".btn-favorite");
const allGifCards = document.querySelectorAll(".gif-card");

const modal = document.getElementById('modal');
const modalImage = document.getElementById('modal-image');
const closeModal = document.getElementById('close-modal');


//PAGE INIT

let foundList = [];

//check if the localStorage is empty
if (localStorage.getItem(LOCAL_STORAGE_FAV_INDEXES_KEY) === null)
{
    localStorage.setItem(LOCAL_STORAGE_FAV_INDEXES_KEY, ",");
}

//This function creates all original indexes for the gifs
function setIndex()
{
    let index = 0;
    allGifCards.forEach(card => {
        card.dataset.originalIndex = index;
        card.style.order = index;
        index++;
    });
}
setIndex();


//This function checks the local storage to add all needed items to the favorites
function addToFavFromLocalStorage()
{
    const localList = localStorage.getItem(LOCAL_STORAGE_FAV_INDEXES_KEY).split(',');
    localList.forEach(index => {
        for(gifCard of allGifCards)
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
addToFavFromLocalStorage();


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
    localStorage.setItem(SESSION_STORAGE_SEARCH_DATA_KEY, searchMeta.join(","));
}

if(localStorage.getItem(SESSION_STORAGE_SEARCH_DATA_KEY) === null)
{
    setSearchData();
    console.log(localStorage.getItem(SESSION_STORAGE_SEARCH_DATA_KEY));
}



//SEARCH ENGINE

//This function displays all gifs
function displayAll()
{
    allGifCards.forEach(gifCard => {
        gifCard.style.display = "block";
    });
}

//This function displays the card at the start of the cards grid
function moveToTop(card)
{
    grid.prepend(card);
}

//this function adds to the foundList all the favorite gifs
function addFavoriteList()
{
    allGifCards.forEach((gifCard, index) => {
        if(gifCard.classList.contains(FAV_CLASS))
        {
            foundList.push(gifCard);
        }
    });
}

//this function shows to the screen only the cards in the foundList
function showCurrentSearchList()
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
    const searchData = sessionStorage.getItem(SESSION_STORAGE_SEARCH_DATA_KEY);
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
                        for(i=0; i < deletedIndexes.length; i++)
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
searchForm.addEventListener('submit', function searchFormFunctionality(e) {
    e.preventDefault();

    const searchTerm = searchInput.value.trim().toLowerCase();
    foundList = [];
    searchForm.reset();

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

    if(searchTerm.includes(FAV_TERM))
    {
        addFavoriteList();
    }

    searchTerm.replace(FAV_TERM, "");
    const searchTermList = searchTerm.split(" ");

    searchEngineLogic(searchTermList);

    showCurrentSearchList();
        
});

//FAVORITE FANCTIONALITY

//This function adds an event to the favorites button. it makes the page display all favorites
searchFavoriteButton.addEventListener("click", function searchFavorites(e){
    foundList = [];
    addFavoriteList();
    showCurrentSearchList();
});

//This function adds the gifCard to favorites via its favorite button info
function addToFav(button)
{
    const gifCard = button.closest(".gif-card");
    const index = gifCard.dataset.originalIndex;
    if(button.classList.contains(ACTIVE_BUTTON_CLASS))
    {
        button.classList.remove(ACTIVE_BUTTON_CLASS);
        button.style.color = "";
        gifCard.classList.remove(FAV_CLASS);
        gifCard.style.order = index;
        if(localStorage.getItem(LOCAL_STORAGE_FAV_INDEXES_KEY).includes("," + index + ","))
        {
            localStorage.setItem(LOCAL_STORAGE_FAV_INDEXES_KEY, localStorage.getItem(LOCAL_STORAGE_FAV_INDEXES_KEY).replace(index + ",", ""));
        }
    }
    else
    {
        button.classList.add(ACTIVE_BUTTON_CLASS);
        button.style.color = ACTIVE_FAV_COLOR;
        gifCard.classList.add(FAV_CLASS);
        gifCard.style.order = -1;
        if(!localStorage.getItem(LOCAL_STORAGE_FAV_INDEXES_KEY).includes("," + index + ","))
        {
            localStorage.setItem(LOCAL_STORAGE_FAV_INDEXES_KEY, localStorage.getItem(LOCAL_STORAGE_FAV_INDEXES_KEY) + index + ",");
        }
    }
}

//This function adds the onclick function to all favorite buttons
function favFunctionality()
{
    favoriteButtons.forEach(button => {
        button.addEventListener("click", function favOnClick(e) {
            e.stopPropagation();
            addToFav(e.target);
        });
    });
}

//This function adds to the searchAll functionality to the button
searchAllButton.addEventListener("click", displayAll);

favFunctionality();


//MODAL
//This function adds an event to change the image source
allGifCards.forEach(card => {
    card.addEventListener('click', (e) => {
        e.stopPropagation();
        const img = card.querySelector('img');
        modalImage.src = img.src;
        modal.style.display = 'flex';
    });
});

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Close on background click
document.addEventListener('click', (e) => {
    if (e.target !== modal) {
        modal.style.display = 'none';
    }
});