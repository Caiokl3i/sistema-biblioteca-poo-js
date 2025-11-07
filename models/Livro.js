import { Biblioteca } from "./index.js"

export default class Livro {
    constructor(titulo, autor, anoPublicacao) {
        this.titulo = titulo
        this.autor = autor
        this.anoPublicacao = anoPublicacao
        this.disponivel = true
        
        Biblioteca.adicionarLivro(this)
    }
}