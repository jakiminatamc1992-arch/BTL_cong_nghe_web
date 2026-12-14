(function () {
  const SHIPPING_FEE = 30000;
  const FREE_SHIPPING_LIMIT = 1200000;

  const form = document.getElementById("checkout-form");
  const checkoutContent = document.getElementById("checkout-content");

  const fullnameInput = document.getElementById("fullname");
  const phoneInput = document.getElementById("phone");
  const emailInput = document.getElementById("email");
  const addressInput = document.getElementById("address");

  const fullnameError = document.getElementById("fullname-error");
  const phoneError = document.getElementById("phone-error");
  const emailError = document.getElementById("email-error");
  const addressError = document.getElementById("address-error");
  const paymentError = document.getElementById("payment-error");

  const orderItemsEl = document.getElementById("order-items");
  const subtotalEl = document.getElementById("sum-subtotal");
  const shippingEl = document.getElementById("sum-shipping");
  const totalEl = document.getElementById("sum-total");
  const cartLabelEl = document.getElementById("cart-label");

  const formatMoney = (amount) => `${Number(amount || 0).toLocaleString("vi-VN")} ₫`;

  const escapeHTML = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const getCartItems = () => {
    if (typeof Cart !== "undefined" && typeof Cart.getCart === "function") {
      return Cart.getCart();
    }
    return [];
  };

  const getSubtotal = (items) => {
    if (typeof Cart !== "undefined" && typeof Cart.getTotal === "function") {
      return Number(Cart.getTotal() || 0);
    }
    return items.reduce(
      (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1),
      0
    );
  };

  const clearCartItems = (items) => {
    if (typeof Cart !== "undefined" && typeof Cart.removeFromCart === "function") {
      items.forEach((item) => {
        Cart.removeFromCart(item.id, item.size);
      });
    }
    if (typeof Cart !== "undefined" && typeof Cart.getCart === "function") {
      const remaining = Cart.getCart();
      if (remaining.length > 0 && typeof Cart.removeFromCart === "function") {
        [...remaining].forEach((item) => Cart.removeFromCart(item.id, item.size));
      }
    }
  };

  const updateCartLabel = (items) => {
    if (!cartLabelEl) return;
    const totalQty = items.reduce((sum, item) => sum + Number(item.quantity || 1), 0);
    cartLabelEl.textContent = totalQty > 0 ? `Giỏ hàng (${totalQty})` : "Giỏ hàng";
  };

  const renderSummary = (items) => {
    if (!orderItemsEl || !subtotalEl || !shippingEl || !totalEl) return;

    updateCartLabel(items);

    if (items.length === 0) {
      orderItemsEl.innerHTML = `<p class="empty-cart-note">Giỏ hàng hiện đang trống.</p>`;
      subtotalEl.textContent = formatMoney(0);
      shippingEl.textContent = formatMoney(0);
      totalEl.textContent = formatMoney(0);
      return;
    }

    orderItemsEl.innerHTML = items
      .map((item) => {
        const name = escapeHTML(item.name || "Sản phẩm");
        const qty = Number(item.quantity || 1);
        const sizeText = item.size ? ` · Cỡ ${escapeHTML(item.size)}` : "";
        const lineTotal = Number(item.price || 0) * qty;

        return `
          <div class="summary-item">
            <span>${name}${sizeText} × ${qty}</span>
            <span>${formatMoney(lineTotal)}</span>
          </div>
        `;
      })
      .join("");

    const subtotal = getSubtotal(items);
    const shipping = subtotal >= FREE_SHIPPING_LIMIT ? 0 : SHIPPING_FEE;
    const total = subtotal + shipping;

    subtotalEl.textContent = formatMoney(subtotal);
    shippingEl.textContent = shipping === 0 ? "Miễn phí" : formatMoney(shipping);
    totalEl.textContent = formatMoney(total);
  };

  const clearErrors = () => {
    [fullnameError, phoneError, emailError, addressError, paymentError].forEach((el) => {
      if (el) el.textContent = "";
    });
  };

  const validateForm = (items) => {
    clearErrors();
    let isValid = true;

    const fullname = fullnameInput ? fullnameInput.value.trim() : "";
    const phone = phoneInput ? phoneInput.value.trim() : "";
    const email = emailInput ? emailInput.value.trim() : "";
    const address = addressInput ? addressInput.value.trim() : "";
    const payment = form ? form.querySelector('input[name="payment"]:checked') : null;

    if (!fullname) {
      fullnameError.textContent = "Vui lòng nhập họ và tên.";
      isValid = false;
    } else if (fullname.length < 2) {
      fullnameError.textContent = "Họ và tên phải có ít nhất 2 ký tự.";
      isValid = false;
    }

    const cleanPhone = phone.replace(/[\s.-]/g, "");
    if (!phone) {
      phoneError.textContent = "Vui lòng nhập số điện thoại.";
      isValid = false;
    } else if (!/^(0|\+84)\d{8,10}$/.test(cleanPhone)) {
      phoneError.textContent = "Số điện thoại chưa đúng định dạng (vd: 0901234567).";
      isValid = false;
    }

    if (!email) {
      emailError.textContent = "Vui lòng nhập địa chỉ email.";
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      emailError.textContent = "Địa chỉ email không hợp lệ.";
      isValid = false;
    }

    if (!address) {
      addressError.textContent = "Vui lòng nhập địa chỉ giao hàng.";
      isValid = false;
    } else if (address.length < 8) {
      addressError.textContent = "Vui lòng nhập địa chỉ chi tiết hơn.";
      isValid = false;
    }

    if (!payment) {
      paymentError.textContent = "Vui lòng chọn phương thức thanh toán.";
      isValid = false;
    }

    if (items.length === 0) {
      isValid = false;
      alert("Giỏ hàng đang trống. Vui lòng thêm sản phẩm trước khi đặt hàng.");
    }

    return isValid;
  };

  const renderOrderSuccess = (orderData) => {
    if (!checkoutContent) return;

    checkoutContent.innerHTML = `
      <div class="order-success">
        <h1 class="display page-title">ĐẶT HÀNG THÀNH CÔNG</h1>
        <p>Cảm ơn <strong>${escapeHTML(orderData.customer.fullname)}</strong> đã đặt hàng tại ORIGINAL.</p>
        <p>Mã đơn hàng: <strong>${escapeHTML(orderData.orderId)}</strong></p>
        <p>Tổng thanh toán (${escapeHTML(orderData.payment.toUpperCase())}): <strong>${formatMoney(orderData.total)}</strong></p>
        <p>Giao tới: ${escapeHTML(orderData.customer.address)} (${escapeHTML(orderData.customer.phone)})</p>
        <a class="button button-dark" href="../shop.html">Tiếp tục mua sắm</a>
      </div>
    `;
  };

  let items = getCartItems();
  renderSummary(items);

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      items = getCartItems();

      if (!validateForm(items)) return;

      const subtotal = getSubtotal(items);
      const shipping = subtotal >= FREE_SHIPPING_LIMIT ? 0 : SHIPPING_FEE;
      const total = subtotal + shipping;
      const paymentChecked = form.querySelector('input[name="payment"]:checked');

      const orderData = {
        orderId: `ORD-${Date.now().toString().slice(-6)}`,
        createdAt: new Date().toISOString(),
        customer: {
          fullname: fullnameInput.value.trim(),
          phone: phoneInput.value.trim(),
          email: emailInput.value.trim(),
          address: addressInput.value.trim()
        },
        payment: paymentChecked ? paymentChecked.value : "cod",
        items,
        subtotal,
        shipping,
        total
      };

      localStorage.setItem("original_last_order", JSON.stringify(orderData));
      clearCartItems(items);
      updateCartLabel([]);
      renderOrderSuccess(orderData);
    });
  }
})();
