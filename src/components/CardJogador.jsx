import React from "react";
import "./CardJogador.css"
export default function CardJogador ({nome, posicao, time, avaliacao, imagem})

//importando CSS
{
//corpo do compoinetes  (tudo que for retornado aqui sera rederizado na tela)
return(
// elemento raiz do card (agrupando o cionteudo do jogador)
<article className="card-jogador">
    {/**cabeçalho do card */}
    <div className="cj-cabecalho">
    {/**imagem do jogador
     * src: texto alternativo
     * className: apara aoplicar estilo
    */}
    <imag src = {imagem} alt= {nome} className= "cj-imagem"/>
    {/**bloco de infos ao lado da imagem*/}
    <div className=" cj-info">
    {/**nome do jogador */}
        <h3 className="cj-nome">{nome}</h3>
        <span className="cj-etiqueta">{posicao}</span>
    </div>
    </div>
    {/** infos resumidas como time e avalição*/}
    <div className="cj-meta">
        <span><strong>Time:</strong>{time}</span>
        <span><strong>Avaliação:</strong>{avaliacao}</span>
 </div>
    
</article>
)
}