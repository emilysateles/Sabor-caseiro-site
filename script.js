const WHATS = "5575983745577";
const IMGS = {
  "delvale": "img/delvale.jpg",
  "camaraoAlho": "img/camaraoAlho.jpg",
  "cocalata": "img/cocalata.jpg",
  "fileFrango": "img/fileFrango.jpg",
  "camaraoCerveja": "img/camaraoCerveja.jpg",
  "batata": "img/batata.jpg",
  "mista": "img/mista.jpg",
  "coca1l": "img/coca1l.jpg",
  "tonica": "img/tonica.jpg",
  "picanha": "img/picanha.jpg",
  "fanta": "img/fanta.jpg",
  "guarana": "img/guarana.jpg",
  "suprema": "img/suprema.jpg",
  "contrafile": "img/contrafile.jpg",
  "mandiokita": "img/mandiokita.jpg",
  "carnesolaipim": "img/carnesolaipim.jpg",
  "carnesol": "img/carnesol.jpg"
};
const MENU = {"Petiscos": [["Mista Aperitivo", 90, "Contra filé e calabresa", "mista"], ["Picanha Aperitivo com Fritas", 95, "", "picanha"], ["Contra Filé com Fritas", 90, "", "contrafile"], ["Cupim com Fritas", 95, "", ""], ["Carne de Sol Aperitivo com Fritas", 85, "", "carnesol"], ["Filé de Frango com Fritas", 75, "", "fileFrango"], ["Carne de Sol com Aipim, Aperitivo com Fritas", 85, "", "carnesolaipim"]], "Porções": [["Queijo, Salame, Azeitonas e Presunto", 65, "", ""], ["Camarão Alho e Óleo", 85, "", "camaraoAlho"], ["Camarão na Cerveja", 90, "", "camaraoCerveja"], ["Mandiokita (Aipim Frito)", 50, "", "mandiokita"], ["Tábua de Frios", 85, "Mussarela, provolone, queijo lanche, salame, presunto e azeitonas", ""]], "Batata Frita": [["Meia Batata", 30, "", "batata"], ["Batata Frita", 49, "", "batata"], ["Batata Suprema", 60, "Cheddar e bacon", "suprema"]], "Bolinhos Gourmet": [["Bacalhau", 50, "", ""], ["Queijo", 40, "", ""], ["Carne de Sol com Coalho", 50, "", ""], ["Fumeiro com Provolone", 50, "", ""]], "Camarão Gourmet": [["Encapotado com Queijo Coalho", 60, "", ""], ["Encapotado com Provolone", 60, "", ""], ["Encapotado com 4 Queijos", 60, "", ""], ["Encapotado de Cream Cheese", 60, "", ""]], "Bebidas": [["Água sem Gás 500 ml", 4, "", ""], ["Água com Gás 500 ml", 5, "", ""], ["Água Tônica Lata 300 ml", 7, "", "tonica"], ["Aquarios / H2O", 9, "", ""], ["Bebida Mista Delvale", 5, "", "delvale"], ["Coca-Cola Lata 300 ml", 8, "", "cocalata"], ["Coca-Cola 1 L", 12, "", "coca1l"], ["Fanta Lata 300 ml", 8, "", "fanta"], ["Guaraná Antárctica Lata 300 ml", 8, "", "guarana"], ["Guaraná 1 L", 12, "", ""], ["Energético Monster", 15, "", ""], ["Energético Red Bull", 15, "", ""]]};
const reais = v => v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const carrinho = {};
let aba = Object.keys(MENU)[0];

const abas = document.querySelector(".abas");
const lista = document.getElementById("lista");

