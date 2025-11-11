import {API_KEY, BASE_URL,TRENDING_TYPE, SEARCH_TYPE, LIMIT_DEFAULT} from "./constants.js";

import {createGifHTMLFromData} from "./html-creator.js";


//This function shows the trending gifs
export async function CreateTrendingGif(limit=LIMIT_DEFAULT)
{
    const url = `${BASE_URL}/${TRENDING_TYPE}?api_key=${API_KEY}&limit=${limit}`;
    const list = await sendToGiphy(url);
    createGifCards(list);
}


//This function receives from giphy api the search gifs array and returns it
export async function getGifData(searchTerm, limit=LIMIT_DEFAULT)
{
    const url = `${BASE_URL}/${SEARCH_TYPE}?api_key=${API_KEY}&q=${searchTerm}&limit=${limit}`;
    return await sendToGiphy(url);
}

//This funcrion calls the giphy api
async function sendToGiphy(url)
{
    try
    {
        const response = await fetch(url);

        if(!response.ok)
        {
            throw new Error('API request failed');
        }

        const data = await response.json();
        return data.data;
    }
    catch(error)
    {
        console.error('Error searching GIFs:', error);
        throw error;
    }
}

//This function extracts the info from a gif object
function extractDataFromGifObject(gif)
{
    const id = gif.id;
    const title = gif.title;
    const source = gif.images.downsized.url;
    return [id, title, source];
}

//This function creates html element for each gif in the given data
export function createGifCards(data)
{
    data.forEach(gif => {
        let id, title, source;
        [id, title, source] = extractDataFromGifObject(gif);
        createGifHTMLFromData(id, title, source);
    });
}