/* Genera landings de casos de uso reales para los documentos de Asesorfy.
   Cada página se escribe para responder por sí sola a la búsqueda que la trae:
   contexto legal, qué preparar, cláusulas explicadas, pasos, tabla, errores y FAQ. */
import fs from "node:fs";

const DOMAIN = "https://asesorfy.app";
const TODAY = "2026-12-27";
const TODAY_TXT = "27 de diciembre de 2026";
const LAU = "https://www.boe.es/buscar/act.php?id=BOE-A-1994-26003";
const CC = "https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763";
const MASC = "https://www.boe.es/eli/es/lo/2025/01/02/1/con";
const NRUA = "https://www.boe.es/buscar/act.php?id=BOE-A-2024-26931";
const VIVIENDA = "https://www.boe.es/buscar/act.php?id=BOE-A-2023-12203";
const INE_IRAV = "https://www.ine.es/dyngs/INEbase/es/operacion.htm?c=Estadistica_C&cid=1254736169807";

const pages = [
  /* ─────────────────────────── VIVIENDA HABITUAL ─────────────────────────── */

  {
    slug: "contrato-alquiler-vivienda-con-mascotas", category: "Vivienda habitual",
    title: "Contrato de alquiler con mascotas: modelo y cláusulas",
    meta: "Cómo regular las mascotas en un contrato de alquiler: autorización expresa, responsabilidad por daños, convivencia, inventario y límites de lo que puedes exigir.",
    intro: "Permitir animales no exige un contrato distinto, pero sí una cláusula precisa. La diferencia entre un acuerdo que aguanta y uno que no está en describir qué se autoriza, quién responde de los daños y qué ocurre si aparece otro animal.",
    key: "contrato-larga", product: "Contrato de larga duración", price: "Gratis", free: true,
    law: "LAU para el contrato de vivienda y autonomía de la voluntad del art. 1255 del Código Civil dentro de sus límites.", lawUrl: LAU,
    context: [
      "La Ley de Arrendamientos Urbanos no regula las mascotas. Eso deja el asunto en manos de lo que pacten las partes, con el límite de que la cláusula no puede ser abusiva ni vaciar de contenido el uso de la vivienda. De ahí que la redacción importe tanto: una prohibición genérica y desproporcionada tiene más papeletas de discutirse que una autorización condicionada y concreta.",
      "Conviene separar dos planos que suelen confundirse. Uno es el contrato entre tú y el inquilino. Otro son los estatutos de la comunidad de propietarios, que pueden contener sus propias reglas sobre animales en zonas comunes. El contrato no puede autorizar lo que la comunidad prohíbe, y el inquilino debe conocer esas normas.",
      "La Ley 7/2023 de protección de los derechos y el bienestar de los animales cambió el marco general de la tenencia responsable en España. No obliga a ningún propietario a aceptar animales en su vivienda alquilada, pero sí refuerza la idea de que el animal es un ser sintiente y no un objeto, lo que aconseja huir de cláusulas que impongan su retirada automática."
    ],
    checklist: [
      "Especie, número y, si procede, identificación de los animales autorizados",
      "Estado inicial de suelos, puertas, mobiliario y jardín, con fotos",
      "Normas de la comunidad de propietarios sobre animales",
      "Seguro de responsabilidad civil, si se pacta",
      "Garantía adicional dentro de los límites legales, si se acuerda"
    ],
    clauses: [
      { t: "Autorización expresa e identificada", d: "Nombra especie y número. Una autorización genérica para «mascotas» convierte en discutible la llegada de un segundo animal." },
      { t: "Responsabilidad por daños acreditados", d: "El inquilino responde de los daños que cause el animal. La clave es la palabra acreditados: sin inventario ni fotos iniciales, no hay forma de probarlos." },
      { t: "Convivencia y normas de comunidad", d: "Remite expresamente a los estatutos de la comunidad y a las ordenanzas municipales sobre tenencia de animales." },
      { t: "Higiene y olores", d: "Obligación de mantener la vivienda en condiciones y de reparar los daños por orina o arañazos antes de la devolución." },
      { t: "Nuevos animales", d: "Procedimiento para solicitar y autorizar por escrito la incorporación de otro animal durante el contrato." },
      { t: "Seguro de responsabilidad civil", d: "Puedes pactar que el inquilino contrate y mantenga un seguro que cubra los daños del animal a terceros." }
    ],
    steps: [
      { t: "Decide antes de publicar el anuncio", d: "Aceptar animales amplía mucho la demanda. Si vas a permitirlos, dilo en el anuncio y ahórrate visitas fallidas." },
      { t: "Consulta los estatutos de la comunidad", d: "Comprueba si hay limitaciones en zonas comunes antes de autorizar nada en el contrato." },
      { t: "Documenta el estado de entrega", d: "Fotografía suelos, rodapiés, puertas, sofás y jardín. Es la única prueba útil si al final hay discusión." },
      { t: "Redacta la cláusula concreta", d: "Especie, número, responsabilidad, higiene y procedimiento para nuevos animales. Evita automatismos como la resolución inmediata." },
      { t: "Revisa en la salida con el mismo criterio", d: "Compara con las fotos iniciales y distingue el desgaste ordinario del daño imputable al animal." }
    ],
    table: {
      title: "Qué puedes pactar y qué es mejor evitar", caption: "Qué se puede pactar y qué conviene evitar en la cláusula de mascotas.",
      head: ["Pacto", "Recomendable", "Por qué"],
      rows: [
        ["Autorizar especie y número concretos", "Sí", "Evita discusiones sobre animales añadidos después"],
        ["Exigir seguro de responsabilidad civil", "Sí", "Traslada el riesgo frente a terceros sin coste para ti"],
        ["Fianza extra llamada «por mascota»", "No", "La fianza legal es una mensualidad; lo demás es garantía adicional y tiene sus límites"],
        ["Resolución automática del contrato", "No", "Una penalización desproporcionada puede declararse abusiva"],
        ["Prohibición total sin matices", "Depende", "Es pactable, pero conviene que sea clara desde el anuncio para no generar conflicto"]
      ]
    },
    mistakes: [
      { t: "Prohibir de palabra y autorizar de hecho", d: "Si el contrato prohíbe animales pero tú sabías que había un perro y no dijiste nada, la prohibición pierde fuerza." },
      { t: "Confundir daño con desgaste", d: "El desgaste ordinario por el uso es tuyo. Solo el daño real y probado se descuenta de la fianza." },
      { t: "Imponer penalizaciones automáticas", d: "Las cláusulas penales desproporcionadas se moderan judicialmente al amparo del artículo 1154 del Código Civil." },
      { t: "Olvidar las normas de la comunidad", d: "El inquilino puede encontrarse con una prohibición que tú nunca le mencionaste, y el conflicto acaba en tu tejado." }
    ],
    faqs: [
      { q: "¿Puede el propietario prohibir mascotas en el alquiler?", a: "Sí, puede pactarse una prohibición o una autorización condicionada en el contrato, siempre que la cláusula sea clara y no imponga consecuencias desproporcionadas." },
      { q: "¿Se puede pedir más fianza por tener animales?", a: "La fianza legal sigue siendo una mensualidad. Cualquier importe adicional es una garantía adicional distinta, sujeta a sus propios límites, y conviene llamarla por su nombre en el contrato." },
      { q: "¿Qué pasa si el inquilino trae una mascota sin permiso?", a: "Es un incumplimiento contractual si el contrato lo prohibía. Antes de resolver, lo razonable es requerirlo por escrito y dejar constancia; la resolución exige valorar la gravedad del incumplimiento." },
      { q: "¿Quién paga los daños que causa el animal?", a: "El inquilino responde de los daños que pueda acreditarse que causó el animal, más allá del desgaste ordinario. Sin inventario ni fotos de la entrega es muy difícil demostrarlo." },
      { q: "¿Debo avisar a la comunidad de propietarios?", a: "No hay obligación general de avisar, pero sí conviene comprobar los estatutos: pueden contener limitaciones sobre animales en zonas comunes que el inquilino debe conocer." },
      { q: "¿La Ley de Bienestar Animal obliga al casero a aceptar mascotas?", a: "La Ley 7/2023 regula protección y tenencia responsable, pero no establece en su texto un derecho general del inquilino a introducir animales en toda vivienda arrendada ni modifica para ello la LAU." },
      { q: "¿Tener una mascota prohibida permite echar al inquilino de inmediato?", a: "No permite recuperar la vivienda por cuenta propia. Un incumplimiento puede fundamentar un requerimiento y, según su entidad y prueba, una acción de resolución, pero la entrega debe acordarse o reclamarse por el cauce legal." }
    ],
    guides: [
      ["blog-inventario-contrato-alquiler.html", "El inventario del contrato, con modelo"],
      ["blog-devolucion-fianza-alquiler.html", "Qué se puede descontar de la fianza"],
      ["blog-reparaciones-alquiler-quien-paga.html", "Reparaciones: casero o inquilino"],
      ["blog-como-hacer-contrato-alquiler-vivienda.html", "Cómo hacer un contrato de alquiler paso a paso"]
    ],
    related: ["contrato-alquiler-habitacion-piso-compartido", "contrato-alquiler-temporada-por-trabajo"]
  },

  /* ──────────────────────────────── HABITACIÓN ──────────────────────────────── */

  {
    slug: "contrato-alquiler-habitacion-piso-compartido", category: "Alquiler de habitación",
    title: "Contrato de habitación en piso compartido: modelo 2026",
    meta: "Contrato de habitación para piso compartido: uso exclusivo, zonas comunes, reparto de suministros, visitas, limpieza, sustitución de ocupantes e inventario.",
    intro: "En un piso compartido los conflictos casi nunca son por la renta. Son por la limpieza, las visitas, el recibo de la luz y quién responde de lo que se rompe en el salón. Un contrato genérico no resuelve nada de eso; este modelo lo pone por delante.",
    key: "contrato-habitacion", product: "Contrato de habitación", price: "9,99 €",
    law: "Código Civil, arts. 1255 y 1542 y siguientes; autonomía de la voluntad dentro de sus límites.", lawUrl: CC,
    context: [
      "El piso compartido funciona sobre una base jurídica sencilla y una realidad complicada. La base es que cada ocupante tiene el uso exclusivo de su habitación y el uso compartido de las zonas comunes, en las condiciones que fije el contrato. La realidad es que la convivencia genera fricciones que ningún artículo del Código Civil resuelve por ti.",
      "Por eso el contrato tiene que bajar al detalle. No basta con decir que el inquilino usará las zonas comunes: hay que decir cuáles, con qué límites de horario si los hay, cómo se reparte la limpieza y qué ocurre cuando alguien deja de cumplir. Cuanto más concreto sea el anexo de convivencia, menos veces tendrás que mediar tú.",
      "El segundo punto crítico es la responsabilidad. Si firmas un único contrato con todos los ocupantes y la obligación de pagar la renta es solidaria, puedes reclamar el total a cualquiera de ellos. Si firmas contratos separados por habitación, cada uno responde de lo suyo y tú asumes el riesgo de las habitaciones vacías. No hay una opción mejor: hay que elegir a conciencia y escribirlo."
    ],
    checklist: [
      "Descripción de cada habitación y de los espacios de uso compartido",
      "Cuota fija o fórmula para repartir suministros e internet",
      "Sistema de limpieza acordado, por turnos o contratado",
      "Quién responde de los daños en zonas comunes",
      "Régimen de visitas y pernoctas",
      "Procedimiento para sustituir a un ocupante que se marcha",
      "Inventario del mobiliario común y del de cada habitación"
    ],
    clauses: [
      { t: "Uso exclusivo de la habitación asignada", d: "Identifica la habitación y deja claro que ningún otro ocupante puede entrar sin permiso, ni siquiera para guardar cosas." },
      { t: "Zonas comunes y límites", d: "Cocina, baño, salón, terraza, trastero. Enumera las que se comparten y las que quedan excluidas." },
      { t: "Reparto de suministros", d: "Cuota fija mensual o reparto por consumo. La cuota fija evita discusiones mensuales; el reparto por consumo es más justo pero exige llevar cuentas." },
      { t: "Limpieza y mantenimiento", d: "Turnos con calendario o servicio de limpieza contratado y repercutido. Sin sistema escrito, la limpieza acaba siendo el conflicto número uno." },
      { t: "Visitas y pernoctas", d: "Fija un límite razonable de noches al mes para invitados. Es lo que evita que una pareja se instale de hecho sin figurar en el contrato." },
      { t: "Daños en zonas comunes", d: "Responde quien lo causa. Cuando no se pueda determinar, conviene haber pactado un criterio de reparto para no dejarlo al aire." },
      { t: "Salida anticipada y sustitución", d: "Preaviso exigible y procedimiento para que entre otro ocupante, siempre con tu consentimiento escrito." },
      { t: "Prohibición de subarriendo", d: "Impide que el inquilino realquile su habitación por temporadas o en plataformas mientras esté fuera." }
    ],
    steps: [
      { t: "Elige el esquema de contratos", d: "Uno por habitación o uno conjunto con responsabilidad solidaria. Decide antes de redactar, porque cambia todo el documento." },
      { t: "Calcula la cuota de suministros", d: "Mira el consumo real de los últimos doce meses y añade margen. Si te quedas corto, la revisión será conflictiva." },
      { t: "Escribe el anexo de convivencia", d: "Limpieza, ruidos, visitas, uso de la cocina, basura. Que lo firmen todos los ocupantes, no solo el que entra." },
      { t: "Levanta inventario doble", d: "Uno de la habitación y otro de las zonas comunes, con fotos fechadas. El de zonas comunes es el que te salva en las salidas." },
      { t: "Entrega llaves con registro", d: "Anota los juegos entregados y prohíbe copias sin autorización, sobre todo del portal." },
      { t: "Revisa las obligaciones locales", d: "Algunos ayuntamientos regulan el alquiler por habitaciones y la ocupación máxima. Compruébalo antes de anunciar." }
    ],
    table: {
      title: "Un contrato por habitación o uno conjunto", caption: "Dos formas de organizar el piso compartido y lo que implica cada una.",
      head: ["Criterio", "Un contrato por habitación", "Un contrato conjunto"],
      rows: [
        ["Responsabilidad por la renta", "Cada uno responde de la suya", "Solidaria si se pacta: puedes reclamar el total a cualquiera"],
        ["Habitación vacía", "El riesgo es tuyo", "El riesgo es del grupo"],
        ["Sustitución de ocupante", "Firmas un contrato nuevo", "Requiere modificar el contrato existente"],
        ["Gestión", "Más contratos que controlar", "Un solo interlocutor"],
        ["Conflictos internos", "Acaban en tu mesa", "Los resuelve el grupo"]
      ]
    },
    mistakes: [
      { t: "Un único contrato sin aclarar la responsabilidad", d: "Si no dices si la obligación es solidaria, cuando uno deje de pagar no sabrás a quién reclamar el total." },
      { t: "No documentar el estado de las zonas comunes", d: "Es donde se producen la mayoría de los daños y donde menos pruebas suele haber." },
      { t: "Permitir sustituciones sin consentimiento escrito", d: "Acabas con una persona viviendo en tu piso con la que no tienes ningún contrato." },
      { t: "Dejar las visitas sin regular", d: "Una pareja que se queda cinco noches por semana es un ocupante más que no paga ni figura." },
      { t: "Cuota de suministros calculada a la baja", d: "Genera revisiones constantes y la sensación de que cambias las reglas a mitad de contrato." }
    ],
    faqs: [
      { q: "¿Cada inquilino debe tener su propio contrato?", a: "Puede formalizarse por habitaciones o mediante un contrato conjunto. Lo decisivo es que quede claro el espacio asignado a cada uno y si la responsabilidad por la renta es solidaria." },
      { q: "¿Quién paga un daño en una zona común?", a: "Responde quien lo causó. Cuando no puede determinarse, se aplica el criterio de reparto que hayáis pactado; sin pacto, la discusión queda abierta." },
      { q: "¿Puedo limitar las visitas y las pernoctas?", a: "Sí, siempre que el límite sea razonable y esté escrito. Prohibir cualquier visita sería desproporcionado; fijar un máximo de noches al mes es habitual y admisible." },
      { q: "¿Qué hago si un inquilino se va a mitad de curso?", a: "Aplica el preaviso pactado y el procedimiento de sustitución. Si permites que entre otra persona, firma un contrato nuevo con ella en lugar de dejarla entrar de hecho." },
      { q: "¿Puede un inquilino realquilar su habitación mientras está fuera?", a: "Solo si el contrato lo permite. Lo habitual y recomendable es prohibir expresamente el subarriendo y la cesión sin consentimiento escrito del propietario." },
      { q: "¿Puedo firmar solo por el curso académico?", a: "Sí. Es uno de los motivos por los que este régimen resulta útil: puedes fijar fechas concretas de inicio y fin sin prórroga tácita, siempre que lo escribas." },
      { q: "¿Puede el estudiante empadronarse en la habitación?", a: "El empadronamiento depende del ayuntamiento y de la residencia efectiva, no de tu autorización. Conviene dejar la posición de cada parte reflejada en el contrato para evitar sorpresas." }
    ],
    guides: [
      ["blog-normas-convivencia-piso-compartido.html", "Normas de convivencia en piso compartido"],
      ["blog-subarrendar-habitacion.html", "Subarrendar una habitación: permiso y límites"],
      ["blog-habitacion.html", "Alquilar por habitaciones: ley y fianza"],
      ["blog-empadronarse-habitacion-alquilada.html", "Empadronarse en una habitación alquilada"]
    ],
    related: ["contrato-alquiler-vivienda-con-mascotas", "contrato-alquiler-temporada-por-trabajo"]
  },

  /* ──────────────────────────────── TEMPORADA ──────────────────────────────── */
  {
    slug: "contrato-alquiler-temporada-por-trabajo", category: "Alquiler de temporada",
    title: "Contrato de alquiler de temporada por trabajo o estudios 2026",
    meta: "Contrato de temporada por desplazamiento laboral: causa temporal acreditable, domicilio habitual del inquilino, duración determinada, fianza de dos mensualidades.",
    intro: "El alquiler de temporada por motivos de trabajo es válido y útil, pero se sostiene sobre una sola pieza: la causa de temporalidad. Si esa causa no está bien acreditada en el contrato, lo que tienes es un contrato de vivienda habitual con otro nombre.",
    key: "contrato-temporada", product: "Contrato de temporada", price: "9,99 €",
    law: "Ley 29/1994 LAU, arts. 3 y 36: arrendamiento para uso distinto del de vivienda.", lawUrl: LAU,
    context: [
      "El artículo 3 de la LAU define el arrendamiento para uso distinto del de vivienda como aquel que, recayendo sobre una edificación, tiene como destino primordial uno distinto del de satisfacer la necesidad permanente de vivienda del arrendatario. Ahí encajan los alquileres de temporada, incluidos los que responden a un desplazamiento laboral.",
      "Ese régimen es notablemente más favorable para el propietario: se rige por la voluntad de las partes, no hay prórrogas obligatorias de cinco o siete años, la fianza es de dos mensualidades y el plazo es el que se pacte. Por eso mismo los tribunales examinan con lupa si la temporalidad es real o es una etiqueta para esquivar el Título II.",
      "La prueba de esa temporalidad no está en el título del documento. Está en que el inquilino conserve su domicilio habitual en otro sitio, en que exista una causa concreta y verificable, y en que la duración del contrato guarde relación con esa causa. Un contrato de temporada de tres años para un desplazamiento laboral indefinido tiene muy poca defensa."
    ],
    checklist: [
      "Documento que acredite el desplazamiento: contrato, carta de la empresa, proyecto u obra",
      "Domicilio habitual y permanente del inquilino, distinto del inmueble arrendado",
      "Fechas de inicio y fin coherentes con la duración del desplazamiento",
      "Renta y periodo al que corresponde: mensual, quincenal o por estancia",
      "Fianza de dos mensualidades conforme al art. 36 LAU",
      "Inventario del mobiliario y estado de entrega",
      "Registro o comunicación que exija tu comunidad autónoma o tu ayuntamiento"
    ],
    clauses: [
      { t: "Causa de temporalidad acreditada", d: "Describe el motivo concreto del desplazamiento y anexa el documento que lo respalda. Es la cláusula que sostiene todo el contrato." },
      { t: "Domicilio habitual del arrendatario", d: "Debe constar que el inquilino mantiene su residencia habitual en otra dirección. Sin este dato, la temporalidad se debilita." },
      { t: "Duración determinada sin prórroga tácita", d: "Fechas concretas de inicio y fin. La permanencia posterior exige un acuerdo escrito nuevo, nunca un silencio." },
      { t: "Renta y periodo", d: "Deja claro si la renta es mensual, quincenal o por la estancia completa, y cómo se prorratean los periodos incompletos." },
      { t: "Fianza de dos mensualidades", d: "En uso distinto del de vivienda el artículo 36 de la LAU fija dos mensualidades, no una." },
      { t: "Obligaciones del arrendatario", d: "Conservar el inmueble, destinarlo solo al uso pactado, no hacer obras, no subarrendar y devolverlo en el mismo estado." },
      { t: "Registros y autorizaciones", d: "Si el inmueble se comercializa en plataformas, comprueba los registros autonómicos y locales aplicables." },
      { t: "Resolución y MASC", d: "Antes de acudir al juzgado por vía civil hay que intentar un medio adecuado de solución de controversias, conforme a la Ley Orgánica 1/2025." }
    ],
    steps: [
      { t: "Verifica que la causa es real", d: "Pide el documento que acredite el desplazamiento. Si el inquilino no puede aportarlo, replantea el tipo de contrato." },
      { t: "Ajusta la duración a la causa", d: "Si el desplazamiento es de nueve meses, el contrato debe ser de nueve meses. La coherencia entre causa y plazo es lo que se examina." },
      { t: "Haz constar el domicilio habitual", d: "Que figure la dirección donde el inquilino mantiene su residencia permanente, con su documentación de respaldo." },
      { t: "Calcula la fianza correcta", d: "Dos mensualidades. Es uno de los errores más repetidos al copiar plantillas de vivienda habitual." },
      { t: "Comprueba los registros aplicables", d: "El procedimiento estatal del RD 1312/2024 fue anulado por el Tribunal Supremo en 2026, pero los registros autonómicos y municipales siguen vigentes." },
      { t: "Levanta inventario y lecturas", d: "Fotos fechadas y lecturas de contadores a la entrada y a la salida." }
    ],
    table: {
      title: "Temporada frente a vivienda habitual", caption: "Temporada frente a vivienda habitual: las diferencias que cambian el contrato.",
      head: ["Aspecto", "Temporada (art. 3 LAU)", "Vivienda habitual (Título II LAU)"],
      rows: [
        ["Prórroga obligatoria", "No existe", "Hasta 5 o 7 años"],
        ["Fianza legal", "2 mensualidades (art. 36)", "1 mensualidad (art. 36)"],
        ["Duración", "La pactada, ligada a la causa", "Mínimo legal con prórrogas"],
        ["Actualización de la renta", "Libertad de pactos", "IRAV en contratos posteriores al 26/05/2023"],
        ["Qué lo define", "La causa temporal y el domicilio habitual del inquilino", "El destino de vivienda permanente"]
      ]
    },
    mistakes: [
      { t: "Etiquetar como temporada una necesidad permanente", d: "Es el fraude que más se detecta. Si el inquilino vive ahí y no tiene otro domicilio, el juez aplicará el Título II de la LAU." },
      { t: "Duración incoherente con la causa", d: "Un contrato de temporada renovado año tras año delata que la temporalidad era ficticia." },
      { t: "Fianza de una sola mensualidad", d: "En uso distinto del de vivienda son dos. Copiar la plantilla equivocada te deja con menos garantía de la que la ley te reconoce." },
      { t: "No anexar la prueba del desplazamiento", d: "Sin documento que respalde la causa, la cláusula es una declaración de intenciones." },
      { t: "Dejar que el inquilino se quede sin nuevo contrato", d: "La permanencia consentida después del vencimiento puede derivar en tácita reconducción, ya fuera del plazo que habías previsto." }
    ],
    faqs: [
      { q: "¿Qué hace válido un contrato de temporada?", a: "Que exista una causa temporal real y acreditada, que el inquilino conserve su domicilio habitual en otro lugar y que la duración pactada sea coherente con esa causa." },
      { q: "¿Cuánta fianza corresponde en un alquiler de temporada?", a: "Dos mensualidades de renta, conforme al artículo 36 de la LAU para los arrendamientos de uso distinto del de vivienda, sin perjuicio de las garantías adicionales que se pacten." },
      { q: "¿Puede prorrogarse un contrato de temporada?", a: "No de forma tácita. Si ambas partes quieren continuar, lo correcto es firmar un acuerdo escrito nuevo que vuelva a justificar la causa temporal." },
      { q: "¿Necesito registrar el inmueble?", a: "El procedimiento estatal del RD 1312/2024 fue anulado por el Tribunal Supremo en 2026, pero siguen vigentes los registros y licencias de las comunidades autónomas y los ayuntamientos. Comprueba los de tu zona." },
      { q: "¿Qué pasa si el inquilino se queda al terminar el contrato?", a: "Si permanece con tu consentimiento y no reclamas el inmueble, puede nacer un nuevo arrendamiento por tácita reconducción del artículo 1566 del Código Civil. Conviene requerir la devolución por escrito." },
      { q: "¿Alquilar a estudiantes es siempre contrato de temporada?", a: "No. Lo es cuando cedes la vivienda completa por el periodo académico y el estudiante mantiene su domicilio habitual en otro lugar. Si alquilas habitaciones sueltas, el régimen aplicable es el del Código Civil." },
      { q: "¿Qué documento acredita la causa académica?", a: "La matrícula, la carta de admisión del centro, el convenio de prácticas o la documentación del programa de intercambio. Conviene anexarla al contrato." },
      { q: "¿Puedo pedir aval a los padres?", a: "Sí. Es una garantía adicional habitual en este perfil de inquilino. Debe constar por escrito, identificando al avalista y el alcance de lo que garantiza." },
      { q: "¿Qué hago si el estudiante quiere quedarse el verano?", a: "Firma un acuerdo escrito para ese periodo o un contrato nuevo. Permitir que se quede sin documentar puede derivar en tácita reconducción." }
    ],
    guides: [
      ["blog-alquiler-temporada-o-turistico.html", "Alquiler de temporada o turístico: diferencias"],
      ["blog-numero-registro-alquiler-nrua.html", "El registro de alquiler tras la sentencia del Supremo"],
      ["blog-modelo-informativo-anual-arrendamientos.html", "El modelo informativo anual de febrero"]
    ],
    related: ["contrato-alquiler-vivienda-con-mascotas", "contrato-alquiler-habitacion-piso-compartido"]
  },


  /* ──────────────────────────────── IMPAGO ──────────────────────────────── */
  {
    slug: "oferta-vinculante-confidencial-impago-alquiler", category: "Impago",
    title: "Oferta vinculante confidencial por impago de alquiler",
    meta: "Cómo preparar la oferta vinculante confidencial del art. 17 de la LO 1/2025 por impago de alquiler: deuda, propuesta, plazo de un mes y prueba de recepción.",
    intro: "Desde abril de 2025 no puedes demandar directamente a un inquilino que no paga: antes hay que intentar un acuerdo. La oferta vinculante confidencial es la vía más rápida y la que menos te compromete, pero solo sirve si está bien hecha y bien enviada.",
    key: "ovc-impago", product: "Kit Impago + MASC", price: "49 €",
    law: "Ley Orgánica 1/2025, de 2 de enero, art. 17: oferta vinculante confidencial como medio adecuado de solución de controversias.", lawUrl: MASC,
    context: [
      "La Ley Orgánica 1/2025 introdujo en el proceso civil español un requisito de procedibilidad: antes de presentar la demanda hay que acreditar que se ha intentado un medio adecuado de solución de controversias. Si no se acredita, la demanda puede no admitirse a trámite, con la pérdida de tiempo que eso supone cuando llevas meses sin cobrar.",
      "Entre los medios disponibles, la oferta vinculante confidencial del artículo 17 es la que mejor encaja en un impago de alquiler. No exige acudir a un tercero, no requiere que el inquilino acepte reunirse y se formaliza con un escrito que envías tú. Su carácter confidencial significa que el contenido íntegro no se aporta con la demanda: basta el justificante de envío y de recepción.",
      "Hay dos detalles que deciden si el intento sirve. El primero es el plazo: la oferta debe poder aceptarse durante un mes desde su recepción, y la falta de respuesta se entiende como rechazo. El segundo es la prueba: hace falta un medio que deje constancia de la identidad del remitente, del contenido íntegro, de la recepción y de la fecha. El burofax con certificación de texto y acuse de recibo es el estándar."
    ],
    checklist: [
      "Contrato de arrendamiento y sus anexos",
      "Relación de los periodos impagados y el importe principal de cada uno",
      "Justificantes bancarios que acrediten la falta de pago",
      "Domicilio del inquilino a efectos de notificaciones",
      "Propuesta concreta: pago íntegro, plan fraccionado o entrega del inmueble",
      "Medio de envío que deje constancia de contenido, recepción y fecha",
      "Calendario de plazos para saber cuándo puedes demandar"
    ],
    clauses: [
      { t: "Identificación de las partes", d: "Nombre, DNI o NIE y domicilio de remitente y destinatario. Un dato mal puesto puede invalidar la notificación." },
      { t: "Vínculo contractual", d: "Fecha del contrato, dirección del inmueble, renta mensual, día de pago y cuenta de cobro." },
      { t: "Descripción del conflicto", d: "Meses impagados y principal total, dejando a salvo las rentas posteriores y los intereses." },
      { t: "Naturaleza del escrito", d: "Debe decir expresamente que es una oferta vinculante confidencial del art. 17 de la LO 1/2025, formulada como MASC y requisito de procedibilidad." },
      { t: "Propuesta con dos salidas", d: "Pagar la deuda y continuar, o entregar voluntariamente el inmueble en una fecha concreta. Dar dos opciones aumenta mucho la tasa de respuesta." },
      { t: "Plazo de aceptación", d: "Un mes desde la recepción, con la advertencia de que la falta de respuesta se entiende como rechazo." },
      { t: "Efectos de la aceptación", d: "La aceptación produce efectos obligatorios. Conviene advertir también de que la demanda incrementará la deuda con costas." },
      { t: "Forma y constancia", d: "Burofax con certificación de texto y acuse de recibo, o medio electrónico equivalente que deje la misma constancia." }
    ],
    steps: [
      { t: "Calcula la deuda con precisión", d: "Mes a mes, con el principal de cada periodo. Un importe mal calculado debilita todo el escrito." },
      { t: "Decide qué propones", d: "Pago íntegro, fraccionamiento o entrega del inmueble. Piensa qué prefieres de verdad: muchas veces recuperar la vivienda vale más que cobrar el atraso." },
      { t: "Redacta la oferta", d: "Con los elementos del artículo 17 y sin amenazas. El tono importa: el objetivo es que acepte, no que se atrinchere." },
      { t: "Envíalo por burofax", d: "Con certificación de texto y acuse de recibo. Guarda el justificante: es la prueba del intento." },
      { t: "Espera el plazo completo", d: "Un mes desde la recepción. Demandar antes de que venza puede dar al traste con el requisito." },
      { t: "Prepara la demanda si no hay acuerdo", d: "Con el justificante de envío y recepción, sin aportar el contenido íntegro del escrito, que es confidencial." }
    ],
    table: {
      title: "Qué pasa según responda el inquilino", caption: "Qué ocurre según responda o no el inquilino dentro del plazo de un mes.",
      head: ["Respuesta del inquilino", "Efecto", "Siguiente paso"],
      rows: [
        ["Acepta el pago de la deuda", "Acuerdo con efectos obligatorios", "Documentar el pago y mantener el contrato"],
        ["Acepta entregar el inmueble", "Acuerdo con efectos obligatorios", "Fijar fecha de entrega, llaves y liquidación"],
        ["Rechaza expresamente", "Intento acreditado", "Demanda con el justificante de envío y recepción"],
        ["No responde en un mes", "Se entiende rechazada", "Demanda con el justificante de envío y recepción"]
      ]
    },
    mistakes: [
      { t: "Enviar un burofax de reclamación corriente", d: "Un requerimiento de pago no es una oferta vinculante confidencial. Puede no servir como intento de MASC." },
      { t: "No dejar constancia de la recepción", d: "Sin acuse de recibo no puedes acreditar cuándo empezó a correr el plazo ni que el escrito llegó." },
      { t: "Demandar antes de que venza el mes", d: "El plazo mínimo de aceptación forma parte del requisito. Adelantarse puede costarte la admisión." },
      { t: "Aportar el escrito íntegro con la demanda", d: "Es confidencial. Basta el justificante de envío y de recepción." },
      { t: "Hacer la oferta sin abogado por encima de 2.000 €", d: "Si la deuda supera los 2.000 euros, la Ley Orgánica 1/2025 (art. 6.2) exige asistencia de abogado para formular la oferta vinculante y para aceptarla." }
    ],
    faqs: [
      { q: "¿Es obligatorio intentar un acuerdo antes de demandar por impago?", a: "Sí. La Ley Orgánica 1/2025 configura el intento de un medio adecuado de solución de controversias como requisito de procedibilidad para la demanda civil desde abril de 2025." },
      { q: "¿Qué plazo tiene el inquilino para aceptar la oferta?", a: "Un mes desde la recepción, que es el plazo mínimo legal. Si no responde dentro de ese plazo, se entiende que la rechaza." },
      { q: "¿Cómo debo enviar la oferta vinculante confidencial?", a: "Por un medio que deje constancia de la identidad del remitente, del contenido íntegro, de la recepción y de la fecha. El burofax con certificación de texto y acuse de recibo es la vía habitual." },
      { q: "¿Tengo que aportar el escrito con la demanda?", a: "No. Por su carácter confidencial, el contenido íntegro no se aporta: basta acreditar el envío y la recepción mediante el justificante." },
      { q: "¿Necesito abogado para este escrito?", a: "Si la deuda no supera los 2.000 euros, no: puedes redactarla y enviarla tú. Por encima de esa cifra, la Ley Orgánica 1/2025 (art. 6.2) exige asistencia de abogado tanto para formular la oferta como para aceptarla." },
      { q: "¿Qué es exactamente un MASC?", a: "Un medio adecuado de solución de controversias: cualquiera de las vías previstas por la Ley Orgánica 1/2025 para intentar resolver un conflicto antes de acudir al juzgado, como la mediación, la conciliación o la oferta vinculante confidencial." },
      { q: "¿Qué pasa si demando sin haber intentado el MASC?", a: "La demanda puede no admitirse a trámite por faltar un requisito de procedibilidad, lo que supone perder tiempo y tener que empezar el intento desde cero." },
      { q: "¿Sirve un burofax reclamando el pago?", a: "Un requerimiento de pago sin propuesta concreta ni plazo de aceptación no equivale a un intento de MASC. Conviene formularlo como oferta vinculante confidencial." },
      { q: "¿Cuánto tiempo añade el MASC al procedimiento?", a: "En la práctica alrededor de un mes desde la recepción, que es el plazo mínimo de aceptación. A cambio, en bastantes casos el inquilino responde y se evita el pleito." },
      { q: "¿La OVC es lo mismo que la mediación?", a: "No. La mediación necesita un mediador neutral que dirija el proceso. La OVC es una oferta directa de una parte a la otra, sin intervención de terceros, lo que la hace más rápida y barata. Ambas son MASC válidos para cumplir el requisito de procedibilidad." },
      { q: "¿Qué pasa si la otra parte acepta la oferta?", a: "Si la acepta de forma expresa, el acuerdo es vinculante e irrevocable y ya no se puede acudir al juzgado por ese asunto. Si el acuerdo supera los 2.000 €, la aceptación debe contar con asistencia de abogado." }
    ],
    guides: [
      ["blog-burofax-impago-alquiler.html", "Cómo enviar el burofax y qué poner"],
      ["blog-impago.html", "Inquilino que no paga: MASC, desahucio y cobro"],
      ["blog-seguro-impago-alquiler.html", "Seguro de impago: qué cubre"]
    ],
    related: ["contrato-alquiler-vivienda-con-mascotas", "contrato-alquiler-habitacion-piso-compartido"]
  }

];

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const css = `:root{--ink:#0e1a2b;--muted:#5b6776;--line:#e2e8f0;--soft:#f6f8fb;--accent:#1f5fa6;--dark:#163f6e;--ok:#1d7a52}*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;color:var(--ink);line-height:1.65;background:#fff}a{color:var(--accent)}.wrap{max-width:920px;margin:auto;padding:0 24px}header{border-bottom:1px solid var(--line);position:sticky;top:0;background:rgba(255,255,255,.94);z-index:3}.nav{height:64px;display:flex;align-items:center;justify-content:space-between}.brand{font-family:Fraunces,serif;font-size:21px;font-weight:600;text-decoration:none;color:var(--ink)}.navlinks{display:flex;gap:16px;font-size:14px}.navlinks a{text-decoration:none;color:#334155}.hero{padding:56px 0 30px}.eyebrow{text-transform:uppercase;letter-spacing:.14em;color:var(--accent);font-weight:700;font-size:12px}h1,h2{font-family:Fraunces,Georgia,serif;line-height:1.16}h1{font-size:clamp(32px,5.4vw,48px);margin:14px 0 18px}h2{font-size:27px;margin:50px 0 16px}h3{font-size:17px;margin:0 0 8px}.lead{font-size:19px;color:var(--muted);max-width:720px}.facts{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:28px 0}.fact,.card{border:1px solid var(--line);border-radius:14px;padding:20px;background:var(--soft)}.fact b{display:block;font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);margin-bottom:5px}.cta{display:inline-block;background:var(--accent);color:#fff;text-decoration:none;font-weight:700;padding:14px 22px;border-radius:10px;margin-top:8px}.cta:hover{background:var(--dark)}.price{margin-left:12px;color:var(--muted);font-size:14px}.body p{margin:0 0 16px}.grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}.card h3{margin:0 0 10px;font-size:17px}.card p{margin:0;font-size:14.5px;color:var(--muted)}.card ul,.check{margin:0;padding-left:20px}.card li,.check li{margin:8px 0}ol.steps{margin:0;padding-left:22px}ol.steps li{margin:0 0 14px}ol.steps b{display:block}ol.steps span{color:var(--muted);font-size:15px}.tw{overflow-x:auto;margin:18px 0;border:1px solid var(--line);border-radius:12px}table{border-collapse:collapse;width:100%;min-width:560px;font-size:14.5px}th,td{text-align:left;padding:11px 15px;border-bottom:1px solid var(--line);vertical-align:top}thead th{background:var(--soft);font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted)}tbody tr:last-child td{border-bottom:none}caption{caption-side:bottom;text-align:left;padding:10px 15px;font-size:12.5px;color:var(--muted);background:var(--soft);border-top:1px solid var(--line)}.source{border-left:4px solid var(--accent);padding:14px 18px;background:#eef4fb;border-radius:0 10px 10px 0}.faq details{border:1px solid var(--line);border-radius:12px;padding:15px 18px;margin:10px 0}.faq summary{font-weight:700;cursor:pointer}.faq p{margin:10px 0 0;color:var(--muted)}.guides{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:6px}.guides a{border:1px solid var(--line);border-radius:10px;padding:14px 16px;text-decoration:none;font-weight:600;font-size:15px}.related{display:grid;grid-template-columns:1fr 1fr;gap:12px}.related a{border:1px solid var(--line);border-radius:10px;padding:16px;text-decoration:none;font-weight:600}.note{font-size:13px;color:var(--muted);margin-top:34px;border-top:1px solid var(--line);padding-top:18px}footer{margin-top:64px;padding:30px 0;background:var(--ink);color:#a5b4c7;font-size:13px}footer a{color:#9fb0c6}@media(max-width:700px){.facts,.grid,.related,.guides{grid-template-columns:1fr}.navlinks{display:none}}`;

