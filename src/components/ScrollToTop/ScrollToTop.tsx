import { useState, useEffect } from "react";
import { Box, Fade } from "@mui/material";
import { FiArrowUp } from "react-icons/fi";

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Fade in={visible}>
      <Box
        onClick={scrollToTop}
        role="button"
        tabIndex={0}
        aria-label="Scroll to top"
        onKeyDown={(e) => {
          if (e.key === "Enter") scrollToTop();
        }}
        sx={{
          position: "fixed",
          bottom: { xs: 20, md: 28 },
          right: { xs: 20, md: 28 },
          width: 44,
          height: 44,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#fff",
          border: "1px solid rgba(0,0,0,0.1)",
          borderRadius: 2,
          color: "text.primary",
          cursor: "pointer",
          boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
          transition: "all 0.25s ease",
          zIndex: 1000,
          "&:hover": {
            backgroundColor: "primary.main",
            color: "#fff",
            borderColor: "primary.main",
            boxShadow: "0 4px 16px rgba(184,134,11,0.25)",
            transform: "translateY(-2px)",
          },
        }}
      >
        <FiArrowUp size={18} strokeWidth={2.5} />
      </Box>
    </Fade>
  );
};

export default ScrollToTop;
