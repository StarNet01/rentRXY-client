"use client";
import { IBrokerRegisterSteps } from "@/modules/auth/constants/brokerRegisterSteps";
import { Box, Stepper as MStepper, Step, StepLabel } from "@mui/material";

const Stepper = ({
  step,
  activeStep,
}: {
  step: IBrokerRegisterSteps;
  activeStep: number;
}) => {
  return (
    <>
      <Box className="flex justify-center">
        <div>
          <h3 className="text-white mt-4 font-bold text-lg">{step.title}</h3>
          <MStepper activeStep={activeStep - 1} orientation="vertical">
            {step.levels.map((label, index) => {
              const stepProps: { completed?: boolean } = {};
              const labelProps: {
                optional?: React.ReactNode;
              } = {};
              return (
                <Step key={label} {...stepProps}>
                  <StepLabel {...labelProps}>{label}</StepLabel>
                </Step>
              );
            })}
          </MStepper>
        </div>
      </Box>
    </>
  );
};

export default Stepper;
