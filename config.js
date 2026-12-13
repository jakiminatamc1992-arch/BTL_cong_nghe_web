

const DisplayProducts = () => {
    document.querySelector(".product-grid").innerHTML =
        products.map((product, index) => `
            copy code cua nguyen vao day
        `).join("");
};

DisplayProducts();


// thêm id class cho trang thanh toán bên html

const validateForm = () => {
    // Lay gia tri tu cac o input
    const fullname = document.querySelector("#fullname").value.trim();
    const phone = document.querySelector("#phone").value.trim();
    const email = document.querySelector("#email").value.trim();
    const address = document.querySelector("#address").value.trim();
    const payment = document.querySelector('input[name="payment"]:checked');

    // Xoa thong bao loi cu
    document.querySelectorAll(".error").forEach(error => {
        error.textContent = "";
    });

    let isValid = true;

    // Kiem tra ho ten
    if (fullname === "") {
        document.querySelector("#fullname-error").textContent =
            "Vui long nhap ho ten";
        isValid = false;
    }

    // Kiem tra so dien thoai
    if (phone === "") {
        document.querySelector("#phone-error").textContent =
            "Vui long nhap so dien thoai";
        isValid = false;
    }

    // Kiem tra email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        document.querySelector("#email-error").textContent =
            "Vui long nhap email";
        isValid = false;
    } else if (!emailRegex.test(email)) {
        document.querySelector("#email-error").textContent =
            "Email khong hop le";
        isValid = false;
    }

    // Kiem tra dia chi
    if (address === "") {
        document.querySelector("#address-error").textContent =
            "Vui long nhap dia chi";
        isValid = false;
    }

    // Kiem tra phuong thuc thanh toan
    if (!payment) {
        document.querySelector("#payment-error").textContent =
            "Vui long chon phuong thuc thanh toan";
        isValid = false;
    }

    return isValid;
};

// Xu ly submit form
document.querySelector("#checkout-form").addEventListener("submit", (e) => {
    e.preventDefault();

    if (validateForm()) {
        alert("Thong tin hop le! Tien hanh dat hang.");
    }
});


const cartContainer = document.querySelector("#cart-container");
const cartSummary = document.querySelector("#cart-summary");

function displayCart() { // hàm giỏ hàng
    
    // Lay du lieu gio hang
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Neu gio hang trong
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart">
                <h3>Giỏ hàng của bạn đang trống.</h3>
                <a href="shop.html">Khám phá cửa hàng →</a>
            </div>
        `;

        cartSummary.innerHTML = "";
        return;
    }

    // Hien thi danh sach san pham
    cartContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">

            <div class="cart-info">
                <h3>${item.name}</h3>
                <p>${item.category}</p>
                <p>Số lượng: ${item.quantity}</p>
            </div>

            <strong>
                ${(item.price * item.quantity).toLocaleString("vi-VN")} đ
            </strong>
        </div>
    `).join("");

    // Tinh tien
    const subtotal = cart.reduce(
        (total, item) => total + item.price * item.quantity, 0
    );

    const shipping = 30000;
    const total = subtotal + shipping;

    // Hien thi tom tat don hang
    cartSummary.innerHTML = `
        <div class="summary-box">
            <h3>TÓM TẮT ĐƠN HÀNG</h3>

            <p>
                <span>Tạm tính</span>
                <span>${subtotal.toLocaleString("vi-VN")} đ</span>
            </p>

            <p>
                <span>Phí vận chuyển</span>
                <span>${shipping.toLocaleString("vi-VN")} đ</span>
            </p>

            <hr>

            <p class="total">
                <strong>Tổng cộng</strong>
                <strong>${total.toLocaleString("vi-VN")} đ</strong>
            </p>

            <a href="checkout.html" class="checkout-btn">
                Tiến hành thanh toán →
            </a>
        </div>
    `;
}

displayCart();
