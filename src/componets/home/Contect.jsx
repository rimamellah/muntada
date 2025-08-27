import {
  Box, Typography, Button, Grid, TextField, Paper, Container,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';

//icon

import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { Link } from 'react-router-dom';
export default function Contact(){
    return(
        <>
        {/* معلومات التواصل */}
  <Grid item xs={12} md={6} py={6}>
    <Typography variant="h5" fontWeight="bold" gutterBottom>
      لتتحدث الآن ...
    </Typography>
    <Typography variant='h6'>يسعدنا تواصلك معنا عبر النموذج أو الوسائل التالية:</Typography>
    <List sx={{ mt: 2 }}>
      <ListItem>
        <ListItemIcon>
          <EmailIcon color="primary" />
        </ListItemIcon>
        <ListItemText primary="ddd434@gmail.com" />
      </ListItem>

      <ListItem>
        <ListItemIcon>
          <PhoneIcon color="primary" />
        </ListItemIcon>
        <ListItemText primary="0987343873" />
      </ListItem>

      <ListItem>
        <ListItemIcon>
          <LocationOnIcon color="primary" />
        </ListItemIcon>
        <ListItemText primary="سوريا - حلب - قاعة ..." />
      </ListItem>
    </List>
  </Grid>
  {/* نموذج التواصل */}
         <Grid item xs={12} md={6}>
        <Box sx={{ maxWidth: 700, width: '100%',  
        p: 4, }}>
           <TextField fullWidth label="الاسم الكامل" margin="normal" />
      <TextField fullWidth label="البريد الإلكتروني" margin="normal" />
      <TextField fullWidth label="الموضوع" margin="normal" />
      <TextField fullWidth label="الرسالة" margin="normal" multiline rows={4} />
      <Button variant="contained" className='con' fullWidth sx={{ mt: 2 }}>
        إرسال
      </Button>
    </Box>
  </Grid>
        </>
    )
}