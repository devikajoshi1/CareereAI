import { getGenerativeModel } from "firebase/ai";
import { ai } from "./firebase";

//create gemini model
const model = getGenerativeModel(ai, {
    model: 'gemini-3.5-flash-lite',
});

//function to send a prompt to gemini

export async function askGemini(prompt){
    try {
        const result = await model.generateContent(prompt);

        return result.response.text();
    } catch (error) {
        console.error("Gemini AI Error:" , error);

        throw error;
    }
}