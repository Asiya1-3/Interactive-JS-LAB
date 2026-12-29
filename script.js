/* =========================================
   BHAGAVATH CANTEEN
   INTERACTIVE JAVASCRIPT LAB TASK - 03
========================================= */


/* =========================================
   GLOBAL VARIABLES
========================================= */

const canteenName = "Bhagavath Canteen";
const gstRate = 5;

let cartCount = 0;

var applicationStatus = "Active";


// Shopping cart data
let cart = [];

let discountApplied = false;


/* =========================================
   MODULE 1 - VARIABLES AND SCOPE
========================================= */

// Global Scope
function displayCanteen() {
    console.log(canteenName);
}


// Explore different types of scope
function exploreScope() {

    let output = "";

    // Global scope
    output += "GLOBAL SCOPE\n";
    output += "Canteen Name: " + canteenName + "\n";
    output += "GST Rate: " + gstRate + "%\n";
    output += "Application Status: " + applicationStatus + "\n\n";

    // Function scope
    function functionScopeDemo() {

        var temporaryBill = 500;

        output += "FUNCTION SCOPE\n";
        output += "Temporary Bill: ₹" + temporaryBill + "\n";

        return temporaryBill;
    }

    functionScopeDemo();

    // Demonstrating function scope restriction
    try {
        console.log(temporaryBill);
    } catch (error) {
        output += "temporaryBill outside function: ";
        output += error.name + "\n\n";
    }


    // Block scope
    output += "BLOCK SCOPE\n";

    if (true) {

        let discount = 50;
        const temporaryGST = 5;

        output += "Discount: ₹" + discount + "\n";
        output += "Temporary GST: " + temporaryGST + "%\n";
    }

    try {
        console.log(discount);
    } catch (error) {
        output += "discount outside block: ";
        output += error.name + "\n\n";
    }


    // Lexical scope
    output += "LEXICAL SCOPE\n";

    function cartScope() {

        let total = 750;

        function displayTotal() {

            output += "Nested function accessing outer total: ₹";
            output += total + "\n";

        }

        displayTotal();
    }

    cartScope();

    output += "\nAll scope demonstrations completed!";

    console.log(output);

    document.getElementById("scopeOutput").textContent = output;
}


// Variable scope button
document.getElementById("scopeBtn")
    .addEventListener("click", exploreScope);



/* =========================================
   MODULE 2 - JAVASCRIPT FUNCTIONS
========================================= */

// A. Function Declaration
// With parameters and return value

function calculateTotal(price, quantity) {

    return price * quantity;

}


// B. Function Expression
// Calculate GST

const calculateGST = function(amount) {

    return amount * (gstRate / 100);

};


// C. Arrow Function
// Calculate discount

const calculateDiscount = (amount) => {

    return amount * 0.10;

};


// D. Anonymous Function
// Event callback is demonstrated using addEventListener.


// E. IIFE
// Executes immediately after definition.

(function() {

    console.log("Bhagavath Canteen Application Initialized!");

    console.log("Welcome to " + canteenName);

})();


// Function without parameters
function welcomeCustomer() {

    return "Welcome to Bhagavath Canteen!";

}


// Function without return value
function showOrderMessage() {

    console.log("Order placed successfully!");

}


// Display function output
function showFunctionOutput(message) {

    document.getElementById("functionOutput").textContent = message;

    console.log(message);

}


// Function Declaration Button
document.getElementById("declarationBtn")
    .addEventListener("click", function() {

        let result = calculateTotal(100, 2);

        showFunctionOutput(
            "FUNCTION DECLARATION\n\n" +
            "Function: calculateTotal(price, quantity)\n" +
            "Price: ₹100\n" +
            "Quantity: 2\n" +
            "Total: ₹" + result + "\n\n" +
            "Return Value: " + result
        );

    });


// Function Expression Button
document.getElementById("expressionBtn")
    .addEventListener("click", function() {

        let amount = 500;

        let gst = calculateGST(amount);

        showFunctionOutput(
            "FUNCTION EXPRESSION\n\n" +
            "Amount: ₹" + amount + "\n" +
            "GST Rate: " + gstRate + "%\n" +
            "Calculated GST: ₹" + gst
        );

    });


