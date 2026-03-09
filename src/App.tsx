import { CssBaseline, Box } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import theme from "./theme/theme";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./sections/Hero/Hero";
import About from "./sections/About/About";
import Menu from "./sections/Menu/Menu";
import CtaBanner from "./sections/CtaBanner/CtaBanner";
import Gallery from "./sections/Gallery/Gallery";
import Testimonials from "./sections/Testimonials/Testimonials";
import HoursLocation from "./sections/HoursLocation/HoursLocation";
import Contact from "./sections/Contact/Contact";
import Footer from "./components/Footer/Footer";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";

const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ overflowX: "hidden" }}>
        <Navbar />
        <Hero />
        <About />
        <Menu />
        <CtaBanner />
        <Gallery />
        <Testimonials />
        <HoursLocation />
        <Contact />
        <Footer />
        <ScrollToTop />
      </Box>
    </ThemeProvider>
  );
};

export default App;
