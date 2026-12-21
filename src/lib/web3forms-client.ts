export interface ClientWeb3FormsResult {
  ok: boolean;
  error?: string;
}

const GENERIC_ERROR =
  "We couldn\u2019t send your request. Please try again or use the contact details below.";

export async function submitFormToWeb3Forms(
  subject: string,
  fields: Record<string, string>,
): Promise<ClientWeb3FormsResult> {
  const accessKey =
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ?? "";

  if (!accessKey) {
    return { ok: false, error: GENERIC_ERROR };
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
      return { ok: false, error: GENERIC_ERROR };
    }

    return { ok: true };
  } catch {
    return { ok: false, error: GENERIC_ERROR };
  }
}
