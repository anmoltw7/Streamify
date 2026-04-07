import { StreamChat } from "stream-chat";
import dotenv from "dotenv";

dotenv.config();

const apikey = process.env.STREAM_API_KEY;
const apiSecret = process.env.STREAM_API_SECRET;

if (!apikey || !apiSecret) {
    console.error(" Stream API key or Secret is missing in .env");
}

// Use 'new StreamChat' for backend/server-side initialization
const streamClient = new StreamChat(apikey, apiSecret);


export const upsertStreamUser = async (userData) => {
    try {
        // Stream uses upsertUsers to both Create and Update user profiles
        await streamClient.upsertUsers([userData]);
        return userData;
    } catch (error) {
        console.error(" Error upserting Stream user:", error.message);
    }
};

export const generateStreamToken = (userId) => {
    try {
        const userIdStr = userId.toString();
        return streamClient.createToken(userIdStr);
    } catch (error) {
        console.error("Error in generating Stream Token:", error.message);
    }
};

// Export the client so other controllers can use it for notifications
export { streamClient };