// Pega os elementos do HTML pelo ID
const btnModo = document.getElementById('btnModoEscuro');
const modal = document.getElementById('modal');
const btnAbrir = document.getElementById('btnAbrirModal');
const btnFechar = document.getElementById('btnFecharModal');
const alerta = document.getElementById('alerta');

//  MODO ESCURO
// Ao clicar, adiciona ou remove a classe 'dark' no body
btnModo.addEventListener('click', () => {
  document.body.classList.toggle('dark'); // toggle = liga/desliga
  // Troca o texto do botão
  btnModo.textContent = document.body.classList.contains('dark') ? '☀️ Modo Claro' : '🌙 Modo Escuro';
});

// MODELO 2 - MODAL E CTA
// Ao clicar no CTA, mostra o modal
btnAbrir.addEventListener('click', () => {
  modal.classList.remove('modal-escondido'); // tira o escondido
  modal.classList.add('modal-aberto'); // coloca o aberto
});
// Ao clicar no X, fecha o modal
btnFechar.addEventListener('click', () => {
  modal.classList.add('modal-escondido');
  modal.classList.remove('modal-aberto');
});

// ALERTA DINÂMICO
// mostra mensagem colorida na tela
function mostrarAlerta(mensagem, cor) {
  alerta.textContent = mensagem; // coloca o texto
  alerta.style.background = cor; // coloca a cor
  alerta.style.color = '#fff';
  // Apaga depois de 3 segundos
  setTimeout(() => { alerta.textContent = ''; alerta.style.background = 'transparent'; }, 3000);
}

// FORMULÁRIO 1 - INSCRIÇÃO
document.getElementById('formInscricao').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  try {
    const resposta = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });
    const resultado = await resposta.json();
    if (!resposta.ok) throw new Error(resultado.erro || 'Não foi possível concluir a inscrição.');
    mostrarAlerta(resultado.mensagem, 'green');
    form.reset();
    modal.classList.add('modal-escondido');
    modal.classList.remove('modal-aberto');
  } catch (erro) {
    mostrarAlerta(erro.message || 'Não foi possível conectar ao servidor.', 'red');
  }
});

// FORMULÁRIO 2 - CONTATO
document.getElementById('formContato').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  try {
    const resposta = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });
    const resultado = await resposta.json();
    if (!resposta.ok) throw new Error(resultado.erro || 'Não foi possível enviar a mensagem.');
    mostrarAlerta(resultado.mensagem, 'blue');
    form.reset();
  } catch (erro) {
    mostrarAlerta(erro.message || 'Não foi possível conectar ao servidor.', 'red');
  }
});

//  FILTRO INTERATIVO
// Pega todos os botões de filtro
const botoesFiltro = document.querySelectorAll('.btnFiltro');
// Pega todos os módulos
const modulos = document.querySelectorAll('.modulo');
// Para cada botão, quando clicar, filtra
botoesFiltro.forEach(botao => {
  botao.addEventListener('click', () => {
    const filtro = botao.getAttribute('data-filtro'); // ex: marketing
    modulos.forEach(m => {
      const categoria = m.getAttribute('data-categoria');
      // Se for 'todos' ou igual a categoria, mostra, senão esconde
      m.style.display = (filtro === 'todos' || filtro === categoria) ? 'block' : 'none';
    });
  });
});

// GERENCIADOR DE TAREFAS
const btnAdd = document.getElementById('btnAddTarefa');
btnAdd.addEventListener('click', () => {
  const input = document.getElementById('inputTarefa');
  const lista = document.getElementById('listaTarefas');
  if (input.value === '') { mostrarAlerta('⚠️ Digite uma tarefa!', 'orange'); return; }
  // Cria um <li> novo
  const li = document.createElement('li');
  li.textContent = input.value + ' ';
  // Botão para concluir / riscar
  const btnConcluir = document.createElement('button');
  btnConcluir.textContent = '✔ Concluir';
  btnConcluir.onclick = () => { li.style.textDecoration = 'line-through'; };
  // Botão para excluir
  const btnExcluir = document.createElement('button');
  btnExcluir.textContent = '❌ Excluir';
  btnExcluir.onclick = () => { li.remove(); };
  li.appendChild(btnConcluir);
  li.appendChild(btnExcluir);
  lista.appendChild(li);
  input.value = ''; // Limpa o input
});

// PARTE 6 - SIMULADOR DE IA 
document.getElementById('btnSimular').addEventListener('click', () => {
  const area = document.getElementById('inputIdeia').value.toLowerCase();
  let ideia = 'Que tal vender um curso online sobre ' + area + '?';
  if (area.includes('comida')) ideia = 'Ideia: Marmitas fitness + delivery no Instagram!';
  if (area.includes('roupa')) ideia = 'Ideia: Loja de roupas com personalização!';
  if (area.includes('games')) ideia = 'Ideia: Canal + venda de acessórios gamer!';
  document.getElementById('resultadoIdeia').textContent = ideia;
});