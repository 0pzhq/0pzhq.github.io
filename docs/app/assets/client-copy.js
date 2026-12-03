import {clientShellCopy} from "./client-static-copy.js";
import {extraCopy} from "./client-extra-copy.js";

const copy = {
  en: {
    live: ['NOW', 'JOINED SPOTS', 'VISIBLE SPOTS', 'RADAR', 'CREATE SPOT', 'MY SPOTS'],
    people: ['Filters', 'ACTIVE', 'CONTACTS', 'Online', 'No private conversations yet.', 'No conversations match these filters.'],
    radar: ['Spot proximity radar', 'Zoom', 'No Spots in range', 'Choose a Pin to see nearby Spots', 'Shared geohash precision', 'Shared area unavailable', 'Radar center'],
    pulse: ['Network Pulse', 'Observers', 'Peers', 'Online', 'Spots', 'Topics', 'Geo Areas'],
    pulseDetails: ['Anonymous visits reported by your Spots. A visit belongs to one Spot.', 'Distinct peer identities directly observed online.', 'Identifiable people observed online through public or private activity.', 'Distinct Spots currently shown in Now.', 'Active Topics known to this Persona.', 'Distinct geographic areas observed. Nested areas count separately.'],
    callsign: 'Optional · generate a callsign'
  },
  he: {
    live: ['עכשיו', 'ספוטים שהצטרפתי אליהם', 'ספוטים גלויים', 'רדאר', 'יצירת ספוט', 'הספוטים שלי'],
    people: ['מסננים', 'פעילים', 'אנשי קשר', 'מחוברים', 'עדיין אין שיחות פרטיות.', 'אין שיחות שתואמות למסננים.'],
    radar: ['רדאר ספוטים לפי קרבה', 'זום', 'אין ספוטים בטווח', 'יש לבחור נעיצה כדי לראות ספוטים קרובים', 'דיוק גאוהאש משותף', 'אין מידע על אזור משותף', 'מרכז הרדאר'],
    pulse: ['דופק הרשת', 'מבקרים', 'עמיתים', 'מחוברים', 'ספוטים', 'נושאים', 'אזורים'],
    pulseDetails: ['ביקורים אנונימיים שדווחו בספוטים שלך. כל ביקור משויך לספוט אחד.', 'זהויות של עמיתים שנצפו מחוברים ישירות.', 'אנשים מזוהים שנצפו מחוברים בפעילות ציבורית או פרטית.', 'ספוטים שונים שמוצגים כרגע בתצוגת עכשיו.', 'נושאים פעילים שמוכרים לפרסונה הזאת.', 'אזורים גאוגרפיים שונים שנצפו. אזורים מוכלים נספרים בנפרד.'],
    callsign: 'אפשר להשאיר ריק ליצירת כינוי אוטומטי'
  },
  ru: {
    live: ['СЕЙЧАС', 'МОЁ УЧАСТИЕ', 'ВИДИМЫЕ СПОТЫ', 'РАДАР', 'СОЗДАТЬ СПОТ', 'МОИ СПОТЫ'],
    people: ['Фильтры', 'АКТИВНЫЕ', 'КОНТАКТЫ', 'Онлайн', 'Личных бесед пока нет.', 'Нет бесед, отвечающих фильтрам.'],
    radar: ['Радар близости спотов', 'Масштаб', 'Нет спотов в пределах выбранной области', 'Выберите метку, чтобы увидеть споты рядом', 'Длина общего префикса геохеша', 'Общая область неизвестна', 'Центр радара'],
    pulse: ['Пульс сети', 'Посетители', 'Участники', 'Онлайн', 'Споты', 'Темы', 'Области'],
    pulseDetails: ['Анонимные посещения ваших спотов. Каждое посещение относится к одному споту.', 'Различимые участники, замеченные онлайн напрямую.', 'Различимые люди, замеченные онлайн по открытой или личной активности.', 'Уникальные споты, показанные в разделе «Сейчас».', 'Активные темы, известные этой персоне.', 'Различные замеченные географические области. Вложенные области считаются отдельно.'],
    callsign: 'Пустое поле — позывной будет создан автоматически'
  },
  es: {
    live: ['AHORA', 'MIS INSCRIPCIONES', 'SPOTS VISIBLES', 'RADAR', 'CREAR SPOT', 'MIS SPOTS'],
    people: ['Filtros', 'ACTIVOS', 'CONTACTOS', 'En línea', 'Aún no hay conversaciones privadas.', 'Ninguna conversación coincide con los filtros.'],
    radar: ['Radar de proximidad de Spots', 'Zoom', 'No hay Spots dentro del alcance', 'Elige un Pin para ver Spots cercanos', 'Precisión de geohash compartida', 'Área compartida desconocida', 'Centro del radar'],
    pulse: ['Pulso de la red', 'Visitantes', 'Pares', 'En línea', 'Spots', 'Temas', 'Áreas'],
    pulseDetails: ['Visitas anónimas registradas en tus Spots. Una visita corresponde a un Spot.', 'Identidades distintas observadas directamente en línea.', 'Personas identificables observadas en línea por actividad pública o privada.', 'Spots distintos que aparecen en Ahora.', 'Temas activos conocidos por esta persona.', 'Áreas geográficas distintas observadas. Las áreas contenidas cuentan por separado.'],
    callsign: 'Opcional · generar un indicativo'
  },
  pt: {
    live: ['AGORA', 'SPOTS DE QUE PARTICIPO', 'SPOTS VISÍVEIS', 'RADAR', 'CRIAR SPOT', 'MEUS SPOTS'],
    people: ['Filtros', 'ATIVOS', 'CONTATOS', 'Online', 'Ainda não há conversas privadas.', 'Nenhuma conversa corresponde aos filtros.'],
    radar: ['Radar de proximidade de Spots', 'Zoom', 'Nenhum Spot ao alcance', 'Selecione um Pin para ver Spots próximos', 'Precisão de geohash compartilhada', 'Área compartilhada desconhecida', 'Centro do radar'],
    pulse: ['Pulso da rede', 'Visitantes', 'Pares', 'Online', 'Spots', 'Tópicos', 'Áreas'],
    pulseDetails: ['Visitas anônimas registradas nos seus Spots. Cada visita corresponde a um Spot.', 'Identidades distintas observadas diretamente online.', 'Pessoas identificáveis observadas online por atividade pública ou privada.', 'Spots distintos exibidos em Agora.', 'Tópicos ativos conhecidos por esta persona.', 'Áreas geográficas distintas observadas. Áreas contidas são contadas separadamente.'],
    callsign: 'Opcional · gerar um indicativo'
  },
  hi: {
    live: ['अभी', 'जुड़े हुए स्पॉट', 'दिख रहे स्पॉट', 'रडार', 'स्पॉट बनाएँ', 'मेरे स्पॉट'],
    people: ['फ़िल्टर', 'सक्रिय', 'संपर्क', 'ऑनलाइन', 'अभी कोई निजी बातचीत नहीं है।', 'इन फ़िल्टर से मेल खाने वाली कोई बातचीत नहीं है।'],
    radar: ['आसपास के स्पॉट का रडार', 'ज़ूम', 'दायरे में कोई स्पॉट नहीं', 'आसपास के स्पॉट देखने के लिए पिन चुनें', 'साझा जियोहैश के अक्षर', 'साझा इलाका अज्ञात', 'रडार का केंद्र'],
    pulse: ['नेटवर्क की धड़कन', 'आगंतुक', 'साथी', 'ऑनलाइन', 'स्पॉट', 'विषय', 'इलाके'],
    pulseDetails: ['आपके स्पॉट पर दर्ज गुमनाम मुलाक़ातें। हर मुलाक़ात एक स्पॉट से जुड़ी है।', 'सीधे ऑनलाइन दिखी अलग-अलग पहचानें।', 'सार्वजनिक या निजी गतिविधि से ऑनलाइन दिखे पहचान योग्य लोग।', 'अभी की सूची में दिख रहे अलग-अलग स्पॉट।', 'इस पर्सोना को ज्ञात सक्रिय विषय।', 'दिखे हुए अलग-अलग भौगोलिक इलाके। बड़े इलाके के भीतर के इलाके भी अलग गिने जाते हैं।'],
    callsign: 'वैकल्पिक · खाली छोड़ने पर कॉलसाइन बनेगा'
  },
  ja: {
    live: ['いま', '参加中のスポット', '表示中のスポット', 'レーダー', 'スポットを作成', 'マイスポット'],
    people: ['絞り込み', 'アクティブ', '連絡先', 'オンライン', 'プライベートチャットはまだありません。', '条件に一致するチャットはありません。'],
    radar: ['近くのスポットを表示するレーダー', 'ズーム', '範囲内にスポットがありません', 'ピンを選んで近くのスポットを表示', 'ジオハッシュの共通桁数', '共通エリアは不明', 'レーダーの中心'],
    pulse: ['ネットワークの動き', '訪問', 'ピア', 'オンライン', 'スポット', 'トピック', 'エリア'],
    pulseDetails: ['自分のスポットで確認された匿名の訪問数。訪問はスポットごとに数えます。', 'オンラインで直接確認できたピアの識別数。', '公開または非公開の活動でオンラインと確認できた、識別可能な人の数。', '「いま」に表示されているスポットの数。', 'このペルソナが把握しているアクティブなトピックの数。', '観測されたエリアの数。包含関係にあるエリアも個別に数えます。'],
    callsign: '任意 · 空欄の場合はコールサインを生成'
  },
  ko: {
    live: ['지금', '참여한 스팟', '보이는 스팟', '레이더', '스팟 만들기', '내 스팟'],
    people: ['필터', '활동', '연락처', '온라인', '아직 비공개 대화가 없습니다.', '필터에 맞는 대화가 없습니다.'],
    radar: ['스팟 근접도 레이더', '확대', '범위 안에 스팟이 없습니다', '주변 스팟을 보려면 핀을 선택하세요', '공통 지오해시 자릿수', '공통 지역을 알 수 없음', '레이더 중심'],
    pulse: ['네트워크 현황', '방문자', '동료', '온라인', '스팟', '주제', '지역'],
    pulseDetails: ['내 스팟에서 확인한 익명 방문입니다. 방문은 스팟별로 집계합니다.', '직접 온라인 상태를 확인한 고유 사용자입니다.', '공개 또는 비공개 활동을 통해 온라인 상태가 확인된 사람입니다.', '지금 화면에 표시되는 고유 스팟입니다.', '이 페르소나에게 알려진 활성 주제입니다.', '관찰된 고유 지리 영역입니다. 서로 포함되는 영역도 따로 집계합니다.'],
    callsign: '선택 사항 · 비워 두면 호출명이 생성됩니다'
  },
  zh: {
    live: ['此刻', '已加入的地点', '可见地点', '雷达', '创建地点', '我的地点'],
    people: ['筛选', '活跃', '联系人', '在线', '还没有私聊。', '没有符合筛选条件的对话。'],
    radar: ['附近地点雷达', '缩放', '范围内没有地点', '选择图钉以查看附近地点', '共同地理哈希位数', '共同区域未知', '雷达中心'],
    pulse: ['网络动态', '访客', '同伴', '在线', '地点', '话题', '区域'],
    pulseDetails: ['你创建的地点中记录的匿名访问。每次访问归属一个地点。', '直接观测到在线的不同身份。', '通过公开或私下活动确认在线的可识别人员。', '“此刻”中显示的不同地点。', '当前身份已知的活跃话题。', '观测到的不同地理区域。相互包含的区域单独计数。'],
    callsign: '选填 · 留空将生成呼号'
  }
};

