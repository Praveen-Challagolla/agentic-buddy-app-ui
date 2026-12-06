export async function sendChatMessage(prompt) {
  let response;
  const endpoint = process.env.REACT_APP_CHAT_API_URL || "/api/chat";

  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query: prompt }),
    });
  } catch {
    throw new Error("Unable to reach the chat service. Please try again.");
  }

  if (!response.ok) {
    throw new Error("The chat service could not process your message.");
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error("1The chat service returned an invalid response.");
  }

  if (!data || typeof data.message !== "string" || !data.message.trim()) {
    throw new Error("2The chat service returned an invalid response.");
  }

  return data.message;
}
