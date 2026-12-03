import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import StoryCircle from "./StoryCircle";

describe("StoryCircle", () => {
  const story = {
    username: "Аня",
    avatar: "А",
    color: "#d99ab2",
    viewed: false
  };

  it("показывает имя пользователя и аватар", () => {
    render(<StoryCircle story={story} onClick={() => {}} />);

    expect(screen.getByText("Петя")).toBeInTheDocument();
    expect(screen.getByText("А")).toBeInTheDocument();
  });

  it("вызывает обработчик при нажатии", () => {
    const handleClick = vi.fn();
    render(<StoryCircle story={story} onClick={handleClick} />);

    fireEvent.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("отмечает просмотренную историю", () => {
    render(
      <StoryCircle
        story={{ ...story, viewed: true }}
        onClick={() => {}}
      />
    );

    expect(document.querySelector(".avatar-ring")).toHaveClass("viewed");
  });
});