// Arrow Function Button
document.getElementById("arrowBtn")
    .addEventListener("click", function() {

        let amount = 500;

        let discount = calculateDiscount(amount);

        showFunctionOutput(
            "ARROW FUNCTION\n\n" +
            "Amount: ₹" + amount + "\n" +
            "Discount Rate: 10%\n" +
            "Discount Amount: ₹" + discount + "\n" +
            "Final Amount: ₹" + (amount - discount)
        );

    });


// Anonymous Function Button
document.getElementById("anonymousBtn")
    .addEventListener("click", function() {

        showFunctionOutput(
            "ANONYMOUS FUNCTION\n\n" +
            "An anonymous function has been executed.\n" +
            "It is used as a callback inside addEventListener().\n\n" +
            "Function executed successfully!"
        );

    });


// IIFE Button
document.getElementById("iifeBtn")
    .addEventListener("click", function() {

        (function() {

            showFunctionOutput(
                "IIFE DEMONSTRATION\n\n" +
                "Bhagavath Canteen Initialized!\n" +
                "This function executes immediately after definition."
            );

        })();

    });


// Additional function demonstrations
console.log(welcomeCustomer());

showOrderMessage();



/* =========================================
   MODULE 3 - JAVASCRIPT EVENTS
========================================= */


// A. MOUSE EVENTS

const mouseCard = document.getElementById("mouseEventCard");

const mouseOutput = document.getElementById("mouseOutput");


// Click
mouseCard.addEventListener("click", function(event) {

    if (event.target.closest("button")) return;

    mouseOutput.textContent = "Mouse Click Event Detected!";

});


// Double Click
mouseCard.addEventListener("dblclick", function() {

    mouseOutput.textContent = "Double Click Event Detected!";

});


// Mouse Over
mouseCard.addEventListener("mouseover", function() {

    mouseCard.style.borderColor = "#e97832";

});


// Mouse Out
mouseCard.addEventListener("mouseout", function() {

    mouseCard.style.borderColor = "#f0e4d8";

});


// Mouse Down
mouseCard.addEventListener("mousedown", function() {

    mouseOutput.textContent = "Mouse Down Event Detected!";

});


// Mouse Up
mouseCard.addEventListener("mouseup", function() {

    mouseOutput.textContent = "Mouse Up Event Detected!";

});


// Mouse Move
mouseCard.addEventListener("mousemove", function() {

    mouseCard.title = "Mouse is moving over this card";

});


// Mouse test button
document.getElementById("testMouseBtn")
    .addEventListener("click", function() {

        mouseOutput.textContent =
            "Mouse events are active! Try clicking, double-clicking and hovering.";

    });



// B. KEYBOARD EVENTS

const keyInput = document.getElementById("keyInput");

const keyboardOutput = document.getElementById("keyboardOutput");


// Key Down
keyInput.addEventListener("keydown", function(event) {

    keyboardOutput.textContent =
        "Key Down: " + event.key;

});


// Key Up
keyInput.addEventListener("keyup", function(event) {

    keyboardOutput.textContent =
        "Key Released: " + event.key;

});


// Input Event
keyInput.addEventListener("input", function() {

    console.log("Current Input:", keyInput.value);

});


// Keyboard test button
document.getElementById("testKeyboardBtn")
    .addEventListener("click", function() {

        keyInput.focus();

        keyboardOutput.textContent =
            "Keyboard events are active. Start typing!";

    });



// C. FORM EVENTS

const eventForm = document.getElementById("eventForm");

const eventName = document.getElementById("eventName");

const formOutput = document.getElementById("formOutput");


// Focus Event
eventName.addEventListener("focus", function() {

    formOutput.textContent = "Input field is focused!";

});


// Blur Event
eventName.addEventListener("blur", function() {

    formOutput.textContent = "Input field lost focus!";

});


// Input Event
eventName.addEventListener("input", function() {

    formOutput.textContent =
        "Current Name: " + eventName.value;

});


// Change Event
eventName.addEventListener("change", function() {

    console.log("Name field changed:", eventName.value);

});


// Submit Event
eventForm.addEventListener("submit", function(event) {

    event.preventDefault();

    formOutput.textContent =
        "Welcome, " + eventName.value + "! Form submitted successfully.";

});


// Form test button
document.getElementById("testFormBtn")
    .addEventListener("click", function() {

        eventName.focus();

        formOutput.textContent =
            "Form events are active. Enter your name and submit!";

    });



// D. DOCUMENT AND WINDOW EVENTS

