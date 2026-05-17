"use strict";

function MakeUser({
    webUserId = "unknown user ID",
    userEmail = "unknown email",
    userImage = "",
    birthday = "",
    membershipFee = "",
    userRoldId = "",
    userRoleType = ""
} = {}) {
    const userObj = document.createElement("div");
    userObj.className = "userCard";

    //js templating
    userObj.innerHTML = `
        <img src="${userImage}" alt="${webUserId}">
        <h1>Welcome Web User ${webUserId}</h1>
        <h2>${userEmail}</h2>
        <div class="city">${birthday}</div>
        <div class="membershipFee">Membership Fee: ${membershipFee}</div>
        <div class="userRole">User Role: ${userRoleType}</div>
    `;

    return userObj;
}
