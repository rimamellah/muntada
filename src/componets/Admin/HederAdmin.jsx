// import React, { useState } from "react";
// import { AppBar, Toolbar, IconButton, Box, Avatar, Drawer } from "@mui/material";
// import MenuIcon from "@mui/icons-material/Menu";
// import NotificationsIcon from "@mui/icons-material/Notifications";
// import MailIcon from "@mui/icons-material/Mail";
// import { useLocation, useNavigate } from "react-router-dom";
// import DashboardIcon from "@mui/icons-material/Dashboard";
// import ArticleIcon from "@mui/icons-material/Article";
// import GroupIcon from "@mui/icons-material/Group";
// import QuestionAnswerIcon from "@mui/icons-material/QuestionAnswer";
// import ExitToAppIcon from "@mui/icons-material/ExitToApp";

// import {
//    CssBaseline, ThemeProvider,
//   Paper, Typography, Stack, Divider, List, ListItem, ListItemButton,
//   ListItemIcon, ListItemText,
// } from "@mui/material";

// // Sidebar içerik
// function SidebarContent() {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const menuItems = [
//     { text: "لوحة التحكم", icon: <DashboardIcon />, path: "/ControlPanel" },
//     { text: "إدارة المنشورات", icon: <ArticleIcon />, path: "/Posts" },
//     { text: "إدارة المستخدمين", icon: <GroupIcon />, path: "/UserManagement" },
//     { text: "الرد على الاستفسارات", icon: <QuestionAnswerIcon />, path: "/Inquiry" },
//     { text: "تسجيل خروج", icon: <ExitToAppIcon />, path: "/SignUp" },
//   ];
  
//   return (
//     <Box sx={{ width: 260, p: 2 }}>
//       <Stack spacing={2} alignItems="center">
//         <Avatar src="https://via.placeholder.com/100" sx={{ width: 80, height: 80 }} />
//         <Typography variant="h6">الدكتور محمد الأحمد</Typography>
//         <Typography variant="body2" color="text.secondary">مشرف منتدى</Typography>
//       </Stack>
//       <Divider sx={{ my: 2 }} />
//     <List>
//   {menuItems.map((item) => {
//     const isActive = location.pathname === item.path; // شوف إذا المسار الحالي نفس مسار البند
//     return (
//       <ListItem key={item.text} disablePadding>
//         <ListItemButton
//           selected={isActive}
//           onClick={() => navigate(item.path)}
//         >
//           <ListItemIcon sx={{ color: isActive ? "primary.main" : "inherit" }}>
//             {item.icon}
//           </ListItemIcon>
//           <ListItemText
//             primary={item.text}
//             primaryTypographyProps={{
//               fontWeight: isActive ? "bold" : "normal",
//               color: isActive ? "primary.main" : "text.primary",
//             }}
//           />
//         </ListItemButton>
//       </ListItem>
//     );
//   })}
// </List>

//     </Box>
//   );
// }


// const HeaderWithDrawer = () => {
//   const [open, setOpen] = useState(false);

//   return (
//     <>
//     <Box dir={"rtl"}>
//      <AppBar position="static" color="default" elevation={1} sx={{ mb: 2, background: "#fff" }}>
//         <Toolbar>
//           <IconButton onClick={() => setOpen(true)}>
//             <MenuIcon />
//           </IconButton>
//           <Box flex={1} />
//           <IconButton>
//             <NotificationsIcon />
//           </IconButton>
//           <IconButton>
//             <MailIcon />
//           </IconButton>
//           <Avatar sx={{ ml: 1 }} />
//         </Toolbar>
//       </AppBar>
//       <Box  sx={{ display: "flex"}}>
//         <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
//           <SidebarContent />
//         </Drawer>
//       </Box>   
//     </Box>
      
//     </>
//   );
// };

// export default HeaderWithDrawer;
import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Box,
  Avatar,
  Drawer,
  CssBaseline,
  Paper,
  Typography,
  Stack,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import NotificationsIcon from "@mui/icons-material/Notifications";
import MailIcon from "@mui/icons-material/Mail";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ArticleIcon from "@mui/icons-material/Article";
import GroupIcon from "@mui/icons-material/Group";
import QuestionAnswerIcon from "@mui/icons-material/QuestionAnswer";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";

import { useLocation, useNavigate } from "react-router-dom";

function SidebarContent({ onLogoutClick }) {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { text: "لوحة التحكم", icon: <DashboardIcon />, path: "/ControlPanel" },
    { text: "إدارة المنشورات", icon: <ArticleIcon />, path: "/Posts" },
    { text: "إدارة المستخدمين", icon: <GroupIcon />, path: "/UserManagement" },
    { text: "الرد على الاستفسارات", icon: <QuestionAnswerIcon />, path: "/Inquiry" },
    { text: "تسجيل خروج", icon: <ExitToAppIcon />, path: "/logout" }, // مبدئياً /logout
  ];

  return (
    <Box sx={{ width: 260, p: 2 }}>
      <Stack spacing={2} alignItems="center">
        <Avatar src="https://picsum.photos/100" sx={{ width: 80, height: 80 }} />
        <Typography variant="h6">الدكتور محمد الأحمد</Typography>
        <Typography variant="body2" color="text.secondary">
          مشرف منتدى
        </Typography>
      </Stack>
      <Divider sx={{ my: 2 }} />
      <List>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <ListItem key={item.text} disablePadding>
              <ListItemButton
                selected={isActive}
                onClick={() => {
                  if (item.text === "تسجيل خروج") {
                    onLogoutClick(); // يفتح الديالوغ
                  } else {
                    navigate(item.path); // ينقله على الصفحة المطلوبة
                  }
                }}
              >
                <ListItemIcon sx={{ color: isActive ? "primary.main" : "inherit" }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.text}
                  primaryTypographyProps={{
                    fontWeight: isActive ? "bold" : "normal",
                    color: isActive ? "primary.main" : "text.primary",
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );
}

const HeaderWithDrawer = () => {
  const [open, setOpen] = useState(false);
  const [logoutDialog, setLogoutDialog] = useState(false);
  const navigate = useNavigate();

  const handleLogoutConfirm = () => {
    setLogoutDialog(false);
    // احذف التوكن أو أي بيانات من localStorage إذا عندك
    localStorage.removeItem("token");
    navigate("/SignUp"); // ينقله لصفحة تسجيل الدخول
  };

  return (
    <Box dir={"rtl"}>
      <AppBar position="static" color="default" elevation={1} sx={{ mb: 2, background: "#fff" }}>
        <Toolbar>
          <IconButton onClick={() => setOpen(true)}>
            <MenuIcon />
          </IconButton>
          <Box flex={1} />
          <IconButton>
            <NotificationsIcon />
          </IconButton>
          <IconButton>
            <MailIcon />
          </IconButton>
          <Avatar sx={{ ml: 1 }} />
        </Toolbar>
      </AppBar>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <SidebarContent onLogoutClick={() => setLogoutDialog(true)} />
      </Drawer>

      {/* Dialog تأكيد تسجيل الخروج */}
      <Dialog open={logoutDialog} onClose={() => setLogoutDialog(false)}>
        <DialogTitle>تأكيد تسجيل الخروج</DialogTitle>
        <DialogContent>هل أنت متأكد أنك تريد تسجيل الخروج؟</DialogContent>
        <DialogActions>
          <Button onClick={() => setLogoutDialog(false)}>إلغاء</Button>
          <Button color="error" variant="contained" onClick={handleLogoutConfirm}>
            نعم، تسجيل خروج
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default HeaderWithDrawer;
