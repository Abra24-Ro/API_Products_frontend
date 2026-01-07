import { getProducts } from "../services/ProductService"

export const loader = async () => {
    
    const products = await getProducts()
    

    return {products}
 }

