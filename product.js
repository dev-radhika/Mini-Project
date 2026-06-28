let params = new URLSearchParams(window.location.search);
let id = params.get("id");

fetch(`https://dummyjson.com/products/${id}`)
.then(res => res.json())
.then(data => {

    let details = document.getElementById("details");

    details.innerHTML = `
    
        <div class="left">

            <img src="${data.thumbnail}">

        </div>

        <div class="right">

            <h1>${data.title}</h1>

            <h3>Discount : ${Math.ceil(data.discountPercentage)}%</h3>

            <h3>Rating :  ${data.rating}</h3>

            <h3>Stock Left : ${data.stock}</h3>

            <p>${data.description}</p>

            <h2>${Math.ceil(data.price * 95)}</h2>

            <button>Buy Now</button>

        </div>

    `;

});