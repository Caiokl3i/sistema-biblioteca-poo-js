export default class Usuario {
    #matriculaContador = 1
    constructor(nome){
        this.matricula = this.#matriculaContador
        this.nome = nome
        this.emprestimos = []
    }
}