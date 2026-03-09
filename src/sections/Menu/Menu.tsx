import { useState, useRef } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Tabs,
  Tab,
} from "@mui/material";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { MENU_CATEGORIES } from "../../constants";

const Menu = () => {
  const [activeTab, setActiveTab] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <Box
      id="menu"
      ref={ref}
      sx={{
        py: { xs: 10, md: 14 },
        backgroundColor: "#F8F5F0",
        position: "relative",
      }}
    >
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <Box sx={{ textAlign: "center", mb: { xs: 4, md: 5 } }}>
            <Typography
              variant="subtitle1"
              sx={{
                color: "primary.main",
                fontSize: "0.82rem",
                mb: 1.5,
                letterSpacing: "0.15em",
              }}
            >
              What We Serve
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: "2rem", sm: "2.4rem", md: "2.8rem" },
                color: "text.primary",
                mb: 3,
              }}
            >
              Our Menu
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

        {/* Scrollable Tabs - scales with many categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              mb: { xs: 4, md: 5 },
              borderBottom: "2px solid rgba(0,0,0,0.06)",
            }}
          >
            <Tabs
              value={activeTab}
              onChange={(_, newValue) => setActiveTab(newValue)}
              variant="scrollable"
              scrollButtons="auto"
              allowScrollButtonsMobile
              sx={{
                minHeight: 48,
                "& .MuiTabs-indicator": {
                  backgroundColor: "primary.main",
                  height: 3,
                  borderRadius: "3px 3px 0 0",
                },
                "& .MuiTabs-scrollButtons": {
                  color: "text.secondary",
                  "&.Mui-disabled": { opacity: 0.3 },
                },
                "& .MuiTab-root": {
                  fontFamily: "'Inter', sans-serif",
                  fontSize: { xs: "0.78rem", sm: "0.82rem" },
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "text.secondary",
                  minHeight: 48,
                  px: { xs: 2, sm: 3 },
                  transition: "color 0.2s ease",
                  "&.Mui-selected": {
                    color: "primary.dark",
                  },
                  "&:hover": {
                    color: "primary.main",
                  },
                },
              }}
            >
              {MENU_CATEGORIES.map((category) => (
                <Tab key={category.title} label={category.title} />
              ))}
            </Tabs>
          </Box>
        </motion.div>

        {/* Menu Items */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            <Grid container spacing={2.5}>
              {MENU_CATEGORIES[activeTab].items.map((item, index) => (
                <Grid size={{ xs: 12, sm: 6 }} key={item.name}>
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: index * 0.06 }}
                  >
                    <Box
                      sx={{
                        p: { xs: 2.5, md: 3 },
                        height: "100%",
                        backgroundColor: "background.paper",
                        borderRadius: 2,
                        border: "1px solid rgba(0,0,0,0.05)",
                        transition: "all 0.3s ease",
                        position: "relative",
                        overflow: "hidden",
                        "&:hover": {
                          borderColor: "rgba(184,134,11,0.2)",
                          boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                          "& .menu-accent": {
                            width: "100%",
                          },
                        },
                      }}
                    >
                      {/* Top accent line on hover */}
                      <Box
                        className="menu-accent"
                        sx={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          height: 2,
                          width: 0,
                          backgroundColor: "primary.main",
                          transition: "width 0.4s ease",
                        }}
                      />

                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "baseline",
                          mb: 1,
                          gap: 1,
                        }}
                      >
                        <Typography
                          variant="h6"
                          sx={{
                            fontSize: { xs: "0.95rem", md: "1rem" },
                            fontWeight: 600,
                            color: "text.primary",
                          }}
                        >
                          {item.name}
                        </Typography>
                        {/* Dotted leader line */}
                        <Box
                          sx={{
                            flex: 1,
                            borderBottom: "1px dotted rgba(0,0,0,0.12)",
                            mb: 0.5,
                            minWidth: 20,
                          }}
                        />
                        <Typography
                          sx={{
                            fontFamily: "'Playfair Display', serif",
                            fontSize: { xs: "0.95rem", md: "1.05rem" },
                            fontWeight: 700,
                            color: "primary.main",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {item.price}
                        </Typography>
                      </Box>
                      <Typography
                        variant="body2"
                        sx={{
                          color: "text.secondary",
                          lineHeight: 1.6,
                          fontSize: "0.85rem",
                        }}
                      >
                        {item.description}
                      </Typography>
                    </Box>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </motion.div>
        </AnimatePresence>
      </Container>
    </Box>
  );
};

export default Menu;
