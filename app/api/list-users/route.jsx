import { NextResponse } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api";

export async function GET() {
    try {
        const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL);
        // Query all users
        const users = await convex.query("users", {});
        // Return only relevant fields
        const userList = users.map(u => ({
            _id: u._id,
            name: u.name,
            email: u.email,
            credits: u.credits
        }));
        return NextResponse.json({ users: userList });
    } catch (error) {
        console.error("List Users Error:", error);
        return NextResponse.json({ error: error.message || "Failed to list users" }, { status: 500 });
    }
} 