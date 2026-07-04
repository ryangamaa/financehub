/* ==========================================================
   FinanceHub Pro v3.0
========================================================== */

// ==============================
// BANCO DE DADOS LOCAL
// ==============================

let movimentacoes =
JSON.parse(localStorage.getItem("financehub")) || [];

// ==============================
// ELEMENTOS
// ==============================

const saldo = document.getElementById("saldo");
const entradas = document.getElementById("entradas");
const saidas = document.getElementById("saidas");
const economia = document.getElementById("economia");
const lista = document.getElementById("lista");
const totalRegistros =
document.getElementById("totalRegistros");

// ==============================
// SALVAR
// ==============================

function salvar(){

localStorage.setItem(
"financehub",
JSON.stringify(movimentacoes)
);

}

// ==============================
// FORMATA MOEDA
// ==============================

function moeda(valor){

return valor.toLocaleString("pt-BR",{

style:"currency",

currency:"BRL"

});

}

// ==============================
// CALCULAR DASHBOARD
// ==============================

function atualizarDashboard(){

let totalEntradas=0;

let totalSaidas=0;

let investimentos = 0;
let cartao = 0;

movimentacoes.forEach(item => {

    if(item.categoria === "💰 Investimento"){

        investimentos += Number(item.valor);

    }

    if(item.pagamento === "Cartão de Crédito"){

        cartao += Number(item.valor);

    }

});

document.getElementById("investimentos").innerHTML =
    moeda(investimentos);

document.getElementById("faturaCartao").innerHTML =
    moeda(cartao);

movimentacoes.forEach(item=>{

if(item.tipo==="Entrada"){

totalEntradas+=item.valor;

}else{

totalSaidas+=item.valor;

}

});

saldo.innerHTML=moeda(
totalEntradas-totalSaidas
);

entradas.innerHTML=moeda(
totalEntradas
);

saidas.innerHTML=moeda(
totalSaidas
);

economia.innerHTML=moeda(
totalEntradas-totalSaidas
);
const meta = 5000;

const percentual =
Math.min(

((totalEntradas-totalSaidas)/meta)*100,

0

);

document.getElementById("metaMes").innerHTML =

percentual.toFixed(0)+"%";

totalRegistros.innerHTML=
movimentacoes.length;

}



// ==============================
// TABELA
// ==============================

function atualizarTabela(){

    lista.innerHTML="";

    const categoria =
        document.getElementById("filtroCategoria")?.value || "";

    const tipo =
        document.getElementById("filtroTipo")?.value || "";

    const pesquisa =
        document.getElementById("buscar")?.value.toLowerCase() || "";

    const dados = movimentacoes.filter(item=>{

        const categoriaOk =
            categoria==="" || item.categoria===categoria;

        const tipoOk =
            tipo==="" || item.tipo===tipo;

        const pesquisaOk =

            item.descricao.toLowerCase().includes(pesquisa) ||

            item.categoria.toLowerCase().includes(pesquisa);

        return categoriaOk && tipoOk && pesquisaOk;

    });

    if(dados.length===0){

        lista.innerHTML=`

        <tr>

            <td colspan="7" style="text-align:center;padding:40px">

                Nenhuma movimentação encontrada.

            </td>

        </tr>

        `;

        return;

    }

    dados.forEach((item)=>{

        const indiceOriginal =
            movimentacoes.indexOf(item);

        lista.innerHTML += `

        <tr>

            <td>${item.data}</td>

            <td>${item.descricao}</td>

            <td>${item.categoria}</td>

            <td>${item.pagamento}</td>

            <td>${item.tipo}</td>

            <td>${moeda(item.valor)}</td>

            <td>

                <button
                onclick="editar(${indiceOriginal})">

                ✏️

                </button>

                <button
                onclick="excluir(${indiceOriginal})">

                🗑️

                </button>

            </td>

        </tr>

        `;

    });

}

// ==============================
// ADICIONAR
// ==============================

function adicionarMovimentacao(){

const descricao=
document.getElementById("descricao").value;

const valor=
parseFloat(
document.getElementById("valor").value
);

const data=
document.getElementById("data").value;

const tipo=
document.getElementById("tipo").value;

const categoria=
document.getElementById("categoria").value;

const pagamento =
document.getElementById("pagamento").value;

// validação

if(

descricao==="" ||

isNaN(valor) ||

data===""

){

alert("Preencha todos os campos.");

return;

}

movimentacoes.push({

descricao,

valor,

data,

tipo,

categoria,

pagamento

});

salvar();

atualizarTabela();

atualizarDashboard();

atualizarGraficos();

atualizarEstatisticas();

atualizarMeta();

limparFormulario();

}

