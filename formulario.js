const campos = {
nome: document.getElementById('nome'),
cep: document.getElementById('cep'),
rua: document.getElementById('rua'),
bairro: document.getElementById('bairro'),
cidade: document.getElementById('cidade'),
estado: document.getElementById('estado')
};


// Buscar endereço pelo CEP usando Fetch API
campos.cep.addEventListener('blur', () => {
const cep = campos.cep.value.replace(/\D/g, '');


if (cep.length !== 8) return;


fetch(`https://viacep.com.br/ws/${cep}/json/`)
.then(response => response.json())
.then(data => {
if (data.erro) {
document.getElementById('mensagem').textContent = 'CEP não encontrado.';
return;
}


campos.rua.value = data.logradouro;
campos.bairro.value = data.bairro;
campos.cidade.value = data.localidade;
campos.estado.value = data.uf;


salvarDados();
});
});


// Salvar dados no Web Storage (localStorage)
function salvarDados() {
const dados = {
nome: campos.nome.value,
cep: campos.cep.value,
rua: campos.rua.value,
bairro: campos.bairro.value,
cidade: campos.cidade.value,
estado: campos.estado.value
};


localStorage.setItem('cadastroForm', JSON.stringify(dados));
}


// Restaurar dados ao carregar a página
function restaurarDados() {
const dadosSalvos = localStorage.getItem('cadastroForm');


if (!dadosSalvos) return;


const dados = JSON.parse(dadosSalvos);


campos.nome.value = dados.nome || '';
campos.cep.value = dados.cep || '';
campos.rua.value = dados.rua || '';
campos.bairro.value = dados.bairro || '';
campos.cidade.value = dados.cidade || '';
campos.estado.value = dados.estado || '';
}


// Salvar sempre que o usuário digitar
Object.values(campos).forEach(campo => {
campo.addEventListener('input', salvarDados);
});


restaurarDados();