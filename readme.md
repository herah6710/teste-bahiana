Esse repositório contém minha solução para a avaliação (Parte 1 e Parte 2).

--Linguagem

Usei JavaScript com Node.js. Não precisa instalar nenhuma biblioteca extra, só ter o Node instalado na máquina.

--Como rodar a Parte 1

Com o Node instalado, é só rodar:

```
node index.js
```

O programa já vem com os produtos dos exemplos que já veio no pdf (Arroz, Feijão e Óleo). Me dei a liberdade de colocar mais uma função: depois de rodar, ele pergunta se quer adicionar mais produtos. é só digitar "s" e informar nome, quantidade e preço. Quando não quiser adicionar mais nada, digita "n" e ele mostra o total da compra.

Fiz também o diferencial: Se passar de R$ 100, ele já aplica o desconto de 10% e mostra valor original, desconto e valor final.

--Parte 2 - SQL

As 3 consultas pedidas estão no arquivo `queries.sql`:

1. Valor total de cada compra
2. Produto mais vendido
3. Quantidade comprada de cada produto (incluindo os que não têm compra registrada)