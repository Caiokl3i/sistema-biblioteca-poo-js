export default class Biblioteca {
    static livros = []
    static usuarios = []

    static adicionarLivro(livro) {
        this.livros.push(livro)
    }

    static adicionarUsuario(usuario) {
        this.usuarios.push(usuario)
    }
}