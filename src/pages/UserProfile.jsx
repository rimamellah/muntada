import React from 'react';
import {   Avatar, Box,  Grid,Typography, LinearProgress, IconButton, Stack, Paper, Chip,
} from '@mui/material';
import { Chat, Download, Edit, Grade, Group,Star} from '@mui/icons-material';
import Heder from '../componets/Heder';
import CardUser from '../componets/user/CardUser';
import HederUs from '../componets/user/HederUs';

const Stat = ({ icon, label, value }) => (
  <Grid item xs={4} sm={2}>
    <Paper elevation={1} sx={{ p: 2, textAlign: 'center' }}>
      <IconButton color="primary">{icon}</IconButton>
      <Typography variant="h6">{value}</Typography>
      <Typography variant="body2">{label}</Typography>
    </Paper>
  </Grid>
);
const UserProfile = () => {
 
  return (
  <>
  <Heder title="الصفحة الرئيسية" lin="/" tit="رجوع" li="/SignUp"/>
    <Box  p={2} mr={8} ml={8} sx={{ direction: 'rtl'}}>
     <HederUs/>
      <CardUser/>
      </Box>
  </>
  );
};


export default UserProfile; 
