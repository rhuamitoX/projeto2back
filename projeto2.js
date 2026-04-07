
function criarArquivo(dados){
    const livrosJSON = JSON.stringify(dados)
    const fs = require('fs');
    fs.writeFileSync("manga.json", livrosJSON);
}

//criarArquivo(mangas)
let arquivo
function lerArquivo(){
    arquivo = require("./manga.json")
}
lerArquivo()

function mostrarLivros(lista){
    console.log("##### ESTOQUE DE MANGAS #####")
    lista.forEach((manga) => {
        console.log(manga.titulo + " - " + 
                    manga.autor + " Ano:" + 
                    manga.ano + " Páginas:" +
                    manga.paginas + " Preço: R$ "+
                    manga.preco.toFixed(2).replaceAll(".",","))
    })
}
mostrarLivros(arquivo)
let livrosFiltrados = arquivo.filter((livro) => livro.preco > 28)
console.log("########## MANGAS FILTRADOS #######################")
mostrarLivros(livrosFiltrados)

let livrosDesconto = arquivo.map((livro) => {
    return {...livro, preco: livro.preco * 0.9}
})
console.log("########## MANGAS COM DESCONTO #######################")
mostrarLivros(livrosDesconto)