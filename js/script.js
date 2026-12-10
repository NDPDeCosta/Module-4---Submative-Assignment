
/* 1. WEBSITE LOADING AND NAVIGATION */

// Reference:
// https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API

// Load Header and Footer
function loadHeader() {

    fetch("../shared/header.html")
        .then(response => response.text())
        .then(data => {
            document.getElementById("header").innerHTML = data;
        });

    fetch("../shared/footer.html")
        .then(response => response.text())
        .then(data => {
            document.getElementById("footer").innerHTML = data;
        });
}


// Mobile Menu

// Reference: HTMLElement.style
// https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style


function menuToggle() {
    var menu = document.getElementById("main-nav");

    if (menu.style.display == "block") {
        menu.style.display = "none";
    } else {
        menu.style.display = "block";
    }
}


/* 2. FAVOURITES MANAGEMENT */

// Get Saved Favourites

// Reference: Web Storage API
// https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API
// Reference: JSON.parse()
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse

function getFavourites() {
    var saved = localStorage.getItem("favourites");

    if (saved == null) {
        return [];
    } else {
        return JSON.parse(saved);
    }
}


// Add Favourite

// Reference: Array.push()
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push
// Reference: Storage.setItem()
// https://developer.mozilla.org/en-US/docs/Web/API/Storage/setItem

function addFavourite(id) {
    var favourites = getFavourites();
    var found = false;

    for (var i = 0; i < favourites.length; i++) {
        if (favourites[i] == id) {
            found = true;
        }
    }

    if (found == false) {
        favourites.push(id);
        alert("Added to favourites!");
    } else {
        alert("This place is already in your favourites.");
    }

    localStorage.setItem("favourites", JSON.stringify(favourites));

    updateFavouriteCount();
}


// Remove Favourite

// Reference: JavaScript for Statement
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for
// Reference: Array.push()
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push

function removeFavourite(id) {
    var favourites = getFavourites();
    var newFavourites = [];

    for (var i = 0; i < favourites.length; i++) {
        if (favourites[i] != id) {
            newFavourites.push(favourites[i]);
        }
    }

    localStorage.setItem("favourites", JSON.stringify(newFavourites));

    showFavourites();
    updateFavouriteCount();
}


// Update Favourite Count

// Reference: Document.getElementById()
// https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementById
// Reference: Element.innerHTML
// https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML

function updateFavouriteCount() {
    var favourites = getFavourites();
    var count = document.getElementById("favourite-count");

    if (count != null) {
        count.innerHTML = favourites.length;
    }
}


// Display Saved Favourites

// Reference: Array.forEach()
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach
// Reference: Document.createElement()
// https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement
// Reference: Node.appendChild()
// https://developer.mozilla.org/en-US/docs/Web/API/Node/appendChild
// Reference: Event handlers
// https://developer.mozilla.org/en-US/docs/Web/Events/Event_handlers

function showFavourites() {

    let favourites = getFavourites();

    let favouritesList = document.getElementById("favourites-list");

    if (!favouritesList) {
        return;
    }

    // Attraction names
    let placeNames = {
        "nine-arch-bridge": "Nine Arch Bridge",
        "little-adams-peak": "Little Adam's Peak",
        "ravana-falls": "Ravana Falls",
        "ella-rock": "Ella Rock",
        "diyaluma-falls": "Diyaluma Falls",
        "ravana-cave": "Ravana Cave"
    };

    // Check if the list is empty
    if (favourites.length === 0) {
        favouritesList.innerHTML =
            "<p>You have not saved any places yet.</p>";
        return;
    }

    // Clear the list
    favouritesList.innerHTML = "";

    // Display each favourite
    favourites.forEach(function(id) {

        let place = document.createElement("div");
        place.className = "favourite-item";

        let name = document.createElement("span");
        name.textContent = placeNames[id] || id;

        let removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.type = "button";

        removeButton.onclick = function() {
            removeFavourite(id);
        };

        place.appendChild(name);
        place.appendChild(removeButton);

        favouritesList.appendChild(place);

    });
}


/* 3. ATTRACTION SEARCH AND FILTERING */

// Search Attractions

// Reference: Document.getElementsByClassName()
// https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementsByClassName
// Reference: String.includes()
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes
// Reference: String.toLowerCase()
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toLowerCase

function searchPlaces() {
    var searchBox = document.getElementById("search-input");

    if (searchBox != null) {
        var searchText = searchBox.value.toLowerCase();
        var cards = document.getElementsByClassName("attraction-card");

        for (var i = 0; i < cards.length; i++) {
            var name = cards[i].innerText.toLowerCase();

            if (name.includes(searchText)) {
                cards[i].style.display = "block";
            } else {
                cards[i].style.display = "none";
            }
        }
    }
}


