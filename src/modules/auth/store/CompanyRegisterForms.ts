import { create } from "zustand";

const useCompanyRegisterForms = create<any>((set) => ({
  step1Level: 0,
  step2Level: -1,
  formData: {
    firstName: "",
    lastName: "",
    companyName: "",
    tradeLicenseNumber: "",
    companyLicenseImage: "",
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
  nextStep: () => set((state: any) => ({ step: state.step + 1 })),
  backStep: () => set((state: any) => ({ step: state.step - 1 })),
  setFormData: (data: any) =>
    set((state: any) => ({
      formData: {
        ...state.formData,
        ...data,
      },
    })),
}));

export default useCompanyRegisterForms;
