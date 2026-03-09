import { Box, Typography, Button, Container } from "@mui/material";
import { motion } from "framer-motion";
import {
  RESTAURANT_NAME,
  RESTAURANT_TAGLINE,
  PHONE_HREF,
} from "../../constants";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <Box
      id="home"
      sx={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Background Image */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "url(https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=1920&q=85)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          "&::after": {
            content: '""',
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(30,42,56,0.7) 0%, rgba(30,42,56,0.5) 50%, rgba(30,42,56,0.75) 100%)",
          },
        }}
      />

      {/* Content */}
      <Container
        maxWidth="md"
        sx={{ position: "relative", zIndex: 2, textAlign: "center" }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <Box
            component="img"
            src="/busters-logo.png"
            alt="Busters by the Bluffs mascot"
            sx={{
              width: { xs: 90, sm: 110, md: 130 },
              height: "auto",
              mb: 3,
              filter: "drop-shadow(0 8px 32px rgba(0,0,0,0.3))",
            }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <Typography
            variant="subtitle1"
            sx={{
              color: "#D4A745",
              fontSize: { xs: "0.8rem", md: "0.9rem" },
              mb: 2,
              letterSpacing: "0.25em",
              fontWeight: 500,
            }}
          >
            {RESTAURANT_TAGLINE}
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <Typography
            variant="h1"
            sx={{
              color: "#fff",
              fontSize: { xs: "2.6rem", sm: "3.5rem", md: "4.5rem" },
              lineHeight: 1.08,
              mb: 3,
              textShadow: "0 2px 20px rgba(0,0,0,0.15)",
            }}
          >
            {RESTAURANT_NAME}
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: "easeOut" }}
        >
          {/* Ornamental divider */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 2,
              my: 3,
            }}
          >
            <Box
              sx={{
                width: 60,
                height: "1px",
                background: "linear-gradient(to right, transparent, rgba(212,167,69,0.6))",
              }}
            />
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                border: "1.5px solid rgba(212,167,69,0.6)",
              }}
            />
            <Box
              sx={{
                width: 60,
                height: "1px",
                background: "linear-gradient(to left, transparent, rgba(212,167,69,0.6))",
              }}
            />
          </Box>

          <Typography
            sx={{
              color: "rgba(255,255,255,0.78)",
              fontSize: { xs: "0.95rem", sm: "1.05rem", md: "1.15rem" },
              fontFamily: "'Inter', sans-serif",
              fontWeight: 300,
              maxWidth: 500,
              mx: "auto",
              mb: 5,
              lineHeight: 1.7,
            }}
          >
            Your neighbourhood pub in Scarborough Bluffs — great food, cold
            drinks, and warm hospitality since 1982.
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6, ease: "easeOut" }}
        >
          <Box
            sx={{
              display: "flex",
              gap: { xs: 1.5, sm: 2 },
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Button
              variant="contained"
              color="primary"
              size="large"
              onClick={() => scrollToSection("#menu")}
              sx={{
                px: { xs: 3.5, sm: 4.5 },
                py: 1.5,
                fontSize: { xs: "0.8rem", sm: "0.85rem" },
              }}
            >
              View Our Menu
            </Button>
            <Button
              variant="outlined"
              size="large"
              href={PHONE_HREF}
              sx={{
                px: { xs: 3.5, sm: 4.5 },
                py: 1.5,
                fontSize: { xs: "0.8rem", sm: "0.85rem" },
                color: "#fff",
                borderColor: "rgba(255,255,255,0.35)",
                "&:hover": {
                  borderColor: "rgba(255,255,255,0.6)",
                  backgroundColor: "rgba(255,255,255,0.08)",
                },
              }}
            >
              Call Us
            </Button>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Hero;
