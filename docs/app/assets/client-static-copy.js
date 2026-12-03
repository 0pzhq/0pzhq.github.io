import {extraShellText} from "./client-extra-copy.js";
const languages = ["en", "he", "ru", "es", "pt", "hi", "ja", "ko", "zh"];

const labels = {
  live: ["LIVE", "לייב", "ЛАЙВ", "EN VIVO", "AO VIVO", "लाइव", "ライブ", "라이브", "实时"],
  explore: ["EXPLORE", "לגלות", "ОБЗОР", "EXPLORAR", "EXPLORAR", "खोजें", "探す", "탐색", "探索"],
  peers: ["PEERS", "עמיתים", "ЛЮДИ", "GENTE", "PARES", "साथी", "ピア", "동료", "同伴"],
  chats: ["CHATS", "שיחות", "ЧАТЫ", "CHATS", "CHATS", "बातचीत", "チャット", "대화", "聊天"],
  website: ["WEBSITE", "אתר", "САЙТ", "WEB", "SITE", "वेबसाइट", "サイト", "웹사이트", "网站"],
  openWebsite: ["Open website", "פתיחת האתר", "Открыть сайт", "Abrir el sitio web", "Abrir o site", "वेबसाइट खोलें", "ウェブサイトを開く", "웹사이트 열기", "打开网站"],
  home: ["OZ home, return to START", "חזרה למסך הפתיחה של OZ", "На главный экран OZ", "Volver al inicio de OZ", "Voltar ao início do OZ", "OZ के आरंभ पर लौटें", "OZのホームに戻る", "OZ 시작 화면으로 돌아가기", "返回 OZ 首页"],
  version: ["Running version", "גרסה נוכחית", "Текущая версия", "Versión actual", "Versão atual", "वर्तमान संस्करण", "現在のバージョン", "현재 버전", "当前版本"],
  destinations: ["OZ destinations", "ניווט ב־OZ", "Разделы OZ", "Secciones de OZ", "Seções do OZ", "OZ के अनुभाग", "OZのメニュー", "OZ 메뉴", "OZ 导航"],
  liveViews: ["Live views", "תצוגות בזמן אמת", "Разделы эфира", "Vistas en vivo", "Telas ao vivo", "लाइव दृश्य", "ライブ表示", "라이브 화면", "实时视图"],
  peopleViews: ["People views and filters", "תצוגות וסינון אנשים", "Списки людей и фильтры", "Vistas y filtros de personas", "Telas e filtros de pessoas", "लोगों के दृश्य और फ़िल्टर", "ピアの表示と絞り込み", "사용자 화면 및 필터", "人员视图和筛选"],
  listMode: ["List mode", "מצב הרשימה", "Режим списка", "Modo de lista", "Modo da lista", "सूची का तरीका", "一覧の表示モード", "목록 모드", "列表模式"],
  peersRegion: ["Peers", "עמיתים", "Люди", "Personas", "Pessoas", "साथी", "ピア", "동료", "同伴"],
  chatsRegion: ["Chats", "שיחות", "Чаты", "Chats", "Conversas", "बातचीत", "チャット", "대화", "聊天"],
  catalogLanguage: ["Catalog language", "שפת הקטלוג", "Язык каталога", "Idioma del catálogo", "Idioma do catálogo", "कैटलॉग की भाषा", "カタログの言語", "카탈로그 언어", "目录语言"],
  savedInterests: ["Saved Interests", "תחומי עניין שמורים", "Сохранённые интересы", "Intereses guardados", "Interesses salvos", "सहेजी हुई रुचियाँ", "保存した関心項目", "저장한 관심사", "已保存的兴趣"],
  peopleFilters: ["People filters", "מסנני אנשים", "Фильтры людей", "Filtros de personas", "Filtros de pessoas", "लोगों के फ़िल्टर", "ピアの絞り込み", "사용자 필터", "人员筛选"],
  openPeopleFilters: ["Open people filters", "פתיחת מסנני אנשים", "Открыть фильтры людей", "Abrir filtros de personas", "Abrir filtros de pessoas", "लोगों के फ़िल्टर खोलें", "ピアの絞り込みを開く", "사용자 필터 열기", "打开人员筛选"],
  switchPersona: ["Switch Persona", "החלפת פרסונה", "Сменить персону", "Cambiar de persona", "Trocar de persona", "पर्सोना बदलें", "ペルソナを切り替える", "페르소나 전환", "切换身份"],
  managePersonas: ["Manage Personas", "ניהול פרסונות", "Управление персонами", "Gestionar personas", "Gerenciar personas", "पर्सोना प्रबंधित करें", "ペルソナを管理", "페르소나 관리", "管理身份"],
  closeSelector: ["Close selector", "סגירת חלון הבחירה", "Закрыть окно выбора", "Cerrar el selector", "Fechar o seletor", "चयन बंद करें", "選択画面を閉じる", "선택 창 닫기", "关闭选择器"],
  editPins: ["Edit Pins", "עריכת נעיצות", "Редактировать метки", "Editar Pines", "Editar Pins", "पिन संपादित करें", "ピンを編集", "핀 편집", "编辑图钉"],
  reload: ["Reload", "טעינה מחדש", "Перезагрузить", "Recargar", "Recarregar", "फिर लोड करें", "再読み込み", "새로고침", "重新加载"],
  navigatorHome: ["Navigator home", "דף הבית של הניווט", "На главную в навигаторе", "Inicio del Navegador", "Início do Navegador", "नेविगेटर का होम", "ナビゲーターのホーム", "내비게이터 홈", "导航器首页"],
  searchTopics: ["Search topics...", "חיפוש נושאים...", "Поиск тем…", "Buscar temas…", "Buscar tópicos…", "विषय खोजें…", "トピックを検索…", "주제 검색…", "搜索话题…"],
  searchRoot: ["Search from Navigator root", "חיפוש בכל הנושאים", "Искать по всем темам", "Buscar en todo el Navegador", "Buscar em todo o Navegador", "सभी विषयों में खोजें", "ナビゲーター全体を検索", "내비게이터 전체 검색", "搜索导航器中的所有话题"],
  clearSearch: ["Clear search", "ניקוי החיפוש", "Очистить поиск", "Borrar búsqueda", "Limpar busca", "खोज साफ़ करें", "検索を消去", "검색 지우기", "清除搜索"],
  find: ["Find", "חיפוש", "Найти", "Buscar", "Buscar", "खोजें", "検索", "찾기", "搜索"],
  activity: ["ACTIVITY", "פעילות", "АКТИВНОСТЬ", "ACTIVIDAD", "ATIVIDADE", "गतिविधि", "活動順", "활동순", "活跃度"],
  owner: ["OWNER", "בעלים", "ВЛАДЕЛЕЦ", "AUTORÍA", "AUTORIA", "मालिक", "作成者", "소유자", "所有者"],
  active: ["ACTIVE", "פעילים", "АКТИВНЫЕ", "ACTIVOS", "ATIVOS", "सक्रिय", "参加中", "활성", "活跃"],
  viewActiveTopics: ["Show this Persona’s connected topics", "הצגת הנושאים שהפרסונה מחוברת אליהם", "Показать темы, к которым присоединилась эта персона", "Ver los temas a los que se ha unido esta persona", "Ver os tópicos em que esta persona participa", "इस पर्सोना से जुड़े विषय दिखाएँ", "このペルソナが参加しているトピックを表示", "이 페르소나가 참여한 주제 보기", "显示此身份已加入的话题"],
  sortTopics: ["Sort topics", "מיון נושאים", "Сортировка тем", "Ordenar temas", "Ordenar tópicos", "विषयों का क्रम बदलें", "トピックの並べ替え", "주제 정렬", "话题排序"],
  sortSpots: ["Sort Spots", "מיון ספוטים", "Сортировка спотов", "Ordenar Spots", "Ordenar Spots", "स्पॉट का क्रम बदलें", "スポットの並べ替え", "스팟 정렬", "地点排序"],
  navigatorAncestors: ["Navigator ancestors", "נתיב הנושאים", "Путь к теме", "Ruta del Navegador", "Caminho do Navegador", "नेविगेटर का पथ", "ナビゲーターの階層", "내비게이터 경로", "导航路径"],
  happeningNow: ["Happening now", "קורה עכשיו", "Прямо сейчас", "Ahora mismo", "Acontecendo agora", "अभी चल रहा है", "いま起きていること", "지금 진행 중", "正在发生"],
  discoveryRange: ["Discovery range", "טווח גילוי", "Радиус поиска", "Alcance de búsqueda", "Alcance de busca", "खोज का दायरा", "検索範囲", "탐색 범위", "发现范围"],
  resumeDraft: ["Resume private draft", "המשך טיוטה פרטית", "Продолжить черновик", "Continuar borrador privado", "Continuar rascunho privado", "निजी ड्राफ़्ट जारी रखें", "非公開の下書きを再開", "비공개 초안 이어서 작성", "继续编辑私密草稿"],
  liveActivity: ["Activity", "פעילות", "Активность", "Actividad", "Atividade", "गतिविधि", "アクティビティ", "활동", "动态"],
  myActiveSpots: ["My active Spots", "הספוטים הפעילים שלי", "Мои активные споты", "Mis Spots activos", "Meus Spots ativos", "मेरे सक्रिय स्पॉट", "アクティブなマイスポット", "내 활성 스팟", "我的活跃地点"],
  freeTextTopic: ["Open free-text topic ↗", "פתיחת נושא בטקסט חופשי ↗", "Открыть тему по своему запросу ↗", "Abrir tema de texto libre ↗", "Abrir tópico de texto livre ↗", "अपना विषय खोलें ↗", "自由入力のトピックを開く ↗", "자유 입력 주제 열기 ↗", "打开自定义话题 ↗"],
  savedHeading: ["SAVED", "שמורים", "СОХРАНЁННОЕ", "GUARDADOS", "SALVOS", "सहेजे गए", "保存済み", "저장됨", "已保存"],
  mySpacePersonas: ["MY SPACE · PERSONAS", "המרחב שלי · פרסונות", "МОЁ ПРОСТРАНСТВО · ПЕРСОНЫ", "MI ESPACIO · PERSONAS", "MEU ESPAÇO · PERSONAS", "मेरा क्षेत्र · पर्सोना", "マイスペース · ペルソナ", "내 공간 · 페르소나", "我的空间 · 身份"],
  myPersonas: ["My personas", "הפרסונות שלי", "Мои персоны", "Mis personas", "Minhas personas", "मेरे पर्सोना", "マイペルソナ", "내 페르소나", "我的身份"],
  whoAmI: ["WHO AM I", "מי אני", "КТО Я", "QUIÉN SOY", "QUEM SOU", "मैं कौन हूँ", "プロフィール", "나는 누구인가", "我的资料"],
  personaName: ["Persona name", "שם הפרסונה", "Имя персоны", "Nombre de la persona", "Nome da persona", "पर्सोना का नाम", "ペルソナ名", "페르소나 이름", "身份名称"],
  personaScope: ["Each persona owns its private bookmarks, signing identity, disclosure and valid topic enrolments. Switching the foreground persona does not withdraw another persona's active participation.", "לכל פרסונה סימניות פרטיות, זהות חתימה, פרטים שבחרה לחשוף והצטרפויות תקפות לנושאים. החלפת הפרסונה הנוכחית לא מבטלת השתתפות פעילה של פרסונה אחרת.", "У каждой персоны свои личные закладки, данные для подписи, настройки раскрытия и действующее участие в темах. При смене текущей персоны другие персоны продолжают участвовать.", "Cada persona tiene sus propios marcadores privados, identidad de firma, datos compartidos e inscripciones vigentes. Cambiar la persona en primer plano no cancela la participación activa de otra.", "Cada persona tem seus próprios favoritos privados, identidade de assinatura, dados compartilhados e inscrições válidas em tópicos. Trocar a persona em primeiro plano não encerra a participação ativa de outra.", "हर पर्सोना के निजी बुकमार्क, हस्ताक्षर की पहचान, साझा की गई जानकारी और विषयों में मान्य भागीदारी अलग होती है। मौजूदा पर्सोना बदलने पर दूसरे पर्सोना की सक्रिय भागीदारी जारी रहती है।", "非公開のブックマーク、署名用の識別情報、開示内容、有効なトピック参加はペルソナごとに管理します。操作中のペルソナを切り替えても、別のペルソナの参加は続きます。", "비공개 북마크, 서명용 신원, 공개 정보, 유효한 주제 참여는 페르소나별로 관리됩니다. 현재 페르소나를 전환해도 다른 페르소나의 참여는 계속됩니다.", "不同身份各自拥有私密书签、签名身份、披露内容和有效的话题参与记录。切换当前身份不会结束其他身份正在进行的参与。"],
  personaDetails: ["Your details belong to this Persona. Choose what to share separately for each Topic or Spot.", "הפרטים שלך שייכים לפרסונה הזאת. אפשר לבחור בנפרד מה לשתף בכל נושא או ספוט.", "Ваши данные принадлежат этой персоне. Выбирайте, чем делиться, отдельно для каждой темы или спота.", "Tus datos pertenecen a esta persona. Elige qué compartir en cada tema o Spot.", "Seus dados pertencem a esta persona. Escolha o que compartilhar em cada tópico ou Spot.", "आपकी जानकारी इस पर्सोना की है। हर विषय या स्पॉट के लिए अलग से चुनें कि क्या साझा करें।", "詳細はこのペルソナに属します。共有する内容はトピックやスポットごとに選べます。", "세부 정보는 이 페르소나에 속합니다. 주제나 스팟별로 공유할 내용을 선택하세요.", "资料归属此身份。你可以针对每个话题或地点选择要分享的内容。"],
  configurePeopleFilters: ["Configure people filters →", "הגדרת מסנני אנשים ←", "Настроить фильтры людей →", "Configurar filtros de personas →", "Configurar filtros de pessoas →", "लोगों के फ़िल्टर सेट करें →", "ピアの絞り込みを設定 →", "사용자 필터 설정 →", "设置人员筛选 →"],
  iAm: ["I AM", "אני", "Я", "SOY", "EU SOU", "मैं हूँ", "いまの気分", "지금 기분", "我的状态"],
  whatIWant: ["WHAT I WANT", "מה אני רוצה", "ЧЕГО Я ХОЧУ", "QUÉ QUIERO", "O QUE EU QUERO", "मैं क्या चाहता हूँ", "やりたいこと", "원하는 것", "我想要"],
  myEmojis: ["MY EMOJIS", "האימוג׳ים שלי", "МОИ ЭМОДЗИ", "MIS EMOJIS", "MEUS EMOJIS", "मेरे इमोजी", "マイ絵文字", "내 이모지", "我的表情"],
  savePersona: ["Save Persona", "שמירת פרסונה", "Сохранить персону", "Guardar persona", "Salvar persona", "पर्सोना सहेजें", "ペルソナを保存", "페르소나 저장", "保存身份"],
  discardChanges: ["Discard changes", "ביטול שינויים", "Отменить изменения", "Descartar cambios", "Descartar alterações", "बदलाव छोड़ें", "変更を破棄", "변경 내용 취소", "放弃更改"],
  exportAll: ["Export all", "ייצוא הכול", "Экспортировать всё", "Exportar todo", "Exportar tudo", "सब निर्यात करें", "すべてエクスポート", "모두 내보내기", "导出全部"],
  exportPersona: ["Export Persona", "ייצוא פרסונה", "Экспортировать персону", "Exportar persona", "Exportar persona", "पर्सोना निर्यात करें", "ペルソナをエクスポート", "페르소나 내보내기", "导出身份"],
  showExport: ["Show export", "הצגת הייצוא", "Показать экспорт", "Ver exportación", "Ver exportação", "निर्यात दिखाएँ", "エクスポート内容を表示", "내보낼 내용 보기", "查看导出内容"],
  importRestore: ["Import / restore", "ייבוא / שחזור", "Импорт / восстановление", "Importar / restaurar", "Importar / restaurar", "आयात / बहाल करें", "インポート・復元", "가져오기 / 복원", "导入 / 恢复"],
  memoryExport: ["Private memory export", "ייצוא זיכרון פרטי", "Экспорт личных данных", "Exportación de memoria privada", "Exportação de memória privada", "निजी डेटा का निर्यात", "プライベートデータのエクスポート", "개인 데이터 내보내기", "导出私密记录"],
  memoryRestore: ["Restore private memory", "שחזור זיכרון פרטי", "Восстановить личные данные", "Restaurar memoria privada", "Restaurar memória privada", "निजी डेटा बहाल करें", "プライベートデータの復元", "개인 데이터 복원", "恢复私密记录"],
  exportPrivacy: ["Private JSON includes chats, drafts and remembered peers. Whoever receives a copy can read it. Device keys stay here.", "קובץ ה־JSON הפרטי כולל שיחות, טיוטות ועמיתים שנשמרו בזיכרון. כל מי שמקבל עותק יכול לקרוא אותו. מפתחות המכשיר נשארים כאן.", "Личный JSON содержит чаты, черновики и сведения о запомненных людях. Любой получатель копии сможет её прочитать. Ключи устройства остаются здесь.", "El JSON privado incluye chats, borradores y personas recordadas. Cualquiera que reciba una copia puede leerla. Las claves del dispositivo se quedan aquí.", "O JSON privado inclui conversas, rascunhos e pessoas lembradas. Qualquer pessoa que receba uma cópia pode lê-la. As chaves do dispositivo ficam aqui.", "निजी JSON में बातचीत, ड्राफ़्ट और याद रखे गए साथियों की जानकारी है। जिसे भी प्रति मिलेगी, वह उसे पढ़ सकता है। डिवाइस की कुंजियाँ यहीं रहती हैं।", "プライベートJSONにはチャット、下書き、記録済みのピアが含まれます。コピーを受け取った人は内容を読めます。端末の鍵はここに残ります。", "비공개 JSON에는 대화, 초안, 기억된 동료가 포함됩니다. 사본을 받은 사람은 내용을 읽을 수 있습니다. 기기의 키는 이곳에 남습니다.", "私密 JSON 包含聊天、草稿和记住的同伴。收到副本的人可以阅读其内容。设备密钥仍保留在本机。"],
  restoreHelp: ["Paste OZ JSON. Restore merges recoverable records into this client. Imported participation requires device authorization.", "יש להדביק JSON של OZ. השחזור משלב נתונים בני שחזור בלקוח הזה. השתתפות שיובאה דורשת אישור במכשיר.", "Вставьте JSON от OZ. Восстанавливаемые записи будут объединены с данными клиента. Для импортированного участия требуется разрешение на устройстве.", "Pega el JSON de OZ. La restauración añade a este cliente los registros recuperables. La participación importada requiere autorización del dispositivo.", "Cole o JSON do OZ. A restauração combina os registros recuperáveis com os deste cliente. A participação importada exige autorização do dispositivo.", "OZ का JSON चिपकाएँ। बहाल किए जा सकने वाले रिकॉर्ड इस क्लाइंट में जुड़ जाएँगे। आयातित भागीदारी के लिए डिवाइस की अनुमति चाहिए।", "OZのJSONを貼り付けてください。復元可能な記録がこのクライアントのデータに統合されます。取り込んだ参加情報には端末の認証が必要です。", "OZ JSON을 붙여넣으세요. 복원 가능한 기록이 이 클라이언트의 기록과 병합됩니다. 가져온 참여에는 기기 인증이 필요합니다.", "粘贴 OZ JSON。恢复会将可恢复的记录合并到此客户端。导入的参与记录需要设备授权。"],
  copyExport: ["Select all, then copy the JSON.", "יש לבחור הכול ולהעתיק את ה־JSON.", "Выделите всё, затем скопируйте JSON.", "Selecciona todo y copia el JSON.", "Selecione tudo e copie o JSON.", "सब चुनें, फिर JSON कॉपी करें।", "すべて選択してJSONをコピーしてください。", "모두 선택한 뒤 JSON을 복사하세요.", "全选后复制 JSON。"],
  selectAll: ["Select all", "בחירת הכול", "Выбрать всё", "Seleccionar todo", "Selecionar tudo", "सब चुनें", "すべて選択", "모두 선택", "全选"],
  close: ["Close", "סגירה", "Закрыть", "Cerrar", "Fechar", "बंद करें", "閉じる", "닫기", "关闭"],
  paste: ["Paste", "הדבקה", "Вставить", "Pegar", "Colar", "चिपकाएँ", "貼り付け", "붙여넣기", "粘贴"],
  restore: ["Restore", "שחזור", "Восстановить", "Restaurar", "Restaurar", "बहाल करें", "復元", "복원", "恢复"],
  newPersona: ["New persona", "פרסונה חדשה", "Новая персона", "Nueva persona", "Nova persona", "नया पर्सोना", "新しいペルソナ", "새 페르소나", "新身份"],
  optionalIdentity: ["Optional identity fields", "פרטי זהות לבחירה", "Необязательные данные", "Datos de identidad opcionales", "Dados de identidade opcionais", "पहचान की वैकल्पिक जानकारी", "任意のプロフィール項目", "선택 입력 항목", "选填身份信息"],
  privateSavedInterests: ["Private saved interests", "תחומי עניין שמורים בפרטיות", "Личные сохранённые интересы", "Intereses guardados en privado", "Interesses salvos em privado", "निजी तौर पर सहेजी गई रुचियाँ", "非公開の保存済み関心項目", "비공개로 저장한 관심사", "私密保存的兴趣"],
  exploreTopics: ["Explore topics →", "גילוי נושאים ←", "Смотреть темы →", "Explorar temas →", "Explorar tópicos →", "विषय खोजें →", "トピックを探す →", "주제 탐색 →", "探索话题 →"],
  badges: ["BADGES", "תגים", "ЗНАЧКИ", "INSIGNIAS", "EMBLEMAS", "बैज", "バッジ", "배지", "徽章"],
  topicEnrolments: ["Topic ENROL", "הצטרפות לנושאים", "Участие в темах", "Participación en temas", "Participação em tópicos", "विषयों में भागीदारी", "トピックへの参加", "주제 참여", "话题参与"],
  deletePersonaQuestion: ["Permanently delete Persona?", "למחוק את הפרסונה לצמיתות?", "Удалить персону навсегда?", "¿Eliminar la persona definitivamente?", "Excluir a persona permanentemente?", "पर्सोना हमेशा के लिए हटाएँ?", "ペルソナを完全に削除しますか？", "페르소나를 영구 삭제할까요?", "永久删除此身份？"],
  deletePermanently: ["Delete permanently", "מחיקה לצמיתות", "Удалить навсегда", "Eliminar definitivamente", "Excluir permanentemente", "हमेशा के लिए हटाएँ", "完全に削除", "영구 삭제", "永久删除"],
  deletePersona: ["DELETE PERSONA", "מחיקת פרסונה", "УДАЛИТЬ ПЕРСОНУ", "ELIMINAR PERSONA", "EXCLUIR PERSONA", "पर्सोना हटाएँ", "ペルソナを削除", "페르소나 삭제", "删除身份"],
  cancel: ["Cancel", "ביטול", "Отмена", "Cancelar", "Cancelar", "रद्द करें", "キャンセル", "취소", "取消"],
  openTopic: ["Open a topic", "פתיחת נושא", "Открыть тему", "Abrir un tema", "Abrir um tópico", "विषय खोलें", "トピックを開く", "주제 열기", "打开话题"],
  topic: ["Topic", "נושא", "Тема", "Tema", "Tópico", "विषय", "トピック", "주제", "话题"],
  open: ["Open", "פתיחה", "Открыть", "Abrir", "Abrir", "खोलें", "開く", "열기", "打开"],
  spotTitle: ["Title", "כותרת", "Название", "Título", "Título", "शीर्षक", "タイトル", "제목", "标题"],
  spotType: ["Type", "סוג", "Тип", "Tipo", "Tipo", "प्रकार", "種類", "유형", "类型"],
  physical: ["Physical", "פיזי", "На месте", "Presencial", "Presencial", "सामने मिलकर", "現地", "오프라인", "线下"],
  virtual: ["Virtual", "וירטואלי", "Виртуальный", "Virtual", "Virtual", "ऑनलाइन", "オンライン", "온라인", "线上"],
  spotDiscovery: ["Discovery", "גילוי", "Видимость", "Visibilidad", "Visibilidade", "खोज में दिखना", "公開範囲", "검색 공개 범위", "可见范围"],
  spotTopics: ["Associated Topics", "נושאים משויכים", "Связанные темы", "Temas asociados", "Tópicos associados", "जुड़े हुए विषय", "関連トピック", "관련 주제", "关联话题"],
  matchTopics: ["Matching canonical topics", "נושאים תואמים מהקטלוג", "Подходящие темы из каталога", "Temas coincidentes del catálogo", "Tópicos correspondentes do catálogo", "कैटलॉग में मेल खाते विषय", "一致するカタログのトピック", "일치하는 카탈로그 주제", "匹配的目录话题"],
  addSelectedTopic: ["Add selected Topic", "הוספת הנושא שנבחר", "Добавить выбранную тему", "Añadir tema seleccionado", "Adicionar tópico selecionado", "चुना हुआ विषय जोड़ें", "選択したトピックを追加", "선택한 주제 추가", "添加所选话题"],
  invitation: ["Invitation", "הזמנה", "Приглашение", "Invitación", "Convite", "आमंत्रण", "招待文", "초대", "邀请"],
  opportunityPrompt: ["What’s the opportunity?", "מה ההזדמנות?", "В чём возможность?", "¿Cuál es la oportunidad?", "Qual é a oportunidade?", "अवसर क्या है?", "どんな機会ですか？", "어떤 기회인가요?", "这是什么机会？"],
  yourPresence: ["Your presence", "הנוכחות שלך", "Ваше присутствие", "Tu presencia", "Sua presença", "आपकी मौजूदगी", "あなたの参加情報", "내 참여 정보", "你的参与信息"],
  publicationPending: ["Publication pending", "ממתין לפרסום", "Ожидает публикации", "Publicación pendiente", "Publicação pendente", "प्रकाशन बाकी है", "公開待ち", "게시 대기 중", "等待发布"],
  leaveSpot: ["Leave Spot", "עזיבת ספוט", "Покинуть спот", "Salir del Spot", "Sair do Spot", "स्पॉट छोड़ें", "スポットから退出", "스팟 나가기", "退出地点"],
  moreSpotActions: ["More Spot actions", "פעולות נוספות בספוט", "Другие действия со спотом", "Más acciones del Spot", "Mais ações do Spot", "स्पॉट के और विकल्प", "スポットのその他の操作", "스팟 작업 더보기", "更多地点操作"],
  retry: ["Retry", "ניסיון חוזר", "Повторить", "Reintentar", "Tentar novamente", "फिर कोशिश करें", "再試行", "다시 시도", "重试"],
  spotPeople: ["Spot people", "אנשים בספוט", "Люди в споте", "Personas del Spot", "Pessoas no Spot", "स्पॉट में लोग", "スポットにいる人", "스팟 사용자", "地点中的人员"],
  spotSettings: ["Spot settings", "הגדרות ספוט", "Настройки спота", "Ajustes del Spot", "Configurações do Spot", "स्पॉट की सेटिंग", "スポット設定", "스팟 설정", "地点设置"],
  catalog: ["Catalog", "קטלוג", "Каталог", "Catálogo", "Catálogo", "कैटलॉग", "カタログ", "카탈로그", "目录"],
  refresh: ["Refresh", "רענון", "Обновить", "Actualizar", "Atualizar", "रीफ़्रेश करें", "更新", "새로고침", "刷新"],
  discover: ["Discover", "לגלות", "Открыть новое", "Descubrir", "Descobrir", "खोजें", "見つける", "찾아보기", "发现"],
  installed: ["Installed", "מותקנים", "Установлено", "Instalados", "Instalados", "इंस्टॉल किए गए", "インストール済み", "설치됨", "已安装"],
  currentViewControls: ["Current view controls", "פקדי התצוגה הנוכחית", "Управление текущим экраном", "Controles de la vista actual", "Controles da tela atual", "वर्तमान दृश्य के नियंत्रण", "現在の画面の操作", "현재 화면 조작", "当前视图控件"],
  personaViewControls: ["Persona and view controls", "פקדי פרסונה ותצוגה", "Управление персоной и экраном", "Controles de la persona y la vista", "Controles da persona e da tela", "पर्सोना और दृश्य के नियंत्रण", "ペルソナと画面の操作", "페르소나 및 화면 조작", "身份和视图控件"],
  personaExpressions: ["Persona expressions", "ביטויי פרסונה", "Самовыражение персоны", "Expresiones de la persona", "Expressões da persona", "पर्सोना की अभिव्यक्तियाँ", "ペルソナの表現", "페르소나 표현", "身份表达"],
  topicActions: ["Topic actions", "פעולות בנושא", "Действия с темой", "Acciones del tema", "Ações do tópico", "विषय के विकल्प", "トピックの操作", "주제 작업", "话题操作"],
  share: ["SHARE", "שיתוף", "ПОДЕЛИТЬСЯ", "COMPARTIR", "COMPARTILHAR", "साझा करें", "共有", "공유", "分享"],
  chatGamebar: ["Conversation game bar", "סרגל פעולות השיחה", "Панель действий в беседе", "Barra de acciones de la conversación", "Barra de ações da conversa", "बातचीत की नियंत्रण पट्टी", "チャットの操作バー", "대화 도구 모음", "对话工具栏"],
  createSpot: ["Create a Spot", "יצירת ספוט", "Создать спот", "Crear un Spot", "Criar um Spot", "स्पॉट बनाएँ", "スポットを作成", "스팟 만들기", "创建地点"],
  spotName: ["Spot name", "שם הספוט", "Название спота", "Nombre del Spot", "Nome do Spot", "स्पॉट का नाम", "スポット名", "스팟 이름", "地点名称"],
  go: ["GO", "המשך", "ДАЛЕЕ", "IR", "IR", "आगे बढ़ें", "進む", "계속", "继续"],
  blankDraft: ["Open blank draft", "פתיחת טיוטה ריקה", "Открыть пустой черновик", "Abrir borrador en blanco", "Abrir rascunho em branco", "खाली ड्राफ़्ट खोलें", "空の下書きを開く", "빈 초안 열기", "打开空白草稿"]
};