// Variants follow the same locale order as the existing experience copy.
const interfaceLocales = ['en', 'he', 'ru', 'es', 'pt', 'hi', 'ja', 'ko', 'zh'];
const interfaceCopy = {
  noOnlineContacts: ["No contacts are currently online.", "אין כרגע אנשי קשר מחוברים.", "Сейчас нет контактов онлайн.", "Ahora mismo no hay contactos en línea.", "Nenhum contato está online agora.", "फ़िलहाल कोई संपर्क ऑनलाइन नहीं है।", "オンラインの連絡先はいません。", "현재 온라인인 연락처가 없습니다.", "目前没有联系人在线。"],
  acceptedIntros: ["Accepted introductions appear here.", "כאן יוצגו היכרויות שאושרו.", "Здесь появятся принятые знакомства.", "Aquí aparecen las presentaciones aceptadas.", "As apresentações aceitas aparecem aqui.", "स्वीकार किए गए परिचय यहाँ दिखते हैं।", "承認された紹介がここに表示されます。", "수락한 소개가 여기에 표시됩니다.", "已接受的介绍会在这里显示。"],
  noOnlinePeers: ["No observed peers are currently online.", "אין כרגע עמיתים מחוברים שזוהו.", "Сейчас среди замеченных участников нет никого онлайн.", "Ahora mismo no hay pares detectados en línea.", "Nenhum dos pares detectados está online agora.", "अभी कोई देखा गया साथी ऑनलाइन नहीं है।", "確認済みのピアは現在オンラインではありません。", "현재 온라인인 확인된 동료가 없습니다.", "已发现的同伴目前均不在线。"],
  noMatchingPeers: ["No observed peers match your filters.", "לא נמצאו עמיתים שתואמים למסננים.", "Среди замеченных участников нет подходящих по фильтрам.", "Ningún par detectado coincide con tus filtros.", "Nenhum dos pares detectados corresponde aos filtros.", "देखे गए साथियों में कोई आपके फ़िल्टर से मेल नहीं खाता।", "絞り込み条件に一致するピアはいません。", "필터에 맞는 동료가 없습니다.", "没有已发现的同伴符合筛选条件。"],
  peersAppear: ["Peers you see in Topics and Spots appear here.", "כאן יוצגו עמיתים שנתקלת בהם בנושאים ובספוטים.", "Здесь появятся участники, которых вы встретили в темах и спотах.", "Aquí aparecen los pares que encuentras en Temas y Spots.", "Os pares que você encontra em Tópicos e Spots aparecem aqui.", "विषयों और स्पॉट में दिखे साथी यहाँ दिखाई देंगे।", "トピックやスポットで見かけたピアがここに表示されます。", "주제와 스팟에서 만난 동료가 여기에 표시됩니다.", "你在话题和地点中遇到的同伴会在这里显示。"],
  selectedPersona: ["Selected Persona", "הפרסונה שנבחרה", "Выбранная персона", "Persona seleccionada", "Persona selecionada", "चुना गया पर्सोना", "選択中のペルソナ", "선택한 페르소나", "所选身份"],
  blocked: ["Blocked", "חסום", "Заблокировано", "Bloqueado", "Bloqueado", "ब्लॉक किया गया", "ブロック済み", "차단됨", "已屏蔽"],
  restored: ["Restored", "שוחזר", "Восстановлено", "Restaurado", "Restaurado", "बहाल", "復元済み", "복원됨", "已恢复"],
  history: ["History", "היסטוריה", "История", "Historial", "Histórico", "इतिहास", "履歴", "기록", "历史记录"],
  openNamed: ["Open {name}", "פתיחת {name}", "Открыть {name}", "Abrir {name}", "Abrir {name}", "{name} खोलें", "{name}を開く", "{name} 열기", "打开 {name}"],
  openPeer: ["Open peer {name}", "פתיחת הפרופיל של {name}", "Открыть профиль {name}", "Abrir el perfil de {name}", "Abrir o perfil de {name}", "{name} की प्रोफ़ाइल खोलें", "{name}のプロフィールを開く", "{name} 프로필 열기", "打开 {name} 的资料"],
  sendSpotTo: ["Send Spot to {name}", "שליחת הספוט אל {name}", "Отправить спот пользователю {name}", "Enviar Spot a {name}", "Enviar Spot para {name}", "{name} को स्पॉट भेजें", "{name}にスポットを送信", "{name}에게 스팟 보내기", "向 {name} 发送地点"],
  sendTopicTo: ["Send Topic to {name}", "שליחת הנושא אל {name}", "Отправить тему пользователю {name}", "Enviar Tema a {name}", "Enviar Tópico para {name}", "{name} को विषय भेजें", "{name}にトピックを送信", "{name}에게 주제 보내기", "向 {name} 发送话题"],
  queued: ["Queued", "בתור", "В очереди", "En cola", "Na fila", "कतार में", "送信待ち", "대기 중", "已排队"],
  sending: ["Sending…", "שולח…", "Отправка…", "Enviando…", "Enviando…", "भेज रहे हैं…", "送信中…", "보내는 중…", "正在发送…"],
  awaitingReceipt: ["Awaiting receipt", "ממתין לאישור קבלה", "Ожидает подтверждения", "Pendiente de recepción", "Aguardando recebimento", "प्राप्ति की प्रतीक्षा में", "受信確認待ち", "수신 대기 중", "等待接收"],
  sentAwaitingReceipt: ["Sent · awaiting receipt", "נשלח · ממתין לאישור קבלה", "Отправлено · ждём подтверждения", "Enviado · pendiente de recepción", "Enviado · aguardando recebimento", "भेजा गया · प्राप्ति की प्रतीक्षा में", "送信済み · 受信確認待ち", "보냄 · 수신 대기 중", "已发送 · 等待接收"],
  retryPending: ["Retry pending", "ממתין לניסיון נוסף", "Ожидает повторной попытки", "Reintento pendiente", "Aguardando nova tentativa", "फिर से भेजने की प्रतीक्षा में", "再試行待ち", "재시도 대기 중", "等待重试"],
  received: ["Received", "התקבל", "Получено", "Recibido", "Recebido", "मिला", "受信済み", "받음", "已接收"],
  deliveryFailed: ["Delivery failed", "המסירה נכשלה", "Не доставлено", "No se pudo entregar", "Falha na entrega", "संदेश नहीं पहुँचा", "配信できませんでした", "전송 실패", "送达失败"],
  acknowledged: ["Acknowledged", "הקבלה אושרה", "Подтверждено", "Recepción confirmada", "Recebimento confirmado", "प्राप्ति की पुष्टि हुई", "受信確認済み", "수신 확인됨", "已确认接收"],
  ack: ["ACK", "אישור קבלה", "ПОДТВЕРДИТЬ", "CONFIRMAR", "CONFIRMAR", "पुष्टि करें", "受信を確認", "수신 확인", "确认接收"],
  replyTo: ["Reply to…", "תשובה אל…", "Ответить на…", "Responder a…", "Responder a…", "जवाब दें…", "返信先…", "답장하기…", "回复…"],
  send: ["Send", "שליחה", "Отправить", "Enviar", "Enviar", "भेजें", "送信", "보내기", "发送"],
  messageTo: ["Message {name}…", "הודעה אל {name}…", "Сообщение для {name}…", "Mensaje para {name}…", "Mensagem para {name}…", "{name} को संदेश…", "{name}へのメッセージ…", "{name}에게 메시지…", "给 {name} 发消息…"],
  readOnlyConversation: ["Read-only conversation", "שיחה לקריאה בלבד", "Беседа только для чтения", "Conversación de solo lectura", "Conversa somente para leitura", "सिर्फ़ पढ़ने के लिए बातचीत", "閲覧専用のチャット", "읽기 전용 대화", "只读对话"],
  restoredHistory: ["Restored history · Sending requires the original device or a new accepted Introduction.", "ההיסטוריה שוחזרה · אפשר לשלוח מהמכשיר המקורי או אחרי אישור היכרות חדשה.", "История восстановлена. Для отправки нужно исходное устройство или новое принятое знакомство.", "Historial restaurado. Para enviar mensajes necesitas el dispositivo original o una nueva presentación aceptada.", "Histórico restaurado. Para enviar mensagens, use o dispositivo original ou aceite uma nova apresentação.", "इतिहास बहाल हुआ। संदेश भेजने के लिए मूल डिवाइस या नया स्वीकृत परिचय चाहिए।", "履歴を復元しました。送信には元の端末か、新たに承認された紹介が必要です。", "기록을 복원했습니다. 메시지를 보내려면 기존 기기나 새로 수락한 소개가 필요합니다.", "历史记录已恢复。发送消息须使用原设备或重新接受介绍。"],
  peerBlocked: ["Peer blocked", "העמית נחסם", "Участник заблокирован", "Par bloqueado", "Par bloqueado", "साथी ब्लॉक है", "ピアをブロック中", "동료를 차단함", "该同伴已屏蔽"],
  readOnlyHistory: ["Read-only history · a new accepted INTRO is required to send.", "היסטוריה לקריאה בלבד · כדי לשלוח צריך לאשר היכרות חדשה.", "История только для чтения. Чтобы отправить сообщение, нужно новое принятое знакомство.", "Historial de solo lectura. Para enviar mensajes hace falta una nueva presentación aceptada.", "Histórico somente para leitura. Para enviar mensagens, é preciso aceitar uma nova apresentação.", "इतिहास सिर्फ़ पढ़ने के लिए है। संदेश भेजने के लिए नया स्वीकृत परिचय चाहिए।", "閲覧専用の履歴です。送信には新たに承認された紹介が必要です。", "읽기 전용 기록입니다. 보내려면 새로 수락한 소개가 필요합니다.", "历史记录为只读。须重新接受介绍后才能发送消息。"],
  privateOffline: ["Private transport offline · messages can be queued.", "החיבור הפרטי אינו זמין · אפשר להוסיף הודעות לתור.", "Личный канал не в сети. Сообщения можно поставить в очередь.", "Canal privado sin conexión. Los mensajes se pueden poner en cola.", "Canal privado offline. É possível enfileirar mensagens.", "निजी कनेक्शन ऑफ़लाइन है। संदेश कतार में रखे जा सकते हैं।", "プライベート接続はオフラインです。メッセージは送信待ちにできます。", "비공개 연결이 끊겼습니다. 메시지를 대기열에 넣을 수 있습니다.", "私聊通道已离线，消息可加入发送队列。"],
  messageHistory: ["Message history", "היסטוריית הודעות", "История сообщений", "Historial de mensajes", "Histórico de mensagens", "संदेशों का इतिहास", "メッセージ履歴", "메시지 기록", "消息记录"],
  latestMessage: ["Latest message", "ההודעה האחרונה", "Последнее сообщение", "Último mensaje", "Última mensagem", "सबसे नया संदेश", "最新メッセージ", "최근 메시지", "最新消息"],
  privateMessage: ["Private message", "הודעה פרטית", "Личное сообщение", "Mensaje privado", "Mensagem privada", "निजी संदेश", "プライベートメッセージ", "비공개 메시지", "私信"],
  composeTools: ["Composition tools", "כלי כתיבה", "Инструменты сообщения", "Herramientas de redacción", "Ferramentas de edição", "लिखने के टूल", "入力ツール", "작성 도구", "编写工具"],
  peerExpressions: ["Peer expressions", "ביטויים של העמית", "Выражения участника", "Expresiones del par", "Expressões do par", "साथी की अभिव्यक्तियाँ", "ピアの表現", "동료의 표현", "同伴的表达"],
  conversationPrivacy: ["Conversation privacy", "פרטיות השיחה", "Конфиденциальность беседы", "Privacidad de la conversación", "Privacidade da conversa", "बातचीत की निजता", "チャットのプライバシー", "대화 공개 범위", "对话隐私"],
  expandCommunication: ["Expand communication HUD", "פתיחת לוח התקשורת", "Развернуть панель общения", "Ampliar panel de comunicación", "Expandir painel de comunicação", "बातचीत पैनल खोलें", "コミュニケーションパネルを開く", "소통 패널 열기", "展开交流面板"],
  messageActions: ["Message actions", "פעולות להודעה", "Действия с сообщением", "Acciones del mensaje", "Ações da mensagem", "संदेश के विकल्प", "メッセージの操作", "메시지 작업", "消息操作"],
  noLocalMessages: ["No messages in this local history.", "אין הודעות בהיסטוריה המקומית.", "В локальной истории нет сообщений.", "No hay mensajes en este historial local.", "Não há mensagens no histórico local.", "इस डिवाइस के इतिहास में कोई संदेश नहीं है।", "この端末の履歴にメッセージはありません。", "이 기기의 기록에 메시지가 없습니다.", "此设备上没有消息记录。"],
  conversationUnavailable: ["This conversation is unavailable.", "השיחה הזו אינה זמינה.", "Эта беседа недоступна.", "Esta conversación no está disponible.", "Esta conversa não está disponível.", "यह बातचीत उपलब्ध नहीं है।", "このチャットは利用できません。", "이 대화를 이용할 수 없습니다.", "此对话不可用。"],
  openExternalLink: ["Open external link", "פתיחת קישור חיצוני", "Открыть внешнюю ссылку", "Abrir enlace externo", "Abrir link externo", "बाहरी लिंक खोलें", "外部リンクを開く", "외부 링크 열기", "打开外部链接"],
  openLink: ["Open link", "פתיחת קישור", "Открыть ссылку", "Abrir enlace", "Abrir link", "लिंक खोलें", "リンクを開く", "링크 열기", "打开链接"],
  sentIntro: ["Sent INTRO", "היכרות נשלחה", "Знакомство отправлено", "Presentación enviada", "Apresentação enviada", "परिचय भेजा गया", "送信した紹介", "보낸 소개", "已发送介绍"],
  receivedIntro: ["Received INTRO", "היכרות התקבלה", "Знакомство получено", "Presentación recibida", "Apresentação recebida", "परिचय मिला", "受信した紹介", "받은 소개", "已收到介绍"],
  iAm: ["I AM", "אני", "Я", "SOY", "SOU", "मैं हूँ", "今の自分", "나의 기분", "我的状态"],
  iWant: ["WHAT I WANT", "מה אני רוצה", "ХОЧУ", "BUSCO", "BUSCO", "मैं चाहता हूँ", "やりたいこと", "원하는 것", "我想要"],
  myEmojis: ["MY EMOJIS", "האימוג׳ים שלי", "МОИ ЭМОДЗИ", "MIS EMOJIS", "MEUS EMOJIS", "मेरे इमोजी", "自分の絵文字", "내 이모지", "我的表情"],
  close: ["Close", "סגירה", "Закрыть", "Cerrar", "Fechar", "बंद करें", "閉じる", "닫기", "关闭"],
  shareSpot: ["Share Spot", "שיתוף ספוט", "Поделиться спотом", "Compartir Spot", "Compartilhar Spot", "स्पॉट साझा करें", "スポットを共有", "스팟 공유", "分享地点"],
  shareTopic: ["Share Topic", "שיתוף נושא", "Поделиться темой", "Compartir Tema", "Compartilhar Tópico", "विषय साझा करें", "トピックを共有", "주제 공유", "分享话题"],
  noShareContacts: ["No contacts available for Private Chat with this Persona.", "אין אנשי קשר זמינים לשיחה פרטית עם הפרסונה הזאת.", "У этой персоны нет доступных контактов для личной беседы.", "Esta Persona no tiene contactos disponibles para una conversación privada.", "Esta Persona não tem contatos disponíveis para uma conversa privada.", "इस पर्सोना से निजी बातचीत के लिए कोई संपर्क उपलब्ध नहीं है।", "このペルソナでプライベートチャットできる連絡先はありません。", "이 페르소나로 비공개 대화할 수 있는 연락처가 없습니다.", "此身份没有可私聊的联系人。"],
  newSpot: ["New Spot", "ספוט חדש", "Новый спот", "Nuevo Spot", "Novo Spot", "नया स्पॉट", "新しいスポット", "새 스팟", "新地点"],
  spot: ["Spot", "ספוט", "Спот", "Spot", "Spot", "स्पॉट", "スポット", "스팟", "地点"],
  topic: ["Topic", "נושא", "Тема", "Tema", "Tópico", "विषय", "トピック", "주제", "话题"],
  removeSpot: ["Remove Spot", "הסרת ספוט", "Удалить спот", "Eliminar Spot", "Remover Spot", "स्पॉट हटाएँ", "スポットを削除", "스팟 삭제", "移除地点"],
  removeSpotConfirm: ["Remove {spot} from {name}’s saved Spots?", "להסיר את {spot} מהספוטים השמורים של {name}?", "Удалить спот {spot} из сохранённых у персоны {name}?", "¿Quitar {spot} de los Spots guardados de {name}?", "Remover {spot} dos Spots salvos de {name}?", "{name} के सहेजे गए स्पॉट से {spot} हटाएँ?", "{name}の保存済みスポットから{spot}を削除しますか？", "{name}의 저장된 스팟에서 {spot}을 삭제할까요?", "从 {name} 保存的地点中移除 {spot}？"],
  spotUnavailable: ["This Spot is unavailable.", "הספוט הזה אינו זמין.", "Этот спот недоступен.", "Este Spot no está disponible.", "Este Spot não está disponível.", "यह स्पॉट उपलब्ध नहीं है।", "このスポットは利用できません。", "이 스팟을 이용할 수 없습니다.", "此地点不可用。"],
  spotDraftSaveFailed: ["Could not save the draft in this tab.", "לא ניתן היה לשמור את הטיוטה בלשונית זו.", "Не удалось сохранить черновик в этой вкладке.", "No se pudo guardar el borrador en esta pestaña.", "Não foi possível salvar o rascunho nesta aba.", "इस टैब में ड्राफ़्ट सहेजा नहीं जा सका।", "このタブで下書きを保存できませんでした。", "이 탭에서 초안을 저장하지 못했습니다.", "无法在此标签页保存草稿。"],
  installNavigator: ["Open CATALOG to install Navigator.", "יש לפתוח את הקטלוג כדי להתקין את הנווט.", "Откройте каталог, чтобы установить Навигатор.", "Abre el catálogo para instalar el Navegador.", "Abra o catálogo para instalar o Navegador.", "नेविगेटर इंस्टॉल करने के लिए कैटलॉग खोलें।", "カタログを開いてナビゲーターをインストールしてください。", "카탈로그를 열어 탐색기를 설치하세요.", "打开目录以安装导航器。"],
  creating: ["Creating…", "יוצר…", "Создание…", "Creando…", "Criando…", "बना रहे हैं…", "作成中…", "만드는 중…", "正在创建…"],
  createPersona: ["Create persona", "יצירת פרסונה", "Создать персону", "Crear Persona", "Criar Persona", "पर्सोना बनाएँ", "ペルソナを作成", "페르소나 만들기", "创建身份"],
  creatingPersona: ["Creating Persona…", "יוצר פרסונה…", "Создание персоны…", "Creando Persona…", "Criando Persona…", "पर्सोना बना रहे हैं…", "ペルソナを作成中…", "페르소나를 만드는 중…", "正在创建身份…"],
  checkPersonaFields: ["Check the name and identity fields.", "יש לבדוק את השם ופרטי הזהות.", "Проверьте имя и данные персоны.", "Revisa el nombre y los datos de identidad.", "Confira o nome e os dados de identidade.", "नाम और पहचान की जानकारी जाँचें।", "名前とプロフィール項目を確認してください。", "이름과 신원 정보를 확인하세요.", "请检查名称和身份信息。"],
  noActiveSpots: ["No active Spots for this Persona.", "אין ספוטים פעילים לפרסונה הזאת.", "У этой персоны нет активных спотов.", "Esta Persona no tiene Spots activos.", "Esta Persona não tem Spots ativos.", "इस पर्सोना का कोई सक्रिय स्पॉट नहीं है।", "このペルソナにアクティブなスポットはありません。", "이 페르소나에 활성 스팟이 없습니다.", "此身份没有活跃地点。"],
  savePrivateDraft: ["Save private draft", "שמירת טיוטה פרטית", "Сохранить личный черновик", "Guardar borrador privado", "Salvar rascunho privado", "निजी ड्राफ़्ट सहेजें", "非公開の下書きを保存", "비공개 초안 저장", "保存私密草稿"],
  saved: ["Saved", "שמורים", "Сохранённое", "Guardados", "Salvos", "सहेजे गए", "保存済み", "저장됨", "已保存"],
  mySpace: ["My Space", "המרחב שלי", "Моё пространство", "Mi espacio", "Meu espaço", "मेरा स्पेस", "マイスペース", "내 공간", "我的空间"],
  activeTopics: ["Active topics", "נושאים פעילים", "Активные темы", "Temas activos", "Tópicos ativos", "सक्रिय विषय", "アクティブなトピック", "활성 주제", "活跃话题"],
  noConnectedTopicsMatch: ["No connected topics match this view.", "אין נושאים מחוברים שתואמים לתצוגה הזו.", "В этом представлении нет подходящих подключённых тем.", "No hay Temas conectados que coincidan con esta vista.", "Nenhum Tópico conectado corresponde a esta visualização.", "इस दृश्य से कोई जुड़ा विषय मेल नहीं खाता।", "この表示条件に一致する接続済みトピックはありません。", "이 보기에 맞는 연결된 주제가 없습니다.", "没有符合此视图的已连接话题。"],
  noConnectedTopics: ["This persona has no connected topics.", "לפרסונה הזאת אין נושאים מחוברים.", "У этой персоны нет подключённых тем.", "Esta Persona no tiene Temas conectados.", "Esta Persona não tem Tópicos conectados.", "यह पर्सोना किसी विषय से नहीं जुड़ा है।", "このペルソナに接続済みのトピックはありません。", "이 페르소나에 연결된 주제가 없습니다.", "此身份没有已连接的话题。"],
  savedInterests: ["Saved Interests", "תחומי עניין שמורים", "Сохранённые интересы", "Intereses guardados", "Interesses salvos", "सहेजी गई रुचियाँ", "保存した関心事", "저장한 관심사", "已保存兴趣"],
  back: ["Back", "חזרה", "Назад", "Volver", "Voltar", "वापस", "戻る", "뒤로", "返回"],
  mute: ["Mute notification sounds", "השתקת צלילי התראות", "Выключить звуки уведомлений", "Silenciar los avisos", "Silenciar sons de notificações", "सूचनाओं की आवाज़ बंद करें", "通知音をミュート", "알림 소리 끄기", "关闭通知声音"],
  unmute: ["Unmute notification sounds", "הפעלת צלילי התראות", "Включить звуки уведомлений", "Activar el sonido de los avisos", "Ativar sons de notificações", "सूचनाओं की आवाज़ चालू करें", "通知音のミュートを解除", "알림 소리 켜기", "开启通知声音"],
  unreadMessageCount084: ["Unread messages: {count}", "הודעות שלא נקראו: {count}", "Непрочитанные сообщения: {count}", "Mensajes sin leer: {count}", "Mensagens não lidas: {count}", "अपठित संदेश: {count}", "未読メッセージ: {count}", "읽지 않은 메시지: {count}", "未读消息：{count}"],
  unreadInOne: ["Unread messages in {count} conversation", "הודעות שלא נקראו בשיחה אחת", "Непрочитанные сообщения в одной беседе", "Mensajes sin leer en {count} conversación", "Mensagens não lidas em {count} conversa", "{count} बातचीत में अपठित संदेश", "{count}件のチャットに未読メッセージがあります", "대화 {count}개에 읽지 않은 메시지가 있습니다", "有 {count} 个对话含未读消息"],
  unreadInSeveral: ["Unread messages in {count} conversations", "הודעות שלא נקראו ב־{count} שיחות", "Беседы с непрочитанными сообщениями: {count}", "Mensajes sin leer en {count} conversaciones", "Mensagens não lidas em {count} conversas", "{count} बातचीत में अपठित संदेश", "{count}件のチャットに未読メッセージがあります", "대화 {count}개에 읽지 않은 메시지가 있습니다", "有 {count} 个对话含未读消息"],
  openIn: ["Open in {name}", "פתיחה בפרסונה {name}", "Открыть в персоне {name}", "Abrir con {name}", "Abrir com {name}", "{name} में खोलें", "{name}で開く", "{name}(으)로 열기", "用 {name} 打开"],
  challengeSomeone: ["Challenge someone", "להזמין לאתגר", "Пригласить на испытание", "Retar a alguien", "Desafiar alguém", "किसी को चुनौती दें", "チャレンジに招待", "도전 초대", "发起挑战"],
  noBadgeConversations: ["No eligible private conversations for this badge.", "אין שיחות פרטיות שמתאימות לתג הזה.", "Для этого значка нет подходящих личных бесед.", "No hay conversaciones privadas aptas para esta insignia.", "Não há conversas privadas elegíveis para este selo.", "इस बैज के लिए कोई योग्य निजी बातचीत नहीं है।", "このバッジを共有できるプライベートチャットはありません。", "이 배지에 해당하는 비공개 대화가 없습니다.", "没有可用于此徽章的私聊。"],
  link: ["Link", "קישור", "Ссылка", "Enlace", "Link", "लिंक", "リンク", "링크", "链接"],
  lastSeen: ["Last seen {time}", "נראה לאחרונה: {time}", "Последняя активность: {time}", "Última vez: {time}", "Última vez: {time}", "आख़िरी बार दिखे: {time}", "最終確認: {time}", "마지막 활동: {time}", "最后在线：{time}"],
  lastSeenUnknown: ["Last seen unknown", "זמן פעילות אחרון לא ידוע", "Время последней активности неизвестно", "Última actividad desconocida", "Última atividade desconhecida", "आख़िरी गतिविधि का समय पता नहीं", "最終確認時刻は不明", "마지막 활동을 알 수 없음", "最后在线时间未知"],
  done: ["Done", "סיום", "Готово", "Listo", "Concluir", "हो गया", "完了", "완료", "完成"],
  opportunityRoles: ["Opportunity roles", "תפקידים בהזדמנות", "Роли в возможности", "Roles de oportunidad", "Papéis na oportunidade", "अवसर की भूमिकाएँ", "機会での役割", "기회 역할", "机会角色"],
  openSpot: ["Open Spot · {name}", "פתיחת ספוט · {name}", "Открыть спот · {name}", "Abrir Spot · {name}", "Abrir Spot · {name}", "स्पॉट खोलें · {name}", "スポットを開く · {name}", "스팟 열기 · {name}", "打开地点 · {name}"],
  openTopic: ["Open Topic · {name}", "פתיחת נושא · {name}", "Открыть тему · {name}", "Abrir Tema · {name}", "Abrir Tópico · {name}", "विषय खोलें · {name}", "トピックを開く · {name}", "주제 열기 · {name}", "打开话题 · {name}"],
  noResultsQuery: ["No matching topics for “{query}”.", "לא נמצאו נושאים שתואמים ל„{query}”.", "Нет тем по запросу «{query}».", "No hay temas que coincidan con «{query}».", "Não há tópicos que correspondam a “{query}”.", "“{query}” से मेल खाने वाले विषय नहीं हैं।", "「{query}」に一致するトピックはありません。", "‘{query}’에 맞는 주제가 없습니다.", "没有与“{query}”匹配的话题。"],
  noTopicsFilters: ["No topics match these filters.", "אין נושאים שתואמים למסננים.", "Нет тем, подходящих по фильтрам.", "Ningún tema coincide con estos filtros.", "Nenhum tópico corresponde a esses filtros.", "इन फ़िल्टर से कोई विषय मेल नहीं खाता।", "条件に一致するトピックはありません。", "필터에 맞는 주제가 없습니다.", "没有符合这些筛选条件的话题。"],
  noTopicsBranch: ["No topics in this branch.", "אין נושאים בענף הזה.", "В этой ветви нет тем.", "No hay temas en esta rama.", "Não há tópicos nesta seção.", "इस शाखा में कोई विषय नहीं है।", "この枝にトピックはありません。", "이 분류에 주제가 없습니다.", "此分支没有话题。"],
  noSavedTopics: ["No saved topics for this Persona.", "אין נושאים שמורים לפרסונה הזאת.", "У этой персоны нет сохранённых тем.", "Esta Persona no tiene temas guardados.", "Esta Persona não tem tópicos salvos.", "इस पर्सोना के कोई सहेजे गए विषय नहीं हैं।", "このペルソナに保存済みトピックはありません。", "이 페르소나에 저장된 주제가 없습니다.", "此身份没有已保存的话题。"],
  loadingSaved: ["Loading saved topics…", "טוען נושאים שמורים…", "Загрузка сохранённых тем…", "Cargando temas guardados…", "Carregando tópicos salvos…", "सहेजे गए विषय लोड हो रहे हैं…", "保存済みトピックを読み込み中…", "저장된 주제를 불러오는 중…", "正在加载已保存的话题…"],
  openingParticipation: ["Opening this Persona’s participation…", "טוען את ההשתתפות של הפרסונה…", "Загрузка данных об участии этой персоны…", "Cargando la participación de esta Persona…", "Carregando a participação desta Persona…", "इस पर्सोना की भागीदारी लोड हो रही है…", "このペルソナの参加情報を読み込み中…", "이 페르소나의 참여 정보를 불러오는 중…", "正在加载此身份的参与记录…"],
  openingWorkspaceFailed: ["The workspace for this conversation is unavailable.", "סביבת העבודה של השיחה אינה זמינה.", "Рабочее пространство для этой беседы недоступно.", "El espacio de trabajo de esta conversación no está disponible.", "O espaço de trabalho desta conversa não está disponível.", "इस बातचीत का वर्कस्पेस उपलब्ध नहीं है।", "このチャットのワークスペースは利用できません。", "이 대화의 작업 공간을 이용할 수 없습니다.", "此对话的工作区不可用。"],
  deletePersonaConfirm: ["Delete {name} and permanently erase this Persona’s identity, conversations and participation from this device?", "למחוק את {name} ולהסיר לצמיתות מהמכשיר הזה את הזהות, השיחות וההשתתפות שלה?", "Удалить персону {name}, её идентификатор, беседы и участие с этого устройства без возможности восстановления?", "¿Eliminar a {name} y borrar definitivamente su identidad, sus conversaciones y su participación de este dispositivo?", "Excluir {name} e apagar permanentemente sua identidade, conversas e participação deste dispositivo?", "क्या {name} की पहचान, बातचीत और भागीदारी इस डिवाइस से हमेशा के लिए मिटाएँ?", "{name}を削除し、この端末からそのペルソナの識別情報、チャット、参加履歴を完全に消去しますか？", "{name}을 삭제하고 이 기기에서 해당 페르소나의 신원, 대화, 참여 기록을 영구히 지울까요?", "删除 {name} 并从此设备永久清除其身份、对话和参与记录？"],
  deletingPersona: ["Withdrawing participation and deleting local records…", "מבטל השתתפות ומוחק רשומות מקומיות…", "Отмена участия и удаление локальных записей…", "Retirando la participación y borrando los datos locales…", "Encerrando a participação e excluindo registros locais…", "भागीदारी वापस ली जा रही है और स्थानीय रिकॉर्ड मिटाए जा रहे हैं…", "参加を取り消し、端末内の記録を削除中…", "참여를 철회하고 이 기기의 기록을 삭제하는 중…", "正在退出参与并删除本地记录…"],
  badgeVisibilityFailed: ["Could not update badge visibility.", "לא ניתן היה לעדכן את נראות התג.", "Не удалось изменить видимость значка.", "No se pudo cambiar la visibilidad de la insignia.", "Não foi possível alterar a visibilidade do selo.", "बैज की दृश्यता नहीं बदल सकी।", "バッジの公開範囲を変更できませんでした。", "배지의 공개 범위를 변경하지 못했습니다.", "无法更新徽章可见性。"],
  checkSpotVisibility: ["Check the Spot visibility and fields before enrolling.", "לפני ההצטרפות יש לבדוק את נראות הספוט ואת השדות.", "Перед участием проверьте видимость спота и заполненные поля.", "Revisa la visibilidad del Spot y sus campos antes de unirte.", "Confira a visibilidade e os campos do Spot antes de entrar.", "जुड़ने से पहले स्पॉट की दृश्यता और जानकारी जाँचें।", "参加する前にスポットの公開範囲と入力項目を確認してください。", "참여하기 전에 스팟의 공개 범위와 입력 항목을 확인하세요.", "加入前，请检查地点的可见性和各字段。"],
  replyUnavailable: ["Reply reference unavailable", "לא ניתן להציג את ההודעה שנענתה", "Сообщение, на которое ответили, недоступно", "El mensaje original no está disponible", "A mensagem original não está disponível", "जिस संदेश का जवाब दिया गया, वह उपलब्ध नहीं है", "返信元のメッセージを表示できません", "답장 대상 메시지를 이용할 수 없음", "回复所引用的消息不可用"],
  replyRefChanged: ["The reference changed. Remove it or choose again.", "ההודעה שאליה התשובה מפנה השתנתה. אפשר להסיר אותה או לבחור שוב.", "Сообщение, на которое вы отвечаете, изменилось. Удалите ссылку или выберите его снова.", "El mensaje citado cambió. Quita la referencia o vuelve a elegirlo.", "A mensagem citada mudou. Remova a referência ou selecione novamente.", "जिस संदेश का जवाब दे रहे हैं, वह बदल गया। संदर्भ हटाएँ या फिर चुनें।", "返信元のメッセージが変更されました。参照を削除するか、選び直してください。", "답장 대상이 변경됐습니다. 참조를 지우거나 다시 선택하세요.", "引用的消息已更改。请移除引用或重新选择。"],
  removeDraftReference: ["Remove draft reference", "הסרת ההפניה מהטיוטה", "Убрать ссылку из черновика", "Quitar referencia del borrador", "Remover referência do rascunho", "ड्राफ़्ट से संदर्भ हटाएँ", "下書きから参照を削除", "초안에서 참조 삭제", "移除草稿引用"],
  block: ["BLOCK", "חסימה", "ЗАБЛОКИРОВАТЬ", "BLOQUEAR", "BLOQUEAR", "ब्लॉक करें", "ブロック", "차단", "屏蔽"],
  unblock: ["UNBLOCK", "ביטול חסימה", "РАЗБЛОКИРОВАТЬ", "DESBLOQUEAR", "DESBLOQUEAR", "अनब्लॉक करें", "ブロック解除", "차단 해제", "取消屏蔽"],
  clearHistory: ["CLEAR HISTORY", "ניקוי היסטוריה", "ОЧИСТИТЬ ИСТОРИЮ", "BORRAR HISTORIAL", "LIMPAR HISTÓRICO", "इतिहास साफ़ करें", "履歴を消去", "기록 지우기", "清除记录"],
  removeContact: ["REMOVE CONTACT", "הסרת איש קשר", "УДАЛИТЬ КОНТАКТ", "ELIMINAR CONTACTO", "REMOVER CONTATO", "संपर्क हटाएँ", "連絡先を削除", "연락처 삭제", "移除联系人"],
  noReplyTargets: ["No available reply targets.", "אין הודעות זמינות לתשובה.", "Нет доступных сообщений для ответа.", "No hay mensajes a los que puedas responder.", "Não há mensagens disponíveis para responder.", "जवाब देने के लिए कोई संदेश नहीं है।", "返信できるメッセージがありません。", "답장할 수 있는 메시지가 없습니다.", "没有可回复的消息。"],
  shareIAm: ["Share I AM", "שיתוף המצב שלי", "Поделиться состоянием", "Compartir cómo me siento", "Compartilhar meu estado", "अपनी स्थिति साझा करें", "今の自分を共有", "나의 기분 공유", "分享我的状态"],
  shareIWant: ["Share WHAT I WANT", "שיתוף מה שאני רוצה", "Поделиться тем, чего я хочу", "Compartir lo que busco", "Compartilhar o que busco", "मैं क्या चाहता हूँ, साझा करें", "やりたいことを共有", "원하는 것 공유", "分享我想要的"],
  shareEmojis: ["Share MY EMOJIS", "שיתוף האימוג׳ים שלי", "Поделиться эмодзи", "Compartir mis emojis", "Compartilhar meus emojis", "अपने इमोजी साझा करें", "自分の絵文字を共有", "내 이모지 공유", "分享我的表情"],
  networkName: ["Network", "רשת", "Сеть", "Red", "Rede", "नेटवर्क", "ネットワーク", "네트워크", "网络"],
  networkConnected: ["connected", "מחובר", "подключено", "conectado", "conectado", "कनेक्ट है", "接続済み", "연결됨", "已连接"],
  networkRestoring: ["restoring", "משחזר", "восстановление", "restaurando", "restaurando", "बहाल हो रहा है", "復元中", "복원 중", "正在恢复"],
  networkConnecting: ["connecting", "מתחבר", "подключение", "conectando", "conectando", "कनेक्ट हो रहा है", "接続中", "연결 중", "正在连接"],
  networkReconnecting: ["reconnecting", "מתחבר מחדש", "переподключение", "reconectando", "reconectando", "फिर से कनेक्ट हो रहा है", "再接続中", "다시 연결 중", "正在重新连接"],
  networkRefused: ["connection refused", "החיבור נדחה", "подключение отклонено", "conexión rechazada", "conexão recusada", "कनेक्शन अस्वीकार हुआ", "接続が拒否されました", "연결 거부됨", "连接被拒绝"],
  networkUpdateRequired: ["update OZ to reconnect", "יש לעדכן את OZ כדי להתחבר מחדש", "обновите OZ для подключения", "actualiza OZ para reconectar", "atualize o OZ para reconectar", "दोबारा कनेक्ट करने के लिए OZ अपडेट करें", "再接続するには OZ を更新", "OZ를 업데이트한 뒤 다시 연결하세요", "更新 OZ 后重新连接"],
  networkUnavailable: ["unavailable", "לא זמין", "недоступно", "no disponible", "indisponível", "उपलब्ध नहीं", "利用できません", "사용 불가", "不可用"],
  networkConfigurationUnavailable: ["configuration unavailable", "הגדרות החיבור אינן זמינות", "настройки недоступны", "configuración no disponible", "configuração indisponível", "कनेक्शन की सेटिंग उपलब्ध नहीं", "接続設定を利用できません", "연결 설정을 불러올 수 없음", "连接配置不可用"],
  networkOffline: ["offline", "מנותק", "не в сети", "sin conexión", "offline", "ऑफ़लाइन", "オフライン", "오프라인", "离线"],
  releasePublished: ["OZ-CLIENT {current} · Published {latest}", "OZ-CLIENT {current} · גרסה שפורסמה {latest}", "OZ-CLIENT {current} · опубликована {latest}", "OZ-CLIENT {current} · Publicada {latest}", "OZ-CLIENT {current} · Publicada {latest}", "OZ-CLIENT {current} · प्रकाशित संस्करण {latest}", "OZ-CLIENT {current} · 公開版 {latest}", "OZ-CLIENT {current} · 공개 버전 {latest}", "OZ-CLIENT {current} · 已发布 {latest}"],
  releaseAvailable: ["OZ-CLIENT {version} available", "OZ-CLIENT {version} זמין", "Доступен OZ-CLIENT {version}", "OZ-CLIENT {version} disponible", "OZ-CLIENT {version} disponível", "OZ-CLIENT {version} उपलब्ध है", "OZ-CLIENT {version} を利用できます", "OZ-CLIENT {version} 사용 가능", "OZ-CLIENT {version} 已可用"],
  releaseUpdateIncomplete: ["Update incomplete. Current client is still available. Retry.", "העדכון לא הושלם. אפשר להמשיך בגרסה הנוכחית ולנסות שוב.", "Обновление не завершено. Текущая версия доступна. Повторите попытку.", "Actualización incompleta. La versión actual sigue disponible. Inténtalo otra vez.", "Atualização incompleta. A versão atual ainda está disponível. Tente novamente.", "अपडेट पूरा नहीं हुआ। मौजूदा क्लाइंट अभी उपलब्ध है। फिर कोशिश करें।", "更新が完了しませんでした。現在のバージョンは使えます。再試行してください。", "업데이트가 완료되지 않았습니다. 현재 버전을 계속 사용할 수 있습니다. 다시 시도하세요.", "更新未完成。当前版本仍可使用，请重试。"],
  startupOpeningPersona: ["Opening your Persona", "פותח את הפרסונה שלך", "Открытие вашей персоны", "Abriendo tu persona", "Abrindo sua persona", "आपका पर्सोना खुल रहा है", "ペルソナを開いています", "페르소나를 여는 중", "正在打开你的身份"],
  startupActivePins: ["Active Pins · {count}", "נעיצות פעילות · {count}", "Активные метки · {count}", "Pines activos · {count}", "Pins ativos · {count}", "सक्रिय पिन · {count}", "有効なピン · {count}", "활성 핀 · {count}", "已启用图钉 · {count}"],
  startupLocating: ["Resolving", "מאתר מיקום", "Определение местоположения", "Buscando ubicación", "Buscando localização", "स्थान खोजा जा रहा है", "位置情報を確認中", "위치 확인 중", "正在确定位置"],
  startupLocationDenied: ["Permission declined", "הרשאת המיקום נדחתה", "Доступ к местоположению отклонён", "Permiso denegado", "Permissão negada", "स्थान की अनुमति नहीं मिली", "位置情報の許可なし", "위치 권한 거부됨", "位置权限已拒绝"],
  startupLocationOptional: ["Not set · optional", "לא הוגדר · אפשרי", "Не задано · необязательно", "Sin definir · opcional", "Não definido · opcional", "तय नहीं है · वैकल्पिक", "未設定 · 任意", "미설정 · 선택 사항", "未设置 · 可选"],
  startupRestoring: ["Restoring your workspace", "משחזר את סביבת העבודה", "Восстановление рабочей области", "Restaurando tu espacio", "Restaurando seu espaço", "आपका कार्यक्षेत्र बहाल हो रहा है", "ワークスペースを復元中", "작업 공간을 복원하는 중", "正在恢复你的工作区"],
  startupReady: ["Ready", "מוכן", "Готово", "Listo", "Pronto", "तैयार", "準備完了", "준비 완료", "就绪"],
  startupLocalPartial: ["Local workspace could not open completely. Export all can recover readable records.", "סביבת העבודה המקומית נפתחה חלקית. אפשר לשחזר רשומות קריאות באמצעות ״ייצוא הכול״.", "Не удалось полностью открыть рабочую область. Экспорт всех данных позволяет сохранить читаемые записи.", "No se pudo abrir por completo el espacio local. Exporta todo para recuperar los registros legibles.", "Não foi possível abrir todo o espaço local. Use Exportar tudo para recuperar os registros legíveis.", "स्थानीय कार्यक्षेत्र पूरी तरह नहीं खुला। पढ़े जा सकने वाले रिकॉर्ड वापस पाने के लिए सब निर्यात करें।", "ローカルのワークスペースを完全には開けませんでした。「すべてエクスポート」で読み取り可能な記録を復元できます。", "로컬 작업 공간을 완전히 열 수 없습니다. 모두 내보내기로 읽을 수 있는 기록을 복구하세요.", "本地工作区未能完全打开。可用“全部导出”恢复可读取的记录。"],
  networkMeterActive: ["Network activity in {count} of the last 60 seconds. Newest on the right.", "פעילות רשת ב־{count} מתוך 60 השניות האחרונות. הפעילות האחרונה מימין.", "Сетевая активность в {count} из последних 60 секунд. Самая свежая справа.", "Actividad de red en {count} de los últimos 60 segundos. La más reciente está a la derecha.", "Atividade de rede em {count} dos últimos 60 segundos. A mais recente fica à direita.", "पिछले 60 सेकंड में से {count} सेकंड में नेटवर्क गतिविधि। सबसे नई गतिविधि दाईं ओर है।", "直近60秒のうち{count}秒でネットワーク活動がありました。最新は右側です。", "최근 60초 중 {count}초에 네트워크 활동이 있었습니다. 오른쪽이 최신입니다.", "过去 60 秒中有 {count} 秒出现网络活动。最新活动在右侧。"],
  networkMeterIdle: ["No network activity in the last 60 seconds.", "לא הייתה פעילות רשת ב־60 השניות האחרונות.", "За последние 60 секунд сетевой активности не было.", "No hubo actividad de red en los últimos 60 segundos.", "Sem atividade de rede nos últimos 60 segundos.", "पिछले 60 सेकंड में नेटवर्क गतिविधि नहीं हुई।", "直近60秒のネットワーク活動はありません。", "최근 60초간 네트워크 활동이 없었습니다.", "过去 60 秒内没有网络活动。"],
  switchPersonaTo: ["Switch Persona · {name}", "החלפת פרסונה · {name}", "Сменить персону · {name}", "Cambiar de Persona · {name}", "Trocar de Persona · {name}", "पर्सोना बदलें · {name}", "ペルソナを切り替える · {name}", "페르소나 전환 · {name}", "切换身份 · {name}"],
  useActingPersona: ["Choose the acting persona.", "יש לבחור את הפרסונה שתבצע את הפעולה.", "Выберите персону для этого действия.", "Elige con qué Persona quieres actuar.", "Escolha a Persona que vai realizar a ação.", "वह पर्सोना चुनें जिससे यह काम करना है।", "操作を行うペルソナを選んでください。", "작업에 사용할 페르소나를 선택하세요.", "请选择执行此操作的身份。"],
  checkSpotTitle: ["Check the title and invitation.", "יש לבדוק את הכותרת ואת ההזמנה.", "Проверьте заголовок и приглашение.", "Revisa el título y la invitación.", "Confira o título e o convite.", "शीर्षक और आमंत्रण जाँचें।", "タイトルと招待文を確認してください。", "제목과 초대 문구를 확인하세요.", "请检查标题和邀请内容。"],
  spotScopePublic: ["Topic-scoped Spot publication is unavailable. Choose PUBLIC.", "אי אפשר לפרסם ספוט שמוגבל לנושא. יש לבחור בפרסום ציבורי.", "Публикация спота в пределах темы недоступна. Выберите открытый доступ.", "No se puede publicar un Spot restringido a un Tema. Selecciona PÚBLICO.", "Não é possível publicar um Spot restrito a um Tópico. Selecione PÚBLICO.", "विषय तक सीमित स्पॉट प्रकाशित नहीं किया जा सकता। सार्वजनिक चुनें।", "トピック内だけにスポットを公開することはできません。「公開」を選んでください。", "주제에 한정한 스팟 게시를 이용할 수 없습니다. 공개를 선택하세요.", "暂不支持仅在话题内发布地点。请选择公开。"],
  checkSelectedFields: ["Check the length and values of the selected fields.", "יש לבדוק את אורך השדות שנבחרו ואת התוכן שלהם.", "Проверьте длину и значения выбранных полей.", "Revisa la longitud y el contenido de los campos seleccionados.", "Confira o tamanho e os valores dos campos selecionados.", "चुनी गई जानकारी की लंबाई और मान जाँचें।", "選んだ項目の長さと値を確認してください。", "선택한 항목의 길이와 값을 확인하세요.", "请检查所选字段的长度和值。"],
  hideParticipation: ["Hide my participation in this Spot", "הסתרת ההשתתפות שלי בספוט הזה", "Скрыть моё участие в этом споте", "Ocultar mi participación en este Spot", "Ocultar minha participação neste Spot", "इस स्पॉट में मेरी भागीदारी छिपाएँ", "このスポットでの参加を非表示にする", "이 스팟에서 내 참여 숨기기", "隐藏我在此地点的参与状态"],
  showParticipation: ["Make my participation visible in {spot}", "הצגת ההשתתפות שלי ב־{spot}", "Показывать моё участие в споте {spot}", "Mostrar mi participación en {spot}", "Mostrar minha participação em {spot}", "{spot} में मेरी भागीदारी दिखाएँ", "{spot}での参加を表示する", "{spot}에서 내 참여 표시", "显示我在 {spot} 的参与状态"],
  editParticipation: ["Edit participation in {spot}", "עריכת השתתפות ב־{spot}", "Изменить участие в споте {spot}", "Editar la participación en {spot}", "Editar a participação em {spot}", "{spot} में भागीदारी बदलें", "{spot}での参加を編集", "{spot} 참여 수정", "编辑在 {spot} 的参与设置"],
  thisSpot: ["this Spot", "הספוט הזה", "этом споте", "este Spot", "este Spot", "इस स्पॉट", "このスポット", "이 스팟", "此地点"],
  createFromCopy: ["CREATE FROM COPY", "יצירה מעותק", "СОЗДАТЬ ИЗ КОПИИ", "CREAR A PARTIR DE LA COPIA", "CRIAR A PARTIR DA CÓPIA", "कॉपी से बनाएँ", "コピーから作成", "복사본으로 만들기", "从副本创建"],
  deleteSpot: ["DELETE SPOT", "מחיקת ספוט", "УДАЛИТЬ СПОТ", "ELIMINAR SPOT", "EXCLUIR SPOT", "स्पॉट हटाएँ", "スポットを削除", "스팟 삭제", "删除地点"],
  removeSavedSpot: ["Remove saved Spot", "הסרת ספוט שמור", "Удалить сохранённый спот", "Quitar Spot guardado", "Remover Spot salvo", "सहेजा गया स्पॉट हटाएँ", "保存したスポットを削除", "저장한 스팟 제거", "移除已保存的地点"],
  noOneHere: ["No one here yet.", "עדיין אין כאן אף אחד.", "Пока здесь никого нет.", "Aún no hay nadie aquí.", "Ainda não há ninguém aqui.", "अभी यहाँ कोई नहीं है।", "まだ誰もいません。", "아직 아무도 없습니다.", "这里还没有人。"],
  people: ["PEOPLE", "אנשים", "ЛЮДИ", "PERSONAS", "PESSOAS", "लोग", "参加者", "사용자", "人员"],
  roles: ["Roles", "תפקידים", "Роли", "Roles", "Papéis", "भूमिकाएँ", "役割", "역할", "角色"],
  allRoles: ["All roles", "כל התפקידים", "Все роли", "Todos los roles", "Todos os papéis", "सभी भूमिकाएँ", "すべての役割", "모든 역할", "所有角色"],
  mode: ["Mode", "מצב", "Режим", "Modo", "Modo", "मोड", "モード", "모드", "模式"],
  virtualMode: ["VIRTUAL", "וירטואלי", "ВИРТУАЛЬНО", "VIRTUAL", "VIRTUAL", "ऑनलाइन", "オンライン", "온라인", "线上"],
  physicalMode: ["IRL", "במציאות", "ОЧНО", "EN PERSONA", "PRESENCIAL", "आमने-सामने", "対面", "대면", "线下"],
  whatInMind: ["What I have in mind…", "מה יש לי בראש…", "Что я имею в виду…", "Lo que tengo en mente…", "O que tenho em mente…", "मेरे मन में क्या है…", "考えていること…", "생각하고 있는 것…", "我的想法……"],
  openTextEditor: ["Open text editor", "פתיחת עורך טקסט", "Открыть редактор текста", "Abrir editor de texto", "Abrir editor de texto", "टेक्स्ट एडिटर खोलें", "テキストエディターを開く", "텍스트 편집기 열기", "打开文本编辑器"],
  shareWords: ["Share words", "שיתוף הטקסט שלי", "Поделиться текстом", "Compartir mi texto", "Compartilhar meu texto", "मेरे शब्द साझा करें", "自分の文章を共有", "내 글 공유", "分享我的文字"],
  myBadges: ["MY BADGES", "התגים שלי", "МОИ ЗНАЧКИ", "MIS INSIGNIAS", "MEUS SELOS", "मेरे बैज", "自分のバッジ", "내 배지", "我的徽章"],
  privateDraftSaved: ["Private draft saved.", "הטיוטה הפרטית נשמרה.", "Личный черновик сохранён.", "Borrador privado guardado.", "Rascunho privado salvo.", "निजी ड्राफ़्ट सहेजा गया।", "非公開の下書きを保存しました。", "비공개 초안을 저장했습니다.", "已保存私密草稿。"],
  allMoods: ["All I AM", "כל מצבי הרוח", "Все состояния", "Todos los estados de ánimo", "Todos os estados de ânimo", "मन की सभी स्थितियाँ", "すべての気分", "모든 기분", "全部状态"],
  allIntentions: ["All WHAT I WANT", "כל הכוונות", "Все намерения", "Todas las intenciones", "Todas as intenções", "सभी इरादे", "すべての意向", "모든 의도", "全部意向"],
  allEmojis: ["All MY EMOJIS", "כל האימוג׳ים", "Все эмодзи", "Todos los emojis", "Todos os emojis", "सभी इमोजी", "すべての絵文字", "모든 이모지", "全部表情"],
};

