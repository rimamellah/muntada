import React, { useState } from 'react';
import {Box,TextField,Typography,Button,InputAdornment,RadioGroup,FormControlLabel,Radio,FormControl,
} from '@mui/material';
import Heder from '../componets/Heder';
//icons
import FacebookOutlinedIcon from '@mui/icons-material/FacebookOutlined';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import { Link, useNavigate } from 'react-router-dom';

const SignUp = () => {
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('طالب'); // default value
  const navigate = useNavigate();

  const handleLogin = () => {
    if (role === 'طالب') {
      navigate('/UserProfile'); // öğrenci sayfası
    } else if (role === 'مشرف') {
      navigate('/ControlPanel'); // admin sayfası
    }
  };

  return (
    <>
      <Heder title="الصفحة الرئيسية" lin="/" tit=" انشاء حساب" li="/SignUpForm" />

      <Box
        dir="rtl"
        sx={{
          display: 'flex',
          height: '100vh',
          backgroundColor: '#dce8ff',
          padding: '80px',
          margin: '0 8%',
        }}
      >
        <Box
          sx={{
            flex: 1,
            backgroundImage: 'url("...")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            p: 4,
          }}
        >
          <Box sx={{ maxWidth: 400, width: '100%' }}>
            <Typography variant="h5" fontWeight="bold" mb={1} color="#0d47a1">
              تسجيل الدخول
            </Typography>
            <Typography variant="body2" mb={3}>
              أدخل بياناتك لتسجيل الدخول إلى المنتدى والمشاركة
            </Typography>

            <TextField
              fullWidth
              label="البريد الإلكتروني"
              variant="outlined"
              margin="normal"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <EmailIcon />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              fullWidth
              type="password"
              label="كلمة المرور"
              variant="outlined"
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <LockIcon />
                  </InputAdornment>
                ),
              }}
            />

            <FormControl component="fieldset" sx={{ mt: 2 }}>
              <Typography variant="subtitle1" fontWeight="bold">
                نوع الحساب
              </Typography>
              <RadioGroup
                row
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <FormControlLabel value="طالب" control={<Radio />} label="طالب" />
                <FormControlLabel value="مشرف" control={<Radio />} label="مشرف" />
              </RadioGroup>
            </FormControl>

            {password === '' && (
              <Typography
                variant="body2"
                color="primary"
                sx={{ cursor: 'pointer', mt: 1 }}
              >
                هل نسيت كلمة المرور؟
              </Typography>
            )}

            <Button
              variant="contained"
              fullWidth
              sx={{
                mt: 2,
                backgroundColor: '#00bfa5',
                '&:hover': { backgroundColor: '#008e76' },
              }}
              onClick={handleLogin}
            >
              تسجيل الدخول
            </Button>

            <Box sx={{ display: 'flex', alignItems: 'center', my: 4 }}>
              <Box sx={{ flex: 1, height: '1px', backgroundColor: 'gray' }} />
              <Typography variant="body1" sx={{ mx: 2, whiteSpace: 'nowrap' }}>
                أو
              </Typography>
              <Box sx={{ flex: 1, height: '1px', backgroundColor: 'gray' }} />
            </Box>
            <Box
              style={{ gap: '20px' }}
              display={'flex'}
              justifyContent={'center'}
            >
              <FacebookOutlinedIcon />
              <InstagramIcon />
              <LinkedInIcon />
            </Box>
            <Typography textAlign="center" mt={4}>
              ليس لديك حساب؟{' '}
              <Link
                to="/SignUpForm"
                style={{ color: '#1976d2', textDecoration: 'none' }}
              >
                أنشئ حساباً
              </Link>
            </Typography>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default SignUp;
