import Header from "@/modules/landing/layouts/Header";
import { Container, Box, Typography, Grid } from "@mui/material";

const CompanyPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Container maxWidth="lg" className="py-8">
        <Box className="space-y-8">
          {/* Hero Section */}
          <section className="text-center">
            <Typography variant="h3" className="mb-4 font-bold">
              Company Name
            </Typography>
            <Typography variant="subtitle1" className="text-gray-600">
              Your company tagline or brief description
            </Typography>
          </section>

          {/* Main Content Grid */}
          <Grid container spacing={4}>
            {/* Left Column */}
            <Grid item xs={12} md={8}>
              <Box className="bg-white rounded-lg shadow-md p-6">
                <Typography variant="h5" className="mb-4">
                  About Us
                </Typography>
                <Typography variant="body1" className="text-gray-700">
                  Company description and details go here...
                </Typography>
              </Box>
            </Grid>

            {/* Right Column */}
            <Grid item xs={12} md={4}>
              <Box className="bg-white rounded-lg shadow-md p-6">
                <Typography variant="h6" className="mb-4">
                  Contact Information
                </Typography>
                <Box className="space-y-2">
                  <Typography variant="body2">
                    Email: info@company.com
                  </Typography>
                  <Typography variant="body2">Phone: (123) 456-7890</Typography>
                  <Typography variant="body2">
                    Address: Your Company Address
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </div>
  );
};

export default CompanyPage;
