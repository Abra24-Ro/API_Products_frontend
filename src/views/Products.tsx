import { useLoaderData } from "react-router-dom";
import { ProductDetails } from "../components/ProductDetails";
import { EmptyProducts } from "../components/EmptyProducts";
import type { Product } from "../types";

const Products = () => {
  const data = useLoaderData() as { products?: Product[]; error?: string };

  if (data?.error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <div className="text-red-400 text-lg mb-2">
          {" "}
          Error al cargar productos
        </div>
        <p className="text-[#9CA3AF] text-sm">{data.error}</p>
      </div>
    );
  }

  const products = Array.isArray(data?.products) ? data.products : [];
  const isEmpty = products.length === 0;

  if (isEmpty) return <EmptyProducts />;

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-3xl font-semibold text-[#E4E7EB] mb-1">
          Productos
        </h2>
        <p className="text-[#9CA3AF] text-sm">
          Gestiona tu inventario de productos
        </p>
      </div>

      {/* Desktop */}
      <div className="hidden md:block bg-[#1B2235] border border-white/5 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/5">
              <th className="text-left p-4 text-sm font-semibold text-[#E4E7EB]">
                Producto
              </th>
              <th className="text-left p-4 text-sm font-semibold text-[#E4E7EB]">
                Precio
              </th>
              <th className="text-left p-4 text-sm font-semibold text-[#E4E7EB]">
                Disponibilidad
              </th>
              <th className="text-right p-4 text-sm font-semibold text-[#E4E7EB]">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <ProductDetails key={product.id} product={product} />
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile */}
      <div className="md:hidden space-y-4">
        {products.map((product) => (
          <ProductDetails key={product.id} product={product} variant="card" />
        ))}
      </div>
    </div>
  );
};

export default Products;
