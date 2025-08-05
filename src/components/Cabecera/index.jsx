import styled from "styled-components"
import CampoTexto from "../CampoTexto"
import PropTypes from "prop-types";

const HeaderEstilizado = styled.header`
   padding: 60px 0;
   display: flex;
    justify-content: space-between;
    img{
        width: 212px;
    }
`

const Cabecera = ({ terminoDeBusqueda, setTerminoDeBusqueda }) => {
    return ( <HeaderEstilizado>
        <img src="img/logo.png" alt="Logo de Space App" />
        <CampoTexto 
        valor={terminoDeBusqueda}
        actualizarValor={setTerminoDeBusqueda} />
     
    </HeaderEstilizado>
     ) 
    
};
Cabecera.propTypes = {
    terminoDeBusqueda: PropTypes.string.isRequired,
    setTerminoDeBusqueda: PropTypes.func.isRequired,
};

export default Cabecera