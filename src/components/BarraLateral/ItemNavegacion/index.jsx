import styled from "styled-components";
import PropTypes from 'prop-types';

const ItemListaEstilizado = styled.li`
    font-size: 24px;
    margin-bottom: 30px;
    line-height: 28px;
    display: flex;
    align-items: center;
    gap: 16px;
    cursor: pointer;
    transition: all 0.3s ease;
    
    &:hover {
        color: #7B78E5;
        transform: translateX(5px);
    }
    
    color: ${props => props.$activo ? "#7B78E5" : "#D9D9D9"};
    font-family: ${props => props.$activo ? "GandhiSansBold" : "GandhiSansRegular"};
`;

const ItemNavegacion = ({ children, iconoActivo, iconoInactivo, activo = false }) => {
    return (
        <ItemListaEstilizado $activo={activo}>
            <img 
                src={activo ? iconoActivo : iconoInactivo} 
                alt={activo ? "Ícono activo" : "Ícono inactivo"} 
            />
            {children}
        </ItemListaEstilizado>
    );
};

ItemNavegacion.propTypes = {
    children: PropTypes.oneOfType([
        PropTypes.arrayOf(PropTypes.node),
        PropTypes.node
    ]).isRequired,
    iconoActivo: PropTypes.string.isRequired,
    iconoInactivo: PropTypes.string.isRequired,
    activo: PropTypes.bool
};

ItemNavegacion.defaultProps = {
    activo: false
};

export default ItemNavegacion;