document.addEventListener("DOMContentLoaded", function() {

    console.log("DOM Content Loaded Successfully!");

});

window.addEventListener("resize", function() {

    console.log("Window resized!");

});

window.addEventListener("scroll", function() {

    // Scroll event demonstration
    console.log("Page scrolling...");

});



/* =========================================
   MODULE 4 - EVENT TRIGGERS
========================================= */


const triggerOutput = document.getElementById("triggerOutput");


// Display trigger output
function showTriggerOutput(message) {

    triggerOutput.textContent = message;

    console.log(message);

}


// A. INLINE EVENT HANDLING

function showInlineMessage() {

    showTriggerOutput(
        "INLINE EVENT HANDLING\n\n" +
        "The onclick attribute directly called showInlineMessage()."
    );

}



// B. DOM EVENT PROPERTY

document.getElementById("domPropertyBtn").onclick = function() {

    showTriggerOutput(
        "DOM EVENT PROPERTY\n\n" +
        "The onclick property was assigned a JavaScript function."
    );

};



// C. addEventListener()

const listenerButton = document.getElementById("listenerBtn");

function listenerMessage() {

    showTriggerOutput(
        "addEventListener()\n\n" +
        "Event listener successfully attached and executed!"
    );

}

document.getElementById("listenerBtn")
    .addEventListener("click", function() {

        showTriggerOutput(
            "A listener is being attached.\n" +
            "Click Add Listener again to execute it."
        );

        listenerButton.addEventListener("click", listenerMessage);

    });



// D. removeEventListener()

document.getElementById("removeListenerBtn")
    .addEventListener("click", function() {

        listenerButton.removeEventListener("click", listenerMessage);

        showTriggerOutput(
            "removeEventListener()\n\n" +
            "The previously registered listener has been removed."
        );

    });



// E. click()
// Programmatically trigger Add to Cart button

document.getElementById("autoAddBtn")
    .addEventListener("click", function() {

        document.getElementById("addRiceBtn").click();

        showTriggerOutput(
            "click() METHOD\n\n" +
            "The Add to Cart button was triggered programmatically."
        );

    });



// F. dispatchEvent()

const cartElement = document.getElementById("cartItems");


// Event listener for dispatched event
cartElement.addEventListener("itemAdded", function() {

    showTriggerOutput(
        "dispatchEvent() DEMONSTRATION\n\n" +
        "A custom itemAdded event was dispatched.\n" +
        "Cart updated successfully!"
    );

});


// Trigger event button
document.getElementById("dispatchBtn")
    .addEventListener("click", function() {

        const event = new Event("itemAdded");

        cartElement.dispatchEvent(event);

    });



// G. Custom Events

document.addEventListener("orderPlaced", function(event) {

    showTriggerOutput(
        "CUSTOM EVENT DEMONSTRATION\n\n" +
        "Event Name: orderPlaced\n" +
        "Order ID: " + event.detail.orderId + "\n" +
        "Status: " + event.detail.status
    );

});


// Custom event button
document.getElementById("customEventBtn")
    .addEventListener("click", function() {

        const orderEvent = new CustomEvent("orderPlaced", {

            detail: {
                orderId: 101,
                status: "Success"
            }

        });

        document.dispatchEvent(orderEvent);

    });



/* =========================================
   MODULE 5 - POPUP BOXES
========================================= */


const popupOutput = document.getElementById("popupOutput");


// A. ALERT BOX

document.getElementById("alertBtn")
    .addEventListener("click", function() {

        alert("Welcome to Bhagavath Canteen!");

        popupOutput.textContent =
            "Alert box displayed successfully!";

    });



// B. CONFIRM BOX

document.getElementById("confirmBtn")
    .addEventListener("click", function() {

        let result = confirm(
            "Do you want to confirm this action?"
        );

        if (result) {

            popupOutput.textContent =
                "You clicked OK. Action Confirmed!";

        } else {

            popupOutput.textContent =
                "You clicked Cancel. Action Cancelled!";

        }

    });



// C. PROMPT BOX

document.getElementById("promptBtn")
    .addEventListener("click", function() {

        let customerName = prompt(
            "Please enter your name:"
        );

        if (customerName === null) {

            popupOutput.textContent =
                "Name entry cancelled.";

        } else if (customerName.trim() === "") {

            popupOutput.textContent =
                "No name was entered.";

        } else {

            popupOutput.textContent =
                "Welcome, " + customerName + "!";

        }

    });



