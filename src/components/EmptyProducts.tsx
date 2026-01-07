// components/EmptyProducts.tsx
import { Link } from "react-router-dom";

export const EmptyProducts = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <h3 className="text-xl font-semibold text-[#E4E7EB] mb-2">
        No hay productos
      </h3>
      <p className="text-sm text-[#9CA3AF] mb-6">
        Aún no has agregado productos a tu inventario.
      </p>

      <Link
        to="/productos/nuevo"
        className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition"
      >
        Crear producto
      </Link>
    </div>
  );
};
