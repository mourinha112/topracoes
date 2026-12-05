import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import AvisoAtualizacao, { AVISO_ATUALIZACAO_ATIVO } from './components/AvisoAtualizacao';
import AvisoConcluido, { AVISO_CONCLUIDO_ATIVO } from './components/AvisoConcluido';
import AvisoIfood, { AVISO_IFOOD_ATIVO } from './components/AvisoIfood';

/*
 * Tres aplicacoes moram no mesmo deploy:
 *
 *   /          loja online, publica  (o dominio da loja abre aqui)
 *   /painel    painel da loja: pedidos, catalogo e metricas
 *   /admin     sistema de gestao completo (PDV)
 *
 * Cada uma roda no seu proprio `basename`, entao as rotas internas de cada
 * uma se escrevem como se ela fosse a raiz — o React Router poe e tira o
 * prefixo sozinho, e nenhum link precisou ser reescrito.
 */
function qualApp(caminho) {
  if (/^\/painel(\/|$)/.test(caminho)) return { nome: 'painel', base: '/painel' };
  if (/^\/admin(\/|$)/.test(caminho)) return { nome: 'gestao', base: '/admin' };
  return { nome: 'loja', base: undefined };
}

const app = qualApp(window.location.pathname);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename={app.base}>
      <App qual={app.nome} />
    </BrowserRouter>
    {AVISO_ATUALIZACAO_ATIVO && <AvisoAtualizacao />}
    {!AVISO_ATUALIZACAO_ATIVO && AVISO_IFOOD_ATIVO && <AvisoIfood />}
    {!AVISO_ATUALIZACAO_ATIVO && !AVISO_IFOOD_ATIVO && AVISO_CONCLUIDO_ATIVO && <AvisoConcluido />}
  </React.StrictMode>
);
