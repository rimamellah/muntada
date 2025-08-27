import React from 'react';
import {
  Paper, Box, Typography, Grid, Divider, Avatar, IconButton, Button
} from '@mui/material';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import VisibilityIcon from '@mui/icons-material/Visibility';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import DownloadIcon from '@mui/icons-material/Download';

export default function FileCard({ file }) {
  return (
   <Paper sx={{ p: 3, borderRadius: 3, border: '1px solid #ddd' }}>
                       <Box display="flex" justifyContent="space-between" alignItems="center">
                         <Typography variant="h6" fontWeight="bold">
                           {file.title}
                        </Typography>
                        <Typography fontSize={12} color="gray">
                           {file.size}
                        </Typography>
                       </Box>

                      <Box my={1}>
                        <Typography color="gray">{file.description}</Typography>
                        <Box sx={{ mt: 1, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                          {file.tags.map((tag, i) => (
                            <Typography
                              key={i}
                              variant="caption"
                              sx={{ bgcolor: '#f0f0f0', borderRadius: 1, px: 1 }}
                             >
                              {tag}
                            </Typography>
                          ))}
                        </Box>
                      </Box>

                      <Grid container spacing={1} my={2}>
                        <Grid item xs={4}><Typography color="gray">المادة</Typography></Grid>
                        <Grid item xs={4}><Typography color="gray">السنة</Typography></Grid>
                        <Grid item xs={4}><Typography color="gray">التقييم</Typography></Grid>

                        <Grid item xs={4}><Typography>{file.subject}</Typography></Grid>
                        <Grid item xs={4}><Typography>{file.year}</Typography></Grid>
                        <Grid item xs={4}>
                          <Typography>⭐ {file.rating}</Typography>
                        </Grid>
                      </Grid>

                      <Divider sx={{ my: 2 }} />

                      <Grid container justifyContent="space-between" alignItems="center">
                        <Grid item>
                          <Box display="flex" alignItems="center" gap={1}>
                            <Avatar src="/avatar.jpg" />
                            <Box>
                              <Typography fontWeight="bold">{file.author}</Typography>
                              <Typography variant="caption" color="gray">
                                <CalendarMonthIcon sx={{ fontSize: 14, verticalAlign: 'middle' }} /> هـ {file.date}
                              </Typography>
                            </Box>
                          </Box>
                       </Grid>

                        <Grid item>
                          <Box display="flex" gap={1}>
                            <IconButton><VisibilityIcon /></IconButton>
                            <IconButton><StarBorderIcon /></IconButton>
                          <IconButton>  <FavoriteBorderIcon/></IconButton>
                           <Button
                             variant="contained"
                             className='con'
                             sx={{  px: 4, borderRadius: 2 }}
                             startIcon={<DownloadIcon />}
                           >
                             تحميل
                           </Button>
                         </Box>
                       </Grid>
                     </Grid>
   </Paper>  
  );
}