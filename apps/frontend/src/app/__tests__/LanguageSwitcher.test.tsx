import { render, screen } from "@testing-library/react";

import LanguageSwitcher from "../LanguageSwitcher";

describe("LanguageSwitcher", () => {
  it("renders a language select", () => {
    render(<LanguageSwitcher />);
    expect(screen.getByRole("combobox")).toBeTruthy();
  });
});
