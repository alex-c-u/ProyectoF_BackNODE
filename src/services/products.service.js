import { exp } from "firebase/firestore/pipelines";
import { getAllProducts, getProductById, saveProduct, deleteProduct, } from "../models/products.models.js";

export const getAllProductsService = async (category) => {
    const products = await getAllProducts();
    //console.log(products)
    if (category) {
        return products.filter(product => product.category == category);

        // const products_q = products.filter(product => product.category == category);
        // return products_q

    } else {

        return products
    }
};

export const getProductService = async (id) => {
    const product = await getProductById(id)
    return product

};

export const createProductService = async (productData) => {
    const newProduct = await saveProduct(productData);
    return newProduct
};

export const deleteProductService = async (id) => {
    const result = await deleteProduct(id);
    return result
}