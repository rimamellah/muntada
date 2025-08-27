import React, { useState } from 'react';
import {  List,ListItem,ButtonGroup,Button, Box, Card, Grid,Typography, LinearProgress, Divider, Paper, Chip,
} from '@mui/material';
import { Comment, CheckCircle, Folder, Star } from '@mui/icons-material';
import EmojiObjectsIcon from '@mui/icons-material/EmojiObjects';
import EditNoteIcon from '@mui/icons-material/EditNote';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import CardUs from './CardUs';
import Carus from './Carus';

export default function CardUser(){
     const [activeTab, setActiveTab] = useState('achievements');
    return(
 <>
 <Box mt={6}>
      {/* التبويبات */}
      <Box display="flex" justifyContent="center" mb={3} sx={{ backgroundColor: "#008e76", py: 2 }}>
        <ButtonGroup
          variant="contained"
          aria-label="Basic button group"
          sx={{
            borderRadius: 2,
            overflow: 'hidden',
            boxShadow: "0px 8px 13px rgba(0,0,0,0.5)",
            width: '95%',
          }}
        >
          <Button
            sx={{ flex: 1 }}
            className={activeTab === 'achievements' ? 'out' : 'con'}
            onClick={() => setActiveTab('achievements')}
          >
            الإنجازات
          </Button>
          <Button
            sx={{ flex: 1 }}
            className={activeTab === 'activity' ? 'out' : 'con'}
            onClick={() => setActiveTab('activity')}
          >
            النشاط الأحدث
          </Button>
        </ButtonGroup>
      </Box>

      {/* محتوى الإنجازات */}
      {activeTab === 'achievements' && (
        <>
          <Typography variant="h4" sx={{ mb: 2, borderBottom: '2px solid #90caf9', display: 'inline-block' ,color:"blue"}}>
            الإنجازات
          </Typography>
          <Grid container spacing={2} alignItems={"center"} justifyContent={"space-around"} sx={{border:"3px solid #90caf9",padding:"20px",mb:"40px"}}>
            {/* كرت 1: مساعد مميز */}
            <Grid size={6}>
          <CardUs bol="مساعد مميز" bod="  الحصول على +25 إجابة مفيدة" cap="  تم الحصول عليها في 1444/12/14" ico={<EmojiObjectsIcon color="primary" />} lab="مكتمل"/>
            </Grid>
            {/* كرت 2: أول مشاركة */}
            <Grid size={6}>
            <CardUs bol="أول مشاركة" bod=" أول مشاركة في المنتدى" cap="تم التسجيل في 1444/12/14" ico={<EditNoteIcon color="primary" />} lab="مكتمل"/>
            </Grid>
            {/* كرت 3: كبير المشاركين */}
            <Grid  size={6}>
                <Carus bol="خبير المشاركة " lab="قيد التقدم" ico={ <TrendingUpIcon color="primary" />} bod=" نشر +50 مشاركة" lin={<LinearProgress variant="determinate" value={35} />} cap="35%"/>
            </Grid>
            {/* كرت 4: حب القراءة */}
            <Grid  size={6}>
               <Carus bol="محب القراءة" lab="قيد التقدم" ico={<MenuBookIcon color="primary"/>} bod="تصفح 100+ مشف من المحتوى" lin={<LinearProgress variant="determinate" value={35} />} cap="35%"/> 
            </Grid>
          </Grid>
        </>
      )}

      {/* محتوى النشاط الأحدث */}
      {activeTab === 'activity' && (
        <Box  sx={{border:"3px solid #90caf9",padding:"20px",mb:"40px"}}>
          <Typography variant="h4" sx={{ mb: 2, borderBottom: '2px solid #90caf9', display: 'inline-block' ,color:"blue" }}>
            النشاط الأحدث
          </Typography>
<Paper>
  <List >
    <ListItem className='lis'>
      <Box display="flex"  gap={1}>
        <Comment color="primary" fontSize="medium" />
        <Box display="flex" flexDirection="column" justifyContent="center">
          <Typography variant="body1">تمت المشاركة في موضوع مخصص لـ React</Typography>
          <Typography variant="caption" color="text.secondary">قبل 3 أيام</Typography>
        </Box>
        <Box display="flex" flexDirection="column" justifyContent="center">
        </Box>
      </Box>
    </ListItem>
    <Divider />
    <ListItem className='lis'>
      <Box display="flex"  gap={1}>
        <CheckCircle color="primary" fontSize="medium" />
        <Box display="flex" flexDirection="column" justifyContent="center">
          <Typography variant="body1">رد على: مشروع واجهات الذكاء الصناعي</Typography>
          <Typography variant="caption" color="text.secondary">قبل 5 أيام</Typography>
        </Box>
      </Box>
    </ListItem>
    <Divider />

    <ListItem className='lis'>
      <Box display="flex" gap={1}>
        <Folder color="primary" fontSize="medium" />
        <Box display="flex" flexDirection="column" justifyContent="center">
          <Typography variant="body1">رفع ملف: مشروع هندسة البرمجيات</Typography>
          <Typography variant="caption" color="text.secondary">قبل أسبوع</Typography>
        </Box>
      </Box>
    </ListItem>
    <Divider />

    <ListItem className='lis'>
      <Box display="flex" gap={1}>
        <Star color="primary" fontSize="medium" />
        <Box display="flex" flexDirection="column" justifyContent="center">
          <Typography variant="body1">حصلت على إنجاز مساعد مميز</Typography>
          <Typography variant="caption" color="text.secondary">قبل أسبوعين</Typography>
        </Box>
      </Box>
    </ListItem>

  </List>
</Paper>


        </Box>
      )}
    </Box>
    
    </>
    )
}