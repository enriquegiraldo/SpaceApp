// ModalZoom.jsx (o donde tengas definido tu componente ModalZoom)
import styled from "styled-components";
import Imagen from "../Galeria/Image";
import BotonIcono from "../BotonIcono";

const Overlay = styled.div`
  background-color: rgba(0, 0, 0, 0.7);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000; /* Asegúrate de que el overlay esté por encima de otros elementos */
`;

const DialogEstilizado = styled.dialog`
  position: fixed; /* Cambia a fixed para que el diálogo se posicione correctamente sobre todo */
  top: 50%; /* Centra verticalmente */
  left: 50%; /* Centra horizontalmente */
  transform: translate(-50%, -50%); /* Ajusta el centrado */
  background: transparent;
  padding: 0;
  border: 0;
  width: 1156px;
  max-width: 90vw; /* Ajusta el ancho máximo para pantallas más pequeñas */
  display: flex;
  justify-content: center;
  z-index: 1001; /* El diálogo debe estar por encima del overlay */

  form {
    button {
      position: relative;
      top: 20px;
      right: 60px;
      /* Considera ajustar estas posiciones si el diseño se rompe en móviles */
      /* O haz que el botón de cerrar sea parte del componente Imagen cuando expandida es true */
    }
  }

  /* Importante para el comportamiento nativo del dialog */
  &::backdrop {
    background-color: transparent; /* El overlay ya maneja el fondo oscuro */
  }
`;

const ModalZoom = ({ foto, alCerrar, alAltenerarFavorito}) => {
  return (
    <>
      {foto && (
        <>
          {/* Añade el onClick al Overlay */}
          <Overlay onClick={alCerrar} />
          {/* Asegúrate de que DialogEstilizado sea un verdadero elemento <dialog> */}
          <DialogEstilizado open={!!foto} onClose={alCerrar}>
            <Imagen foto={foto} expandida={true} alAltenerarFavorito={alAltenerarFavorito}/>
            <form method="dialog">
              <BotonIcono formMethod="dialog">
                <img src="/iconos/cerrar.png" alt="Icono de cerrar" />
              </BotonIcono>
            </form>
          </DialogEstilizado>
        </>
      )}
    </>
  );
};

export default ModalZoom;