import {  List,ListItem,ButtonGroup,Button, Box, Card, Grid,Typography, LinearProgress, Divider, Paper, Chip,
} from '@mui/material';
export default function CardUs({bol,bod,cap,ico,lab}){
    return(
        <>
           <Card  sx={{ p: 2, backgroundColor: '#f5faff' }} className='lis'>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                  <Box display="flex" alignItems="center" gap={1}>
                   {ico}
                    <Typography variant="subtitle1" fontWeight="bold"> {bol} 
                    <Chip label={lab} color="primary" size="small"style={{marginRight:"10px" }} /></Typography>
                  </Box> 
                </Box>
                <Typography variant="body2">
                  {bod}
                </Typography>
                <Typography variant="caption" color="text.secondary" display="block" mt={1}>
                {cap}
                </Typography>
              </Card> 
        </>
    )
}