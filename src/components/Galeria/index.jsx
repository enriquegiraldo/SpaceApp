import styled from "styled-components"
import Titulo from "../Titulo"
import Populares from "./Populares"
import Imagen from "./Image"
import Tags from "./Tags"
import PropTypes from "prop-types"

const GaleriaContainer = styled.div`
    display: flex;
    gap: 21px;
`
const SeccionFluida = styled.section`
    flex-grow: 1;
`
const ImagenesContainer = styled.section`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 24px;
`

const Galeria = ({ fotos = [], alSeleccionarFoto, alAltenerarFavorito }) => { 
    return (
        <>
            <Tags /> {/* componente  */}
            <GaleriaContainer> {/*style Componente*/}
                <SeccionFluida> {/*style Componente*/}
                    <Titulo>Navega por la galeria</Titulo> {/* Componente*/}
                    <ImagenesContainer> {/* style Componente */}
                        {fotos.map(foto => {
                            return <Imagen
                            alAltenerarFavorito={alAltenerarFavorito}
                                alSolicitarZoom={alSeleccionarFoto}
                                key={foto.id}
                                foto={foto}
                                expandida={false} />
                        })}

                    </ImagenesContainer>
                </SeccionFluida> {/*style Componente*/}
                <Populares /> {/* componente  */}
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

  alSeleccionarFoto: PropTypes.func.isRequired
};

export default Galeria;
