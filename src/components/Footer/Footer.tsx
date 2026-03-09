import { Box, Container, Typography, Grid, IconButton } from "@mui/material";
import { FaFacebookF, FaInstagram, FaYelp } from "react-icons/fa";
import {
  RESTAURANT_NAME,
  ADDRESS,
  PHONE,
  PHONE_HREF,
  OPERATING_HOURS,
  NAV_LINKS,
} from "../../constants";

const socialLinks = [
  { icon: <FaFacebookF size={14} />, href: "https://www.facebook.com", label: "Facebook" },
  { icon: <FaInstagram size={14} />, href: "https://www.instagram.com", label: "Instagram" },
  { icon: <FaYelp size={14} />, href: "https://www.yelp.com", label: "Yelp" },
];

const Footer = () => {
  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const top = element.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#1E2A38",
        color: "rgba(255,255,255,0.7)",
        pt: { xs: 7, md: 9 },
        pb: 3,
        position: "relative",
      }}
    >
      {/* Gold accent line at top */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: "linear-gradient(to right, transparent, #B8860B, transparent)",
        }}
      />

      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 5 }} sx={{ mb: 6 }}>
          {/* Brand */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box
              component="img"
              src="/busters-logo-full.png"
              alt={RESTAURANT_NAME}
              sx={{ height: 56, mb: 2.5 }}
            />
            <Typography
              sx={{
                fontSize: "0.9rem",
                lineHeight: 1.75,
                color: "rgba(255,255,255,0.5)",
                maxWidth: 300,
                mb: 3,
              }}
            >
              Your neighbourhood pub in Scarborough Bluffs. Great food, cold
              drinks, and warm hospitality since 1982.
            </Typography>
            <Box sx={{ display: "flex", gap: 1 }}>
              {socialLinks.map((social) => (
                <IconButton
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="small"
                  aria-label={social.label}
                  sx={{
                    color: "rgba(255,255,255,0.4)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 2,
                    width: 36,
                    height: 36,
                    transition: "all 0.3s ease",
                    "&:hover": {
                      color: "#B8860B",
                      borderColor: "#B8860B",
                      backgroundColor: "rgba(184,134,11,0.1)",
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  {social.icon}
                </IconButton>
              ))}
            </Box>
          </Grid>

          {/* Quick Links */}
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Typography
              sx={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.1rem",
                color: "#fff",
                mb: 3,
                position: "relative",
                "&::after": {
                  content: '""',
                  position: "absolute",
                  bottom: -8,
                  left: 0,
                  width: 30,
                  height: 2,
                  backgroundColor: "#B8860B",
                  borderRadius: 1,
                },
              }}
            >
              Quick Links
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 1.2,
                mt: 2,
              }}
            >
              {NAV_LINKS.map((link) => (
                <Typography
                  key={link.label}
                  component="a"
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  sx={{
                    color: "rgba(255,255,255,0.45)",
                    textDecoration: "none",
                    fontSize: "0.88rem",
                    fontFamily: "'Inter', sans-serif",
                    transition: "all 0.2s ease",
                    display: "inline-flex",
                    alignItems: "center",
                    "&:hover": {
                      color: "#B8860B",
                      paddingLeft: "8px",
                    },
                  }}
                >
                  {link.label}
                </Typography>
              ))}
            </Box>
          </Grid>

          {/* Contact Info */}
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Typography
              sx={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.1rem",
                color: "#fff",
                mb: 3,
                position: "relative",
                "&::after": {
                  content: '""',
                  position: "absolute",
                  bottom: -8,
                  left: 0,
                  width: 30,
                  height: 2,
                  backgroundColor: "#B8860B",
                  borderRadius: 1,
                },
              }}
            >
              Contact Info
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 1.8,
                mt: 2,
              }}
            >
              <Typography
                sx={{
                  fontSize: "0.88rem",
                  color: "rgba(255,255,255,0.45)",
                  lineHeight: 1.6,
                }}
              >
                {ADDRESS}
              </Typography>
              <Typography
                component="a"
                href={PHONE_HREF}
                sx={{
                  fontSize: "0.88rem",
                  color: "rgba(255,255,255,0.45)",
                  textDecoration: "none",
                  transition: "color 0.2s ease",
                  "&:hover": { color: "#B8860B" },
                }}
              >
                {PHONE}
              </Typography>
              <Box sx={{ mt: 0.5 }}>
                {OPERATING_HOURS.map((schedule) => (
                  <Typography
                    key={schedule.days}
                    sx={{
                      fontSize: "0.82rem",
                      color: "rgba(255,255,255,0.35)",
                      lineHeight: 1.9,
                    }}
                  >
                    <Box
                      component="span"
                      sx={{ color: "rgba(255,255,255,0.55)" }}
                    >
                      {schedule.days}:
                    </Box>{" "}
                    {schedule.hours}
                  </Typography>
                ))}
              </Box>
            </Box>
          </Grid>
        </Grid>

        {/* Bottom Bar */}
        <Box
          sx={{
            pt: 3,
            borderTop: "1px solid rgba(255,255,255,0.06)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 1,
          }}
        >
          <Typography
            sx={{
              fontSize: "0.78rem",
              color: "rgba(255,255,255,0.25)",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            &copy; {new Date().getFullYear()} {RESTAURANT_NAME}. All rights
            reserved.
          </Typography>
          <Typography
            sx={{
              fontSize: "0.78rem",
              color: "rgba(255,255,255,0.2)",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Scarborough's Favourite Pub Since 1982
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
