import { Form, useActionData, useNavigation } from "react-router-dom";
import { ErrorMessage } from "../components/ErrorMessage";
import { Loader2 } from "lucide-react";

 const NewProduct = () => {
  const actionData = useActionData() as { error?: string };
  const navigation = useNavigation();

  const isSubmitting = navigation.state === "submitting";

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-10">
        <h2 className="text-3xl font-semibold text-[#E4E7EB] mb-2">
          Crear nuevo producto
        </h2>
        <p className="text-[#9CA3AF] text-sm leading-relaxed">
          Completa la información básica para registrar un nuevo producto en tu
          inventario.
        </p>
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
            disabled={isSubmitting}
            placeholder="Ej. Laptop Dell XPS 15"
            className="w-full rounded-xl bg-[#13182B] border border-white/10 px-4 py-3 text-[#E4E7EB]
              placeholder-[#6B7280] outline-none transition
              focus:border-[#00ED64] focus:ring-2 focus:ring-[#00ED64]/30
              disabled:opacity-60"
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
              disabled={isSubmitting}
              placeholder="200"
              className="w-full rounded-xl bg-[#13182B] border border-white/10 pl-10 pr-4 py-3 text-[#E4E7EB]
                placeholder-[#6B7280] outline-none transition
                focus:border-[#00ED64] focus:ring-2 focus:ring-[#00ED64]/30
                disabled:opacity-60"
            />
          </div>
        </div>

        {/* Submit */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 rounded-xl
              bg-gradient-to-r from-[#00ED64] to-[#00C853]
              text-[#0A0E1A] font-semibold py-3
              transition-all duration-200
              hover:from-[#00C853] hover:to-[#00B84A]
              disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Guardando...
              </>
            ) : (
              "Registrar producto"
            )}
          </button>
        </div>
      </Form>
    </div>
  );
};

export default NewProduct;
