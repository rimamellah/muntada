
import React from "react";
import {
  Box,
  Button,
  Paper,
  Stack,
  TextField,
  Typography,
  Avatar,
} from "@mui/material";

import HederAdmin from './HederAdmin';

import CloseIcon from "@mui/icons-material/Close";

// 🔹 InquiryCard
function InquiryCard({ name, question }) {
  return (
    <Paper elevation={0} sx={{ p: 2, position: "relative" }}>
      <CloseIcon
        sx={{
          position: "absolute",
          top: 10,
          left: 10,
          color: "error.main",
          cursor: "pointer",
        }}
      />
      <Stack spacing={2}>
        <Typography variant="subtitle1" fontWeight={600}>عرض الاستفسار</Typography>
        <Paper variant="outlined" sx={{ p: 2, bgcolor: "#f9f9f9", borderRadius: 2 }}>
          <Typography variant="body2" fontWeight={600}>{name}:</Typography>
          <Typography variant="body2">{question}</Typography>
        </Paper>
        <Typography variant="subtitle2">إرسال الرد</Typography>
        <TextField fullWidth multiline rows={3} placeholder="اكتب ردك هنا" />
        <Stack direction="row" spacing={2}>
          <Button variant="contained">إرسال الرد</Button>
          <Button variant="outlined">إرسال خاص</Button>
        </Stack>
      </Stack>
    </Paper>
  );
}
// 🔹 MainContent
function MainContent() {
  return (
    <Box sx={{ flex: 1, p: 2 }}>
      <Paper elevation={0} sx={{ p: 2, mb: 2 }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Typography variant="h6">إدارة الاستفسارات</Typography>
          <TextField size="small" placeholder="ابحث" />
        </Stack>
      </Paper>

      <Stack spacing={2}>
        <InquiryCard name="محمد احمد" question="السلام عليكم عندي مشكلة بتسجيل الدخول للنظام الجامعي، كيف ممكن أرجع؟" />
        <InquiryCard name="دعاء الناشئ" question="السلام عليكم عندي مشكلة بتسجيل الدخول للنظام الجامعي، كيف ممكن أرجع؟" />
      </Stack>

      <Box textAlign="center" mt={3}>
        <Button variant="contained" color="secondary" sx={{ px: 4, py: 1.5 }}>
          عرض المزيد
        </Button>
      </Box>
    </Box>
  );
}

export default function Inquiry(){
    return(
      <> <HederAdmin/>

        <Box dir="rtl" sx={{ display: "flex", minHeight: "100vh" }}>
         
          <MainContent />
        </Box>
  

      </>
         
    )}
