import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import App from "./App";

beforeEach(() => {
  global.fetch = jest.fn();
});

afterEach(() => {
  jest.restoreAllMocks();
});

test("sends a prompt and renders the assistant response", async () => {
  global.fetch.mockResolvedValue({
    ok: true,
    json: async () => ({ answer: "Hello from Buddy AI" }),
  });

  render(<App />);

  fireEvent.change(screen.getByLabelText(/message buddy ai/i), {
    target: { value: "  Hello  " },
  });
  fireEvent.click(screen.getByRole("button", { name: /send message/i }));

  expect(global.fetch).toHaveBeenCalledWith(
    "/api/chat",
    expect.objectContaining({
      method: "POST",
      body: JSON.stringify({ prompt: "Hello" }),
    })
  );

  expect(await screen.findByText("Hello from Buddy AI")).toBeInTheDocument();
});

test("shows a clear error when the chat service is unavailable", async () => {
  global.fetch.mockRejectedValue(new Error("network failure"));

  render(<App />);

  fireEvent.change(screen.getByLabelText(/message buddy ai/i), {
    target: { value: "Hello" },
  });
  fireEvent.click(screen.getByRole("button", { name: /send message/i }));

  await waitFor(() => {
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Unable to reach the chat service. Please try again."
    );
  });
});
