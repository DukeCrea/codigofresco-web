import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { listarIdeasNuevas } from "@/app/lib/social/ideas";
import { listarPosts } from "@/app/lib/social/posts";
import {
  diasParaCaducar,
  nombrePilar,
  nombreRed,
  objetivos,
  pilares,
  redes,
  type Post,
} from "@/app/lib/social/tipos";
import { telegramConfigurado } from "@/app/lib/social/telegram";
import { listarTokens } from "@/app/lib/social/tokens";
import { Aviso, BotonPrimario, Campo, Selector } from "../campos";
import { isPanelAuthorized } from "../actions";
import { PanelHeader } from "../panel-header";
import {
  descartarIdea,
  descartarPost,
  desconectarRed,
  despacharAhora,
  guardarPost,
  programarPost,
  publicarAhora,
  volverABorrador,
} from "./acciones";
import { AreaConContador, Plegable } from "./editor";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Social | Panel DukeCrea",
  description: "Cola de posts para LinkedIn y Threads.",
  robots: { index: false, follow: false, nocache: true },
};

type Props = {
  searchParams?: Promise<{ aviso?: string; error?: string }>;
};

const zona = process.env.SOCIAL_TZ?.trim() || "America/Panama";

function cuando(iso?: string) {
  if (!iso) return "—";
  return new Intl.DateTimeFormat("es-PA", {
    timeZone: zona,
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(iso));
}

export default async function SocialPage({ searchParams }: Props) {
  if (!(await isPanelAuthorized())) {
    redirect("/panel?error=session");
  }

  const parametros = (await searchParams) || {};

  const [borradores, programados, publicados, ideas, tokens] = await Promise.all([
    listarPosts("borrador"),
    listarPosts("aprobado"),
    listarPosts("publicado", 20),
    listarIdeasNuevas(20),
    listarTokens(),
  ]);

  const fallidos = await listarPosts("error", 10);
  const porRed = new Map(tokens.map((token) => [token.red, token]));

  return (
    <div className="min-h-screen bg-black">
      <PanelHeader activo="social" />

      <main className="mx-auto max-w-5xl px-6 py-10 md:px-8">
        <Aviso mensaje={parametros.error} />
        {parametros.aviso && (
          <p className="mb-6 rounded-lg border border-lime-400/40 bg-lime-400/10 px-4 py-3 text-sm text-lime-100">
            {parametros.aviso}
          </p>
        )}

        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white">Social</h1>
            <p className="mt-1 text-sm text-gray-400">
              Los borradores los escribe el recolector en tu Mac. Aquí se aprueban y se publican.
            </p>
          </div>

          <form action={despacharAhora}>
            <button
              type="submit"
              className="rounded-lg border border-gray-700 px-4 py-2 text-sm font-semibold text-gray-300 transition hover:border-lime-400 hover:text-lime-300"
            >
              Despachar cola ahora
            </button>
          </form>
        </div>

        {/* ------------------------------------------------ Conexiones */}
        <section className="mb-10">
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-gray-500">
            Conexiones
          </h2>

          <div className="grid gap-3 sm:grid-cols-3">
            {redes.map((red) => {
              const token = porRed.get(red);
              const dias = token ? diasParaCaducar(token) : null;
              const caducado = dias !== null && dias < 0;

              return (
                <div
                  key={red}
                  className={`rounded-lg border p-4 ${
                    !token || caducado
                      ? "border-gray-800 bg-gray-950"
                      : dias !== null && dias <= 7
                        ? "border-amber-400/50 bg-amber-400/5"
                        : "border-lime-400/40 bg-lime-400/5"
                  }`}
                >
                  <p className="font-bold text-white">{nombreRed[red]}</p>

                  {!token && <p className="mt-1 text-xs text-gray-500">Sin conectar</p>}

                  {token && (
                    <p className="mt-1 text-xs text-gray-400">
                      {caducado
                        ? "Token caducado"
                        : dias === null
                          ? "Conectado"
                          : `Caduca en ${dias} día${dias === 1 ? "" : "s"}`}
                    </p>
                  )}

                  <div className="mt-3 flex gap-3 text-xs font-semibold">
                    <a
                      href={`/api/social/conectar/${red}`}
                      className="text-lime-400 transition hover:text-lime-300"
                    >
                      {token ? "Reconectar" : "Conectar"}
                    </a>

                    {token && (
                      <form action={desconectarRed}>
                        <input type="hidden" name="red" value={red} />
                        <button type="submit" className="text-gray-500 transition hover:text-red-400">
                          Desconectar
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              );
            })}

            <div className="rounded-lg border border-gray-800 bg-gray-950 p-4">
              <p className="font-bold text-white">Telegram</p>
              <p className="mt-1 text-xs text-gray-400">
                {telegramConfigurado() ? "Avisos activos" : "Sin configurar"}
              </p>
              <p className="mt-3 text-xs text-gray-600">
                {telegramConfigurado()
                  ? "Recibes cada borrador con botones."
                  : "Falta TELEGRAM_BOT_TOKEN / CHAT_ID."}
              </p>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ Borradores */}
        <Seccion titulo="Borradores" cantidad={borradores.length}>
          {borradores.length === 0 && (
            <Vacio texto="No hay borradores. Corre el recolector en tu Mac: npm run social" />
          )}

          {borradores.map((post) => (
            <EditorDePost key={post.id} post={post} />
          ))}
        </Seccion>

        {/* ------------------------------------------------ Con fallos */}
        {fallidos.length > 0 && (
          <Seccion titulo="Fallaron al publicar" cantidad={fallidos.length}>
            {fallidos.map((post) => (
              <EditorDePost key={post.id} post={post} />
            ))}
          </Seccion>
        )}

        {/* ------------------------------------------------ Programados */}
        <Seccion titulo="Programados" cantidad={programados.length}>
          {programados.length === 0 && <Vacio texto="Nada en cola." />}

          {programados.map((post) => (
            <div
              key={post.id}
              className="flex flex-wrap items-center gap-4 rounded-lg border border-gray-800 bg-gray-950 px-5 py-4"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-white">{post.titulo}</p>
                <p className="mt-0.5 text-xs text-gray-500">
                  {cuando(post.programadoPara) } · {post.redes.map((red) => nombreRed[red]).join(" + ")}
                </p>
              </div>

              <form action={volverABorrador}>
                <input type="hidden" name="id" value={post.id} />
                <button
                  type="submit"
                  className="text-xs font-semibold text-gray-400 transition hover:text-lime-300"
                >
                  Devolver a borrador
                </button>
              </form>
            </div>
          ))}
        </Seccion>

        {/* ------------------------------------------------ Ideas */}
        <Seccion titulo="Ideas en cola" cantidad={ideas.length}>
          {ideas.length === 0 && (
            <Vacio texto="El recolector no ha encontrado hitos nuevos todavía." />
          )}

          <div className="grid gap-2">
            {ideas.map((idea) => (
              <div
                key={idea.id}
                className="flex flex-wrap items-center gap-3 rounded-lg border border-gray-800 bg-gray-950 px-4 py-3"
              >
                <span className="rounded-full border border-gray-700 px-2 py-0.5 text-[11px] font-semibold text-gray-400">
                  {idea.interes}
                </span>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-white">{idea.titulo}</p>
                  <p className="truncate text-xs text-gray-600">
                    {idea.proyecto} · {idea.origen}
                    {idea.referencia ? ` · ${idea.referencia}` : ""}
                  </p>
                </div>

                <form action={descartarIdea}>
                  <input type="hidden" name="id" value={idea.id} />
                  <button
                    type="submit"
                    className="text-xs font-semibold text-gray-600 transition hover:text-red-400"
                  >
                    Descartar
                  </button>
                </form>
              </div>
            ))}
          </div>
        </Seccion>

        {/* ------------------------------------------------ Publicados */}
        <Seccion titulo="Publicados" cantidad={publicados.length}>
          {publicados.length === 0 && <Vacio texto="Todavía nada." />}

          <div className="grid gap-2">
            {publicados.map((post) => (
              <div
                key={post.id}
                className="flex flex-wrap items-center gap-3 rounded-lg border border-gray-800 bg-gray-950 px-4 py-3"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-white">{post.titulo}</p>
                  <p className="text-xs text-gray-600">{cuando(post.updatedAt)}</p>
                </div>

                <div className="flex gap-3 text-xs font-semibold">
                  {post.redes.map((red) => {
                    const resultado = post.resultado[red];
                    if (!resultado) return null;

                    return resultado.ok && resultado.url ? (
                      <a
                        key={red}
                        href={resultado.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-lime-400 transition hover:text-lime-300"
                      >
                        {nombreRed[red]} ↗
                      </a>
                    ) : (
                      <span key={red} className={resultado.ok ? "text-lime-400" : "text-red-400"}>
                        {nombreRed[red]}
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </Seccion>
      </main>
    </div>
  );
}

function Seccion({
  titulo,
  cantidad,
  children,
}: {
  titulo: string;
  cantidad: number;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-10">
      <h2 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-gray-500">
        {titulo}
        <span className="rounded-full bg-gray-900 px-2 py-0.5 text-[11px] text-gray-400">
          {cantidad}
        </span>
      </h2>
      <div className="grid gap-3">{children}</div>
    </section>
  );
}

function Vacio({ texto }: { texto: string }) {
  return (
    <p className="rounded-lg border border-dashed border-gray-800 px-5 py-6 text-center text-sm text-gray-600">
      {texto}
    </p>
  );
}

function EditorDePost({ post }: { post: Post }) {
  const resumen = (
    <div className="flex flex-wrap items-center gap-3">
      <span
        className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${
          post.objetivo === "trabajo"
            ? "border-cyan-400/40 bg-cyan-500/10 text-cyan-200"
            : "border-lime-400/40 bg-lime-500/10 text-lime-200"
        }`}
      >
        {post.objetivo === "trabajo" ? "Trabajo" : "Cliente"}
      </span>

      <span className="min-w-0 flex-1 truncate font-semibold text-white">{post.titulo}</span>

      <span className="text-xs text-gray-600">{nombrePilar(post.pilar)}</span>
    </div>
  );

  return (
    <Plegable resumen={resumen}>
      {post.error && (
        <p className="mb-4 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-200">
          {post.error}
        </p>
      )}

      <form action={guardarPost} className="grid gap-4">
        <input type="hidden" name="id" value={post.id} />

        <Campo etiqueta="Título interno" nombre="titulo" valor={post.titulo} />

        <AreaConContador
          etiqueta="LinkedIn"
          nombre="textoLinkedin"
          red="linkedin"
          valor={post.textoLinkedin}
          filas={12}
        />

        <AreaConContador
          etiqueta="Threads"
          nombre="textoThreads"
          red="threads"
          valor={post.textoThreads}
          filas={5}
        />

        <Campo
          etiqueta="Llamada a la acción"
          nombre="cta"
          valor={post.cta}
          ayuda="Lo que quieres que haga quien lo lea."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Selector
            etiqueta="Objetivo"
            nombre="objetivo"
            valor={post.objetivo}
            opciones={objetivos}
          />
          <Selector
            etiqueta="Pilar"
            nombre="pilar"
            valor={post.pilar}
            opciones={pilares.map((pilar) => pilar.id)}
          />
        </div>

        <fieldset className="grid gap-2">
          <legend className="text-xs font-semibold text-gray-400">Publicar en</legend>
          <div className="flex gap-4">
            {redes.map((red) => (
              <label key={red} className="flex items-center gap-2 text-sm text-gray-300">
                <input
                  type="checkbox"
                  name="redes"
                  value={red}
                  defaultChecked={post.redes.includes(red)}
                  className="h-4 w-4 accent-lime-400"
                />
                {nombreRed[red]}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="flex flex-wrap gap-3">
          <BotonPrimario>Guardar cambios</BotonPrimario>
        </div>
      </form>

      {/* Formularios aparte: un boton de publicar dentro del de edicion
          enviaria tambien los textos, y "publicar" no deberia guardar. */}
      <div className="mt-4 flex flex-wrap items-end gap-3 border-t border-gray-800 pt-4">
        <form action={publicarAhora}>
          <input type="hidden" name="id" value={post.id} />
          <button
            type="submit"
            className="rounded-lg bg-lime-400 px-4 py-2 text-sm font-bold text-gray-950 transition hover:bg-lime-300"
          >
            Publicar ahora
          </button>
        </form>

        <form action={programarPost} className="flex items-end gap-2">
          <input type="hidden" name="id" value={post.id} />
          <label className="grid gap-1 text-[11px] font-semibold text-gray-500">
            Programar
            <input
              type="datetime-local"
              name="programadoPara"
              className="rounded-lg border border-gray-800 bg-black px-3 py-2 text-sm text-white outline-none focus:border-lime-400"
            />
          </label>
          <button
            type="submit"
            className="rounded-lg border border-gray-700 px-4 py-2 text-sm font-semibold text-gray-300 transition hover:border-lime-400 hover:text-lime-300"
          >
            Programar
          </button>
        </form>

        <form action={descartarPost} className="ml-auto">
          <input type="hidden" name="id" value={post.id} />
          <button
            type="submit"
            className="text-sm font-semibold text-gray-600 transition hover:text-red-400"
          >
            Descartar
          </button>
        </form>
      </div>
    </Plegable>
  );
}
