let total = 0;

function addToCart(name, price) {
    let cartList = document.getElementById("cartList");

    let li = document.createElement("li");
    li.textContent = name + " - ₹" + price;

    cartList.appendChild(li);

    total += price;
    document.getElementById("total").textContent = total;
}

function placeOrder() {
    if (total === 0) {
        alert("Please select at least one item!");
    } else {
        alert("🍦 Thank you for your order! Total Bill: ₹" + total);
        document.getElementById("cartList").innerHTML = "";
        total = 0;
        document.getElementById("total").textContent = total;
    }
}