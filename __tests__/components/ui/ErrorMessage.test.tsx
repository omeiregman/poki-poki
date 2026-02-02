import { render, screen } from "@testing-library/react";
import ErrorMessage from "@/components/ui/ErrorMessage";

describe("ErrorMessage", () => {
  it("renders the error message text", () => {
    render(<ErrorMessage message="Something went wrong" />);

    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
  });

  it("renders nothing when message is undefined", () => {
    const { container } = render(<ErrorMessage />);

    expect(container.innerHTML).toBe("");
  });

  it("renders nothing when message is empty string", () => {
    const { container } = render(<ErrorMessage message="" />);

    expect(container.innerHTML).toBe("");
  });
});