/* =========================================
   MINI APPLICATION - FOOD MENU
========================================= */


// Food item data

const foodItems = [

    {
        name: "Veg Fried Rice",
        price: 80
    },

    {
        name: "Chicken Biryani",
        price: 150
    },

    {
        name: "Masala Dosa",
        price: 60
    },

    {
        name: "Sandwich",
        price: 50
    },

    {
        name: "Fresh Juice",
        price: 40
    }

];



// A. ADD FOOD ITEMS TO CART

const addButtons = document.querySelectorAll(".add-btn");


addButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const name = button.dataset.name;

        const price = Number(button.dataset.price);


        // Check whether item already exists
        const existingItem = cart.find(function(item) {

            return item.name === name;

        });


        if (existingItem) {

            existingItem.quantity++;

        } else {

            cart.push({

                name: name,
                price: price,
                quantity: 1

            });

        }


        discountApplied = false;

        updateCart();

        console.log(name + " added to cart!");

        button.textContent = "✓ Added";

        setTimeout(function() {

            button.textContent = "+ Add";

        }, 700);

    });

});



// B. DISPLAY CART ITEMS

function renderCart() {

    const cartItems = document.getElementById("cartItems");

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is empty. Add some delicious food!</p>';

        return;

    }


    cartItems.innerHTML = cart.map(function(item, index) {

        return `

            <div class="cart-item">

                <div>
                    <h4>${item.name}</h4>
                    <small>₹${item.price} × ${item.quantity}</small>
                </div>

                <div class="quantity-controls">

                    <button onclick="changeQuantity(${index}, -1)">
                        −
                    </button>

                    <strong>${item.quantity}</strong>

                    <button onclick="changeQuantity(${index}, 1)">
                        +
                    </button>

                    <strong>₹${item.price * item.quantity}</strong>

                    <button class="remove-btn"
                        onclick="removeItem(${index})">
                        Remove
                    </button>

                </div>

            </div>

        `;

    }).join("");

}



// C. INCREASE OR DECREASE QUANTITY

function changeQuantity(index, change) {

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    discountApplied = false;

    updateCart();

}



// D. REMOVE ITEM

function removeItem(index) {

    cart.splice(index, 1);

    discountApplied = false;

    updateCart();

}



// E. CALCULATE BILL

function calculateBill() {

    let subtotal = 0;

    cart.forEach(function(item) {

        subtotal += item.price * item.quantity;

    });


    const gst = calculateGST(subtotal);


    let discount = 0;

    if (discountApplied) {

        discount = calculateDiscount(subtotal);

    }


    const grandTotal = subtotal + gst - discount;


    return {

        subtotal,
        gst,
        discount,
        grandTotal

    };

}



// F. UPDATE CART

function updateCart() {

    renderCart();


    const bill = calculateBill();


    cartCount = cart.reduce(function(total, item) {

        return total + item.quantity;

    }, 0);


    document.getElementById("cartCount").textContent =
        cartCount + (cartCount === 1 ? " Item" : " Items");


    document.getElementById("navCartCount").textContent =
        cartCount;


    document.getElementById("subtotal").textContent =
        "₹" + bill.subtotal.toFixed(2);


    document.getElementById("gst").textContent =
        "₹" + bill.gst.toFixed(2);


    document.getElementById("discount").textContent =
        "₹" + bill.discount.toFixed(2);


    document.getElementById("grandTotal").textContent =
        "₹" + bill.grandTotal.toFixed(2);


    console.log("Cart Updated:", cart);

}



// G. APPLY DISCOUNT

document.getElementById("applyDiscountBtn")
    .addEventListener("click", function() {

        if (cart.length === 0) {

            alert("Please add items to your cart first!");

            return;

        }


        if (discountApplied) {

            alert("Discount is already applied!");

            return;

        }


        discountApplied = true;

        updateCart();

        alert("10% discount applied successfully!");

    });



// H. SEARCH FOOD ITEMS

document.getElementById("foodSearch")
    .addEventListener("input", function() {

        const searchValue = this.value.toLowerCase();

        const cards = document.querySelectorAll(".food-card");


        cards.forEach(function(card) {

            const foodName = card.querySelector("h3")
                .textContent.toLowerCase();

            card.style.display =
                foodName.includes(searchValue) ? "block" : "none";

        });

    });



// I. PLACE ORDER

