import { useRef } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  TextField,
  Button,
} from "@mui/material";
import { motion, useInView } from "framer-motion";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import { ADDRESS, PHONE, PHONE_HREF } from "../../constants";

const contactInfo = [
  {
    icon: <FiMapPin size={20} />,
    label: "Visit Us",
    value: ADDRESS,
  },
  {
    icon: <FiPhone size={20} />,
    label: "Call Us",
    value: PHONE,
    href: PHONE_HREF,
  },
  {
    icon: <FiMail size={20} />,
    label: "Email Us",
    value: "info@bustersbythebluffs.ca",
    href: "mailto:info@bustersbythebluffs.ca",
  },
];

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");
    const mailtoLink = `mailto:info@bustersbythebluffs.ca?subject=Inquiry from ${name}&body=${message}%0A%0AFrom: ${name} (${email})`;
    window.location.href = mailtoLink;
  };

  const inputSx = {
    "& .MuiOutlinedInput-root": {
      borderRadius: 3,
      backgroundColor: "#FDFCFA",
      transition: "all 0.3s ease",
      "&:hover fieldset": {
        borderColor: "rgba(184,134,11,0.3)",
      },
      "&.Mui-focused fieldset": {
        borderColor: "primary.main",
        borderWidth: 2,
      },
      "&.Mui-focused": {
        boxShadow: "0 0 0 4px rgba(184,134,11,0.08)",
      },
    },
    "& .MuiInputLabel-root.Mui-focused": {
      color: "primary.main",
    },
  };

  return (
    <Box
      id="contact"
      ref={ref}
      sx={{
        py: { xs: 10, md: 14 },
        backgroundColor: "background.default",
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
              Get In Touch
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: "2rem", sm: "2.4rem", md: "2.8rem" },
                color: "text.primary",
                mb: 3,
              }}
            >
              Contact Us
            </Typography>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 2,
                mb: 2,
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
            <Typography
              variant="body1"
              sx={{
                color: "text.secondary",
                maxWidth: 500,
                mx: "auto",
                fontSize: { xs: "0.95rem", md: "1.05rem" },
              }}
            >
              Have a question, want to book an event, or just want to say hello?
              Drop us a line — we'd love to hear from you.
            </Typography>
          </Box>
        </motion.div>

        <Grid container spacing={{ xs: 4, md: 6 }}>
          {/* Contact Info Sidebar */}
          <Grid size={{ xs: 12, md: 4 }}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                {contactInfo.map((item) => (
                  <Box
                    key={item.label}
                    sx={{
                      display: "flex",
                      gap: 2.5,
                      alignItems: "flex-start",
                      p: 2.5,
                      borderRadius: 3,
                      backgroundColor: "#F8F5F0",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        backgroundColor: "rgba(184,134,11,0.06)",
                        transform: "translateX(4px)",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: "50%",
                        backgroundColor: "rgba(184,134,11,0.1)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "primary.main",
                        flexShrink: 0,
                      }}
                    >
                      {item.icon}
                    </Box>
                    <Box>
                      <Typography
                        sx={{
                          fontSize: "0.78rem",
                          fontWeight: 600,
                          color: "primary.main",
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                          mb: 0.5,
                        }}
                      >
                        {item.label}
                      </Typography>
                      {item.href ? (
                        <Typography
                          component="a"
                          href={item.href}
                          sx={{
                            fontSize: "0.92rem",
                            color: "text.primary",
                            textDecoration: "none",
                            fontWeight: 500,
                            "&:hover": { color: "primary.main" },
                            transition: "color 0.2s ease",
                          }}
                        >
                          {item.value}
                        </Typography>
                      ) : (
                        <Typography
                          sx={{
                            fontSize: "0.92rem",
                            color: "text.secondary",
                            lineHeight: 1.6,
                          }}
                        >
                          {item.value}
                        </Typography>
                      )}
                    </Box>
                  </Box>
                ))}
              </Box>
            </motion.div>
          </Grid>

          {/* Contact Form */}
          <Grid size={{ xs: 12, md: 8 }}>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Box
                component="form"
                onSubmit={handleSubmit}
                sx={{
                  backgroundColor: "background.paper",
                  p: { xs: 3, sm: 4, md: 5 },
                  borderRadius: 2,
                  border: "1px solid rgba(0,0,0,0.05)",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.03)",
                }}
              >
                <Grid container spacing={2.5}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      name="name"
                      label="Your Name"
                      variant="outlined"
                      required
                      sx={inputSx}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      name="email"
                      label="Email Address"
                      type="email"
                      variant="outlined"
                      required
                      sx={inputSx}
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      name="subject"
                      label="Subject"
                      variant="outlined"
                      sx={inputSx}
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      name="message"
                      label="Your Message"
                      multiline
                      rows={5}
                      variant="outlined"
                      required
                      sx={inputSx}
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <Button
                      type="submit"
                      variant="contained"
                      color="primary"
                      size="large"
                      sx={{
                        px: 6,
                        py: 1.5,
                        borderRadius: 2,
                        fontSize: "0.85rem",
                        boxShadow: "0 4px 16px rgba(184,134,11,0.25)",
                        "&:hover": {
                          boxShadow: "0 8px 24px rgba(184,134,11,0.35)",
                        },
                      }}
                    >
                      Send Message
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Contact;
