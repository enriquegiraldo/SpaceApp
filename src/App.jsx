//App.jsx
import styled from "styled-components";
import GlobalStyles from "./components/GlobalStyles";
import Cabecera from "./components/Cabecera";
import BarraLateral from "./components/BarraLateral";
import Banner from "./components/Banner";
import banner from "./assets/banner.png";
import Galeria from "./components/Galeria";
import fotos from "./fotos.json";
import tags from "./components/Galeria/Tags/tags.json";
import { useState, useEffect } from "react";
import ModalZoom from "./components/ModalZoom";
import Pie from "./components/Pie"

const FondoGradiente = styled.div`
  background: linear-gradient(
    175deg, 
    #041833 4.16%, 
    #04244F 48%, 
    #154580 96.76%
  );
  width: 100%;
  min-height: 100vh;
  padding: 24px 0;
`;
const AppContainer = styled.div`
  width: 100%;
  max-width: 2440px; /* Máximo ancho para pantallas grandes */
  margin: 0 auto;
  padding: 0 16px;
  box-sizing: border-box;

  @media (max-width: 768px) {
    padding: 0 8px;
  }
`;
const MainContainer = styled.main`
  display: flex;

  gap: 24px;
  margin-top: 32px;

  @media (max-width: 1024px) {
    flex-direction: column;
    gap: 32px;
  }
`;
const ContenidoGaleria = styled.section`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  width: 100%;
`;

const App = () => {
  const [fotosDeGaleria, setFotosDeGaleria] = useState(fotos);
  const [fotoSeleccionada, setFotoSeleccionada] = useState(null);
  const [terminoDeBusqueda, setTerminoDeBusqueda] = useState("");
  const [tagSeleccionado, setTagSeleccionado] = useState(0);
  const [imagenesFiltradas, setImagenesFiltradas] = useState([]);

  useEffect(
    

    () => {
      const filtradas = fotos.filter(img => {
        const conincideTexto = img.titulo.toLowerCase().includes(terminoDeBusqueda.toLowerCase());
        const coincideTag = tagSeleccionado === 0 || img.tagId === tagSeleccionado;
        return conincideTexto && coincideTag;

        
      });
      setImagenesFiltradas(filtradas);
    },
    [terminoDeBusqueda, tagSeleccionado]
  );


  const alAltenerarFavorito = (foto) => {
    if (foto.id === fotoSeleccionada?.id) {
      setFotoSeleccionada({
        ...fotoSeleccionada,
        favorita: !foto.favorita
      })
    }
    setFotosDeGaleria(fotosDeGaleria.map(fotoDeGaleria => {
      return {
        ...fotoDeGaleria,
        favorita: fotoDeGaleria.id === foto.id ? !foto.favorita : fotoDeGaleria.favorita
      }
    }))

  }

  return (
    <>
      
    
      <FondoGradiente>
        <GlobalStyles />
        <AppContainer>
          <Cabecera terminoDeBusqueda={terminoDeBusqueda} setTerminoDeBusqueda={setTerminoDeBusqueda} />
          <MainContainer>
            <BarraLateral />git 
            <ContenidoGaleria>
              <Banner
                texto="La galería más completa del espacio"
                backgroundImage={banner}
              />
              <Galeria 
                fotos={imagenesFiltradas.length > 0 ? imagenesFiltradas : fotosDeGaleria}
                alSeleccionarFoto={foto => setFotoSeleccionada(foto)}
                alAltenerarFavorito={alAltenerarFavorito}
                imagenes={imagenesFiltradas.length > 0 ? imagenesFiltradas : fotos}
                tags={tags}
                tagSeleccionado={tagSeleccionado}
                setTagSeleccionado={setTagSeleccionado} />
            </ContenidoGaleria>
          </MainContainer>
        </AppContainer>
        <ModalZoom foto={fotoSeleccionada} alCerrar={() => setFotoSeleccionada(null)} alAltenerarFavorito={alAltenerarFavorito} />
        <Pie />
      </FondoGradiente>
    </>
  );
};

export default App;



