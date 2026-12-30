const projetos = [
 {nome:'Atípica', repo:'Projeto_Atipica', demo:'https://projeto-atipica.vercel.app', capa:'atipica.jpg',
  resumo:'Organização de rotina, tarefas e estudos para pessoas com autismo (TEA).',
  problema:'Reduzir a carga cognitiva no dia a dia, com linguagem curta e direta.',
  tec:'React, Vite, Python, FastAPI, MySQL, Gemini API',
  funcoes:['Cadastro e login','Tarefas divididas em passos, com checagem de conflito de horário','Estudos, lembretes e histórico','Rede de apoio','Sugestões com IA e resposta simulada quando não há chave'],
  como:'A interface em React conversa com uma API em FastAPI. O projeto começou no terminal, guardando dados em JSON, e evoluiu para MySQL.',
  desafio:'Migrar de JSON para MySQL mantendo o mesmo formato de dados nas funções de carregar e salvar.'},
 {nome:'StreamFlix', repo:'streamFlix', demo:'https://streamflix-bybol.vercel.app', capa:'streamflix.jpg',
  resumo:'Aplicação web de catálogo de filmes com login, curtidas e perfil.',
  problema:'Reunir o catálogo e a interação dos usuários em um só lugar.',
  tec:'JavaScript, Node.js, Express, PostgreSQL, Multer',
  funcoes:['Login','Listagem, cadastro e exclusão de filmes','Curtidas','Perfil do usuário'],
  como:'O navegador consome uma API REST em Express, que grava os dados no PostgreSQL e recebe arquivos com Multer.'},
 {nome:'Juega+', repo:'Jogo_Espanhol', demo:'https://juega-five.vercel.app', capa:'juega.jpg',
  resumo:'Jogos para aprender espanhol e conhecer os países hispanohablantes.',
  problema:'Praticar o idioma e a geografia jogando.',
  tec:'HTML5, CSS3, JavaScript puro',
  funcoes:['Quebra-cabeça de bandeiras de 20 países, em 3 níveis','Jogo de adivinhação e Termo em espanhol','Mapa e pontuação'],
  como:'Roda inteiro no navegador, sem framework e sem back-end.'},
 {nome:'Tecnologia para Todos', repo:'Projeto_Inclus-o', demo:'https://eduarda-inclusao.vercel.app', capa:'inclusao.jpg',
  resumo:'Site sobre tecnologia, inteligência artificial e inclusão.',
  problema:'Explicar as barreiras digitais e como a tecnologia assistiva ajuda a superá-las.',
  tec:'HTML5, CSS3, JavaScript',
  funcoes:['Conteúdo sobre acessibilidade digital e tecnologia assistiva','Barreiras comuns em sites e aplicativos','Seção de mídias com áudio'],
  como:'Página estática organizada em seções temáticas.'}
];
const modal = document.getElementById('detalhe');
const links = p => `<a class="btn linha" href="${p.demo}" target="_blank" rel="noopener">Ver projeto</a><a class="btn linha" href="https://github.com/Dudalopesvi/${p.repo}" target="_blank" rel="noopener">Código</a>`;
const capa = p => `<img class="capa" src="${p.capa}" alt="Tela do projeto ${p.nome}" loading="lazy">`;
const lista = items => `<ul>${items.map(i=>`<li>${i}</li>`).join('')}</ul>`;
document.getElementById('lista').innerHTML = projetos.map((p,i)=>`<article class="card">${capa(p)}<div class="corpo">
<h3>${p.nome}</h3><p>${p.resumo}</p><p class="tec">${p.tec}</p>${lista(p.funcoes.slice(0,3)).replace('<ul>','<ul style="padding-left:1.2rem">')}
<p><strong>Minha participação:</strong> desenvolvimento, com commits em meu nome.</p>
<div class="botoes"><button class="btn" data-i="${i}">Detalhes</button>${links(p)}</div></div></article>`).join('');
document.getElementById('lista').addEventListener('click',e=>{
 const b=e.target.closest('[data-i]'); if(!b) return; const p=projetos[b.dataset.i];
 modal.innerHTML=`<h3 id="d-titulo">${p.nome}</h3><h4>Problema</h4><p>${p.problema}</p><h4>Como funciona</h4><p>${p.como}</p>
 <h4>Tecnologias</h4><p>${p.tec}</p><h4>Funcionalidades</h4>${lista(p.funcoes)}${p.desafio?`<h4>Desafio técnico</h4><p>${p.desafio}</p>`:''}
 <div class="botoes">${links(p)}<button class="btn" data-fechar>Fechar</button></div>`;
 modal.showModal();
});
modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('[data-fechar]'))modal.close()});
const menu=document.getElementById('menu'), nav=document.getElementById('nav');
const alternar=abrir=>{nav.classList.toggle('aberto',abrir);menu.setAttribute('aria-expanded',abrir)};
menu.onclick=()=>alternar(!nav.classList.contains('aberto'));
nav.onclick=()=>alternar(false);
