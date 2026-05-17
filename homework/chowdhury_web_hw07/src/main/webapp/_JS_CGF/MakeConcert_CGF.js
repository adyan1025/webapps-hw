"use strict";

function MakeConcert_CGF() {

    var conCGF = document.createElement("div");
    conCGF.classList.add("concert")

    var conCard1 = MakeConcert({
        concert_name: "Most Wanted Tour",
        artist: "Bad Bunny",
        city: "Philadelphia",
        ticket_price: 75,
        img_url: "https://images.bubbleup.com/vipnation/1-default/2-vipnationcom/bad_bunny_2024_1280x1280_1697685656.jpg"
    });

    var conCard2 = MakeConcert({
        concert_name: "SOS Tour",
        artist: "SZA",
        city: "Los Angeles",
        ticket_price: 100,
        img_url: "https://www.iconvsicon.com/wp-content/uploads/2022/12/SZA-SOS-North-American-Tour-Viktor-H-2023-featured.jpg"
    });

    var conCard3 = MakeConcert({});


    conCGF.appendChild(conCard1);
    conCGF.appendChild(conCard2);
    conCGF.appendChild(conCard3);

    return conCGF;
}
