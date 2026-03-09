import { useRef } from "react";
import { Box, Container, Typography, Grid } from "@mui/material";
import { motion, useInView } from "framer-motion";
import { FiStar } from "react-icons/fi";
import { TESTIMONIALS } from "../../constants";

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <Box
      ref={ref}
      sx={{
        py: { xs: 10, md: 14 },
        backgroundColor: "background.default",
        position: "relative",
      }}
    >
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <Box sx={{ textAlign: "center", mb: { xs: 5, md: 7 } }}>
            <Typography
              variant="subtitle1"
              sx={{
                color: "primary.main",
                fontSize: "0.82rem",
                mb: 1.5,
                letterSpacing: "0.15em",
              }}
            >
              What People Say
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: "2rem", sm: "2.4rem", md: "2.8rem" },
                color: "text.primary",
                mb: 3,
              }}
            >
              Guest Reviews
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
          {TESTIMONIALS.map((testimonial, index) => (
            <Grid size={{ xs: 12, md: 4 }} key={testimonial.name}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: 0.15 + index * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <Box
                  sx={{
                    p: { xs: 3, md: 4 },
                    height: "100%",
                    backgroundColor: "background.paper",
                    borderRadius: 2,
                    border: "1px solid rgba(0,0,0,0.05)",
                    position: "relative",
                    transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow: "0 16px 48px rgba(184,134,11,0.08)",
                      borderColor: "rgba(184,134,11,0.15)",
                    },
                  }}
                >
                  {/* Quote mark */}
                  <Typography
                    sx={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "4rem",
                      lineHeight: 1,
                      color: "rgba(184,134,11,0.12)",
                      position: "absolute",
                      top: 16,
                      left: 24,
                      userSelect: "none",
                    }}
                  >
                    &ldquo;
                  </Typography>

                  {/* Stars */}
                  <Box
                    sx={{
                      display: "flex",
                      gap: 0.5,
                      mb: 2.5,
                      color: "primary.main",
                    }}
                  >
                    {Array.from({ length: testimonial.rating }).map(
                      (_, i) => (
                        <FiStar
                          key={i}
                          size={16}
                          fill="#B8860B"
                          stroke="#B8860B"
                        />
                      )
                    )}
                  </Box>

                  <Typography
                    sx={{
                      color: "text.secondary",
                      fontSize: { xs: "0.92rem", md: "0.95rem" },
                      lineHeight: 1.75,
                      mb: 3,
                      fontStyle: "italic",
                    }}
                  >
                    {testimonial.text}
                  </Typography>

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1.5,
                      pt: 2.5,
                      borderTop: "1px solid rgba(0,0,0,0.05)",
                    }}
                  >
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: "50%",
                        backgroundColor: "rgba(184,134,11,0.1)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Typography
                        sx={{
                          fontFamily: "'Playfair Display', serif",
                          fontSize: "1rem",
                          fontWeight: 600,
                          color: "primary.main",
                        }}
                      >
                        {testimonial.name.charAt(0)}
                      </Typography>
                    </Box>
                    <Typography
                      sx={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "0.88rem",
                        fontWeight: 600,
                        color: "text.primary",
                      }}
                    >
                      {testimonial.name}
                    </Typography>
                  </Box>
                </Box>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Testimonials;
