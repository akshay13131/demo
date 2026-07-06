import { render, screen } from "@testing-library/react";
import { Hello } from "./Hello";

describe("Hello Component", () => {
  it("should render 'Hi there'", () => {
    render(<Hello />);
    const text = screen.getByText("Hi there");
    expect(text).toBeInTheDocument();
  });
});