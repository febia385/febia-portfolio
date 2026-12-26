import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

const MAX_BODY_SIZE = 32 * 1024;

const contactSchema = z.object({
  name: z.string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[^\r\n]+$/),

  email: z.string()
    .trim()
    .max(254)
    .email()
    .regex(/^[^\r\n]+$/),

  subject: z.string()
    .trim()
    .min(3)
    .max(150)
    .regex(/^[^\r\n]+$/),

  message: z.string()
    .trim()
    .min(10)
    .max(2000),

  website: z.string()
    .max(200)
    .optional()
    .default(""),
}).strict();

function respond(
  message: string,
  status: number,
  headers: Record<string, string> = {}
) {
  return NextResponse.json(
    {
      success: status >= 200 && status < 300,
      message,
    },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
        ...headers,
      },
    }
  );
}

export async function POST(request: NextRequest) {
  try {
    // 1. Content-Type validation

    const contentType =
      request.headers.get("content-type") || "";

    if (
      contentType.split(";")[0].trim().toLowerCase()
      !== "application/json"
    ) {
      return respond(
        "Unsupported content type.",
        415
      );
    }

    // 2. Declared request size validation

    const contentLength = Number(
      request.headers.get("content-length") || "0"
    );

    if (contentLength > MAX_BODY_SIZE) {
      return respond(
        "Request body is too large.",
        413
      );
    }

    // 3. Environment configuration

    const resendKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.CONTACT_FROM_EMAIL;
    const toEmail = process.env.CONTACT_TO_EMAIL;

    const redisUrl =
      process.env.UPSTASH_REDIS_REST_URL;

    const redisToken =
      process.env.UPSTASH_REDIS_REST_TOKEN;

    if (
      !resendKey ||
      !fromEmail ||
      !toEmail ||
      !redisUrl ||
      !redisToken
    ) {
      return respond(
        "Contact service is temporarily unavailable.",
        503
      );
    }

    // 4. Distributed rate limiting

    const redis = new Redis({
      url: redisUrl,
      token: redisToken,
    });

    const ratelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(3, "15 m"),
  prefix: process.env.NODE_ENV === "development"
    ? "portfolio:contact:dev"
    : "portfolio:contact",
  analytics: false,
  timeout: 0,
});

    // Use the platform-provided IP header on Vercel

    const ip = process.env.VERCEL === "1"
      ? request.headers.get("x-vercel-forwarded-for")
          ?.split(",")[0].trim() || "unknown"
      : "local-development";

    let limitResult;

    try {
      limitResult = await ratelimit.limit(ip);
    } catch {
      return respond(
        "Contact service is temporarily unavailable.",
        503
      );
    }

    if (!limitResult.success) {
      const retryAfter = Math.max(
        1,
        Math.ceil(
          (limitResult.reset - Date.now()) / 1000
        )
      );

      return respond(
        "Too many requests. Please try again later.",
        429,
        {
          "Retry-After": String(retryAfter),
          "X-RateLimit-Limit":
            String(limitResult.limit),
          "X-RateLimit-Remaining": "0",
        }
      );
    }

    // 5. Actual request body size validation

    const reader = request.body?.getReader();

    if (!reader) {
      return respond("Invalid request body.", 400);
    }

    const chunks: Uint8Array[] = [];
    let totalSize = 0;

    try {
      while (true) {
        const { done, value } = await reader.read();

        if (done) break;

        totalSize += value.byteLength;

        if (totalSize > MAX_BODY_SIZE) {
          await reader.cancel();

          return respond(
            "Request body is too large.",
            413
          );
        }

        chunks.push(value);
      }
    } finally {
      reader.releaseLock();
    }

    const body = Buffer.concat(chunks)
      .toString("utf-8");

    // 6. JSON parsing

    let parsedBody: unknown;

    try {
      parsedBody = JSON.parse(body);
    } catch {
      return respond("Invalid JSON request.", 400);
    }

    // 7. Server-side input validation

    const validation =
      contactSchema.safeParse(parsedBody);

    if (!validation.success) {
      return respond(
        "Invalid input. Please check the form fields.",
        400
      );
    }

    const {
      name,
      email,
      subject,
      message,
      website,
    } = validation.data;

    // 8. Honeypot spam protection

    if (website.trim() !== "") {
      return respond(
        "Unable to process this submission.",
        400
      );
    }

    // 9. Global email delivery limit

    const globalLimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(30, "1 d"),
  prefix: "portfolio:contact:global",
  analytics: false,
  timeout: 0,
});

    const globalResult =
      await globalLimit.limit("all");

    if (!globalResult.success) {
      return respond(
        "Contact service is temporarily unavailable.",
        429,
        {
          "Retry-After": String(
            Math.max(
              1,
              Math.ceil(
                (globalResult.reset - Date.now()) / 1000
              )
            )
          ),
        }
      );
    }

    // 10. Secure email delivery

    const resend = new Resend(resendKey);

    const emailContent = [
      "New Portfolio Contact Enquiry",
      "",
      "Name: " + name,
      "Email: " + email,
      "Subject: " + subject,
      "",
      "Message:",
      message,
      "",
      "Sent through Febia Thomas Portfolio.",
    ].join("\n");

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: "Portfolio Contact: " + subject,
      text: emailContent,
    });

    if (error) {
      return respond(
        "Unable to send message. Please try again later.",
        502
      );
    }

    // 11. Successful submission

    return respond(
      "Your message has been sent successfully.",
      200,
      {
        "X-RateLimit-Limit":
          String(limitResult.limit),

        "X-RateLimit-Remaining":
          String(limitResult.remaining),
      }
    );

  } catch {
    return respond(
      "Contact service is temporarily unavailable.",
      503
    );
  }
}