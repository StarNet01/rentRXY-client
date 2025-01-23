import { AddPhotoAlternateOutlined } from "@mui/icons-material";
import {
  Button,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import useBrokerRegisterFormStore from "../../store/BrokerRegisterForms";
import { yupResolver } from "@hookform/resolvers/yup";
import { form1Schema } from "../../validation/validationSchemasRegisterBroker";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { IBrokerRegisterForm } from "../../interfaces/IBrokerRegisterForm";

const RegisterBrokerStep1 = () => {
  const [preview, setPreview] = useState<string>("");
  const { formData, setFormData , nextStep } = useBrokerRegisterFormStore();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isValid },
  } = useForm({
    resolver: yupResolver(form1Schema),
  });

  useEffect(() => {
    // Set form values from store data
    for (const key in formData) {
      setValue(
        key as keyof IBrokerRegisterForm as any,
        formData[key as keyof IBrokerRegisterForm],
        { shouldValidate: true }
      );
      if (
        key === "officialImage" &&
        formData[key as keyof IBrokerRegisterForm]
      ) {
        const officialImage = formData[key as keyof IBrokerRegisterForm];
        if (officialImage instanceof File) {
          setPreview(URL.createObjectURL(officialImage));
        } else if (typeof officialImage === "string") {
          setPreview(officialImage);
        }
      }
    }
  }, [formData, setValue]);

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
        <h1 className="text-black text-3xl font-bold">Broker</h1>
        <div className="flex gap-6 mt-3">
          <TextField
            label="First Name"
            required
            variant="outlined"
            {...register("firstName")}
            error={!!errors.firstName}
            helperText={errors.firstName && errors.firstName.message}
          />
          <TextField
            label="Last Name"
            required
            variant="outlined"
            {...register("lastName")}
            error={!!errors.lastName}
            helperText={errors.lastName && errors.lastName.message}
          />
        </div>
        <div className="flex gap-6 mt-3">
          <TextField
            label="Company Name"
            fullWidth
            variant="outlined"
            {...register("companyName")}
            error={!!errors.companyName}
            helperText={errors.companyName && errors.companyName.message}
          />
        </div>
        <div className="flex flex-col gap-1 mt-6">
          <Typography variant="caption" color="gray">
            *Full Name as Per the Official ID
          </Typography>
          <div className="flex gap-4">
            <TextField
              label="Official ID"
              required
              fullWidth
              variant="outlined"
              {...register("emiratesID")}
              error={!!errors.emiratesID}
              helperText={errors.emiratesID && errors.emiratesID.message}
            />
            <IconButton
              className="flex flex-col hover:rounded"
              size="large"
              onClick={() => document.getElementById("file-input")?.click()}
            >
              <AddPhotoAlternateOutlined />
              <span className="text-sm mt-1">Upload Photo</span>
            </IconButton>
            <input
              type="file"
              id="file-input"
              className="hidden"
              accept="image/*"
              {...register("officialImage", {
                required: "Image is required",
                validate: {
                  fileType: (file: any) =>
                    file && file.type.startsWith("image/")
                      ? true
                      : "Only image files are allowed",
                },
              })}
              onChange={handleFileChange}
            />
            {errors.officialImage && (
              <p className="text-red-800">{errors.officialImage.message}</p>
            )}
          </div>

          {preview && (
            <div className="mb-3">
              <p className="text-sm">Preview:</p>
              <img
                src={preview}
                alt="Selected"
                className="w-32 h-32 object-cover border"
              />
            </div>
          )}
        </div>
        <div>
          <h3>Identification</h3>
          <TextField
            label="Emirates ID"
            required
            fullWidth
            variant="outlined"
            {...register("officialID")}
            error={!!errors.officialID}
            helperText={errors.officialID && errors.officialID.message}
          />
        </div>
        <div className="mt-6 flex flex-col gap-4">
          <h3>Contact Info</h3>
          <TextField
            label="Email Address"
            required
            fullWidth
            variant="outlined"
            {...register("email")}
            error={!!errors.email}
            helperText={errors.email && errors.email.message}
          />
          <TextField
            label="Phone Number"
            id="outlined-start-adornment"
            sx={{ width: "30ch" }}
            {...register("phoneNumber")}
            error={!!errors.phoneNumber}
            helperText={errors.phoneNumber && errors.phoneNumber.message}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">+971</InputAdornment>
                ),
              },
            }}
          />
        </div>
        <div className="mt-6 flex flex-col gap-4">
          <h3>Website / Social Media Address</h3>
          <div className="flex gap-4">
            <FormControl fullWidth>
              <InputLabel id="select-id">Select</InputLabel>
              <Select labelId="select-id" id="slect-link" label="Select">
                <MenuItem value="Instagram">Instagram</MenuItem>
                <MenuItem value="Linkedin">Linkedin</MenuItem>
                <MenuItem value="X">X</MenuItem>
                <MenuItem value="Telegram">Telegram</MenuItem>
                <MenuItem value="Facebook">Facebook</MenuItem>
              </Select>
            </FormControl>
            <TextField fullWidth label="ID" />
            <Button variant="contained" color="secondary">
              Save
            </Button>
          </div>
        </div>
        <div className="w-full text-right mt-5">
          <Button type="submit" variant="contained" disabled={!isValid}>
            Next
          </Button>
        </div>
      </form>
    </>
  );
};

export default RegisterBrokerStep1;
