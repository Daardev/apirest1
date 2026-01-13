const apiUrl = 'https://rickandmortyapi.com/api/character/1,2,3,4,5,6,7,8,9,10'
const app = document.getElementById('app');
const btn1 = document.getElementById('btn1');
const btn2 = document.getElementById('btn2');
const btn3 = document.getElementById('btn3');
const ul = document.getElementById('listar');
const div = document.getElementById('ficha');
const div2 = document.getElementById('agrupar');
const li = document.getElementsByTagName('li')

fetch(apiUrl)
  .then((res) => res.json())
  .then((data) => {
    console.log("Data de la API: ", data)
    datos = data
  });

btn1.addEventListener("click", () => {
  div.innerHTML = '';
  ul.innerHTML = '';
  div2.innerHTML = '';
  datos.map((r) => {
    const li = document.createElement('li');
    li.textContent = `
    Id: ${r.id} - 
    Nombre: ${r.name} -
    Especie: ${r.species}
    `;
    ul.append(li)
  })
  app.append(ul);
})

btn2.addEventListener('click', ()=>{
  div.innerHTML = '';
  ul.innerHTML = '';
  div2.innerHTML = '';
  
  const agrupado = datos.reduce((grupos, p) =>{
    const especie = p.species;
    if(!grupos[especie]) grupos[especie] = [];
    grupos[especie].push(p);
    return grupos
  }, {});
  
  for(const [especie, p] of Object.entries(agrupado)) {
    div2.innerHTML += `
    <ul>
    <h3>${especie}</h3>
      ${p.map(p =>
        `<li>
          ${p.name} (ID: ${p.id})
        </li>`
      ).join('')}
    </ul>
    `
  }
})

btn3.addEventListener('click', () => {
  ul.innerHTML = '';
  div.innerHTML = '';
  div2.innerHTML = '';

  datos.forEach((r) => {
    div.innerHTML += `
      <div class="card">
        <span>Id: ${r.id}</span>
        <span>Nombre: ${r.name}</span>
        <span>Especie: ${r.species}</span>
        <img class="imagen" src='${r.image}'>
      </div>
    `
    div.classList.add('ficha');
  })
  app.append(div);
})


