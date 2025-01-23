"use client";
import ImageUploadBox from "@/modules/share/components/imageUploadBox/ImageUploadBox";
import { Add, ArrowBack, Delete } from "@mui/icons-material";
import {
  Button,
  Checkbox,
  FormControlLabel,
  FormGroup,
  IconButton,
  InputAdornment,
  TextField,
} from "@mui/material";
import { useEffect, useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { form2Schema } from "@/modules/auth/validation/validationSchemasRegisterCompany";
import useCompanyRegisterForms from "@/modules/auth/store/CompanyRegisterForms";

const Step2 = () => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isValid },
  } = useForm<any>({
    resolver: yupResolver(form2Schema),
  });
  const { formData, setFormData, nextStep, backStep } =
    useCompanyRegisterForms();

  //   useEffect(() => {
  //     // Set form values from store data
  //     for (const key in formData) {
  //       setValue(
  //         key as keyof IBrokerRegisterForm as any,
  //         formData[key as keyof IBrokerRegisterForm]
  //       );
  //     }
  //   }, [formData, setValue]);

  const onSubmit = (data: any) => {
    console.log("formdata", data);
    setFormData(data);
    nextStep();
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <h1 className="text-black text-3xl font-bold">Company</h1>
        <div className="mt-3 flex gap-4 flex-col">
          <h2 className="font-bold">vehicles in the fleet</h2>
          <div>
            <TextField label="Number of Vehicles" name="numberOfVehicles" />
          </div>
        </div>
        <div className="mt-3">
          <h2 className="font-bold">categories of vehicles</h2>
          <FormGroup row>
            <FormControlLabel
              control={<Checkbox />}
              label="test"
              labelPlacement="end"
            />
            <FormControlLabel
              control={<Checkbox />}
              label="test2"
              labelPlacement="end"
            />
            <FormControlLabel
              control={<Checkbox />}
              label="test3"
              labelPlacement="end"
            />
          </FormGroup>
        </div>
        <div className="mt-3 flex gap-4 flex-col">
          <h2 className="font-bold">VAT Registration (in the UAE)</h2>
          <TextField
            label="Registration Number"
            name="registrationNumber"
            fullWidth
          />
        </div>

        <div className="w-full flex justify-end gap-4 mt-5">
          <Button
            type="button"
            variant="outlined"
            onClick={() => backStep()}
            color="secondary"
          >
            <ArrowBack />
          </Button>
          <Button type="submit" variant="contained" disabled={!isValid}>
            Next
          </Button>
        </div>
      </form>
    </>
  );
};

export default Step2;
