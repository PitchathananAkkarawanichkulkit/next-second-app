export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      <h1 className="text-3xl font-bold text-center mt-8 mb-4 text-blue-600">
        SAU Product SALE
      </h1>
      {children}
      <h3 className="text-center mt-4 mb-8">
        สินค้าดีมีคุณภาพจาก SAU. All rights reserved.
      </h3>
    </section>
  );
}
