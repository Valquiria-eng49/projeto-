import * as readline from "readline-sync";


interface Usuario {
    nome: string;
    email: string;
    idade: number;
    status: boolean;
}


let listaDeUsuarios: Usuario[] = [];


function cadastrarUsuario(usuario: Usuario): void {
    listaDeUsuarios.push(usuario);
    console.log(`✅ Usuário "${usuario.nome}" cadastrado com sucesso!`);
}


function listarUsuarios(): void {
    console.log("\n📋 Lista de Usuários:");
    listaDeUsuarios.forEach((usuario, index) => {
        console.log(`\n#${index + 1}`);
        console.log(`Nome: ${usuario.nome}`);
        console.log(`Email: ${usuario.email}`);
        console.log(`Idade: ${usuario.idade}`);
        console.log(`Status: ${usuario.status ? "Ativo" : "Inativo"}`);
    });
}


console.log("=== Sistema de Cadastro de Usuários ===");

let continuar = true;

while (continuar) {
    let nome = readline.question("Digite o nome: ");
    let email = readline.question("Digite o email: ");
    let idade = parseInt(readline.question("Digite a idade: "));
    let statusInput = readline.question("Usuario ativo? (s/n): ").toLowerCase();
    let status = statusInput === "s";

    cadastrarUsuario({ nome, email, idade, status });

    let opcao = readline.question("Deseja cadastrar outro usuario? (s/n): ").toLowerCase();
    if (opcao !== "s") {
        continuar = false;
    }
}


listarUsuarios();
