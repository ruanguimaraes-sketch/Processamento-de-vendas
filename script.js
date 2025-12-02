
// Abordagem Imperativa

const vendas = [150, 0, null, 300, 50, 10, 1200, "CANCELADA", 55];
const TAXA_DESCONTO = 0.9;

function calcularFaturamentoImperativo(listaVendas) {
    let faturamentoTotal = 0;

    for (let i = 0; i < listaVendas.length; i++) {
        const venda = listaVendas[i];
         if (typeof venda === 'number' && venda > 0) {
            const valorLiquido = venda * TAXA_DESCONTO;

            faturamentoTotal += valorLiquido;
        }
    }

    return faturamentoTotal;
    }

const faturamentoA = calcularFaturamentoImperativo(vendas);
console.log(`Faturamento Final (Abordagem Imperativa): R$ ${faturamentoA.toFixed(2)}`);

// Abordagem Funcional

const vendasFuncional = [150, 0, null, 300, 50, 10, 1200, "CANCELADA", 55];
const TAXA_DESCONTO_FUNCIONAL = 0.9;

const aplicarDesconto = (valor) => valor * TAXA_DESCONTO_FUNCIONAL;

const somarValores = (total, valorAtual) => total + valorAtual;


function calcularFaturamentoFuncional(listaVendas) {
    const faturamentoTotal = listaVendas
        .filter(venda => typeof venda === "number" && venda > 0 )      
        .map(aplicarDesconto)      
        .reduce(somarValores, 0);  

    return faturamentoTotal;
}

const faturamentoB = calcularFaturamentoFuncional(vendasFuncional);
console.log(`Faturamento Final (Abordagem Funcional): R$ ${faturamentoB.toFixed(2)}`);