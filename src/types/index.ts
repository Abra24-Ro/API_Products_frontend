import {
  object,
  number,
  string,
  boolean,
  type InferOutput,
  array,
  pipe,
  transform,
} from "valibot";

export const DraftProductSchema = object({
  name: string(),
  price: number(),
  availability: boolean(),
});

export const ProductSchema = object({
  id: number(),
  name: string(),
  price: pipe(
    string(),
    transform((val) => parseFloat(val))
  ),
  availability: boolean(),
});

export const ProductsSchema = array(ProductSchema);

export type Product = InferOutput<typeof ProductSchema>;