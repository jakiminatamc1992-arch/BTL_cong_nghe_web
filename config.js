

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
