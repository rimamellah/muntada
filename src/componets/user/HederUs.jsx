import React from 'react';
import {   Avatar, Box,  Grid,Typography, LinearProgress, IconButton, Stack, Paper, Chip,
} from '@mui/material';
import { Chat, Download, Edit, Grade, Group,Star} from '@mui/icons-material';
const Stat = ({ icon, label, value }) => (
  <Grid item xs={4} sm={2}>
    <Paper elevation={1} sx={{ p: 2, textAlign: 'center' }}>
      <IconButton color="primary">{icon}</IconButton>
      <Typography variant="h6">{value}</Typography>
      <Typography variant="body2">{label}</Typography>
    </Paper>
  </Grid>
);
export default function HederUs(){
return(
    <>
     <Paper elevation={3} sx={{ p: 2 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item>
            <Avatar
              alt="دعاء الشاشو"
              src="https://i.pravatar.cc/100"
              sx={{ width: 100, height: 100 }}
            />
            
          </Grid>
          <Grid item xs>
            <Typography variant="h6">دعاء الشاشو</Typography>
            <Stack direction="row" spacing={1}>
              <Chip label="الملف الشخصي" color="primary" />
              <Chip label="طالب" variant="outlined" />
            </Stack>
            <Typography variant="body2" color="text.secondary">
              طالبة هندسة برمجيات مهتمة بتعلم التقنيات الحديثة ومشاركة المعرفة مع الآخرين
            </Typography>
          </Grid>
        </Grid>

        <Box my={2}>
          <Typography variant="body2">المستوى التالي</Typography>
          <LinearProgress variant="determinate" value={67} />
          <Typography variant="caption">2300 / 3400 نقطة</Typography>
        </Box>

        <Grid container spacing={1} justifyContent="space-around">
          <Stat icon={<Chat />} label="مشاركة" value="20" />
          <Stat icon={<Group />} label="٪" value="45" />
          <Stat icon={<Edit />} label="ملف مرفوع" value="47" />
          <Stat icon={<Download />} label="تحميل" value="34" />
          <Stat icon={<Grade />} label="إجابة مفيدة" value="26" />
          <Stat icon={<Star />} label="تقييم" value="2.6" />
        </Grid>
      </Paper>
    </>
)
}