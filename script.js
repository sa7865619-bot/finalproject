let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(name, price){
  cart.push({name, price});
  localStorage.setItem('cart', JSON.stringify(cart));
  alert(name + " added to cart");
}

function displayCart(){
  let cartList = document.getElementById('cartList');
  let cartTotal = document.getElementById('cartTotal');
  if(!cartList) return;
  cartList.innerHTML = '';
  let total = 0;
  cart.forEach(item=>{
    let li = document.createElement('li');
    li.textContent = item.name + " - Rs " + item.price;
    cartList.appendChild(li);
    total += item.price;
  });
  cartTotal.textContent = total;
}

function goToCheckout(){
  window.location.href = 'checkout.html';
}

function goToPayment(){
  window.location.href = 'payment.html';
}

function paymentDone(){
  alert("Payment Successful (Demo Only)");
  cart = [];
  localStorage.removeItem('cart');
  window.location.href = 'index.html';
}

window.onload = function(){
  displayCart();
}
