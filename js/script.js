const produtos = [
{nome:"Água", preco:3, img:"img/agua.jpg", categoria:"bebidas", desc:"Água mineral gelada"},
{nome:"Açaí", preco:15, img:"img/acai.jpg", categoria:"comidas", desc:"Açaí cremoso com granola"},
{nome:"Tapioca", preco:8, img:"img/tapioca.jpg", categoria:"comidas", desc:"Tapioca recheada"},
{nome:"Hot Dog", preco:10, img:"img/hotdog.jpg", categoria:"comidas", desc:"Cachorro quente completo"},
{nome:"Guaraná", preco:6, img:"img/guarana.jpg", categoria:"bebidas", desc:"Guaraná gelado lata"},
{nome:"Churrasco", preco:25, img:"img/churrasco.jpg", categoria:"comidas", desc:"Churrasco completo"},
{nome:"Batata Frita", preco:12, img:"img/batata.jpg", categoria:"comidas", desc:"Porção crocante"},
{nome:"Pastel", preco:7, img:"img/pastel.jpg", categoria:"comidas", desc:"Pastel recheado"},
{nome:"Lasanha", preco:18, img:"img/lasanha.jpg", categoria:"comidas", desc:"Lasanha tradicional"},
{nome:"Hambúrguer", preco:14, img:"img/hamburguer.jpg", categoria:"comidas", desc:"Hambúrguer artesanal"},
{nome:"Pizza", preco:30, img:"img/pizza.jpg", categoria:"comidas", desc:"Pizza sabor especial"},
{nome:"Suco", preco:7, img:"img/suco.jpg", categoria:"bebidas", desc:"Suco natural"},
{nome:"Sushi", preco:28, img:"img/sushi.jpg", categoria:"comidas", desc:"Combo sushi"},
{nome:"Coca-Cola", preco:7, img:"img/coca.jpg", categoria:"bebidas", desc:"Coca-Cola lata"}
];

let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

function mostrarProdutos(lista){
  const div = document.getElementById("produtos");
  div.innerHTML="";
  lista.forEach((p,i)=>{
    div.innerHTML += `
      <div class="card">
        <img src="${p.img}">
        <h3>${p.nome}</h3>
        <p>${p.desc}</p>
        <div class="preco">R$ ${p.preco}</div>
        <button onclick="adicionar(${i})">Adicionar</button>
      </div>
    `;
  });
}

function filtrar(cat){
  if(cat==="todos") mostrarProdutos(produtos);
  else mostrarProdutos(produtos.filter(p=>p.categoria===cat));
}

function adicionar(i){
  let item = carrinho.find(p=>p.nome===produtos[i].nome);
  if(item) item.qtd++;
  else carrinho.push({...produtos[i], qtd:1});
  salvar();
}

function alterarQtd(nome, op){
  let item = carrinho.find(p=>p.nome===nome);
  if(op==="+") item.qtd++;
  else item.qtd--;
  if(item.qtd<=0) carrinho = carrinho.filter(p=>p.nome!==nome);
  salvar();
}

function salvar(){
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  atualizarCarrinho();
}

function atualizarCarrinho(){
  document.getElementById("contador").innerText =
    carrinho.reduce((a,b)=>a+b.qtd,0);

  const lista = document.getElementById("listaCarrinho");
  lista.innerHTML="";
  let total=0;

  carrinho.forEach(p=>{
    total += p.preco*p.qtd;
    lista.innerHTML += `
      <div class="item-carrinho">
        <div>${p.nome}</div>
        <div class="qtd">
          <button onclick="alterarQtd('${p.nome}','-')">-</button>
          ${p.qtd}
          <button onclick="alterarQtd('${p.nome}','+')">+</button>
        </div>
      </div>
    `;
  });

  document.getElementById("total").innerText = total;
}

function abrirCarrinho(){
  document.getElementById("carrinho").style.right="0";
}

function fecharCarrinho(){
  document.getElementById("carrinho").style.right="-400px";
}

function finalizarPedido(){
  let msg="Pedido:%0A";
  carrinho.forEach(p=>{
    msg+=`${p.nome} x${p.qtd}%0A`;
  });
  window.open(`https://wa.me/5599999999999?text=${msg}`);
}

mostrarProdutos(produtos);
atualizarCarrinho();