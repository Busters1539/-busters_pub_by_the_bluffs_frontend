import { useRef } from "react";
import { Box, Container, Typography, Grid } from "@mui/material";
import { motion, useInView } from "framer-motion";
import { FiClock, FiMapPin, FiPhone } from "react-icons/fi";
import { OPERATING_HOURS, ADDRESS, PHONE, PHONE_HREF } from "../../constants";

const HoursLocation = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const infoCards = [
    {
      icon: <FiClock size={28} />,
      title: "Operating Hours",
      content: (
        <>
          {OPERATING_HOURS.map((schedule) => (
            <Box key={schedule.days} sx={{ mb: 1.5 }}>
              <Typography
                sx={{
                  color: "primary.main",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  mb: 0.3,
                }}
              >
                {schedule.days}
              </Typography>
              <Typography
                sx={{
                  color: "text.primary",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.95rem",
                  fontWeight: 500,
                }}
              >
                {schedule.hours}
              </Typography>
            </Box>
          ))}
        </>
      ),
    },
    {
      icon: <FiMapPin size={28} />,
      title: "Find Us",
      content: (
        <>
          <Typography
            sx={{
              color: "text.secondary",
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.95rem",
              lineHeight: 1.7,
              mb: 2,
            }}
          >
            {ADDRESS}
          </Typography>
          <Typography
            component="a"
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`}
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              color: "primary.main",
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.85rem",
              fontWeight: 600,
              textDecoration: "none",
              letterSpacing: "0.03em",
              display: "inline-flex",
              alignItems: "center",
              gap: 0.5,
              transition: "all 0.2s ease",
              "&:hover": {
                color: "primary.dark",
                gap: 1,
              },
            }}
          >
            Get Directions
            <span style={{ fontSize: "1.1em" }}>&rarr;</span>
          </Typography>
        </>
      ),
    },
    {
      icon: <FiPhone size={28} />,
      title: "Call Us",
      content: (
        <>
          <Typography
            component="a"
            href={PHONE_HREF}
            sx={{
              color: "text.primary",
              fontFamily: "'Inter', sans-serif",
              fontSize: "1.3rem",
              fontWeight: 700,
              textDecoration: "none",
              transition: "color 0.3s ease",
              "&:hover": { color: "primary.main" },
            }}
          >
            {PHONE}
          </Typography>
          <Typography
            sx={{
              color: "text.secondary",
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.85rem",
              mt: 1,
            }}
          >
            Reservations & Takeout
          </Typography>
        </>
      ),
    },
  ];

  return (
    <Box
      id="hours"
      ref={ref}
      sx={{
        py: { xs: 10, md: 14 },
        backgroundColor: "#F8F5F0",
        position: "relative",
      }}
    >
      {/* Decorative top border */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "80%",
          maxWidth: 600,
          height: "1px",
          background:
            "linear-gradient(to right, transparent, rgba(184,134,11,0.3), transparent)",
        }}
      />

      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <Box sx={{ textAlign: "center", mb: { xs: 6, md: 8 } }}>
            <Typography
              variant="subtitle1"
              sx={{
                color: "primary.main",
                fontSize: "0.82rem",
                mb: 1.5,
                letterSpacing: "0.15em",
              }}
            >
              Plan Your Visit
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: "2rem", sm: "2.4rem", md: "2.8rem" },
                color: "text.primary",
                mb: 3,
              }}
            >
              Hours & Location
            </Typography>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 2,
              }}
            >
              <Box
                sx={{
                  width: 50,
                  height: "1px",
                  background:
                    "linear-gradient(to right, transparent, #B8860B)",
                }}
              />
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  border: "1.5px solid #B8860B",
                }}
              />
              <Box
                sx={{
                  width: 50,
                  height: "1px",
                  background: "linear-gradient(to left, transparent, #B8860B)",
                }}
              />
            </Box>
          </Box>
        </motion.div>

        <Grid container spacing={{ xs: 2.5, md: 4 }}>
          {infoCards.map((card, index) => (
            <Grid size={{ xs: 12, md: 4 }} key={card.title}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: 0.2 + index * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <Box
                  sx={{
                    p: { xs: 3, md: 4 },
                    height: "100%",
                    backgroundColor: "background.paper",
                    border: "1px solid rgba(0,0,0,0.05)",
                    borderRadius: 2,
                    textAlign: "center",
                    transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow: "0 16px 48px rgba(184,134,11,0.08)",
                      borderColor: "rgba(184,134,11,0.15)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 60,
                      height: 60,
                      borderRadius: "50%",
                      backgroundColor: "rgba(184,134,11,0.08)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mx: "auto",
                      mb: 2.5,
                      color: "primary.main",
                    }}
                  >
                    {card.icon}
                  </Box>
                  <Typography
                    variant="h5"
                    sx={{
                      color: "text.primary",
                      fontSize: { xs: "1.1rem", md: "1.2rem" },
                      mb: 2.5,
                    }}
                  >
                    {card.title}
                  </Typography>
                  {card.content}
                </Box>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* Google Map Embed */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <Box
            sx={{
              mt: { xs: 5, md: 7 },
              borderRadius: 2,
              overflow: "hidden",
              border: "1px solid rgba(0,0,0,0.06)",
              boxShadow: "0 8px 30px rgba(0,0,0,0.04)",
            }}
          >
            <iframe
              title="Busters by the Bluffs location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2884.8!2d-79.2488!3d43.6915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s1539+Kingston+Road%2C+Scarborough%2C+ON!5e0!3m2!1sen!2sca!4v1"
              width="100%"
              height="350"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default HoursLocation;
