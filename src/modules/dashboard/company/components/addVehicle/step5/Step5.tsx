import Layout from "@/modules/landing/layouts/Layout";
import {
  Button,
  ButtonGroup,
  Card,
  Container,
  Divider,
  TextField,
} from "@mui/material";
import Image from "next/image";
import React, { useEffect } from "react";
import LightGallery from "lightgallery/react";
import "lightgallery/css/lightgallery.css";
import "lightgallery/css/lg-zoom.css";
import "lightgallery/css/lg-thumbnail.css";
import lgThumbnail from "lightgallery/plugins/thumbnail";
import lgZoom from "lightgallery/plugins/zoom";
import fjGallery from "flickr-justified-gallery";
import Grid from "@mui/material/Grid2";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
} from "react-leaflet";
import L, { LatLngTuple } from "leaflet";
import "leaflet/dist/leaflet.css";

const Step5 = () => {
  const defaultPosition: LatLngTuple = [23.4241, 53.8478];
  useEffect(() => {
    fjGallery(document.querySelectorAll(".gallery"), {
      itemSelector: ".gallery__item",
      rowHeight: 180,
      lastRow: "start",
      maxRowsCount: 2,
      gutter: 2,
      rowHeightTolerance: 0,
      calculateItemsHeight: false,
    });
  }, []);

  return (
    <Layout blueBackground={false}>
      <Container maxWidth="lg">
        <Grid container spacing={2}>
          <Grid size={8}>
            <div>
              <h1 className="text-[#8313B2] text-[28px] font-bold">Preview</h1>
              <div className="mt-5">
                <div className="flex gap-4 items-center">
                  <Image
                    src="/testLogo.png"
                    alt={"logo"}
                    width={30}
                    height={30}
                  />
                  <h2 className="text-[22px] font-bold">
                    Mercedes Benz AMG G63
                  </h2>
                  <span className="text-[20]">2024</span>
                </div>
                <div className="py-4">
                  <LightGallery
                    plugins={[lgZoom, lgThumbnail]}
                    mode="lg-fade"
                    pager={false}
                    thumbnail={true}
                    galleryId={"nature"}
                    elementClassNames={"gallery"}
                  >
                    <a href="/car/test1.jpg" className="gallery__item">
                      <img alt="img1" src="/car/test1.jpg" />
                    </a>
                    <a href="/car/test2.jpg" className="gallery__item">
                      <img alt="img2" src="/car/test2.jpg" />
                    </a>
                    <a href="/car/test3.jpg" className="gallery__item">
                      <img alt="img2" src="/car/test3.jpg" />
                    </a>
                  </LightGallery>
                </div>
                <div className="mb-3">
                  <h3 className="font-bold text-[20px]">Description</h3>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                    ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    Duis aute irure dolor in reprehenderit in voluptate velit
                    esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
                    occaecat cupidatat non proident, sunt in culpa qui officia
                    deserunt mollit anim id est laborum.
                  </p>
                </div>
                <Divider />
                <div className="my-3">
                  <h3 className="font-bold text-[20px]">Features & Specs</h3>
                  <Grid
                    container
                    rowSpacing={3}
                    columnSpacing={{ xs: 2, sm: 3, md: 8 }}
                  >
                    <Grid size={3}>test</Grid>
                    <Grid size={3}>test</Grid>
                    <Grid size={3}>test</Grid>
                    <Grid size={3}>test</Grid>
                    <Grid size={3}>test</Grid>
                    <Grid size={3}>test</Grid>
                    <Grid size={3}>test</Grid>
                    <Grid size={3}>test</Grid>
                    <Grid size={3}>test</Grid>
                    <Grid size={3}>test</Grid>
                    <Grid size={3}>test</Grid>
                    <Grid size={3}>test</Grid>
                  </Grid>
                </div>
                <Divider />
                <div className="my-3">
                  <h3 className="font-bold text-[20px]">Delivery & Pick-up</h3>
                  <div className="w-full border-[#A0A0A0] border-[2px] rounded flex gap-4 justify-center items-center">
                    <div className="flex p-4 gap-4">
                      <img src="/svg/carIcon.svg" alt="car" />
                      <span className="text-[#A0A0A0]">pick up date</span>
                      <Divider
                        orientation="vertical"
                        variant="fullWidth"
                        flexItem
                      />
                      <img src="/svg/time.svg" alt="time" />
                      <span className="text-[#A0A0A0]">Time</span>
                    </div>
                    <Divider
                      orientation="vertical"
                      variant="fullWidth"
                      flexItem
                    />
                    <div className="flex p-4 gap-4">
                      <img src="/svg/backCar.svg" alt="car" />
                      <span className="text-[#A0A0A0]">Drop off date</span>
                      <Divider
                        orientation="vertical"
                        variant="fullWidth"
                        flexItem
                      />
                      <img src="/svg/time.svg" alt="time" />
                      <span className="text-[#A0A0A0]">Time</span>
                    </div>
                    <Button variant="contained" color="secondary">
                      Search
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Grid>
          <Grid size={4}>
            <Card variant="outlined">
              <div className="flex items-center justify-center gap-5 p-6">
                <Image
                  src="/test.jpg"
                  alt={"Logo"}
                  className="rounded-full border-[#928B83] border-[2px]"
                  width={110}
                  height={110}
                />
                <div>
                  <h3 className="font-bold text-[22px]">Company Name</h3>
                  <img
                    src="/svg/shield.svg"
                    alt="shild"
                    className="inline-block"
                  />
                  <p className="ml-1 inline-block">Verify</p>

                  <div className="flex items-center">
                    <svg
                      className="w-4 h-4 text-yellow-300 ms-1"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      viewBox="0 0 22 20"
                    >
                      <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                    </svg>
                    <svg
                      className="w-4 h-4 text-yellow-300 ms-1"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      viewBox="0 0 22 20"
                    >
                      <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                    </svg>
                    <svg
                      className="w-4 h-4 text-yellow-300 ms-1"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      viewBox="0 0 22 20"
                    >
                      <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                    </svg>
                    <svg
                      className="w-4 h-4 text-yellow-300 ms-1"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      viewBox="0 0 22 20"
                    >
                      <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                    </svg>
                    <svg
                      className="w-4 h-4 ms-1 text-gray-300"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      viewBox="0 0 22 20"
                    >
                      <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                    </svg>
                  </div>
                </div>
              </div>
              <ul className="flex text-center text-gray-500 border-b border-gray-200 mt-3 w-full">
                <li className="me-2 w-full">
                  <a
                    href="#"
                    className="inline-block w-full p-4 text-white bg-[#97AFDE] rounded-t-lg active"
                  >
                    Daily
                  </a>
                </li>
                <li className="me-2 w-full">
                  <a
                    href="#"
                    className="inline-block w-full p-4 rounded-t-lg hover:text-gray-600 hover:bg-gray-50"
                  >
                    Weekly
                  </a>
                </li>
                <li className="me-2 w-full">
                  <a
                    href="#"
                    className="inline-block w-full p-4 rounded-t-lg hover:text-gray-600 hover:bg-gray-50"
                  >
                    Monthly
                  </a>
                </li>
              </ul>

              <div className="bg-[#97AFDE] w-full text-white p-5 flex flex-col gap-3">
                <div className="flex justify-between">
                  <span>Included mileage limit</span>
                  <span>200km</span>
                </div>
                <Divider variant="fullWidth" flexItem className="bg-white" />
                <div className="flex justify-between">
                  <span>Insurance</span>
                  <span>Basic Comprehensive</span>
                </div>
                <Divider variant="fullWidth" flexItem className="bg-white" />
                <div className="flex justify-between">
                  <span>Additional mileage charge</span>
                  <span>AED 15 / Per km</span>
                </div>
              </div>
            </Card>
            <div className="text-center w-full my-5">
              <span>BOOK DIRECTLY FROM SUPPLIER</span>
              <ButtonGroup size="large" fullWidth>
                <Button key="one">Email</Button>
                <Button key="two" color="success">
                  Whats app
                </Button>
              </ButtonGroup>
            </div>
            <div>
              <h3 className="font-bold text-[20px]">Message</h3>
              <TextField
                placeholder="Write your message ..."
                label=""
                multiline
                rows={4}
                fullWidth
                maxRows={4}
              />
              <Button variant="contained" color="secondary" fullWidth>
                Message
              </Button>
            </div>
          </Grid>
        </Grid>
        <div>
          <MapContainer
            center={defaultPosition}
            zoom={10}
            style={{ width: "100%", height: "220px" }}
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          </MapContainer>
        </div>
        <div className="w-full my-8 flex justify-center gap-3">
          <Button type="button" variant="outlined">
            Back
          </Button>
          <Button type="submit" variant="contained">
            Publish
          </Button>
        </div>
      </Container>
    </Layout>
  );
};

export default Step5;
