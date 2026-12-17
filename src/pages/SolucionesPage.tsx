import { Link } from 'react-router-dom';
import { InternalPage } from '../components/layout/InternalPage';
import { PageHead } from '../components/seo/PageHead';
import { SchemaMarkup } from '../components/seo/SchemaMarkup';
import { appsContent } from '../content/apps';
import './SolucionesPage.css';

const useCases = [
  {
    id: 'deals',
    question: '¿Qué versión del contrato está lista para firmar?',
    example: 'Cuando Compras y Legal revisan el mismo contrato, consulta el historial de cambios y envía la versión aprobada a firma electrónica.',
    label: 'Gestión de contratos con IA (CLM)',
    icon: '/DEALS_Transp_BG.svg',
  },
  {
    id: 'cases',
    question: '¿Cuándo vence el plazo para responder a una resolución?',
    example: 'Vincula la resolución al expediente judicial o administrativo y configura una alerta para que el abogado responsable reciba el aviso antes del vencimiento.',
    label: 'Gestión de procesos legales',
    icon: '/CASES_Transp_BG.svg',
  },
  {
    id: 'archive',
    question: '¿Quién atiende cada solicitud que llega a Legal?',
    example: 'Recibe los documentos de las distintas áreas en una sola mesa de partes. Asigna cada solicitud a un responsable y sigue su avance hasta el cierre.',
    label: 'Expediente digital y mesa de partes',
    icon: '/ARCHIVE_Transp_BG.svg',
  },
  {
    id: 'tally',
    question: '¿Cuánto debe facturar tu estudio por cada caso?',
    example: 'Al cierre del mes, revisa las horas de cada abogado, las tarifas acordadas y los gastos del caso. Después de facturar, consulta el saldo pendiente de cobro.',
    label: 'Gestión de tiempo y facturación',
    icon: '/images/tally/tally-logo.svg',
  },
];

export const SolucionesPage = () => {
  const breadcrumbs = [
    { label: 'Inicio', path: '/' },
    { label: 'Soluciones', path: '/soluciones' }
  ];

  return (
    <>
      <PageHead
        title="Soluciones para equipos legales y estudios de abogados | Binder"
        description="Explora cómo usar Binder para gestionar contratos con IA, seguir procesos legales, atender solicitudes por mesa de partes y facturar horas por caso."
        canonicalUrl="/soluciones"
      />
      <SchemaMarkup type="breadcrumbList" data={{ breadcrumbs }} />
      <InternalPage
        title="Soluciones para equipos legales"
        breadcrumbs={breadcrumbs}
        contentClassName="soluciones-page"
      >
        {useCases.map(({ id, question, example, label, icon }) => {
          const app = appsContent.apps.find((item) => item.id === id);
          if (!app || app.status === 'development') return null;

          return (
            <section className="soluciones-page__row" key={id}>
              <div>
                <h2>{question}</h2>
                <p>{example}</p>
              </div>
              <Link className="soluciones-page__link" to={app.link}>
                <img src={icon} width="44" height="44" alt="" />
                <span>
                  <strong>{app.name}</strong> {label}
                </span>
              </Link>
            </section>
          );
        })}

        <section className="soluciones-page__row">
          <div>
            <h2>¿Por dónde empezar?</h2>
            <p>
              Piensa en un trámite que se retrase a menudo. En la demo podemos revisar
              juntos dónde se detiene y cómo gestionarlo con Binder.
            </p>
          </div>
          <Link className="soluciones-page__contact" to="/#contacto">
            Solicitar una demo de Binder
          </Link>
        </section>
      </InternalPage>
    </>
  );
};

