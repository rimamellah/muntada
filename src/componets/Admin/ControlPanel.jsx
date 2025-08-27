
import {
  Box,Paper, Typography, Stack, Table, TableBody, TableCell, TableHead, TableRow,Button
} from "@mui/material";
import Grid from '@mui/material/Grid';
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import { prefixer } from "stylis";
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar } from "recharts";
import HederAdmin from'./HederAdmin' ;

// RTL Cache
const rtlCache = createCache({ key: "mui-rtl", stylisPlugins: [prefixer] });

// Grafik verileri
const lineData = [
  { name: "يناير", value: 40 },
  { name: "فبراير", value: 70 },
  { name: "مارس", value: 50 },
  { name: "أبريل", value: 90 },
  { name: "مايو", value: 60 },
  { name: "يونيو", value: 30 },
];

const barData = [
  { name: "يناير", a: 44, b: 11, c: 13, d: 17 },
  { name: "فبراير", a: 50, b: 13, c: 23, d: 19 },
  { name: "مارس", a: 41, b: 18, c: 20, d: 15 },
  { name: "أبريل", a: 67, b: 12, c: 15, d: 21 },
];

const COLORS = ["#2196F3", "#00BCD4", "#FFC107", "#4CAF50"];

// Tablo verileri
const students = [
  { id: 1, name: "دعاء الناشئ", year: "ثانية", join: "2/2/2025", type: "طالب", college: "آداب" },
  { id: 2, name: "رنا العاني", year: "أولى", join: "2/2/2025", type: "طالب", college: "آداب" },
  { id: 3, name: "ورد السعدي", year: "ثالثة", join: "2/2/2025", type: "طالب", college: "آداب" },
  { id: 4, name: "محمد خليل", year: "رابعة", join: "2/2/2025", type: "طالب", college: "آداب" },
  { id: 5, name: "حسن احمد", year: "خامسة", join: "2/2/2025", type: "طالب", college: "آداب" },
];

const cards = [
  { title: "عدد الملفات المرفوعة", value: 250 },
  { title: "عدد الطلبات الجديدة", value: 200 },
  { title: "الزوار الجدد", value: 125 },
  { title: "عدد المشاريع الحديثة", value: 50 },
];

function DashboardContent() {
  return (
    <Box dir={"rtl"} sx={{ flex: 1, p: 2 }}>  
   <Grid container spacing={2}>
    
     
  {cards.map((card, i) => (
    <Grid size={6} key={i}>
      <Paper
        sx={{
          p: 2,
          position: "relative",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
          "&:hover": {
            transform: "translateY(-10px)", // يحرك الكرت لأعلى 10px
            boxShadow: 6, // يضيف ظل أقوى عند الهوفر
          },
        }}
      >
        <Typography variant="subtitle1">{card.title}</Typography>
        <Stack direction="row" alignItems="center" spacing={2}>
          <PieChart width={80} height={80}>
            <Pie
              data={[{ value: card.value }, { value: 360 - card.value }]}
              dataKey="value"
              innerRadius={20}
              outerRadius={35}
            >
              <Cell fill={COLORS[i % COLORS.length]} />
              <Cell fill="#f0f0f0" />
            </Pie>
          </PieChart>
          <Typography variant="h5">{card.value}</Typography>
        </Stack>
      </Paper>
    </Grid>
  ))}


   <Grid  size={6}>
    <Paper sx={{ p: 2, flex: 1,display:"flex",alignItems:"center",flexDirection:"column" }}>
          <Typography variant="h6" mb={2}>عدد الزوار</Typography>
          <LineChart width={400} height={250} data={lineData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#2196F3" strokeWidth={2} />
          </LineChart>
        </Paper>
        </Grid>
       <Grid size={6}> 
         <Paper sx={{ p: 2, flex: 1 ,display:"flex",alignItems:"center",flexDirection:"column"}}>
          <Typography variant="h6" mb={2}>مقارنة الإحصائيات</Typography>
          <BarChart width={400} height={250} data={barData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="a" fill="#2196F3" />
            <Bar dataKey="b" fill="#00BCD4" />
            <Bar dataKey="c" fill="#FFC107" />
            <Bar dataKey="d" fill="#4CAF50" />
          </BarChart>
        </Paper>
        </Grid>
        
            <Grid size={12}>
  <Paper sx={{ p: 2 }}>
    <Typography variant="h6" mb={2}>الطلاب الجدد</Typography>
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>الاسم</TableCell>
          <TableCell>السنة</TableCell>
          <TableCell>تاريخ الانضمام</TableCell>
          <TableCell>النوع</TableCell>
          <TableCell>الكلية</TableCell>
          <TableCell >خيارات</TableCell>   
        </TableRow>
      </TableHead>
      <TableBody>
        {students.map((s) => (
          <TableRow
            key={s.id}
            sx={{
              "&:hover": {
                backgroundColor: "#f0f0f0", // اللون الرمادي عند hover
              },
            }}
          >
            <TableCell>{s.name}</TableCell>
            <TableCell>{s.year}</TableCell>
            <TableCell>{s.join}</TableCell>
            <TableCell>{s.type}</TableCell>
            <TableCell>{s.college}</TableCell>
            <TableCell>
              <Button size="small" color="primary">تعديل</Button>
              <Button size="small" color="error">حذف</Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </Paper>
</Grid>

    </Grid>
    </Box>
  );
}

// Ana Component
export default function ControlPanel() {


  return (
    <CacheProvider value={rtlCache}>
  
        <HederAdmin/>
         <DashboardContent />
  
    </CacheProvider>
  );
}
