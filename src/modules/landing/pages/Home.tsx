"use client";
import { Button, Container, Divider, Grid2, Typography } from "@mui/material";

const Home = () => {
  return (
    <>
      <div className="top-img flex items-end justify-start">
        <div>
          <div className="w-full border-[#A0A0A0] border-[2px] rounded flex gap-4 justify-center items-center pr-5">
            <div className="flex p-4 gap-4">
              <img src="/svg/carIcon.svg" alt="car" />
              <span className="text-[#A0A0A0]">pick up date</span>
              <Divider orientation="vertical" variant="fullWidth" flexItem />
              <img src="/svg/time.svg" alt="time" />
              <span className="text-[#A0A0A0]">Time</span>
            </div>
            <Divider orientation="vertical" variant="fullWidth" flexItem />
            <div className="flex p-4 gap-4">
              <img src="/svg/backCar.svg" alt="car" />
              <span className="text-[#A0A0A0]">Drop off date</span>
              <Divider orientation="vertical" variant="fullWidth" flexItem />
              <img src="/svg/time.svg" alt="time" />
              <span className="text-[#A0A0A0]">Time</span>
            </div>
            <Button variant="contained" color="secondary">
              Search
            </Button>
          </div>
        </div>
      </div>
      <Container className="mt-24">
        <div>
          <div className="flex justify-between items-center">
            <h1 className="text-[36px]">Suvs for Rent in Emirate</h1>
            <a href="#" className="text-[#0A84FF] underline">
              View All
            </a>
          </div>
          <Grid2
            container
            rowSpacing={3}
            columnSpacing={{ xs: 2, sm: 3, md: 8 }}
          >
            <Grid2 size={4}>
              <CarCardType1 />
            </Grid2>
            <Grid2 size={4}>
              <CarCardType1 />
            </Grid2>
            <Grid2 size={4}>
              <CarCardType1 />
            </Grid2>
          </Grid2>
        </div>
      </Container>

      <div className="bg-[#ECF2F3] w-full py-10 px-5 flex justify-center items-center gap-24 my-24">
        <img src="/car/logo/lambo.png" alt="logo" />
        <img src="/car/logo/3.png" alt="logo" />
        <img src="/car/logo/4.png" alt="logo" />
        <img src="/car/logo/5.png" alt="logo" />
        <img src="/car/logo/6.png" alt="logo" />
        <img src="/car/logo/7.png" alt="logo" />
      </div>
      <Container className="my-24">
        <div>
          <div className="flex justify-between items-center">
            <h1 className="text-[36px]">Luxuty Cars</h1>
            <a href="#" className="text-[#0A84FF] underline">
              View All
            </a>
          </div>
          <Grid2
            container
            rowSpacing={3}
            columnSpacing={{ xs: 2, sm: 3, md: 8 }}
          >
            <Grid2 size={4}>
              <CarCardType1 />
            </Grid2>
            <Grid2 size={4}>
              <CarCardType1 />
            </Grid2>
            <Grid2 size={4}>
              <CarCardType1 />
            </Grid2>
          </Grid2>
        </div>
      </Container>
    </>
  );
};

export default Home;

export const CarCardType1 = () => {
  return (
    <>
      <div className="bg-[#ECF2F3] border border-[#A0A0A0] rounded-xl cursor-pointer">
        <img src="/car/test32.jpg" alt="car img" />
        <div className="py-4 px-5">
          <span>Mercedes-Benz G63 AMG </span>
          <span>2022</span>
          <Typography variant="caption" component="h6" mb={2} color="gray">
            1 Street 8A, Za'abeel 2, Dubai, ARE
          </Typography>
          <Divider />
          <div className="flex gap-1 items-center py-3">
            <Typography variant="subtitle1">Price: </Typography>
            <Typography variant="subtitle2">AED</Typography>
            <Typography variant="subtitle2">36.000</Typography>
            <Typography variant="caption" color="gray">
              /mo
            </Typography>
            <Typography variant="subtitle2">AED</Typography>
            <Typography variant="subtitle2">10.800</Typography>
            <Typography variant="caption" color="gray">
              /wk
            </Typography>
          </div>
        </div>
      </div>
    </>
  );
};
