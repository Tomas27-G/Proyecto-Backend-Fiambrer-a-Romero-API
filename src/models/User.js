import db from "../config/firebase.js";
import {
    collection,
    addDoc,
    getDocs,
    query,
    where} from "firebase/firestore";

const usersCollection = collection(db,"Users")

export const createUsers = async(email,passwordHash) => {
     try {
        const docRef = await addDoc(usersCollection, {email, password: passwordHash})
       return {id:docRef.id, email}
    } catch (error) {
        console.log(error);
        
     }
}

export const verificarUsers = async(email) => {
   try {
    const q = query(usersCollection,where("email","==",email))
    const snapshot = await getDocs(q)

    if (!snapshot.empty) {
        const doc = snapshot.docs[0];
        return {id: doc.id,
            ...doc.data()
        }
    }else{
        return null;
    }
   } catch (error) {
    console.log(error);
    
   }
}