import type { ActionFunctionArgs } from "react-router-dom";
import { updateProductAvailability } from "../services/ProductService";

export const action = async ({ request }: ActionFunctionArgs) => {
  const data = Object.fromEntries(await request.formData());
  await updateProductAvailability(Number(data.id));
  return {};
};
