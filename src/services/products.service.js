import { getAllProducts, getProductById } from "../models/products.models.js";


export const getAllProductsService = async (category) => {
    const products = await getAllProducts();
    console.log(products)
    if (category) {
        const products_q = products.filter(product => product.category == category);
        return products_q

    } else {

        return products
    }
}

export const getProductService = async (id) => {
    const product = await getProductById(id)
    return product

}
