import './App.css';
import React, { useState, useMemo } from "react";

const PRODUTOS = [
  { id: 1, nome: "Hambúrguer", preco: 25, categoria: "Pratos", descricao: "Hambúrguer artesanal" },
  { id: 2, nome: "Pizza", preco: 40, categoria: "Pratos", descricao: "Pizza de mussarela" },
  { id: 3, nome: "Refrigerante", preco: 7, categoria: "Bebidas", descricao: "Lata 350ml" },
  { id: 4, nome: "Suco", preco: 10, categoria: "Bebidas", descricao: "Suco natural" },
  { id: 5, nome: "Sorvete", preco: 12, categoria: "Sobremesas", descricao: "Sorvete de chocolate" }
];

function Header() {
  return (
    <header style={{ padding: 16, background: "#222", color: "#fff" }}>
      <h1>Sistema de Pedidos</h1>
    </header>
  );
}

function Filtros({ busca, setBusca, categoria, setCategoria, ordenacao, setOrdenacao }) {
  return (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "16px 0" }}>
      <input
        placeholder="Buscar..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />

      <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
        <option value="">Todas categorias</option>
        <option value="Pratos">Pratos</option>
        <option value="Bebidas">Bebidas</option>
        <option value="Sobremesas">Sobremesas</option>
      </select>

      <select value={ordenacao} onChange={(e) => setOrdenacao(e.target.value)}>
        <option value="">Sem ordenação</option>
        <option value="menor">Menor preço</option>
        <option value="maior">Maior preço</option>
        <option value="az">A-Z</option>
      </select>
    </div>
  );
}

function ItemProduto({ produto, onAdd }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 12, borderRadius: 8 }}>
      <h3>{produto.nome}</h3>
      <p>{produto.descricao}</p>
      <p><b>R$ {produto.preco.toFixed(2)}</b></p>
      <button onClick={() => onAdd(produto)}>Adicionar</button>
    </div>
  );
}

function ListaProdutos({ produtos, onAdd }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
      {produtos.map((p) => (
        <ItemProduto key={p.id} produto={p} onAdd={onAdd} />
      ))}
    </div>
  );
}

function Carrinho({ itens, onRemove, onChangeQtd, onFinalizar }) {
  const total = itens.reduce((acc, i) => acc + i.preco * i.qtd, 0);

  return (
    <div style={{ marginTop: 24, borderTop: "2px solid #eee", paddingTop: 16 }}>
      <h2>Carrinho</h2>

      {itens.length === 0 && <p>Carrinho vazio</p>}

      {itens.map((i) => (
        <div key={i.id} style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span>{i.nome}</span>
          <input
            type="number"
            min="1"
            value={i.qtd}
            onChange={(e) => onChangeQtd(i.id, Number(e.target.value))}
            style={{ width: 60 }}
          />
          <span>R$ {(i.preco * i.qtd).toFixed(2)}</span>
          <button onClick={() => onRemove(i.id)}>Remover</button>
        </div>
      ))}

      <h3>Total: R$ {total.toFixed(2)}</h3>
      <button disabled={itens.length === 0} onClick={onFinalizar}>
        Finalizar Pedido
      </button>
    </div>
  );
}


export default function App() {
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("");
  const [ordenacao, setOrdenacao] = useState("");
  const [carrinho, setCarrinho] = useState([]);

  const produtosFiltrados = useMemo(() => {
    let lista = [...PRODUTOS];

    if (busca) {
      lista = lista.filter((p) => p.nome.toLowerCase().includes(busca.toLowerCase()));
    }

    if (categoria) {
      lista = lista.filter((p) => p.categoria === categoria);
    }

    if (ordenacao === "menor") lista.sort((a, b) => a.preco - b.preco);
    if (ordenacao === "maior") lista.sort((a, b) => b.preco - a.preco);
    if (ordenacao === "az") lista.sort((a, b) => a.nome.localeCompare(b.nome));

    return lista;
  }, [busca, categoria, ordenacao]);

  function adicionar(produto) {
    setCarrinho((prev) => {
      const existe = prev.find((i) => i.id === produto.id);
      if (existe) {
        return prev.map((i) => i.id === produto.id ? { ...i, qtd: i.qtd + 1 } : i);
      }
      return [...prev, { ...produto, qtd: 1 }];
    });
  }

  function remover(id) {
    setCarrinho((prev) => prev.filter((i) => i.id !== id));
  }

  function alterarQtd(id, qtd) {
    setCarrinho((prev) => prev.map((i) => i.id === id ? { ...i, qtd } : i));
  }

  function finalizarPedido() {
    alert("Pedido enviado para a cozinha com sucesso!");
    setCarrinho([]);
  }

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <Header />

      <Filtros
        busca={busca}
        setBusca={setBusca}
        categoria={categoria}
        setCategoria={setCategoria}
        ordenacao={ordenacao}
        setOrdenacao={setOrdenacao}
      />

      <ListaProdutos produtos={produtosFiltrados} onAdd={adicionar} />

      <Carrinho
        itens={carrinho}
        onRemove={remover}
        onChangeQtd={alterarQtd}
        onFinalizar={finalizarPedido}
      />

      <footer>Alyson Delmiro Carneiro</footer>
    </div>
  );

}
