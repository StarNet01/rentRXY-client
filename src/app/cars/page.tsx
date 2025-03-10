"use client";
import Footer from "@/modules/landing/layouts/Footer";
import Header from "@/modules/landing/layouts/Header";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Checkbox,
  Divider,
  FormControlLabel,
  Slider,
  Typography,
  Button,
  Grid2,
  IconButton,
  Menu,
  MenuItem,
} from "@mui/material";
import React from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { CarCardType1 } from "@/modules/landing/pages/Home";
import dynamic from "next/dynamic";
import ViewAgendaIcon from "@mui/icons-material/ViewAgenda";
import GridViewRoundedIcon from "@mui/icons-material/GridViewRounded";

const MapContainer = dynamic(
  () => import("react-leaflet").then((mod) => mod.MapContainer),
  {
    ssr: false,
  }
);
const TileLayer = dynamic(
  () => import("react-leaflet").then((mod) => mod.TileLayer),
  {
    ssr: false,
  }
);

import { LatLngTuple } from "leaflet";
import "leaflet/dist/leaflet.css";

function valuetext(value: number) {
  return `${value}K`;
}

const minDistance = 10;

const marks = [
  {
    value: 0,
    label: "Min",
  },
  {
    value: 100,
    label: "Max",
  },
];

const page = () => {
  const [ShowFullMap, setShowFullMap] = React.useState<boolean>(false);
  const [IsShowType1Grid, setIsShowType1Grid] = React.useState<boolean>(true);

  const [value1, setValue1] = React.useState<number[]>([25, 500]);
  const defaultPosition: LatLngTuple = [23.4241, 53.8478];
  const [anchorElSort, setAnchorElSort] = React.useState<null | HTMLElement>(
    null
  );

  const handleChange1 = (
    event: Event,
    newValue: number | number[],
    activeThumb: number
  ) => {
    if (!Array.isArray(newValue)) {
      return;
    }

    if (activeThumb === 0) {
      setValue1([Math.min(newValue[0], value1[1] - minDistance), value1[1]]);
    } else {
      setValue1([value1[0], Math.max(newValue[1], value1[0] + minDistance)]);
    }
  };

  const handleOpenSortMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElSort(event.currentTarget);
  };
  const handleCloseSortMenu = () => {
    setAnchorElSort(null);
  };

  return (
    <>
      <Header />
      <div className="flex gap-5 mt-24 px-16 mb-16">
        <div className="flex flex-col w-2/12">
          <h2 className="text-[24px]">Filter</h2>
          <Accordion sx={{ boxShadow: "none", "&:before": { height: "0px" } }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography component="span" fontWeight="bold">
                Location
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <div className="flex flex-col">
                <FormControlLabel control={<Checkbox />} label="Label" />
                <FormControlLabel control={<Checkbox />} label="Label" />
                <FormControlLabel control={<Checkbox />} label="Label" />
              </div>
            </AccordionDetails>
          </Accordion>
          <Accordion sx={{ boxShadow: "none", "&:before": { height: "0px" } }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography component="span" fontWeight="bold">
                Vehicle type
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <div className="flex flex-col">
                <FormControlLabel control={<Checkbox />} label="Label" />
                <FormControlLabel control={<Checkbox />} label="Label" />
                <FormControlLabel control={<Checkbox />} label="Label" />
              </div>
            </AccordionDetails>
          </Accordion>
          <Accordion sx={{ boxShadow: "none", "&:before": { height: "0px" } }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography component="span" fontWeight="bold">
                Color
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <div className="flex flex-col">
                <FormControlLabel control={<Checkbox />} label="Label" />
                <FormControlLabel control={<Checkbox />} label="Label" />
                <FormControlLabel control={<Checkbox />} label="Label" />
              </div>
            </AccordionDetails>
          </Accordion>
          <Accordion sx={{ boxShadow: "none", "&:before": { height: "0px" } }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography component="span" fontWeight="bold">
                No. of Passengers
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <div className="flex flex-col">
                <FormControlLabel control={<Checkbox />} label="Label" />
                <FormControlLabel control={<Checkbox />} label="Label" />
                <FormControlLabel control={<Checkbox />} label="Label" />
              </div>
            </AccordionDetails>
          </Accordion>
          <Accordion sx={{ boxShadow: "none", "&:before": { height: "0px" } }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography component="span" fontWeight="bold">
                Transmission
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <div className="flex flex-col">
                <FormControlLabel control={<Checkbox />} label="Label" />
                <FormControlLabel control={<Checkbox />} label="Label" />
                <FormControlLabel control={<Checkbox />} label="Label" />
              </div>
            </AccordionDetails>
          </Accordion>
          <div className="pl-4 flex flex-col gap-3">
            <Typography component="span" fontWeight="bold">
              Price
            </Typography>
            <Slider
              getAriaLabel={() => "Minimum distance"}
              value={value1}
              color="secondary"
              onChange={handleChange1}
              valueLabelDisplay="auto"
              getAriaValueText={valuetext}
              disableSwap
              marks={marks}
            />
          </div>
        </div>
        <Divider flexItem orientation="vertical" />
        <div className="flex gap-5 w-full">
          <div>
            <div className="flex justify-between">
              <span
                onClick={handleOpenSortMenu}
                className="font-bold flex cursor-pointer"
              >
                Sort{" "}
                <svg
                  className="w-6 h-6 text-gray-80"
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
                    d="m19 9-7 7-7-7"
                  />
                </svg>
              </span>
              {!ShowFullMap && (
                <div>
                  <IconButton onClick={() => setIsShowType1Grid(true)}>
                    <ViewAgendaIcon
                      sx={{ color: IsShowType1Grid ? "#8313B2" : "#A0A0A0" }}
                    />
                  </IconButton>
                  <IconButton onClick={() => setIsShowType1Grid(false)}>
                    <GridViewRoundedIcon
                      sx={{ color: !IsShowType1Grid ? "#8313B2" : "#A0A0A0" }}
                    />
                  </IconButton>
                </div>
              )}
            </div>
            {ShowFullMap ? (
              <FullMap />
            ) : (
              <>{IsShowType1Grid ? <ClosedMapType2 /> : <ClosedMapType1 />}</>
            )}
          </div>
          <div className="min-w-[200px] w-full">
            <div className="flex justify-end mb-4">
              {ShowFullMap ? (
                <span
                  className="cursor-pointer text-[#0A84FF] underline"
                  onClick={() => setShowFullMap(false)}
                >
                  Close Map
                </span>
              ) : (
                <span
                  className="cursor-pointer text-[#0A84FF] underline"
                  onClick={() => setShowFullMap(true)}
                >
                  View Map
                </span>
              )}
            </div>
            <MapContainer
              center={defaultPosition}
              zoom={10}
              style={{ width: "100%", height: "900px" }}
            >
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            </MapContainer>
          </div>
        </div>
      </div>
      <Footer />
      <Menu
        sx={{ mt: "45px" }}
        id="menu-appbar"
        anchorEl={anchorElSort}
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        keepMounted
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        open={Boolean(anchorElSort)}
        onClose={handleCloseSortMenu}
      >
        <MenuItem onClick={handleCloseSortMenu}>
          <Typography sx={{ textAlign: "center" }}>name</Typography>
        </MenuItem>
        <MenuItem onClick={handleCloseSortMenu}>
          <Typography sx={{ textAlign: "center" }}>price</Typography>
        </MenuItem>
        <MenuItem onClick={handleCloseSortMenu}>
          <Typography sx={{ textAlign: "center" }}>type</Typography>
        </MenuItem>
      </Menu>
    </>
  );
};

export default page;

const FullMap = () => {
  return (
    <div className="flex flex-col overflow-y-scroll gap-3 max-h-[900px] w-full">
      <CarCardType1 />
      <CarCardType1 />
      <CarCardType1 />
      <CarCardType1 />
      <CarCardType1 />
    </div>
  );
};

const ClosedMapType1 = () => {
  return (
    <div className="flex flex-col overflow-y-scroll gap-3 max-h-[900px] w-full">
      <Grid2 container spacing={2} gap={2}>
        <Grid2 size={6}>
          <CarCardType1 />
        </Grid2>
        <Grid2 size={6}>
          <CarCardType1 />
        </Grid2>
        <Grid2 size={6}>
          <CarCardType1 />
        </Grid2>
        <Grid2 size={6}>
          <CarCardType1 />
        </Grid2>
        <Grid2 size={6}>
          <CarCardType1 />
        </Grid2>
        <Grid2 size={6}>
          <CarCardType1 />
        </Grid2>
      </Grid2>
    </div>
  );
};

const ClosedMapType2 = () => {
  return (
    <div className="flex flex-col overflow-y-scroll gap-3 max-h-[900px] w-full">
      <CarCardType2 />
      <CarCardType2 />
      <CarCardType2 />
      <CarCardType2 />
      <CarCardType2 />
    </div>
  );
};

const CarCardType2 = () => {
  return (
    <a
      href="/cars/detail"
      className="flex flex-col items-center bg-white border border-gray-200 rounded-lg shadow-sm md:flex-row md:max-w-xl hover:bg-gray-100 min-w-[713px]"
    >
      <img
        className="object-cover w-full rounded-t-lg h-96 md:h-auto md:w-48 md:rounded-none md:rounded-s-lg"
        src="/Rectangle12882.jpg"
        alt="img"
      />
      <div className="flex flex-col justify-between p-4 leading-normal w-full">
        <div className="flex justify-between items-center">
          <div className="flex gap-2">
            <h5 className="mb-2  font-bold tracking-tight text-gray-900 text-[16px]">
              Rolls Royce Cullinan
            </h5>
            <h5 className="mb-2  font-bold tracking-tight text-gray-900 text-[16px]">
              2022
            </h5>
            <div className="flex gap-1 items-center">
              <svg
                className="w-4 h-4 text-[#b61919]"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  fillRule="evenodd"
                  d="M11.906 1.994a8.002 8.002 0 0 1 8.09 8.421 7.996 7.996 0 0 1-1.297 3.957.996.996 0 0 1-.133.204l-.108.129c-.178.243-.37.477-.573.699l-5.112 6.224a1 1 0 0 1-1.545 0L5.982 15.26l-.002-.002a18.146 18.146 0 0 1-.309-.38l-.133-.163a.999.999 0 0 1-.13-.202 7.995 7.995 0 0 1 6.498-12.518ZM15 9.997a3 3 0 1 1-5.999 0 3 3 0 0 1 5.999 0Z"
                  clipRule="evenodd"
                />
              </svg>

              <span className="text-[#928B83] text-[12px]">
                1 Street 8A, Za'abeel 2, Dubai, ARE
              </span>
            </div>
          </div>
        </div>
        <div className="flex">
          <img src="/Rectangle13190.png" alt="img" />
          <span>company name</span>
        </div>
        <div className="flex gap-14 mt-6">
          <ul className="space-y-3 ul-feat">
            <li>
              <img src="/svg/car(8).svg" alt="icon" />
              <span>SUV</span>
            </li>
            <li>
              <img src="/svg/car-seat1).svg" alt="icon" />
              <span>5 Seat</span>
            </li>
            <li>
              <img src="/svg/car-door(3).svg" alt="icon" />
              <span>4 Doors</span>
            </li>
            <li>
              <img src="/svg/gearbox)1.svg" alt="icon" />
              <span>Automatic</span>
            </li>
          </ul>
          <ul className="space-y-3 ul-feat">
            <li>
              <img src="/svg/speed-meter(1).svg" alt="icon" />
              <span>Mileage: 250 km</span>
            </li>
            <li>
              <img src="/svg/inspection1.svg" alt="icon" />
              <span>GCC Specs: Yes</span>
            </li>
            <li>
              <img src="/svg/insurance1.svg" alt="icon" />
              <span>insurance: Yes</span>
            </li>
            <li>
              <img src="/svg/luggage)1.svg" alt="icon" />
              <span>2 luggage bag</span>
            </li>
          </ul>
        </div>
        <div className="flex justify-between items-center">
          <span>Price: </span>
          <div className="flex gap-3">
            <span>AED</span>
            <span>33.000</span>
            <span className="text-[#928B83]">/mo</span>
            <span>AED</span>
            <span>1.500</span>
            <span className="text-[#928B83]">/wk</span>
          </div>
          <Button variant="contained" color="secondary">
            See Detail
          </Button>
        </div>
      </div>
    </a>
  );
};
