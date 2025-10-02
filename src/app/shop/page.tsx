import SectionTitle from "@/components/SectionTitle";
import { products } from "@/data/products";

export default function ShopPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <SectionTitle title="Shop Products" />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 mt-10">
        {products.map((product) => (
          <div key={product.id} className="p-6 bg-white shadow rounded-lg">
            <img src={product.image} alt={product.title} className="w-full h-48 object-cover rounded" />
            <h3 className="mt-4 font-semibold">{product.title}</h3>
            <p className="text-gray-600">${product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
