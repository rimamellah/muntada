import React from 'react';
import { Box, Button, Select, MenuItem, TextField,Grid,Paper,Typography,InputAdornment  } from '@mui/material';
import { Link } from 'react-router-dom';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';
export default function TopicsFilters({ searchText, setSearchText }) {
  return (
     
        <Paper 
        elevation={4}
        sx={{
          borderRadius: 2,
          overflow: "hidden",
          mb: 3,
          background:
            "linear-gradient(90deg, rgba(232,241,255,1) 0%, rgba(240,248,255,1) 100%)",
        }}
      >   <Box  sx={{ display: "flex", gap: 2, alignItems: "center", mb: 1 ,p:1}}>
        <Link to={"/TopicsPost"} >
         <Button
      size="large"
        variant="contained"
        className='con'
        startIcon={<AddIcon/>}
        sx={{ borderRadius: 2,px:4 }}
      >
        مشاركة جديدة
      </Button>
        </Link>
<Button  size="large" className='con' sx={{ borderRadius: 2,color:"white",px:4 }}>
        جميع المشاركات
      </Button>
      <Button  size="large" className='con' sx={{ borderRadius: 2,color:"white",px:6 }}>
        الاحداث
      </Button>
      <Box sx={{ flex: 1 }}>
        <TextField
         fullWidth
          placeholder="البحث في المشاركات"
      value={searchText}
      onChange={(e) => setSearchText(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
          sx={{ bgcolor: "#fff", borderRadius: 2 }}
        />
      </Box>
    </Box>
    </Paper>
       
  );
}

TopicsFilters.Sidebar = function Sidebar({selectedCategory, setSelectedCategory, selectedYear, setSelectedYear }) {
const sections = [ {label:"جميع الأقسام", value: "23"}, {label:"شبكات حاسوبيه", value: "457"}, {label:"برمجة تطبيقات", value: "6789" }, {label:"تطوير ويب", value: "6789" }, {label:"رسوميات حاسوبية", value: "6789" }, {label:"قواعد بيانات", value: "6789" },];
const stats = [  { label: "المشاركات اليوم", value: "23" },  { label: "الأعضاء المتصلين", value: "457" },  { label: "إجمالي المشاركات", value: "6789" },];
  return (
    <> 
           <Paper sx={{ mb: 2, p: 2 }}>
              <Typography variant="h5" fontWeight="bold">الأقسام</Typography>
         {sections.map((year, i) => (       
          <Button
            fullWidth
            key={i}
            onClick={() => setSelectedCategory(year)}
            sx={{ justifyContent: 'space-between', bgcolor: selectedCategory === year ? '#e3f2fd' : 'transparent' }}
          >
            <Typography variant='h6'>
               {year.label}
            </Typography>
            <Typography sx={{ fontWeight: 700}}>{year.value}</Typography>  
          </Button>
          
        ))}
       </Paper>
        <Paper sx={{ mb: 2, p: 2 }}>
            <Typography variant="h5" fontWeight="bold">الاحصائيات 
</Typography>
        {stats.map((year, i) => (       
          <Button
            fullWidth
            key={i}
            onClick={() => setSelectedYear(year)}
            sx={{ justifyContent: 'space-between', bgcolor: selectedYear === year ? '#e3f2fd' : 'transparent' }}
          >
            <Typography variant='h6' color="secondary">
               {year.label}
            </Typography>
            <Typography sx={{ fontWeight: 700 }}>{year.value}</Typography>
          </Button>
          
        ))}
      </Paper>
     
    </>
  );
};