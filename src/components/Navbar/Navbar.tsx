import { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useScrollTrigger,
  Container,
} from "@mui/material";
import { HiMenu, HiX } from "react-icons/hi";
import { NAV_LINKS, PHONE, PHONE_HREF } from "../../constants";

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const trigger = useScrollTrigger({ disableHysteresis: true, threshold: 50 });

  useEffect(() => {
    setIsScrolled(trigger);
  }, [trigger]);

  const handleNavClick = (href: string) => {
    setDrawerOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const top = element.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          backgroundColor: isScrolled
            ? "rgba(253,252,250,0.95)"
            : "transparent",
          backdropFilter: isScrolled ? "blur(20px)" : "none",
          transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
          borderBottom: isScrolled
            ? "1px solid rgba(184,134,11,0.12)"
            : "none",
          boxShadow: isScrolled
            ? "0 4px 30px rgba(0,0,0,0.04)"
            : "none",
        }}
      >
        <Container maxWidth="lg">
          <Toolbar
            sx={{
              justifyContent: "space-between",
              py: { xs: 0.5, md: isScrolled ? 0.5 : 1.5 },
              transition: "padding 0.4s ease",
              minHeight: { xs: 64, md: 72 },
            }}
          >
            <Box
              component="a"
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#home");
              }}
              sx={{
                display: "flex",
                alignItems: "center",
                textDecoration: "none",
              }}
            >
              <Box
                component="img"
                src="/busters-logo-full.png"
                alt="Busters by the Bluffs"
                sx={{
                  height: { xs: 44, md: isScrolled ? 50 : 60 },
                  transition: "height 0.4s ease",
                }}
              />
            </Box>

            {/* Desktop Navigation */}
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                alignItems: "center",
                gap: 0.5,
              }}
            >
              {NAV_LINKS.map((link) => (
                <Button
                  key={link.label}
                  onClick={() => handleNavClick(link.href)}
                  sx={{
                    color: isScrolled ? "text.primary" : "#fff",
                    fontSize: "0.78rem",
                    letterSpacing: "0.06em",
                    fontWeight: 500,
                    px: 1.8,
                    py: 1,
                    borderRadius: 2,
                    position: "relative",
                    "&:hover": {
                      color: isScrolled ? "primary.main" : "primary.light",
                      backgroundColor: isScrolled
                        ? "rgba(184,134,11,0.06)"
                        : "rgba(255,255,255,0.1)",
                    },
                    transition: "all 0.3s ease",
                  }}
                >
                  {link.label}
                </Button>
              ))}
              <Button
                variant="contained"
                href={PHONE_HREF}
                sx={{
                  ml: 1.5,
                  fontSize: "0.78rem",
                  py: 1,
                  px: 2.5,
                  borderRadius: 2,
                  backgroundColor: isScrolled ? "primary.main" : "rgba(255,255,255,0.15)",
                  color: "#fff",
                  backdropFilter: isScrolled ? "none" : "blur(10px)",
                  border: isScrolled ? "none" : "1px solid rgba(255,255,255,0.3)",
                  boxShadow: isScrolled
                    ? "0 2px 12px rgba(184,134,11,0.3)"
                    : "none",
                  "&:hover": {
                    backgroundColor: isScrolled ? "primary.dark" : "rgba(255,255,255,0.25)",
                    boxShadow: "0 4px 16px rgba(184,134,11,0.35)",
                  },
                }}
              >
                {PHONE}
              </Button>
            </Box>

            {/* Mobile Hamburger */}
            <IconButton
              onClick={() => setDrawerOpen(true)}
              sx={{
                display: { xs: "flex", md: "none" },
                color: isScrolled ? "text.primary" : "#fff",
                backgroundColor: isScrolled
                  ? "rgba(184,134,11,0.06)"
                  : "rgba(255,255,255,0.1)",
                borderRadius: 2,
                p: 1,
                "&:hover": {
                  backgroundColor: isScrolled
                    ? "rgba(184,134,11,0.12)"
                    : "rgba(255,255,255,0.2)",
                },
              }}
            >
              <HiMenu size={22} />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer - Light Theme */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: { xs: "85%", sm: 320 },
            maxWidth: 360,
            backgroundColor: "#FDFCFA",
            borderLeft: "1px solid rgba(184,134,11,0.1)",
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            p: 2.5,
            borderBottom: "1px solid rgba(0,0,0,0.06)",
          }}
        >
          <Box
            component="img"
            src="/busters-logo-full.png"
            alt="Busters by the Bluffs"
            sx={{ height: 42 }}
          />
          <IconButton
            onClick={() => setDrawerOpen(false)}
            sx={{
              color: "text.secondary",
              backgroundColor: "rgba(0,0,0,0.04)",
              borderRadius: 2,
              p: 0.8,
              "&:hover": { backgroundColor: "rgba(0,0,0,0.08)" },
            }}
          >
            <HiX size={20} />
          </IconButton>
        </Box>

        <List sx={{ px: 1, pt: 2 }}>
          {NAV_LINKS.map((link) => (
            <ListItem key={link.label} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => handleNavClick(link.href)}
                sx={{
                  py: 1.5,
                  px: 2.5,
                  borderRadius: 3,
                  mx: 1,
                  "&:hover": {
                    backgroundColor: "rgba(184,134,11,0.06)",
                  },
                }}
              >
                <ListItemText
                  primary={link.label}
                  primaryTypographyProps={{
                    sx: {
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.92rem",
                      letterSpacing: "0.02em",
                      fontWeight: 500,
                      color: "text.primary",
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        <Box sx={{ px: 3, mt: 3, mb: 3 }}>
          <Button
            fullWidth
            variant="contained"
            href={PHONE_HREF}
            sx={{
              borderRadius: 2,
              py: 1.5,
              fontSize: "0.85rem",
              fontWeight: 600,
              boxShadow: "0 4px 16px rgba(184,134,11,0.25)",
            }}
          >
            Call {PHONE}
          </Button>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;
