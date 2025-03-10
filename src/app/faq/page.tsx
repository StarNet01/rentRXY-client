import Footer from "@/modules/landing/layouts/Footer";
import Header from "@/modules/landing/layouts/Header";
import { FAQItem } from "@/modules/landing/pages/Main";
import {
  Container,
  Divider,
  IconButton,
  InputAdornment,
  TextField,
} from "@mui/material";
import React from "react";
import SendIcon from "@mui/icons-material/Send";

const page = () => {
  return (
    <div>
      <Header />
      <Container>
        <div className="flex flex-col justify-center mt-10">
          <div className="text-center mb-5">
            <h1 className="text-[36px]">frequently asked question</h1>
            <p className="text-[16px]">
              Find answers to the most commonly asked question below.
            </p>
          </div>
          <ul className="space-y-5">
            <li>
              <FAQItem />
            </li>
            <li>
              <FAQItem />
            </li>
            <li>
              <FAQItem />
            </li>
            <li>
              <FAQItem />
            </li>
            <li>
              <FAQItem />
            </li>
            <li>
              <FAQItem />
            </li>
            <li>
              <FAQItem />
            </li>
            <li>
              <FAQItem />
            </li>
          </ul>
          <Divider sx={{ my: 5 }} />
          <div className="h-full mb-10">
            <h2 className="text-[32px]">Have a question? Ask us</h2>
            <p className="text-[#A0A0A0] mb-3">
              Can’t find what you’re looking for? Let us know your question, and
              we’ll assist you
            </p>
            <div>
              <TextField
                sx={{
                  "& .MuiInputBase-root": {
                    height: "100%",
                    backgroundColor: "#F0F2F6",
                    borderRadius: "20px",
                    border: "1px solid #A0A0A0",
                  },
                }}
                fullWidth
                placeholder="Write your question"
                multiline
                rows={8}
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          color="primary"
                          sx={{
                            backgroundColor: "#97AFDE",
                            ":hover": { backgroundColor: "#97AFfE" },
                          }}
                        >
                          <SendIcon sx={{ color: "#fff" }} />
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
              />
            </div>
          </div>
        </div>
      </Container>
      <Footer />
    </div>
  );
};

export default page;
