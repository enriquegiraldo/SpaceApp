import styled from "styled-components";
import BotonIcono from "../../BotonIcono";
import PropTypes from "prop-types"; // Importar PropTypes

const Figure = styled.figure`
  width: ${props => (props.$expandida ? "90%" : "460px")};
  max-width: 100%;
  margin: 0 0 2rem 0;
  display: flex;
  flex-direction: column;
  transition: width 0.3s ease-in-out;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);

  & > img {
    max-width: 100%;
    height: auto;
    border-radius: 20px 20px 0 0;
    aspect-ratio: 16/9;
    object-fit: cover;
  }

  figcaption {
    background-color: #001634;
    border-radius: 0px 0px 20px 20px;
    color: white;
    box-sizing: border-box;
    padding: 12px;
    display: flex;
    flex-direction: column;


    h3 {
      font-family: "GandhiSansBold";
      font-size: 1.25rem;
    }

    h4 {
      flex-grow: 1;
      font-weight: 400;
      opacity: 0.8;
    }

    h3,
    h4 {
      margin: 0;
      font-size: 1rem;
    }
  }

  @media (max-width: 768px) {
    width: ${props => (props.$expandida ? "95%" : "100%")};

    figcaption {
      padding: 12px;

      h3 {
        font-size: 1.1rem;
      }
    }
  }
`;

const Pie = styled.footer`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const IconosContainer = styled.div`
  display: flex;
  gap: 8px;
`;

const Imagen = ({ foto, expandida = false, alSolicitarZoom, alAltenerarFavorito }) => {//los archivos los datos que estan entre ({ foto, expandida = false, alSolicitarZoom, alAltenerarFavorito }) osea: foto ,expandida false, alAlternarFavorita cumplen la misma funcion en html que    <CampoTextoEstilizado type="search" placeholder="¿Qué estás buscando?"/> por ejemplo aqui type="" y placeholder=""

const iconoFavorito = foto.favorita ? "/iconos/favorito-activo.png" : "/iconos/favorito.png"
  return (
    <Figure $expandida={expandida}>
      {" "}{/* Pasar la prop $expandida */}
      <img src={foto.path} alt={foto.alt || foto.titulo} />
      <figcaption>
        <h3>{foto.titulo}</h3>
        <Pie>
          <h4>{foto.fuente}</h4>
          <IconosContainer>
            <BotonIcono onClick={()=>alAltenerarFavorito(foto)}>
              <img src={iconoFavorito} />
            </BotonIcono>
            {!expandida && (
              <BotonIcono aria-hidden={expandida} onClick={()=>alSolicitarZoom(foto)}>
                <img src="/iconos/expandir.png" alt="Icono de expandir" />
              </BotonIcono>
            )}
          </IconosContainer>
        </Pie>
      </figcaption>
    </Figure>
  );
};

// Validación de PropTypes
Imagen.propTypes = {
  foto: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    path: PropTypes.string.isRequired,
    alt: PropTypes.string,
    titulo: PropTypes.string.isRequired,
    fuente: PropTypes.string.isRequired,
    tagId: PropTypes.number.isRequired,
  }).isRequired,
  expandida: PropTypes.bool,
};

// Valores por defecto para props opcionales
Imagen.defaultProps = {
  expandida: false,
};

export default Imagen;

