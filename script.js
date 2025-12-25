let data = [
  {
    "id": 1,
    "name": "Wireless Noise Cancelling Headphones",
    "price": 3999,
    "category": "Electronics",
    "description": "Premium over-ear headphones with active noise cancellation.",
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80"
  },
  {

    "id": 2,
    "name": "Nike Running Shoes",
    "price": 3499,
    "category": "Footwear",
    "description": "Lightweight running shoes with superior comfort.",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80"
  },
  {
    "id": 3,
    "name": "Bluetooth Portable Speaker",
    "price": 2499,
    "category": "Audio",
    "description": "Compact speaker with powerful sound.",
    "image": "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?auto=format&fit=crop&w=1200&q=80"
  },
  {
    "id": 4,
    "name": "Mechanical Gaming Keyboard",
    "price": 3299,
    "category": "Accessories",
    "description": "RGB backlit mechanical keyboard for gamers.",
    "image": "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=1200&q=80"
  },
  {
    "id": 5,
    "name": "Wireless Mouse",
    "price": 999,
    "category": "Accessories",
    "description": "Ergonomic wireless mouse for smooth tracking.",
    "image": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=1200&q=80"
  },
  {
    "id": 6,
    "name": "Laptop Backpack",
    "price": 1999,
    "category": "Bags",
    "description": "Water-resistant laptop backpack with smart storage.",
    "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80"
  },
  {
    "id": 7,
    "name": "DSLR Camera",
    "price": 45999,
    "category": "Photography",
    "description": "Professional DSLR camera with fast autofocus.",
    "image": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80"
  },
  {
    "id": 8,
    "name": "Smartphone",
    "price": 24999,
    "category": "Mobile",
    "description": "High-performance smartphone with stunning display.",
    "image": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80"
  },
  {
    "id": 9,
    "name": "Smart Fitness Watch",
    "price": 5499,
    "category": "Wearables",
    "description": "Track your fitness, heart rate, sleep and notifications.",
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80"

  },
  {
    "id": 10,
    "name": "Coffee Maker",
    "price": 4999,
    "category": "Home Appliances",
    "description": "Automatic coffee maker with rich aroma brewing.",
    "image": "https://images.unsplash.com/photo-1520970014086-2208d157c9e2?auto=format&fit=crop&w=1200&q=80"
  }
];



//   Displaying all products in left side fromjson data
let productsSide = document.querySelector(".products")

let sum = ''
data.forEach(function (elem) {

  sum += `<div id="${elem.id}" class="product-card">
                <img src="${elem.image}" alt="Product">
                <h3>${elem.name}</h3>
                <p>${elem.description}</p>
                <div class="product-footer">
                    <span class="price">₹${elem.price}</span>
                    <button>Add to Cart</button>
                    </div>
                    </div>`

});

productsSide.innerHTML = sum;


//  add products feature
let addBtn = document.querySelectorAll(".product-card button")
let cartSide = document.querySelector(".addedproducts")
let counter = document.querySelector("#cart-items")
let EmptyCartMessage = document.querySelector("#emptycart")
let totalPrice = document.querySelector(".cart-footer h3")
// let cart = []
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// local storage functions
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart))
}

function updateButtons() {
  addBtn.forEach(function (btn, idx) {
    let product = data[idx]

    if (cart.some(item => item.id === product.id)) {
      btn.innerHTML = "Added";
      btn.classList.add("added-btn");
    } else {
      btn.innerHTML = "Add to Cart";
      btn.classList.remove("added-btn");
    }


  })
}

// step-2 (Make display function)

function displayAddedProducts() {

  let addedProducts = ''
  let totalSum = 0
  cart.forEach(function (elem, index) {
    addedProducts += `<div class="cart-item">
    <div>
    <p class="cart-name">${elem.name}</p>
    <span class="cart-price">₹${elem.price}</span>
    </div>
    <button class="remove-btn" data-index="${index}">Remove</button>
    </div>`

    totalSum += elem.price
  })

  cartSide.innerHTML = addedProducts
  counter.innerHTML = cart.length
  totalPrice.innerHTML = "₹" + totalSum

  // EMPTY CART MESSAGE
  if (cart.length === 0) {
    EmptyCartMessage.innerHTML = "Your Cart is empty right now!"
  } else {
    EmptyCartMessage.innerHTML = ""
  }

}


// step-1 (addBtn pe event lagana)
addBtn.forEach(function (btn, idx) {

  btn.addEventListener("click", function () {
    let selectedProduct = data[idx]

    if (!cart.includes(selectedProduct)) {
      cart.push(selectedProduct)
      btn.innerHTML = `Added <i class="ri-check-double-line"></i>`
    } else {
      alert("Product already in cart!");
    }

    saveCart()
    displayAddedProducts();
    updateButtons()

  })

})







// remove btn

cartSide.addEventListener("click", function (e) {

  if (e.target.classList.contains("remove-btn")) {
    let idx = e.target.dataset.index
    let removedProduct = cart[idx]  // remove hone wala product
    cart.splice(idx, 1)
    // btn.innerHTML = "Add to Cart"
    // Wapas button reset
    let allBtns = document.querySelectorAll(".product-card button")
    allBtns.forEach(function (btn, i) {
      if (data[i] === removedProduct) {
        btn.innerHTML = "Add to Cart"
        btn.style.backgroundColor = ""  // original color
        saveCart()
        displayAddedProducts()
        updateButtons()
      }

    })
  }
})



// Theme CHnage Button
let body = document.body;
let ThemeChangeBtn = document.querySelector(".ThemeChange");

// PAGE LOAD: localStorage se theme check
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark-theme");
  ThemeChangeBtn.innerHTML = `<i class="ri-sun-fill"></i>`;
} else {
  ThemeChangeBtn.innerHTML = `<i class="ri-moon-fill"></i>`;
}

// CLICK EVENT: theme toggle
ThemeChangeBtn.addEventListener("click", function () {
  body.classList.toggle("dark-theme");

  // ICON CHANGE
  if (body.classList.contains("dark-theme")) {
    ThemeChangeBtn.innerHTML = `<i class="ri-sun-fill"></i>`;
    localStorage.setItem("theme", "dark");  // save dark theme
  } else {
    ThemeChangeBtn.innerHTML = `<i class="ri-moon-fill"></i>`;
    localStorage.setItem("theme", "light"); // save light theme
  }
});



// PAGE LOAD PAR CALL
displayAddedProducts()
updateButtons();
