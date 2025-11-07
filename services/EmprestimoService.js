export default class EmprestimoService {
    
    realizarEmprestimo(usuario, livro) {
        if (livro.disponivel === false) {
            console.log('Livro indisponível')
            return
        }
        
        usuario.emprestimosAtivos.push(livro)
        livro.disponivel = false

    }
}
