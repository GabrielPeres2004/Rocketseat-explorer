import { Container } from "./style";
import { FiX } from "react-icons/fi";

export function Error({title, isError = false, onClick}){

    return(
        <Container isError={isError}>
            <button 
                onClick={onClick}
            >
                <FiX />
            </button>
            <h3>
                {isError ? title : ""}
            </h3>
        </Container>
    )
}
