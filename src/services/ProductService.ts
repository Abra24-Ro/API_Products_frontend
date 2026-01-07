import { safeParse } from "valibot";
import {
  DraftProductSchema,
  ProductSchema,
  ProductsSchema,
  type Product,
} from "../types";
import axios from "axios";

type ProductData = {
  [k: string]: FormDataEntryValue;
};

export const addProduct = async (productData: ProductData) => {
  try {
    const result = safeParse(DraftProductSchema, {
      name: productData.name,
      price: +productData.price,
      availability: true,
    });
    if (!result.success) {
      throw new Error("Datos no validos");
    }

    const url = `${import.meta.env.VITE_API_URL}/api/products`;
    const { data } = await axios.post(url, {
      name: result.output.name,
      price: result.output.price,
      availability: result.output.availability,
    });

    return data;
  } catch (error) {
    return error;
  }
};

export const getProducts = async () => {
  try {
    const url = `${import.meta.env.VITE_API_URL}/api/products`;
    const { data } = await axios.get(url);
    const result = safeParse(ProductsSchema, data.data);

    if (!result.success) {
      throw new Error("Datos no validos");
    }

    return result.output;
  } catch (error) {
    return error;
  }
};

export const getProductById = async (id: Product["id"]) => {
  try {
    const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`;
    const { data } = await axios.get(url);
    const result = safeParse(ProductSchema, data.data);

    if (!result.success) {
      throw new Error("Datos no validos");
    }

    return result.output;
  } catch (error) {
    return error;
  }
};

export const updateProduct = async (
  data: ProductData,
  id: Product["id"]
): Promise<Product> => {
  const result = safeParse(ProductSchema, {
    id,
    name: data.name,
    price: String(data.price),
    availability: data.availability === "on",
  });

  if (!result.success) {
    console.error(result.issues);
    throw new Error("Datos no válidos");
  }

  const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`;
  const response = await axios.put(url, result.output);

  return response.data;
};

export const deleteProduct = async (id: Product["id"]) => {
  
  try {
    const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`;
    const { data } = await axios.delete(url);
    return data;
  } catch (error) {
    return error;
  }
};


export const updateProductAvailability = async (id: Product["id"])=> {
try {
  const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`;
  const { data } = await axios.patch(url);
  return data;
} catch (error) {
  console.log(error)
}
}