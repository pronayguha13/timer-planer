import { db } from "../config/firebase";
import { collection, addDoc, getDocs, query, where } from "firebase/firestore";

export const createOccasionEntry = async (
    occasion: string,
    targetDate: string,
    targetTime: string
) => {
    try {
        // Use addDoc with collection for auto-generated ID
        const collectionRef = collection(db, "occasion");
        const docRef = await addDoc(collectionRef, {
            occasion,
            targetDate,
            targetTime,
            createdAt: new Date().toISOString(),
        });
        console.log("Entry created successfully with ID:", docRef.id);
        return { success: true, id: docRef.id };
    } catch (error) {
        console.error("Error creating entry:", error);
        return { success: false, error };
    }
};

export const getOccasionEntry = async (occasion: string) => {
    try {
        const occasionsRef = collection(db, "occasion");
        const q = query(occasionsRef, where("occasion", "==", occasion));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
            const entries = querySnapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));
            console.log("Entries found:", entries);
            return { success: true, data: entries };
        } else {
            console.log("No such entry!");
            return { success: false, error: "Entry not found" };
        }
    } catch (error) {
        console.error("Error getting entry:", error);
        return { success: false, error };
    }
};
