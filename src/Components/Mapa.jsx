import { MapContainer, TileLayer, GeoJSON } from "react-leaflet";
import { useEffect, useState } from "react";

function Mapa(){

const [regiones,setRegiones] = useState([]);

useEffect(()=>{

fetch("http://127.0.0.1:5000/api/regiones")
.then(res=>res.json())
.then(data=>{

const geo = data.map(r => ({
    type:"Feature",
    properties:{nombre:r.nombre},
    geometry: JSON.parse(r.geojson)
}));

setRegiones(geo);

});

},[]);

return(

<MapContainer
center={[21.152,-101.711]}
zoom={12}
style={{height:"600px",width:"100%"}}
>

<TileLayer
url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
/>

{regiones.map((r,i)=>(
<GeoJSON key={i} data={r}/>
))}

</MapContainer>

)

}

export default Mapa