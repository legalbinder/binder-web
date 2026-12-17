import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Apps } from '../components/sections/Apps';
import { Contact } from '../components/sections/Contact';
import { Home } from '../components/sections/Home';
import { Solutions } from '../components/sections/Solutions';
import { WhyBinder } from '../components/sections/WhyBinder';
import { CLMPage } from '../pages/casos-uso/CLMPage';
import { CasesPage } from '../pages/casos-uso/CasesPage';
import { ExpedienteDigitalPage } from '../pages/casos-uso/ExpedienteDigitalPage';
import { TallyPage } from '../pages/casos-uso/TallyPage';
import { DiagnosticoLegalOpsPageGateStart } from '../pages/DiagnosticoLegalOpsPageGateStart';
import { GraciasPage } from '../pages/GraciasPage';
import { AvisoLegalPage } from '../pages/legal/AvisoLegalPage';
import { CookiesPage } from '../pages/legal/CookiesPage';
import { PrivacidadPage } from '../pages/legal/PrivacidadPage';
import { ReclamacionesPage } from '../pages/legal/ReclamacionesPage';
import { SeguridadPage } from '../pages/legal/SeguridadPage';
import { TerminosPage } from '../pages/legal/TerminosPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { PressPage, PressStoryPage } from '../features/prensa';
import { SobreBinderPage } from '../pages/SobreBinderPage';
import { SolucionesPage } from '../pages/SolucionesPage';

const HomePage = () => (
  <main>
    <Home />
    <WhyBinder />
    <Solutions />
    <Apps />
    <Contact />
  </main>
);

function PermanentRedirect({ to, hash }: { to: string; hash?: string }) {
  const current = useLocation();
  return <Navigate to={{ pathname: to, search: current.search, hash: hash ?? current.hash }} replace />;
}

export const AppRoutes = () => (
  <Routes>
    <Route path="/porquebinder" element={<PermanentRedirect to="/" hash="#porquebinder" />} />
    <Route path="/sobrebinder" element={<SobreBinderPage />} />
    <Route path="/funcionalidades" element={<PermanentRedirect to="/soluciones" />} />
    <Route path="/soluciones" element={<SolucionesPage />} />
    <Route path="/gracias" element={<GraciasPage />} />
    <Route
      path="/diagnostico-legal-ops-formulario-inicio"
      element={<DiagnosticoLegalOpsPageGateStart />}
    />
    <Route
      path="/diagnostico-legal-ops"
      element={<PermanentRedirect to="/diagnostico-legal-ops-formulario-inicio" />}
    />
    <Route path="/legal/privacidad" element={<PrivacidadPage />} />
    <Route path="/legal/cookies" element={<CookiesPage />} />
    <Route path="/legal/terminos" element={<TerminosPage />} />
    <Route path="/legal/aviso" element={<AvisoLegalPage />} />
    <Route path="/legal/seguridad" element={<SeguridadPage />} />
    <Route path="/legal/reclamaciones" element={<ReclamacionesPage />} />
    <Route path="/prensa" element={<PressPage />} />
    <Route path="/prensa/:slug" element={<PressStoryPage />} />
    <Route path="/casos-uso/clm" element={<CLMPage />} />
    <Route path="/casos-uso/gestion-procesos" element={<CasesPage />} />
    <Route path="/casos-uso/expediente-digital" element={<ExpedienteDigitalPage />} />
    <Route path="/casos-uso/gestion-tiempo-facturacion" element={<TallyPage />} />
    <Route path="/cases" element={<PermanentRedirect to="/casos-uso/gestion-procesos" />} />
    <Route path="/" element={<HomePage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
);
