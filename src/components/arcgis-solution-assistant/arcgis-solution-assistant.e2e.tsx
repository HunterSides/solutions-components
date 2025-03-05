import { mount } from "@arcgis/lumina-compiler/testing";
import { it, expect } from "vitest";

it("renders without errors", async () => {
  const { el } = await mount("arcgis-solution-assistant");

  expect(el.shadowRoot).toMatchInlineSnapshot(`
    Congratulations! You got the Lumina starter package working 🔥.<br>Now
    try building something cool with it!<br>Starter idea - how about
    making the following button do something when
    clicked?<br><calcite-button alignment="center" appearance="solid"
      kind="brand" scale="m" split-child="false" type="button"
      width="auto" calcite-hydrated="">Hello World!</calcite-button>
  `);
});
