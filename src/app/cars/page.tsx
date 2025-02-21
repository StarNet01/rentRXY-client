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
} from "@mui/material";
import React from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { CarCardType1 } from "@/modules/landing/pages/Home";
import dynamic from "next/dynamic";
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
  const [value1, setValue1] = React.useState<number[]>([25, 500]);
  const defaultPosition: LatLngTuple = [23.4241, 53.8478];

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
          <div className="flex flex-col overflow-y-scroll gap-3 max-h-[900px]">
            <CarCardType1 />
            <CarCardType1 />
            <CarCardType1 />
            <CarCardType1 />
            <CarCardType1 />
          </div>
          <div className="w-full">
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
    </>
  );
};

export default page;
