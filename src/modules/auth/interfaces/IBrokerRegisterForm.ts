export interface IBrokerRegisterForm {
  firstName: string;
  lastName: string;
  companyName: string;
  officialID: string;
  officialImage: string;
  emiratesID: string;
  email: string;
  phoneNumber: string;
  socialNetworks: ISocialNetwork[];
  logo: string;
  refrenceCompany: IReferenceCompany[];
}

interface ISocialNetwork {
  platform: string;
  url: string;
}

interface IReferenceCompany {
  name: string;
  contact: string;
}
