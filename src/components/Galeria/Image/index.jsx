import styled from "styled-components";
import BotonIcono from "../../BotonIcono";

const Figure = styled.figure`
  width: ${(props) => (props.$expandida ? "90%" : "460px")};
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
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    
    h3 {
      font-family: "GandhiSansBold";
      font-size: 1.25rem;
    }
    
    h4 {
      font-weight: 400;
      opacity: 0.8;
    }
    
    h3,
    h4 {
      margin: 0;
    }
  }

  @media (max-width: 768px) {
    width: ${(props) => (props.$expandida ? "95%" : "100%")};
    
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
`
const Imagen = ({foto, expandida=false}) => {
    return (
    <Figure>
        <img src={foto.path} alt={foto.alt} />
        <figcaption>
            <h3>{foto.titulo}</h3>
            <Pie>
                <h4>{foto.fuente}</h4>
                
                    <BotonIcono>
                        <img src="/iconos/favorito.png" alt="Icono de favorito"/>
                    </BotonIcono>{!expandida && <BotonIcono aria-hidden={expandida}><img src="/iconos/expandir.png" alt="Icono de expandir" /></BotonIcono>}
            </Pie>
        </figcaption>
    </Figure>)
}

export default Imagen;

