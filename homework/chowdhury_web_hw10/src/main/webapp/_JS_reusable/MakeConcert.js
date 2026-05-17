"use strict";

function MakeConcert({
    concert_name = "unknown concert",
    artist = "unknown artist",
    city = "unknown city",
    ticket_price = 0,
    img_url = ""
} = {}) {
    const conObj = document.createElement("div");
    conObj.className = "concertCard";

    //js templating
    conObj.innerHTML = `
        <img src="${img_url}" alt="${concert_name}">
        <h1>${concert_name}</h1>
        <h2>${artist}</h2>
        <div class="city">${city}</div>
        <div class="ticketPrice">Ticket Price: $${ticket_price}</div>

        <div class="rowForm">
            <input type="text" class="priceInput" placeholder="New price">
            <button class="priceBtn">Edit Ticket Price</button>
        </div>

        <h5>(Hover over to enlarge)</h5>
    `;

    const img = conObj.querySelector("img");
    const ticketPriceDiv = conObj.querySelector(".ticketPrice");
    const ticketPriceInput = conObj.querySelector(".priceInput");
    const ticketPriceBtn = conObj.querySelector(".priceBtn");

    img.onerror = function () {
        console.log("Image failed to load.");
    };

    //changes the ticket price
    ticketPriceBtn.onclick = function () {
        const val = Number(ticketPriceInput.value);

        if (isNaN(val)) {
            alert("Please enter a number");
            return;
        }

        ticketPriceDiv.innerHTML = `Ticket Price: $${val}`;
        ticketPriceInput.value = "";
    };

    //event listeners that add and remove a class
    conObj.addEventListener("mouseover", () => {
        conObj.classList.add("hoverConCard");
    });
    conObj.addEventListener("mouseout", () => {
        conObj.classList.remove("hoverConCard");
    });

    return conObj;
}
