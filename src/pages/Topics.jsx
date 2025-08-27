
import React, { useState } from 'react';
import { Box, Grid, Typography, Button,TextField ,Paper} from '@mui/material';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import TopicsFilters from '../componets/Topics/TopicsFilters';
import LibraryCards from '../componets/Topics/TopicsCards';
import filesData from '../componets/Topics/filesData';
import Heder from '../componets/Heder';
import { Link } from 'react-router-dom';


export default function Topics(){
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

 return(
     <>
        <Heder title="الصفحة الرئيسية" lin="/" tit="رجوع" li="/SignUp" />
        <Box sx={{ p: 2, direction: 'rtl', bgcolor: '#f9f9f9', fontFamily: 'Cairo, sans-serif', m: 2,height:"100%" }}>
          <Grid container spacing={2}>
            {/* جزء البحث والبطاقات */}
            <Grid size={8}>
            <TopicsFilters
                    searchText={searchText}
                    setSearchText={setSearchText}
                    selectedType={selectedType}
                    setSelectedType={setSelectedType}
                  />
             <TopicsCards post={filteredFiles}/>
            </Grid>  
            
   {/* الشريط الجانبي */}
            <Grid size={4} mt={2}>
              <TopicsFilters.Sidebar
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                selectedYear={selectedYear}
                setSelectedYear={setSelectedYear}
              />
            </Grid>
          </Grid>
  
           <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
            <Button
                variant="outlined"
                className='out'
                sx={{
                  borderRadius: 3,
                  px: 6,
                  py: 1.2,
                  borderColor: "rgba(11,132,255,0.3)",
                }}
              >
                المزيد من المشاركات
              </Button>
            </Box>
        </Box>
      </>
 )
}




// import React from "react";
import {
  InputAdornment,
} from "@mui/material";
import {
  Search as SearchIcon,
  Add as AddIcon,

} from "@mui/icons-material";
import TopicsCards from '../componets/Topics/TopicsCards';


