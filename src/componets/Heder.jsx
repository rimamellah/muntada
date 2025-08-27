
import * as React from "react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "../App.css";

import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
  Box,
  Typography,
  Toolbar,
  AppBar,
  IconButton,
  Container,
  Button,
  InputBase,
} from "@mui/material";

// Icons
import FacebookOutlinedIcon from "@mui/icons-material/FacebookOutlined";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import MailOutlinedIcon from "@mui/icons-material/MailOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import SearchIcon from "@mui/icons-material/Search";

// روابط الصفحات
const pages = [
  { label: "الرئيسية", path: "/UserProfile" },
  { label: "المواضيع", path: "/Topics" },
  // { label: "المشاريع", path: "/projects" },
  { label: "المكتبة", path: "/Libary" },
  // { label: "المناقشات", path: "/discussions" },
  { label: "المسابقات", path: "/Competitions" },
];

export default function Heder({ title, lin, tit, li }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
  };

  return (
    <Box sx={{ position: "relative", zIndex: 1300 }}>
      {/* الشريط العلوي الأزرق */}
      <Box
        display="flex"
        justifyContent="space-between"
        sx={{ backgroundColor: "#4285f4", color: "white", p: 1 }}
      >
        <Box display="flex" gap={1} mx={4}>
          <FacebookOutlinedIcon />
          <LinkedInIcon />
          <InstagramIcon />
        </Box>
        <Box display="flex" gap={1} mx={4}>
          <PhoneOutlinedIcon />
          <Typography>0531000000</Typography>
          <MailOutlinedIcon />
          <Typography>Email Us</Typography>
        </Box>
      </Box>

      {/* AppBar الرئيسي */}
      <AppBar position="static" sx={{ backgroundColor: "#fff", color: "#000" }}>
        <Container maxWidth="xl" dir="rtl">
          <Toolbar disableGutters>
            {/* الإشعارات والوضع الليلي */}
            <IconButton sx={{ ml: 1 }}>
              <NotificationsOutlinedIcon />
            </IconButton>
            <IconButton sx={{ ml: 1 }}>
              <DarkModeOutlinedIcon />
            </IconButton>

            {/* زر القائمة للشاشات الصغيرة */}
            <IconButton
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ display: { xs: "block", md: "none" }, ml: 1 }}
              onClick={toggleDrawer(true)}
            >
              <MenuIcon />
            </IconButton>

            {/* القائمة كأزرار في الشاشات الكبيرة */}
            <Box sx={{ display: { xs: "none", md: "flex" }, flexGrow: 1 }}>
              {pages.map((page) => (
                <Link
                  key={page.path}
                  to={page.path}
                  style={{ textDecoration: "none" }}
                >
                  <Button
                    sx={{
                      mx: 1,
                      color: location.pathname === page.path ? "primary.main" : "black",
                    }}
                  >
                    {page.label}
                  </Button>
                </Link>
              ))}
            </Box>

            {/* مربع البحث */}
            <Box
              component="form"
              sx={{
                display: "flex",
                alignItems: "center",
                width: 230,
                borderRadius: 5,
                boxShadow: 2,
                px: 1,
                bgcolor: "#f5f5f5",
                mx: 2,
              }}
            >
              <InputBase
                sx={{ ml: 1, flex: 1 }}
                placeholder="ابحث هنا..."
                inputProps={{ "aria-label": "search" }}
              />
              <IconButton type="submit" sx={{ p: "10px" }} aria-label="search">
                <SearchIcon />
              </IconButton>
            </Box>

            {/* أزرار التسجيل/الخروج */}
            <Link to={li} style={{ textDecoration: "none" }}>
              <Button variant="contained" size="large" sx={{ mx: 1 }} className="con">
                {tit}
              </Button>
            </Link>
            <Link to={lin} style={{ textDecoration: "none" }}>
              <Button variant="contained" size="large" sx={{ mx: 1 }} className="out">
                {title}
              </Button>
            </Link>

            {/* اللوجو */}
            <Box
              component="img"
              src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD..."
              alt="Logo"
              sx={{ display: { xs: "none", md: "flex" }, width: 150, mr: 1 }}
            />
          </Toolbar>
        </Container>
      </AppBar>

      {/* Drawer للشاشات الصغيرة */}
      <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
        <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
          <List>
            {pages.map((page) => (
              <ListItem key={page.path} disablePadding>
                <ListItemButton
                  component={Link}
                  to={page.path}
                  selected={location.pathname === page.path}
                >
                  <ListItemText primary={page.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
          <Divider />
        </Box>
      </Drawer>
    </Box>
  );
}
