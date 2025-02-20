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
  Switch,
  TextField,
} from "@mui/material";
import { useEffect, useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { form3Schema } from "@/modules/auth/validation/validationSchemasRegisterCompany";
import useCompanyRegisterForms from "@/modules/auth/store/CompanyRegisterForms";

const daysOfWeek = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const Step2 = () => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isValid },
  } = useForm<any>({
    resolver: yupResolver(form3Schema),
  });
  const { formData, setFormData, nextStep, backStep } =
    useCompanyRegisterForms();

  // useEffect(() => {
  //   // Set form values from store data
  //   for (const key in formData) {
  //     setValue(
  //       key as keyof IBrokerRegisterForm as any,
  //       formData[key as keyof IBrokerRegisterForm]
  //     );
  //   }
  // }, [formData, setValue]);

  const onSubmit = (data: any) => {
    console.log("formdata", data);
    setFormData(data);
    nextStep();
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <h1 className="text-black text-3xl font-bold">Company</h1>
        <div className="mt-16">
          <h2 className="font-bold">Company Logo</h2>
          <h3 className="text-gray-500">
            *Upload Company Logo forDisplay on the Platform.
          </h3>
          <div className="max-w-[306px] pt-3">
            <ImageUploadBox
              title={""}
              fileType={"image"}
              maxSizeFile={5}
              {...register("logo")}
              defaultImage={formData.logo}
              upload={function (
                data: any,
                setProgress: (value: number) => void
              ) {
                setValue("logo", data);
              }}
              onComplete={function (status: boolean): void {
                throw new Error("Function not implemented.");
              }}
              showCrop={false}
            />
          </div>
        </div>
        <div className="mt-8">
          <h2 className="font-bold">Working Hours</h2>
          <h3 className="text-gray-500">*Days and Hours of Operation.</h3>

          <div className="flex flex-col">
            {daysOfWeek.map((day) => (
              <div key={day} className="flex items-center mb-2 gap-4 space-y-2">
                <h4 className="mr-4 w-[110px]">{day}</h4>
                <Switch />
                <h4 className="text-gray-500">Closed</h4>
                <TextField
                  label="Start at"
                  type="time"
                  InputLabelProps={{
                    shrink: true,
                  }}
                  inputProps={{
                    step: 300, // 5 min
                  }}
                  {...register(`${day.toLowerCase()}Open`)}
                />
                <TextField
                  label="End at"
                  type="time"
                  InputLabelProps={{
                    shrink: true,
                  }}
                  inputProps={{
                    step: 300, // 5 min
                  }}
                  {...register(`${day.toLowerCase()}Close`)}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3">
          <h2 className="font-bold">Geographical Coverage</h2>
          <h3 className="text-gray-500">
            *Services Available Across All Emirates or Partially.
          </h3>

          <FormGroup>
            <FormControlLabel
              control={<Checkbox />}
              label="Abu Dhabi"
              labelPlacement="end"
            />
            <FormControlLabel
              control={<Checkbox />}
              label="Dubai"
              labelPlacement="end"
            />
            <FormControlLabel
              control={<Checkbox />}
              label="Sharjah"
              labelPlacement="end"
            />
            <FormControlLabel
              control={<Checkbox />}
              label="Ajman"
              labelPlacement="end"
            />
            <FormControlLabel
              control={<Checkbox />}
              label="Ras Al khaimah"
              labelPlacement="end"
            />
            <FormControlLabel
              control={<Checkbox />}
              label="Fujairah"
              labelPlacement="end"
            />
          </FormGroup>
        </div>

        <div className="w-full flex justify-end gap-4 mt-5">
          <Button
            type="button"
            variant="outlined"
            onClick={() => backStep()}
            color="primary"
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
