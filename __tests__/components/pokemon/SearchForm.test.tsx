import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SearchForm from "@/components/pokemon/SearchForm";

const mockPush = jest.fn();
jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
    back: jest.fn(),
    forward: jest.fn(),
    refresh: jest.fn(),
    replace: jest.fn(),
    prefetch: jest.fn(),
  }),
}));

describe("SearchForm", () => {
  beforeEach(() => {
    mockPush.mockClear();
  });

  it("renders the input field and submit button", () => {
    render(<SearchForm />);

    expect(screen.getByPlaceholderText("Search Pokemon...")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /search/i })).toBeInTheDocument();
  });

  it("shows validation error when submitting with empty input", async () => {
    const user = userEvent.setup();
    render(<SearchForm />);

    await user.click(screen.getByRole("button", { name: /search/i }));

    await waitFor(() => {
      expect(screen.getByText("Please enter a Pokemon name.")).toBeInTheDocument();
    });
  });

  it("navigates to /pokemon/{name} on valid submission", async () => {
    const user = userEvent.setup();
    render(<SearchForm />);

    await user.type(screen.getByPlaceholderText("Search Pokemon..."), "pikachu");
    await user.click(screen.getByRole("button", { name: /search/i }));

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith("/pokemon/pikachu");
    });
  });
});
