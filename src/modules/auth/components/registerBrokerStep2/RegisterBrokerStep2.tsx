"use client";
import ImageUploadBox from "@/modules/share/components/imageUploadBox/ImageUploadBox";
import { Add, ArrowBack, Delete } from "@mui/icons-material";
import { Button, IconButton, InputAdornment, TextField } from "@mui/material";
import { useEffect, useState } from "react";
import { form2Schema } from "../../validation/validationSchemasRegisterBroker";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import useBrokerRegisterFormStore from "../../store/BrokerRegisterForms";
import { IBrokerRegisterForm } from "../../interfaces/IBrokerRegisterForm";

const RegisterBrokerStep2 = () => {
  const [inputs, setInputs] = useState([""]);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isValid },
  } = useForm<any>({
    resolver: yupResolver(form2Schema),
  });
  const { formData, setFormData, nextStep, backStep } =
    useBrokerRegisterFormStore();

  useEffect(() => {
    // Set form values from store data
    for (const key in formData) {
      setValue(
        key as keyof IBrokerRegisterForm as any,
        formData[key as keyof IBrokerRegisterForm]
      );
    }
  }, [formData, setValue]);

  const onSubmit = (data: IBrokerRegisterForm) => {
    console.log("formdata", data);
    setFormData(data);
    nextStep();
  };

  const handleAddInput = () => {
    setInputs([...inputs, ""]);
  };

  const handleInputChange = (index: number, value: string) => {
    const updatedInputs = [...inputs];
    updatedInputs[index] = value;
    setInputs(updatedInputs);
  };

  const handleRemoveInput = (index: number) => {
    const updatedInputs = inputs.filter((_, i) => i !== index);
    setInputs(updatedInputs);
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <h1 className="text-black text-3xl font-bold">Broker</h1>
        <div className="mt-3">
          <h2 className="font-bold">Upload Photo</h2>
          <h3 className="text-gray-500">
            Upload Photo or Company Logo for Display on the Platform.
          </h3>
          <ImageUploadBox
            title={"Logo"}
            fileType={"image"}
            maxSizeFile={5}
            {...register("logo")}
            defaultImage={formData.logo}
            upload={function (data: any, setProgress: (value: number) => void) {
              setValue("logo", data);
            }}
            onComplete={function (status: boolean): void {
              throw new Error("Function not implemented.");
            }}
            showCrop={false}
          />
        </div>
        <div className="mt-3">
          <h2 className="font-bold">References</h2>
          <h3 className="text-gray-500">
            List companies you have previously worked with
          </h3>
          {inputs.map((input, index) => (
            <TextField
              fullWidth
              key={index}
              value={input}
              onChange={(e) => handleInputChange(index, e.target.value)}
              label="Refrence Company"
              name="refrence_company[]"
              sx={{ mt: 3 }}
              InputProps={{
                endAdornment: (
                  <>
                    {inputs.length > 1 && (
                      <InputAdornment position="end">
                        <IconButton onClick={() => handleRemoveInput(index)}>
                          <Delete />
                        </IconButton>
                      </InputAdornment>
                    )}
                  </>
                ),
              }}
            />
          ))}
          <IconButton size="large" onClick={handleAddInput}>
            <Add fontSize="inherit" />
          </IconButton>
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

export default RegisterBrokerStep2;