function desenhaAbas(){
  abas.innerHTML = "";
  Object.keys(MENU).forEach(nome=>{
    const b = document.createElement("button");
    b.className = "aba"; b.type = "button"; b.role = "tab";
    b.textContent = nome;
    b.setAttribute("aria-selected", nome===aba);
    b.onclick = ()=>{aba = nome; desenhaAbas(); desenhaLista();};
    abas.appendChild(b);
  });
}
function desenhaLista(){
  lista.innerHTML = "";
  MENU[aba].forEach(([nome,preco,desc,img])=>{
    const d = document.createElement("div");
    d.className = "item";
    d.innerHTML = (img ? '<img class="th" alt="" width="64" height="64">' : '') + '<div class="nome"><b></b>' + (desc ? "<small></small>" : "") + '</div><span class="preco">' + reais(preco) + '</span>';
    if(img){ const im = d.querySelector("img"); im.src = IMGS[img]; im.alt = nome; im.loading = "lazy"; }
    d.querySelector("b").textContent = nome;
    if(desc) d.querySelector("small").textContent = desc;
    const qtd = carrinho[nome] ? carrinho[nome].q : 0;
    const ctrl = document.createElement("div");
    ctrl.className = "controle-qtd";

    if (qtd > 0) {
      const menos = document.createElement("button");
      menos.className = "menos"; menos.type = "button"; menos.textContent = "−";
      menos.setAttribute("aria-label", "Remover " + nome);
      menos.onclick = () => {
       carrinho[nome].q--
if (carrinho[nome].q <= 0) delete carrinho[nome];        desenhaCarrinho();
        desenhaLista();
      };
      const span = document.createElement("span");
      span.className = "qtd"; span.textContent = qtd;
      ctrl.append(menos, span);
    }

    const m = document.createElement("button");
    m.className = "mais"; m.type = "button"; m.textContent = "+";
    m.setAttribute("aria-label","Adicionar "+nome);
    m.onclick = ()=>{ addItem(nome, preco); desenhaLista(); };
    ctrl.appendChild(m);
    d.appendChild(ctrl);
    lista.appendChild(d);
  });
}
function desenhaCarrinho(){
  const el = document.getElementById("itens");
  const chaves = Object.keys(carrinho);
  let total = 0, aConfirmar = false;
  if(!chaves.length){ el.innerHTML = '<p class="vazio">Nenhum item ainda. Escolha uma pizza ou um item do cardápio.</p>'; }
  else{
    const ul = document.createElement("ul");
    chaves.forEach(k=>{
      const {preco,q} = carrinho[k];
      if(preco==null) aConfirmar = true; else total += preco*q;
      const li = document.createElement("li");
      li.innerHTML = `<span></span><span class="q"><button type="button" aria-label="Diminuir">−</button><b>${q}</b><button type="button" aria-label="Aumentar">+</button></span><span>${preco==null?"a confirmar":reais(preco*q)}</span>`;
      li.firstChild.textContent = k;
      const [menos,mais] = li.querySelectorAll("button");
      menos.onclick = ()=>{ carrinho[k].q--; if(carrinho[k].q<=0) delete carrinho[k]; desenhaCarrinho(); };
      mais.onclick = ()=>{ carrinho[k].q++; desenhaCarrinho(); };
      ul.appendChild(li);
    });
    el.innerHTML = ""; el.appendChild(ul);
  }
  document.getElementById("total").textContent = reais(total) + (aConfirmar ? " + pizzas a confirmar" : "");
}
function addItem(nome,preco){
  carrinho[nome] = carrinho[nome] ? {...carrinho[nome], q:carrinho[nome].q+1} : {preco, q:1};
  desenhaCarrinho();
}
document.getElementById("enviar").onclick = ()=>{
  const v = id => document.getElementById(id).value.trim();
  const chaves = Object.keys(carrinho);
  const pg = document.getElementById("pagto");
  const erro = document.getElementById("erro");
  if(!chaves.length){ erro.textContent = "Adicione pelo menos um item ao pedido."; return; }
  const entrega = v("tipo")==="Entrega";
  if(!v("nome")){ erro.textContent = "Escreva o seu nome."; return; }
  if(entrega && (!v("rua")||!v("bairro")||!v("numero"))){ erro.textContent = "Preencha rua, bairro e número da casa."; return; }
  if(!pg.value){ erro.textContent = "Escolha a forma de pagamento."; return; }
  erro.textContent = "";
  let msg = "Olá! Quero fazer um pedido no Sabor Caseiro:\n\n";
  let total = 0, aConfirmar = false;
  chaves.forEach(k=>{ const {preco,q}=carrinho[k]; if(preco==null){aConfirmar=true; msg += `${q}x ${k}\n`;} else {total += preco*q; msg += `${q}x ${k} - ${reais(preco*q)}\n`;} });
  msg += `\nTotal dos itens com valor: ${reais(total)}` + (aConfirmar ? " (as pizzas têm o valor confirmado por vocês)" : "") + "\n";
  msg += `\nNome: ${v("nome")}\n${v("tipo")}`;
  if(entrega) msg += `\nRua: ${v("rua")}\nBairro: ${v("bairro")}\nNúmero: ${v("numero")}`;
  msg += `\nPagamento: ${pg.value}`;
  if(v("obs")) msg += `\nObservação: ${v("obs")}`;
  window.open(`https://api.whatsapp.com/send?phone=${WHATS}&text=${encodeURIComponent(msg)}`,"_blank");
};

