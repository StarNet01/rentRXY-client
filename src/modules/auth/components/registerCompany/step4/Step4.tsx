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
  Divider,
  Stack,
  Chip,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import useCompanyRegisterForms from "@/modules/auth/store/CompanyRegisterForms";
import Image from "next/image";
import { yupResolver } from "@hookform/resolvers/yup";
import { form4Schema } from "@/modules/auth/validation/validationSchemasRegisterCompany";
import { useEffect } from "react";

const Step4 = () => {
  const { formData, setFormData, backStep } = useCompanyRegisterForms();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isValid },
  } = useForm({
    resolver: yupResolver(form4Schema),
  });

  const onSubmit = (data: any) => {
    // TODO type
    console.log("formdata", data);
    setFormData(data);

    router.push("/register/verifyCode");
  };

  useEffect(() => {
    console.log("sag", formData);
  }, [formData]);

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex items-center gap-4 mb-4">
          <Image src="/test.jpg" alt="test" width={145} height={145} priority />
          <h1 className="text-black text-3xl font-bold">Company name</h1>
        </div>
        <Divider textAlign="left">
          <Typography variant="h6" color="gray">
            Personal Info
          </Typography>
        </Divider>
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
        <div className="mt-5">
          <TextField
            label="Address"
            required
            fullWidth
            variant="outlined"
            // {...register("address")}
            // error={!!errors.address}
            // helperText={errors.address && errors.address.message}
          />
          <div className="flex justify-between gap-16 mt-4">
            <TextField
              label="City"
              required
              fullWidth
              variant="outlined"
              // {...register("city")}
              // error={!!errors.city}
              // helperText={errors.city && errors.city.message}
            />
            <TextField
              label="Postal Code"
              required
              fullWidth
              variant="outlined"
              // {...register("postalCode")}
              // error={!!errors.postalCode}
              // helperText={errors.postalCode && errors.postalCode.message}
            />
          </div>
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

        <Divider textAlign="left">
          <Typography variant="h6" color="gray">
            Business Info
          </Typography>
        </Divider>

        <div>
          <Typography variant="body1" component="span">
            vehicles in the fleet:{" "}
          </Typography>
          <Typography variant="body1" component="span">
            25
          </Typography>
          <IconButton>
            <Edit />
          </IconButton>
          <Stack direction="row" spacing={1}>
            <Chip label="test" color="primary" />
            <Chip label="test" color="primary" />
          </Stack>

          <div className="mt-4">
            <TextField
              label="VAT Registration"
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
          <div className="flex mt-5 gap-10">
            <div>
              <div className="flex justify-between">
                <span>Available Hours</span>
                <IconButton>
                  <Edit />
                </IconButton>
              </div>
              <div className="border rounded-md border-gray-600 p-3 flex flex-col gap-3">
                <div>
                  <span className="mr-14">Mon</span>
                  <span>7.30 am - 8.30 pm</span>
                </div>
                <div>
                  <span className="mr-14">Tue</span>
                  <span>7.30 am - 8.30 pm</span>
                </div>
                <div>
                  <span className="mr-14">Mon</span>
                  <span>7.30 am - 8.30 pm</span>
                </div>
                <div>
                  <span className="mr-14">Mon</span>
                  <span>7.30 am - 8.30 pm</span>
                </div>
                <div>
                  <span className="mr-14">Mon</span>
                  <span>7.30 am - 8.30 pm</span>
                </div>
                <div>
                  <span className="mr-14">Mon</span>
                  <span>Closed</span>
                </div>
                <div>
                  <span className="mr-14">Mon</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>
            <div>
              <div className="flex justify-between">
                <span>Geographical Coverage</span>
                <IconButton>
                  <Edit />
                </IconButton>
              </div>
              <div className="border rounded-md border-gray-600 p-3 flex flex-col gap-3">
                <ul>
                  <li>test</li>
                  <li>test</li>
                  <li>test</li>
                  <li>test</li>
                </ul>
              </div>
            </div>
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

export default Step4;
