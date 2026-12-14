const SHIPPING_FEE = 30000;
const FREE_SHIPPING_LIMIT = 1200000;

const formatMoney = (amount) => {
    return `${amount.toLocaleString("vi-VN")} ₫`;
};

const getVariantText = (item) => {
    if (!item.alt) return `Cỡ ${item.size}`;

    const variant = item.alt
        .replace(item.name, "")
        .replace(/^(áo thun|quần|áo hoodie|mũ)\s*/i, "")
        .replace(/^màu\s*/i, "")
        .trim();

    const color = variant.charAt(0).toUpperCase() + variant.slice(1);

    return variant ? `${color} · Cỡ ${item.size}` : `Cỡ ${item.size}`;
};

const renderCart = () => {
    const cart = Cart.getCart();

    const cartContainer = document.querySelector("#cart-container");
    const cartSummary = document.querySelector("#cart-summary");
    const emptyCart = document.querySelector("#empty-cart");
    const cartLayout = document.querySelector(".cart-layout");

    // Kiểm tra giỏ hàng trống
    if (cart.length === 0) {
        cartLayout.hidden = true;
        emptyCart.hidden = false;
        return;
    }

    cartLayout.hidden = false;
    emptyCart.hidden = true;

    // Hiển thị danh sách sản phẩm
    cartContainer.innerHTML = cart.map(item => `
    <div class="cart-row">
        <img src="../${item.image}" alt="${item.alt}">

        <div class="cart-row-info">
            <h3>${item.name}</h3>

            <p>${getVariantText(item)}</p>

            <div class="cart-quantity">
                <span>Số lượng: ${item.quantity}</span>

                <div class="quantity-control">
                    <button data-action="decrease"
                        data-id="${item.id}"
                        data-size="${item.size}">−</button>

                    <button data-action="increase"
                        data-id="${item.id}"
                        data-size="${item.size}">+</button>

                    <button class="remove-product"
                        data-action="remove"
                        data-id="${item.id}"
                        data-size="${item.size}">Xóa</button>
                </div>
            </div>
        </div>

        <p class="cart-row-price">
            ${formatMoney(item.price * item.quantity)}
        </p>
    </div>
`).join("");
    // Tính tổng tiền
const subtotal = Cart.getTotal();

const shipping = subtotal >= FREE_SHIPPING_LIMIT
    ? 0
    : SHIPPING_FEE;

const total = subtotal + shipping;

    cartSummary.innerHTML = `
        <h2 class="summary-title">Tóm tắt đơn hàng</h2>

        <div class="summary-row">
            <span>Tạm tính</span>
            <span>${formatMoney(subtotal)}</span>
        </div>

        <div class="summary-row">
            <span>Phí vận chuyển</span>
            <span>${shipping === 0 ? "Miễn phí" : formatMoney(shipping)}</span>
        </div>

        <hr>

        <div class="summary-row summary-total">
            <span>Tổng tiền</span>
            <span>${formatMoney(total)}</span>
        </div>

        <a class="button button-lime" href="../checkout/checkout.html">
            Tiến hành thanh toán →
        </a>
    `;
};

// Xử lý các nút trong giỏ hàng
document.querySelector("#cart-container").addEventListener("click", (e) => {
    const button = e.target.closest("button[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);
    const size = button.dataset.size;
    const action = button.dataset.action;

    const item = Cart.getCart().find(
        product => product.id === id && product.size === size
    );

    if (!item) return;

    if (action === "increase") {
        Cart.updateQuantity(id, size, item.quantity + 1);
    }

    if (action === "decrease") {
        if (item.quantity === 1) {
            return;
        }

        Cart.updateQuantity(id, size, item.quantity - 1);
    }

    if (action === "remove") {
        Cart.removeFromCart(id, size);
    }

    renderCart();
});

// Khởi chạy
renderCart();
