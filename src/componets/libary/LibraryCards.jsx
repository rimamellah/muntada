import React from 'react';
import { Grid, Paper, Typography } from '@mui/material';
import FileCard from './FileCard';

export default function LibraryCards({ files }) {
  return (
    
    <Grid container spacing={2}>
      {files.length === 0 ? (
        <Grid item size={12}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h4" color="textSecondary" textAlign="center">
              لا توجد ملفات مطابقة للبحث.
            </Typography>
          </Paper>
        </Grid>
      ) : (
        files.map((file, idx) => (
          <Grid item size={6} key={idx}>
            <FileCard file={file} />
          </Grid>
        ))
      )}
    </Grid>
  );
}