import React from 'react';
import {
  Box
} from '@mui/material';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import '../App.css';
import SliderComp from '../componets/Competition/SliderComp';
import LeaderComp from '../componets/Competition/LeaderComp';
import Heder from '../componets/Heder';

export default function Competitions (){
  return (
    <>
    <Heder title="الصفحة الرئيسية" lin="/" tit="رجوع" li="/UserProfile"/>
     <Box sx={{ direction: 'rtl', fontFamily: 'Cairo, sans-serif', p: 2 }}>
      {/* Daily Competitions */}
        <SliderComp/>
      {/* Leaderboard */}
   <LeaderComp/>
    </Box>
    </>
   
  )
};

 