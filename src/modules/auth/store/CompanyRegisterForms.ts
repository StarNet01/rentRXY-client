import { create } from "zustand";

const defaultWorkingHours = {
  Monday: { enabled: false, start: "", end: "" },
  Tuesday: { enabled: false, start: "", end: "" },
  Wednesday: { enabled: false, start: "", end: "" },
  Thursday: { enabled: false, start: "", end: "" },
  Friday: { enabled: false, start: "", end: "" },
  Saturday: { enabled: false, start: "", end: "" },
  Sunday: { enabled: false, start: "", end: "" },
};

const useCompanyRegisterForms = create<any>((set) => ({
  step1Level: 0,
  step2Level: -1,
  formData: {
    firstName: "",
    lastName: "",
    companyName: "",
    tradeLicenseNumber: "",
    companyLicenseImageID: "",
    companyAddress: "",
    companyCity: "",
    companyPostalCode: "",
    email: "",
    phoneNumber: "",
    sociaNetworks: [],
    numberOfVehicles: 0,
    vehiclesCategoresID: [],
    VATNumber: "",
    logo: "",
    workingHours: defaultWorkingHours,
    geographicalCoverage: [],
  },
  nextStep: () => set((state: any) => ({ step1Level: state.step1Level + 1 })),
  backStep: () => set((state: any) => ({ step1Level: state.step1Level - 1 })),
  setFormData: (data: any) =>
    set((state: any) => ({
      formData: {
        ...state.formData,
        ...data,
      },
    })),
}));

export default useCompanyRegisterForms;
