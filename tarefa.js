// 2. Array de usuários (inicialmente vazio)
var listaDeUsuarios = [];
// 3. Função para cadastrar usuário
function cadastrarUsuario(usuario) {
    listaDeUsuarios.push(usuario);
    console.log("\u2705 Usu\u00E1rio \"".concat(usuario.nome, "\" cadastrado com sucesso!"));
}
// 4. Função para listar usuários
function listarUsuarios() {
    console.log("\n📋 Lista de Usuários:");
    listaDeUsuarios.forEach(function (usuario, index) {
        console.log("\n#".concat(index + 1));
        console.log("Nome: ".concat(usuario.nome));
        console.log("Email: ".concat(usuario.email));
        console.log("Idade: ".concat(usuario.idade));
        console.log("Status: ".concat(usuario.status ? "Ativo" : "Inativo"));
    });
}
// ===== Teste do sistema =====
cadastrarUsuario({
    nome: "Ana Silva",
    email: "ana@example.com",
    idade: 28,
    status: true
});
cadastrarUsuario({
    nome: "Carlos Souza",
    email: "carlos@example.com",
    idade: 35,
    status: false
});
cadastrarUsuario({
    nome: "Beatriz Lima",
    email: "beatriz@example.com",
    idade: 22,
    status: true
});
// Exibir todos os usuários cadastrados
listarUsuarios();
