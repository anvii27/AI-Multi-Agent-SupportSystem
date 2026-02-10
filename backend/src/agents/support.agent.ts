type SupportResponse = {
  reply: string;
};

export async function supportAgent(
  message: string,
  conversationHistory: string[],
): Promise<SupportResponse> {
  const reply = `
Thanks for reaching out to support regarding: "${message}"


Our support team is looking into this. Please try restarting the app or checking our FAQ.
  `.trim();

  return { reply };
}
