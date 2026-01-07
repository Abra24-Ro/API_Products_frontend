import { redirect, type ActionFunctionArgs } from "react-router-dom";
import { deleteProduct } from "../services/ProductService";
import { toast } from "sonner";


export const action = async ({ params }: ActionFunctionArgs) => {
  if (params.id !== undefined) {
    await deleteProduct(Number(params.id));
    toast.success("Producto eliminado");
    return redirect("/");
  }
};
