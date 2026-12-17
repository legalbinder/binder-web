// Solo el enlace de la campaña finalizada. El resto del sitio sigue siendo estático.
export const config = { matcher: '/eventos/webinar-legalops-binder-niubox' };

export default function middleware() {
  return new Response(
    '<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Evento finalizado | Binder</title><main><h1>Este evento ya finalizó</h1><p>Las inscripciones están cerradas.</p><a href="/">Volver a Binder</a></main></html>',
    {
      status: 410,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'X-Robots-Tag': 'noindex',
      },
    },
  );
}
