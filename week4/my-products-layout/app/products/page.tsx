import { products } from "@/app/data/products";

export default function Home() {
  const formatPrice = (price: number) => {
    return price.toLocaleString() + " บาท";
  };

  const getStatus = (quantity: number) => {
    if (quantity >= 5) {
      return "มีสินค้าเพียงพอ";
    } else if (quantity >= 3) {
      return "เหลือน้อย";
    } else {
      return "ใกล้หมด";
    }
  };

  return (
    <div className="container">
      <p className="summary">จำนวนสินค้าทั้งหมด : {products.length}</p>

      <div className="product-list">
        {products.map((products) => {
          const status = getStatus(products.quantity);
          return (
            <div key={products.id} className="product-card">
              <p className="product-category">{products.category}</p>

              {products.price > 1000 && (
                <span className="product-expensive">สินค้าราคาสูง</span>
              )}

              <h3 className="product-name">{products.name}</h3>
              <p className="product-quantity">
                คงเหลือ {products.quantity} ชิ้น
              </p>
              <p className="product-price">{formatPrice(products.price)}</p>

              {/* Ternary เปลี่ยนสีตามสถานะ */}
              <span
                className={`rounded-full px-3 ${
                  status === "มีสินค้าเพียงพอ"
                    ? "bg-green-100 text-green-700"
                    : status === "เหลือน้อย"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-red-100 text-red-700"
                }`}
              >
                {status}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
