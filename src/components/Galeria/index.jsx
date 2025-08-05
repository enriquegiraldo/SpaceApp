//Galeria/index.jsx
import styled from "styled-components";
import Titulo from "../Titulo";
import Populares from "./Populares";
import Imagen from "./Image";
import Tags from "./Tags";
import PropTypes from "prop-types";

const GaleriaContainer = styled.div`
  display: flex;
  gap: 21px;
`;
const SeccionFluida = styled.section`
  flex-grow: 1;
`;
const ImagenesContainer = styled.section`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
`;

const Galeria = ({fotos = [],alSeleccionarFoto,alAltenerarFavorito,tags,tagSeleccionado,setTagSeleccionado}) => {
  return (
    <>
    
    {" "} 
    <GaleriaContainer>
  <SeccionFluida>
    <Tags
      tags={tags}
      tagSeleccionado={tagSeleccionado}
      setTagSeleccionado={setTagSeleccionado}
    />
    <Titulo>Navega por la galería</Titulo>
    <ImagenesContainer>
      {fotos.map((foto) => (
        <Imagen
          alAltenerarFavorito={alAltenerarFavorito}
          alSolicitarZoom={alSeleccionarFoto}
          key={foto.id}
          foto={foto}
          expandida={false}
        />
      ))}
    </ImagenesContainer>
  </SeccionFluida>

  <Populares />
</GaleriaContainer>

      
    </>
  );
};

// Validación de PropTypes
Galeria.propTypes = {
  fotos: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      titulo: PropTypes.string.isRequired,
      fuente: PropTypes.string.isRequired,
      path: PropTypes.string.isRequired,
      tagId: PropTypes.number.isRequired
    })
  ).isRequired,

  alSeleccionarFoto: PropTypes.func.isRequired,
  imagenes: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      titulo: PropTypes.string.isRequired,
      fuente: PropTypes.string.isRequired,
      path: PropTypes.string.isRequired,
      tagId: PropTypes.number.isRequired
    })
  ).isRequired,
  tags: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      nombre: PropTypes.string.isRequired
    })
  ).isRequired,
  tagSeleccionado: PropTypes.number.isRequired,
  setTagSeleccionado: PropTypes.func.isRequired,
  alAltenerarFavorito: PropTypes.func.isRequired,
};

export default Galeria;

//