export const clientShellCopy = Object.fromEntries(languages.map((locale, index) => [
  locale,
  {language: locale, ...Object.fromEntries(Object.entries(labels).map(([key, variants]) => [key, variants[index]]))}
]));

const textLabels = {
  live: "#liveMode > span",
  explore: "#exploreMode > span",
  peers: "#peersMode > span",
  chats: "#chatsMode > span",
  website: "#oz-website-link > span",
  switchPersona: "#persona-quick-title",
  managePersonas: "#manage-personas",
  editPins: "#oz51-pin-dialog [data-pin-edit]",
  reload: "#app-update-reload",
  find: "#find-topic",
  activity: "[data-nav-sort='activity'], [data-spot-sort='activity']",
  owner: "[data-spot-sort='owner']",
  active: "#nav-active",
  happeningNow: "#hud095-live-title, #live-now-controls > b",
  resumeDraft: "#spot-resume",
  liveActivity: "#live-activity-section > h2",
  myActiveSpots: "#live-activity-section + section > h2",
  freeTextTopic: "#free-entry",
  savedHeading: "#saved > h2",
  mySpacePersonas: "#personas > .oz-personas-overline",
  myPersonas: "#personas > h1",
  whoAmI: "#personas > section:first-of-type > h2",
  personaName: "#persona-profile > label, #new-persona > label",
  personaScope: "#personas > p.oz-personas-note",
  personaDetails: "#persona-profile > p.oz-personas-note:first-of-type",
  configurePeopleFilters: "#profile-open-filters",
  iAm: "#persona-profile [data-profile-expression='iam'] > strong",
  whatIWant: "#persona-profile [data-profile-expression='want'] > strong",
  myEmojis: "#persona-profile > section:last-of-type > strong",
  savePersona: "#persona-profile button[type='submit']",
  discardChanges: "#persona-profile [data-profile-reset]",
  exportAll: "#persona-export-all",
  exportPersona: "#persona-export",
  showExport: "#persona-show-export",
  importRestore: "#persona-import",
  memoryExport: "#persona-export-title",
  memoryRestore: "#persona-import-title",
  copyExport: "#persona-export-help",
  exportPrivacy: "#personas .oz-portability > p.oz-personas-note",
  restoreHelp: "#persona-import-preview > p:first-of-type",
  selectAll: "#persona-export-select",
  close: "#persona-export-close, #persona-import-cancel",
  paste: "#persona-import-paste",
  restore: "#persona-import-confirm",
  newPersona: "#personas > section:has(> #new-persona) > h2",
  optionalIdentity: "#new-persona summary",
  privateSavedInterests: "#personas a[href='#saved']",
  exploreTopics: "#personas [data-go='#explore']",
  badges: "#personas > section:has(> #persona-badges) > h2",
  topicEnrolments: "#personas > section:has(> #enrol-list) > h2",
  deletePersonaQuestion: "#persona-delete-title",
  deletePermanently: "#persona-delete-confirm",
  deletePersona: "#persona-delete",
  cancel: "#persona-delete-cancel, #spot-cancel",
  openTopic: "#topic-entry-page > h1",
  topic: "#topic-entry > label",
  open: "#topic-entry > button",
  spotTitle: "#spot-draft-form > label:has(> #spot-draft-title)",
  spotType: "#spot-draft-form > label:has(> #spot-mode)",
  physical: "#spot-mode > option[value='IRL']",
  virtual: "#spot-mode > option[value='VIRTUAL']",
  spotDiscovery: "#spot-draft-form > label:has(> #spot-scope)",
  spotTopics: "#spot-topic-choice",
  addSelectedTopic: "#spot-add-topic",
  invitation: "#spot-draft-form > label:has(> #spot-description)",
  yourPresence: "#spot-draft-enrol-title",
  retry: "#spot-retry",
  catalog: "#catalog > .row > h1, #nav-catalog",
  refresh: "#catalog #refresh",
  discover: "#discover-tab",
  installed: "#installed-tab",
  share: "#topic-share, #spot-share",
  createSpot: "#quick-spot-title",
  spotName: "#anything-form > label",
  go: "#anything-form button",
  blankDraft: "#blank-spot"
};

