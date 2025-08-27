import React from 'react';
import { Grid, Paper, Typography } from '@mui/material';
import Filecard from './FileCard';

export default function TopicsCards({ post }) {
  return (
    
    <Grid container spacing={2}>
    {post.length === 0 ? (
            <Grid item size={12}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="h4" color="textSecondary" textAlign="center">
                  لا توجد ملفات مطابقة للبحث.
                </Typography>
              </Paper>
            </Grid>
          ) : (
            post.map((file, idx) => (
              <Grid item size={12} key={idx}>
                <Filecard post={file} />
              </Grid>
            ))
          )}
    </Grid>
  );
}
