import Mapa from "../Components/Mapa";
import Sidebar from "../Components/SliderBar";

function Dashboard(){

  return (

    <div style={{display:"flex"}}>

      {/* SIDEBAR */}
      <Sidebar />

      {/* CONTENIDO */}
      <div style={{
        marginLeft:"260px",
        width:"100%",
        padding:"20px",
        background:"#f4f6f9",
        minHeight:"100vh"
      }}>

        <h1 style={{marginBottom:"10px"}}>Panel principal</h1>

        <h2 style={{marginBottom:"20px"}}>Mapa de Regiones</h2>

        <div style={{
          background:"#fff",
          borderRadius:"10px",
          padding:"15px",
          boxShadow:"0px 4px 10px rgba(0,0,0,0.1)"
        }}>

          <Mapa />

        </div>

      </div>

    </div>

  )

}

export default Dashboard;