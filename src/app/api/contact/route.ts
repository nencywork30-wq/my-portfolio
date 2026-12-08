import { profile } from "@/data/portfolio";
import { readContactFields } from "@/lib/contact";

const maxBodyBytes = 16_384;

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return new Response(null, { status: 403 });
  }
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json" || !request.body) {
    return new Response(null, { status: 415 });
  }

  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let bytes = 0;
  let body = "";
  let data: Record<string, unknown>;

  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBodyBytes) {
        await reader.cancel();
        return new Response(null, { status: 413 });
      }
      body += decoder.decode(value, { stream: true });
    }
    const parsed: unknown = JSON.parse(body + decoder.decode());
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return new Response(null, { status: 400 });
    }
    data = parsed as Record<string, unknown>;
  } catch {
    return new Response(null, { status: 400 });
  } finally {
    reader.releaseLock();
  }

  const fields = readContactFields(data);
  const submissionId = request.headers.get("idempotency-key");
  if (!fields || !submissionId || !/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(submissionId)) {
    return new Response(null, { status: 400 });
  }
  if (data.website) return new Response(null, { status: 204 });

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) return new Response(null, { status: 503 });

  try {
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `portfolio-contact/${submissionId}`,
      },
      body: JSON.stringify({
        from,
        to: [profile.email],
        reply_to: fields.email,
        subject: "New portfolio inquiry",
        text: `${fields.message}\n\nFrom ${fields.name}\n${fields.email}`,
      }),
      signal: AbortSignal.timeout(8_000),
    });

    if (result.ok) return new Response(null, { status: 204 });
    console.error("Contact email provider returned status", result.status);
  } catch {
    console.error("Contact email provider request failed");
  }

  return new Response(null, { status: 502 });
}
