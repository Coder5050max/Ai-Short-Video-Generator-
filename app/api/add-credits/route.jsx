import { NextResponse } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api";

export async function POST(req) {
    try {
        const { email, creditsToAdd = 10 } = await req.json();
        
        if (!email) {
            return NextResponse.json({ error: "Email is required" }, { status: 400 });
        }

        const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL);
        
        const result = await convex.mutation(api.users.AddCreditsForTesting, {
            email: email,
            creditsToAdd: creditsToAdd
        });

        return NextResponse.json({ 
            success: true, 
            message: `Added ${creditsToAdd} credits to ${email}`,
            user: result 
        });
    } catch (error) {
        console.error("Add Credits Error:", error);
        return NextResponse.json({ 
            error: error.message || "Failed to add credits" 
        }, { status: 500 });
    }
} 