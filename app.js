/*import { exibirEstoque, addCarrinho, calcularTotalBruto, validarCupom } from "./biblioteca.js";

let estoqueProdutos = [
["Notebook", "3500.00", "3"], // [Nome, Preço, Quantidade em Estoque]
["Mouse Gamer", "120.00", "10"],
["Teclado Mecânico", "250.00", "5"],
["Monitor UltraWide", "1500.00", "2"]
];

let carrinhoCompras = []; // Estrutura futura esperada: ["Nome", "Preço", "Qtd Comprada"],

let rodando = true;

do{
    let nd = prompt("Digite uma das opções:\n[1] Ver Catálogo e Estoque\n[2] Adicionar ao Carrinho\n[3] Visualizar Carrinho Atual\n[4] Finalizar Compra (Checkout)\n[5] Cancelar e Sair do Sistema") // os casos precisam ser uma string para funcionar com o prompt
    switch (nd){
    case "1": // mostrar produtos feito
    alert(estoqueProdutos, "Estoque");
    break;
    case "2": // adicionar ao carrinho feito
    const produto = prompt("Qual produto você deseja:");
    switch (produto){
    case "Notebook":
    const unidades1 = prompt("Quantas unidades?");
    if (unidades1 <= 3)
        alert("Produto adicionado ao carrinho!")
    else{
        alert("Não temos essa quantidade desse produto")
    }
    carrinhoCompras.push("Notebook: | " + "R$" + 3500 * unidades1 + " | Quantidade: " + unidades1)
    estoqueProdutos.pop() // está tirando a última matriz
        break;
    case "Mouse Gamer":
    const unidades2 = prompt("Quantas unidades?");
    if (unidades2 <= 10)
        alert("Produto adicionado ao carrinho!")
    else{
        alert("Não temos essa quantidade desse produto")
    }
    carrinhoCompras.push("Mouse Gamer: | " + "R$" + 120 * unidades2 + " | Quantidade: " + unidades2)
    break;
    case "Teclado Mecânico":
    const unidades3 = prompt("Quantas unidades?");
    if (unidades3 <= 5)
        alert("Produto adicionado ao carrinho!")
    else{
        alert("Não temos essa quantidade desse produto")
    }
    carrinhoCompras.push("Teclado Mecânico: | " + "R$" + 250 * unidades3 + " | Quantidade: " + unidades3)
    break;
    case "Monitor Ultrawide":
    const unidades4 = prompt("Quantas unidades?");
    if (unidades4 <= 2)
        alert("Produto adicionado ao carrinho!")
    else{
        alert("Não temos essa quantidade desse produto")
    }
    carrinhoCompras.push("Monitor Ultrawide: | " + "R$" + 1500 * unidades4 + " | Quantidade: " + unidades4)
    default:
    alert("Não temos esse produto")
}
    break;
    case "3":
    alert("Abrindo Carrinho"); // ver carrinho atual
    alert(carrinhoCompras)
    break;
    case "4":
    let valorFinal = 0.0;
            if(prompt("Finalizando compra...\nDeseja adicionar um cupom?\n[1] Sim\n[2] Não") == "1"){
                valorFinal = validarCupom(calcularTotalBruto(carrinhoCompras), prompt("Digite o códgo do cupom"))
            }else{
                valorFinal = calcularTotalBruto(carrinhoCompras)
            }
            alert(`O total da sua compra foi de R$ ${valorFinal}\nVolte sempre :)`);
            break;
    case "5":
    alert("Removendo itens e saindo...");
    rodando = false;
    break;
    default:
    alert("Código de ciclo desconhecido")
} 
} while(rodando == true);


Gabarito */
import { exibirEstoque, addCarrinho, calcularTotalBruto, validarCupom, formatarMoeda } from "./biblioteca.js";

let estoqueProdutos = [
["Notebook", 3500.00, 3], // [Nome, Preço, Quantidade em Estoque]
["Mouse Gamer", 120.00, 10],
["Teclado Mecânico", 250.50, 5],
["Monitor UltraWide", 1500.00, 2]
];

let carrinhoCompras = []; // Estrutura futura esperada: [ ["Nome", "Preço", "Qtd Comprada"],... ]

let menu = "";
do{
    menu = prompt("[1] Ver Catálogo e Estoque\n[2] Adicionar ao Carrinho\n[3] Visualizar Carrinho Atual\n[4] Finalizar Compra (Checkout)\n[5] Cancelar e Sair");
    switch(menu){
        case "1":
            exibirEstoque(estoqueProdutos, "Estoque");
            break
        case "2":
            addCarrinho(estoqueProdutos, carrinhoCompras);
            break
        case "3":
            exibirEstoque(carrinhoCompras, "Unidades"); // Igual ao 1., só recebe um argumento diferente
            break
        case "4":
            let valorFinal = calcularTotalBruto(carrinhoCompras);
            if(prompt("Finalizando compra...\nDeseja adicionar um cupom?\n[1] Sim\n[2] Não") == "1"){
                let desconto = validarCupom(valorFinal, prompt("Digite o código do cupom"))
                valorFinal = calcularTotalBruto(carrinhoCompras) - desconto;
            }
            alert(`
EXTRATO DO CLIENTE\n
=========================================\n
Subtotal Bruto: ${formatarMoeda(calcularTotalBruto(carrinhoCompras))}\n
-----------------------------------------\n
TOTAL FINAL A PAGAR: ${formatarMoeda(valorFinal)}\n
=========================================\n
Obrigado por comprar conosco!`)
            break
        case "5":
            break
        default:
            alert("Opção inválida, tente novamente.")
    }
}while(menu!="5")
// estudar lógica para backend e próximas uc's