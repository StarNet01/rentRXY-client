import * as Yup from "yup";

export const form1Schema = Yup.object().shape({
  firstName: Yup.string()
    .required("first name is required")
    .min(3, "Name must be at least 3 characters"),
  lastName: Yup.string()
    .required("Last name is required")
    .min(3, "Last name must be at least 3 characters"),
  companyName: Yup.string(),
  officialID: Yup.number()
    .required("officialID is required")
    .integer("officialID must be an integer"),
  emiratesID: Yup.number()
    .required("emiratesID is required")
    .integer("emiratesID must be an integer"),
  officialImage: Yup.string().required("emiratesImage is required"),
  officialImageID: Yup.string().required("emiratesImage is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phoneNumber: Yup.string()
    .required("Phone number is required")
    .matches(
      /^[0-9]{9}$/,
      "Phone number must be exactly 9 digits (without country code)"
    ),
});

export const form2Schema = Yup.object().shape({
  logo: Yup.string().required("Logo is required"),
  references: Yup.string(),
});

export const form3Schema = Yup.object().shape({
  firstName: Yup.string()
    .required("first name is required")
    .min(3, "Name must be at least 3 characters"),
  lastName: Yup.string()
    .required("Last name is required")
    .min(3, "Last name must be at least 3 characters"),
  companyName: Yup.string().min(
    3,
    "company name must be at least 3 characters"
  ),
  officialID: Yup.number()
    .required("officialID is required")
    .integer("officialID must be an integer"),
  emiratesID: Yup.number()
    .required("emiratesID is required")
    .integer("emiratesID must be an integer"),
  officialImage: Yup.string().required("emiratesImage is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phoneNumber: Yup.string()
    .required("Phone number is required")
    .matches(
      /^[0-9]{9}$/,
      "Phone number must be exactly 9 digits (without country code)"
    ),
  logo: Yup.string().required("Logo is required"),
  references: Yup.string(),
});

export const form4Schema = Yup.object().shape({
  firstName: Yup.string()
    .required("first name is required")
    .min(3, "Name must be at least 3 characters"),
  lastName: Yup.string()
    .required("Last name is required")
    .min(3, "Last name must be at least 3 characters"),
  companyName: Yup.string().min(
    3,
    "company name must be at least 3 characters"
  ),
  officialID: Yup.number()
    .required("officialID is required")
    .integer("officialID must be an integer"),
  emiratesID: Yup.number()
    .required("emiratesID is required")
    .integer("emiratesID must be an integer"),
  officialImage: Yup.string().required("emiratesImage is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phoneNumber: Yup.string()
    .required("Phone number is required")
    .matches(
      /^[0-9]{9}$/,
      "Phone number must be exactly 9 digits (without country code)"
    ),
  logo: Yup.string().required("Logo is required"),
  references: Yup.string(),
});
