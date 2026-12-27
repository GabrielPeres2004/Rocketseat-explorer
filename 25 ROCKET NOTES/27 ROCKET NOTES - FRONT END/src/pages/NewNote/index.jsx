import { Container, Form } from "./style";

import { Header } from "../../Components/Header";
import { Section } from "../../Components/Section";
import { Input } from "../../Components/Input";
import { TextArea } from "../../Components/TextArea";
import { NoteItem } from "../../Components/NoteItem";
import { Button } from '../../Components/Button'
import { ButtonText } from "../../Components/ButtonText";

import { useState } from "react";
import { api } from "../../services/api";
import { useNavigate } from "react-router-dom";

import { FiLoader } from "react-icons/fi";



export function NewNote(){


    const navigate = useNavigate()

    const [ links, setLinks] = useState([])
    const [ newLink, setNewLink] = useState("")

    const [ tags, setTags] = useState([])
    const [ newTag, setNewTag] = useState("")

    const [ title, setTitle] = useState("")
    const [ description, setDescription] = useState("")

    const [ isLoader, setIsLoader] = useState(false)


    function handleAddLink(){
        setLinks(prevState => [...prevState, newLink])
        setNewLink("")      
    }

    function handleRemoveLink(deleted) {
        setLinks(prevState => prevState.filter(link => link !== deleted));
    }

    function handleAddTag(){
        setTags(prevState => [...prevState, newTag])
        setNewTag("")
    }

    function handleRemoveTag(deleted) {
        setTags(prevState => prevState.filter(tag => tag !== deleted));
    }

    async function handleNewNote() {

        if (!title) {
            return alert("Por favor insira um título")
        }
        
        if(links.length === 0){
            return alert("Por favor insira um link")
        }
        
        if (tags.length === 0) {
            return alert("Por favor insira uma tag")
        }
     
        if(newLink) {
            return alert("Você deixou um link no campo para adicionar, mas não clicou em adicionar. Clique para adicionar ou deixe o campo vazio.")               
        }
        
        if(newTag) {
            return alert("Você deixou uma tag no campo para adicionar, mas não clicou em adicionar. Clique para adicionar ou deixe o campo vazio.");
        }

        
        await api.post("/notes", {
            title,
            description,
            tags,
            links
        });
        
        alert("Nota criada com sucesso!");
            
        navigate(-1);

    }

    function handleBack(){
        navigate(-1)
    }

    return(
        <Container>
            <Header/>


            <main>
                <Form>
                    <header>
                        <h1>Criar nota</h1>
                        <ButtonText 
                        title="Voltar"
                        onClick={handleBack}
                        />
                    </header>

                


                    <Input placeholder="Titúlo" type="text" onChange={e => setTitle(e.target.value)} />

                    <TextArea placeholder="Observações" onChange={e => setDescription(e.target.value)} ></TextArea>


                    <Section title="Links úteis">
                         {
                            links.map((link, index) => (
                                <NoteItem  
                                    key={String(index)}
                                    value={link}
                                    onClick={() => handleRemoveLink(link) }
                                />
                            ))
                        }
                        <NoteItem 
                            isNew 
                            placeholder="Novo link"
                            value={newLink}
                            onChange={e => setNewLink(e.target.value)}
                            onClick={handleAddLink}
                        />
                        
                    </Section>

                    <Section title="Marcadores">
                        <div className="tags">

                            {
                                tags.map((tag, index) => (
                                    <NoteItem
                                        key={String(index)}
                                        value={tag}
                                        onClick={() =>  handleRemoveTag(tag) }
                                        />
                                    ))
                            }

                            <NoteItem 
                                isNew 
                                placeholder="Nova tag"
                                onChange={e => setNewTag(e.target.value)}
                                value={newTag}
                                onClick={handleAddTag}
                                />
                            
                        </div>
                    </Section>
                    
                    <Button 
                    title="Salvar" 
                    loading={isLoader}
                    onClick={handleNewNote}
                    >
            
                    </Button>
                </Form>
            </main>

        </Container>
)
}


