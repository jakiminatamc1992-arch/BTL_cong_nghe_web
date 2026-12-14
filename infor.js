const getProducts = async () => {
  const response = await fetch("./products.json");
  const products = await response.json();
  return products;
};

const DisplayInfor = async () => {
    const products = await getProducts();

    const id = Number(
        new URLSearchParams(window.location.search).get("id")
    );

    const product = products.find(item => item.id === id);

    if (!product) {
        console.log("Không tìm thấy sản phẩm");
        return;
    }

    document.querySelector(".product-title").textContent = product.name;
    document.querySelector(".detail-price").textContent =
        product.price.toLocaleString("vi-VN") + " ₫";

    document.querySelector(".detail-photo").src = product.image;
    document.querySelector(".detail-photo").alt = product.alt;

    document.querySelector(".detail-description").textContent =
        product.description;

    document.querySelector("#product-detail").hidden = false;
};

DisplayInfor();
