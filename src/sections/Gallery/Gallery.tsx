import { useRef } from "react";
import { Box, Container, Typography, Grid } from "@mui/material";
import { motion, useInView } from "framer-motion";
import { GALLERY_IMAGES } from "../../constants";

const Gallery = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <Box
      id="gallery"
      ref={ref}
      sx={{
        py: { xs: 10, md: 14 },
        backgroundColor: "background.default",
      }}
    >
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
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
              A Glimpse Inside
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: "2rem", sm: "2.4rem", md: "2.8rem" },
                color: "text.primary",
                mb: 3,
              }}
            >
              Gallery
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
          </Box>
        </motion.div>

        {/* Uniform 3-column / 2-column / 1-column grid */}
        <Grid container spacing={2.5}>
          {GALLERY_IMAGES.map((image, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: 0.08 + index * 0.07,
                  ease: "easeOut",
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    overflow: "hidden",
                    borderRadius: 2,
                    cursor: "pointer",
                    height: { xs: 240, sm: 260, md: 280 },
                    "&:hover": {
                      "& .gallery-overlay": { opacity: 1 },
                      "& .gallery-img": { transform: "scale(1.05)" },
                      "& .gallery-caption": {
                        transform: "translateY(0)",
                        opacity: 1,
                      },
                    },
                  }}
                >
                  <Box
                    className="gallery-img"
                    component="img"
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                      transition: "transform 0.5s ease",
                    }}
                  />

                  <Box
                    className="gallery-overlay"
                    sx={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(to top, rgba(30,42,56,0.8) 0%, rgba(30,42,56,0.15) 50%, transparent 100%)",
                      opacity: 0,
                      transition: "opacity 0.35s ease",
                      display: "flex",
                      alignItems: "flex-end",
                      p: 2.5,
                    }}
                  >
                    <Box
                      className="gallery-caption"
                      sx={{
                        transform: "translateY(10px)",
                        opacity: 0,
                        transition: "all 0.35s ease 0.05s",
                      }}
                    >
                      <Typography
                        sx={{
                          color: "#fff",
                          fontFamily: "'Playfair Display', serif",
                          fontSize: "1.05rem",
                          fontWeight: 600,
                          mb: 0.5,
                        }}
                      >
                        {image.caption}
                      </Typography>
                      <Box
                        sx={{
                          width: 28,
                          height: 2,
                          backgroundColor: "primary.main",
                        }}
                      />
                    </Box>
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

export default Gallery;
