"use client";
import { AddPhotoAlternateOutlined } from "@mui/icons-material";
import {
  Button,
  Checkbox,
  Divider,
  FormControl,
  FormControlLabel,
  IconButton,
  InputAdornment,
  InputLabel,
  MenuItem,
  Radio,
  RadioGroup,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { form1Schema } from "@/modules/auth/validation/validationSchemasRegisterCompany";
import useCompanyRegisterForms from "@/modules/auth/store/CompanyRegisterForms";

const Step1 = () => {
  const [preview, setPreview] = useState<string>("");
  const { formData, setFormData, nextStep } = useCompanyRegisterForms();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isValid },
  } = useForm({
    //  resolver: yupResolver(form1Schema),
  });

  //   useEffect(() => {
  //     // Set form values from store data
  //     for (const key in formData) {
  //       setValue(
  //         key as keyof IBrokerRegisterForm as any,
  //         formData[key as keyof IBrokerRegisterForm],
  //         { shouldValidate: true }
  //       );
  //       if (
  //         key === "officialImage" &&
  //         formData[key as keyof IBrokerRegisterForm]
  //       ) {
  //         const officialImage = formData[key as keyof IBrokerRegisterForm];
  //         if (officialImage instanceof File) {
  //           setPreview(URL.createObjectURL(officialImage));
  //         } else if (typeof officialImage === "string") {
  //           setPreview(officialImage);
  //         }
  //       }
  //     }
  //   }, [formData, setValue]);

  const onSubmit = (data: any) => {
    // TODO type
    console.log("formdata", data);
    setFormData(data);
    nextStep();
  };

  const handleFileChange = (event: any) => {
    const file = event.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      setValue("officialImage", URL.createObjectURL(file), {
        shouldValidate: true,
      });
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <h1 className="text-black text-3xl font-bold">Vehicle Info</h1>
        <h3 className="text-black text-xl mt-2 font-bold">Car Details</h3>
        <div className="flex gap-6 my-5 flex-col">
          <TextField
            label="Car Brand"
            required
            variant="outlined"
            {...register("carBrand")}
            error={!!errors.carBrand}
            // helperText={errors.carBrand && errors.carBrand.message}
          />
          <TextField
            label="Vehicle Model"
            required
            variant="outlined"
            {...register("vehicleModel")}
            error={!!errors.vehicleModel}
            //   helperText={errors.vehicleModel && errors.vehicleModel.message}
          />
          <TextField
            label="Registration Year"
            required
            variant="outlined"
            {...register("registrationYear")}
            error={!!errors.registrationYear}
            // helperText={
            //   errors.registrationYear && errors.registrationYear.message
            // }
          />
        </div>
        <Divider />
        <div className="mt-3">
          <h3 className="text-black text-xl mt-2 font-bold">Vehicle Type</h3>
          <FormControlLabel
            control={<Checkbox defaultChecked />}
            label="test"
          />
          <FormControlLabel
            control={<Checkbox defaultChecked />}
            label="test2"
          />
          <FormControlLabel
            control={<Checkbox defaultChecked />}
            label="test3"
          />
        </div>
        <Divider />
        <div className="mt-3">
          <h3 className="text-black text-xl mt-2 font-bold">Insurance</h3>
          <FormControl>
            <RadioGroup
              row
              name="insurance"
              //   value={true}
              //   onChange={handleChange}
            >
              <FormControlLabel value="yes" control={<Radio />} label="Yes" />
              <FormControlLabel value="no" control={<Radio />} label="No" />
            </RadioGroup>
          </FormControl>
        </div>
        <Divider />
        <div className="flex flex-col gap-1 my-6">
          <h3 className="text-black text-xl mt-2 font-bold">Feature b</h3>
          <h3 className="text-black text-lg">Mileage Limit</h3>
          <Typography variant="caption" color="gray">
            Mileage limitation is the number of kilometers you can drive your
            rental car free of cost
          </Typography>
          <FormControl>
            <RadioGroup
              row
              name="limitStatus"
              //   value={true}
              //   onChange={handleChange}
            >
              <FormControlLabel
                value="unlimited"
                control={<Radio />}
                label="Unlimited"
              />
              <FormControlLabel
                value="limited"
                control={<Radio />}
                label="Limited"
              />
            </RadioGroup>
          </FormControl>
          <div className="flex">
            <div>
              <FormControlLabel
                control={<Checkbox defaultChecked />}
                label="Daily Limited"
              />
              <TextField
                label=""
                variant="outlined"
                //   {...register("tradeLicenseNumber")}
                //   error={!!errors.tradeLicenseNumber}
                //   helperText={
                //     errors.tradeLicenseNumber && errors.tradeLicenseNumber.message
                //   }
              />
            </div>
            <div>
              <FormControlLabel
                control={<Checkbox defaultChecked />}
                label="Weekly Limited"
              />
              <TextField
                label=""
                variant="outlined"
                //   {...register("tradeLicenseNumber")}
                //   error={!!errors.tradeLicenseNumber}
                //   helperText={
                //     errors.tradeLicenseNumber && errors.tradeLicenseNumber.message
                //   }
              />
            </div>
            <div>
              <FormControlLabel
                control={<Checkbox defaultChecked />}
                label="Monthly Limited"
              />
              <TextField
                label=""
                variant="outlined"
                //   {...register("tradeLicenseNumber")}
                //   error={!!errors.tradeLicenseNumber}
                //   helperText={
                //     errors.tradeLicenseNumber && errors.tradeLicenseNumber.message
                //   }
              />
            </div>
          </div>
        </div>
        <Divider />

        <h3 className="text-black text-xl mt-2 font-bold">Specs</h3>
        <FormControl>
          <RadioGroup row name="specs">
            <FormControlLabel
              value="gccSpecs"
              control={<Radio />}
              label="Gcc Specs"
            />
            <FormControlLabel
              value="americanSpecs"
              control={<Radio />}
              label="American Specs"
            />
          </RadioGroup>
        </FormControl>

        <div className="w-full text-right mt-5">
          <Button type="submit" variant="contained" disabled={!isValid}>
            Next
          </Button>
        </div>
      </form>
    </>
  );
};

export default Step1;