document.getElementById("placeOrderBtn")
    .addEventListener("click", function() {

        if (cart.length === 0) {

            alert("Your cart is empty! Please add food items.");

            return;

        }


        // Confirmation popup

        const confirmation = confirm(
            "Do you want to place your order?"
        );


        if (!confirmation) {

            alert("Order cancelled!");

            return;

        }


        // Prompt to collect customer name

        const customerName = prompt(
            "Please enter your name:"
        );


        if (customerName === null || customerName.trim() === "") {

            alert("Order not completed. Please enter a valid name.");

            return;

        }


        const bill = calculateBill();


        // Generate order details

        const orderId = Math.floor(Math.random() * 9000) + 1000;


        const orderDetails = {

            orderId: orderId,
            customer: customerName.trim(),
            amount: bill.grandTotal.toFixed(2),
            status: "Success"

        };


        console.log("ORDER DETAILS:", orderDetails);


        // Custom order event

        const orderEvent = new CustomEvent("orderPlaced", {

            detail: {

                orderId: orderId,
                status: "Success"

            }

        });

        document.dispatchEvent(orderEvent);


        // Success notification

        alert(
            "Order placed successfully!\n\n" +
            "Customer: " + orderDetails.customer + "\n" +
            "Order ID: " + orderDetails.orderId + "\n" +
            "Total: ₹" + orderDetails.amount
        );


        document.getElementById("orderMessage").style.display =
            "block";

        document.getElementById("orderMessage").textContent =
            "✓ Thank you, " + customerName +
            "! Your order has been placed successfully.";


        // Reset cart after successful order

        cart = [];

        discountApplied = false;

        updateCart();

    });



// INITIALIZE APPLICATION

(function initializeCanteen() {

    updateCart();

    console.log("Food Menu Loaded Successfully!");

    console.log("GST Rate:", gstRate + "%");

    console.log("Application Ready!");

})();


/* =========================================
   HERO LIBRARIES - TYPEWRITER, PARTICLES, TILT, GSAP
========================================= */

(function initHeroLibraries() {
    window.addEventListener("load", function () {
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        // 1. Typewriter.js for hero tagline
        const taglineEl = document.getElementById("bcTypewriterTagline");
        if (taglineEl && typeof window.Typewriter === "function") {
            const tw = new window.Typewriter(taglineEl, {
                loop: !reducedMotion,
                delay: 55,
                deleteSpeed: 30
            });
            tw.typeString("Fresh Food. Happy Moments.")
                .pauseFor(1800)
                .deleteAll()
                .typeString("Campus Favourites + JS Lab.")
                .pauseFor(1800)
                .start();
        }

        // 2. Particles.js fine salt sprinkle over Masala Dosa
        if (!reducedMotion && document.getElementById("bcCorianderParticles") && typeof window.particlesJS === "function") {
            window.particlesJS("bcCorianderParticles", {
                particles: {
                    number: { value: 65, density: { enable: true, value_area: 260 } },
                    color: { value: ["#ffffff", "#fff7e6", "#f3ead8"] },
                    shape: { type: "circle" },
                    opacity: { value: 0.9, random: true },
                    size: { value: 1.8, random: true },
                    line_linked: { enable: false },
                    move: {
                        enable: true,
                        speed: 2.3,
                        direction: "bottom",
                        random: true,
                        straight: false,
                        out_mode: "out",
                        bounce: false
                    }
                },
                interactivity: {
                    detect_on: "canvas",
                    events: { onhover: { enable: false }, onclick: { enable: false }, resize: true }
                },
                retina_detect: true
            });
        }

        // 3. Vanilla Tilt.js on food cards
        if (!reducedMotion && typeof window.VanillaTilt !== "undefined") {
            window.VanillaTilt.init(document.querySelectorAll(".bc-hero .bc-dish"));
        }

        // 4. GSAP entrance animations
        if (!reducedMotion && typeof window.gsap !== "undefined") {
            window.gsap.from(".bc-hero-content > *", {
                y: 22,
                opacity: 0,
                duration: 0.75,
                stagger: 0.1,
                ease: "power3.out",
                clearProps: "transform"
            });

            window.gsap.from(".bc-hero .bc-dish", {
                scale: 0.94,
                opacity: 0,
                duration: 0.85,
                stagger: 0.14,
                ease: "power2.out",
                clearProps: "transform"
            });
        }
    });
})();