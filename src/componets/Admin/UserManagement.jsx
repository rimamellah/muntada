

import React from "react";
import {Box,Typography,IconButton,Avatar,Paper,Table,TableBody,TableCell,TableContainer,TableHead,TableRow,Button,Grid,TextField,Divider,List,ListItem,ListItemText,ListItemButton,Card,CardContent,
} from "@mui/material";

import HederAdmin from './HederAdmin'
// Kullanıcı verileri
const users = [
  { name: "علي", email: "ahmad@example.com", role: "مشرف", registerDate: "2023-03-10", lastLogin: "2/2/2025", subs: 13, status: "نشط" },
  { name: "احمد", email: "ahmad@example.com", role: "عضو", registerDate: "2024-09-10", lastLogin: "2/2/2025", subs: 25, status: "محظور" },
  { name: "سعاد", email: "ahmad@example.com", role: "طالب", registerDate: "2023-03-10", lastLogin: "2/2/2025", subs: 3, status: "نشط" },
  { name: "منى", email: "ahmad@example.com", role: "طالب", registerDate: "2024-03-10", lastLogin: "2/2/2025", subs: 7, status: "موقوف" },
  { name: "خالد", email: "ahmad@example.com", role: "طالب", registerDate: "2023-03-10", lastLogin: "2/2/2025", subs: 7, status: "نشط" },
];

export default function UserManagement() {
  return (
    <>
     <HederAdmin/>
    <Box display="flex"dir={"lrt"} >
     
      <Box flex={1} p={2}>
        <Typography variant="h6" gutterBottom>إدارة المستخدمين</Typography>
        <TableContainer  component={Paper} sx={{ mb: 3 }}>
          <Table>
            <TableHead sx={{ backgroundColor: "#4dd0e1" }}>
              <TableRow>
                <TableCell>الإجراءات</TableCell>
                <TableCell>الحالة</TableCell>
                <TableCell>الاشتراكات</TableCell>
                <TableCell>آخر دخول</TableCell>
                <TableCell>تاريخ التسجيل</TableCell>
                <TableCell>الرتبة</TableCell>
                <TableCell>البريد الإلكتروني</TableCell>
                <TableCell>الاسم</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((u, idx) => (
                <TableRow key={idx}>
                  <TableCell>
                    <Button size="small" color="primary">تعديل</Button>
                    <Button size="small" color="error">حذف</Button>
                  </TableCell>
                  <TableCell>{u.status}</TableCell>
                  <TableCell>{u.subs}</TableCell>
                  <TableCell>{u.lastLogin}</TableCell>
                  <TableCell>{u.registerDate}</TableCell>
                  <TableCell>{u.role}</TableCell>
                  <TableCell>{u.email}</TableCell>
                  <TableCell>{u.name}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <Paper sx={{ p: 2, mb: 3 }}>
          <Typography variant="subtitle1" mb={2}>لوحة تحكم العضو المختار</Typography>
          <Grid container spacing={2}>
            <Grid item xs={6}><TextField fullWidth label="الاسم" value="أحمد الأحمد" /></Grid>
            <Grid item xs={6}><TextField fullWidth label="البريد الإلكتروني" value="ahmad@example.com" /></Grid>
            <Grid item xs={6}><TextField fullWidth label="الرتبة" value="عضو" /></Grid>
            <Grid item xs={6}><TextField fullWidth label="خيارات" value="أخرى" /></Grid>
          </Grid>
          <Box mt={2}>
            <Button variant="contained" color="success" sx={{ ml: 1 }}>حفظ التعديلات</Button>
            <Button variant="outlined" color="error" sx={{ ml: 1 }}>حذف</Button>
            <Button variant="outlined" color="warning" sx={{ ml: 1 }}>حظر</Button>
            <Button variant="outlined" color="secondary" sx={{ ml: 1 }}>إيقاف</Button>
          </Box>
        </Paper>
        <Grid container spacing={2} mb={3}>
          {[
            { label: "المواضيع", value: 348 },
            { label: "الردود", value: 34 },
            { label: "الإبلاغات ضده", value: 0 },
            { label: "التقييم", value: 4 },
          ].map((item, idx) => (
            <Grid item xs={3} key={idx}>
              <Card>
                <CardContent sx={{ textAlign: "center" }}>
                  <Typography variant="h6">{item.value}</Typography>
                  <Typography variant="body2">{item.label}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Paper sx={{ p: 2 }}>
          <Typography variant="subtitle1" mb={2}>سجل النشاط</Typography>
          <Divider />
          <List>
            <ListItem>
              <ListItemText primary="تم نشر موضوع: 'افضل طرق حل المعادلات'" secondary="2025-08-20" />
            </ListItem>
            <ListItem>
              <ListItemText primary="تم نشر موضوع: 'افضل طرق حل المعادلات'" secondary="2025-08-20" />
            </ListItem>
          </List>
        </Paper>
      </Box>
    </Box>
    </>
    
  );
}
