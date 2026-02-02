import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Input from "@/components/ui/Input";

describe("Input", () => {
  it("renders with placeholder text", () => {
    render(<Input placeholder="Enter value" />);

    expect(screen.getByPlaceholderText("Enter value")).toBeInTheDocument();
  });

  it("displays error message when error prop is provided", () => {
    render(<Input error="This field is required" />);

    expect(screen.getByText("This field is required")).toBeInTheDocument();
  });

  it("does not display error when error prop is not provided", () => {
    render(<Input placeholder="Enter value" />);

    expect(screen.queryByText(/./)).not.toBeInTheDocument();
  });

  it("calls onChange handler when value changes", async () => {
    const handleChange = jest.fn();
    const user = userEvent.setup();
    render(<Input placeholder="Enter value" onChange={handleChange} />);

    await user.type(screen.getByPlaceholderText("Enter value"), "hello");

    expect(handleChange).toHaveBeenCalledTimes(5);
  });
});
