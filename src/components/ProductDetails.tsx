import { Loader, Package, Pencil, Trash2 } from "lucide-react";
import type { Product } from "../types";
import { formatterCurrent } from "../utils/formatterCurrent";
import { Form, useFetcher, useNavigate, useNavigation } from "react-router-dom";

type Props = {
  product: Product;
  variant?: "table" | "card";
};

export const ProductDetails = ({ product, variant = "table" }: Props) => {
  const fetcher = useFetcher();
  const navigate = useNavigate();

  const handleEdit = () => {
    navigate(`/productos/${product.id}/editar`, {
      state: { product },
    });
  };

  const statusStyles = product.availability
    ? "bg-emerald-500/10 text-emerald-400"
    : "bg-red-500/10 text-red-400";

  const dotStyles = product.availability ? "bg-emerald-400" : "bg-red-400";

  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";

  if (variant === "card") {
    return (
      <>
        <div className="group bg-[#1B2235] border border-white/5 rounded-2xl p-5 space-y-4 transition-all hover:border-white/10 hover:shadow-lg hover:-translate-y-[1px]">
          {/* Header */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#13182B] flex items-center justify-center">
              <Package className="w-5 h-5 text-[#00ED64]" />
            </div>

            <div className="flex-1">
              <p className="text-[#E4E7EB] font-semibold leading-tight">
                {product.name}
              </p>
              <p className="text-sm text-[#9CA3AF]">
                {formatterCurrent(product.price)}
              </p>
            </div>
          </div>

          {/* Status */}
          <fetcher.Form method="POST">
            <button
              type="submit"
              name="id"
              value={product.id}
              className={`cursor-pointer inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${statusStyles}`}
            >
              <span className={`w-2 h-2 rounded-full ${dotStyles}`} />
              {product.availability ? "Disponible" : "Agotado"}
            </button>
          </fetcher.Form>

          {/* Actions */}
          <div className="flex gap-2 pt-3">
            <button
              onClick={handleEdit}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-blue-400 bg-blue-500/10 hover:bg-blue-500/20 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500"
              aria-label="Editar producto"
            >
              <Pencil className="cursor-pointer w-4 h-4" />
              Editar
            </button>

            <Form method="post" action={`/productos/${product.id}/eliminar`}>
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-red-400 bg-red-500/10 hover:bg-red-500/20 transition"
              >
                <Trash2 className="cursor-pointer w-4 h-4" />
                {isSubmitting ? (
                  <Loader className="w-4 h-4 animate-spin" />
                ) : (
                  "Eliminar"
                )}
              </button>
            </Form>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <tr className="group border-b border-white/5 hover:bg-white/[0.04] transition">
        {/* Product */}
        <td className="p-4">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#13182B] flex items-center justify-center">
              <Package className="w-5 h-5 text-[#00ED64]" />
            </div>
            <span className="text-[#E4E7EB] font-semibold">{product.name}</span>
          </div>
        </td>

        {/* Price */}
        <td className="p-4 text-[#E4E7EB] font-medium">
          {formatterCurrent(product.price)}
        </td>

        {/* Status */}
        <td className="p-4">
          <fetcher.Form method="POST">
            <button
              type="submit"
              name="id"
              value={product.id}
              disabled={fetcher.state === "submitting"}
              className={`
        inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold
        transition-all
        ${statusStyles}
        ${
          fetcher.state === "submitting"
            ? "opacity-60 cursor-not-allowed"
            : "hover:scale-[1.03] active:scale-[0.97]"
        }
      `}
            >
              {fetcher.state === "submitting" ? (
                <>
                  <Loader className="w-3 h-3 animate-spin" />
                  Actualizando…
                </>
              ) : (
                <>
                  <span className={`w-2 h-2 rounded-full ${dotStyles}`} />
                  {product.availability ? "Disponible" : "Agotado"}
                </>
              )}
            </button>
          </fetcher.Form>
        </td>

        {/* Actions */}
        <td className="p-4">
          <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition">
            <button
              onClick={handleEdit}
              className="p-2 rounded-lg text-blue-400 hover:bg-blue-500/10 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500"
              aria-label="Editar producto"
            >
              <Pencil className="cursor-pointer w-4 h-4" />
            </button>

            <Form method="post" action={`/productos/${product.id}/eliminar`}>
              <button
                type="submit"
                className="p-2 rounded-lg text-red-400 hover:bg-red-500/10 transition"
                aria-label="Eliminar producto"
              >
                <Trash2 className="cursor-pointer w-4 h-4" />
              </button>
            </Form>
          </div>
        </td>
      </tr>
    </>
  );
};
