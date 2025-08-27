
import React, { useState } from 'react';
import { Box, Grid, Typography, Button } from '@mui/material';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import LibraryFilters from '../componets/libary/LibraryFilters';
import LibraryCards from '../componets/libary/LibraryCards';
import filesData from '../componets/libary/filesData';
import Heder from '../componets/Heder';

export default function LibraryPage() {
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('جميع الفئات');
  const [selectedYear, setSelectedYear] = useState('جميع السنوات');
  const [selectedType, setSelectedType] = useState('all');

  const filteredFiles = filesData.filter((file) => {
    const matchSearch =
      file.title.includes(searchText) || file.description.includes(searchText);
    const matchCategory =
      selectedCategory === 'جميع الفئات' || file.category === selectedCategory;
    const matchYear =
      selectedYear === 'جميع السنوات' || file.year === selectedYear;
    const matchType =
      selectedType === 'all' || file.type.toLowerCase() === selectedType.toLowerCase();

    return matchSearch && matchCategory && matchYear && matchType;
  });

  return (
    <>
      <Heder title="الصفحة الرئيسية" lin="/" tit="رجوع" li="/SignUp" />
      <Box sx={{ p: 2, direction: 'rtl', bgcolor: '#f9f9f9', fontFamily: 'Cairo, sans-serif', m: 2 }}>
        <Typography variant='h4' color='blue'>
          <AutoStoriesIcon sx={{ ml: 1, fontSize: "28px" }} />
          المكتبة الرقمية
        </Typography>
        <Typography variant='body1' color='gray'>مكتبة شاملة للملفات الاكاديمية والمواد التعليمية</Typography>

        <Grid container spacing={2}>
          {/* جزء البحث والبطاقات */}
          <Grid size={8}>
            <LibraryFilters
              searchText={searchText}
              setSearchText={setSearchText}
              selectedType={selectedType}
              setSelectedType={setSelectedType}
            />
             <LibraryCards files={filteredFiles} /> 
          </Grid>  
          
           
 {/* الشريط الجانبي */}
          <Grid size={4} mt={2}>
            <LibraryFilters.Sidebar
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              selectedYear={selectedYear}
              setSelectedYear={setSelectedYear}
            />
          </Grid>
        </Grid>

        <Box textAlign="center" mt={4}>
          <Button className='con' size='large' sx={{color:"white",px:4}} onClick={() => alert("تحميل المزيد")}>تحميل المزيد من الملفات</Button>
        </Box>
      </Box>
    </>
  );
}
