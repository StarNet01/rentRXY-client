import { create } from "zustand";
import {
  IBrokerRegisterForm,
} from "../interfaces/IBrokerRegisterForm";

export interface IBrokerRegisterStore {
  step1Level: number;
  step2Level: number;
  formData: IBrokerRegisterForm;
  nextStep: () => void;
  backStep: () => void;
  setFormData: (data: IBrokerRegisterForm) => void;
}

const useBrokerRegisterFormStore = create<IBrokerRegisterStore>((set) => ({
  step1Level: 2,
  step2Level: 2,
  formData: {
    firstName: "",
    lastName: "",
    companyName: "",
    officialID: "",
    officialImage: "",
    emiratesID: "",
    email: "",
    phoneNumber: "",
    sociaNetworks: [],
    logo: "",
    refrenceCompany: [],
  },
  nextStep: () =>
    set((state: IBrokerRegisterStore) => ({
      step1Level: state.step1Level + 1,
    })),
  backStep: () =>
    set((state: IBrokerRegisterStore) => ({
      step1Level: state.step1Level - 1,
    })),
  setFormData: (data: IBrokerRegisterForm) =>
    set((state: IBrokerRegisterStore) => ({
      formData: {
        ...state.formData,
        ...data,
      },
    })),
}));

export default useBrokerRegisterFormStore;
