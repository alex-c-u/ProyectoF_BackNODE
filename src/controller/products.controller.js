import { createProductService, deleteProductService, getAllProductsService, getProductService } from "../services/products.service.js";

export async function getAllProducts(req, res) {
    const category = req.query.category;
    try {
        const products = await getAllProductsService(category);
        if (products.length > 0) {
            res.send({
                message: "productos encontrados",
                data: products
            })
        } else {
            res.status(400).send({
                message: "producto/s no encontrado/s"
            })
        }
    } catch {
        res.status(500).send({
            message: "error interno"
        })
    }
}

export async function getProduct(req, res) {
    const id = req.params.id;
    if (id) {
        try {
            const product = await getProductService(id);
            console.log (product)
            if (product) {
                res.send({
                    message: "producto encontrado",
                    data: product,

                })
            } else {
                res.status(404).send({
                    message: "producto no encontrado"
                })
            }
        } catch (error) {
            console.log("ERROR INTERNO", error)
            res.status(500).send({
                message: "error interno"
            })
        }
    } else {
        res.status(400).send({
            message: "el id del producto es necesario"
        })
    }
}

export async function createProduct(req, res) {
    const productData = req.body;
    if (!productData || !productData.name || !productData.price || !productData.category) {
        return res.status(400).send({
            message: "el nombre, el precio y la categoría del producto son necesarios"
        });
    } try {
        const newProduct = await createProductService(productData);
        res.status(201).send({
            message: "producto creado exitosamente",
            data: newProduct
        });
    } catch (error) {
        console.log("ERROR INTERNO, ERROR");
        res.status(500).send({
            message: "error interno al crear producto"
        });
    }
}

export async function deleteProduct(req, res) {
    const id = req.params.id
    if (id) {
        try {
            await deleteProductService(id);
            res.send({
                message: `producto con id ${id} eliminado exitosamente`
            });
        } catch (error) {
            console.log("ERROR INTERNO, error");
            res.status(500).send({
                message: "error al crear el producto"
            });
        }
    } else {
        res.status(400).send({
            message: "el id del producto es necesario"
        });
    }
}