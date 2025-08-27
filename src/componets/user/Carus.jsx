
import { Box, Card, Typography,  Chip,
} from '@mui/material';

export default function Carus({bol,lab,bod,lin,cap,ico}){
    return(
        <>
         <Card sx={{ p: 2, backgroundColor: '#f5faff' }} className='lis'>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                  <Box display="flex" alignItems="center" gap={1}>
                  {ico}
                    <Typography variant="subtitle1" fontWeight="bold"> {bol} <Chip label={lab} size="small" style={{marginRight:"10px" }} /></Typography>
                  </Box>
                 
                </Box>
                <Typography variant="body2">
                  {bod}
                </Typography>
                <Box mt={1}>
                  {lin}
                  <Typography variant="caption" display="block" textAlign="left" mt={0.5}>
                    {cap}
                    </Typography>
                </Box>
              </Card>
        </>
    )
}