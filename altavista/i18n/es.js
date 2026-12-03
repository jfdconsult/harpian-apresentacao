// Español (Latinoamérica, trato formal). Marcadores: {nome} = nombre del cliente; {advisor} / {Advisor} = "su asesor {nome}" (minúscula / mayúscula inicial); {cur} = moneda.
// Los textos con <b> son HTML de confianza (solo de este archivo). Las metas son objetivos de referencia netos de comisiones, SIN garantía: compliance debe aprobar antes de uso real.
// Traducción en borrador: revisar con hablante nativo y con compliance antes de usar con clientes.
window.I18N = {
  lang: "es", htmlLang: "es", locale: "es-MX", currency: "US$",
  ui: {
    nav: "Principal", activeItem: "{nome} USA", activeShort: "USA",
    heroBtn1: "Descubrir mi perfil", heroBtn2: "Ver las estrategias",
    estr: { eyebrow: "Tres carteras, una combinación para cada cliente", title: "Tres carteras que se combinan para su número de riesgo.", sub: "Cada cartera puede invertirse por separado o combinarse con las demás. Realice el escaneo y la prueba de Risk Number para descubrir la combinación adecuada para su perfil." },
    card: { goal: "Objetivo neto de referencia", vol: "Volatilidad", risk: "Número de riesgo", pick: "Quiero esta estrategia" },
    info: { gestaoCard: "Entender cómo se gestiona esta estrategia", vol: "Entender por qué la cartera rota", perfis: "Ver los portafolios por perfil", gestao: "Ver la gestión por dentro",
            arq: "Ver la arquitectura de la nota", deposito: "Ver cómo entra el dinero y quién hace qué", terminal: "Ver qué monitorea la oficina" },
    como: { eyebrow: "Cómo funciona", title: "De su perfil a la inversión, en tres pasos.",
            s1: ["Descubra su perfil", "Escanee y conozca su Risk Number para saber cuánto de su patrimonio tiene sentido en el exterior."],
            s2: ["Elija y distribuya", "Defina la estrategia y cuánto asignar. Usted lo ve todo antes de decidir."],
            s3: ["Invierta con su asesor", "Compra, seguimiento y rebalanceo con {advisor}."] },
    risk: { eyebrow: "Su perfil de asignación en el exterior", title: "Escanee, responda y descubra su Risk Number.",
            sub: "Un cuestionario rápido, hecho para explorar: cambie las respuestas y vea cómo cambia su número. Con él, la conversación sobre cuánto llevar al exterior y qué estrategia elegir se vuelve concreta.",
            l1: "<b>Escanee</b> el código QR con la cámara del celular.", l2: "<b>Responda</b> el cuestionario en la plataforma oficial y descubra su Risk Number.", l3: "<b>Converse</b> con {advisor}, quien recibe su resultado.",
            consent: "Al finalizar, su resultado se envía a {advisor} para revisión, para que pueda orientar su asignación. El Risk Number® se calcula en la plataforma de Nitrogen Wealth, Inc., titular de la marca y del algoritmo.",
            qrPlaceholder: "Código QR del Risk Number<br>(por agregar)", qrAria: "Espacio reservado para el código QR del Risk Number", qrAlt: "Código QR para descubrir su Risk Number" },
    agir: { eyebrow: "Hágalo ahora", title: "Elija, asigne, compre, recomiende y rebalancee.",
            tabsAria: "Acciones", tabs: { escolher: "Elegir producto", alocar: "Asignación", comprar: "Comprar", indicar: "Recomendar", rebalancear: "Rebalancear" },
            escolher: { qual: "¿Qué estrategia?", perfil: "Perfil", email: "Quiero recibir el material de esta estrategia", emailPh: "su@correo.com", btn: "Recibir material" },
            alocar: { rn: "Mi Risk Number (opcional)", rnPh: "ej.: el número del cuestionario", pat: "Patrimonio financiero ({cur})", pct: "¿Cuánto en el exterior?", pctAria: "Porcentaje en el exterior", val: "Monto en el exterior:", btn: "Guardar simulación" },
            comprar: { estr: "Estrategia", valor: "Monto de la inversión ({cur})", valorPh: "ej.: 250000", nome: "Su nombre", btn: "Pedir a {advisor}" },
            indicar: { nome: "Nombre de la persona que recomienda", contato: "Correo o teléfono", btn: "Enviar recomendación" },
            rebal: { estr: "Estrategia", peso: "Peso deseado en la cartera", pesoAria: "Peso deseado", btn: "Solicitar rebalanceo" },
            demo: "Demostración: los formularios no envían ni guardan datos.", toast: "Demostración: no se envió nada." },
    advisor: { eyebrow: "Atención", title: "Hable con {advisor}.", sub: "Acompaña su perfil, la asignación y los próximos pasos.", btn: "Hablar ahora" },
    porTras: { eyebrow: "Detrás de todo", title: "Cómo funciona todo esto por dentro.",
               sub: "La arquitectura, la gestión y el terminal de la oficina, en una presentación corta. En cualquier tema de esta página, el botón <b>i</b> abre el tramo correcto, y dentro de ella siempre hay un camino de vuelta.", btn: "Abrir la presentación" },
    legal: "Página de demostración para discusión. Los objetivos son referencias netas de comisiones de administración y de desempeño; no constituyen garantía ni promesa de rentabilidad; la rentabilidad pasada no garantiza rentabilidad futura. Las metas, los productos y el flujo operativo dependen de validación jurídica y de compliance. Invertir implica riesgos, incluida la pérdida de capital y el riesgo cambiario.",
    overlayAria: "Presentación: detrás de esta página", frameTitle: "Presentación"
  },
  content: {
    advisorLabel: "su asesor {nome}",
    hero: { title: "Su patrimonio también en dólares, con la firma de {nome}.", lead: "Tres estrategias estadounidenses, diseñadas para cada perfil, acompañadas por su asesor {nome}." },
    products: [
      { id: "fi", name: "{nome} US Fixed Income", profile: "Conservador", invests: "Treasuries, bonos y ETFs de renta fija, incluso de otros países.", goal: "Treasury + 2 a 3 p.p.", vol: 1, volLabel: "Muy baja", risk: 28, volNote: null },
      { id: "etf", name: "{nome} US ETFs", profile: "Moderado", invests: "Estrategias sectoriales con ETFs temáticos, con rotación entre sectores.", goal: "Alrededor de 8% a 10% al año", vol: 2, volLabel: "Baja", risk: 35, volNote: "Objetivo: volatilidad bastante menor que la de un ETF del S&P 500." },
      { id: "stk", name: "{nome} US Stocks", profile: "Agresivo", invests: "Acciones estadounidenses seleccionadas, con rotación activa de las posiciones.", goal: "S&P 500 + 5 p.p.", vol: 4, volLabel: "Media-alta", risk: 52, volNote: "Objetivo: volatilidad menor que la del S&P 500." }
    ],
    gestao: { eyebrow: "Cómo decide la gestión", title: "La cartera rota entre ataque y defensa, con el gestor al mando.",
      sub: "Esa rotación es lo que busca reducir la volatilidad frente al mercado. La máquina lee los datos; la decisión final es del gestor y queda registrada.",
      cards: [
        { t: "Ataque", p: "En un régimen favorable, la cartera busca a los líderes de momento dentro de cada sector, con precio dentro del rango fundamental y señales vitales saludables." },
        { t: "Defensa", p: "Cuando el régimen cambia, la cartera sale del riesgo hacia ETFs defensivos (Treasuries, bonos, TIPS, oro) y regresa cuando el régimen mejora." },
        { t: "Decisión del gestor", p: "El gestor decide si compra o no, si arma o no la cartera. Cada decisión registra quién decidió, cuándo y con qué datos." } ] },
    nota: { eyebrow: "Qué compra usted", title: "Una nota {nome}, listada, con precio diario y liquidez.",
      sub: "Un solo título, con ISIN propio, listado en Viena y liquidado vía Euroclear. El emisor es independiente: emite la nota y no administra el dinero. Emisión, custodia, ejecución, auditoría y precio quedan en instituciones distintas.",
      cards: [
        { t: "Sucesión", p: "Un título listado, simple de transferir y de dejar en herencia." },
        { t: "Impuesto al rescate*", p: "Tesis de diferimiento: la ganancia aparece cuando la nota se vende o se rescata." },
        { t: "Liquidez", p: "D+3 a D+4 para ejecutar y liquidar; como máximo 5 días hábiles, sin período de carencia." },
        { t: "Precio diario", p: "Valor de la cuota calculado todos los días y visible en Bloomberg." },
        { t: "Reportes", p: "Todos los reportes del portafolio, a pedido." },
        { t: "Seguimiento", p: "{Advisor} acompaña posiciones, decisiones y riesgos, con terminal propio." } ],
      rodape: "* Tesis, no garantía: depende del encuadre del instrumento y de la jurisdicción de cada inversionista; este material no es asesoría jurídica, tributaria ni contable. La nota es una obligación de recurso limitado del emisor y tiene riesgo de mercado, del emisor y de la estructura." }
  }
};