// ==============================
// LIMPAR
// ==============================

function limparFormulario(){

document.getElementById("descricao").value="";

document.getElementById("valor").value="";

document.getElementById("data").value="";

document.getElementById("tipo").selectedIndex=0;

document.getElementById("categoria").selectedIndex=0;

document.getElementById("pagamento").selectedIndex = 0;

}

// ==============================
// INICIAR
// ==============================

atualizarTabela();

atualizarDashboard();

/* ==========================================================
   EDITAR MOVIMENTAÇÃO
========================================================== */

let indiceEdicao = -1;

function editar(index){

    indiceEdicao = index;

    const item = movimentacoes[index];

    document.getElementById("editarDescricao").value = item.descricao;
    document.getElementById("editarValor").value = item.valor;
    document.getElementById("editarData").value = item.data;
    document.getElementById("editarTipo").value = item.tipo;

    document.getElementById("modalEditar").style.display = "flex";

}

document.getElementById("btnCancelar").onclick = function(){

    document.getElementById("modalEditar").style.display = "none";

}

document.getElementById("btnSalvar").onclick = function(){

    movimentacoes[indiceEdicao].descricao =
        document.getElementById("editarDescricao").value;

    movimentacoes[indiceEdicao].valor =
        Number(document.getElementById("editarValor").value);

    movimentacoes[indiceEdicao].data =
        document.getElementById("editarData").value;

    movimentacoes[indiceEdicao].tipo =
        document.getElementById("editarTipo").value;

    salvar();

    atualizarTabela();

    atualizarDashboard();

    atualizarGraficos();

    document.getElementById("modalEditar").style.display="none";

}

/* ==========================================================
   EXCLUIR
========================================================== */

function excluir(index){

    if(!confirm("Deseja realmente excluir esta movimentação?")){

        return;

    }

    movimentacoes.splice(index,1);

    salvar();

    atualizarTabela();

    atualizarDashboard();

    atualizarGraficos();

}

/* ==========================================================
   PESQUISA
========================================================== */

const campoPesquisa = document.getElementById("buscar");

campoPesquisa.addEventListener("keyup",function(){

    const texto=this.value.toLowerCase();

    const linhas=document.querySelectorAll("#lista tr");

    linhas.forEach(linha=>{

        linha.style.display=

        linha.innerText.toLowerCase().includes(texto)

        ?""

        :"none";

    });

});

/* ==========================================================
   TEMA ESCURO
========================================================== */

const btnTema=document.getElementById("tema");

if(localStorage.getItem("tema")=="dark"){

    document.body.classList.add("dark");

}

btnTema.onclick=function(){

    document.body.classList.toggle("dark");

    localStorage.setItem(

        "tema",

        document.body.classList.contains("dark")

        ?"dark"

        :"light"

    );

}

/* ==========================================================
   GRÁFICOS
========================================================== */

let graficoLinha = null;
let graficoPizza = null;

function atualizarGraficos(){

    const ctxLinha = document.getElementById("graficoLinha");
    const ctxPizza = document.getElementById("graficoPizza");

    if(!ctxLinha || !ctxPizza) return;

    let totalEntradas = 0;
    let totalSaidas = 0;

    const categorias = {};

    movimentacoes.forEach(item=>{

        if(item.tipo === "Entrada"){

            totalEntradas += Number(item.valor);

        }else{

            totalSaidas += Number(item.valor);

            categorias[item.categoria] =
                (categorias[item.categoria] || 0)
                + Number(item.valor);

        }

    });

    if(graficoLinha){

        graficoLinha.destroy();

    }

    if(graficoPizza){

        graficoPizza.destroy();

    }

    graficoLinha = new Chart(ctxLinha,{

        type:"bar",

        data:{

            labels:["Entradas","Saídas"],

            datasets:[{

                label:"Valor (R$)",

                data:[totalEntradas,totalSaidas]

            }]

        },

        options:{

            responsive:true

        }

    });

    graficoPizza = new Chart(ctxPizza,{

        type:"doughnut",

        data:{

            labels:Object.keys(categorias),

            datasets:[{

                data:Object.values(categorias)

            }]

        },

        options:{

            responsive:true,

            plugins:{

                legend:{

                    position:"bottom"

                }

            }

        }

    });

}

