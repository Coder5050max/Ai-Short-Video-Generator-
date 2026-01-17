import { NextResponse } from "next/server";
import { generateScripts } from "@/AiModel";

export async function POST(req) {
  try {
    const { topic } = await req.json();
    
    if (!topic) {
      return NextResponse.json(
        { error: "Topic is required" },
        { status: 400 }
      );
    }

    console.log("Generating scripts for topic:", topic);
    
    const fullResponse = await generateScripts(topic);
    console.log("Generated script response:", fullResponse);

    // Try to extract JSON from the response
    let data;
    try {
      // Look for JSON content in the response
      const jsonMatch = fullResponse.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        data = JSON.parse(jsonMatch[0]);
      } else {
        // If no JSON found, create a fallback structure
        data = {
          scripts: [
            {
              content: fullResponse
            }
          ]
        };
      }
    } catch (e) {
      console.error("Failed to parse JSON response:", e);
      // Create a fallback structure with the raw response
      data = {
        scripts: [
          {
            content: fullResponse
          }
        ]
      };
    }

    console.log("Final parsed data:", data);
    return NextResponse.json(data);
  } catch (error) {
    console.error("Script generation error:", error);
    return NextResponse.json(
      { 
        error: error.message || "Internal Server Error" 
      },
      { status: 500 }
    );
  }
}
