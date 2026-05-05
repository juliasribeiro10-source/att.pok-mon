// Pega os elementos da página pelo ID
const campoBusca = document.getElementById('campoBusca');
const btnBuscar  = document.getElementById('btnBuscar');
const resultado  = document.getElementById('resultado');
const msgErro    = document.getElementById('msgErro');

// Função principal: busca o Pokémon na API
async function buscarPokemon() {
    const nome = campoBusca.value.toLowerCase().trim();

    // Verifica se o campo está vazio
    if (nome === '') {
        alert('Digite o nome de um Pokémon!');
        return;
    }

    try {
        // Faz a requisição para a PokéAPI
        const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nome}`);

        // Se o Pokémon não existe, lança um erro
        if (!resposta.ok) throw new Error('Não encontrado');

        // Converte a resposta para JSON
        const dados = await resposta.json();  }
    
        //preenche os campos de dados recebidos 
        document.getElementById('pokenome').textContent = dados.nome;
        document.getElementById('pokeID').textContent = dados.id;
        document.getElementById('pokeAltura').textContent = dados.height;
        document.getElementById('pokePeso').textContent = dados.weight;
        document.getElementById('pokeTipo').textContent = dados.types [0]. type.name;
        document.getElementById('pokeImg').src        = dados. sprites.front_default;

        //Mostra o card e esconde o erro 
        resultado.classList.remove('escondido');
        msgErro.classList.add('escondido')


    }catch (erro){

        //esconde o card mostra erro
       resultado.classList.add('escondido');
        msgErro.classList.remove('escondido')
    }
  

    //dispara a busca ao clicar no botão 
 btnBuscar.addEventListener('click', buscarPokemon);

 //Dispara a busca ao pressionar Enter no campo 
 campoBusca.addEventListener('keypress', (e) => {
   if  (e.key === 'Enter') buscarPokemon();

 });