/* ---- Pizzas por tamanho ---- */
const FOTO_C = "img/calabresa.jpg";   // calabresa
const FOTO_D = "img/tomate-manjericao.jpg";   // tomate e manjericão
/* [nome, ingredientes, preço Grande, preço Média, doce?]  (a pizza Pequena ainda não tem preços) */
const BASE = [["Atum", "Mussarela, atum e cebola", 85, 75], ["Bacalhau", "Mussarela, bacalhau e cebola", 98, 85], ["Bacon", "Bacon, queijo, tomate", 70, 65], ["Baianinha", "Mussarela, frango, presunto, calabresa, pimenta e cebola", 85, 70], ["Banana da Terra com Carne Seca", "Mussarela, banana da terra, carne seca e catupiry", 85, 75], ["Bela Napoli", "Mussarela, lombo, camarão e catupiry", 90, 85], ["Bolonhesa C/ Carne de Sol", "", 85, 75], ["Calabresa", "Mussarela, calabresa e cebola", 70, 65], ["Calacatu", "Mussarela, calabresa ralada e catupiry", 75, 70], ["Camarão", "Mussarela, camarão e catupiry", 100, 90], ["Cinco Queijos", "Mussarela, provolone, parmesão, cheddar e catupiry", 90, 80], ["Francesa", "Mussarela, presunto, ervilha, catupiry e batata palha", 80, 70], ["Frango", "Mussarela e frango", 70, 65], ["Frango Catupiry", "Mussarela, catupiry e frango", 80, 75], ["Frango com Bacon", "", 80, 75], ["Lombinho", "Mussarela e lombo canadense", 90, 80], ["Margherita", "Mussarela, manjericão e tomate", 75, 65], ["Mexicana", "Mussarela, calabresa, bacon, champignon, ovos, cebola, pimentão, pimenta e calabresa", 95, 85], ["Milho", "Mussarela e milho", 70, 65], ["Mussarela", "Mussarela, Parmesão", 65, 60], ["Palmito", "Mussarela e palmito", 90, 80], ["Palmito de Jaca", "", 85, 75], ["Pepperoni", "Mussarela e pepperoni", 95, 85], ["Peru", "Mussarela, peito de peru, champignon, cebola e tomate", 95, 85], ["Portuguesa", "Mussarela, presunto, ovos, tomate, pimentão e cebola", 75, 65], ["Primavera", "Mussarela, frango, presunto e milho", 70, 65], ["Quatro Queijos", "Mussarela, parmesão, catupiry e provolone", 80, 75], ["Romana", "Mussarela, atum, palmito e ervilha", 90, 80], ["Sabor Caseiro", "Atum, frango, ovos, milho, ervilha e catupiry", 75, 70], ["Salame", "Mussarela, salame e tomate", 85, 80], ["Tomate Seco", "Mussarela, tomate seco e cebola", 85, 75], ["Vegetariana", "Mussarela, palmito, champignon, ervilha e milho", 90, 80], ["Romeu e Julieta", "Mussarela, goiabada e creme de leite", 75, 65, 1]];
const TAMANHOS = [
  {id:"grande", nome:"Grande", max:3, img:FOTO_C, pos:"center", col:2},
  {id:"media",  nome:"Média",  max:3, img:FOTO_D, pos:"center", col:3},
  {id:"pequena",nome:"Pequena",max:2, img:FOTO_C, pos:"85% 60%", col:null}
];
const boxT = document.getElementById("tamanhos");
const painel = document.getElementById("painel");
TAMANHOS.forEach(t=>{
  const b = document.createElement("button");
  b.type = "button"; b.className = "tam"; b.setAttribute("aria-expanded","false"); b.dataset.id = t.id;
  b.innerHTML = '<img alt=""><div class="txt"><h3></h3><p></p></div>';
  const im = b.querySelector("img"); im.src = t.img; im.style.objectPosition = t.pos; im.loading = "lazy";
  b.querySelector("h3").textContent = "Pizza " + t.nome;
  b.querySelector("p").textContent = "Até " + t.max + " sabores";
  b.onclick = ()=>abrePainel(t);
  boxT.appendChild(b);
});
function abrePainel(t){
  document.querySelectorAll(".tam").forEach(x=>x.setAttribute("aria-expanded", x.dataset.id===t.id));
  painel.hidden = false;
  painel.innerHTML = '<h3></h3><p class="sub" style="margin-bottom:14px"></p>';
  painel.querySelector("h3").textContent = "Pizza " + t.nome + " (até " + t.max + " sabores)";
  const sub = painel.querySelector(".sub");
  const a = document.createElement("div"); a.className = "acoes";
  a.innerHTML = '<button type="button" class="btn">Adicionar ao pedido</button><a class="btn borda" href="#entrega">Ir para a entrega</a><span class="ok" role="status"></span>';
  const ok = a.querySelector(".ok");
  if(t.col!==null){
    sub.textContent = "Marque os sabores. Com 2 ou 3 sabores, o valor é o do sabor mais caro.";
    const busca = document.createElement("input"); busca.className = "cx"; busca.placeholder = "Buscar sabor"; busca.setAttribute("aria-label","Buscar sabor");
    painel.appendChild(busca);
    const lista = document.createElement("div"); lista.className = "opcoes";
    const resumo = document.createElement("p"); resumo.className = "resumo"; resumo.textContent = "Nenhum sabor escolhido.";
    const caixas = [];
    BASE.forEach((s,i)=>{
      if(s[4] && !lista.querySelector(".tit-doce")){ const d=document.createElement("p"); d.className="tit-doce"; d.textContent="Doces"; lista.appendChild(d); }
      const l = document.createElement("label"); l.className = "opcao"; l.dataset.nome = s[0].toLowerCase();
      l.innerHTML = '<input type="checkbox"><span class="on"><b></b><small></small></span><span class="pr"></span>';
      const cb = l.querySelector("input"); cb.value = i; caixas.push(cb);
      l.querySelector("b").textContent = s[0];
      l.querySelector("small").textContent = s[1];
      l.querySelector(".pr").textContent = reais(s[t.col]);
      cb.onchange = ()=>{
        const marc = caixas.filter(c=>c.checked);
        if(marc.length>t.max){ cb.checked = false; ok.textContent = "Máximo de " + t.max + " sabores."; return; }
        ok.textContent = "";
        if(!marc.length){ resumo.textContent = "Nenhum sabor escolhido."; return; }
        const preco = Math.max(...marc.map(c=>BASE[c.value][t.col]));
        resumo.textContent = marc.map(c=>BASE[c.value][0]).join(" + ") + " · Valor: " + reais(preco);
      };
      lista.appendChild(l);
    });
    busca.oninput = ()=>{ const q = busca.value.trim().toLowerCase(); lista.querySelectorAll(".opcao").forEach(l=>{ l.hidden = q && !l.dataset.nome.includes(q); }); };
    painel.appendChild(lista); painel.appendChild(resumo);
    a.querySelector("button").onclick = ()=>{
      const marc = caixas.filter(c=>c.checked);
      if(!marc.length){ ok.textContent = "Escolha pelo menos um sabor."; return; }
      const preco = Math.max(...marc.map(c=>BASE[c.value][t.col]));
      addItem("Pizza " + t.nome + ": " + marc.map(c=>BASE[c.value][0]).join(" + "), preco);
      caixas.forEach(c=>c.checked=false); resumo.textContent = "Nenhum sabor escolhido.";
      ok.textContent = "Adicionada ao pedido!";
    };
  } else {
    sub.textContent = "Os valores da pizza pequena são confirmados pelo WhatsApp. Escreva os sabores que você quer.";
    for(let i=1;i<=t.max;i++){
      const c = document.createElement("div"); c.className = "campo";
      c.innerHTML = '<input class="cx" id="sab' + i + '" placeholder="Sabor ' + i + (i===1?"":" (opcional)") + '" aria-label="Sabor ' + i + '" autocomplete="off">';
      painel.appendChild(c);
    }
    a.querySelector("button").onclick = ()=>{
      const nomes = [...painel.querySelectorAll("input")].map(i=>i.value.trim()).filter(Boolean);
      if(!nomes.length){ ok.textContent = "Escreva pelo menos um sabor."; return; }
      addItem("Pizza " + t.nome + ": " + nomes.join(" + "), null);
      painel.querySelectorAll("input").forEach(i=>i.value="");
      ok.textContent = "Adicionada ao pedido!";
    };
  }
  painel.appendChild(a);
  painel.scrollIntoView({behavior:"smooth",block:"start"});
  painel.focus({preventScroll:true});
}

