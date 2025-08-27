import React, { useState } from 'react';
import {  Box,  Button,  Card,  CardActions,  CardContent,  CardMedia,  Grid,  TextField,  Typography,  Container} from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
// import rtlPlugin from 'stylis-plugin-rtl';
// import { prefixer } from 'stylis';

// إعداد RTL
const cacheRtl = createCache({
  key: 'muirtl',
  // stylisPlugins: [prefixer, rtlPlugin],
});

const theme = createTheme({
  direction: 'rtl',
  typography: {
    fontFamily: 'Tajawal, sans-serif',
  },
});

const allProjects = [
  {
    title: 'تطبيق اختر قهوتك',
    description: 'يساعدك هذا التطبيق في الحصول على قهوتك المفضلة',
    image: 'https://i.ibb.co/2FKXbLt/coffee-app.png',
  },
  {
    title: 'تطبيق الملاحظات',
    description: 'تنظيم مهامك اليومية بسهولة',
    image: 'https://i.ibb.co/2FKXbLt/coffee-app.png',
  },
  {
    title: 'مشروع الحضور والغياب',
    description: 'إدارة حضور الطلاب بطريقة ذكية',
    image: 'https://i.ibb.co/2FKXbLt/coffee-app.png',
  },
  {
    title: 'حاسبة الفواتير',
    description: 'تطبيق بسيط لحساب الفواتير والضرائب',
    image: 'https://i.ibb.co/2FKXbLt/coffee-app.png',
  },
];

export default function StudentProjectsPage() {
  const [searchTerm, setSearchTerm] = useState('');

  // فلترة المشاريع حسب البحث
  const filteredProjects = allProjects.filter((project) =>
    project.title.includes(searchTerm) || project.description.includes(searchTerm)
  );

  return (
    <CacheProvider value={cacheRtl}>
      <ThemeProvider theme={theme}>
        <Box sx={{ bgcolor: '#f5faff', minHeight: '100vh', py: 4 }}>
          <Container>
            {/* العنوان وشريط البحث */}
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={4} gap={2} flexWrap="wrap">
              <Typography variant="h5" fontWeight="bold" color="primary">
                💡 مشاريع الطلاب
              </Typography>
              <TextField
                placeholder="ابحث عن مشروع..."
                variant="outlined"
                size="small"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Button variant="contained" color="primary">الأقسام</Button>
            </Box>

            {/* شبكة المشاريع */}
            <Grid container spacing={3}>
              {filteredProjects.length > 0 ? (
                filteredProjects.map((project, index) => (
                  <Grid item xs={12} sm={6} md={6} key={index}>
                    <Card sx={{ p: 2 }}>
                      <CardMedia
                        component="img"
                        height="180"
                        image={project.image}
                        alt={project.title}
                        sx={{ borderRadius: 2 }}
                      />
                      <CardContent>
                        <Typography variant="h6" color="primary" gutterBottom>
                          {project.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {project.description}
                        </Typography>
                      </CardContent>
                      <CardActions>
                        <Button size="small" variant="contained" sx={{ bgcolor: '#00c4b4' }}>
                          عرض التفاصيل
                        </Button>
                      </CardActions>
                    </Card>
                  </Grid>
                ))
              ) : (
                <Typography variant="body1" sx={{ mx: 2, mt: 4 }}>
                  لا توجد نتائج مطابقة.
                </Typography>
              )}
            </Grid>
          </Container>
        </Box>
      </ThemeProvider>
    </CacheProvider>
  );
}
