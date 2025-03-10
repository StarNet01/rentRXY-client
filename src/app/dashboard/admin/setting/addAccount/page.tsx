"use client";
import CloseIcon from "@mui/icons-material/Close";
import DashboardLayout from "@/modules/dashboard/layouts/DashboardLayout";
import {
  Box,
  Checkbox,
  Divider,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Select,
  Tab,
  Tabs,
  Button,
  TextField,
  DialogTitle,
  IconButton,
  DialogContent,
  styled,
  Dialog,
} from "@mui/material";
import React from "react";
import useSWR from "swr";
import HttpClient from "@/modules/share/services/httpClient/HttpClient";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

const page = () => {
  const [value, setValue] = React.useState(0);
  const [open, setOpen] = React.useState(false);

  const { data: roles, error } = useSWR('/roles',(url)=> HttpClient.getInstance().fetcher(url));
  const [selectedRole, setSelectedRole] = React.useState('');

  if (error) return <div>خطا در دریافت اطلاعات</div>;
  if (!roles) return <div>در حال بارگذاری...</div>;

  const handleClickOpenUpdate = () => {
    setOpen(true);
  };
  const handleCloseUpdate = () => {
    setOpen(false);
  };

  const [openDelete, setOpenDelete] = React.useState(false);

  const handleClickOpenDelete = () => {
    setOpenDelete(true);
  };
  const handleCloseDelete = () => {
    setOpenDelete(false);
  };

  const [openAdd, setOpenAdd] = React.useState(false);

  const handleClickOpenAdd = () => {
    setOpenAdd(true);
  };
  const handleCloseAdd = () => {
    setOpenAdd(false);
  };

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <div>
      <DashboardLayout panelType="admin">
        <div className="w-full">
          <Box sx={{ width: "100%" }}>
            <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
              <Tabs
                value={value}
                onChange={handleChange}
                textColor="secondary"
                indicatorColor="secondary"
              >
                <Tab label="Role" {...a11yProps(0)} />
                <Tab label="Accounts" {...a11yProps(1)} />
              </Tabs>
            </Box>
            <CustomTabPanel value={value} index={0}>
              <div className="flex gap-3 items-center">
                <h1>Select Role And Change Its Capabilities:</h1>
                <FormControl fullWidth sx={{ maxWidth: "160px" }}>
                  <InputLabel id="demo-simple-select-label">Select</InputLabel>
                  <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    label="Select"
                  >
                    <MenuItem value={10}>Ten</MenuItem>
                    <MenuItem value={20}>Twenty</MenuItem>
                    <MenuItem value={30}>Thirty</MenuItem>
                  </Select>
                </FormControl>
              </div>
              <div className="flex gap-10 items-center">
                <div className="mt-5 w-10/12">
                  <span>Categories</span>
                  <Divider className="my-5" flexItem />
                  <div className="flex gap-16 mt-5 max-h-[500px] ">
                    <ul className="space-y-5 overflow-y-scroll px-10 box-category">
                      <li>category</li>
                      <li>category</li>
                      <li>category</li>
                      <li>category</li>
                      <li>category</li>
                      <li>category</li>
                      <li>category</li>
                      <li>category</li>
                      <li>category</li>
                      <li>category</li>
                      <li>category</li>
                      <li>category</li>
                      <li>category</li>
                      <li>category</li>
                      <li>category</li>
                      <li>category</li>
                      <li>category</li>
                      <li>category</li>
                      <li>category</li>
                    </ul>
                    <Divider orientation="vertical" flexItem />
                    <ul className="space-y-5  overflow-y-scroll w-full">
                      <li>
                        <FormControlLabel
                          control={<Checkbox defaultChecked />}
                          label="Label"
                        />
                      </li>
                      <li>
                        <FormControlLabel
                          control={<Checkbox />}
                          label="Label"
                        />
                      </li>
                      <li>
                        <FormControlLabel
                          control={<Checkbox />}
                          label="Label"
                        />
                      </li>
                      <li>
                        <FormControlLabel
                          control={<Checkbox />}
                          label="Label"
                        />
                      </li>
                      <li>
                        <FormControlLabel
                          control={<Checkbox />}
                          label="Label"
                        />
                      </li>
                      <li>
                        <FormControlLabel
                          control={<Checkbox />}
                          label="Label"
                        />
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="flex flex-col gap-4">
                  <Button variant="contained" color="secondary" fullWidth>
                    Update
                  </Button>
                  <Button
                    variant="outlined"
                    color="primary"
                    fullWidth
                    onClick={handleClickOpenAdd}
                  >
                    Add Role
                  </Button>
                  <Button
                    variant="outlined"
                    color="primary"
                    fullWidth
                    onClick={handleClickOpenUpdate}
                  >
                    Rename Role
                  </Button>
                  <Button
                    variant="outlined"
                    color="primary"
                    fullWidth
                    onClick={handleClickOpenDelete}
                  >
                    Delete Role
                  </Button>
                </div>
              </div>
            </CustomTabPanel>
            <CustomTabPanel value={value} index={1}>
              <div className="flex gap-5">
                <div className="flex flex-col gap-5 max-h-[500px] overflow-y-scroll">
                  <Button variant="outlined" color="primary" fullWidth>
                    <svg
                      className="w-6 h-6 text-[#A0A0A0]"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 12h14m-7 7V5"
                      />
                    </svg>
                  </Button>
                  <Button variant="contained" color="secondary" fullWidth>
                    User Name / Role
                  </Button>
                  <Button variant="contained" color="secondary" fullWidth>
                    User Name / Role
                  </Button>
                  <Button variant="contained" color="secondary" fullWidth>
                    User Name / Role
                  </Button>
                </div>
                <Divider orientation="vertical" flexItem />
                <div className="flex flex-col gap-5 lg:w-2/5">
                  <TextField label="User Name" variant="outlined" fullWidth />
                  <TextField label="Email" variant="outlined" fullWidth />
                  <TextField
                    label="Phone Number"
                    variant="outlined"
                    fullWidth
                  />
                  <TextField label="Full Name" variant="outlined" fullWidth />
                  <TextField label="Password" variant="outlined" fullWidth />
                  <FormControl fullWidth>
                    <InputLabel id="demo-simple-select-label">Role</InputLabel>
                    <Select
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      label="Role"
                    >
                      <MenuItem value={10}>Test</MenuItem>
                      <MenuItem value={20}>test</MenuItem>
                      <MenuItem value={30}>Thirtestty</MenuItem>
                    </Select>
                  </FormControl>
                  <Divider />
                  <Button
                    variant="contained"
                    color="secondary"
                    className="self-end"
                  >
                    Create Account
                  </Button>
                </div>
              </div>
            </CustomTabPanel>
          </Box>
        </div>
      </DashboardLayout>

      <BootstrapDialog
        onClose={handleCloseUpdate}
        aria-labelledby="customized-dialog-title"
        open={open}
        maxWidth={"sm"}
        fullWidth
      >
        <DialogTitle sx={{ m: 0, p: 2 }} id="customized-dialog-title">
          Rename Role
        </DialogTitle>
        <IconButton
          aria-label="close"
          onClick={handleCloseUpdate}
          sx={(theme) => ({
            position: "absolute",
            right: 8,
            top: 8,
            color: theme.palette.grey[500],
          })}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent dividers>
          <div className="flex flex-col gap-5">
            <TextField label="Role Name" />
            <TextField label="New Role Name" />
          </div>
          <div className="flex justify-end gap-4 mt-5">
            <Button variant="contained" color="secondary">
              Rename
            </Button>
            <Button
              variant="contained"
              color="secondary"
              onClick={handleCloseUpdate}
            >
              Cancel
            </Button>
          </div>
        </DialogContent>
      </BootstrapDialog>
      <BootstrapDialog
        onClose={handleCloseDelete}
        open={openDelete}
        maxWidth={"sm"}
        fullWidth
      >
        <DialogTitle sx={{ m: 0, p: 2 }}>Delete Role</DialogTitle>
        <IconButton
          aria-label="close"
          onClick={handleCloseDelete}
          sx={(theme) => ({
            position: "absolute",
            right: 8,
            top: 8,
            color: theme.palette.grey[500],
          })}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent dividers>
          <div className="flex flex-col gap-5">
            <FormControl fullWidth>
              <InputLabel id="demo-simple-select-label">Role</InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                label="Role"
              >
                <MenuItem value={10}>Ten</MenuItem>
                <MenuItem value={20}>Twenty</MenuItem>
                <MenuItem value={30}>Thirty</MenuItem>
              </Select>
            </FormControl>
          </div>
          <div className="flex justify-end gap-4 mt-5">
            <Button variant="contained" color="secondary">
              Delete
            </Button>
            <Button
              variant="contained"
              color="secondary"
              onClick={handleCloseDelete}
            >
              Cancel
            </Button>
          </div>
        </DialogContent>
      </BootstrapDialog>
      <BootstrapDialog
        onClose={handleCloseAdd}
        open={openAdd}
        maxWidth={"sm"}
        fullWidth
      >
        <DialogTitle sx={{ m: 0, p: 2 }}>Add New Role</DialogTitle>
        <IconButton
          aria-label="close"
          onClick={handleCloseAdd}
          sx={(theme) => ({
            position: "absolute",
            right: 8,
            top: 8,
            color: theme.palette.grey[500],
          })}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent dividers>
          <div className="flex flex-col gap-5">
            <TextField label="Role Name" />
            <FormControl fullWidth>
              <InputLabel id="demo-simple-select-labela">
                Make Copy of
              </InputLabel>
              <Select
                labelId="demo-simple-select-labela"
                id="demo-simple-selecta"
                label="Make Copy of"
              >
                <MenuItem value={10}>Ten</MenuItem>
                <MenuItem value={20}>Twenty</MenuItem>
                <MenuItem value={30}>Thirty</MenuItem>
              </Select>
            </FormControl>
          </div>
          <div className="flex justify-end gap-4 mt-5">
            <Button variant="contained" color="secondary">
              Add Role
            </Button>
            <Button
              variant="contained"
              color="secondary"
              onClick={handleCloseAdd}
            >
              Cancel
            </Button>
          </div>
        </DialogContent>
      </BootstrapDialog>
    </div>
  );
};

export default page;

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2),
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1),
  },
}));
