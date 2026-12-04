-- Caderno Muse e Caderno Muse 2 no acervo na nuvem (decisão do dono, 04 Dez 2026).
-- Acrescenta as colunas que faltam para as questões dos cadernos:
--   cargo  text    — null = vale para os dois cargos; senão Escrevente/Oficial.
--   artigo text    — o artigo que decide, para classificar o Top 7 na leitura.
--   ano    integer — o ano da prova (hoje é adivinhado do nome da prova).
-- Só acrescenta colunas vazias: não quebra nada e não muda os dados existentes.
-- A política RLS existente (linhas do próprio usuário) já cobre as colunas novas.
-- Rodar no editor de SQL do Lovable ANTES do código novo que lê essas colunas.

ALTER TABLE public.questoes_extraidas
  ADD COLUMN IF NOT EXISTS cargo text,
  ADD COLUMN IF NOT EXISTS artigo text,
  ADD COLUMN IF NOT EXISTS ano integer;

CREATE INDEX IF NOT EXISTS questoes_extraidas_origem_idx
  ON public.questoes_extraidas (user_id, origem);
