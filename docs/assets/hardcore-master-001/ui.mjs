// Hardcore controls and diagram labels. Canonical identities and Topics come from the localized masters.
const controls = [
  "previous", "next", "pause", "resume", "propositionNavigation", "scenario", "stage",
  "previousScenario", "nextScenario", "enter", "explore", "outcome", "details", "ticks",
  "unavailable", "retry",
];
const scopes = ["local", "reach", "virtual", "concept"];
const kinds = [
  "participant", "person", "persona", "place", "topic", "role", "intention", "mood",
  "spot", "activity", "step", "action", "opportunity", "possibility",
];
const states = ["match", "possible", "blocked"];

export const hardcoreLocales = [
  "en", "he", "ru", "ja", "zh-hans", "ko", "es", "pt-br", "hi",
  "de", "fr", "it", "pl", "uk", "nl", "el", "cs", "sv",
];

const regions = {
  en: ["Hardcore explanatory scenarios", "Opening Hardcore…"],
  he: ["תרחישי המחשה בהארדקור", "תצוגת ההארדקור נפתחת…"],
  ru: ["Поясняющие сценарии Хардкора", "Открывается режим Хардкор…"],
  ja: ["ハードコアの解説シナリオ", "ハードコアを開いています…"],
  "zh-hans": ["硬核模式的解说场景", "正在打开硬核模式…"],
  ko: ["하드코어 설명 시나리오", "하드코어를 여는 중…"],
  es: ["Escenarios explicativos de Hardcore", "Abriendo Hardcore…"],
  "pt-br": ["Cenários explicativos do modo Hardcore", "Abrindo o modo Hardcore…"],
  hi: ["हार्डकोर को समझाने वाले दृश्य", "हार्डकोर दृश्य खुल रहा है…"],
  de: ["Erklärende Szenarien im Hardcore-Modus", "Hardcore-Modus wird geöffnet…"],
  fr: ["Scénarios explicatifs du mode Hardcore", "Ouverture du mode Hardcore…"],
  it: ["Scenari esplicativi della modalità Hardcore", "Apertura della modalità Hardcore…"],
  pl: ["Scenariusze objaśniające trybu Hardcore", "Otwieranie trybu Hardcore…"],
  uk: ["Пояснювальні сценарії Хардкору", "Відкривається режим Хардкор…"],
  nl: ["Toelichtende scenario’s in Hardcore", "Hardcore wordt geopend…"],
  el: ["Επεξηγηματικά σενάρια Hardcore", "Άνοιγμα της λειτουργίας Hardcore…"],
  cs: ["Vysvětlující scénáře režimu Hardcore", "Otevírá se režim Hardcore…"],
  sv: ["Förklarande scenarier i Hardcore-läget", "Öppnar Hardcore-läget…"],
};

