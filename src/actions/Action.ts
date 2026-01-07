import { redirect, type ActionFunctionArgs } from "react-router-dom";
import { addProduct } from "../services/ProductService";
import { toast } from "sonner";

export const action = async ({ request }: ActionFunctionArgs) => {
  const formData = Object.fromEntries(await request.formData());

  if (!formData.name || !formData.price) {
    toast.error("Todos los campos son obligatorios");
    return { error: "Todos los campos son obligatorios" };
  }

  try {
    await addProduct(formData);

    toast.success("Producto creado correctamente");

    return redirect("/");
  } catch (error) {
    toast.error("Error al crear el producto");
    console.error(error);
    return { error: "Error al crear el producto" };
  }
};
