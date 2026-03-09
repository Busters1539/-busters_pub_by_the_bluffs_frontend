import { Box, Container, Typography, Button } from "@mui/material";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { PHONE_HREF } from "../../constants";

const CtaBanner = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <Box
      ref={ref}
      sx={{
        position: "relative",
        py: { xs: 10, md: 12 },
        overflow: "hidden",
      }}
    >
      {/* Background image with warm overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: { md: "fixed" },
          "&::after": {
            content: '""',
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(135deg, rgba(44,62,80,0.85) 0%, rgba(44,62,80,0.75) 100%)",
          },
        }}
      />

      <Container
        maxWidth="md"
        sx={{ position: "relative", zIndex: 1, textAlign: "center" }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <Typography
            variant="subtitle1"
            sx={{
              color: "rgba(184,134,11,0.9)",
              fontSize: "0.82rem",
              letterSpacing: "0.2em",
              mb: 2,
            }}
          >
            Reserve Your Table
          </Typography>
          <Typography
            variant="h2"
            sx={{
              color: "#fff",
              fontSize: { xs: "1.8rem", sm: "2.2rem", md: "2.6rem" },
              mb: 2,
              lineHeight: 1.2,
            }}
          >
            Join Us for an Unforgettable
            <br />
            <Box
              component="span"
              sx={{
                fontStyle: "italic",
                color: "rgba(184,134,11,0.9)",
              }}
            >
              Dining Experience
            </Box>
          </Typography>
          <Typography
            sx={{
              color: "rgba(255,255,255,0.7)",
              fontSize: { xs: "0.95rem", md: "1.05rem" },
              fontFamily: "'Inter', sans-serif",
              maxWidth: 480,
              mx: "auto",
              lineHeight: 1.7,
              mb: 4,
            }}
          >
            Whether it's a casual weeknight dinner or a special celebration,
            we're here to make it memorable.
          </Typography>

          <Box
            sx={{
              display: "flex",
              gap: 2,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Button
              variant="contained"
              color="primary"
              size="large"
              href={PHONE_HREF}
              sx={{
                px: { xs: 4, sm: 5 },
                py: 1.5,
                borderRadius: 2,
                fontSize: "0.85rem",
                boxShadow: "0 4px 20px rgba(184,134,11,0.35)",
              }}
            >
              Make a Reservation
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => {
                const el = document.querySelector("#menu");
                if (el) {
                  const top =
                    el.getBoundingClientRect().top + window.scrollY - 80;
                  window.scrollTo({ top, behavior: "smooth" });
                }
              }}
              sx={{
                px: { xs: 4, sm: 5 },
                py: 1.5,
                borderRadius: 2,
                fontSize: "0.85rem",
                color: "#fff",
                borderColor: "rgba(255,255,255,0.3)",
                "&:hover": {
                  borderColor: "rgba(255,255,255,0.6)",
                  backgroundColor: "rgba(255,255,255,0.08)",
                },
              }}
            >
              View Menu
            </Button>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default CtaBanner;
