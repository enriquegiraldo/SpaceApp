//Tags/index.jsx
import styled from "styled-components"
import PropTypes from "prop-types";

const TagsContainer = styled.section`
    display: flex;
    align-items: center;
    gap: 64px;
    margin-top: 56px;
`;
const TagTitulo = styled.h3`
    color: #D9D9D9;
    font-size: 24px;
    margin: 0;    
`;
const Tag = styled.button`
    font-size: 24px;
    color: #FFFFFF;
    background: rgba(217, 217, 217, 0.3);
    border-radius: 10px;
    cursor: pointer;
    transition: background-color 0.3s ease;
    padding: 12px;
    box-sizing: border-box;
    border: 2px solid transparent;
    &:hover {
      border-color: #C98CF1;
  }
`;
const Div = styled.div`

    display: flex;
    gap: 24px;
    justify-content: end;
`;
const Tags = ({ tags, tagSeleccionado, setTagSeleccionado }) => {
    return (
        <TagsContainer>
            <TagTitulo>Buscar por tags:</TagTitulo>
            <Div>
                
             {tags.map((tag) => (
                 <Tag
                 key={tag.id}
                 onClick={() => setTagSeleccionado(tag.id)}
                 style={{
                     backgroundColor: tagSeleccionado === tag.id ? "#C98CF1" : "",
                    }}
                    >
            {tag.titulo}
          </Tag>
        ))}
        </Div>
      
        </TagsContainer>
    )
};
Tags.propTypes = {
    tags: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.number.isRequired,
            titulo: PropTypes.string.isRequired,
        })
    ).isRequired,
    tagSeleccionado: PropTypes.number.isRequired,
    setTagSeleccionado: PropTypes.func.isRequired,
};
Tags.defaultProps = {
    tags: [],
    tagSeleccionado: 0,
    setTagSeleccionado: () => {},
};



export default Tags;
//