// src/__tests__/App.test.tsx
import { render } from "@testing-library/react";
// import {render } ""
import { Button } from "@pigdata/components/Button";


describe("App", () => {
  it.only("should work as expected", () => {
    render(<Button title="ABC" icon={''} />);
    expect(1 + 1).toBe(2);
  });
});