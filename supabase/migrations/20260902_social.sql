-- Dispatcher de posts para LinkedIn y Threads.
--
-- Tres tablas y una separacion deliberada entre ellas:
--
--   social_ideas  = materia prima. Un hito que paso de verdad, con su rastro
--                   (commit, fichero de memoria, apunte de bitacora). No se
--                   publica: se cita.
--   social_posts  = el texto redactado a partir de una idea. Vive aparte
--                   porque una misma idea puede reescribirse varias veces sin
--                   perder de donde salio.
--   social_tokens = las credenciales de cada red.
--
-- Se separan ideas y posts porque el borrador se descarta con frecuencia y la
-- idea no: si se guardaran juntos, descartar un texto mal escrito borraria
-- tambien el rastro del hito y el recolector volveria a proponerlo manana.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Ideas
-- ---------------------------------------------------------------------------

create table if not exists social_ideas (
  id uuid primary key default gen_random_uuid(),

  -- Identidad estable del hito: sha del commit, ruta del fichero de memoria,
  -- id del apunte de bitacora. Es unica para que el recolector pueda correr
  -- todos los dias sin duplicar lo que ya propuso.
  huella text not null unique,

  origen text not null check (origen in ('git', 'memoria', 'sesion', 'bitacora', 'manual')),
  proyecto text not null,
  titulo text not null,
  detalle text,

  -- De donde salio, en texto legible: "commit a3f21b en camsmark",
  -- "champion_motors_zoho.md". Sirve para volver a la fuente al revisar.
  referencia text,

  fecha date,

  -- 0-100. Cuanto vale como post publico, no cuanto costo resolverlo.
  -- Arreglar un typo puede haber tardado horas y seguir sin interesarle a nadie.
  interes smallint not null default 50 check (interes between 0 and 100),

  estado text not null default 'nueva' check (estado in ('nueva', 'usada', 'descartada')),

  created_at timestamptz not null default now()
);

create index if not exists social_ideas_pendientes_idx
  on social_ideas (estado, interes desc, fecha desc);

-- ---------------------------------------------------------------------------
-- Posts
-- ---------------------------------------------------------------------------

create table if not exists social_posts (
  id uuid primary key default gen_random_uuid(),

  -- on delete set null: si se limpia una idea vieja, el post ya publicado
  -- sigue existiendo. Perder el historico de lo publicado seria peor que
  -- perder el enlace a su origen.
  idea_id uuid references social_ideas (id) on delete set null,

  titulo text not null,
  texto_linkedin text not null,
  texto_threads text not null,

  redes text[] not null default array['linkedin', 'threads'],

  -- A quien le habla el post. Cambia el CTA por completo: a un cliente se le
  -- ofrece resolverle el problema, a quien contrata se le muestra criterio.
  -- Un post que intenta las dos cosas a la vez no consigue ninguna.
  objetivo text not null default 'cliente'
    check (objetivo in ('cliente', 'trabajo')),

  -- El pilar de contenido bajo el que cae. Publicar sin pilares produce un
  -- muro de anecdotas sueltas; con ellos, tres meses de posts suman a una
  -- reputacion concreta.
  pilar text,

  -- La llamada a la accion, guardada aparte del cuerpo para poder revisarla de
  -- un vistazo en el panel sin releer el post entero.
  cta text,

  estado text not null default 'borrador'
    check (estado in ('borrador', 'aprobado', 'publicado', 'descartado', 'error')),

  -- Cuando debe salir. Null en un post aprobado significa "en cuanto pases".
  programado_para timestamptz,

  -- Por red: { "linkedin": { "ok": true, "url": "...", "id": "..." } }
  resultado jsonb not null default '{}'::jsonb,

  -- Ultimo fallo en texto plano, para verlo en el panel sin abrir el jsonb.
  error text,

  -- Marca de que ya se aviso por Telegram, para que el cron no lo mande dos veces.
  avisado_en timestamptz,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists social_posts_cola_idx
  on social_posts (estado, programado_para);

-- ---------------------------------------------------------------------------
-- Tokens
-- ---------------------------------------------------------------------------

create table if not exists social_tokens (
  red text primary key check (red in ('linkedin', 'threads')),

  access_token text not null,
  refresh_token text,

  -- urn:li:person:XXXX en LinkedIn, el id numerico de usuario en Threads.
  cuenta_id text,

  -- Ambas redes emiten tokens de ~60 dias. Guardar la caducidad permite
  -- avisar antes de que el dispatcher falle en silencio un lunes cualquiera.
  expira_en timestamptz,

  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- RLS
-- ---------------------------------------------------------------------------
-- Todo el acceso pasa por la service_role del servidor (igual que leads y
-- trabajos). Se activa RLS sin politicas: la service_role la ignora, y
-- cualquier clave anonima que se filtre no lee nada. social_tokens guarda
-- credenciales de publicacion, asi que aqui importa mas que en el resto.

alter table social_ideas enable row level security;
alter table social_posts enable row level security;
alter table social_tokens enable row level security;
