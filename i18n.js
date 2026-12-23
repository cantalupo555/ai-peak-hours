export const LANGUAGES = { pt: "Português", en: "English", it: "Italiano", es: "Español" };
const LOCALES = { pt: "pt-BR", en: "en-GB", it: "it-IT", es: "es-ES" };

export const MESSAGES = {
  pt: {
    peak: "Em pico", off: "Fora do pico", allOff: "Tudo fora do pico", none: "Nenhuma plataforma selecionada",
    count: "Em pico: {n} de {total}", inPeak: "Em pico: {names}", zone: "Horários em {zone}",
    endsIn: "Termina em {left} ({time})", nextIn: "Próximo pico em {left} ({time})", noChange: "Sem mudança prevista",
    stale: "A lista de feriados chineses venceu. Atualize a extensão.", settings: "Configurações", dayUnit: "d",
    soonTitle: "Pico chegando", startedTitle: "O horário de pico começou", endedTitle: "O horário de pico terminou",
    soonLine: "{name}: começa em {left}", startedLine: "{name}: termina em {left}", endedLine: "{name}: próximo pico em {left}",
    intro: "O ícone fica vermelho quando alguma plataforma acompanhada está em pico.",
    language: "Idioma", auto: "Automático (idioma do Firefox)", notifications: "Notificações",
    evSoon: "15 minutos antes do pico", evStarted: "Quando o pico começa", evEnded: "Quando o pico termina",
    test: "Testar notificação", testTitle: "AI Peak Hours está funcionando", testBody: "Os avisos de pico vão aparecer assim.",
    testSent: "Notificação enviada. Se ela não apareceu, verifique o modo Não perturbe do sistema.", testFailed: "O Firefox não conseguiu enviar a notificação.",
    platforms: "Plataformas", follow: "Acompanhar", notify: "Notificar", remove: "Remover",
    source: "Fonte oficial", checked: "conferida em {date}", add: "Adicionar plataforma", name: "Nome", models: "Modelos (opcional)",
    tz: "Fuso dos horários", myZone: "Meu fuso ({zone})", china: "China e Singapura (UTC+8)", pacific: "Costa oeste dos EUA",
    days: "Dias em que o pico começa", hours: "Horário de pico", from: "Das", to: "às", second: "Segundo período (opcional): das",
    holidays: "Feriados chineses ficam fora do pico", addButton: "Adicionar",
    errName: "Informe o nome.", errDays: "Escolha pelo menos um dia.", errHalf: "Preencha o início e o fim do período.", errSame: "O início e o fim não podem ser iguais.",
    glmModels: "Modelos GLM", notePrice: "Preço 2x maior no pico", noteLimit: "Gasta o dobro do limite no pico", noteCredits: "Gasta o dobro dos créditos no pico",
    noteCreditsPromo: "Gasta o dobro dos créditos no pico (oferta por tempo limitado)", noteQuota: "Gasta o dobro da cota no pico",
    noteMinimax: "50% de desconto fora deste horário, só no MiniMax Code", noteQwen: "60% de desconto fora deste horário",
  },
  en: {
    peak: "Peak", off: "Off-peak", allOff: "Everything is off-peak", none: "No platform selected",
    count: "Peak: {n} of {total}", inPeak: "Peak: {names}", zone: "Times in {zone}",
    endsIn: "Ends in {left} ({time})", nextIn: "Next peak in {left} ({time})", noChange: "No change expected",
    stale: "The list of Chinese holidays has expired. Update the extension.", settings: "Settings", dayUnit: "d",
    soonTitle: "Peak hours coming up", startedTitle: "Peak hours have started", endedTitle: "Peak hours are over",
    soonLine: "{name}: starts in {left}", startedLine: "{name}: ends in {left}", endedLine: "{name}: next peak in {left}",
    intro: "The icon turns red when any platform you follow is in peak hours.",
    language: "Language", auto: "Automatic (Firefox language)", notifications: "Notifications",
    evSoon: "15 minutes before the peak", evStarted: "When the peak starts", evEnded: "When the peak ends",
    test: "Test notification", testTitle: "AI Peak Hours is working", testBody: "Peak notices will look like this.",
    testSent: "Notification sent. If it did not appear, check your system's Do Not Disturb mode.", testFailed: "Firefox could not send the notification.",
    platforms: "Platforms", follow: "Follow", notify: "Notify", remove: "Remove",
    source: "Official source", checked: "checked on {date}", add: "Add platform", name: "Name", models: "Models (optional)",
    tz: "Time zone of the hours", myZone: "My time zone ({zone})", china: "China and Singapore (UTC+8)", pacific: "US West Coast",
    days: "Days when the peak starts", hours: "Peak hours", from: "From", to: "to", second: "Second period (optional): from",
    holidays: "Chinese public holidays are off-peak", addButton: "Add",
    errName: "Enter a name.", errDays: "Choose at least one day.", errHalf: "Fill in the start and end of the period.", errSame: "The start and end cannot be the same.",
    glmModels: "GLM models", notePrice: "Price doubles at peak", noteLimit: "Uses twice the limit at peak", noteCredits: "Uses twice the credits at peak",
    noteCreditsPromo: "Uses twice the credits at peak (limited-time offer)", noteQuota: "Uses twice the quota at peak",
    noteMinimax: "50% off outside these hours, only in MiniMax Code", noteQwen: "60% off outside these hours",
  },
  it: {
    peak: "Ora di punta", off: "Fuori punta", allOff: "Tutto fuori dalle ore di punta", none: "Nessuna piattaforma selezionata",
    count: "In ora di punta: {n} di {total}", inPeak: "In ora di punta: {names}", zone: "Orari in {zone}",
    endsIn: "Finisce tra {left} ({time})", nextIn: "Prossima ora di punta tra {left} ({time})", noChange: "Nessun cambiamento previsto",
    stale: "L'elenco delle festività cinesi è scaduto. Aggiorna l'estensione.", settings: "Impostazioni", dayUnit: "g",
    soonTitle: "Ora di punta in arrivo", startedTitle: "L'ora di punta è iniziata", endedTitle: "L'ora di punta è finita",
    soonLine: "{name}: inizia tra {left}", startedLine: "{name}: finisce tra {left}", endedLine: "{name}: prossima ora di punta tra {left}",
    intro: "L'icona diventa rossa quando una piattaforma seguita è in ora di punta.",
    language: "Lingua", auto: "Automatica (lingua di Firefox)", notifications: "Notifiche",
    evSoon: "15 minuti prima dell'ora di punta", evStarted: "Quando inizia l'ora di punta", evEnded: "Quando finisce l'ora di punta",
    test: "Prova notifica", testTitle: "AI Peak Hours funziona", testBody: "Gli avvisi delle ore di punta appariranno così.",
    testSent: "Notifica inviata. Se non è apparsa, controlla la modalità Non disturbare del sistema.", testFailed: "Firefox non è riuscito a inviare la notifica.",
    platforms: "Piattaforme", follow: "Segui", notify: "Notifica", remove: "Rimuovi",
    source: "Fonte ufficiale", checked: "verificata il {date}", add: "Aggiungi piattaforma", name: "Nome", models: "Modelli (facoltativo)",
    tz: "Fuso orario degli orari", myZone: "Il mio fuso ({zone})", china: "Cina e Singapore (UTC+8)", pacific: "Costa ovest degli USA",
    days: "Giorni in cui inizia l'ora di punta", hours: "Ore di punta", from: "Dalle", to: "alle", second: "Secondo periodo (facoltativo): dalle",
    holidays: "Le festività cinesi sono fuori punta", addButton: "Aggiungi",
    errName: "Inserisci il nome.", errDays: "Scegli almeno un giorno.", errHalf: "Inserisci l'inizio e la fine del periodo.", errSame: "L'inizio e la fine non possono coincidere.",
    glmModels: "Modelli GLM", notePrice: "Prezzo doppio nelle ore di punta", noteLimit: "Consuma il doppio del limite nelle ore di punta", noteCredits: "Consuma il doppio dei crediti nelle ore di punta",
    noteCreditsPromo: "Consuma il doppio dei crediti nelle ore di punta (offerta a tempo limitato)", noteQuota: "Consuma il doppio della quota nelle ore di punta",
    noteMinimax: "50% di sconto fuori da questo orario, solo in MiniMax Code", noteQwen: "60% di sconto fuori da questo orario",
  },
  es: {
    peak: "Hora punta", off: "Fuera de punta", allOff: "Todo fuera de hora punta", none: "Ninguna plataforma seleccionada",
    count: "En hora punta: {n} de {total}", inPeak: "En hora punta: {names}", zone: "Horarios en {zone}",
    endsIn: "Termina en {left} ({time})", nextIn: "Próxima hora punta en {left} ({time})", noChange: "Sin cambios previstos",
    stale: "La lista de festivos chinos ha caducado. Actualiza la extensión.", settings: "Ajustes", dayUnit: "d",
    soonTitle: "Se acerca la hora punta", startedTitle: "La hora punta ha empezado", endedTitle: "La hora punta ha terminado",
    soonLine: "{name}: empieza en {left}", startedLine: "{name}: termina en {left}", endedLine: "{name}: próxima hora punta en {left}",
    intro: "El icono se pone rojo cuando alguna plataforma que sigues está en hora punta.",
    language: "Idioma", auto: "Automático (idioma de Firefox)", notifications: "Notificaciones",
    evSoon: "15 minutos antes de la hora punta", evStarted: "Cuando empieza la hora punta", evEnded: "Cuando termina la hora punta",
    test: "Probar notificación", testTitle: "AI Peak Hours funciona", testBody: "Los avisos de hora punta aparecerán así.",
    testSent: "Notificación enviada. Si no ha aparecido, revisa el modo No molestar del sistema.", testFailed: "Firefox no ha podido enviar la notificación.",
    platforms: "Plataformas", follow: "Seguir", notify: "Notificar", remove: "Eliminar",
    source: "Fuente oficial", checked: "comprobada el {date}", add: "Añadir plataforma", name: "Nombre", models: "Modelos (opcional)",
    tz: "Zona horaria de las horas", myZone: "Mi zona horaria ({zone})", china: "China y Singapur (UTC+8)", pacific: "Costa oeste de EE. UU.",
    days: "Días en que empieza la hora punta", hours: "Hora punta", from: "De", to: "a", second: "Segundo periodo (opcional): de",
    holidays: "Los festivos chinos están fuera de hora punta", addButton: "Añadir",
    errName: "Escribe el nombre.", errDays: "Elige al menos un día.", errHalf: "Completa el inicio y el fin del periodo.", errSame: "El inicio y el fin no pueden ser iguales.",
    glmModels: "Modelos GLM", notePrice: "El precio se duplica en hora punta", noteLimit: "Gasta el doble del límite en hora punta", noteCredits: "Gasta el doble de créditos en hora punta",
    noteCreditsPromo: "Gasta el doble de créditos en hora punta (oferta por tiempo limitado)", noteQuota: "Gasta el doble de cuota en hora punta",
    noteMinimax: "50 % de descuento fuera de este horario, solo en MiniMax Code", noteQwen: "60 % de descuento fuera de este horario",
  },
};

// choice is a language code or "auto"; unknown browser languages fall back to English.
export function translator(choice, browserLanguage) {
  const wanted = choice && choice !== "auto" ? choice : browserLanguage.slice(0, 2).toLowerCase();
  const lang = Object.hasOwn(MESSAGES, wanted) ? wanted : "en";
  const locale = LOCALES[lang];
  const t = (key, values = {}) => MESSAGES[lang][key].replace(/\{(\w+)\}/g, (_, k) => values[k]);
  // Built-in rules hold a list of names or a message key; custom rules hold the user's own text.
  const models = (rule) => Array.isArray(rule.models) ? new Intl.ListFormat(locale).format(rule.models)
    : rule.modelsKey ? t(rule.modelsKey) : rule.models || "";
  const details = (rule) => [models(rule), rule.noteKey && t(rule.noteKey)].filter(Boolean).join(" · ");
  return { lang, locale, t, models, details };
}
