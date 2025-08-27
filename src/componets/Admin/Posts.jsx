import React from "react";
import {Box,Typography,Paper,Table,TableBody,TableCell,TableContainer,TableHead,TableRow,Button,
} from "@mui/material";
import HederAdmin from './HederAdmin'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const posts = [
  { id: 1, title: "مساعدة في رياضيات", author: "علي", section: "أسئلة يومية", date: "2/2/2025", replies: 13, status: "مغلق" },
  { id: 2, title: "مساعدة في رياضيات", author: "أحمد", section: "أسئلة يومية", date: "2/2/2025", replies: 25, status: "محظور" },
  { id: 3, title: "مساعدة في رياضيات", author: "محمد", section: "أسئلة يومية", date: "2/2/2025", replies: 3, status: "مغلق" },
  { id: 4, title: "مساعدة في رياضيات", author: "دعاء", section: "أسئلة يومية", date: "2/2/2025", replies: 7, status: "مفتوح" },
];

const chartData = [
  { month: "يناير", count: 20 },
  { month: "فبراير", count: 30 },
  { month: "مارس", count: 50 },
  { month: "أبريل", count: 40 },
];

export default function Posts() {

  return (
    <>
    <HederAdmin/>
       <Box display="flex" dir="lrt">
    
      <Box flex={1} p={2}>
       

        <Typography variant="h4" color="primary" gutterBottom textAlign={"end"}>إدارة المنشورات</Typography>
        {/* جدول المنشورات */}
        <TableContainer component={Paper} sx={{ mb: 3 }}>
          <Table>
            <TableHead sx={{ backgroundColor: "#4dd0e1" }}>
              <TableRow>
                <TableCell>خيارات</TableCell>
                <TableCell>الحالة</TableCell>
                <TableCell>الردود</TableCell>
                <TableCell>التاريخ</TableCell>
                <TableCell>القسم</TableCell>
                <TableCell>الكاتب</TableCell>
                <TableCell>العنوان</TableCell>
                <TableCell>الرقم</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {posts.map((p) => (
                <TableRow key={p.id}>
                  <TableCell> 
                    <Button size="small" color="primary" style={{margin:"0px 10px"}} variant='contained'>تعديل</Button>
                     <Button size="small" color="error" style={{margin:"0px 10px"}} variant='contained'>حذف</Button>   
                    <Button size="small" color='success' style={{margin:"0px 10px"}} variant='contained'>اغلاق</Button>
                    <Button size="small" color='warning' style={{margin:"0px 10px"}} variant='contained'>تثبيت</Button>
                    
                   
                
                    

                  </TableCell>
                  <TableCell>{p.status}</TableCell>
                  <TableCell>{p.replies}</TableCell>
                  <TableCell>{p.date}</TableCell>
                  <TableCell>{p.section}</TableCell>
                  <TableCell>{p.author}</TableCell>
                  <TableCell>{p.title}</TableCell>
                  <TableCell>{p.id}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        {/* الرسم البياني */}
        <Paper sx={{ p: 2 }}>
          <Typography variant="subtitle1" mb={2}>إحصائيات المنشورات خلال سنة</Typography>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="count" stroke="#2196f3" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Paper>
      </Box>
    </Box>
    </>
 
  );
}
