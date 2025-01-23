import { ArrowBack, Edit, Instagram, LinkedIn, Web } from "@mui/icons-material";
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
  ListSubheader,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import useBrokerRegisterFormStore from "../../store/BrokerRegisterForms";
import { yupResolver } from "@hookform/resolvers/yup";
import { form3Schema } from "../../validation/validationSchemasRegisterBroker";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

const RegisterBrokerStep3 = () => {
  const { formData, setFormData, backStep } = useBrokerRegisterFormStore();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isValid },
  } = useForm({
   // resolver: yupResolver(form3Schema),
  });

  const onSubmit = (data: any) => {
    // TODO type
    console.log("formdata", data);
    setFormData(data);

    router.push("/register/verifyCode");
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <h1 className="text-black text-3xl font-bold">Company name</h1>
        <div className="flex gap-6 mt-3">
          <TextField
            label="First Name"
            required
            variant="outlined"
            disabled
            InputProps={{
              endAdornment: (
                <>
                  <InputAdornment position="end">
                    <IconButton>
                      <Edit />
                    </IconButton>
                  </InputAdornment>
                </>
              ),
            }}
          />
          <TextField
            label="Last Name"
            required
            variant="outlined"
            disabled
            InputProps={{
              endAdornment: (
                <>
                  <InputAdornment position="end">
                    <IconButton>
                      <Edit />
                    </IconButton>
                  </InputAdornment>
                </>
              ),
            }}
          />
        </div>
        <div className="flex gap-6 mt-3">
          <TextField
            label="Company Name"
            fullWidth
            variant="outlined"
            disabled
            InputProps={{
              endAdornment: (
                <>
                  <InputAdornment position="end">
                    <IconButton>
                      <Edit />
                    </IconButton>
                  </InputAdornment>
                </>
              ),
            }}
          />
        </div>
        <div className="flex flex-col gap-1 my-6">
          <Typography variant="caption" color="gray">
            *Full Name as Per the Official ID
          </Typography>
          <div className="flex gap-4">
            <TextField
              label="Official ID"
              required
              fullWidth
              disabled
              variant="outlined"
              InputProps={{
                endAdornment: (
                  <>
                    <InputAdornment position="end">
                      <IconButton>
                        <Edit />
                      </IconButton>
                    </InputAdornment>
                  </>
                ),
              }}
            />
          </div>
        </div>
        <div>
          <h3>Identification</h3>
          <TextField
            label="Emirates ID"
            required
            fullWidth
            variant="outlined"
            disabled
            InputProps={{
              endAdornment: (
                <>
                  <InputAdornment position="end">
                    <IconButton>
                      <Edit />
                    </IconButton>
                  </InputAdornment>
                </>
              ),
            }}
          />
        </div>
        <div className="mt-6 flex flex-col gap-4">
          <h3>Contact Info</h3>
          <TextField
            label="Email Address"
            required
            fullWidth
            variant="outlined"
            disabled
            InputProps={{
              endAdornment: (
                <>
                  <InputAdornment position="end">
                    <IconButton>
                      <Edit />
                    </IconButton>
                  </InputAdornment>
                </>
              ),
            }}
          />
          <TextField
            label="Phone Number"
            id="outlined-start-adornment"
            sx={{ width: "30ch" }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">+971</InputAdornment>
                ),
                endAdornment: (
                  <>
                    <InputAdornment position="end">
                      <IconButton>
                        <Edit />
                      </IconButton>
                    </InputAdornment>
                  </>
                ),
              },
            }}
            disabled
          />
        </div>
        <div className="mt-6 flex flex-col gap-4">
          <h3 className="font-bold">Website & Social Media Address</h3>
          <div className="flex gap-4">
            <IconButton color="primary">
              <Instagram />
            </IconButton>
            <IconButton color="primary">
              <LinkedIn />
            </IconButton>
            <IconButton className="ml-3">
              <Edit />
            </IconButton>
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-4">
          <h3 className="font-bold">References</h3>
          <div className="flex gap-4">
            <ul>
              <li>test</li>
              <li>test2</li>
              <li>test3</li>
            </ul>
            <IconButton className="ml-3">
              <Edit />
            </IconButton>
          </div>
        </div>
        <div className="w-full mt-5">
          <FormControlLabel
            required
            control={<Checkbox />}
            label="I have read and agree the website terms & conditions"
          />
          <FormControlLabel
            required
            control={<Checkbox />}
            label="I have read and agree the website privacy policy"
          />
          <div className="flex gap-4 mt-5">
            <Button type="button" variant="outlined" onClick={() => backStep()}>
              <ArrowBack />
            </Button>
            <Button type="submit" variant="contained" color="secondary">
              Confirm
            </Button>
          </div>
        </div>
      </form>
    </>
  );
};

export default RegisterBrokerStep3;
