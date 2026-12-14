
const CART_KEY = "original_cart";

// Lấy dữ liệu giỏ hàng
const getCart = () => {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
};

// Lưu dữ liệu
const saveCart = (cart) => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCount();
};

// Thêm sản phẩm
const addToCart = (product, size) => {
    const cart = getCart();
    Cart.updateCartCount();

    const existing = cart.find(item =>
        item.id === product.id && item.size === size
    );

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            alt: product.alt,
            size: size,
            quantity: 1
        });
    }

    saveCart(cart);
};

// Xóa sản phẩm
const removeFromCart = (id, size) => {
    const cart = getCart().filter(item =>
        !(item.id === id && item.size === size)
    );

    saveCart(cart);
};

// Cập nhật số lượng
const updateQuantity = (id, size, quantity) => {
    const cart = getCart();

    const item = cart.find(item =>
        item.id === id && item.size === size
    );

    if (item) {
        item.quantity = Math.max(1, quantity);
    }

    saveCart(cart);
};

// Tính tổng tiền
const getTotal = () => {
    return getCart().reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );
};

// Đếm tổng số lượng sản phẩm
const updateCartCount = () => {
    const count = getCart().reduce(
        (total, item) => total + item.quantity,
        0
    );

    document.querySelectorAll(".cart-count").forEach(element => {
        element.textContent = count > 0 ? `(${count})` : "";
    });
};

// Chia sẻ hàm cho cart-page.js
window.Cart = {
    getCart,
    saveCart,
    addToCart,
    removeFromCart,
    updateQuantity,
    getTotal,
    updateCartCount
};

// Xử lý nút thêm vào giỏ ở trang chi tiết
const addButton = document.querySelector("#core-in-cart");

if (addButton) {

    // Lấy URL của products.json dựa trên vị trí cart.js
    const scriptURL = document.currentScript.src;
    const productsURL = new URL("../products.json", scriptURL);

    addButton.addEventListener("change", async () => {

        const id = Number(
            new URLSearchParams(window.location.search).get("id")
        );

        const size = document.querySelector(
            'input[name="size"]:checked'
        )?.value;

        try {
            const response = await fetch(productsURL);

            if (!response.ok) {
                throw new Error("Không tải được products.json");
            }

            const products = await response.json();

            const product = products.find(item => item.id === id);

            if (!product || !size) {
                throw new Error("Không tìm thấy sản phẩm hoặc size");
            }

            if (addButton.checked) {
                addToCart(product, size);
            } else {
                removeFromCart(id, size);
            }

        } catch (error) {
            console.error(error);
            addButton.checked = !addButton.checked;
            alert("Có lỗi khi cập nhật giỏ hàng!");
        }
    });
}

// Khởi tạo số lượng trên header
updateCartCount();
