let productContainer = document.getElementById("productContainer");

let products = JSON.parse(localStorage.getItem("products")) || [];

products.forEach(product => {

    productContainer.innerHTML += `

    <div class="card">

        <img src="${product.image}" width="100%">

        <h2>${product.name}</h2>

        <p>AED ${product.price}</p>

        <button onclick='addToCart(${JSON.stringify(product)})'>
            Add To Cart
        </button>

    </div>

    `;

});



function addToCart(product){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product Added To Basket");

}
let cartCount = document.getElementById("cartCount");

let cartItems = JSON.parse(localStorage.getItem("cart")) || [];

cartCount.innerText = cartItems.length;
function searchProducts(){

    let input = document.querySelector("input").value.toLowerCase();

    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        let title = card.querySelector("h2").innerText.toLowerCase();

        if(title.includes(input)){

            card.style.display = "block";

        }else{

            card.style.display = "none";

        }

    });

}