function render(p) {
  const url = `${DOMAIN}/casos/${p.slug}.html`;
  const priceLabel = p.free ? "Gratis · a cambio de tu email" : `${p.price} · pago único`;
  const offer = p.free
    ? { "@type": "Offer", price: "0", priceCurrency: "EUR", availability: "https://schema.org/InStock", url: `${DOMAIN}/generador.html#${p.key}` }
    : { "@type": "Offer", price: p.price.replace(/[^\d,]/g, "").replace(",", "."), priceCurrency: "EUR", availability: "https://schema.org/InStock", url: `${DOMAIN}/generador.html#${p.key}` };

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", name: p.title, description: p.meta, url, mainEntityOfPage: url, datePublished: "2026-07-21", dateModified: TODAY, inLanguage: "es-ES", isPartOf: { "@type": "WebSite", "@id": `${DOMAIN}/#website` } },
      { "@type": "Product", name: p.product, description: p.intro, url, brand: { "@type": "Brand", name: "Asesorfy" }, offers: offer },
      { "@type": "HowTo", name: `Cómo preparar ${p.title.toLowerCase()}`, description: p.intro, inLanguage: "es-ES", step: p.steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.t, text: s.d })) },
      { "@type": "FAQPage", mainEntity: p.faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${DOMAIN}/` },
        { "@type": "ListItem", position: 2, name: "Documentos", item: `${DOMAIN}/documentos.html` },
        { "@type": "ListItem", position: 3, name: p.title, item: url }
      ] }
    ]
  };

  const related = p.related.map(slug => pages.find(x => x.slug === slug)).filter(Boolean);

  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(p.title)} | Asesorfy</title><meta name="description" content="${esc(p.meta)}"><meta name="robots" content="index,follow,max-image-preview:large"><meta name="author" content="Asesorfy"><link rel="canonical" href="${url}"><meta property="og:type" content="website"><meta property="og:site_name" content="Asesorfy"><meta property="og:locale" content="es_ES"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.meta)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${DOMAIN}/assets/og-asesorfy.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/assets/asesorfy-mark.svg" type="image/svg+xml"><link rel="stylesheet" href="/brand.css"><link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Fraunces:wght@500;600&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet"><style>${css}</style><script type="application/ld+json">${JSON.stringify(schema)}</script><script defer src="/_vercel/insights/script.js"></script><script defer src="../posthog-analytics.js"></script></head><body><header><div class="wrap nav"><a class="brand" href="../index.html"><img class="brand-mark" src="/assets/asesorfy-mark.svg" alt="" width="32" height="32"><span class="brand-name">Asesor<span class="brand-accent">fy</span></span></a><nav class="navlinks"><a href="../documentos.html">Documentos</a><a href="../blog-calcular-rentabilidad-alquiler.html#calculadora">Calculadora</a><a href="../blog.html">Blog</a><a href="../herramientas">Herramientas</a></nav></div></header><main class="wrap">

<section class="hero"><span class="eyebrow">${esc(p.category)} · Modelo actualizado</span><h1>${esc(p.title)}</h1><p class="lead">${esc(p.intro)}</p><div class="facts"><div class="fact"><b>Documento</b>${esc(p.product)}</div><div class="fact"><b>Precio</b>${esc(priceLabel)}</div><div class="fact"><b>Revisado</b>${TODAY_TXT}</div></div><a class="cta" href="../generador.html#${p.key}">${p.free ? "Crear el contrato gratis →" : "Personalizar el documento →"}</a><span class="price">Vista previa antes de ${p.free ? "descargar" : "pagar"}</span></section>

<section class="body"><h2>Qué dice la ley en este caso</h2>${p.context.map(t => `<p>${esc(t)}</p>`).join("")}</section>

<section><h2>Qué debes preparar</h2><ul class="check">${p.checklist.map(x => `<li>${esc(x)}</li>`).join("")}</ul></section>

<section><h2>Cláusulas que conviene revisar</h2><div class="grid">${p.clauses.map(c => `<div class="card"><h3>${esc(c.t)}</h3><p>${esc(c.d)}</p></div>`).join("")}</div></section>

<section><h2>Cómo hacerlo paso a paso</h2><ol class="steps">${p.steps.map(s => `<li><b>${esc(s.t)}</b><span>${esc(s.d)}</span></li>`).join("")}</ol></section>

<section><h2>${esc(p.table.title)}</h2><div class="tw"><table><caption>${esc(p.table.caption)}</caption><thead><tr>${p.table.head.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${p.table.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></section>

<section><h2>Errores frecuentes</h2><div class="grid">${p.mistakes.map(m => `<div class="card"><h3>${esc(m.t)}</h3><p>${esc(m.d)}</p></div>`).join("")}</div></section>

<section><h2>Base legal</h2><p class="source">${esc(p.law)} <a href="${p.lawUrl}" target="_blank" rel="noopener noreferrer">Consultar el texto oficial en el BOE</a>.${p.key === "contrato-temporada" ? ` Consulta también el <a href="${NRUA}" target="_blank" rel="noopener noreferrer">RD 1312/2024 consolidado</a>: el procedimiento estatal de registro fue anulado por el Tribunal Supremo en 2026, pero siguen vigentes los registros autonómicos y locales.` : ""}${p.key === "contrato-larga" ? ` Sobre la actualización de la renta, el <a href="${INE_IRAV}" target="_blank" rel="noopener noreferrer">INE publica mensualmente el IRAV</a> y la <a href="${VIVIENDA}" target="_blank" rel="noopener noreferrer">Ley 12/2023 por el derecho a la vivienda</a> recoge el resto de novedades.` : ""}</p></section>

<section class="faq"><h2>Preguntas frecuentes</h2>${p.faqs.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("")}</section>

<section><h2>Guías relacionadas</h2><div class="guides">${p.guides.map(([href, label]) => `<a href="../${href}">${esc(label)} →</a>`).join("")}</div></section>

<section><h2>Otros casos</h2><div class="related">${related.map(x => `<a href="${x.slug}.html">${esc(x.title)} →</a>`).join("")}</div></section>

<div style="text-align:center;margin-top:40px"><a class="cta" href="../generador.html#${p.key}">${p.free ? `Crear ${p.product.toLowerCase()} gratis →` : `Crear ${p.product.toLowerCase()} →`}</a></div>

<p class="note"><strong>Aviso legal.</strong> Contenido informativo y orientativo sobre normativa española, revisado el ${TODAY_TXT}. No constituye asesoramiento jurídico personalizado. La calificación del contrato y las obligaciones aplicables dependen de las circunstancias reales de cada caso, de la fecha de firma y, cuando corresponda, de la normativa autonómica o local. Para asuntos que requieran procedimiento judicial, consulta con un abogado colegiado.</p>

</main><footer><div class="wrap">© 2026 Asesorfy · Documentos y herramientas legales · Normativa española</div><div class="wrap" data-legalbar style="margin-top:12px;display:flex;gap:16px;flex-wrap:wrap;font-size:12.5px"><a href="../sobre.html">Sobre Asesorfy</a><a href="../aviso-legal.html">Aviso legal</a><a href="../privacidad.html">Privacidad</a><a href="../condiciones.html">Condiciones</a><a href="../cookies.html">Cookies</a></div></footer></body></html>`;
}

fs.mkdirSync("casos", { recursive: true });
for (const page of pages) fs.writeFileSync(`casos/${page.slug}.html`, render(page));

let sitemap = fs.readFileSync("sitemap.xml", "utf8");
sitemap = sitemap.replace(/\n?\s*<!-- Programmatic use-case pages -->[\s\S]*?<!-- End programmatic use-case pages -->\s*/g, "\n");
const urls = pages.map(p => `  <url><loc>${DOMAIN}/casos/${p.slug}.html</loc><lastmod>${TODAY}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>`).join("\n");
sitemap = sitemap.replace("</urlset>", `  <!-- Programmatic use-case pages -->\n${urls}\n  <!-- End programmatic use-case pages -->\n</urlset>`);
fs.writeFileSync("sitemap.xml", sitemap);
console.log(`Generadas ${pages.length} landings de casos y actualizado sitemap.xml`);
