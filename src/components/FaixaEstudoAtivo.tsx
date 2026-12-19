import { Link } from "@tanstack/react-router";
import { useEdital } from "@/lib/edital";
import { modoHoje } from "@/lib/estudo-ativo";
import { useEstudos } from "@/lib/plano-edital";

/**
 * Regra dele (19/12/2026): "Trocar banca ou cargo o sistema tem que
 * trazer o que vai ser estudado e a banca" — em todas as telas, a
 * faixa mostra banca, cargo e a matéria de hoje daquele estudo.
 * No TJ SP (VUNESP) não aparece: a tela já é a dele.
 */
export function FaixaEstudoAtivo() {
  const { edital } = useEdital();
  const estudos = useEstudos();
  const { modo, estudo } = modoHoje(estudos, edital.bancaAtiva ?? "", edital.cargoAtivo ?? "");
  if (modo === "tj-sp") return null;
  if (modo === "sem-estudo") {
    return (
      <p className="mb-3 rounded-xl border border-border bg-card px-4 py-2.5 text-sm">
        <strong>
          {edital.bancaAtiva}
          {edital.cargoAtivo ? ` · ${edital.cargoAtivo}` : ""}
        </strong>{" "}
        — sem estudo salvo para esta banca/cargo.{" "}
        <Link to="/editais" className="font-semibold text-primary">
          Abrir Meus editais
        </Link>
      </p>
    );
  }
  const hoje = new Date().toISOString().slice(0, 10);
  const dia = estudo!.plano.find((d) => d.data >= hoje) ?? estudo!.plano[0];
  const materiasHoje = dia ? [...new Set(dia.blocos.map((b) => b.materia))].join(" · ") : "";
  return (
    <p className="mb-3 rounded-xl border border-[#14532d] bg-[#dcfce7] px-4 py-2.5 text-sm text-[#14532d]">
      <strong>
        {estudo!.banca} · {estudo!.cargo.nome}
      </strong>
      {estudo!.dataProva ? ` · prova ${estudo!.dataProva}` : ""}
      {materiasHoje ? (
        <>
          {" "}
          — hoje: <strong>{materiasHoje}</strong>
        </>
      ) : null}{" "}
      <Link to="/editais" className="font-semibold underline">
        Abrir estudo
      </Link>
    </p>
  );
}
