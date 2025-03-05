import type { Meta, StoryObj } from "@storybook/web-components";
import type { StoryProps } from "@arcgis/storybook-utils";

const meta: Meta<StoryProps> = { title: "Component Reference/Hello World", component: "arcgis-hello-world" };
export default meta;

export const HelloWorld: StoryObj<StoryProps> = {
  name: "Demo",
};