atualizarGraficos();

/* ==========================================================
   NOTIFICAÇÕES (TOAST)
========================================================== */

function mostrarToast(mensagem, tipo = "sucesso") {

    const toast = document.createElement("div");

    toast.className = "toast " + tipo;

    toast.innerHTML = mensagem;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("mostrar");
    }, 100);

    setTimeout(() => {

        toast.classList.remove("mostrar");

        setTimeout(() => {

            toast.remove();

        },300);

    },3000);

}

/* ==========================================================
   EXPORTAR BACKUP JSON
========================================================== */

function exportarBackup(){

    const blob = new Blob(

        [JSON.stringify(movimentacoes,null,2)],

        {type:"application/json"}

    );

    const link=document.createElement("a");

    link.href=URL.createObjectURL(blob);

    link.download="financehub-backup.json";

    link.click();

}

/* ==========================================================
   IMPORTAR BACKUP
========================================================== */

function importarBackup(event){

    const arquivo=event.target.files[0];

    if(!arquivo) return;

    const leitor=new FileReader();

    leitor.onload=function(e){

        movimentacoes=JSON.parse(e.target.result);

        salvar();

        atualizarTabela();

        atualizarDashboard();

        atualizarGraficos();

        atualizarEstatisticas();

        mostrarToast("Backup restaurado com sucesso.");

    }

    leitor.readAsText(arquivo);

}

/* ==========================================================
   ESTATÍSTICAS
========================================================== */

function atualizarEstatisticas(){

    let maiorEntrada=0;
    let maiorSaida=0;
    let totalEntradas=0;
    let totalSaidas=0;

    movimentacoes.forEach(item=>{

        if(item.tipo==="Entrada"){

            totalEntradas+=item.valor;

            if(item.valor>maiorEntrada){

                maiorEntrada=item.valor;

            }

        }else{

            totalSaidas+=item.valor;

            if(item.valor>maiorSaida){

                maiorSaida=item.valor;

            }

        }

    });

    console.table({

        entradas:totalEntradas,

        saidas:totalSaidas,

        maiorEntrada,

        maiorSaida

    });

}

/* ==========================================================
   META FINANCEIRA
========================================================== */

let metaMensal=5000;

function atualizarMeta(){

    let saldoAtual=0;

    movimentacoes.forEach(item=>{

        saldoAtual += item.tipo==="Entrada"

        ? item.valor

        : -item.valor;

    });

    const percentual=Math.min(

        (saldoAtual/metaMensal)*100,

        100

    );

    const barra=document.querySelector(".barra div");

    if(barra){

        barra.style.width=percentual+"%";

    }

}

/* ==========================================================
   CALENDÁRIO
========================================================== */

function gerarCalendario(){

    const calendario=document.getElementById("calendar");

    if(!calendario) return;

    const hoje=new Date();

    calendario.innerHTML=

    `<h2>${hoje.toLocaleDateString("pt-BR")}</h2>`;

}

/* ==========================================================
   RELATÓRIO
========================================================== */

function gerarRelatorio(){

    let entradas=0;
    let saidas=0;

    movimentacoes.forEach(item=>{

        if(item.tipo==="Entrada"){

            entradas+=item.valor;

        }else{

            saidas+=item.valor;

        }

    });

    alert(

`RELATÓRIO

Entradas: ${moeda(entradas)}

Saídas: ${moeda(saidas)}

Saldo: ${moeda(entradas-saidas)}

Movimentações: ${movimentacoes.length}`

    );

}

/* ==========================================================
   INICIALIZAÇÃO
========================================================== */

window.onload=function(){

    atualizarTabela();

    atualizarDashboard();

    atualizarGraficos();

    atualizarMeta();

    atualizarEstatisticas();

    gerarCalendario();

    mostrarToast("FinanceHub carregado com sucesso.");

}

document
.getElementById("filtroCategoria")
.addEventListener("change", atualizarTabela);

document
.getElementById("filtroTipo")
.addEventListener("change", atualizarTabela);

document
.getElementById("buscar")
.addEventListener("keyup", atualizarTabela);
