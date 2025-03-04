"use client";
import React, { useState } from "react";
import DashboardLayout from "@/modules/dashboard/layouts/DashboardLayout";
import { Divider, IconButton, InputAdornment, TextField } from "@mui/material";
import { Edit, Instagram, LinkedIn } from "@mui/icons-material";
import useSWR from "swr";
import HttpClient from "@/modules/share/services/httpClient/HttpClient";

const page = () => {
  const [image, setImage] = useState<string | ArrayBuffer | null>(null);
  const [onEdit, setOnEdit] = useState<boolean>(false);

  const { data: ProfileData } = useSWR(
    `companies/${1}`,
    (
      url // TODO get id form valid data
    ) => HttpClient.getInstance().fetcher(url)
  );

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  if (ProfileData) console.log(ProfileData);

  return (
    <>
      <DashboardLayout panelType="company">
        <div className="flex justify-between items-center mb-8">
          <div className="flex gap-4 items-center">
            <div className="relative w-36 h-36 border rounded-3xl border-gray-300">
              {image ? (
                <img
                  src={image as string}
                  alt="Profile"
                  className="w-full rounded-3xl h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-500">
                  No Image
                </div>
              )}
              <label className="absolute bottom-[-10px] left-1/2 transform -translate-x-1/2 bg-gray-800 text-white rounded-full p-2 cursor-pointer">
                <svg
                  className="w-4 h-4 dark:text-white"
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
                    d="m14.304 4.844 2.852 2.852M7 7H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-4.5m2.409-9.91a2.017 2.017 0 0 1 0 2.853l-6.844 6.844L8 14l.713-3.565 6.844-6.844a2.015 2.015 0 0 1 2.852 0Z"
                  />
                </svg>
                <input
                  type="file"
                  className="hidden"
                  onChange={handleImageChange}
                />
              </label>
            </div>
            <h1 className="text-black text-2xl font-bold">Company Name</h1>
          </div>
          <div className="flex gap-3">
            <div className="rounded-3xl border-[#97AFDE] border-[3px] text-center p-5 max-h-[104px]">
              <h2 className="text-[#8313B2] text-2xl font-bold">55</h2>
              <p>Total Cars</p>
            </div>
            <div className="rounded-3xl border-[#97AFDE] border-[3px] text-center p-5 max-h-[104px]">
              <h2 className="text-[#8313B2] text-2xl font-bold">135</h2>
              <p>Total Reserve</p>
            </div>
            <div className="rounded-3xl border-[#97AFDE] border-[3px] text-center p-5 max-h-[104px]">
              <h2 className="text-[#8313B2] text-2xl font-bold">25</h2>
              <p>Subscription</p>
            </div>
          </div>
        </div>

        {onEdit ? (
          <EditModProfile />
        ) : (
          <>
            <div className="flex flex-col gap-5">
              <div className="bg-[#F0F2F6] py-5 px-10 rounded-lg">
                <h4 className="text-[#a0a0a0]">Description</h4>
                <p className="text-[#151413]">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco
                  laboris nisi ut aliquip ex ea commodo consequat. Duis aute
                  irure dolor in reprehenderit in voluptate velit esse cillum
                  dolore eu fugiat nulla pariatur.
                </p>
              </div>
              <div className="bg-[#F0F2F6] py-5 px-10 rounded-lg flex gap-10 items-center">
                <div className="flex flex-col gap-3">
                  <div>
                    <h4 className="text-[#a0a0a0]">Full Name</h4>
                    <p className="text-[#151413]">Jerad Whitt</p>
                  </div>
                  <div>
                    <h4 className="text-[#a0a0a0]">Company Name</h4>
                    <p className="text-[#151413]">Test</p>
                  </div>
                  <div>
                    <h4 className="text-[#a0a0a0]">Email Address</h4>
                    <p className="text-[#151413]">Test@test.com</p>
                  </div>
                  <div className="flex justify-between items-center gap-4">
                    <div>
                      <h4 className="text-[#a0a0a0]">License Number</h4>
                      <p className="text-[#151413]">56465df654</p>
                    </div>
                    <img src="/testLice.jpg" alt="license" />
                  </div>
                </div>
                <Divider
                  variant="fullWidth"
                  flexItem
                  orientation="vertical"
                  sx={{ color: "#A0A0A0" }}
                />
                <div className="flex flex-col gap-3">
                  <div>
                    <h4 className="text-[#a0a0a0]">Company Address</h4>
                    <p className="text-[#151413]">P.O. Box: 52546 , Dubai </p>
                  </div>
                  <div>
                    <h4 className="text-[#a0a0a0]">Phone Number</h4>
                    <p className="text-[#151413]">+ 971-2823591</p>
                  </div>
                  <div>
                    <h4 className="text-[#a0a0a0]">Categories car</h4>
                    <p className="text-[#151413]">Luxury</p>
                    <p className="text-[#151413]">Economy</p>
                  </div>
                </div>
              </div>
              <div className="bg-[#F0F2F6] py-5 px-10 rounded-lg flex gap-16 items-start">
                <div>
                  <h4 className="text-[#a0a0a0] mb-5">Available Hours</h4>
                  <div className="flex gap-5 ">
                    <div className="flex flex-col gap-5">
                      <h4 className="text-[#a0a0a0]">Mon</h4>
                      <h4 className="text-[#a0a0a0]">Tue</h4>
                      <h4 className="text-[#a0a0a0]">Wed</h4>
                      <h4 className="text-[#a0a0a0]">Thu</h4>
                      <h4 className="text-[#a0a0a0]">Fri</h4>
                      <h4 className="text-[#a0a0a0]">Sat</h4>
                      <h4 className="text-[#a0a0a0]">Sun</h4>
                    </div>
                    <Divider
                      variant="fullWidth"
                      flexItem
                      orientation="vertical"
                      sx={{ color: "#A0A0A0" }}
                    />
                    <div className="flex flex-col gap-5">
                      <p className="text-[#151413]">7.30 am - 8.30 pm</p>
                      <p className="text-[#151413]">7.30 am - 8.30 pm</p>
                      <p className="text-[#151413]">7.30 am - 8.30 pm</p>
                      <p className="text-[#151413]">7.30 am - 8.30 pm</p>
                      <p className="text-[#151413]">7.30 am - 8.30 pm</p>
                      <p className="text-[#151413]">Closed</p>
                      <p className="text-[#151413]">Closed</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  <h4 className="text-[#a0a0a0] mb-5">Coverage</h4>
                  <div>
                    <p className="text-[#151413]">Dubai</p>
                    <p className="text-[#151413]">Fujairah</p>
                    <p className="text-[#151413]">Sharjah</p>
                  </div>
                  <div>
                    <h4 className="text-[#a0a0a0]">Website & social media</h4>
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
              </div>
            </div>
          </>
        )}
      </DashboardLayout>
    </>
  );
};

export default page;

const EditModProfile = () => {
  return (
    <>
      <div className="lg:max-w-[50%]">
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

        <div className="mt-6 flex flex-col gap-4">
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
        </div>

        <div className="flex flex-col gap-1 my-6">
          <div className="flex gap-4">
            <TextField
              label="License Number"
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
        <div className="mt-6 flex flex-col gap-4">
          <TextField
            label="Address"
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
          <div className="flex gap-5">
            <TextField
              label="Postal Code"
              id="outlined-start-adornment"
              sx={{ width: "30ch" }}
              slotProps={{
                input: {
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
        </div>
        <div className="flex flex-col gap-1 my-6">
          <h3 className="text-black my-3 font-bold">Description</h3>
          <TextField
            label="Write about yourself ...."
            placeholder=""
            multiline
            fullWidth
            rows={4}
          />
        </div>

        <Divider />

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
        <Divider />
        <div className="flex flex-col gap-1 my-6">
          <div className="flex gap-4">
            <TextField
              label="VAT Registration"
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
      </div>
    </>
  );
};
