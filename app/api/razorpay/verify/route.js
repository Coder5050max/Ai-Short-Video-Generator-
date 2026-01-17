import { NextResponse } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api";

export async function POST(req) {
  const { razorpay_payment_id, razorpay_order_id, razorpay_signature, credits, userId } = await req.json();

  if (!userId) {
    return NextResponse.json({ success: false, error: "User not authenticated" }, { status: 401 });
  }

  // Optionally: verify payment with Razorpay here

  // Fetch current credits (optional, but recommended for increment)
  const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL);
  // Get user
  const user = await convex.query(api.users.listUsers, {});
  const currentUser = user.find(u => u._id === userId);
  if (!currentUser) {
    return NextResponse.json({ success: false, error: "User not found" }, { status: 404 });
  }
  const newCredits = (currentUser.credits || 0) + credits;
  // Update credits in Convex
  await convex.mutation(api.users.UpdateUserCredits, {
    userId,
    newCredits,
  });
  return NextResponse.json({ success: true, newCredits });
} 