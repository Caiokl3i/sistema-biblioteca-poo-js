import { Biblioteca } from "./index.js"

export default class Usuario {
    static matriculaContador = 0

    constructor(nome){
        this.matricula = Usuario.gerarMatricula()
        this.nome = nome
        this.emprestimosAtivos = []

        Biblioteca.adicionarUsuario(this)
    }

    static gerarMatricula() {
            return this.matriculaContador += 1
        }
}