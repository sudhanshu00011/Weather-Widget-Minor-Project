import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import BeachAccessIcon from '@mui/icons-material/BeachAccess';
import "./InfoBox.css"
import { orange } from '@mui/material/colors';

export default function InfoBox({info}) {
  let HOT_URL = "https://media.istockphoto.com/id/1332108668/photo/heatwave-with-warm-thermometer-and-fire-global-warming-and-extreme-climate-environment.webp?a=1&b=1&s=612x612&w=0&k=20&c=TD95uCJmBIrWzvqYSoG5v1bb0gbaUXof4RN8xWop_qg="
  let COLD_URL = "https://images.unsplash.com/photo-1612208695882-02f2322b7fee?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29sZCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";
  let RAINY_URL = "https://media.istockphoto.com/id/1257951336/photo/transparent-umbrella-under-rain-against-water-drops-splash-background-rainy-weather-concept.webp?a=1&b=1&s=612x612&w=0&k=20&c=sw_CRZcGopaGHDWqtT1M8y64k5uCcq-nro55Bw3YzyQ=";
  return (
    <div className='InfoBox'>
      <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            component="img"
            alt="green iguana"
            height="180"
            image={info.humidity > 65 ? RAINY_URL : info.temp > 20 ? HOT_URL : COLD_URL}
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div" style={{display: "flex", alignContent: "baseline", alignItems: "center", justifyContent: "center"}}>
              {info.city}{info.humidity > 65 ? <BeachAccessIcon fontSize="large" color='primary' /> : info.temp > 20 ? <LocalFireDepartmentIcon fontSize="large" sx={{ color: orange[700] }} /> : <AcUnitIcon fontSize="large" color='primary' />}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
              <p>Temperature = {info.temp}&deg;C</p>
              <p>Humidity = {info.humidity}</p>
              <p>Min Temp = {info.tempMin}&deg;C</p>
              <p>Max Temp = {info.tempMax}&deg;C</p>
              <p>The weather can be described as <i>{info.weather}</i> and feels like{info.feels_like}&deg;C</p>
            </Typography>
          </CardContent>
      </Card>
    </div>
  )
}