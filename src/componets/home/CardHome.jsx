import {
   Typography, Card, CardContent,Box
} from '@mui/material';
export default function CardHome({heder,body,icon}){
    return(
        <>
         <Card sx={{border:"3px solid #007BFF",borderRadius:"5%"}}>
                  <CardContent>
                    <Box>{icon}</Box>
                    <Typography variant="h5" fontWeight="bold">{heder}</Typography>
                    <Typography variant="body2" color="text.secondary">
                 {body}
                    </Typography>
                  </CardContent>
                </Card>
        </>
    )
}