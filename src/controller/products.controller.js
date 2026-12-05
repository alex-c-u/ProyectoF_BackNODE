import { getAllProductsService, getProductService } from "../services/products.service.js";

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