const accessibleLabels = {
  openWebsite: "#oz-website-link",
  home: "#ozHome",
  version: "#app-version",
  destinations: "#modebar",
  liveViews: "#live-tabs",
  peopleViews: "#people-submenu",
  listMode: "#people-submenu .oz-peers-modes",
  catalogLanguage: "#catalog-language",
  openPeopleFilters: "#people-filter-open",
  closeSelector: "#persona-quick header button, #oz51-pin-dialog [data-close], #topic-share-dialog [data-close]",
  editPins: "#oz51-pin-edit",
  navigatorHome: "#navControls .nav-home",
  searchRoot: "#globalSearch",
  clearSearch: "#clearSearch",
  sortTopics: "#oz61-sort",
  sortSpots: ".oz54-spot-sort",
  navigatorAncestors: "#breadcrumbs",
  discoveryRange: "#spot-range",
  matchTopics: "#spot-topic-id",
  publicationPending: "#topic-pending, #spot-edit-pending, #spot-pending, #spot-configure-pending",
  leaveSpot: "#spot-withdraw",
  moreSpotActions: "#spot-more > summary",
  spotPeople: "#spot-people",
  spotSettings: "#spot-configure",
  peersRegion: "#peers",
  chatsRegion: "#chats",
  currentViewControls: "#context-dock",
  personaViewControls: "#persona-gamebar",
  personaExpressions: "#gamebar-expressions",
  topicActions: "#topic-actions",
  chatGamebar: "#chat-transmitter",
  close: "#quick-spot [data-close]"
};

