'use strict'

const container = document.getElementById('container')
const inputBuscar = document.getElementById('buscar')
const modal = document.getElementById('modal')
const detalhesPersonagem = document.getElementById('detalhes-personagem')
const fecharModal = document.getElementById('fechar-modal')

const casas = [
  { nomeTela: 'Grifinória', nomeApi: 'Gryffindor' },
  { nomeTela: 'Sonserina', nomeApi: 'Slytherin' },
  { nomeTela: 'Corvinal', nomeApi: 'Ravenclaw' },
  { nomeTela: 'Lufa-Lufa', nomeApi: 'Hufflepuff' }
]

let personagens = []

//BUSCAR DADOS DA API
async function buscarPersonagens() {
  const url = 'https://hp-api.onrender.com/api/characters'
  const response = await fetch(url)
  personagens = await response.json()

  carregarCasas(personagens)
}

//CRIAR CARD
function criarCard(personagem) {
  const card = document.createElement('div')
  card.classList.add('card')
  card.classList.add(personagem.house.toLowerCase())

  const imagem = document.createElement('img')
  imagem.src = personagem.image || 'https://via.placeholder.com/80x100?text=HP'

  const info = document.createElement('div')
  info.classList.add('info')

  const nome = document.createElement('h3')
  nome.textContent = personagem.name

  const casa = document.createElement('p')
  casa.textContent = traduzirCasa(personagem.house)

  const botao = document.createElement('button')
  botao.textContent = 'Ver mais'

  botao.addEventListener('click', () => {
  abrirModal(personagem)
})

  info.append(nome, casa, botao)
  card.append(imagem, info)

  return card
}

//CARREGAR POR CASAS
function carregarCasas(lista) {
    container.innerHTML = ''
  
    casas.forEach(casa => {
      const todosDaCasa = lista.filter(p => p.house === casa.nomeApi)
  
      const comImagem = todosDaCasa.filter(p =>
        p.image && p.image.trim() !== ''
      )
  
      const semImagem = todosDaCasa.filter(p =>
        !p.image || p.image.trim() === ''
      )
  
      const personagensDaCasa = [
        ...comImagem,
        ...semImagem
      ].slice(0, 2)
  
      const section = document.createElement('section')
      section.classList.add('casa')
  
      const titulo = document.createElement('h2')
      titulo.textContent = casa.nomeTela
  
      const listaPersonagens = document.createElement('div')
      listaPersonagens.classList.add('lista-personagens')
  
      personagensDaCasa.forEach(p => {
        listaPersonagens.appendChild(criarCard(p))
      })
  
      section.append(titulo, listaPersonagens)
      container.appendChild(section)
    })
  }

//TRADUZIR CASA
function traduzirCasa(casa) {
  const mapa = {
    Gryffindor: 'Grifinória',
    Slytherin: 'Sonserina',
    Ravenclaw: 'Corvinal',
    Hufflepuff: 'Lufa-Lufa'
  }

  return mapa[casa] || 'Sem casa'
}

//FILTRO
inputBuscar.addEventListener('input', () => {
  const texto = inputBuscar.value.toLowerCase()

  const filtrados = personagens.filter(p =>
    p.name.toLowerCase().includes(texto)
  )

  carregarCasas(filtrados)
})
function abrirModal(personagem) {
    detalhesPersonagem.innerHTML = `
      <div class="detalhes">
        <img 
          class="detalhes-img"
          src="${personagem.image && personagem.image.trim() !== '' 
            ? personagem.image 
            : 'https://via.placeholder.com/120x160?text=HP'}"
          alt="${personagem.name}"
        >
  
        <h2>${personagem.name}</h2>
  
        <p><strong>Casa:</strong> ${traduzirCasa(personagem.house)}</p>
        <p><strong>Ator/Atriz:</strong> ${personagem.actor || 'Não informado'}</p>
        <p><strong>Espécie:</strong> ${personagem.species || 'Não informado'}</p>
        <p><strong>Gênero:</strong> ${personagem.gender || 'Não informado'}</p>
        <p><strong>Nascimento:</strong> ${personagem.dateOfBirth || 'Não informado'}</p>
        <p><strong>Ano:</strong> ${personagem.yearOfBirth || 'Não informado'}</p>
        <p><strong>Bruxo:</strong> ${personagem.wizard ? 'Sim' : 'Não'}</p>
        <p><strong>Ancestralidade:</strong> ${personagem.ancestry || 'Não informado'}</p>
        <p><strong>Olhos:</strong> ${personagem.eyeColour || 'Não informado'}</p>
        <p><strong>Cabelo:</strong> ${personagem.hairColour || 'Não informado'}</p>
        <p><strong>Patrono:</strong> ${personagem.patronus || 'Não informado'}</p>
        <p><strong>Vivo:</strong> ${personagem.alive ? 'Sim' : 'Não'}</p>
  
        <hr>
  
        <p><strong>Varinha:</strong></p>
        <p>Madeira: ${personagem.wand.wood || 'Não informado'}</p>
        <p>Núcleo: ${personagem.wand.core || 'Não informado'}</p>
        <p>Tamanho: ${personagem.wand.length || 'Não informado'}</p>
      </div>
    `
  
    modal.classList.add('ativo')
  }
  
  fecharModal.addEventListener('click', () => {
    modal.classList.remove('ativo')
  })
  
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      modal.classList.remove('ativo')
    }
  })

//INICIAR
buscarPersonagens()