const products = [
{
name:"Apple",
price:120,
img:"https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=400"
},
{
name:"Banana",
price:60,
img:"https://upload.wikimedia.org/wikipedia/commons/8/8a/Banana-Single.jpg"
},
{
name:"Milk",
price:50,
img:"https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400"
},
{
name:"Bread",
price:40,
img:"https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=400"
},
{
name:"Tomato",
price:30,
img:"https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400"
},
{
name:"Potato",
price:25,
img:"https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400"
}
];

let cart = [];

const productList = document.getElementById("product-list");
const cartDiv = document.getElementById("cart");
const cartCount = document.getElementById("cart-count");
const totalSpan = document.getElementById("total");

/* SHOW PRODUCTS */

function displayProducts(list){

productList.innerHTML="";

list.forEach((product)=>{

const div=document.createElement("div");
div.className="product";

div.innerHTML=`
<img src="${product.img}">
<h3>${product.name}</h3>
<p>₹${product.price}</p>
<button>Add to Cart</button>
`;

const btn = div.querySelector("button");

btn.addEventListener("click",function(){
addToCart(product);
});

productList.appendChild(div);

});

}

displayProducts(products);

/* ADD TO CART */

function addToCart(product){

cart.push(product);
updateCart();

}

/* UPDATE CART */

function updateCart(){

cartDiv.innerHTML="";
let total=0;

cart.forEach((item,index)=>{

const div=document.createElement("div");
div.className="cart-item";

div.innerHTML=`
<span>${item.name} - ₹${item.price}</span>
<button class="remove-btn">Remove</button>
`;

const removeBtn = div.querySelector("button");

removeBtn.addEventListener("click",function(){
removeItem(index);
});

cartDiv.appendChild(div);

total+=item.price;

});

cartCount.textContent=cart.length;
totalSpan.textContent=total;

}

/* REMOVE ITEM */

function removeItem(index){

cart.splice(index,1);
updateCart();

}

/* SEARCH */

document.getElementById("search").addEventListener("keyup",function(){

const value=this.value.toLowerCase();

const filtered=products.filter(product =>
product.name.toLowerCase().includes(value)
);

displayProducts(filtered);

});

/* CHECKOUT */

document.getElementById("checkout-btn").addEventListener("click",function(){

if(cart.length===0){
alert("Your cart is empty");
return;
}

alert("Order placed successfully!");

cart=[];
updateCart();

});