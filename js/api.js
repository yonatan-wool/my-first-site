const API_KEY = 'SeGwitJseiVz3uIIO4BwKnUoN3WP3Ygj';
const BASE_URL = 'https://api.giphy.com/v1/gifs';

async function searchForGifs(searchTerm, limit=12)
{
    try
    {
        const url = `${BASE_URL}/search?api_key=${API_KEY}&q=${searchTerm}&limit=${limit}`;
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

async function createHTMLForData(data)
{
    
}