import { products } from "@/app/data/products";
import ProductCard from "@/components/ProductCard";
import PageTitle from "@/components/PageTitle";

export default function Product() {
  const total = products.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0,
  );
  return (
    <main className="products-page">
      <PageTitle
        title="สินค้าทั้งหมด"
        subtitle={`ทั้งหมด ${products.length} รายการ มีมูลค่ารวม ${total.toLocaleString()} บาท`}
      />
      <div className="product-list">
        {products.map((products) => {
          let status = "";

          if (products.quantity >= 5) {
            status = "มีสินค้าเพียงพอ";
          } else if (products.quantity >= 3) {
            status = "เหลือน้อย";
          } else {
            status = "ใกล้หมด";
          }

          return (
            <ProductCard key={products.id} product={products} status={status} />
          );
        })}
      </div>
    </main>
  );
}
