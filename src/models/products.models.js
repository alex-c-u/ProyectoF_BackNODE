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
};

export const getProductById = async (id) => {
    try {
        const docRef = doc(db, "products", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() };
        } else {
            return null;
        }
    } catch (error) {
        console.error(`Error obteniendo el documento con ID ${idDocumento}:`, error);
        throw error;
    }
};

export async function saveProduct(productData) {
    try {
        console.log("ERROR llega?");
        const productsCollection = collection(db, "products");
        const docRef = await addDoc(productsCollection, productData);
        // const docRef = await addDoc(db, "products", productData);
        // console.log("ERROR llega? 2");
        return { id: docRef.id, ...productData };
    } catch (error) {
        console.error("Error al guardar el producto en Firestore:", error);
        throw error;
    }
};

export async function deleteProduct(id) {
    try {
        const docRef = doc(db, "products", id);
        await deleteDoc(docRef);
        return true;
    } catch (error) {
        console.error(`Error al eliminar el producto con ID ${id}:`, error);
        throw error;
    }

}