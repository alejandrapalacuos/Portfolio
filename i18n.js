(function () {
  const DICT = {
    es: {
      "nav.proceso": "Proceso", "nav.proyectos": "Proyectos",
      "nav.skills": "Skills", "nav.contacto": "Contacto",
      "nav.theme_light": "Cambiar a tema claro", "nav.theme_dark": "Cambiar a tema oscuro",
      "nav.lang": "EN", "nav.lang_aria": "Cambiar idioma",
      "skip": "Saltar al contenido",

      "hero.avail": "Disponibilidad inmediata",
      "hero.title": "Diseño apps <span class='script'>que el equipo</span> puede construir",
      "hero.lead": "Soy María Alejandra Palacios, diseñadora UX/UI y de producto digital en Medellín. Investigo con usuarios, diseño la interfaz y dejo los entregables listos para pasar a desarrollo. También escribo frontend en React.",
      "hero.cta_mail": "Escríbeme", "hero.cta_projects": "Ver proyectos",
      "hero.avatar_alt": "Retrato de María Alejandra Palacios",

      "proceso.h2": "Cómo trabajo <span class='script'>con desarrollo</span>",
      "proceso.sub": "Cuatro pasos. Toca cada uno para ver qué significa en la práctica.",
      "proceso.s1": "1 · Investigo", "proceso.s2": "2 · Defino",
      "proceso.s3": "3 · Diseño", "proceso.s4": "4 · Valido",
      "proceso.p1_h": "Salgo a observar antes de abrir Figma",
      "proceso.p1_p": "Entrevisto y observo en el contexto real. En Nutresa fueron 8 supermercados y 31 entrevistas; en Arcana, vigilantes y residentes. Lo que la gente hace pesa más que lo que dice en una encuesta.",
      "proceso.p2_h": "Convierto hallazgos en una hipótesis",
      "proceso.p2_p": "Construyo user personas, defino el alcance y escribo la hipótesis que voy a probar. En Nequi: si el flujo es más claro y guiado, los usuarios se equivocan menos al digitar y se sienten más seguros al enviar.",
      "proceso.p3_h": "Diseño con el sistema del equipo",
      "proceso.p3_p": "Uso los pilares y el design system del producto para que la solución se pueda implementar. Prototipos de alta fidelidad antes de escribir una línea de código, porque el mejor diseño UX no empieza en Figma: empieza en el pasillo de un supermercado.",
      "proceso.p4_h": "Valido con usuarios y entrego para desarrollo",
      "proceso.p4_p": "Pruebas de usabilidad, iteración y handoff con especificaciones. Cuando tecnología no puede implementar todo a la vez, propongo lanzar por releases: en Nequi el primero fue envíos de Nequi a Nequi.",

      "proyectos.h2": "Proyectos <span class='script'>seleccionados</span>",
      "proyectos.sub": "Toca cualquier imagen para verla en grande.",
      "tab.arcana": "Arcana", "tab.nequi": "Nequi", "tab.nutresa": "Grupo Nutresa",
      "tab.miaushield": "Miaushield", "tab.rem": "Red de Escuelas",

      "arcana.meta": "Plataforma de acceso residencial · 2026-1",
      "arcana.stat1_s": "vigilantes y residentes validaron",
      "arcana.stat2_s": "copropiedades en el Valle de Aburrá",
      "arcana.p1": "Los vigilantes pasan gran parte del turno llamando a los residentes en vez de vigilando. Arcana conecta a ambos: el residente autoriza visitas, servicios y domicilios desde su celular, y el vigilante ve la respuesta en un panel web.",
      "arcana.li1": "Investigué con vigilantes y residentes, y construí user personas para decidir qué resolver primero.",
      "arcana.li2": "Diseñé la app de residentes (pre-autorizaciones, grupo familiar y vehículos), el dashboard de vigilantes, la landing y el manual de marca.",
      "arcana.li3": "Participé en el desarrollo frontend académico con React y Vite.",
      "arcana.cap1": "El sistema completo: app, dashboard, landing y marca", "arcana.fig1": "El sistema completo",
      "arcana.cap2": "Dashboard para vigilantes", "arcana.fig2": "Dashboard vigilantes",
      "arcana.cap3": "Validación con residentes", "arcana.fig3": "Validación residentes",
      "arcana.cap4": "Validación con vigilantes", "arcana.fig4": "Validación vigilantes",
      "arcana.status": "En piloto con la comunidad Monte Sereno, en El Retiro, Antioquia.",

      "nequi.h3": "Nequi · Unicidad",
      "nequi.meta": "Práctica profesional · jul 2025 – ene 2026",
      "nequi.stat1_s": "usuarios de Nequi", "nequi.stat2_s": "entrevistas y pruebas",
      "nequi.stat3_s": "sistemas en benchmark",
      "nequi.p1": "Enviar plata en Nequi se puede hacer por varios caminos: a otro Nequi, a Bancolombia, a otros bancos, por Transfiya y ahora por Bre-B. Que el usuario tenga que elegir el canal aumenta la probabilidad de error y baja la confianza. Mi reto fue unificar la experiencia para que fuera más clara, simple y menos propensa al error, incluso con distracciones o poca alfabetización digital.",
      "nequi.hypo_b": "Hipótesis",
      "nequi.hypo_p": "Si el flujo es más claro, guiado y a prueba de errores, los usuarios se equivocarán menos al digitar y se sentirán más seguros al enviar.",
      "nequi.h4": "Cómo lo hice",
      "nequi.li1": "Trabajé con la metodología y los pilares de diseño del equipo de Nequi, para que el resultado se pudiera implementar.",
      "nequi.li2": "Mapeé 13 stakeholders, dentro y fuera de la organización, con su interés e influencia.",
      "nequi.li3": "Analicé cómo envían plata Bancolombia, Nu, Pix, Debin y SPEI, y qué fricciones tiene cada uno.",
      "nequi.li4": "Diseñé la solución con tres principios: claridad visual, verificación inteligente y flujo guiado. Sumé gestión de favoritos y control para el usuario (cancelar y confirmación clara).",
      "nequi.li5": "Propuse lanzar por releases (el primero: envíos Nequi a Nequi). Además, realicé 50 entrevistas, pruebas de usabilidad y A/B testing para Nequi Futuro, convirtiendo hallazgos en mejoras.",
      "nequi.cap1": "A quién enviar", "nequi.fig1": "Elegir a quién enviar",
      "nequi.cap2": "Nombre enmascarado y monto", "nequi.fig2": "Nombre y monto",
      "nequi.cap3": "Pantalla tras la actualización", "nequi.fig3": "Bienvenida",
      "nequi.h4_demo": "Pruébalo tú",
      "nequi.demo_p": "Una demo para sentir los principios del diseño. Los nombres y montos son de ejemplo y no es la app real.",
      "demo.q1": "¿A quién le vas a enviar plata?", "demo.fav": "Favorito · 300 123 4567",
      "demo.label_phone": "Número de celular",
      "demo.small_phone": "Escribe 10 dígitos. Es una demo: cualquier número sirve.",
      "demo.next": "Siguiente", "demo.q2": "¿Cuánto le vas a enviar?",
      "demo.to2_note": "Destino confirmado", "demo.label_amount": "Monto",
      "demo.small_amount": "Mínimo $1.000. Es una demo, no se mueve plata real.",
      "demo.review": "Revisar envío", "demo.change": "Cambiar destinatario",
      "demo.q3": "Revisa antes de enviar", "demo.row_phone": "Celular",
      "demo.row_amount": "Monto", "demo.row_fee": "Impuesto (4x1000)",
      "demo.row_total": "Total", "demo.send": "Enviar", "demo.cancel": "Cancelar",
      "demo.done_title": "Envío exitoso", "demo.done_reset": "Hacer otro envío",
      "demo.done_msg": "Enviaste {amount} a {name}.",
      "demo.contacts_note": "Está en tus contactos",
      "demo.no_contacts_name": "Titular Nequi",
      "demo.no_contacts_note": "No está en tus contactos",
      "demo.note1_b": "Un solo paso a la vez", "demo.note1_s": "La pantalla explica la tarea con una pregunta simple.",
      "demo.note2_b": "Nombre a la vista", "demo.note2_s": "Si el número es de tus contactos, aparece su nombre. Si no, aparece enmascarado para confirmar que es la persona correcta.",
      "demo.note3_b": "Confirmación tranquilizadora", "demo.note3_s": "Resumen con lenguaje humano, el 4x1000 explicado como un impuesto y un botón para cancelar.",
      "demo.note4_b": "Cierre claro", "demo.note4_s": "El usuario sabe que el envío salió.",
      "nequi.h4_val": "Validación e iteración",
      "nequi.val1": "Primera validación con 17 usuarios en la Universidad EAFIT, con un prototipo de alta fidelidad y una tarea concreta: enviarle plata a un número o a Andrés Pérez.",
      "nequi.val2": "Segunda ronda tipo «Family & Friends» con el equipo de diseño de Nequi y la célula de Envíos, destacando la gestión de favoritos y la necesidad de separar tareas.",
      "nequi.val3": "Recomendé una pantalla inicial tras la actualización para tranquilizar a los usuarios, un llamado a la acción más claro y explicar el 4x1000 en la confirmación.",
      "nequi.status": "La propuesta ganó el Shark Tank interno y pasó a implementación.",
      "nequi.p_final": "En la misma práctica también diseñé pantallas de crédito (ampliación de plazo y rechazo), refiné la interfaz del chatbot con especificaciones de handoff y desarrollé con AWS un agente que consulta investigaciones anteriores.",

      "nutresa.h3": "Del carrito al match", "nutresa.meta": "Alimentos Cárnicos, Grupo Nutresa · 2026",
      "nutresa.stat1_s": "supermercados observados", "nutresa.stat2_s": "entrevistas",
      "nutresa.stat3_s": "confusión nutricional",
      "nutresa.p1": "El reto: diseñar una experiencia interactiva en el punto de venta con etiquetas NFC, que conectara a los compradores con las marcas. Fui la líder de UX/UI, junto a una líder de investigación de mercados y un líder de línea gráfica.",
      "nutresa.li1": "Antes de diseñar fui al supermercado: observé sin intervenir y entrevisté a compradores reales. Encontré vacíos de información (69 %) y confusión nutricional (74 %).",
      "nutresa.li2": "Elegí como público a los compradores de 20 a 35 años, con más afinidad tecnológica y potencial de viralidad.",
      "nutresa.li3": "Los usuarios que probaron el prototipo destacaron su impacto visual, el humor como enganche, su potencial de viralidad y que no se siente como publicidad invasiva.",
      "nutresa.h4_flow": "El flujo, paso a paso",
      "nutresa.p_flow": "El comprador acerca el celular a la etiqueta NFC del empaque, sin descargar nada antes.",
      "nutresa.cap1": "Los 3 pasos del flujo, estilo app de citas", "nutresa.fig1": "Flujo tipo Tinder",
      "nutresa.cap2": "Compartir con tus amigos (viralidad)", "nutresa.fig2": "Viralidad",
      "nutresa.cap3": "Lo que dijeron los usuarios", "nutresa.fig3": "Citas usuarios",
      "nutresa.status": "Prototipo validado con usuarios y aprobado por el cliente. Producción prevista para 2027.",
      "nutresa.learn": "\"El mejor diseño UX no empieza en Figma, empieza en el pasillo de un supermercado.\"",

      "miau.meta": "Identidad visual y etiqueta · Freelance · 2025-2026",
      "miau.p1": "Desarrollé la identidad visual y el diseño de etiqueta para una marca de cuidado de mascotas (spray repelente anti-rasguños para gatos). Realicé un benchmark de categoría para definir un lenguaje visual diferenciador que transmitiera confianza, eficacia y cuidado. La etiqueta diseñada salió al mercado.",
      "miau.h4_bench": "Investigación: Benchmark",
      "miau.p_obj": "<b>Objetivo:</b> Analizar y comparar el lenguaje visual de las etiquetas de sprays repelentes para gatos para identificar patrones estéticos y códigos gráficos que transmitan confianza, eficacia y cuidado.",
      "miau.li1": "<b>Funcional-tradicional (Kanu):</b> Prioriza el mensaje sobre la estética. Usa colores de alerta (rojo) para comunicar control inmediato. Claro y entendible, pero poco emocional.",
      "miau.li2": "<b>Técnico-premium (Nature's Miracle):</b> Estética ordenada, colores sobrios y jerarquía clara. Genera mayor confianza técnica, aunque se siente menos hogareño.",
      "miau.li3": "<b>Natural-herbal (Cat & Kitten):</b> Usa verdes y naranjas con imágenes literales para comunicar seguridad y naturalidad. Accesible, pero visualmente saturado.",
      "miau.h4_res": "El resultado",
      "miau.p_res": "A partir de los hallazgos, diseñé una etiqueta que equilibra el toque natural (ingredientes y aroma a naranja) con una estética limpia y premium, usando una paleta en tonos lavanda y morado que se diferencia del clásico rojo/verde de la competencia. La mascota y el mensaje (\"Anti rasguños\") son los protagonistas absolutos.",
      "miau.cap1": "Diseño final de la etiqueta Miaushield", "miau.fig1": "Etiqueta final",
      "miau.cap2": "Portada del benchmark e investigación de mercado", "miau.fig2": "Benchmark",
      "miau.status": "La etiqueta diseñada salió al mercado.",

      "rem.h3": "Red de Escuelas",
      "rem.meta": "Proyecto conmemorativo · 2026",
      "rem.li1": "Co-coordiné una experiencia que conecta una línea de tiempo física con contenido digital mediante códigos QR.",
      "rem.li2": "Desarrollé un micrositio interactivo y participé en la investigación histórica y de egresados.",

      "aporte.h2": "Lo que aporto <span class='script'>a un equipo</span>",
      "aporte.sub": "Diseño interactivo (EAFIT) con énfasis en Diseño para el Servicio y la Experiencia, graduada en junio de 2026.",
      "aporte.c1_h": "Diseño y producto",
      "aporte.c1_p": "UX/UI, investigación de usuarios, prototipado, pruebas de usabilidad, A/B testing, design systems, diseño de servicios y handoff.",
      "aporte.c2_h": "Frontend",
      "aporte.c2_p": "HTML, CSS y React, desarrollados principalmente en proyectos académicos. Me interesa también el QA de interfaces y la coordinación de proyectos digitales.",
      "aporte.c3_h": "Herramientas",
      "aporte.c3_p": "Figma, Maze, Framer, Illustrator, Photoshop, Procreate y Python. Inglés B2.",

      "contacto.h2": "Hablemos <span class='script'>de tu proyecto</span>",
      "contacto.sub": "Disponibilidad inmediata. Graduada de la Universidad EAFIT.",
      "contacto.email": "Correo", "contacto.phone": "Celular",
      "contacto.linkedin": "LinkedIn", "contacto.portfolio": "Portafolio",
      "contacto.cta_mail": "Escríbeme", "contacto.cta_cv": "Descargar CV",
      "footer.role": "Diseño de producto · Medellín, Colombia · 2026",
      "lightbox.close": "Cerrar", "lightbox.zoom": "Ampliar",
      "lightbox.aria": "Imagen ampliada"
    },

    en: {
      "nav.proceso": "Process", "nav.proyectos": "Projects",
      "nav.skills": "Skills", "nav.contacto": "Contact",
      "nav.theme_light": "Switch to light theme", "nav.theme_dark": "Switch to dark theme",
      "nav.lang": "ES", "nav.lang_aria": "Change language",
      "skip": "Skip to content",

      "hero.avail": "Available immediately",
      "hero.title": "I design apps <span class='script'>the team</span> can build",
      "hero.lead": "I'm María Alejandra Palacios, a UX/UI and digital product designer based in Medellín. I research with users, design the interface, and hand off deliverables ready for development. I also write frontend in React.",
      "hero.cta_mail": "Email me", "hero.cta_projects": "See projects",
      "hero.avatar_alt": "Portrait of María Alejandra Palacios",

      "proceso.h2": "How I work <span class='script'>with development</span>",
      "proceso.sub": "Four steps. Tap each one to see what it means in practice.",
      "proceso.s1": "1 · Research", "proceso.s2": "2 · Define",
      "proceso.s3": "3 · Design", "proceso.s4": "4 · Validate",
      "proceso.p1_h": "I go out and observe before opening Figma",
      "proceso.p1_p": "I interview and observe in the real context. At Nutresa it was 8 supermarkets and 31 interviews; at Arcana, security guards and residents. What people do weighs more than what they say in a survey.",
      "proceso.p2_h": "I turn findings into a hypothesis",
      "proceso.p2_p": "I build user personas, define scope, and write the hypothesis I'm going to test. At Nequi: if the flow is clearer and more guided, users make fewer typing mistakes and feel safer when sending.",
      "proceso.p3_h": "I design with the team's system",
      "proceso.p3_p": "I use the product's pillars and design system so the solution can be implemented. High-fidelity prototypes before writing a line of code, because the best UX design doesn't start in Figma: it starts in a supermarket aisle.",
      "proceso.p4_h": "I validate with users and hand off to dev",
      "proceso.p4_p": "Usability tests, iteration, and handoff with specs. When engineering can't ship everything at once, I propose launching by releases: at Nequi the first was Nequi-to-Nequi transfers.",

      "proyectos.h2": "Selected <span class='script'>projects</span>",
      "proyectos.sub": "Tap any image to view it larger.",
      "tab.arcana": "Arcana", "tab.nequi": "Nequi", "tab.nutresa": "Grupo Nutresa",
      "tab.miaushield": "Miaushield", "tab.rem": "School Network",

      "arcana.meta": "Residential access platform · 2026-1",
      "arcana.stat1_s": "guards and residents validated",
      "arcana.stat2_s": "condos in the Aburrá Valley",
      "arcana.p1": "Security guards spend much of their shift calling residents instead of watching. Arcana connects both: residents authorize visits, services, and deliveries from their phone, and guards see the response on a web dashboard.",
      "arcana.li1": "I researched with guards and residents, and built user personas to decide what to solve first.",
      "arcana.li2": "I designed the resident app (pre-authorizations, family group and vehicles), the guard dashboard, the landing page, and the brand manual.",
      "arcana.li3": "I contributed to the academic frontend development with React and Vite.",
      "arcana.cap1": "The whole system: app, dashboard, landing and brand", "arcana.fig1": "The whole system",
      "arcana.cap2": "Guard dashboard", "arcana.fig2": "Guard dashboard",
      "arcana.cap3": "Validation with residents", "arcana.fig3": "Resident validation",
      "arcana.cap4": "Validation with guards", "arcana.fig4": "Guard validation",
      "arcana.status": "Piloting with the Monte Sereno community, in El Retiro, Antioquia.",

      "nequi.h3": "Nequi · Unicity",
      "nequi.meta": "Professional internship · Jul 2025 – Jan 2026",
      "nequi.stat1_s": "Nequi users", "nequi.stat2_s": "interviews and tests",
      "nequi.stat3_s": "systems benchmarked",
      "nequi.p1": "Sending money in Nequi can happen through several paths: to another Nequi, to Bancolombia, to other banks, via Transfiya, and now via Bre-B. Making the user choose the channel increases error probability and lowers trust. My challenge was to unify the experience so it was clearer, simpler, and less error-prone, even with distractions or low digital literacy.",
      "nequi.hypo_b": "Hypothesis",
      "nequi.hypo_p": "If the flow is clearer, guided, and error-proof, users will make fewer typing mistakes and feel safer when sending.",
      "nequi.h4": "How I did it",
      "nequi.li1": "I worked with Nequi's design methodology and pillars, so the result could be implemented.",
      "nequi.li2": "I mapped 13 stakeholders, inside and outside the organization, with their interest and influence.",
      "nequi.li3": "I analyzed how Bancolombia, Nu, Pix, Debin, and SPEI send money, and what frictions each has.",
      "nequi.li4": "I designed the solution around three principles: visual clarity, smart verification, and guided flow. I added favorites management and user control (cancel and clear confirmation).",
      "nequi.li5": "I proposed launching by releases (the first: Nequi-to-Nequi transfers). I also ran 50 interviews, usability tests, and A/B testing for Nequi Futuro, turning findings into improvements.",
      "nequi.cap1": "Who to send to", "nequi.fig1": "Choose recipient",
      "nequi.cap2": "Masked name and amount", "nequi.fig2": "Name and amount",
      "nequi.cap3": "Screen after the update", "nequi.fig3": "Welcome",
      "nequi.h4_demo": "Try it yourself",
      "nequi.demo_p": "A demo to feel the design principles. Names and amounts are samples and it's not the real app.",
      "demo.q1": "Who are you sending money to?", "demo.fav": "Favorite · 300 123 4567",
      "demo.label_phone": "Mobile number",
      "demo.small_phone": "Enter 10 digits. It's a demo: any number works.",
      "demo.next": "Next", "demo.q2": "How much are you sending?",
      "demo.to2_note": "Destination confirmed", "demo.label_amount": "Amount",
      "demo.small_amount": "Minimum $1,000. It's a demo, no real money moves.",
      "demo.review": "Review transfer", "demo.change": "Change recipient",
      "demo.q3": "Review before sending", "demo.row_phone": "Mobile",
      "demo.row_amount": "Amount", "demo.row_fee": "Tax (4x1000)",
      "demo.row_total": "Total", "demo.send": "Send", "demo.cancel": "Cancel",
      "demo.done_title": "Transfer successful", "demo.done_reset": "Make another transfer",
      "demo.done_msg": "You sent {amount} to {name}.",
      "demo.contacts_note": "In your contacts",
      "demo.no_contacts_name": "Nequi holder",
      "demo.no_contacts_note": "Not in your contacts",
      "demo.note1_b": "One step at a time", "demo.note1_s": "The screen explains the task with a simple question.",
      "demo.note2_b": "Name in sight", "demo.note2_s": "If the number is in your contacts, their name shows. If not, it appears masked to confirm it's the right person.",
      "demo.note3_b": "Reassuring confirmation", "demo.note3_s": "Summary in human language, the 4x1000 explained as a tax, and a cancel button.",
      "demo.note4_b": "Clear closure", "demo.note4_s": "The user knows the transfer went through.",
      "nequi.h4_val": "Validation and iteration",
      "nequi.val1": "First validation with 17 users at Universidad EAFIT, with a high-fidelity prototype and a concrete task: sending money to a number or to Andrés Pérez.",
      "nequi.val2": "A second “Family & Friends” round with Nequi's design team and the Transfers squad, highlighting favorites management and the need to separate tasks.",
      "nequi.val3": "I recommended a welcome screen after the update to reassure users, a clearer call to action, and explaining the 4x1000 on the confirmation.",
      "nequi.status": "The proposal won the internal Shark Tank and moved to implementation.",
      "nequi.p_final": "During the same internship I also designed credit screens (term extension and rejection), refined the chatbot interface with handoff specs, and built an AWS agent that queries past research.",

      "nutresa.h3": "From cart to match", "nutresa.meta": "Alimentos Cárnicos, Grupo Nutresa · 2026",
      "nutresa.stat1_s": "supermarkets observed", "nutresa.stat2_s": "interviews",
      "nutresa.stat3_s": "nutrition confusion",
      "nutresa.p1": "The challenge: design an interactive in-store experience with NFC labels that connected shoppers with the brands. I was the UX/UI lead, alongside a market research lead and a graphic line lead.",
      "nutresa.li1": "Before designing I went to the supermarket: I observed without intervening and interviewed real shoppers. I found information gaps (69%) and nutrition confusion (74%).",
      "nutresa.li2": "I chose shoppers aged 20–35 as the audience, with more tech affinity and viral potential.",
      "nutresa.li3": "Users who tried the prototype highlighted its visual impact, humor as a hook, viral potential, and that it doesn't feel like invasive advertising.",
      "nutresa.h4_flow": "The flow, step by step",
      "nutresa.p_flow": "The shopper brings their phone close to the NFC label on the package, without downloading anything first.",
      "nutresa.cap1": "The 3 steps of the flow, dating-app style", "nutresa.fig1": "Tinder-style flow",
      "nutresa.cap2": "Share with your friends (virality)", "nutresa.fig2": "Virality",
      "nutresa.cap3": "What users said", "nutresa.fig3": "User quotes",
      "nutresa.status": "Prototype validated with users and approved by the client. Production planned for 2027.",
      "nutresa.learn": "\"The best UX design doesn't start in Figma, it starts in a supermarket aisle.\"",

      "miau.meta": "Visual identity and label · Freelance · 2025-2026",
      "miau.p1": "I developed the visual identity and label design for a pet care brand (anti-scratch repellent spray for cats). I ran a category benchmark to define a differentiating visual language that conveyed trust, efficacy, and care. The designed label went to market.",
      "miau.h4_bench": "Research: Benchmark",
      "miau.p_obj": "<b>Goal:</b> Analyze and compare the visual language of cat repellent spray labels to identify aesthetic patterns and graphic codes that convey trust, efficacy, and care.",
      "miau.li1": "<b>Functional-traditional (Kanu):</b> Prioritizes the message over aesthetics. Uses alert colors (red) to communicate immediate control. Clear and understandable, but not very emotional.",
      "miau.li2": "<b>Technical-premium (Nature's Miracle):</b> Orderly aesthetics, sober colors, and clear hierarchy. Generates more technical trust, though it feels less homey.",
      "miau.li3": "<b>Natural-herbal (Cat & Kitten):</b> Uses greens and oranges with literal images to communicate safety and naturalness. Accessible, but visually saturated.",
      "miau.h4_res": "The result",
      "miau.p_res": "Based on the findings, I designed a label that balances the natural touch (ingredients and orange aroma) with a clean, premium aesthetic, using a lavender and purple palette that sets it apart from the classic red/green of the competition. The pet and the message (\"Anti-scratch\") are the absolute protagonists.",
      "miau.cap1": "Final Miaushield label design", "miau.fig1": "Final label",
      "miau.cap2": "Benchmark cover and market research", "miau.fig2": "Benchmark",
      "miau.status": "The designed label went to market.",

      "rem.h3": "School Network",
      "rem.meta": "Commemorative project · 2026",
      "rem.li1": "I co-coordinated an experience connecting a physical timeline with digital content via QR codes.",
      "rem.li2": "I built an interactive microsite and took part in historical and alumni research.",

      "aporte.h2": "What I bring <span class='script'>to a team</span>",
      "aporte.sub": "Interactive Design (EAFIT) with emphasis on Service and Experience Design, graduating June 2026.",
      "aporte.c1_h": "Design and product",
      "aporte.c1_p": "UX/UI, user research, prototyping, usability testing, A/B testing, design systems, service design and handoff.",
      "aporte.c2_h": "Frontend",
      "aporte.c2_p": "HTML, CSS and React, mainly in academic projects. I'm also interested in UI QA and digital project coordination.",
      "aporte.c3_h": "Tools",
      "aporte.c3_p": "Figma, Maze, Framer, Illustrator, Photoshop, Procreate and Python. English B2.",

      "contacto.h2": "Let's talk <span class='script'>about your project</span>",
      "contacto.sub": "Available immediately. Universidad EAFIT graduate.",
      "contacto.email": "Email", "contacto.phone": "Mobile",
      "contacto.linkedin": "LinkedIn", "contacto.portfolio": "Portfolio",
      "contacto.cta_mail": "Email me", "contacto.cta_cv": "Download CV",
      "footer.role": "Product design · Medellín, Colombia · 2026",
      "lightbox.close": "Close", "lightbox.zoom": "Zoom in",
      "lightbox.aria": "Enlarged image"
    }
  };

  window.__DICT = DICT;

  function getLang() {
    return localStorage.getItem("lang") || window.__INITIAL_LANG__ || "es";
  }

  function apply(lang) {
    const dict = DICT[lang] || DICT.es;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(el => {
      const pairs = el.getAttribute("data-i18n-attr").split(",");
      pairs.forEach(pair => {
        const [attr, key] = pair.split(":").map(s => s.trim());
        if (dict[key] !== undefined) el.setAttribute(attr, dict[key]);
      });
    });
    document.querySelectorAll("[data-i18n-cap]").forEach(el => {
      const key = el.getAttribute("data-i18n-cap");
      if (dict[key] !== undefined) el.dataset.cap = dict[key];
    });

    const langBtn = document.getElementById("lang");
    if (langBtn) langBtn.textContent = dict["nav.lang"];

    document.documentElement.style.setProperty(
      "--zoom-label",
      JSON.stringify(dict["lightbox.zoom"] || "Ampliar")
    );

    if (window.__paintTheme) window.__paintTheme();
    if (window.__refreshDemoLabels) window.__refreshDemoLabels();
  }

  window.__applyLang = apply;
  window.__getLang = getLang;

  document.addEventListener("DOMContentLoaded", function () {
    const langBtn = document.getElementById("lang");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        const next = getLang() === "es" ? "en" : "es";
        localStorage.setItem("lang", next);
        apply(next);
      });
    }
    apply(getLang());
  });
})();
