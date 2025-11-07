import Biblioteca from "./Biblioteca"

export default class Usuario {
    static matriculaContador = 0

    constructor(nome){
        this.matricula = Usuario.gerarMatricula()
        this.nome = nome
        this.emprestimos = []

        Biblioteca.adicionarUsuario(this)
    }

    static gerarMatricula() {
            return this.matriculaContador += 1
        }
}