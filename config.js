const products = [
    {
        name: "",
        category: "",
        price: "",
        image: "images/"
    },

];

const DisplayProducts = () => {
    document.querySelector(".product-grid").innerHTML =
        products.map((product, index) => `
            copy code cua nguyen vao day
        `).join("");
};

DisplayProducts();