const editions = {
  en: [
    "Previous proposition|Next proposition|Pause composition|Resume composition|Hardcore propositions|Scenario|Stages|Previous scenario|Next scenario|Enter OZ|Explore|What becomes possible|Read the connections|Discover more|Hardcore could not open.|Retry",
    "Nearby|Extended reach|Virtual|How it works",
    "Participant|Person|Persona|Location|Topic|Role|Intention|Mood|Spot|Activity|Step|Action|Opportunity|Possibility",
    "Match|Possible connection|Does not connect",
  ],
  he: [
    "לרעיון הקודם|לרעיון הבא|השהיית התצוגה|המשך התצוגה|רעיונות בהארדקור|תרחיש|שלבים|לתרחיש הקודם|לתרחיש הבא|כניסה ל־OZ|לגלות עוד|מה יכול לקרות|להבין את הקשרים|לגלות עוד|לא ניתן לפתוח את תצוגת ההארדקור.|לנסות שוב",
    "בסביבה שלך|מעבר למעגל הקרוב|וירטואלי|איך זה עובד",
    "משתתף|אדם|פרסונה|מקום|נושא|תפקיד|כוונה|מצב רוח|ספוט|פעילות|שלב|פעולה|הזדמנות|אפשרות",
    "התאמה|קשר אפשרי|אין קשר",
  ],
  ru: [
    "Предыдущая идея|Следующая идея|Приостановить показ|Продолжить показ|Идеи в режиме Хардкор|Сценарий|Этапы|Предыдущий сценарий|Следующий сценарий|Войти в OZ|Узнать больше|Что может получиться|Посмотреть связи|Узнать больше|Не удалось открыть режим Хардкор.|Повторить",
    "Поблизости|Шире привычного круга|Онлайн|Как это работает",
    "Участник|Человек|Персона|Место|Тема|Роль|Намерение|Настроение|Спот|Занятие|Шаг|Действие|Возможность|Вариант",
    "Совпадение|Возможная связь|Связи нет",
  ],
  ja: [
    "前のアイデア|次のアイデア|表示を一時停止|表示を再開|ハードコアのアイデア|シナリオ|ステップ|前のシナリオ|次のシナリオ|OZに入る|詳しく見る|こんなことができる|つながりを見る|もっと見る|ハードコアを開けませんでした。|再試行",
    "近くで|範囲を広げる|オンライン|しくみ",
    "参加者|人物|ペルソナ|場所|話題|役割|意図|気分|スポット|活動|ステップ|行動|機会|可能性",
    "マッチ|つながる可能性|つながらない",
  ],
  "zh-hans": [
    "上一个构想|下一个构想|暂停展示|继续展示|硬核模式构想|场景|步骤|上一个场景|下一个场景|进入 OZ|深入看看|可能发生什么|查看关联|继续探索|无法打开硬核模式。|重试",
    "就在身边|走得更远|线上|运作方式",
    "参与者|人物|身份|地点|话题|角色|意向|心情|聚点|活动|步骤|行动|机会|可能性",
    "匹配|可能的关联|没有关联",
  ],
  ko: [
    "이전 아이디어|다음 아이디어|화면 일시 정지|화면 재생|하드코어 아이디어|시나리오|단계|이전 시나리오|다음 시나리오|OZ 입장|둘러보기|이런 일이 생길 수 있어요|연결 관계 보기|더 알아보기|하드코어를 열 수 없어요.|다시 시도",
    "내 주변|더 넓은 범위|온라인|작동 방식",
    "참여자|사람|페르소나|장소|주제|역할|의도|기분|스팟|활동|단계|행동|기회|가능성",
    "일치|연결 가능성|연결 없음",
  ],
  es: [
    "Propuesta anterior|Siguiente propuesta|Pausar la escena|Reanudar la escena|Propuestas de Hardcore|Escenario|Etapas|Escenario anterior|Siguiente escenario|Entrar en OZ|Explorar|Lo que podría pasar|Ver las conexiones|Descubrir más|No se pudo abrir Hardcore.|Volver a intentar",
    "Cerca de ti|Mayor alcance|Virtual|Cómo funciona",
    "Participante|Persona|Persona|Lugar|Tema|Rol|Intención|Estado de ánimo|Spot|Actividad|Paso|Acción|Oportunidad|Posibilidad",
    "Coincidencia|Conexión posible|Sin conexión",
  ],
  "pt-br": [
    "Proposta anterior|Próxima proposta|Pausar a cena|Retomar a cena|Propostas do modo Hardcore|Cenário|Etapas|Cenário anterior|Próximo cenário|Entrar na OZ|Explorar|O que pode acontecer|Ver as conexões|Descobrir mais|Não foi possível abrir o modo Hardcore.|Tentar de novo",
    "Perto de você|Mais alcance|Virtual|Como funciona",
    "Participante|Pessoa|Persona|Lugar|Tema|Papel|Intenção|Humor|Spot|Atividade|Passo|Ação|Oportunidade|Possibilidade",
    "Combina|Conexão possível|Sem conexão",
  ],
  hi: [
    "पिछला विचार|अगला विचार|दृश्य रोकें|दृश्य फिर चलाएँ|हार्डकोर के विचार|परिदृश्य|चरण|पिछला परिदृश्य|अगला परिदृश्य|OZ में जाएँ|और जानें|क्या हो सकता है|रिश्ते देखें|और जानें|हार्डकोर दृश्य नहीं खुल सका।|फिर कोशिश करें",
    "आस-पास|ज़्यादा पहुँच|ऑनलाइन|यह कैसे काम करता है",
    "प्रतिभागी|व्यक्ति|पर्सोना|जगह|विषय|भूमिका|इरादा|मनोभाव|स्पॉट|गतिविधि|कदम|कार्रवाई|अवसर|संभावना",
    "मेल|जुड़ने की संभावना|मेल नहीं है",
  ],
  de: [
    "Vorheriger Vorschlag|Nächster Vorschlag|Darstellung anhalten|Darstellung fortsetzen|Vorschläge im Hardcore-Modus|Szenario|Phasen|Vorheriges Szenario|Nächstes Szenario|OZ betreten|Erkunden|Was möglich wird|Verbindungen ansehen|Mehr entdecken|Der Hardcore-Modus konnte nicht geöffnet werden.|Erneut versuchen",
    "In deiner Nähe|Größere Reichweite|Virtuell|So funktioniert es",
    "Teilnehmende Person|Person|Persona|Ort|Thema|Rolle|Absicht|Stimmung|Spot|Aktivität|Schritt|Aktion|Gelegenheit|Möglichkeit",
    "Übereinstimmung|Mögliche Verbindung|Keine Verbindung",
  ],
  fr: [
    "Proposition précédente|Proposition suivante|Mettre la scène en pause|Reprendre la scène|Propositions du mode Hardcore|Scénario|Étapes|Scénario précédent|Scénario suivant|Entrer dans OZ|Explorer|Ce qui devient possible|Voir les liens|Découvrir la suite|Impossible d’ouvrir le mode Hardcore.|Réessayer",
    "Près de chez vous|Portée élargie|En ligne|Comment ça marche",
    "Participant|Personne|Persona|Lieu|Sujet|Rôle|Intention|Humeur|Spot|Activité|Étape|Action|Opportunité|Possibilité",
    "Correspondance|Lien possible|Aucun lien",
  ],
  it: [
    "Proposta precedente|Proposta successiva|Metti in pausa la scena|Riprendi la scena|Proposte della modalità Hardcore|Scenario|Fasi|Scenario precedente|Scenario successivo|Entra in OZ|Esplora|Cosa diventa possibile|Vedi i collegamenti|Scopri di più|Impossibile aprire la modalità Hardcore.|Riprova",
    "Vicino a te|Più lontano|Online|Come funziona",
    "Partecipante|Persona|Persona|Luogo|Argomento|Ruolo|Intenzione|Stato d’animo|Spot|Attività|Passo|Azione|Opportunità|Possibilità",
    "Corrispondenza|Possibile collegamento|Nessun collegamento",
  ],
  pl: [
    "Poprzednia propozycja|Następna propozycja|Wstrzymaj prezentację|Wznów prezentację|Propozycje w trybie Hardcore|Scenariusz|Etapy|Poprzedni scenariusz|Następny scenariusz|Wejdź do OZ|Odkrywaj|Co staje się możliwe|Zobacz powiązania|Odkryj więcej|Nie udało się otworzyć trybu Hardcore.|Spróbuj ponownie",
    "W pobliżu|Większy zasięg|Wirtualnie|Jak to działa",
    "Uczestnik|Osoba|Persona|Miejsce|Temat|Rola|Intencja|Nastrój|Spot|Aktywność|Krok|Działanie|Okazja|Możliwość",
    "Dopasowanie|Możliwe powiązanie|Brak powiązania",
  ],
  nl: [
    "Vorig voorstel|Volgend voorstel|Scène pauzeren|Scène hervatten|Voorstellen in Hardcore|Scenario|Fases|Vorig scenario|Volgend scenario|Ga naar OZ|Verkennen|Wat mogelijk wordt|Bekijk de verbanden|Ontdek meer|De Hardcore-modus kon niet worden geopend.|Opnieuw proberen",
    "In de buurt|Groter bereik|Online|Zo werkt het",
    "Deelnemer|Persoon|Persona|Locatie|Onderwerp|Rol|Intentie|Stemming|Spot|Activiteit|Stap|Actie|Kans|Mogelijkheid",
    "Match|Mogelijk verband|Geen verband",
  ],
  sv: [
    "Föregående förslag|Nästa förslag|Pausa visningen|Fortsätt visningen|Förslag i Hardcore-läget|Scenario|Faser|Föregående scenario|Nästa scenario|Gå in i OZ|Utforska|Vad som blir möjligt|Se kopplingarna|Upptäck mer|Det gick inte att öppna Hardcore-läget.|Försök igen",
    "I närheten|Bredare räckvidd|Virtuellt|Så fungerar det",
    "Deltagare|Person|Persona|Plats|Ämne|Roll|Avsikt|Sinnesstämning|Spot|Aktivitet|Steg|Handling|Tillfälle|Möjlighet",
    "Matchning|Möjlig koppling|Ingen koppling",
  ],
  uk: [
    "Попередня ідея|Наступна ідея|Призупинити показ|Продовжити показ|Ідеї в режимі Хардкор|Сценарій|Етапи|Попередній сценарій|Наступний сценарій|Увійти в OZ|Дізнатися більше|Що може стати можливим|Переглянути зв’язки|Дізнатися більше|Не вдалося відкрити режим Хардкор.|Спробувати знову",
    "Поруч|Ширше коло|Онлайн|Як це працює",
    "Учасник|Людина|Персона|Місце|Тема|Роль|Намір|Настрій|Спот|Заняття|Крок|Дія|Нагода|Можливість",
    "Збіг|Можливий зв’язок|Зв’язку немає",
  ],
  el: [
    "Προηγούμενη ιδέα|Επόμενη ιδέα|Παύση σκηνής|Συνέχιση σκηνής|Ιδέες σε λειτουργία Hardcore|Σενάριο|Στάδια|Προηγούμενο σενάριο|Επόμενο σενάριο|Μπες στο OZ|Εξερεύνησε|Τι γίνεται εφικτό|Δες τις συνδέσεις|Ανακάλυψε περισσότερα|Δεν ήταν δυνατό να ανοίξει η λειτουργία Hardcore.|Δοκίμασε ξανά",
    "Κοντά σου|Μεγαλύτερη εμβέλεια|Διαδικτυακά|Πώς λειτουργεί",
    "Συμμετέχων|Άτομο|Περσόνα|Τοποθεσία|Θέμα|Ρόλος|Πρόθεση|Διάθεση|Σποτ|Δραστηριότητα|Βήμα|Ενέργεια|Ευκαιρία|Δυνατότητα",
    "Ταίριασμα|Πιθανή σύνδεση|Χωρίς σύνδεση",
  ],
  cs: [
    "Předchozí návrh|Další návrh|Pozastavit scénu|Pokračovat ve scéně|Návrhy v režimu Hardcore|Scénář|Fáze|Předchozí scénář|Další scénář|Vstoupit do OZ|Prozkoumat|Co se stává možným|Zobrazit souvislosti|Objevte více|Režim Hardcore se nepodařilo otevřít.|Zkusit znovu",
    "Ve vašem okolí|Větší dosah|Online|Jak to funguje",
    "Účastník|Člověk|Persona|Místo|Téma|Role|Záměr|Nálada|Spot|Činnost|Krok|Akce|Příležitost|Možnost",
    "Shoda|Možné spojení|Bez spojení",
  ],
};

export function hardcoreLanguage(language = "en") {
  const primary = language.toLowerCase().split("-")[0];
  return {pt: "pt-br", zh: "zh-hans"}[primary] || primary;
}

function keyed(keys, row) {
  const values = row.split("|");
  if (values.length !== keys.length) throw new Error("Invalid Hardcore controls");
  return Object.fromEntries(keys.map((key, index) => [key, values[index]]));
}

export function hardcoreUI(language) {
  const locale = hardcoreLanguage(language);
  const record = editions[locale];
  if (!record) throw new Error("Missing Hardcore controls for " + language);
  const [control, scope, kind, state] = record;
  const kindsByName = keyed(kinds, kind);
  const [region, loading] = regions[locale];
  return {region, loading, ...keyed(controls, control), scope: keyed(scopes, scope),
    kind: {...kindsByName, human: kindsByName.person}, state: keyed(states, state)};
}
/* OZ resource 097 */
