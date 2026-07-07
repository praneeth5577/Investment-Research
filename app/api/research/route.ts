import { NextRequest } from "next/server";
import { runInvestmentResearch } from "@/lib/agents/investment-agent";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { companyName, preferOpenAI } = body;

    // Retrieve API keys from custom request headers
    const openaiKey = req.headers.get("x-openai-key") || undefined;
    const geminiKey = req.headers.get("x-gemini-key") || undefined;

    if (!companyName) {
      return new Response(
        JSON.stringify({ error: "Company name or query is required" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const encoder = new TextEncoder();

    const stream = new ReadableStream({
      async start(controller) {
        try {
          const finalReport = await runInvestmentResearch(companyName, {
            openaiKey,
            geminiKey,
            preferOpenAI,
            onUpdate: (nodeName, stateUpdate) => {
              const data = JSON.stringify({ node: nodeName, state: stateUpdate });
              controller.enqueue(encoder.encode(`event: update\ndata: ${data}\n\n`));
            }
          });

          // Stream the final compiled report to make client-side caching/loading clean
          const finalData = JSON.stringify({ report: finalReport });
          controller.enqueue(encoder.encode(`event: finish\ndata: ${finalData}\n\n`));
          controller.close();
        } catch (error) {
          console.error("[API Graph Runner Error]:", error);
          const errData = JSON.stringify({ error: (error as Error).message || "Failed to complete research." });
          controller.enqueue(encoder.encode(`event: error\ndata: ${errData}\n\n`));
          controller.close();
        }
      }
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache, no-transform",
        "Connection": "keep-alive",
        "Content-Encoding": "none"
      }
    });
  } catch (err) {
    console.error("[API Root Error]:", err);
    return new Response(
      JSON.stringify({ error: (err as Error).message || "Internal Server Error" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
