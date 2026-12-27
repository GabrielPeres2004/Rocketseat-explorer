import styled from "styled-components";

export const Container = styled.div`
  width: 250px;
  height: 100px; /* Ajuste a altura para melhor se adequar à mensagem */
  border-radius: 8px;

  position: fixed;
  top: 15px;
  right: 10px;
  padding: 5px ;

  transform: ${({ isError }) => (isError ? 'translateX(0%)' : 'translateX(120%)')};
  
  background-color: white;

  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;

  transition: transform 1s ease-in-out;

  button{
    background: none;
    border: none;
    position: absolute;
    top: 8px;
    right: 10px;
  }

  h3 {
    font-size: 18px;
    color: black;
  }
`;
