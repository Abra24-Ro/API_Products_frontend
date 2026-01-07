import {
  redirect,
  type ActionFunctionArgs,
  type LoaderFunctionArgs,
} from "react-router-dom";
import { getProductById, updateProduct } from "../services/ProductService";
import { toast } from "sonner";

export const loader = async ({ params }: LoaderFunctionArgs) => {
  if (!params.id) return redirect("/");

  const product = await getProductById(+params.id);
  if (!product) {
    return redirect("/");
  }

  return product;
};

export const action = async ({ request, params }: ActionFunctionArgs) => {
  const formData = Object.fromEntries(await request.formData());

  if (!formData.name || !formData.price) {
    toast.error("Todos los campos son obligatorios");
    return { error: "Todos los campos son obligatorios" };
  }

  try {
    if (!params.id) {
      toast.error("Producto no válido");
      return redirect("/");
    }

    await updateProduct(formData, +params.id);

    toast.success("Producto actualizado correctamente");

    return redirect("/");
  } catch (error) {
    toast.error("Error al actualizar el producto");
    console.error(error);
    return { error: "Error al actualizar el producto" };
  }
};
