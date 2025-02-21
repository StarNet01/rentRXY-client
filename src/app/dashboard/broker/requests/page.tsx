import DashboardLayout from "@/modules/dashboard/layouts/DashboardLayout";
import {
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
} from "@mui/material";

const page = () => {
  return (
    <DashboardLayout panelType="broker">
      <div className="flex justify-between">
        <h1 className="font-bold text-2xl">Reserve listing</h1>
        <div className="">
          <FormControl>
            <RadioGroup
              row
              aria-labelledby="demo-row-radio-buttons-group-label"
              name="row-radio-buttons-group"
            >
              <FormControlLabel
                value="All"
                control={<Radio />}
                label="All"
                defaultChecked
              />
              <FormControlLabel
                value="Accepted"
                sx={{
                  color: "#79F6A7",
                  "&.Mui-checked": {
                    color: "#79F6A7",
                  },
                }}
                control={<Radio />}
                label="Accepted"
              />
              <FormControlLabel
                value="Rejected"
                control={<Radio />}
                label="Rejected"
                sx={{
                  color: "#EB5858",
                  "&.Mui-checked": {
                    color: "#EB5858",
                  },
                }}
              />
              <FormControlLabel
                value="Waiting"
                control={<Radio />}
                label="Waiting"
              />
            </RadioGroup>
          </FormControl>
        </div>
      </div>

      <div className="relative overflow-x-auto mt-5">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 ">
          <thead className="text-xs text-[#A0A0A0] uppercase bg-gray-50 ">
            <tr className="bg-white border-b  border-[#A0A0A0]">
              <th scope="col" className="px-6 py-3">
                Request Date
              </th>
              <th scope="col" className="px-6 py-3">
                Company
              </th>
              <th scope="col" className="px-6 py-3">
                Car model
              </th>
              <th scope="col" className="px-6 py-3">
                Car type
              </th>
              <th scope="col" className="px-6 py-3">
                Pickup date
              </th>
              <th scope="col" className="px-6 py-3">
                Drop off date
              </th>
              <th scope="col" className="px-6 py-3">
                Total Days
              </th>
              <th scope="col" className="px-6 py-3">
                Total Price
              </th>
            </tr>
          </thead>
          <tbody>
            <RowItem />
            <RowItem />
            <RowItem />
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};

export default page;

const RowItem = () => {
  return (
    <>
      <tr className="bg-[#79F6A7] border-b-2  border-[#A0A0A0]">
        <td className="px-6 py-4">02/12/2025</td>
        <td className="px-6 py-4">Dave watson</td>
        <td className="px-6 py-4">Mersedes Gclass</td>
        <td className="px-6 py-4">Supercar</td>
        <td className="px-6 py-4">01, feb, 2025</td>
        <td className="px-6 py-4">21,mar, 2025</td>
        <td className="px-6 py-4">63 Days</td>
        <td className="px-6 py-4">
          2.250 <span className="text-[#A0A0A0]">AED</span>
        </td>
      </tr>
    </>
  );
};
