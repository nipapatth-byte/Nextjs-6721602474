export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2>สินค้าทั้งหมด</h2>
      {children}
    </div>
  );
}
