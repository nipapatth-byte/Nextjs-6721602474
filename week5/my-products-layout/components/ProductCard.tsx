export type ProductCardProps = {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
};

export default function ProductCard ({product,status} : {product: ProductCardProps, status: string}) {
    return (
        <div className="product-card" key={product.id}>
              <p className="product-category">{product.category}</p>
              {product.price > 1000 && (
                <span className="product-expensive">สินค้าราคาสูง</span>
              )}

              <h3 className="product-name">{product.name}</h3>
              <p className="product-quantity">คงเหลือ {product.quantity} ชิ้น</p>
              <p className="product-price">{product.price.toLocaleString()}</p>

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
    )
}