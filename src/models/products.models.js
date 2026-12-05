import { db } from '../data/data.js';
import { collection, getDocs, getDoc, addDoc, deleteDoc, doc } from 'firebase/firestore';

export const getAllProducts = async () => {
    try {
        const querySnapshot = await getDocs(collection(db, "products"));
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
        console.error("Error obteniendo la coleccion product:", error);
        throw error;
    }
}

export const getProductById = async (idDocumento) => {
    try {
        const docRef = doc(db, "products", idDocumento);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()){
            return {id: docSnap.id, ...docSnap.data()};
        } else{
            return null;
        }
    } catch (error) {
        console.error(`Error obteniendo el documento con ID ${idDocumento}:`, error);
        throw error;
    }
}
/*

const productsCollection = collection(db, 'products');

export async function getProductById(id) {
    const productDoc = await getDoc(doc(productsCollection, id));
    if (productDoc.exists()) {
        return productDoc.data();
    } else {
        return null;
    }
};

// Método para obtener todos los productos
export async function getAllProducts() {
    const querySnapshot = await getDocs(productsCollection);
    const products = [];
    querySnapshot.forEach((doc) => {
        products.push({ id: doc.id, ...doc.data() });
    });
    return products;
};

// Método para guardar un producto en Firestore
export async function saveProduct(product) {
    await addDoc(productsCollection, product);
};

// Método para eliminar un producto por su ID
export async function deleteProduct(id) {
    await deleteDoc(doc(productsCollection, id));
};
*/