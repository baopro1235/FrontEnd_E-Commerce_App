# FrontEnd_E-Commerce_App
project app thương mại điện tử bán sơn

## chạy dự án

```bash
npm install
npm run dev
```

Mở địa chỉ hiện trong terminal để xem giao diện giỏ hàng

## kiểm tra build

```bash
npm run build
```

## giỏ hàng hiện tại

- lần đầu mở trang dùng dữ liệu mẫu trong `src/data/cartItems.ts`
- hiển thị thông tin sơn, số lượng, thành tiền và tạm tính
- tăng giảm số lượng, xóa sản phẩm và tự tính tạm tính
- lưu giỏ hàng bằng localStorage, giỏ trống vẫn được giữ khi tải lại trang
- CartProvider và useCart nằm trong `src/contexts/CartContext.tsx`
- trang sản phẩm có thể gọi addToCart, header có thể lấy totalQuantity từ useCart
- chưa có header và chức năng thanh toán
- giá sản phẩm chỉ dùng để minh họa
