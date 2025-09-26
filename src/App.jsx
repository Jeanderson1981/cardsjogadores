import React from "react";
// importando os componentes criados
import CardJogador from "./components/CardJogador";
//import Fallen from " /src/components/fallen.jpg"
import Titulo from "./components/Titulo";
// funçao principal do APP
export default function App (){

  //  aqui dados dos jogadores
const jogadores = [
{
  id: 1,
  nome: "Fallen",
  posição: "IGL",
  time: "Fúria",
  avaliaço: 10,
  Imagem: "https//forbes.com.br/wp-content/uploads/2019/01/fallen-768x509.jpg"
},
  {
  id: 2,
  nome: "Arthur",
  posição: "IGL",
  time: "Gremio",
  avaliaço: 8,
  Imagem: "https//s2-ge.glbimg.com/lbJ6fjn_qr_JKJWmPn5wU0YSU9w=/0x0:500x383/984x0/smart/filters:strip_icc()/s.glbimg.com/es/ge/f/original/2017/11/16/arthur500.jpg"

}

]
return(
  <main 
  style={{
    display: "flex",
    gap: "20px", //espaço entre os cards
    justifyContent: "center", // centraliza os cards
    marginTop : "50px",// espaço superior
    flexWrap: "wrap"// permite a quebra de linha se a tela for pequena 

  }}
>
{/**componetnte de titulo */}
<div style={{width: "100%"}}>

    <Titulo texto= "Lista de Jogadores"/>
</div>
{/**percorre o array de jgdores com .map*/}
{/**para cada jgdor cria um Jardjogador*/}
{
  jogadores.map ((j) => (
    //key é necessario para o React identificar cada item da lista
    // {...i} espaalhar as proppiedasdes (nome, posicao etc..)

    <CardJogador key={jogadores.id}{...j}/>
  ))
  }
  
</main>

)

}
