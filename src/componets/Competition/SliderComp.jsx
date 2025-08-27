import {
  Box, Typography, Button, Card, CardContent,
} from '@mui/material';
import Slider from 'react-slick';

const competitions = [
  {
    title: 'اختبر معلوماتك في بايثون واجمع نقاط',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8ReFMjnit5oUzZxb9YWL99BI_hQgmXNk_lA&s',
    active: false
  },

  {
    title: 'اختبر معلوماتك في بايثون واجمع نقاط',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8ReFMjnit5oUzZxb9YWL99BI_hQgmXNk_lA&s',
    active: false
  },

  {
    title: 'اختبر معلوماتك في بايثون واجمع نقاط',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8ReFMjnit5oUzZxb9YWL99BI_hQgmXNk_lA&s',
    active: true
  },
 {
    title: 'اختبر معلوماتك في بايثون واجمع نقاط',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8ReFMjnit5oUzZxb9YWL99BI_hQgmXNk_lA&s',
    active: false
  },

  {
    title: 'اختبر معلوماتك في بايثون واجمع نقاط',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8ReFMjnit5oUzZxb9YWL99BI_hQgmXNk_lA&s',
    active: false
  },

  {
    title: 'اختبر معلوماتك في بايثون واجمع نقاط',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8ReFMjnit5oUzZxb9YWL99BI_hQgmXNk_lA&s',
    active: false
  },
];

const sliderSettings = {
  dots: true,
  infinite: false,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 3,
    autoplay: true,               // ← هذا هو المطلوب
  autoplaySpeed: 5000, 
  rtl: true, // إذا كنت تريد السلايدر من اليمين لليسار
  responsive: [
    {
      breakpoint: 960, // شاشات صغيرة
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2
      }
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1
      }
    }
  ]
};
export default function SliderComp(){
    return(
        <>
         <Box sx={{ border: '2px solid 7292feff#', borderRadius: 2, p: 3, mb: 4 ,height:"60vh"}}>
                <Typography variant="h4" textAlign={"center"} fontWeight="bold" color="primary" gutterBottom>
                  المسابقات اليومية
                </Typography>
              <Slider {...sliderSettings}>
          {competitions.map((item, i) => (
            <Box key={i} px={1}>
               <Card
        sx={{
          bgcolor: item.active ? '#e0f7fa' : '#fff',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          p: 2,
          height: '100%', // لتوحيد الارتفاع
          textAlign: 'center',
          width:"85%",
          border:"3px solid "
        }}
      >
        <Box
          component="img"
          src={item.img}
          alt="صورة مسابقة"
          sx={{
            width: "auto",
            height: "auto",
                  // يجعل الصورة دائرية
    boxShadow: 3,   
            mb: 2
          }}
        />
        <CardContent sx={{ p: 0 }}>
          <Typography gutterBottom fontWeight="bold">
            {item.title}
          </Typography>
          <Box mt={1}>
            <Button
            fullWidth
              className={item.active ? 'out' : 'con'}
             sx={{color:"white"}}
            >
              ابدأ الآن
            </Button>
          </Box>
        </CardContent>
      </Card>
            </Box>
          ))}
        </Slider>
           </Box>
        </>
    )
}