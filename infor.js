const getProducts = async () => {
  const response = await fetch("./products.json");
  const products = await response.json();
  return products;
};

const DisplayInfor = async () => {
  const products = await getProducts();

  const url = window.location.search;
  const id = Number(url.split("=")[1]);

  const product = products.find((item) => item.id === id);

  if (!product) {
    document.querySelector(".product-title").innerHTML =
      "Không tìm thấy sản phẩm";
    return;
  }
  

  document.querySelector(".product-title").innerHTML = product.name;

  document.querySelector(".detail-price").innerHTML =
    product.price.toLocaleString("vi-VN") + " ₫";

  document.querySelector(".detail-photo").src = product.image;
  document.querySelector(".detail-photo").alt = product.alt;

  document.querySelector(".detail-description").innerHTML = product.description;

  document.querySelector("#product-detail").classList.add("loaded");
  document.querySelector("#product-detail").hidden = false;
};

DisplayInfor();
