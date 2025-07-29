import styled from "styled-components";
import ItemNavegacion from "./ItemNavegacion";

const BarraLateralContainer = styled.aside`
    width: 240px; /* Ancho fijo */
    position: sticky;
    top: 100px;
    height: fit-content;
    
    @media (max-width: 1024px) {
        width: 100%;
        position: relative;
        top: 0;
    }
`;

const ListaEstilizada = styled.ul`
    margin: 0;
    padding: 0;
    list-style: none;
`;

const BarraLateral = () => {
    return (
        <BarraLateralContainer>
            <nav>
                <ListaEstilizada>
                    <ItemNavegacion 
                        iconoActivo="/iconos/home-activo.png" 
                        iconoInactivo="/iconos/home-inactivo.png" 
                        activo
                    >
                        Inicio
                    </ItemNavegacion>
                    
                    <ItemNavegacion 
                        iconoActivo="/iconos/mas-vistas-activo.png" 
                        iconoInactivo="/iconos/mas-vistas-inactivo.png"
                    >
                        Más visitados
                    </ItemNavegacion>
                    
                    <ItemNavegacion 
                        iconoActivo="/iconos/me-gusta-activo.png" 
                        iconoInactivo="/iconos/me-gusta-inactivo.png"
                    >
                        Más Me Gusta
                    </ItemNavegacion>
                    
                    <ItemNavegacion 
                        iconoActivo="/iconos/nuevas-activo.png" 
                        iconoInactivo="/iconos/nuevas-inactivo.png"
                    >
                        Nuevas
                    </ItemNavegacion>
                    
                    <ItemNavegacion 
                        iconoActivo="/iconos/sorprendeme-activo.png" 
                        iconoInactivo="/iconos/sorprendeme-inactivo.png"
                    >
                        Sorpréndame
                    </ItemNavegacion>
                </ListaEstilizada>
            </nav>
        </BarraLateralContainer>
    );
};

export default BarraLateral;