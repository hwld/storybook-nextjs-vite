import { StoryObj } from "@storybook/nextjs-vite";
import { SuccessPngComponent } from "./SuccessPngComponent";

const meta = {
  title: "Example/SuccessPngComponent",
  component: SuccessPngComponent,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
