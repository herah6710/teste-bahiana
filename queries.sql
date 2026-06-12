-- Questão 1

SELECT
  c.ID_Compra,
  p.Nome_Produto,
  c.Quantidade,
  p.Preco_Unitario,
  c.Quantidade * p.Preco_Unitario AS Valor_Total
FROM Compras c
JOIN Produtos p ON c.ID_Produto = p.ID_Produto;


-- Questão 2

SELECT
  p.ID_Produto,
  p.Nome_Produto,
  SUM(c.Quantidade) AS Quantidade_Total
FROM Compras c
JOIN Produtos p ON c.ID_Produto = p.ID_Produto
GROUP BY p.ID_Produto, p.Nome_Produto
ORDER BY Quantidade_Total DESC
LIMIT 1;


-- Questão 3

SELECT
  p.ID_Produto,
  p.Nome_Produto,
  SUM(c.Quantidade) AS Quantidade_Total
FROM Produtos p
LEFT JOIN Compras c ON p.ID_Produto = c.ID_Produto
GROUP BY p.ID_Produto, p.Nome_Produto;