/* ---- Mais pedidas ---- */
const MAIS = [
  {tipo:"pizza", nome:"Calabresa", idx:7, img:FOTO_C},
  {tipo:"pizza", nome:"Tomate com manjericão (Margherita)", idx:16, img:FOTO_D},
  {tipo:"item", nome:"Picanha com Fritas", preco:95, img:IMGS.picanha},
  {tipo:"item", nome:"Camarão Alho e Óleo", preco:85, img:IMGS.camaraoAlho},
  {tipo:"item", nome:"Bolinho de Bacalhau", preco:50, img:null}
];
const boxM = document.getElementById("maisGrade");
const lb = document.getElementById("lb");
function abreFoto(src,alt,desc,preco){
  const im = lb.querySelector("img"); im.src = src; im.alt = alt;
  lb.querySelector("h3").textContent = alt;
  const d = lb.querySelector(".lb-desc"); d.textContent = desc || ""; d.hidden = !desc;
  const p = lb.querySelector(".lb-preco"); p.textContent = preco || ""; p.hidden = !preco;
  lb.hidden = false; lb.querySelector(".lb-x").focus();
}
function fechaFoto(){ lb.hidden = true; }
lb.onclick = e=>{ if(!e.target.closest(".lb-box")) fechaFoto(); };
document.addEventListener("keydown", e=>{ if(e.key==="Escape" && !lb.hidden) fechaFoto(); });
MAIS.forEach(p=>{
  const c = document.createElement("div"); c.className = "card-mp";
  c.innerHTML = (p.img ? '<button type="button" class="ampliar"><img alt=""></button>' : '<div class="semfoto">Foto em breve</div>') + '<div class="corpo"><div><h3></h3><p class="desc"></p></div><div class="duo"></div></div>';
  c.querySelector("h3").textContent = p.nome;
  if(p.img){
    const im = c.querySelector("img"); im.src = p.img; im.alt = p.nome; im.loading = "lazy";
    const bt = c.querySelector(".ampliar"); bt.setAttribute("aria-label","Ampliar foto: " + p.nome);
    bt.onclick = ()=>{
      if(p.tipo==="pizza"){ const s = BASE[p.idx]; abreFoto(p.img, p.nome, s[1], "Grande " + reais(s[2]) + "  ·  Média " + reais(s[3])); }
      else abreFoto(p.img, p.nome, p.desc, reais(p.preco));
    };
  }
  const duo = c.querySelector(".duo");
  const add = (txt,nome,preco,cls)=>{
    const b = document.createElement("button"); b.type = "button"; b.className = "btn" + (cls ? " "+cls : ""); b.textContent = txt;
    b.onclick = ()=>{ addItem(nome, preco); document.getElementById("entrega").scrollIntoView({behavior:"smooth"}); };
    duo.appendChild(b);
  };
  if(p.tipo==="pizza"){
    const s = BASE[p.idx];
    c.querySelector(".desc").textContent = s[1];
    add("Grande · " + reais(s[2]), "Pizza Grande: " + s[0], s[2]);
    add("Média · " + reais(s[3]), "Pizza Média: " + s[0], s[3], "claro");
  } else {
    add("Pedir · " + reais(p.preco), p.nome, p.preco);
  }
  boxM.appendChild(c);
});
document.getElementById("maisPrev").onclick = ()=>boxM.scrollBy({left:-320,behavior:"smooth"});
document.getElementById("maisNext").onclick = ()=>boxM.scrollBy({left:320,behavior:"smooth"});
document.getElementById("tipo").onchange = e=>{ document.getElementById("endereco").hidden = e.target.value!=="Entrega"; };
desenhaAbas(); desenhaLista(); desenhaCarrinho();
