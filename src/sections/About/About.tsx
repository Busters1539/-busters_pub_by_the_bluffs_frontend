import { Box, Container, Typography, Grid } from "@mui/material";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GiKnifeFork, GiBeerStein, GiPartyPopper } from "react-icons/gi";
import { RESTAURANT_DESCRIPTION } from "../../constants";

const features = [
  {
    icon: <GiKnifeFork size={32} />,
    title: "Great Food",
    description:
      "From pub classics to chef specials, every dish is made fresh with quality ingredients.",
  },
  {
    icon: <GiBeerStein size={32} />,
    title: "Cold Drinks",
    description:
      "An extensive selection of craft beers on tap, signature cocktails, and curated wines.",
  },
  {
    icon: <GiPartyPopper size={32} />,
    title: "Warm Hospitality",
    description:
      "A welcoming atmosphere where everyone's treated like a regular — because you are.",
  },
];

const SectionDivider = () => (
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 2,
      mb: 4,
    }}
  >
    <Box
      sx={{
        width: 50,
        height: "1px",
        background: "linear-gradient(to right, transparent, #B8860B)",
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
);

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <Box
      id="about"
      ref={ref}
      sx={{
        py: { xs: 10, md: 14 },
        backgroundColor: "background.default",
        position: "relative",
      }}
    >
      {/* Subtle background pattern */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.03,
          backgroundImage: `radial-gradient(circle at 1px 1px, #B8860B 1px, transparent 0)`,
          backgroundSize: "40px 40px",
          pointerEvents: "none",
        }}
      />

      <Container maxWidth="lg" sx={{ position: "relative" }}>
        {/* Two-column layout: Image + Text */}
        <Grid container spacing={{ xs: 5, md: 8 }} alignItems="center" sx={{ mb: { xs: 8, md: 12 } }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <Box
                sx={{
                  position: "relative",
                  borderRadius: 2,
                  overflow: "hidden",
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    top: -12,
                    left: -12,
                    right: 12,
                    bottom: 12,
                    border: "2px solid rgba(184,134,11,0.2)",
                    borderRadius: 2,
                    zIndex: 0,
                    display: { xs: "none", md: "block" },
                  },
                }}
              >
                <Box
                  component="img"
                  src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=700&q=80"
                  alt="Inside Busters by the Bluffs"
                  sx={{
                    width: "100%",
                    height: { xs: 280, sm: 350, md: 420 },
                    objectFit: "cover",
                    borderRadius: 2,
                    display: "block",
                    position: "relative",
                    zIndex: 1,
                    boxShadow: "0 20px 60px rgba(0,0,0,0.1)",
                  }}
                />
              </Box>
            </motion.div>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <Typography
                variant="subtitle1"
                sx={{
                  color: "primary.main",
                  fontSize: "0.82rem",
                  mb: 1.5,
                  letterSpacing: "0.15em",
                }}
              >
                Our Story
              </Typography>
              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: "2rem", sm: "2.4rem", md: "2.8rem" },
                  color: "text.primary",
                  mb: 3,
                  lineHeight: 1.15,
                }}
              >
                Welcome to Busters
              </Typography>

              <SectionDivider />

              <Typography
                variant="body1"
                sx={{
                  color: "text.secondary",
                  fontSize: { xs: "0.95rem", md: "1.05rem" },
                  lineHeight: 1.85,
                  mb: 3,
                }}
              >
                {RESTAURANT_DESCRIPTION}
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 3,
                  pt: 2,
                  borderTop: "1px solid rgba(0,0,0,0.06)",
                }}
              >
                <Box sx={{ textAlign: "center" }}>
                  <Typography
                    variant="h3"
                    sx={{
                      color: "primary.main",
                      fontSize: "2.2rem",
                      fontWeight: 700,
                    }}
                  >
                    40+
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "0.78rem",
                      color: "text.secondary",
                      letterSpacing: "0.05em",
                      textTransform: "uppercase",
                      fontWeight: 500,
                    }}
                  >
                    Years
                  </Typography>
                </Box>
                <Box
                  sx={{
                    width: "1px",
                    height: 40,
                    backgroundColor: "rgba(0,0,0,0.08)",
                  }}
                />
                <Box sx={{ textAlign: "center" }}>
                  <Typography
                    variant="h3"
                    sx={{
                      color: "primary.main",
                      fontSize: "2.2rem",
                      fontWeight: 700,
                    }}
                  >
                    50+
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "0.78rem",
                      color: "text.secondary",
                      letterSpacing: "0.05em",
                      textTransform: "uppercase",
                      fontWeight: 500,
                    }}
                  >
                    Menu Items
                  </Typography>
                </Box>
                <Box
                  sx={{
                    width: "1px",
                    height: 40,
                    backgroundColor: "rgba(0,0,0,0.08)",
                  }}
                />
                <Box sx={{ textAlign: "center" }}>
                  <Typography
                    variant="h3"
                    sx={{
                      color: "primary.main",
                      fontSize: "2.2rem",
                      fontWeight: 700,
                    }}
                  >
                    4.8
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "0.78rem",
                      color: "text.secondary",
                      letterSpacing: "0.05em",
                      textTransform: "uppercase",
                      fontWeight: 500,
                    }}
                  >
                    Rating
                  </Typography>
                </Box>
              </Box>
            </motion.div>
          </Grid>
        </Grid>

        {/* Feature Cards */}
        <Grid container spacing={{ xs: 2.5, md: 4 }}>
          {features.map((feature, index) => (
            <Grid size={{ xs: 12, sm: 4 }} key={feature.title}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: 0.3 + index * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <Box
                  sx={{
                    textAlign: "center",
                    p: { xs: 3, md: 4 },
                    borderRadius: 2,
                    backgroundColor: "background.paper",
                    border: "1px solid rgba(0,0,0,0.05)",
                    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                    cursor: "default",
                    "&:hover": {
                      transform: "translateY(-6px)",
                      boxShadow: "0 16px 48px rgba(184,134,11,0.1)",
                      borderColor: "rgba(184,134,11,0.2)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 64,
                      height: 64,
                      borderRadius: "50%",
                      backgroundColor: "rgba(184,134,11,0.08)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mx: "auto",
                      mb: 2.5,
                      color: "primary.main",
                      transition: "all 0.3s ease",
                    }}
                  >
                    {feature.icon}
                  </Box>
                  <Typography
                    variant="h5"
                    sx={{
                      mb: 1.5,
                      fontSize: { xs: "1.1rem", md: "1.2rem" },
                      color: "text.primary",
                    }}
                  >
                    {feature.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: "text.secondary", lineHeight: 1.7 }}
                  >
                    {feature.description}
                  </Typography>
                </Box>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default About;
