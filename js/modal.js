import {modalImage, modal, allGifCards} from "./dom-elements.js";

//This function is added to the onclick event for each card
function changeModalSourceOnClick(e, card)
{
    e.stopPropagation();
    const img = card.querySelector('img');
    modalImage.src = img.src;
    modal.style.display = 'flex';
}

//This function adds an event to change the modal image source
export function changeModalImageSource()
{
    allGifCards.forEach(card => {
        card.addEventListener('click', (e) => changeModalSourceOnClick(e, card));
    });
}

//This function closes the modal
export function closeModalFunctionality()
{
    modal.style.display = 'none';
}


// Close on background click
export function closeOnBackgroundClick(e)
{
    if (e.target !== modal)
    {
        modal.style.display = 'none';
    }
}