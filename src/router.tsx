import { Layout } from "./layouts/Layout";
import { createBrowserRouter } from "react-router-dom";
import { action as NewProductAction } from "./actions/Action";
import { loader as loaderAction } from "./actions/loader";
import {
  loader as loaderEditProduct,
  action as editProductAction,
} from "./actions/editProduct.loader";
import { lazy } from "react";
import { action as deleteProduct } from "./actions/deleteProduct";
import { action as availabilityAction } from "./actions/availability.action";

const Products = lazy(() => import("./views/Products"));
const NewProduct = lazy(() => import("./views/NewProduct"));
const EditProduct = lazy(() => import("./views/EditProduct"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Products />,
        loader: loaderAction,
        action: availabilityAction,
      },
      {
        path: "productos/nuevo",
        element: <NewProduct />,
        action: NewProductAction,
      },
      {
        path: "productos/:id/editar",
        element: <EditProduct />,
        loader: loaderEditProduct,
        action: editProductAction,
      },
      {
        path: "productos/:id/eliminar",
        action: deleteProduct,
      },
    ],
  },
]);
