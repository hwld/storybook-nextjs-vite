import { StoryObj } from "@storybook/nextjs-vite";
import { SuccessComponent } from "./SuccessComponent";

const meta = {
  title: "Example/SuccessComponent",
  component: SuccessComponent,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
