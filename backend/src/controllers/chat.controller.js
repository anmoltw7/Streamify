import { generateStreamToken as createToken } from "../lib/stream.js";

export async function generateStreamToken(req, res) {
    try {
        // Check if user exists from protectRoute middleware
        if (!req.user || !req.user._id) {
            return res.status(401).json({ message: "User not authenticated" });
        }

        // FIX: Use the 'createToken' alias to call the library function, NOT itself
        // Also use ._id.toString() for MongoDB compatibility
        const token = createToken(req.user._id.toString());

        if (!token) {
            return res.status(500).json({ message: "Failed to generate stream token" });
        }

        res.status(200).json({ token });
    } catch (error) {
        console.log("Error in generateStreamToken controller:", error.message);
        // Ensure 'res' is defined before calling status
        if (res) {
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
}