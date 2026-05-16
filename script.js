const btnCriarconta = document.getElementById('btn-criarconta')

btnCriarconta.addEventListener('click', function() {
    const inputNome = document.getElementById('login').value;
    const inputPassword = document.getElementById('password').value;

    const criarconta = {nome: inputNome, password: inputPassword };

    let lista = JSON.parse(localStorage.getItem('bancoUsuario')) || [];

    lista.push(criarconta);

    localStorage.setItem('bancoUsuario', JSON.stringify(lista));

    alert("Conta criada com sucesso")

    document.getElementById('login').value = '';
    document.getElementById('password').value = '';
});

const btnAveriguar = document.getElementById("btn-averiguar")

btnAveriguar.addEventListener("click", function() {
    const inputNome = document.getElementById('login').value;
    const inputPassword = document.getElementById('password').value;

    const lista = JSON.parse(localStorage.getItem('bancoUsuario')) || [];

    const usuarioEncontrado = lista.find(function(usuario) {
        return usuario.nome === inputNome && usuario.password === inputPassword;
    });

    if (usuarioEncontrado) {
        window.location.href = "dashboard.html";
    } else {
        alert("Nome ou senha incorretos.");
    }
});