// Filter Attractions by Category

// Reference: Element.getAttribute()
// https://developer.mozilla.org/en-US/docs/Web/API/Element/getAttribute
// Reference: HTMLElement.style
// https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style

function filterPlaces(category) {
    var cards = document.getElementsByClassName("attraction-card");

    for (var i = 0; i < cards.length; i++) {
        var cardCategory = cards[i].getAttribute("data-category");

        if (category == "all" || category == cardCategory) {
            cards[i].style.display = "block";
        } else {
            cards[i].style.display = "none";
        }
    }
}


/* 4. PAGE DETAILS AND INTERACTIVE FEATURES */

// Show or Hide Details

// Reference: HTMLElement.style
// https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style

function showDetails(id) {
    var details = document.getElementById(id);

    if (details != null) {
        if (details.style.display == "block") {
            details.style.display = "none";
        } else {
            details.style.display = "block";
        }
    }
}


/* 5. CONTACT FORM AND CHARACTER COUNTER */

// Contact Form Validation

// Reference: Client-side Form Validation
// https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation
// Reference: String.includes()
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes

function validateForm() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var message = document.getElementById("message").value;
    var result = document.getElementById("form-message");

    if (name == "" || email == "" || message == "") {
        result.innerHTML = "Please fill in all fields.";
        result.style.color = "red";
        return false;
    }

    if (!email.includes("@")) {
        result.innerHTML = "Please enter a valid email address.";
        result.style.color = "red";
        return false;
    }

    result.innerHTML = "Thank you! Your form has been checked.";
    result.style.color = "green";

    return false;
}


// Count Message Characters

// Reference: String.length
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/length

function countCharacters() {
    var message = document.getElementById("message");
    var counter = document.getElementById("message-count");

    if (message && counter) {
        counter.innerHTML = "Characters: " +
            message.value.length + " / 500";
    }
}


// Reset Character Counter and Form Message
function resetCharacterCounter() {

    document.getElementById("message-count").innerHTML =
        "Characters: 0 / 500";

    document.getElementById("form-message").innerHTML = "";

}


/* 6. WEBSITE INITIALISATION */

// Start Website Functions When Page Loads

// Reference: DOMContentLoaded Event
// https://developer.mozilla.org/en-US/docs/Web/API/Document/DOMContentLoaded_event

document.addEventListener("DOMContentLoaded", function () {

    loadHeader();

    updateFavouriteCount();
    showFavourites();

    calculateCost();

});


/* 7. SCROLL NAVIGATION */

// Show Back to Top Button When Scrolling

// Reference: Element.scrollTop
// https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollTop

window.onscroll = function () {
    var button = document.getElementById("back-to-top");

    if (button) {
        if (document.documentElement.scrollTop > 200) {
            button.style.display = "block";
        } else {
            button.style.display = "none";
        }
    }
};


// Back to Top Function

// Reference: Window.scrollTo()
// https://developer.mozilla.org/en-US/docs/Web/API/Window/scrollTo

function backToTop() {
    window.scrollTo(0, 0);
}


/* 8. DISPLAY PREFERENCES */

// Switch Between Dark Mode and Light Mode

// Reference: Element.classList
// https://developer.mozilla.org/en-US/docs/Web/API/Element/classList

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}


/* 9. ATTRACTION COST CALCULATOR */

// General Attraction Cost Calculator

// Reference: Number()
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number
// Reference: Number.toFixed()
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toFixed
// Reference: Element.getAttribute()
// https://developer.mozilla.org/en-US/docs/Web/API/Element/getAttribute

function calculateCost() {

    var calculator = document.getElementById("cost-calculator");

    // Check whether this page has a calculator
    if (calculator == null) {
        return;
    }

    var adults = Number(document.getElementById("visitor-adults").value);
    var children = Number(document.getElementById("visitor-children").value);

    // Prevent negative numbers
    if (adults < 0) {
        adults = 0;
    }

    if (children < 0) {
        children = 0;
    }

    // Get prices from the current attraction page
    var adultFee = Number(calculator.getAttribute("data-adult-fee"));
    var childFee = Number(calculator.getAttribute("data-child-fee"));

    // Calculate total
    var total = (adults * adultFee) + (children * childFee);

    // Display total
    document.getElementById("total-cost").innerHTML =
        "Estimated Total: $" + total.toFixed(2) + " USD";
}
