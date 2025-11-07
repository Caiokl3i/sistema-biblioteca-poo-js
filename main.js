import { Usuario, Livro, Biblioteca } from './models/index.js'
import EmprestimoService from './services/EmprestimoService.js'
import DevolucaoService from './services/DevolucaoService.js'

// Services
const emprestimo = new EmprestimoService()
const devolucao = new DevolucaoService()

// Livros
const domCasmurro = new Livro('Dom Casmurro', 'Machado de Assis', 1899)
const senhorAneis = new Livro('O Senhor dos Anéis', 'J.R.R. Tolkien', 1954)
const pequenoPrincipe = new Livro('O Pequeno Príncipe', 'Antoine de Saint-Exupéry', 1943)

// Usuários
const caio = new Usuario('Caio Victor Santos')
const matheus = new Usuario('Matheus Oliveira')
const ana = new Usuario('Ana Luiza')

// testes
emprestimo.realizarEmprestimo(caio, domCasmurro)
emprestimo.realizarEmprestimo(matheus, domCasmurro) // Livro indisponível
emprestimo.realizarEmprestimo(ana, senhorAneis)

console.log('==========================================================')

console.log(Biblioteca)
console.log(caio)
console.log(matheus)
console.log(ana)
console.log(domCasmurro)
console.log(pequenoPrincipe)

devolucao.realizarDevolucao(caio, domCasmurro)
devolucao.realizarDevolucao(ana, senhorAneis)

console.log('==========================================================')

console.log(caio)
console.log(ana)

