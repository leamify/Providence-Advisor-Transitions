export interface Web3FormsResult {
  ok: boolean;
  status: number;
  error?: string;
}

const MAX_FORM_BODY_BYTES = 32 * 1024; // 32 KB

export async function parseBoundedJson<T>(
  request: Request,
): Promise<{ data?: T; status?: number; error?: string }> {
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_FORM_BODY_BYTES) {
    return { status: 413, error: "Request payload is too large." };
  }

  try {
    const raw = await request.text();
    if (Buffer.byteLength(raw, "utf8") > MAX_FORM_BODY_BYTES) {
      return { status: 413, error: "Request payload is too large." };
    }
    return { data: JSON.parse(raw) as T };
  } catch {
    return { status: 400, error: "Invalid request payload." };
  }
}

export async function submitToWeb3Forms(
  subject: string,
  fields: Record<string, string>,
): Promise<Web3FormsResult> {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim() ?? "";

  if (!accessKey) {
    return {
      ok: false,
      status: 503,
      error:
        "We couldn\u2019t send your request. Please try again or use the contact details below.",
    };
  }

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject,
        from_name: "Providence Advisor Transitions",
        ...fields,
      }),
    });

    const data = (await response.json()) as {
      success?: boolean;
      message?: string;
    };

    if (!response.ok || !data.success) {
      return {
        ok: false,
        status: 502,
        error:
          "We couldn\u2019t send your request. Please try again or use the contact details below.",
      };
    }

    return { ok: true, status: 200 };
  } catch {
    return {
      ok: false,
      status: 502,
      error:
        "We couldn\u2019t send your request. Please try again or use the contact details below.",
    };
  }
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
