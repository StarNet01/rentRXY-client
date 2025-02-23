import { create } from "zustand";

const useCompanyRegisterForms = create<any>((set) => ({
  step1Level: 2,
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
    WorkingHour: [],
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
