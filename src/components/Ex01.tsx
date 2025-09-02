import React, { useMemo } from "react";

const cartItems = [
  { id: 1, name: "Sản phẩm A", price: 100000, quantity: 2 },
  { id: 2, name: "Sản phẩm B", price: 200000, quantity: 1 },
];

export default function Ex01() {
  const total = useMemo(() => {
    console.log("Recalculating total...");
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cartItems]);

  return (
    <div>
      <h2>Giỏ hàng</h2>
      <ul>
        {cartItems.map((item) => (
          <li key={item.id}>
            {item.name} - Giá: {item.price.toLocaleString()}đ - SL:{" "}
            {item.quantity}
          </li>
        ))}
      </ul>
      <h3>Tổng đơn hàng: {total.toLocaleString()}đ</h3>
    </div>
  );
}
