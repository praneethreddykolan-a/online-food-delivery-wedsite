let cartCount = 0;
let total = 0;

function addToCart(price) {
    cartCount++;
    total += price;

    document.getElementById("cart-count").innerText = cartCount;
    document.getElementById("total").innerText = total;
}