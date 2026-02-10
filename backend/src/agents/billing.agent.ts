type BillingResponse = {
  reply: string;
};

export async function billingAgent(
  message: string,
  conversationHistory: string[],
): Promise<BillingResponse> {
  const reply = `
Billing Support

We’ve received your billing-related request:
"${message}"

If this is about a refund, it usually takes 3–5 business days.
For invoice issues, please check your registered email.

Let us know if you need anything else.
  `.trim();

  return { reply };
}
