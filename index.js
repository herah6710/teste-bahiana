//Parte 1

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


const produtos = [
    { nome: "Arroz", quantidade: 2, precoUnitario: 15.00 },
    { nome: "Feijão", quantidade: 1, precoUnitario: 8.00 },
    { nome: "Óleo", quantidade: 3, precoUnitario: 5.00 }
];


function calcularTotal() {
    let valorTotal = 0;

    console.log("\nItens da compra:");

    for (let i = 0; i < produtos.length; i++) {
        const produto = produtos[i];

        // validação dos dados do produto
        if (produto.quantidade <= 0) {
            console.log(`Erro: quantidade inválida para o produto ${produto.nome}`);
            continue;
        }

        if (produto.precoUnitario < 0) {
            console.log(`Erro: preço inválido para o produto ${produto.nome}`);
            continue;
        }

        const valorItem = produto.quantidade * produto.precoUnitario;
        valorTotal += valorItem;

        console.log(`${produto.nome} - Qtd: ${produto.quantidade} - Preço unit: R$ ${produto.precoUnitario.toFixed(2)} - Subtotal: R$ ${valorItem.toFixed(2)}`);
    }

    console.log("\nValor total da compra: R$ " + valorTotal.toFixed(2));

    // Diferencial pedido
    if (valorTotal > 100) {
        const desconto = valorTotal * 0.10;
        const valorFinal = valorTotal - desconto;

        console.log("\n--- Desconto aplicado ---");
        console.log("Valor original: R$ " + valorTotal.toFixed(2));
        console.log("Desconto (10%): R$ " + desconto.toFixed(2));
        console.log("Valor final: R$ " + valorFinal.toFixed(2));
    }

    rl.close();
}

//funcao extra
function perguntarProduto() {
    rl.question("\nDeseja adicionar um produto? (s/n) ", (resposta) => {
        if (resposta.toLowerCase() === "s") {
            rl.question("Nome do produto: ", (nome) => {
                rl.question("Quantidade: ", (quantidade) => {
                    rl.question("Preço unitário: ", (preco) => {

                        produtos.push({
                            nome: nome,
                            quantidade: Number(quantidade),
                            precoUnitario: Number(preco)
                        });

                        perguntarProduto();
                    });
                });
            });
        } else {
            calcularTotal();
        }
    });
}

console.log("Produtos já cadastrados no sistema:");
produtos.forEach(p => console.log("- " + p.nome));

perguntarProduto();