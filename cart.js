const cartItems =
    document.getElementById("cart-items");

const cart =
    JSON.parse(localStorage.getItem("cart"))
    || [];

cartItems.innerHTML = "";

if (cart.length === 0) {

    cartItems.innerHTML =
        "<p>Cart is empty</p>";
}

else {

    cart.forEach(item => {

        const li =
            document.createElement("li");

        li.textContent =
            `Product ID: ${item}`;

        cartItems.appendChild(li);
    });
}