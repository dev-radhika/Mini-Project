let productsBtn = document.getElementById("products");
let main = document.getElementById("main");

productsBtn.addEventListener("click", showProducts);

function showProducts(e){

    e.preventDefault();

    main.innerHTML = "";

    fetch("https://dummyjson.com/products?limit=500")
    .then(res => res.json())
    .then(data => {

        let outer = document.createElement("div");
        outer.id = "outer";

        data.products.forEach((el)=>{

            let card = document.createElement("div");
            card.className = "card";

           card.innerHTML = `
                 <img src="${el.thumbnail}">

                   <h3>${el.title}</h3>

                <div class="price-cart">
                    <h3>price:${Math.ceil(el.price*95)}</h3>
                    <button>Add to Cart</button>
                    </div>

                     <p>${el.category}</p>
                      `;
                   
                      card.style.cursor = "pointer";
 
                        card.addEventListener("click", function () {

                       window.location.href = `product.html?id=${el.id}`;

});

            outer.append(card);
        });

        main.append(outer);
    });
}