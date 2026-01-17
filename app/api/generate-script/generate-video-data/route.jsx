import { NextResponse } from "next/server";
import { inngest } from "@/inngest/client";

export async function POST(req) {
    try {
        const formData = await req.json();
        console.log("BODY:", formData);
        const { topic, script, videoStyle, captionStyle, voice } = formData;
        if (!topic || !script || !videoStyle || !captionStyle || !voice) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }
        const result = await inngest.send({
            name: 'generate-video-data',
            data: { ...formData }
        });
        return NextResponse.json({ result });
    } catch (error) {
        console.error("API ERROR:", error);
        return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
    }
}