const tooltips = {
  savedInterests: "#saved-shortcut",
  peopleFilters: "#people-filter-open",
  editPins: "#oz51-pin-edit",
  navigatorHome: "#navControls .nav-home",
  viewActiveTopics: "#nav-active",
  leaveSpot: "#spot-withdraw"
};

const placeholders = {
  searchTopics: "#globalSearch",
  opportunityPrompt: "#spot-description"
};

export function localizeClientShell(copy) {
  // Set only the authored label's direct text. Inputs, icons and their listeners stay intact.
  for (const [key, selector] of Object.entries(textLabels)) {
    for (const element of document.querySelectorAll(selector)) {
      const textNode = Array.from(element.childNodes).find(node => node.nodeType === Node.TEXT_NODE && node.nodeValue.trim());
      if (!textNode) continue;
      textNode.nodeValue = textNode.nodeValue.replace(/\S(?:[\s\S]*\S)?/, () => copy[key]);
      if (element.childElementCount === 0) element.lang = copy.__englishFallback?.includes(key) ? 'en' : copy.language;
    }
  }
  for (const label of document.querySelectorAll("#modebar > button > span, #oz-website-link > span")) label.dir = "auto";
  for (const [attribute, bindings] of [["aria-label", accessibleLabels], ["title", tooltips], ["placeholder", placeholders]]) {
    for (const [key, selector] of Object.entries(bindings)) {
      for (const element of document.querySelectorAll(selector)) element.setAttribute(attribute, copy[key]);
    }
  }
  // Only these authored static nodes are eligible; never scan or translate user text.
  const locale = String(copy.language || 'en').toLowerCase().split('-')[0];
  const extra = extraShellText[locale] || extraShellText.en;
  const bindings = {
    qualify: document.querySelector('#oz50-topic-qualify'),
    tuneParticipation: document.querySelector('#topic-tune'),
    publishSixth: document.querySelector('#spot-fine-label'),
    sloganStart: document.querySelector('#startup-slogan > strong'),
    sloganEnd: document.querySelector('#startup-slogan > strong > span'),
    workspaceOpens: document.querySelector('#startup-detail'),
    preparing: document.querySelector('#workspace-opening > strong'),
    localEnvironment: document.querySelector('#startup-local')?.previousElementSibling,
    languageCatalog: document.querySelector('#startup-catalog')?.previousElementSibling,
    location: document.querySelector('#startup-location')?.previousElementSibling,
    ozNetwork: document.querySelector('#startup-network')?.previousElementSibling,
    disclosureNote: document.querySelector('#persona-profile > p.oz-personas-note:nth-of-type(2)'),
    savedPrivacy: document.querySelector('#persona-private-count')?.closest('.oz-personas-card')?.querySelector(':scope > p.oz-personas-note'),
    badgePrivacy: document.querySelector('#persona-badges')?.closest('.oz-personas-card')?.querySelector(':scope > p.oz-personas-note'),
    connectionDiagnostics: document.querySelector('#personas details.oz-personas-technical > summary'),
    openDiagnostics: document.querySelector('#personas details.oz-personas-technical > button[data-go="#network"]'),
    networkConnection: document.querySelector('#network > summary')
  };
  for (const [key, element] of Object.entries(bindings)) {
    if (!element) continue;
    const textNode = Array.from(element.childNodes).find(node => node.nodeType === Node.TEXT_NODE && node.nodeValue.trim());
    if (!textNode) continue;
    textNode.nodeValue = textNode.nodeValue.replace(/\S(?:[\s\S]*\S)?/, () => extra[key]);
    element.dir = 'auto';
    if (!element.childElementCount) element.lang = locale;
  }
  // The original options derive their values from text. Pin their original
  // protocol values before changing labels, preserving the selected option.
  const scope = document.querySelector('#spot-scope');
  const choices = scope?.options;
  if (choices?.length === 2 && choices[0].value === 'PUBLIC' && choices[1].value === 'TOPIC') {
    for (const [index, value, label] of [[0, 'PUBLIC', extra.scopePublic], [1, 'TOPIC', extra.scopeTopic]]) {
      const option = choices[index];
      option.value = value;
      option.textContent = label;
      option.lang = locale;
    }
  }
}

/* OZ resource 095 */
