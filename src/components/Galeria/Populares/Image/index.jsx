import styled from "styled-components";
import PropTypes from "prop-types"; // Importar PropTypes

const Figure = styled.figure`
 
`;


const Imagen = ({ foto }) => {

    return (
        <Figure>
            <img src={foto.path} alt={foto.alt} />
        </Figure>
    );
};

// Validación de PropTypes
Imagen.propTypes = {
    foto: PropTypes.shape({
        id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
        path: PropTypes.string.isRequired,
        alt: PropTypes.string,
    }).isRequired,
    expandida: PropTypes.bool,
};

// Valores por defecto para props opcionales
Imagen.defaultProps = {
    expandida: false,
};

export default Imagen;