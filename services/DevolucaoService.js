export default class DevolucaoService {
    realizarDevolucao(usuario, livro) {
        if (usuario.emprestimosAtivos.length == 0) {
            console.log('Nenhum emprestimo ativo')
            return
        }

        if (livro.disponivel) {
            console.log('Esse livro não está emprestado')
            return
        }

        livro.disponivel = true
        usuario.emprestimosAtivos = usuario.emprestimosAtivos.filter(item => item !== livro)
    }
}