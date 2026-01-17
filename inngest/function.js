import { GenerateImageScript } from "@/AiModel";
import { inngest } from "./client";
import axios from "axios";
import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api";

const ImagePromptScript = `Generate Image prompt of {style} style with all details for each scene for a video of at least 25 seconds (preferably 30 seconds or more): script: {script} 

- Just Give specifying image prompt depends on the story line

- do not give camera angle image prompt

- Follow the Folowing schema and return JSON data (Max 4–5 Images)

[
  {
    imagePrompt: "",
    sceneContent: "<Script Content>"
  }
]`

export const helloWorld = inngest.createFunction(
  { id: "hello-world" },
  { event: "test/hello.world" },
  async ({ event, step }) => {
    await step.sleep("wait-a-moment", "1s");
    return { message: `Hello ${event.data.email}!` };
  },
);

const BASE_URL = 'https://aigurulab.tech';

export const GenerateVideoData = inngest.createFunction(
  { id: 'generate-video-data' },
  { event: 'generate-video-data' },
  async ({ event, step }) => {
    const { script, topic, title, caption, videoStyle, voice , recordId } = event?.data;
    const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL);
    const GenerateAudioFile = await step.run(
      "GenerateAudioFile",
      async () => {
        const result = await axios.post(BASE_URL + '/api/text-to-speech',
          {
            input: script,
            voice: voice
          },
          {
            headers: {
              'x-api-key': process.env.NEXT_PUBLIC_AIGURULAB_API_KEY, // Your API Key
              'Content-Type': 'application/json', // Content Type
            },
          })
        console.log(result.data.audio) //Output Result: Audio Mp3 Url
        return result.data.audio;
      }
    )
    const GenerateCaptions = await step.run(
      "generateCaptions",
      async () => {
        // Call Deepgram API using axios
        const deepgramResponse = await axios({
          method: "POST",
          url: "https://api.deepgram.com/v1/listen",
          headers: {
            "Authorization": `Token ${process.env.NEXT_PUBLIC_DEEPGRAM_API_KEY}`,
            "Content-Type": "application/json"
          },
          data: {
            url: GenerateAudioFile
          }
        });
        // Extract words array
        const words = deepgramResponse.data.results.channels[0].alternatives[0].words;
        // Optionally log for debugging
        console.log("Deepgram words:", words);
        return words;
      }
    )
    const GenerateImagePrompts = await step.run(
      "generateImagePrompt",
      async () => {
        const FINAL_PROMPT = ImagePromptScript.replace('{style}', videoStyle).replace('{script}', script)
          + '\nRespond ONLY with a valid JSON array of objects, no extra text, no markdown, no explanation, no comments, no code block. The response must start with [ and end with ] and must match this schema: [{"imagePrompt": "string", "sceneContent": "string"}]';
        const result = await GenerateImageScript(FINAL_PROMPT);

        // Try to extract the first JSON array from the output
        let prompts;
        try {
          const start = result.indexOf('[');
          const end = result.lastIndexOf(']');
          if (start !== -1 && end !== -1) {
            const jsonString = result.substring(start, end + 1);
            prompts = JSON.parse(jsonString);
          } else {
            throw new Error("No JSON array found in model output");
          }
        } catch (e) {
          // Log error and return the raw output for debugging
          console.error("Failed to parse model output as JSON:", e);
          return { error: "Invalid JSON from model", raw: result };
        }
        return prompts;
      }
    )
    const GenerateImages = await step.run(
      "generateImages",
      async () => {
        let images = [];
        images = await Promise.all(
          GenerateImagePrompts.map(async (element) => {
            const result = await axios.post(BASE_URL + '/api/generate-image',
              {
                width: 1024,
                height: 1024,
                input:element?.imagePrompt,
                model: 'sdxl',//'flux'
                aspectRatio: "1:1"//Applicable to Flux model only
              },
              {
                headers: {
                  'x-api-key': process.env.NEXT_PUBLIC_AIGURULAB_API_KEY, // Your API Key
                  'Content-Type': 'application/json', // Content Type
                },
              })
            console.log(result.data.image) //Output Result: Base 64 Image
            return {
              image: result.data.image,
              sceneContent: element?.sceneContent || ''
            };
          })
        )
        return images;
      }
    )
    // Save Video Data to Database
     const UpdateDB = await step.run(
      'UpdateDB',
      async () => {
        const result = await convex.mutation(api.videoData.UpdateVideoRecord,  {
          recordId: recordId,
          audioUrl: GenerateAudioFile,
          images: JSON.stringify(GenerateImages),
          captionJson: JSON.stringify(GenerateCaptions),

        });
        return result;
      }
     )
    return UpdateDB;
  }
)