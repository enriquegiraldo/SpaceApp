import styled from "styled-components";
// import Imagen from "./Image";
import Titulo from "../../Titulo"
import fotos from "./fotos-populares.json"
import PropTypes from 'prop-types';

const ColumnaFotos = styled.section`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;
const Imagen = styled.img`
  max-width: 200px;
  border-radius: 20px;
  `
const Boton = styled.button`
  background: transparent; /* Fondo transparente */
  color:#fff;
  border: 2px solid #7B78E5;
  padding: 10px 20px;
 font-size: 20px;
 border-radius: 10px;
 cursor: pointer;
 width: 100%;
 margin-top: 16px; /* Espacio arriba del botón */
`

const Populares = () => {
  return (
    <section>
      <Titulo $align="center">Populares</Titulo>
      <ColumnaFotos>
        {fotos.map(foto => <Imagen key={foto.id} src={foto.path} alt={foto.alt} />)}
      </ColumnaFotos>
      <Boton>Ver Más</Boton>
    </section>
  )
};

Populares.propTypes = {
  popular: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string.isRequired,
    titulo: PropTypes.string.isRequired,
    fonte: PropTypes.string.isRequired,
    path: PropTypes.string.isRequired,
  }))
};

export default Populares;





