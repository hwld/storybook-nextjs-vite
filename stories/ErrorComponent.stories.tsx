import { StoryObj } from "@storybook/nextjs-vite";
import { ErrorComponent } from "./ErrorComponent";

const meta = {
  title: "Example/ErrorComponent",
  component: ErrorComponent,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
