interface FooterColumn {
  title: string;
  links: Array<{
    label: string;
    href: string;
    groupTitle?: boolean;
  }>;
}

export const footerContent = {
  columns: [
    {
      title: "Compañía",
      links: [
        { label: "Sobre Binder", href: "/sobrebinder" },
        { label: "Prensa", href: "/prensa" },
        { label: "Acceso", href: "#", groupTitle: true },
        { label: "Iniciar sesión", href: "https://thelegalbinder.com" },
      ],
    },
    {
      title: "Plataforma",
      links: [
        { label: "Por qué Binder", href: "#porquebinder" },
        { label: "Funcionalidades", href: "#funcionalidades" },
        { label: "Soluciones", href: "#soluciones" },
        { label: "Diagnóstico legal", href: "/diagnostico-legal-ops-formulario-inicio" },
        { label: "Contacto", href: "#contacto" },
      ],
    },
    {
      title: "Casos de uso",
      links: [
        { label: "CLM con IA", href: "/casos-uso/clm" },
        { label: "Gestión de procesos legales", href: "/casos-uso/gestion-procesos" },
        { label: "Expediente digital y mesa de partes", href: "/casos-uso/expediente-digital" },
        { label: "Gestión de tiempo y facturación", href: "/casos-uso/gestion-tiempo-facturacion" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Política de privacidad", href: "/legal/privacidad" },
        { label: "Política de cookies", href: "/legal/cookies" },
        { label: "Términos y condiciones", href: "/legal/terminos" },
        { label: "Aviso legal", href: "/legal/aviso" },
        { label: "Seguridad de datos / cumplimiento", href: "/legal/seguridad" },
        { label: "Libro de reclamaciones", href: "/legal/reclamaciones" },
      ],
    },
  ] as FooterColumn[],
  socialLinks: {
    linkedin: "https://www.linkedin.com/company/thelegalbinder/",
  },
  legalNote: "© 2025 Binder. Todos los derechos reservados.",
};
