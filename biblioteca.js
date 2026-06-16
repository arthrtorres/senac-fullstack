export function exibirEstoque(produtos, textoAlt){
    let resposta = "";
    let encontrado = false;
    for(let i=0; i<produtos.length; i++){
            encontrado = true
            resposta += `Produto: ${produtos[i][0]} | Preço: ${produtos[i][1]} | ${textoAlt}: ${produtos[i][2]}.\n`
        }
        if(encontrado){
           alert(resposta); 
        }else{
            alert("Nenhum produto encontrado.")
        }
        
}

export function addCarrinho(produtos, carrinho){
    let pesquisa = prompt("Digite o produto que quer comprar:");
    let encontrado = false;
    for(let i=0; i<produtos.length; i++){
        if((pesquisa.toLowerCase())==(produtos[i][0].toLowerCase())){
            encontrado = true
            let quantidade = parseInt(prompt("Quantos deseja comprar?"));
            if (quantidade<= produtos[i][2] ){
                produtos[i][2] -= quantidade;
                carrinho.push([produtos[i][0], produtos[i][1], quantidade])
            }else{
                alert("Estoque insuficiente.")
            }
        }
    } 
    if (!encontrado){
        alert("Produto indisponível")
    }


}

export function calcularTotalBruto(carrinho){
    let total = 0.0;
    for(let i=0; i<carrinho.length; i++){
        total += (carrinho[i][1] * carrinho[i][2]);
    }

    return total
}

export function validarCupom(totalBruto, stringCupom){
    if(stringCupom.trim().toUpperCase() == "PROMO10"){
        return totalBruto*(0.9)
    }else if(stringCupom.trim().toUpperCase() == "DESCONTO20"){
        return totalBruto*(0.8)
    }else{
        return totalBruto
    }
}