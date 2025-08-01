let products = [];
let shop_icon = document.querySelector(".shop_icon");
let shoppingList = document.querySelector(".shopping_list");
let pro_price;
let pro_name;
let total_price = 0;
shop_icon.addEventListener("click", function () {
  if (shoppingList.classList.contains("hidden")) {
    shoppingList.classList.remove("hidden");
    shoppingList.classList.add("show");
  } else {
    shoppingList.classList.remove("show");
    shoppingList.classList.add("hidden");
  }
});
function shop(event) {
  //   event.preventDefault();
  //   console.log("a");

  let cards = Array.from(document.querySelectorAll(".card"));

  cards.forEach(function (card) {
    if (card.contains(event.target)) {
      pro_price = card.querySelector(".pro-price").innerText;
      pro_name = card.querySelector(".pro-name").innerText;
      products.push({
        name: pro_name,
        price: pro_price,
        // totalPrice: parseInt(pro_price),
      });
      total_price += parseFloat(pro_price);
      //   console.log(pro_name + pro_price);
    }
  });
  console.log(products);
  additem();
}

{
  /* <div class="Product_container">
<div class="item d-flex">
  <p class="my-3 me-4">
    urun 1/ 100 <span class="text-success">$</span>
  </p>
  <button class="btn btn-danger text-white btn-sm mx-auto my-2">
    delete
  </button>
</div>
<div class="item d-flex">
  <p class="my-3 me-4">
    urun 1/ 100 <span class="text-success">$</span>
  </p>
  <button class="btn btn-danger text-white btn-sm mx-auto my-2">
    delete
  </button>
</div>
<div class="item d-flex">
  <p class="my-3 me-4">
    urun 1/ 100 <span class="text-success">$</span>
  </p>
  <button class="btn btn-danger text-white btn-sm mx-auto my-2">
    delete
  </button>
</div>
</div> */
}

function additem() {
  console.log("additem:::::: " + products);

  let Product_container = document.querySelector(".Product_container");
  Product_container.innerHTML = "";

  products.forEach((product, i) => {
    let item = document.createElement("div");

    item.innerHTML = `
<div class="item d-flex">
  <p class="my-3 me-4">
    ${product.name} / ${product.price} 
  </p>
    <button
        class="btn btn-danger text-white btn-sm mx-auto my-2"
        onclick="deleteTask(${i})"
      >
        delete
      </button>
         

</div>

`;
    console.log("prooooooooooooooooo" + products.length);
    Product_container.append(item);
  });

  console.log(total_price);
  document.querySelector(
    ".total_price"
  ).innerHTML = `${total_price} <i class="fa-solid fa-dollar-sign text-success"></i>`;
  document.querySelector(".badge").innerText = products.length;
}

function deleteTask(index) {
  total_price -= parseInt(products[index].price);

  products.splice(index, 1);
  additem();
}
