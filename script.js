// 1. Global Variables
const canteenName = "Campus Canteen";
const gstRate = 5;
let cartCount = 3;
var legacyVariable = "I am a var variable";

// 2. Function to explore scope
function exploreScope() {

    // Accessing global variables
    console.log("Global Scope:");
    console.log("Canteen Name:", canteenName);
    console.log("GST Rate:", gstRate);
    console.log("Cart Count:", cartCount);
    console.log("Legacy Variable:", legacyVariable);


    // Function-scoped variable
    var functionVariable = "I belong to the function";

    console.log("\nFunction Scope:");
    console.log(functionVariable);


    // Block-scoped variables
    if (true) {
        let blockVariable = "I belong to the block";
        const blockConstant = "I am block scoped";

        console.log("\nBlock Scope:");
        console.log(blockVariable);
        console.log(blockConstant);
    }


    // Nested Function - Lexical Scope
    let outerMessage = "Hello from outer function";

    function nestedFunction() {
        console.log("\nLexical Scope:");
        console.log(outerMessage);
    }

    nestedFunction();


    // Display summary in HTML
    document.getElementById("scopeOutput").textContent =
        `Canteen: ${canteenName} | GST: ${gstRate}% | Cart Items: ${cartCount}. Check the Console for scope details!`;
}


// 3. Button Event Listener
document.getElementById("scopeBtn")
    .addEventListener("click", exploreScope);