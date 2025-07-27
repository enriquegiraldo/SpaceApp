import styled from "styled-components"
import Titulo from "../Titulo"
import Populares from "./Populares"
import Imagen from "./Image"
import Tags from "./Tags"

const GaleriaContainer = styled.div`
    display: flex;
`
const SeccionFluida = styled.section`
    flex-grow: 1;
`
const ImagenesContainer = styled.section`
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 24px;
`

const Galeria = ({ fotos = [] }) => {
    return (
        <>
            <Tags />
            <GaleriaContainer>
                <SeccionFluida>
                    <Titulo>Navega por la galeria</Titulo>
                    <ImagenesContainer>
                        {fotos.map(foto => {
                            return <Imagen key={foto.id} foto={foto} expandida={false} />
                        })}

                    </ImagenesContainer>
                </SeccionFluida>
                <Populares />
            </GaleriaContainer>
        </>
    )
}

export default Galeria;
