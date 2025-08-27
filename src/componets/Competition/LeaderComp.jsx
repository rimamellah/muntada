import React from 'react';
import {
  Box, Typography,Table, TableHead, TableRow, TableCell, TableBody, Paper
} from '@mui/material';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";



const leaderboard = [
  {  name: 'رواد الاسماعيل', points: 300, challenge: 'البايثون' },
  {  name: 'راما الدخول', points: 278, challenge: 'أكثر معلوماتك' },
  {  name: 'دعاء الشاشو', points: 266, challenge: 'أساسيات البرمجة' },
];

export default function LeaderComp(){
    return(
        <>
        <Box sx={{ border: '2px solid #7292feff', borderRadius: 2, p: 3 }}>
        <Typography variant="h5" fontWeight="bold" color="primary" gutterBottom>
          لوحة الشرف
        </Typography>
        <Paper>
          <Table>
            <TableHead sx={{ bgcolor: '#e3f2fd' }}>
              <TableRow>
                <TableCell align="center">#</TableCell>
                <TableCell align="center">الاسم</TableCell>
                <TableCell align="center">النقاط</TableCell>
                <TableCell align="center">المسابقة</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {leaderboard.map((row, i) => (
                <TableRow key={i}>
                  <TableCell align="center">{i+1}</TableCell>
                  <TableCell align="center">{row.name}</TableCell>
                  <TableCell align="center">{row.points}</TableCell>
                  <TableCell align="center">{row.challenge}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      </Box>
        </>
    )
}