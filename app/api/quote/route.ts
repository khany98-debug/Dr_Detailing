import { NextResponse } from "next/server";

const fields = [
  "name",
  "phone",
  "email",
  "area",
  "vehicle",
  "service",
  "preferredDate",
  "message",
  "website",
] as const;

type QuoteField = (typeof fields)[number];

const maximumLengths: Record<QuoteField, number> = {
  name: 100,
  phone: 50,
  email: 254,
  area: 40,
  vehicle: 120,
  service: 80,
  preferredDate: 32,
  message: 2_000,
  website: 200,
};

const requiredFields: QuoteField[] = [
  "name",
  "phone",
  "email",
  "area",
  "vehicle",
  "service",
  "message",
];

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 32_768) {
    return NextResponse.json(
      { ok: false, message: "This enquiry is too large to send." },
      { status: 413 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Please send the enquiry as valid form data." },
      { status: 400 },
    );
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json(
      { ok: false, message: "The enquiry could not be read." },
      { status: 400 },
    );
  }

  const record = body as Record<string, unknown>;
  const payload = Object.fromEntries(
    fields.map((field) => [field, typeof record[field] === "string" ? record[field].trim() : ""]),
  ) as Record<QuoteField, string>;

  if (payload.website) {
    return NextResponse.json({ ok: true, message: "Thanks." });
  }

  if (fields.some((field) => payload[field].length > maximumLengths[field])) {
    return NextResponse.json(
      { ok: false, message: "One or more fields are too long. Please shorten the enquiry." },
      { status: 400 },
    );
  }

  if (requiredFields.some((field) => !payload[field])) {
    return NextResponse.json(
      { ok: false, message: "Please complete all required fields." },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
    return NextResponse.json(
      { ok: false, message: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  const endpoint = process.env.QUOTE_FORM_ENDPOINT;
  if (!endpoint) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Online enquiries are being connected for launch. Please send this enquiry through Instagram for now.",
      },
      { status: 503 },
    );
  }

  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "The enquiry service is unavailable. Please try Instagram instead." },
      { status: 502 },
    );
  }

  if (!response.ok) {
    return NextResponse.json(
      { ok: false, message: "The enquiry could not be sent. Please try Instagram instead." },
      { status: 502 },
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Thank you — DR Detailing will respond to your enquiry as soon as possible.",
  });
}
