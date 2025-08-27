import React from 'react';
import { Box, Button, Select, MenuItem, TextField,Paper,Typography } from '@mui/material';
import UploadFileIcon from '@mui/icons-material/UploadFile';

export default function LibraryFilters({ searchText, setSearchText, selectedType, setSelectedType }) {
  return (
     
             <Box display="flex" gap={2} mb={2} mt={2}>
      <Button
        variant="contained"
        startIcon={<UploadFileIcon />}
        fullWidth
        onClick={() => alert("فتح نافذة رفع الملف")}
      >
        رفع ملف
      </Button>

      <Select fullWidth value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
        <MenuItem value="all">جميع الأنواع</MenuItem>
        <MenuItem value="pdf">PDF</MenuItem>
        <MenuItem value="docx">DOCX</MenuItem>
      </Select>

      <TextField
        fullWidth
        placeholder="البحث عن ملفات..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />
    </Box>
  
  );
}

LibraryFilters.Sidebar = function Sidebar({ selectedCategory, setSelectedCategory, selectedYear, setSelectedYear }) {
  const categories = ['جميع الفئات', 'ملخصات', 'مشاريع تخرج', 'هام', 'أكواد', 'كتب ومراجع'];
  const years = ['جميع السنوات', 'السنة الأولى', 'السنة الثانية', 'السنة الثالثة', 'السنة الرابعة', 'السنة الخامسة'];

  return (
    <> 
           <Paper sx={{ mb: 2, p: 2 }}>
              <Typography variant="h5" fontWeight="bold">الفئات</Typography>
        {categories.map((cat, i) => (
          <Button
            fullWidth
            key={i}
            onClick={() => setSelectedCategory(cat)}
            sx={{ justifyContent: 'flex-start', bgcolor: selectedCategory === cat ? '#e3f2fd' : 'transparent' }}
          >
            <Typography variant='h6'>
             {cat} 
            </Typography>
            
          </Button>
        ))}
       </Paper>
        <Paper sx={{ mb: 2, p: 2 }}>
            <Typography variant="h5" fontWeight="bold">السنوات الدراسية
</Typography>
        {years.map((year, i) => (
          <Button
            fullWidth
            key={i}
            onClick={() => setSelectedYear(year)}
            sx={{ justifyContent: 'flex-start', bgcolor: selectedYear === year ? '#e3f2fd' : 'transparent' }}
          >
            <Typography variant='h6'>
               {year}
            </Typography>
           
          </Button>
        ))}
      </Paper>
     
    </>
  );
};