class Cliente {
    #cpf
    constructor(nome, cpf, endereco) {
        this.nome = nome
        this.endereco = endereco
        this.telefones = new Set()
        this.#cpf = cpf
    }

    get obterCpf() { return this.#cpf }
    get obterNomeMaiusculo() { return this.nome.toUpperCase() }
    get obterNomeMinusculo() { return this.nome.toLowerCase() }

    get obterEnderecoMaiusculo() { return this.endereco.obterEnderecoCompleto.toUpperCase() }
    get obterEnderecoMinusculo() { return this.endereco.obterEnderecoCompleto.toLowerCase() }

    get obterEndereco() { return this.endereco }
    get obterTelefones() { return Array.from(this.telefones) }

    adicionarTelefone(telefone) {
        this.telefones.add(telefone)
    }
}

class Telefone {
    constructor(ddd, numero) {
        this.ddd = ddd
        this.numero = numero
    }

    get obterTelefone() { return `(${this.ddd}) ${this.numero}` }

    toString() { return this.obterTelefone }
}

class Endereco {
    constructor(estado, cidade, rua, numero) {
        this.estado = estado
        this.cidade = cidade
        this.rua = rua
        this.numero = numero
    }

    get obterEstadoMaiusculo() { return this.estado.toUpperCase() }
    get obterCidadeMaiusculo() { return this.cidade.toUpperCase() }
    get obterRuaMaiusculo() { return this.rua.toUpperCase() }
    get obterNumeroMaiusculo() { return String(this.numero).toUpperCase() }

    get obterEnderecoCompleto() { 
        return `${this.rua}, ${this.numero} - ${this.cidade}/${this.estado}` 
    }

    toString() { return this.obterEnderecoCompleto }
}

class Empresa {
    #cnpj
    constructor(razaoSocial, nomeFantasia, cnpj) {
        this.razaoSocial = razaoSocial
        this.nomeFantasia = nomeFantasia
        this.#cnpj = cnpj
        this.clientes = new Set()
        this.telefones = new Set()
    }

    get obterCnpj() { return this.#cnpj }
    get obterTelefones() { return Array.from(this.telefones) }

    adicionarTelefone(telefone) {
        this.telefones.add(telefone)
    }

    adicionarCliente(cliente) {
        this.clientes.add(cliente)
    }

    descricao() {
        let output = `Razão Social: ${this.razaoSocial}\nNome fantasia: ${this.nomeFantasia}\nCNPJ: ${this.#cnpj}\n-----------------\n`

        if (this.telefones.size > 0) {
            output += "Telefones da Empresa:\n"
            this.telefones.forEach(telefone => {
                output += `- ${telefone.obterTelefone}\n`
            })
            output += "-----------------\n"
        }

        output += "Clientes:\n\n"

        for (const cliente of this.clientes) {
            const tels = Array.from(cliente.telefones)
                .map(t => `- ${t.obterTelefone}`)
                .join('\n')
            
            output += `Nome: ${cliente.obterNomeMaiusculo}\n`
            output += `CPF: ${cliente.obterCpf}\n`
            output += `Endereço: ${cliente.obterEnderecoMaiusculo}\n`
            output += `Telefones:\n${tels}\n`
            output += "-----------------\n"
        }

        return output
    }

    toString() {
        return `${this.nomeFantasia} (${this.razaoSocial}) - CNPJ: ${this.#cnpj}`
    }
}


let empresa1 = new Empresa("ABB Ltda", "About Brazilian Business", "00.000.000/0001-00")
empresa1.adicionarTelefone(new Telefone("11", "4002-8922"))
empresa1.adicionarTelefone(new Telefone("11", "0800-123456"))

const cliente1 = new Cliente("João Silva", "023.321.456-78", new Endereco("SP", "São Paulo", "Rua A", 101))
cliente1.adicionarTelefone(new Telefone("11", "91234-5678"))
cliente1.adicionarTelefone(new Telefone("11", "98765-4321"))

const cliente2 = new Cliente("Joana Santos", "006.611.789-00", new Endereco("SP", "São Paulo", "Rua B", 102))
cliente2.adicionarTelefone(new Telefone("11", "92345-6789"))
cliente2.adicionarTelefone(new Telefone("11", "97654-3210"))

const cliente3 = new Cliente("Ana Costa", "221.119.888-33", new Endereco("SP", "São Paulo", "Rua C", 103))
cliente3.adicionarTelefone(new Telefone("11", "93456-7890"))
cliente3.adicionarTelefone(new Telefone("11", "96543-2109"))

const cliente4 = new Cliente("Bob Oliveira", "033.312.555-44", new Endereco("SP", "São Paulo", "Rua D", 104))
cliente4.adicionarTelefone(new Telefone("11", "94567-8901"))
cliente4.adicionarTelefone(new Telefone("11", "95432-1098"))

const cliente5 = new Cliente("Maria Pereira", "044.417.666-22", new Endereco("SP", "São Paulo", "Rua E", 105))
cliente5.adicionarTelefone(new Telefone("11", "95678-9012"))
cliente5.adicionarTelefone(new Telefone("11", "94321-0987"))

empresa1.adicionarCliente(cliente1)
empresa1.adicionarCliente(cliente2)
empresa1.adicionarCliente(cliente3)
empresa1.adicionarCliente(cliente4)
empresa1.adicionarCliente(cliente5)

console.log("=".repeat(50))
console.log(empresa1.descricao())
console.log("=".repeat(50))
