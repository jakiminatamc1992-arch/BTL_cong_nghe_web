
const getProducts = async () => {
    const response = await fetch("./products.json");
    const products = await response.json();
    return products;
};

const DisplayProducts = async () => {
    const products = await getProducts();

    document.querySelector(".product-grid").innerHTML = products
        .map((product, index) => `
            <article class="product-card">
                <a href="infor.html?id=${product.id}">
                    <img
                        class="product-photo"
                        src="${product.image}"
                        alt="${product.alt}"
                        width="321"
                        height="344"
                    />
                    <div class="product-card-copy">
                        <h3>${product.name}</h3>
                        <p class="product-kind">${product.description}</p>
                        <p class="product-price">
                            ${product.price.toLocaleString("vi-VN")} ₫
                        </p>
                    </div>
                </a>
            </article>
        `)
        .join("");
};

DisplayProducts();
