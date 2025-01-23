export interface IBrokerRegisterSteps {
  title: string;
  levels: string[];
}

export const BrokerRegisterSteps: IBrokerRegisterSteps[] = [
  {
    title: "Step 1",
    levels: ["Basic Info", "Additional Info", "Preview"],
  },
  {
    title: "Step 2",
    levels: ["verification", "subscription"],
  },
];
       