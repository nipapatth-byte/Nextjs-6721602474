import { products } from "@/app/data/products";

export default function Products() {
  const formatPrice = (price: number) => {
    return price.toLocaleString() + " บาท";
  }

  const grandTotal = products.reduce((total, product) => {
    return total + product.price * product.quantity;
  },0 );

  return (
    <div className="container">
      <h1 className="tital">รายการสินค้า</h1>
      <p className="summary">จำนวนรายการทั้งหมด : {products.length}</p>

      <div className="product-list">
        {products.map((products) => (
          <div key={products.id} className="product-card">
            <h3 className="product-name">{products.name}</h3>
            <span className="product-category">{products.category}</span>
            <p className="product-detail">
              {formatPrice(products.price)} × {products.quantity}
            </p>
            <p>
              {formatPrice(products.price * products.quantity)}
            </p>
          </div>
        ))}
      </div>

      <div className="grand-total">
        <span>ยอดรวมทั้งหมด</span>
        <strong>{formatPrice(grandTotal)}</strong>
      </div>
    </div>
  );
}