function languageOf(locale) {
  const language = String(locale ?? '').toLowerCase().split('-')[0];
  return Object.hasOwn(copy, language) || Object.hasOwn(extraCopy, language) ? language : 'en';
}

for (const [language, experience] of Object.entries(copy)) {
  experience.shell = clientShellCopy[language];
}

export function clientExperienceText(locale) {
  const language = languageOf(locale);
  if (copy[language]) return copy[language];
  const extra = extraCopy[language];
  const experience = {};
  for (const [key, fallback] of Object.entries(copy.en)) {
    if (key === 'shell') continue;
    const translated = extra.experience[key];
    experience[key] = Array.isArray(fallback)
      ? fallback.map((value, index) => translated?.[index] ?? value)
      : translated ?? fallback;
  }
  experience.shell = { ...clientShellCopy.en, ...extra.shell, language,
    __englishFallback: Object.keys(clientShellCopy.en).filter(key => key !== 'language' && !Object.hasOwn(extra.shell, key)) };
  return experience;
}

export function clientInterfaceText(locale, key, values = {}) {
  const variants = interfaceCopy[key];
  const language = languageOf(locale);
  const message = extraCopy[language]?.interface[key] ?? variants?.[interfaceLocales.indexOf(language)] ?? variants?.[0] ?? '';
  return message.replace(/\{(\w+)\}/g, (token, name) => Object.hasOwn(values, name) ? String(values[name]) : token);
}

/* OZ resource 091 */
