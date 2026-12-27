import { Container, Links, Content } from "./styles"

import { Header } from "../../Components/Header"
import { Section } from "../../Components/Section"
import { Button } from "../../Components/Button"
import { Tag } from "../../Components/Tags"
import { ButtonText } from "../../Components/ButtonText"

import { api } from "../../services/api"
import { useEffect, useState} from "react"
import { useParams, useNavigate } from "react-router-dom"

export function Details(){
  const [ data, setData] = useState(null)

  const params = useParams()
  const navigate = useNavigate();

  function handleBack(){
    navigate(-1)
  }

  async function deleteNote(){
    const confirm = window.confirm("Você realmente deseja excluir a nota?")

    if(confirm){
      await api.delete(`/notes/${params.id}`)
      alert("Sua nota foi excluida com sucesso")
      handleBack()
    }
  }

  useEffect(() => {
    async function fetchNote(){
      const response = await api.get(`/notes/${params.id}`)
      setData(response.data)
    }

    fetchNote()
  }, []) 
 

  return (
    <Container>
      <Header/>


      {
        data &&
        <main>
        <Content>

          <ButtonText 
          title="Excluir a nota"
          onClick={deleteNote}
          />

          <h1>
            {data.title}
          </h1>

          <p>
            {data.description}
          </p>
          
          
          {
            data.links &&
            <Section title="Links úteis ">
              <Links>
              { 
                data.links.map(link => (
                  <li key={String(link.id)}>

                    <a href={link.url} target="_blank">
                     {link.url}
                    </a>

                  </li>

                ))
              }

              </Links>
            

            </Section>
          }
          
          {
            data.tags &&
            <Section title="Marcadores">
              {
                data.tags.map(tag => (
                 <Tag key={tag.id} title={tag.name}/>
                ))
                
              }

          </Section> 
          }

          <Button 
          title="Voltar"
          onClick={handleBack}
          />

        </Content>
      </main>

      }

  </Container>

      

  )
}