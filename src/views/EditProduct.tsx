import {
  Form,
  Link,
  useActionData,
  useLoaderData,
  useNavigation,
} from "react-router-dom";
import { Save, ArrowLeft, Loader } from "lucide-react";
import type { Product } from "../types";
import { ErrorMessage } from "../components/ErrorMessage";

 const EditProduct = () => {
  const product = useLoaderData() as Product;
  const actionData = useActionData() as { error?: string };

  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-10 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-3xl font-semibold text-[#E4E7EB] mb-2">
            Editar producto
          </h2>
          <p className="text-[#9CA3AF] text-sm leading-relaxed">
            Actualiza la información del producto seleccionado.
          </p> 
        </div>

        {/* Back */}
        <Link
          to="/"
          className="hidden sm:flex items-center gap-2 text-sm text-[#9CA3AF] hover:text-[#E4E7EB] transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver
        </Link>
      </div>

      {actionData?.error && (
        <div className="mb-6">
          <ErrorMessage>{actionData.error}</ErrorMessage>
        </div>
      )}

      {/* Form Card */}
      <Form
        method="post"
        className="bg-[#1B2235]/90 backdrop-blur border border-white/5 rounded-2xl p-6 sm:p-8 space-y-6 shadow-lg"
      >
        {/* Name */}
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-[#E4E7EB] mb-2"
          >
            Nombre del producto
          </label>
          <input
            id="name"
            name="name"
            type="text"
            defaultValue={product.name}
            className="w-full rounded-xl bg-[#13182B] border border-white/10 px-4 py-3 text-[#E4E7EB]
              placeholder-[#6B7280] outline-none transition
              focus:border-[#00ED64] focus:ring-2 focus:ring-[#00ED64]/30"
          />
        </div>

        {/* Price */}
        <div>
          <label
            htmlFor="price"
            className="block text-sm font-medium text-[#E4E7EB] mb-2"
          >
            Precio
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280] text-sm">
              S/
            </span>
            <input
              id="price"
              name="price"
              type="number"
              defaultValue={product.price}
              className="w-full rounded-xl bg-[#13182B] border border-white/10 pl-10 pr-4 py-3 text-[#E4E7EB]
                placeholder-[#6B7280] outline-none transition
                focus:border-[#00ED64] focus:ring-2 focus:ring-[#00ED64]/30"
            />
          </div>
        </div>

        {/* Availability */}
        <div className="flex items-center justify-between rounded-xl border border-white/5 bg-[#13182B] p-4">
          <div>
            <p className="text-sm font   -medium text-[#E4E7EB]">
              Disponibilidad
            </p>
            <p className="text-xs text-[#9CA3AF]">
              Controla si el producto está disponible para la venta
            </p>
          </div>

          <label className="inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              name="availability"
              defaultChecked={product.availability}
              className="sr-only peer"
            />
            <div
              className="relative w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer
                peer-checked:bg-[#00ED64]
                after:content-[''] after:absolute after:top-[2px] after:left-[2px]
                after:bg-[#0A0E1A] after:rounded-full after:h-5 after:w-5
                after:transition-all peer-checked:after:translate-x-full"
            ></div>
          </label>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className={`cursor-pointer flex-1 flex items-center justify-center gap-2 rounded-xl
    font-semibold py-3 transition-all duration-200
    ${
      isSubmitting
        ? "bg-[#00ED64]/40 text-[#0A0E1A]/60 cursor-not-allowed"
        : "bg-gradient-to-r from-[#00ED64] to-[#00C853] hover:from-[#00C853] hover:to-[#00B84A] hover:scale-[1.02]"
    }`}
          >
            {isSubmitting ? (
              <Loader className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            {isSubmitting ? "Guardando..." : "Guardar cambios"}
          </button>
        </div>
      </Form>
    </div>
  );
};

export default EditProduct;
