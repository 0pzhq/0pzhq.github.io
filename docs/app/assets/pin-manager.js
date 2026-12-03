import {runtime as ozRuntime, navigator} from "../_host/runtime.mjs";
import { aw as encodeGeoHash, at as cellSize, X as cellBounds } from "./index.js";
import { s as selectedLanguage } from "./preference.js";
import { widestPinPrecision } from "./pins.js";
import {hudUxText093} from "./hud-ux-copy-093.js";
const pinUx093=key=>hudUxText093(locale(),key);

const translatedLocales = ["he", "ru", "es", "pt", "hi", "ja", "ko", "zh"];
const translations = {
  "Approximate country area": ["אזור משוער במדינה", "Примерная область в стране", "Área aproximada del país", "Área aproximada do país", "देश का अनुमानित इलाका", "国のおおよそのエリア", "국가 내 대략적 지역", "国家大致区域"],
  "Discovery area": ["אזור גילוי", "Область поиска", "Área de descubrimiento", "Área de descoberta", "खोज का इलाका", "探索エリア", "탐색 지역", "发现区域"],
  "Finding approximate location…": ["מאתרים מיקום משוער…", "Поиск примерного местоположения…", "Buscando ubicación aproximada…", "Buscando localização aproximada…", "अनुमानित जगह खोज रहे हैं…", "おおよその位置を確認中…", "대략적인 위치를 찾는 중…", "正在查找大致位置…"],
  "Waiting for connection…": ["ממתינים לחיבור…", "Ожидание подключения…", "Esperando conexión…", "Aguardando conexão…", "कनेक्शन की प्रतीक्षा…", "接続を待っています…", "연결을 기다리는 중…", "正在等待连接…"],
  "Retry location": ["ניסיון נוסף לאיתור מיקום", "Повторить определение места", "Reintentar ubicación", "Tentar localização novamente", "जगह फिर खोजें", "位置情報を再確認", "위치 다시 확인", "重试定位"],
  "Location unavailable. Retry or choose on the map.": ["המיקום אינו זמין. נסו שוב או בחרו במפה.", "Место не определено. Повторите поиск или выберите на карте.", "Ubicación no disponible. Reintenta o elige en el mapa.", "Localização indisponível. Tente novamente ou escolha no mapa.", "जगह उपलब्ध नहीं है। फिर कोशिश करें या मानचित्र पर चुनें।", "位置情報を取得できません。再試行するか地図で選択してください。", "위치를 확인할 수 없습니다. 다시 시도하거나 지도에서 선택하세요.", "无法获取位置。请重试或在地图上选择。"],
  "Use city": ["בחירת העיר", "Выбрать город", "Usar ciudad", "Usar cidade", "शहर चुनें", "都市を選択", "도시 선택", "使用城市"],
  "Map tiles unavailable. You can still save this location or enter coordinates.": ["המפה אינה נטענת. עדיין אפשר לשמור את המיקום הזה או להזין קואורדינטות.", "Карта не загрузилась. Это место всё равно можно сохранить или ввести координаты.", "El mapa no carga. Aún puedes guardar esta ubicación o introducir coordenadas.", "O mapa não carregou. Você ainda pode salvar este local ou inserir coordenadas.", "मानचित्र लोड नहीं हुआ। आप यह जगह सहेज सकते हैं या निर्देशांक डाल सकते हैं।", "地図を読み込めません。この位置を保存するか座標を入力できます。", "지도 타일을 불러올 수 없습니다. 이 위치를 저장하거나 좌표를 입력할 수 있습니다.", "地图图块不可用。仍可保存此位置或输入坐标。"],
  "Approximate IP location": ["מיקום משוער לפי IP", "Примерное местоположение по IP", "Ubicación aproximada por IP", "Localização aproximada por IP", "IP से अनुमानित स्थान", "IPによるおおよその位置", "IP 기반 대략적 위치", "IP 估算位置"],
  "PINS": ["נעיצות", "Метки", "Pines", "Pins", "पिन", "ピン", "핀", "图钉"],
  "Add Pin": ["הוספת נעיצה", "Добавить метку", "Añadir Pin", "Adicionar Pin", "पिन जोड़ें", "ピンを追加", "핀 추가", "添加图钉"],
  "Edit Pin": ["עריכת נעיצה", "Изменить метку", "Editar Pin", "Editar Pin", "पिन संपादित करें", "ピンを編集", "핀 편집", "编辑图钉"],
  "Listen in enabled areas. Choose where to participate in each ENROL or Spot.": ["האזינו באזורים הפעילים. בכל הרשמה או ספוט בחרו היכן להשתתף.", "Слушайте активные области. Для каждого участия в теме или Спота выбирайте область отдельно.", "Escucha en las áreas activas. Elige dónde participar en cada tema o Spot.", "Escute nas áreas ativas. Escolha onde participar em cada tópico ou Spot.", "सक्रिय इलाकों की गतिविधि सुनें। हर विषय या स्पॉट में भाग लेने का इलाका चुनें।", "有効にしたエリアの情報を受信します。トピックやスポットごとに参加エリアを選べます。", "활성화한 지역의 소식을 받습니다. 주제나 스팟마다 참여할 지역을 선택하세요.", "接收已启用区域的消息。每次加入话题或地点时可选择参与区域。"],
  "Name": ["שם", "Название", "Nombre", "Nome", "नाम", "名前", "이름", "名称"],
  "Enabled": ["פעיל", "Включено", "Activo", "Ativo", "सक्रिय", "有効", "활성", "已启用"],
  "Device location": ["מיקום המכשיר", "Местоположение устройства", "Ubicación del dispositivo", "Localização do dispositivo", "डिवाइस की जगह", "端末の位置情報", "기기 위치", "设备位置"],
  "Manual area": ["אזור ידני", "Область задана вручную", "Área manual", "Área manual", "खुद चुना इलाका", "手動設定のエリア", "직접 지정한 지역", "手动设置的区域"],
  "Choose a location": ["בחרו מיקום", "Выберите местоположение", "Elige una ubicación", "Escolha um local", "जगह चुनें", "場所を選択", "위치를 선택하세요", "选择位置"],
  "Fixed center": ["מרכז קבוע", "Заданный центр", "Centro fijo", "Centro fixo", "तय केंद्र", "固定の中心点", "고정 중심점", "固定中心点"],
  "Paused": ["מושהה", "Приостановлено", "En pausa", "Pausado", "रुका हुआ", "一時停止中", "일시 정지", "已暂停"],
  "Finest area": ["רמת הפירוט המרבית", "Наименьшая область", "Nivel de detalle", "Nível de detalhe", "इलाके का सटीक स्तर", "エリアの細かさ", "지역 상세 수준", "区域精细程度"],
  "Region": ["מרחב", "Регион", "Región", "Região", "क्षेत्र", "地方", "권역", "大区"],
  "District": ["מחוז", "Район", "Distrito", "Distrito", "ज़िला", "地区", "구역", "地区"],
  "Local": ["אזור מקומי", "Местность", "Zona local", "Área local", "स्थानीय इलाका", "周辺", "인근", "周边"],
  "Neighborhood": ["שכונה", "Квартал", "Barrio", "Bairro", "पड़ोस", "近隣", "동네", "街区"],
  "Change location": ["שינוי מיקום", "Изменить местоположение", "Cambiar ubicación", "Alterar localização", "जगह बदलें", "位置情報を変更", "위치 변경", "更改位置"],
  "Place on map": ["בחירה במפה", "Выбрать на карте", "Marcar en el mapa", "Marcar no mapa", "मानचित्र पर पिन लगाएँ", "地図にピンを置く", "지도에 핀 놓기", "在地图上标记"],
  "OpenStreetMap loads the area you view.": ["OpenStreetMap טוען את האזור המוצג.", "OpenStreetMap загружает область, которую вы просматриваете.", "OpenStreetMap carga la zona que estás viendo.", "O OpenStreetMap carrega a área em exibição.", "OpenStreetMap वही इलाका लोड करता है जो आप देख रहे हैं।", "表示中のエリアをOpenStreetMapから読み込みます。", "보고 있는 지역을 OpenStreetMap에서 불러옵니다.", "OpenStreetMap 会加载当前查看的区域。"],
  "Tap the map to place the Pin.": ["לחצו על המפה כדי למקם את הנעיצה.", "Нажмите на карту, чтобы поставить метку.", "Toca el mapa para colocar el Pin.", "Toque no mapa para colocar o Pin.", "पिन लगाने के लिए मानचित्र पर टैप करें।", "地図をタップしてピンを置きます。", "지도를 눌러 핀을 놓으세요.", "点按地图放置图钉。"],
  "City shortcuts": ["קיצורי דרך לערים", "Быстрый переход к городу", "Ir a una ciudad", "Ir para uma cidade", "शहर खोजें", "都市へ移動", "도시로 이동", "跳转到城市"],
  "Go": ["מעבר", "Перейти", "Ir", "Ir", "जाएँ", "移動", "이동", "前往"],
  "Choose a city from the list.": ["בחרו עיר מהרשימה.", "Выберите город из списка.", "Elige una ciudad de la lista.", "Escolha uma cidade na lista.", "सूची से कोई शहर चुनें।", "一覧から都市を選択してください。", "목록에서 도시를 선택하세요.", "请从列表中选择城市。"],
  "Map unavailable. Enter coordinates below.": ["המפה אינה זמינה. הזינו קואורדינטות למטה.", "Карта недоступна. Введите координаты ниже.", "El mapa no está disponible. Introduce las coordenadas abajo.", "Mapa indisponível. Digite as coordenadas abaixo.", "मानचित्र उपलब्ध नहीं है। नीचे निर्देशांक डालें।", "地図を表示できません。下に座標を入力してください。", "지도를 불러올 수 없습니다. 아래에 좌표를 입력하세요.", "地图暂不可用。请在下方输入坐标。"],
  "Map center": ["מרכז המפה", "В центр карты", "Centro del mapa", "Centro do mapa", "मानचित्र का केंद्र", "地図の中心", "지도 중심", "地图中心"],
  "Zoom in": ["הגדלה", "Приблизить", "Acercar", "Aumentar zoom", "ज़ूम बढ़ाएँ", "拡大", "확대", "放大"],
  "Zoom out": ["הקטנה", "Отдалить", "Alejar", "Diminuir zoom", "ज़ूम घटाएँ", "縮小", "축소", "缩小"],
  "Coordinates": ["קואורדינטות", "Координаты", "Coordenadas", "Coordenadas", "निर्देशांक", "座標", "좌표", "坐标"],
  "Latitude": ["קו רוחב", "Широта", "Latitud", "Latitude", "अक्षांश", "緯度", "위도", "纬度"],
  "Longitude": ["קו אורך", "Долгота", "Longitud", "Longitude", "देशांतर", "経度", "경도", "经度"],
  "Choose a point on the map or enter valid coordinates.": ["בחרו נקודה במפה או הזינו קואורדינטות תקינות.", "Выберите точку на карте или введите корректные координаты.", "Elige un punto en el mapa o introduce coordenadas válidas.", "Escolha um ponto no mapa ou digite coordenadas válidas.", "मानचित्र पर बिंदु चुनें या सही निर्देशांक डालें।", "地図で地点を選ぶか、有効な座標を入力してください。", "지도에서 지점을 고르거나 올바른 좌표를 입력하세요.", "请在地图上选择一个点，或输入有效坐标。"],
  "Save": ["שמירה", "Сохранить", "Guardar", "Salvar", "सहेजें", "保存", "저장", "保存"],
  "Cancel": ["ביטול", "Отмена", "Cancelar", "Cancelar", "रद्द करें", "キャンセル", "취소", "取消"],
  "Remove": ["הסרה", "Удалить", "Quitar", "Remover", "हटाएँ", "削除", "삭제", "移除"],
  "Remove Pin? Linked enrolments and Spots will stop using this area.": ["להסיר את הנעיצה? ההרשמות והספוטים המשויכים יפסיקו להשתמש באזור זה.", "Удалить метку? Связанные участия в темах и Споты больше не будут использовать эту область.", "¿Quitar el Pin? Los temas y Spots vinculados dejarán de usar esta área.", "Remover o Pin? Tópicos e Spots vinculados deixarão de usar esta área.", "पिन हटाएँ? इससे जुड़े विषय और स्पॉट इस इलाके का इस्तेमाल बंद कर देंगे।", "ピンを削除しますか？関連するトピックへの参加やスポットで、このエリアは使われなくなります。", "핀을 삭제할까요? 연결된 주제 참여와 스팟에서는 이 지역을 더 이상 사용하지 않습니다.", "移除此图钉？关联的话题参与记录和地点将停止使用此区域。"],
  "Save failed. Check the Pin and try again.": ["השמירה נכשלה. בדקו את הנעיצה ונסו שוב.", "Не удалось сохранить. Проверьте метку и повторите попытку.", "No se pudo guardar. Revisa el Pin e inténtalo de nuevo.", "Não foi possível salvar. Confira o Pin e tente novamente.", "सहेज नहीं सके। पिन की जाँच करके फिर कोशिश करें।", "保存できませんでした。ピンを確認してもう一度お試しください。", "저장하지 못했습니다. 핀을 확인한 뒤 다시 시도하세요.", "保存失败。请检查图钉后重试。"],
  "Device and manual location": ["מיקום המכשיר או מיקום ידני", "Геопозиция устройства и ручной ввод", "Ubicación automática o manual", "Localização automática ou manual", "डिवाइस की जगह या खुद चुनें", "端末の位置情報と手動設定", "기기 위치 및 수동 설정", "设备位置与手动定位"],
  "Use device location": ["שימוש במיקום המכשיר", "Использовать геопозицию устройства", "Usar ubicación del dispositivo", "Usar localização do dispositivo", "डिवाइस की जगह इस्तेमाल करें", "端末の位置情報を使う", "기기 위치 사용", "使用设备位置"],
  "Refresh device location": ["רענון מיקום המכשיר", "Обновить геопозицию", "Actualizar ubicación", "Atualizar localização", "डिवाइस की जगह अपडेट करें", "端末の位置情報を更新", "기기 위치 새로고침", "刷新设备位置"],
  "Locating…": ["המיקום באיתור…", "Определение местоположения…", "Buscando ubicación…", "Buscando localização…", "जगह ढूँढ रहे हैं…", "位置情報を取得中…", "위치를 확인하는 중…", "正在定位…"],
  "Clear area": ["ניקוי האזור", "Очистить область", "Borrar área", "Limpar área", "इलाका हटाएँ", "エリアを解除", "지역 지우기", "清除区域"],
  "Cancel location request": ["ביטול בקשת המיקום", "Отменить запрос геопозиции", "Cancelar búsqueda de ubicación", "Cancelar busca de localização", "जगह का अनुरोध रद्द करें", "位置情報の取得を中止", "위치 요청 취소", "取消定位请求"],
  "Precise device coordinates stay on this device. OZ uses an approximate area.": ["הקואורדינטות המדויקות נשארות במכשיר. OZ משתמש באזור משוער.", "Точные координаты остаются на устройстве. OZ использует приблизительную область.", "Las coordenadas exactas quedan en el dispositivo. OZ usa un área aproximada.", "As coordenadas exatas ficam no dispositivo. O OZ usa uma área aproximada.", "सटीक निर्देशांक इस डिवाइस पर ही रहते हैं। OZ केवल अनुमानित इलाका इस्तेमाल करता है।", "正確な座標は端末に残ります。OZはおおよそのエリアを使います。", "정확한 좌표는 기기에만 남습니다. OZ는 대략적인 지역만 사용합니다.", "精确坐标仅保留在本设备上。OZ 使用大致区域。"],
  "Advanced": ["מתקדם", "Дополнительно", "Opciones avanzadas", "Avançado", "अतिरिक्त विकल्प", "詳細設定", "고급 설정", "高级设置"],
  "GeoHash prefix": ["קידומת GeoHash", "Префикс GeoHash", "Prefijo GeoHash", "Prefixo GeoHash", "GeoHash का उपसर्ग", "GeoHashの先頭文字", "GeoHash 접두사", "GeoHash 前缀"],
  "Set area manually": ["הגדרה ידנית", "Задать вручную", "Definir área manualmente", "Definir área manualmente", "इलाका खुद तय करें", "エリアを手動設定", "지역 직접 설정", "手动设置区域"],
  "Use one to six valid GeoHash characters.": ["הזינו בין תו אחד לשישה תווי GeoHash תקינים.", "Введите от одного до шести допустимых символов GeoHash.", "Introduce de uno a seis caracteres GeoHash válidos.", "Insira de um a seis caracteres GeoHash válidos.", "एक से छह मान्य GeoHash वर्ण डालें।", "有効なGeoHash文字を1〜6文字入力してください。", "올바른 GeoHash 문자를 1~6자 입력하세요.", "请输入一到六个有效的 GeoHash 字符。"],
  "Use at least three characters for geographic routes.": ["דרושים לפחות שלושה תווים להאזנה באזור.", "Для географических каналов нужно не менее трёх символов.", "Usa al menos tres caracteres para las rutas geográficas.", "Use pelo menos três caracteres para as rotas geográficas.", "भौगोलिक रूट के लिए कम से कम तीन वर्ण डालें।", "地理ルートには3文字以上が必要です。", "지역 경로에는 문자가 세 자 이상 필요합니다.", "地理路由至少需要三个字符。"],
  "Copy": ["העתקה", "Копировать", "Copiar", "Copiar", "कॉपी करें", "コピー", "복사", "复制"],
  "Copied": ["הועתק", "Скопировано", "Copiado", "Copiado", "कॉपी हो गया", "コピーしました", "복사했습니다", "已复制"],
  "Use your browser’s copy command.": ["השתמשו בפקודת ההעתקה בדפדפן.", "Используйте команду копирования браузера.", "Usa la opción de copiar del navegador.", "Use a opção de copiar do navegador.", "ब्राउज़र के कॉपी विकल्प का इस्तेमाल करें।", "ブラウザーのコピー機能を使ってください。", "브라우저의 복사 기능을 사용하세요.", "请使用浏览器的复制命令。"],
  "Updated": ["עודכן", "Обновлено", "Actualizado", "Atualizado", "अपडेट का समय", "更新日時", "업데이트", "更新时间"],
  "Approximate cell": ["תא משוער", "Примерный размер ячейки", "Celda aproximada", "Célula aproximada", "सेल का अनुमानित आकार", "セルのおおよその大きさ", "대략적인 셀 크기", "网格大致范围"],
  "Spans multiple cells": ["הדיוק משתרע על פני כמה תאים", "Погрешность охватывает несколько ячеек", "Abarca varias celdas", "Abrange várias células", "कई सेल में फैला है", "複数のセルにまたがっています", "여러 셀에 걸쳐 있습니다", "跨越多个网格"],
  "Location is stale. Refresh to update.": ["המיקום התיישן. רעננו כדי לעדכן.", "Местоположение устарело. Обновите его.", "La ubicación ya no está al día. Actualízala.", "A localização está desatualizada. Atualize para continuar.", "जगह की जानकारी पुरानी है। इसे अपडेट करें।", "位置情報が古くなっています。更新してください。", "이전 위치 정보입니다. 새로 확인하세요.", "位置信息已过期。请刷新。"],
  "Permission denied. You can choose a manual area.": ["הגישה למיקום נדחתה. ניתן לבחור אזור ידנית.", "Доступ к геопозиции запрещён. Можно задать область вручную.", "Se denegó el acceso a la ubicación. Puedes elegir un área manualmente.", "O acesso à localização foi negado. Você pode escolher uma área manualmente.", "जगह की अनुमति नहीं मिली। आप इलाका खुद चुन सकते हैं।", "位置情報の利用が許可されていません。エリアは手動で選べます。", "위치 권한이 거부되었습니다. 지역을 직접 지정할 수 있습니다.", "定位权限被拒绝。你可以手动选择区域。"],
  "Location unavailable. Try again or set a manual area.": ["המיקום אינו זמין. נסו שוב או הגדירו אזור ידנית.", "Геопозиция недоступна. Повторите попытку или задайте область вручную.", "Ubicación no disponible. Inténtalo de nuevo o elige un área manualmente.", "Localização indisponível. Tente de novo ou defina a área manualmente.", "जगह उपलब्ध नहीं है। फिर कोशिश करें या इलाका खुद चुनें।", "位置情報を取得できません。再試行するか、エリアを手動で設定してください。", "위치를 확인할 수 없습니다. 다시 시도하거나 지역을 직접 지정하세요.", "无法获取位置。请重试或手动设置区域。"],
  "Device location requires HTTPS.": ["לקבלת מיקום המכשיר דרוש HTTPS.", "Для определения геопозиции требуется HTTPS.", "La ubicación del dispositivo requiere HTTPS.", "A localização do dispositivo exige HTTPS.", "डिवाइस की जगह के लिए HTTPS ज़रूरी है।", "端末の位置情報を取得するにはHTTPSが必要です。", "기기 위치를 사용하려면 HTTPS가 필요합니다.", "获取设备位置需要 HTTPS。"],
  "Location request timed out.": ["תם הזמן לבקשת המיקום.", "Истекло время ожидания геопозиции.", "Se agotó el tiempo para obtener la ubicación.", "A busca pela localização excedeu o tempo limite.", "जगह का अनुरोध समय सीमा पार कर गया।", "位置情報の取得がタイムアウトしました。", "위치 요청 시간이 초과되었습니다.", "定位请求超时。"],
  "Dismiss the previous location request, then retry.": ["סגרו את בקשת המיקום הקודמת ונסו שוב.", "Закройте предыдущий запрос геопозиции и повторите попытку.", "Cierra la solicitud anterior de ubicación y vuelve a intentarlo.", "Feche a solicitação anterior de localização e tente novamente.", "पिछला जगह अनुरोध बंद करें, फिर कोशिश करें।", "前の位置情報リクエストを閉じてから再試行してください。", "이전 위치 요청을 닫고 다시 시도하세요.", "请关闭上一次定位请求后重试。"],
  "Geographic subscriptions": ["מינויים גאוגרפיים", "Географические подписки", "Suscripciones geográficas", "Assinaturas geográficas", "भौगोलिक सदस्यताएँ", "エリアの購読", "지역 구독", "区域订阅"],
  "Waiting for geographic subscriptions.": ["בהמתנה למינויים הגאוגרפיים.", "Ожидание географических подписок.", "Esperando las suscripciones geográficas.", "Aguardando assinaturas geográficas.", "भौगोलिक सदस्यताओं की प्रतीक्षा है।", "エリアの購読を待っています。", "지역 구독을 기다리는 중입니다.", "正在等待区域订阅。"],
  "No enabled Pin has a current area.": ["אין נעיצה פעילה עם אזור עדכני.", "У включённых меток нет текущей области.", "Ningún Pin activo tiene un área actual.", "Nenhum Pin ativo tem uma área atual.", "किसी सक्रिय पिन के लिए अभी कोई इलाका तय नहीं है।", "有効なピンに現在のエリアがありません。", "활성 핀에 지정된 현재 지역이 없습니다.", "已启用的图钉都没有当前区域。"],
  "Waiting": ["בהמתנה", "Ожидание", "En espera", "Aguardando", "प्रतीक्षा में", "待機中", "대기 중", "等待中"],
  "km": ["ק״מ", "км", "km", "km", "किमी", "km", "km", "公里"],
  "Close": ["סגירה", "Закрыть", "Cerrar", "Fechar", "बंद करें", "閉じる", "닫기", "关闭"],
};
// Additional locale strings; original editions retain their existing dictionaries.
const europeanTranslations = {
  "de": {
    "Approximate country area": "Ungefähres Landesgebiet",
    "Discovery area": "Entdeckungsgebiet",
    "Finding approximate location…": "Ungefährer Standort wird ermittelt…",
    "Waiting for connection…": "Warten auf Verbindung…",
    "Retry location": "Standort erneut ermitteln",
    "Location unavailable. Retry or choose on the map.": "Standort nicht verfügbar. Erneut versuchen oder auf der Karte auswählen.",
    "Use city": "Stadt verwenden",
    "Map tiles unavailable. You can still save this location or enter coordinates.": "Kartenkacheln nicht verfügbar. Du kannst diesen Standort dennoch speichern oder Koordinaten eingeben.",
    "Approximate IP location": "Ungefährer IP-Standort",
    "PINS": "PINS",
    "Add Pin": "Pin hinzufügen",
    "Edit Pin": "Pin bearbeiten",
    "Listen in enabled areas. Choose where to participate in each ENROL or Spot.": "Empfange Informationen in aktivierten Gebieten. Wähle für jede ENROL oder jeden Spot, wo du teilnimmst.",
    "Name": "Name",
    "Enabled": "Aktiviert",
    "Device location": "Gerätestandort",
    "Manual area": "Manuell gewähltes Gebiet",
    "Choose a location": "Standort auswählen",
    "Fixed center": "Fester Mittelpunkt",
    "Paused": "Pausiert",
    "Finest area": "Kleinstes Gebiet",
    "Region": "Region",
    "District": "Bezirk",
    "Local": "Lokal",
    "Neighborhood": "Nachbarschaft",
    "Change location": "Standort ändern",
    "Place on map": "Auf der Karte platzieren",
    "OpenStreetMap loads the area you view.": "OpenStreetMap lädt das angezeigte Gebiet.",
    "Tap the map to place the Pin.": "Tippe auf die Karte, um den Pin zu setzen.",
    "City shortcuts": "Städteauswahl",
    "Go": "Los",
    "Choose a city from the list.": "Wähle eine Stadt aus der Liste.",
    "Map unavailable. Enter coordinates below.": "Karte nicht verfügbar. Gib unten Koordinaten ein.",
    "Map center": "Kartenmitte",
    "Zoom in": "Vergrößern",
    "Zoom out": "Verkleinern",
    "Coordinates": "Koordinaten",
    "Latitude": "Breitengrad",
    "Longitude": "Längengrad",
    "Choose a point on the map or enter valid coordinates.": "Wähle einen Punkt auf der Karte oder gib gültige Koordinaten ein.",
    "Save": "Speichern",
    "Cancel": "Abbrechen",
    "Remove": "Entfernen",
    "Remove Pin? Linked enrolments and Spots will stop using this area.": "Pin entfernen? Verknüpfte Anmeldungen und Spots verwenden dieses Gebiet dann nicht mehr.",
    "Save failed. Check the Pin and try again.": "Speichern fehlgeschlagen. Prüfe den Pin und versuche es erneut.",
    "Device and manual location": "Gerätestandort und manuell gewählter Standort",
    "Use device location": "Gerätestandort verwenden",
    "Refresh device location": "Gerätestandort aktualisieren",
    "Locating…": "Standort wird ermittelt…",
    "Clear area": "Gebiet löschen",
    "Cancel location request": "Standortanfrage abbrechen",
    "Precise device coordinates stay on this device. OZ uses an approximate area.": "Genaue Gerätekoordinaten bleiben auf diesem Gerät. OZ verwendet ein ungefähres Gebiet.",
    "Advanced": "Erweitert",
    "GeoHash prefix": "GeoHash-Präfix",
    "Set area manually": "Gebiet manuell festlegen",
    "Use one to six valid GeoHash characters.": "Verwende ein bis sechs gültige GeoHash-Zeichen.",
    "Use at least three characters for geographic routes.": "Verwende mindestens drei Zeichen für geografische Routen.",
    "Copy": "Kopieren",
    "Copied": "Kopiert",
    "Use your browser’s copy command.": "Verwende den Kopierbefehl deines Browsers.",
    "Updated": "Aktualisiert",
    "Approximate cell": "Ungefähre Zelle",
    "Spans multiple cells": "Erstreckt sich über mehrere Zellen",
    "Location is stale. Refresh to update.": "Der Standort ist veraltet. Aktualisiere ihn.",
    "Permission denied. You can choose a manual area.": "Berechtigung verweigert. Du kannst ein Gebiet manuell wählen.",
    "Location unavailable. Try again or set a manual area.": "Standort nicht verfügbar. Versuche es erneut oder lege ein Gebiet manuell fest.",
    "Device location requires HTTPS.": "Für den Gerätestandort ist HTTPS erforderlich.",
    "Location request timed out.": "Die Standortanfrage hat zu lange gedauert.",
    "Dismiss the previous location request, then retry.": "Schließe die vorherige Standortanfrage und versuche es erneut.",
    "Geographic subscriptions": "Geografische Abonnements",
    "Waiting for geographic subscriptions.": "Warten auf geografische Abonnements.",
    "No enabled Pin has a current area.": "Kein aktivierter Pin hat ein aktuelles Gebiet.",
    "Waiting": "Warten",
    "km": "km",
    "Close": "Schließen",
    "Provisional IP location": "Vorläufiger IP-Standort",
    "Country sources disagree; using an approximate country area.": "Länderquellen widersprechen sich; ein ungefähres Landesgebiet wird verwendet.",
    "Different country estimate received; saved discovery area preserved.": "Eine andere Länderschätzung wurde empfangen; das gespeicherte Entdeckungsgebiet bleibt erhalten.",
    "Country estimate is provisional.": "Die Länderschätzung ist vorläufig.",
    "Location refresh failed. Retry or choose on the map.": "Standortaktualisierung fehlgeschlagen. Versuche es erneut oder wähle auf der Karte."
  },
  "fr": {
    "Approximate country area": "Zone approximative du pays",
    "Discovery area": "Zone de découverte",
    "Finding approximate location…": "Recherche de la position approximative…",
    "Waiting for connection…": "En attente de connexion…",
    "Retry location": "Réessayer la localisation",
    "Location unavailable. Retry or choose on the map.": "Position indisponible. Réessayez ou choisissez sur la carte.",
    "Use city": "Utiliser cette ville",
    "Map tiles unavailable. You can still save this location or enter coordinates.": "Les tuiles de la carte sont indisponibles. Vous pouvez enregistrer cette position ou saisir des coordonnées.",
    "Approximate IP location": "Position IP approximative",
    "PINS": "PINS",
    "Add Pin": "Ajouter un Pin",
    "Edit Pin": "Modifier le Pin",
    "Listen in enabled areas. Choose where to participate in each ENROL or Spot.": "Écoutez dans les zones activées. Choisissez où participer pour chaque ENROL ou Spot.",
    "Name": "Nom",
    "Enabled": "Activé",
    "Device location": "Position de l’appareil",
    "Manual area": "Zone manuelle",
    "Choose a location": "Choisir une position",
    "Fixed center": "Centre fixe",
    "Paused": "En pause",
    "Finest area": "Zone la plus précise",
    "Region": "Région",
    "District": "District",
    "Local": "Local",
    "Neighborhood": "Quartier",
    "Change location": "Changer de position",
    "Place on map": "Placer sur la carte",
    "OpenStreetMap loads the area you view.": "OpenStreetMap charge la zone affichée.",
    "Tap the map to place the Pin.": "Touchez la carte pour placer le Pin.",
    "City shortcuts": "Raccourcis vers les villes",
    "Go": "Aller",
    "Choose a city from the list.": "Choisissez une ville dans la liste.",
    "Map unavailable. Enter coordinates below.": "Carte indisponible. Saisissez les coordonnées ci-dessous.",
    "Map center": "Centre de la carte",
    "Zoom in": "Zoom avant",
    "Zoom out": "Zoom arrière",
    "Coordinates": "Coordonnées",
    "Latitude": "Latitude",
    "Longitude": "Longitude",
    "Choose a point on the map or enter valid coordinates.": "Choisissez un point sur la carte ou saisissez des coordonnées valides.",
    "Save": "Enregistrer",
    "Cancel": "Annuler",
    "Remove": "Retirer",
    "Remove Pin? Linked enrolments and Spots will stop using this area.": "Retirer le Pin ? Les inscriptions et Spots associés n’utiliseront plus cette zone.",
    "Save failed. Check the Pin and try again.": "Échec de l’enregistrement. Vérifiez le Pin et réessayez.",
    "Device and manual location": "Position de l’appareil et position manuelle",
    "Use device location": "Utiliser la position de l’appareil",
    "Refresh device location": "Actualiser la position de l’appareil",
    "Locating…": "Localisation en cours…",
    "Clear area": "Effacer la zone",
    "Cancel location request": "Annuler la demande de localisation",
    "Precise device coordinates stay on this device. OZ uses an approximate area.": "Les coordonnées précises restent sur cet appareil. OZ utilise une zone approximative.",
    "Advanced": "Avancé",
    "GeoHash prefix": "Préfixe GeoHash",
    "Set area manually": "Définir la zone manuellement",
    "Use one to six valid GeoHash characters.": "Utilisez un à six caractères GeoHash valides.",
    "Use at least three characters for geographic routes.": "Utilisez au moins trois caractères pour les routes géographiques.",
    "Copy": "Copier",
    "Copied": "Copié",
    "Use your browser’s copy command.": "Utilisez la commande de copie de votre navigateur.",
    "Updated": "Mis à jour",
    "Approximate cell": "Cellule approximative",
    "Spans multiple cells": "Couvre plusieurs cellules",
    "Location is stale. Refresh to update.": "La position n’est plus à jour. Actualisez-la.",
    "Permission denied. You can choose a manual area.": "Autorisation refusée. Vous pouvez choisir une zone manuellement.",
    "Location unavailable. Try again or set a manual area.": "Position indisponible. Réessayez ou définissez une zone manuellement.",
    "Device location requires HTTPS.": "La position de l’appareil nécessite HTTPS.",
    "Location request timed out.": "La demande de localisation a expiré.",
    "Dismiss the previous location request, then retry.": "Fermez la demande de localisation précédente, puis réessayez.",
    "Geographic subscriptions": "Abonnements géographiques",
    "Waiting for geographic subscriptions.": "En attente des abonnements géographiques.",
    "No enabled Pin has a current area.": "Aucun Pin activé n’a de zone actuelle.",
    "Waiting": "En attente",
    "km": "km",
    "Close": "Fermer",
    "Provisional IP location": "Position IP provisoire",
    "Country sources disagree; using an approximate country area.": "Les sources de pays divergent ; une zone approximative du pays est utilisée.",
    "Different country estimate received; saved discovery area preserved.": "Une autre estimation du pays a été reçue ; la zone de découverte enregistrée est conservée.",
    "Country estimate is provisional.": "L’estimation du pays est provisoire.",
    "Location refresh failed. Retry or choose on the map.": "Échec de l’actualisation de la position. Réessayez ou choisissez sur la carte."
  },
  "it": {
    "Approximate country area": "Area approssimativa del Paese",
    "Discovery area": "Area di scoperta",
    "Finding approximate location…": "Ricerca della posizione approssimativa…",
    "Waiting for connection…": "In attesa di connessione…",
    "Retry location": "Riprova a localizzare",
    "Location unavailable. Retry or choose on the map.": "Posizione non disponibile. Riprova o scegli sulla mappa.",
    "Use city": "Usa città",
    "Map tiles unavailable. You can still save this location or enter coordinates.": "Le sezioni della mappa non sono disponibili. Puoi comunque salvare questa posizione o inserire le coordinate.",
    "Approximate IP location": "Posizione IP approssimativa",
    "PINS": "PIN",
    "Add Pin": "Aggiungi Pin",
    "Edit Pin": "Modifica Pin",
    "Listen in enabled areas. Choose where to participate in each ENROL or Spot.": "Ascolta nelle aree abilitate. Scegli dove partecipare per ogni ENROL o Spot.",
    "Name": "Nome",
    "Enabled": "Abilitato",
    "Device location": "Posizione del dispositivo",
    "Manual area": "Area manuale",
    "Choose a location": "Scegli una posizione",
    "Fixed center": "Centro fisso",
    "Paused": "In pausa",
    "Finest area": "Area più precisa",
    "Region": "Regione",
    "District": "Distretto",
    "Local": "Locale",
    "Neighborhood": "Quartiere",
    "Change location": "Cambia posizione",
    "Place on map": "Posiziona sulla mappa",
    "OpenStreetMap loads the area you view.": "OpenStreetMap carica l’area visualizzata.",
    "Tap the map to place the Pin.": "Tocca la mappa per posizionare il Pin.",
    "City shortcuts": "Scorciatoie città",
    "Go": "Vai",
    "Choose a city from the list.": "Scegli una città dall’elenco.",
    "Map unavailable. Enter coordinates below.": "Mappa non disponibile. Inserisci le coordinate qui sotto.",
    "Map center": "Centro della mappa",
    "Zoom in": "Ingrandisci",
    "Zoom out": "Riduci",
    "Coordinates": "Coordinate",
    "Latitude": "Latitudine",
    "Longitude": "Longitudine",
    "Choose a point on the map or enter valid coordinates.": "Scegli un punto sulla mappa o inserisci coordinate valide.",
    "Save": "Salva",
    "Cancel": "Annulla",
    "Remove": "Rimuovi",
    "Remove Pin? Linked enrolments and Spots will stop using this area.": "Rimuovere il Pin? Le iscrizioni e gli Spot collegati non useranno più quest’area.",
    "Save failed. Check the Pin and try again.": "Salvataggio non riuscito. Controlla il Pin e riprova.",
    "Device and manual location": "Posizione del dispositivo e manuale",
    "Use device location": "Usa la posizione del dispositivo",
    "Refresh device location": "Aggiorna la posizione del dispositivo",
    "Locating…": "Localizzazione in corso…",
    "Clear area": "Cancella area",
    "Cancel location request": "Annulla richiesta di posizione",
    "Precise device coordinates stay on this device. OZ uses an approximate area.": "Le coordinate precise restano su questo dispositivo. OZ usa un’area approssimativa.",
    "Advanced": "Avanzate",
    "GeoHash prefix": "Prefisso GeoHash",
    "Set area manually": "Imposta area manualmente",
    "Use one to six valid GeoHash characters.": "Usa da uno a sei caratteri GeoHash validi.",
    "Use at least three characters for geographic routes.": "Usa almeno tre caratteri per le rotte geografiche.",
    "Copy": "Copia",
    "Copied": "Copiato",
    "Use your browser’s copy command.": "Usa il comando Copia del browser.",
    "Updated": "Aggiornato",
    "Approximate cell": "Cella approssimativa",
    "Spans multiple cells": "Si estende su più celle",
    "Location is stale. Refresh to update.": "La posizione non è aggiornata. Aggiornala.",
    "Permission denied. You can choose a manual area.": "Autorizzazione negata. Puoi scegliere un’area manualmente.",
    "Location unavailable. Try again or set a manual area.": "Posizione non disponibile. Riprova o imposta un’area manualmente.",
    "Device location requires HTTPS.": "La posizione del dispositivo richiede HTTPS.",
    "Location request timed out.": "La richiesta di posizione è scaduta.",
    "Dismiss the previous location request, then retry.": "Chiudi la richiesta di posizione precedente, poi riprova.",
    "Geographic subscriptions": "Abbonamenti geografici",
    "Waiting for geographic subscriptions.": "In attesa degli abbonamenti geografici.",
    "No enabled Pin has a current area.": "Nessun Pin abilitato ha un’area attuale.",
    "Waiting": "In attesa",
    "km": "km",
    "Close": "Chiudi",
    "Provisional IP location": "Posizione IP provvisoria",
    "Country sources disagree; using an approximate country area.": "Le fonti sul Paese non concordano; viene usata un’area approssimativa del Paese.",
    "Different country estimate received; saved discovery area preserved.": "È stata ricevuta una diversa stima del Paese; l’area di scoperta salvata viene mantenuta.",
    "Country estimate is provisional.": "La stima del Paese è provvisoria.",
    "Location refresh failed. Retry or choose on the map.": "Aggiornamento della posizione non riuscito. Riprova o scegli sulla mappa."
  },
  "pl": {
    "Approximate country area": "Przybliżony obszar kraju",
    "Discovery area": "Obszar odkrywania",
    "Finding approximate location…": "Ustalanie przybliżonej lokalizacji…",
    "Waiting for connection…": "Oczekiwanie na połączenie…",
    "Retry location": "Ponów ustalanie lokalizacji",
    "Location unavailable. Retry or choose on the map.": "Lokalizacja niedostępna. Spróbuj ponownie lub wybierz ją na mapie.",
    "Use city": "Użyj miasta",
    "Map tiles unavailable. You can still save this location or enter coordinates.": "Fragmenty mapy są niedostępne. Nadal możesz zapisać lokalizację lub wpisać współrzędne.",
    "Approximate IP location": "Przybliżona lokalizacja IP",
    "PINS": "PINY",
    "Add Pin": "Dodaj Pin",
    "Edit Pin": "Edytuj Pin",
    "Listen in enabled areas. Choose where to participate in each ENROL or Spot.": "Nasłuchuj w aktywnych obszarach. Wybierz miejsce uczestnictwa dla każdego ENROL lub Spotu.",
    "Name": "Nazwa",
    "Enabled": "Włączony",
    "Device location": "Lokalizacja urządzenia",
    "Manual area": "Obszar ustawiony ręcznie",
    "Choose a location": "Wybierz lokalizację",
    "Fixed center": "Stały punkt centralny",
    "Paused": "Wstrzymano",
    "Finest area": "Najdokładniejszy obszar",
    "Region": "Region",
    "District": "Okręg",
    "Local": "Lokalny",
    "Neighborhood": "Okolica",
    "Change location": "Zmień lokalizację",
    "Place on map": "Umieść na mapie",
    "OpenStreetMap loads the area you view.": "OpenStreetMap ładuje wyświetlany obszar.",
    "Tap the map to place the Pin.": "Dotknij mapy, aby umieścić Pin.",
    "City shortcuts": "Skróty do miast",
    "Go": "Przejdź",
    "Choose a city from the list.": "Wybierz miasto z listy.",
    "Map unavailable. Enter coordinates below.": "Mapa niedostępna. Wpisz współrzędne poniżej.",
    "Map center": "Środek mapy",
    "Zoom in": "Powiększ",
    "Zoom out": "Pomniejsz",
    "Coordinates": "Współrzędne",
    "Latitude": "Szerokość geograficzna",
    "Longitude": "Długość geograficzna",
    "Choose a point on the map or enter valid coordinates.": "Wybierz punkt na mapie lub wpisz prawidłowe współrzędne.",
    "Save": "Zapisz",
    "Cancel": "Anuluj",
    "Remove": "Usuń",
    "Remove Pin? Linked enrolments and Spots will stop using this area.": "Usunąć Pin? Powiązane zapisy i Spoty przestaną korzystać z tego obszaru.",
    "Save failed. Check the Pin and try again.": "Nie udało się zapisać. Sprawdź Pin i spróbuj ponownie.",
    "Device and manual location": "Lokalizacja urządzenia i ręczna",
    "Use device location": "Użyj lokalizacji urządzenia",
    "Refresh device location": "Odśwież lokalizację urządzenia",
    "Locating…": "Ustalanie lokalizacji…",
    "Clear area": "Wyczyść obszar",
    "Cancel location request": "Anuluj żądanie lokalizacji",
    "Precise device coordinates stay on this device. OZ uses an approximate area.": "Dokładne współrzędne pozostają na tym urządzeniu. OZ używa przybliżonego obszaru.",
    "Advanced": "Zaawansowane",
    "GeoHash prefix": "Prefiks GeoHash",
    "Set area manually": "Ustaw obszar ręcznie",
    "Use one to six valid GeoHash characters.": "Użyj od jednego do sześciu prawidłowych znaków GeoHash.",
    "Use at least three characters for geographic routes.": "Dla tras geograficznych użyj co najmniej trzech znaków.",
    "Copy": "Kopiuj",
    "Copied": "Skopiowano",
    "Use your browser’s copy command.": "Użyj polecenia kopiowania w przeglądarce.",
    "Updated": "Zaktualizowano",
    "Approximate cell": "Przybliżona komórka",
    "Spans multiple cells": "Obejmuje wiele komórek",
    "Location is stale. Refresh to update.": "Lokalizacja jest nieaktualna. Odśwież ją.",
    "Permission denied. You can choose a manual area.": "Odmówiono dostępu. Możesz wybrać obszar ręcznie.",
    "Location unavailable. Try again or set a manual area.": "Lokalizacja niedostępna. Spróbuj ponownie lub ustaw obszar ręcznie.",
    "Device location requires HTTPS.": "Lokalizacja urządzenia wymaga HTTPS.",
    "Location request timed out.": "Przekroczono czas żądania lokalizacji.",
    "Dismiss the previous location request, then retry.": "Zamknij poprzednie żądanie lokalizacji i spróbuj ponownie.",
    "Geographic subscriptions": "Subskrypcje geograficzne",
    "Waiting for geographic subscriptions.": "Oczekiwanie na subskrypcje geograficzne.",
    "No enabled Pin has a current area.": "Żaden włączony Pin nie ma aktualnego obszaru.",
    "Waiting": "Oczekiwanie",
    "km": "km",
    "Close": "Zamknij",
    "Provisional IP location": "Tymczasowa lokalizacja IP",
    "Country sources disagree; using an approximate country area.": "Źródła kraju są niezgodne; używany jest przybliżony obszar kraju.",
    "Different country estimate received; saved discovery area preserved.": "Otrzymano inne oszacowanie kraju; zapisany obszar odkrywania pozostaje bez zmian.",
    "Country estimate is provisional.": "Oszacowanie kraju jest tymczasowe.",
    "Location refresh failed. Retry or choose on the map.": "Nie udało się odświeżyć lokalizacji. Spróbuj ponownie lub wybierz na mapie."
  },
  "uk": {
    "Approximate country area": "Приблизна область країни",
    "Discovery area": "Область пошуку",
    "Finding approximate location…": "Визначення приблизного місця…",
    "Waiting for connection…": "Очікування з’єднання…",
    "Retry location": "Повторити визначення місця",
    "Location unavailable. Retry or choose on the map.": "Місцезнаходження недоступне. Спробуйте ще раз або виберіть на мапі.",
    "Use city": "Вибрати місто",
    "Map tiles unavailable. You can still save this location or enter coordinates.": "Фрагменти мапи недоступні. Ви можете зберегти це місце або ввести координати.",
    "Approximate IP location": "Приблизне місце за IP",
    "PINS": "ПІНИ",
    "Add Pin": "Додати пін",
    "Edit Pin": "Редагувати пін",
    "Listen in enabled areas. Choose where to participate in each ENROL or Spot.": "Прослуховуйте ввімкнені області. Виберіть місце участі для кожного ENROL або Spot.",
    "Name": "Назва",
    "Enabled": "Увімкнено",
    "Device location": "Місцезнаходження пристрою",
    "Manual area": "Область вручну",
    "Choose a location": "Виберіть місце",
    "Fixed center": "Фіксований центр",
    "Paused": "Призупинено",
    "Finest area": "Найточніша область",
    "Region": "Регіон",
    "District": "Район",
    "Local": "Місцевість",
    "Neighborhood": "Околиці",
    "Change location": "Змінити місце",
    "Place on map": "Поставити на мапі",
    "OpenStreetMap loads the area you view.": "OpenStreetMap завантажує область, яку ви переглядаєте.",
    "Tap the map to place the Pin.": "Торкніться мапи, щоб поставити пін.",
    "City shortcuts": "Швидкий перехід до міста",
    "Go": "Перейти",
    "Choose a city from the list.": "Виберіть місто зі списку.",
    "Map unavailable. Enter coordinates below.": "Мапа недоступна. Введіть координати нижче.",
    "Map center": "Центр мапи",
    "Zoom in": "Збільшити",
    "Zoom out": "Зменшити",
    "Coordinates": "Координати",
    "Latitude": "Широта",
    "Longitude": "Довгота",
    "Choose a point on the map or enter valid coordinates.": "Виберіть точку на мапі або введіть правильні координати.",
    "Save": "Зберегти",
    "Cancel": "Скасувати",
    "Remove": "Видалити",
    "Remove Pin? Linked enrolments and Spots will stop using this area.": "Видалити пін? Пов’язані участі та Spots більше не використовуватимуть цю область.",
    "Save failed. Check the Pin and try again.": "Не вдалося зберегти. Перевірте пін і спробуйте знову.",
    "Device and manual location": "Розташування пристрою та ручне введення",
    "Use device location": "Використати розташування пристрою",
    "Refresh device location": "Оновити розташування пристрою",
    "Locating…": "Визначення місця…",
    "Clear area": "Очистити область",
    "Cancel location request": "Скасувати запит місцезнаходження",
    "Precise device coordinates stay on this device. OZ uses an approximate area.": "Точні координати залишаються на цьому пристрої. OZ використовує приблизну область.",
    "Advanced": "Додатково",
    "GeoHash prefix": "Префікс GeoHash",
    "Set area manually": "Задати область вручну",
    "Use one to six valid GeoHash characters.": "Введіть від одного до шести правильних символів GeoHash.",
    "Use at least three characters for geographic routes.": "Для географічних маршрутів введіть щонайменше три символи.",
    "Copy": "Копіювати",
    "Copied": "Скопійовано",
    "Use your browser’s copy command.": "Скористайтеся командою копіювання браузера.",
    "Updated": "Оновлено",
    "Approximate cell": "Приблизна комірка",
    "Spans multiple cells": "Охоплює кілька комірок",
    "Location is stale. Refresh to update.": "Місце застаріло. Оновіть його.",
    "Permission denied. You can choose a manual area.": "Доступ заборонено. Можна вибрати область вручну.",
    "Location unavailable. Try again or set a manual area.": "Місцезнаходження недоступне. Спробуйте знову або задайте область вручну.",
    "Device location requires HTTPS.": "Для визначення місця пристрою потрібен HTTPS.",
    "Location request timed out.": "Час запиту місцезнаходження вичерпано.",
    "Dismiss the previous location request, then retry.": "Закрийте попередній запит місцезнаходження та спробуйте знову.",
    "Geographic subscriptions": "Географічні підписки",
    "Waiting for geographic subscriptions.": "Очікування географічних підписок.",
    "No enabled Pin has a current area.": "Жоден увімкнений пін не має поточної області.",
    "Waiting": "Очікування",
    "km": "км",
    "Close": "Закрити",
    "Provisional IP location": "Попереднє місце за IP",
    "Country sources disagree; using an approximate country area.": "Джерела країни не збігаються; використовується приблизна область країни.",
    "Different country estimate received; saved discovery area preserved.": "Отримано іншу оцінку країни; збережену область пошуку залишено без змін.",
    "Country estimate is provisional.": "Оцінка країни попередня.",
    "Location refresh failed. Retry or choose on the map.": "Не вдалося оновити місцезнаходження. Спробуйте знову або виберіть на мапі."
  },
  "nl": {
    "Approximate country area": "Geschat landgebied",
    "Discovery area": "Ontdekkingsgebied",
    "Finding approximate location…": "Geschatte locatie bepalen…",
    "Waiting for connection…": "Wachten op verbinding…",
    "Retry location": "Locatie opnieuw bepalen",
    "Location unavailable. Retry or choose on the map.": "Locatie niet beschikbaar. Probeer opnieuw of kies op de kaart.",
    "Use city": "Stad gebruiken",
    "Map tiles unavailable. You can still save this location or enter coordinates.": "Kaarttegels niet beschikbaar. Je kunt deze locatie nog steeds opslaan of coördinaten invoeren.",
    "Approximate IP location": "Geschatte IP-locatie",
    "PINS": "PINS",
    "Add Pin": "Pin toevoegen",
    "Edit Pin": "Pin bewerken",
    "Listen in enabled areas. Choose where to participate in each ENROL or Spot.": "Luister in ingeschakelde gebieden. Kies waar je deelneemt voor elke ENROL of Spot.",
    "Name": "Naam",
    "Enabled": "Ingeschakeld",
    "Device location": "Apparaatlocatie",
    "Manual area": "Handmatig gebied",
    "Choose a location": "Kies een locatie",
    "Fixed center": "Vast middelpunt",
    "Paused": "Gepauzeerd",
    "Finest area": "Kleinste gebied",
    "Region": "Regio",
    "District": "District",
    "Local": "Lokaal",
    "Neighborhood": "Buurt",
    "Change location": "Locatie wijzigen",
    "Place on map": "Op kaart plaatsen",
    "OpenStreetMap loads the area you view.": "OpenStreetMap laadt het gebied dat je bekijkt.",
    "Tap the map to place the Pin.": "Tik op de kaart om de Pin te plaatsen.",
    "City shortcuts": "Steden kiezen",
    "Go": "Ga",
    "Choose a city from the list.": "Kies een stad uit de lijst.",
    "Map unavailable. Enter coordinates below.": "Kaart niet beschikbaar. Voer hieronder coördinaten in.",
    "Map center": "Midden van de kaart",
    "Zoom in": "Inzoomen",
    "Zoom out": "Uitzoomen",
    "Coordinates": "Coördinaten",
    "Latitude": "Breedtegraad",
    "Longitude": "Lengtegraad",
    "Choose a point on the map or enter valid coordinates.": "Kies een punt op de kaart of voer geldige coördinaten in.",
    "Save": "Opslaan",
    "Cancel": "Annuleren",
    "Remove": "Verwijderen",
    "Remove Pin? Linked enrolments and Spots will stop using this area.": "Pin verwijderen? Gekoppelde deelnames en Spots gebruiken dit gebied dan niet meer.",
    "Save failed. Check the Pin and try again.": "Opslaan mislukt. Controleer de Pin en probeer opnieuw.",
    "Device and manual location": "Apparaatlocatie en handmatige locatie",
    "Use device location": "Apparaatlocatie gebruiken",
    "Refresh device location": "Apparaatlocatie vernieuwen",
    "Locating…": "Locatie bepalen…",
    "Clear area": "Gebied wissen",
    "Cancel location request": "Locatieverzoek annuleren",
    "Precise device coordinates stay on this device. OZ uses an approximate area.": "Nauwkeurige apparaatcoördinaten blijven op dit apparaat. OZ gebruikt een geschat gebied.",
    "Advanced": "Geavanceerd",
    "GeoHash prefix": "GeoHash-prefix",
    "Set area manually": "Gebied handmatig instellen",
    "Use one to six valid GeoHash characters.": "Gebruik één tot zes geldige GeoHash-tekens.",
    "Use at least three characters for geographic routes.": "Gebruik ten minste drie tekens voor geografische routes.",
    "Copy": "Kopiëren",
    "Copied": "Gekopieerd",
    "Use your browser’s copy command.": "Gebruik de kopieeropdracht van je browser.",
    "Updated": "Bijgewerkt",
    "Approximate cell": "Geschatte cel",
    "Spans multiple cells": "Beslaat meerdere cellen",
    "Location is stale. Refresh to update.": "Locatie is verouderd. Vernieuw om bij te werken.",
    "Permission denied. You can choose a manual area.": "Toestemming geweigerd. Je kunt een gebied handmatig kiezen.",
    "Location unavailable. Try again or set a manual area.": "Locatie niet beschikbaar. Probeer opnieuw of stel handmatig een gebied in.",
    "Device location requires HTTPS.": "Apparaatlocatie vereist HTTPS.",
    "Location request timed out.": "Locatieverzoek verlopen.",
    "Dismiss the previous location request, then retry.": "Sluit het vorige locatieverzoek en probeer opnieuw.",
    "Geographic subscriptions": "Geografische abonnementen",
    "Waiting for geographic subscriptions.": "Wachten op geografische abonnementen.",
    "No enabled Pin has a current area.": "Geen ingeschakelde Pin heeft een huidig gebied.",
    "Waiting": "Wachten",
    "km": "km",
    "Close": "Sluiten",
    "Provisional IP location": "Voorlopige IP-locatie",
    "Country sources disagree; using an approximate country area.": "Landbronnen spreken elkaar tegen; een geschat landgebied wordt gebruikt.",
    "Different country estimate received; saved discovery area preserved.": "Een andere landschatting ontvangen; het opgeslagen ontdekkingsgebied blijft behouden.",
    "Country estimate is provisional.": "De landschatting is voorlopig.",
    "Location refresh failed. Retry or choose on the map.": "Locatie vernieuwen mislukt. Probeer opnieuw of kies op de kaart."
  },
  "el": {
    "Approximate country area": "Κατά προσέγγιση περιοχή χώρας",
    "Discovery area": "Περιοχή ανακάλυψης",
    "Finding approximate location…": "Εντοπισμός κατά προσέγγιση τοποθεσίας…",
    "Waiting for connection…": "Αναμονή σύνδεσης…",
    "Retry location": "Επανάληψη εντοπισμού",
    "Location unavailable. Retry or choose on the map.": "Η τοποθεσία δεν είναι διαθέσιμη. Δοκιμάστε ξανά ή επιλέξτε στον χάρτη.",
    "Use city": "Χρήση πόλης",
    "Map tiles unavailable. You can still save this location or enter coordinates.": "Τα τμήματα του χάρτη δεν είναι διαθέσιμα. Μπορείτε να αποθηκεύσετε την τοποθεσία ή να εισαγάγετε συντεταγμένες.",
    "Approximate IP location": "Κατά προσέγγιση τοποθεσία IP",
    "PINS": "PINS",
    "Add Pin": "Προσθήκη Pin",
    "Edit Pin": "Επεξεργασία Pin",
    "Listen in enabled areas. Choose where to participate in each ENROL or Spot.": "Ακούστε στις ενεργές περιοχές. Επιλέξτε πού θα συμμετέχετε για κάθε ENROL ή Spot.",
    "Name": "Όνομα",
    "Enabled": "Ενεργό",
    "Device location": "Τοποθεσία συσκευής",
    "Manual area": "Χειροκίνητη περιοχή",
    "Choose a location": "Επιλέξτε τοποθεσία",
    "Fixed center": "Σταθερό κέντρο",
    "Paused": "Σε παύση",
    "Finest area": "Μικρότερη περιοχή",
    "Region": "Περιφέρεια",
    "District": "Περιοχή",
    "Local": "Τοπική",
    "Neighborhood": "Γειτονιά",
    "Change location": "Αλλαγή τοποθεσίας",
    "Place on map": "Τοποθέτηση στον χάρτη",
    "OpenStreetMap loads the area you view.": "Το OpenStreetMap φορτώνει την περιοχή που βλέπετε.",
    "Tap the map to place the Pin.": "Πατήστε στον χάρτη για να τοποθετήσετε το Pin.",
    "City shortcuts": "Συντομεύσεις πόλεων",
    "Go": "Μετάβαση",
    "Choose a city from the list.": "Επιλέξτε πόλη από τη λίστα.",
    "Map unavailable. Enter coordinates below.": "Ο χάρτης δεν είναι διαθέσιμος. Εισαγάγετε συντεταγμένες παρακάτω.",
    "Map center": "Κέντρο χάρτη",
    "Zoom in": "Μεγέθυνση",
    "Zoom out": "Σμίκρυνση",
    "Coordinates": "Συντεταγμένες",
    "Latitude": "Γεωγραφικό πλάτος",
    "Longitude": "Γεωγραφικό μήκος",
    "Choose a point on the map or enter valid coordinates.": "Επιλέξτε σημείο στον χάρτη ή εισαγάγετε έγκυρες συντεταγμένες.",
    "Save": "Αποθήκευση",
    "Cancel": "Ακύρωση",
    "Remove": "Αφαίρεση",
    "Remove Pin? Linked enrolments and Spots will stop using this area.": "Αφαίρεση Pin; Οι συνδεδεμένες συμμετοχές και τα Spots δεν θα χρησιμοποιούν πλέον αυτή την περιοχή.",
    "Save failed. Check the Pin and try again.": "Η αποθήκευση απέτυχε. Ελέγξτε το Pin και δοκιμάστε ξανά.",
    "Device and manual location": "Τοποθεσία συσκευής και χειροκίνητη τοποθεσία",
    "Use device location": "Χρήση τοποθεσίας συσκευής",
    "Refresh device location": "Ανανέωση τοποθεσίας συσκευής",
    "Locating…": "Εντοπισμός…",
    "Clear area": "Εκκαθάριση περιοχής",
    "Cancel location request": "Ακύρωση αιτήματος τοποθεσίας",
    "Precise device coordinates stay on this device. OZ uses an approximate area.": "Οι ακριβείς συντεταγμένες παραμένουν στη συσκευή. Το OZ χρησιμοποιεί κατά προσέγγιση περιοχή.",
    "Advanced": "Σύνθετες επιλογές",
    "GeoHash prefix": "Πρόθεμα GeoHash",
    "Set area manually": "Χειροκίνητος ορισμός περιοχής",
    "Use one to six valid GeoHash characters.": "Χρησιμοποιήστε έναν έως έξι έγκυρους χαρακτήρες GeoHash.",
    "Use at least three characters for geographic routes.": "Χρησιμοποιήστε τουλάχιστον τρεις χαρακτήρες για γεωγραφικές διαδρομές.",
    "Copy": "Αντιγραφή",
    "Copied": "Αντιγράφηκε",
    "Use your browser’s copy command.": "Χρησιμοποιήστε την εντολή αντιγραφής του προγράμματος περιήγησης.",
    "Updated": "Ενημερώθηκε",
    "Approximate cell": "Κατά προσέγγιση κελί",
    "Spans multiple cells": "Εκτείνεται σε πολλά κελιά",
    "Location is stale. Refresh to update.": "Η τοποθεσία είναι παλιά. Ανανεώστε την.",
    "Permission denied. You can choose a manual area.": "Δεν δόθηκε άδεια. Μπορείτε να επιλέξετε περιοχή χειροκίνητα.",
    "Location unavailable. Try again or set a manual area.": "Η τοποθεσία δεν είναι διαθέσιμη. Δοκιμάστε ξανά ή ορίστε περιοχή χειροκίνητα.",
    "Device location requires HTTPS.": "Η τοποθεσία συσκευής απαιτεί HTTPS.",
    "Location request timed out.": "Το αίτημα τοποθεσίας έληξε.",
    "Dismiss the previous location request, then retry.": "Κλείστε το προηγούμενο αίτημα τοποθεσίας και δοκιμάστε ξανά.",
    "Geographic subscriptions": "Γεωγραφικές συνδρομές",
    "Waiting for geographic subscriptions.": "Αναμονή για γεωγραφικές συνδρομές.",
    "No enabled Pin has a current area.": "Κανένα ενεργό Pin δεν έχει τρέχουσα περιοχή.",
    "Waiting": "Αναμονή",
    "km": "χλμ.",
    "Close": "Κλείσιμο",
    "Provisional IP location": "Προσωρινή τοποθεσία IP",
    "Country sources disagree; using an approximate country area.": "Οι πηγές χώρας διαφωνούν· χρησιμοποιείται κατά προσέγγιση περιοχή χώρας.",
    "Different country estimate received; saved discovery area preserved.": "Λήφθηκε διαφορετική εκτίμηση χώρας· η αποθηκευμένη περιοχή ανακάλυψης διατηρείται.",
    "Country estimate is provisional.": "Η εκτίμηση χώρας είναι προσωρινή.",
    "Location refresh failed. Retry or choose on the map.": "Η ανανέωση τοποθεσίας απέτυχε. Δοκιμάστε ξανά ή επιλέξτε στον χάρτη."
  },
  "cs": {
    "Approximate country area": "Přibližná oblast země",
    "Discovery area": "Oblast objevování",
    "Finding approximate location…": "Zjišťování přibližné polohy…",
    "Waiting for connection…": "Čekání na připojení…",
    "Retry location": "Zkusit určit polohu znovu",
    "Location unavailable. Retry or choose on the map.": "Poloha není dostupná. Zkuste to znovu nebo ji vyberte na mapě.",
    "Use city": "Použít město",
    "Map tiles unavailable. You can still save this location or enter coordinates.": "Dlaždice mapy nejsou dostupné. Polohu můžete uložit nebo zadat souřadnice.",
    "Approximate IP location": "Přibližná poloha podle IP",
    "PINS": "PINY",
    "Add Pin": "Přidat Pin",
    "Edit Pin": "Upravit Pin",
    "Listen in enabled areas. Choose where to participate in each ENROL or Spot.": "Naslouchejte v povolených oblastech. U každého ENROL nebo Spotu vyberte místo účasti.",
    "Name": "Název",
    "Enabled": "Povoleno",
    "Device location": "Poloha zařízení",
    "Manual area": "Ručně zadaná oblast",
    "Choose a location": "Vyberte polohu",
    "Fixed center": "Pevný střed",
    "Paused": "Pozastaveno",
    "Finest area": "Nejmenší oblast",
    "Region": "Region",
    "District": "Okres",
    "Local": "Místní",
    "Neighborhood": "Sousedství",
    "Change location": "Změnit polohu",
    "Place on map": "Umístit na mapu",
    "OpenStreetMap loads the area you view.": "OpenStreetMap načítá zobrazovanou oblast.",
    "Tap the map to place the Pin.": "Klepnutím na mapu umístěte Pin.",
    "City shortcuts": "Zkratky měst",
    "Go": "Přejít",
    "Choose a city from the list.": "Vyberte město ze seznamu.",
    "Map unavailable. Enter coordinates below.": "Mapa není dostupná. Níže zadejte souřadnice.",
    "Map center": "Střed mapy",
    "Zoom in": "Přiblížit",
    "Zoom out": "Oddálit",
    "Coordinates": "Souřadnice",
    "Latitude": "Zeměpisná šířka",
    "Longitude": "Zeměpisná délka",
    "Choose a point on the map or enter valid coordinates.": "Vyberte bod na mapě nebo zadejte platné souřadnice.",
    "Save": "Uložit",
    "Cancel": "Zrušit",
    "Remove": "Odebrat",
    "Remove Pin? Linked enrolments and Spots will stop using this area.": "Odebrat Pin? Propojené účasti a Spoty přestanou tuto oblast používat.",
    "Save failed. Check the Pin and try again.": "Uložení se nezdařilo. Zkontrolujte Pin a zkuste to znovu.",
    "Device and manual location": "Poloha zařízení a ruční poloha",
    "Use device location": "Použít polohu zařízení",
    "Refresh device location": "Obnovit polohu zařízení",
    "Locating…": "Zjišťování polohy…",
    "Clear area": "Vymazat oblast",
    "Cancel location request": "Zrušit žádost o polohu",
    "Precise device coordinates stay on this device. OZ uses an approximate area.": "Přesné souřadnice zůstávají v zařízení. OZ používá přibližnou oblast.",
    "Advanced": "Pokročilé",
    "GeoHash prefix": "Předpona GeoHash",
    "Set area manually": "Nastavit oblast ručně",
    "Use one to six valid GeoHash characters.": "Použijte jeden až šest platných znaků GeoHash.",
    "Use at least three characters for geographic routes.": "Pro zeměpisné trasy použijte alespoň tři znaky.",
    "Copy": "Kopírovat",
    "Copied": "Zkopírováno",
    "Use your browser’s copy command.": "Použijte příkaz kopírování v prohlížeči.",
    "Updated": "Aktualizováno",
    "Approximate cell": "Přibližná buňka",
    "Spans multiple cells": "Zasahuje do více buněk",
    "Location is stale. Refresh to update.": "Poloha je zastaralá. Obnovte ji.",
    "Permission denied. You can choose a manual area.": "Přístup odepřen. Oblast můžete vybrat ručně.",
    "Location unavailable. Try again or set a manual area.": "Poloha není dostupná. Zkuste to znovu nebo nastavte oblast ručně.",
    "Device location requires HTTPS.": "Poloha zařízení vyžaduje HTTPS.",
    "Location request timed out.": "Časový limit žádosti o polohu vypršel.",
    "Dismiss the previous location request, then retry.": "Zavřete předchozí žádost o polohu a zkuste to znovu.",
    "Geographic subscriptions": "Geografické odběry",
    "Waiting for geographic subscriptions.": "Čekání na geografické odběry.",
    "No enabled Pin has a current area.": "Žádný povolený Pin nemá aktuální oblast.",
    "Waiting": "Čekání",
    "km": "km",
    "Close": "Zavřít",
    "Provisional IP location": "Předběžná poloha podle IP",
    "Country sources disagree; using an approximate country area.": "Zdroje země se neshodují; používá se přibližná oblast země.",
    "Different country estimate received; saved discovery area preserved.": "Byl přijat jiný odhad země; uložená oblast objevování zůstává zachována.",
    "Country estimate is provisional.": "Odhad země je předběžný.",
    "Location refresh failed. Retry or choose on the map.": "Obnovení polohy selhalo. Zkuste to znovu nebo vyberte na mapě."
  },
  "sv": {
    "Approximate country area": "Ungefärligt landsområde",
    "Discovery area": "Upptäcktsområde",
    "Finding approximate location…": "Söker ungefärlig plats…",
    "Waiting for connection…": "Väntar på anslutning…",
    "Retry location": "Försök hitta platsen igen",
    "Location unavailable. Retry or choose on the map.": "Platsen är inte tillgänglig. Försök igen eller välj på kartan.",
    "Use city": "Använd stad",
    "Map tiles unavailable. You can still save this location or enter coordinates.": "Kartdelarna är inte tillgängliga. Du kan ändå spara platsen eller ange koordinater.",
    "Approximate IP location": "Ungefärlig IP-plats",
    "PINS": "PINS",
    "Add Pin": "Lägg till Pin",
    "Edit Pin": "Redigera Pin",
    "Listen in enabled areas. Choose where to participate in each ENROL or Spot.": "Lyssna i aktiverade områden. Välj var du deltar för varje ENROL eller Spot.",
    "Name": "Namn",
    "Enabled": "Aktiverad",
    "Device location": "Enhetens plats",
    "Manual area": "Manuellt område",
    "Choose a location": "Välj en plats",
    "Fixed center": "Fast mittpunkt",
    "Paused": "Pausad",
    "Finest area": "Minsta område",
    "Region": "Region",
    "District": "Distrikt",
    "Local": "Lokalt",
    "Neighborhood": "Närområde",
    "Change location": "Ändra plats",
    "Place on map": "Placera på kartan",
    "OpenStreetMap loads the area you view.": "OpenStreetMap läser in området du visar.",
    "Tap the map to place the Pin.": "Tryck på kartan för att placera en Pin.",
    "City shortcuts": "Genvägar till städer",
    "Go": "Gå",
    "Choose a city from the list.": "Välj en stad i listan.",
    "Map unavailable. Enter coordinates below.": "Kartan är inte tillgänglig. Ange koordinater nedan.",
    "Map center": "Kartans mitt",
    "Zoom in": "Zooma in",
    "Zoom out": "Zooma ut",
    "Coordinates": "Koordinater",
    "Latitude": "Latitud",
    "Longitude": "Longitud",
    "Choose a point on the map or enter valid coordinates.": "Välj en punkt på kartan eller ange giltiga koordinater.",
    "Save": "Spara",
    "Cancel": "Avbryt",
    "Remove": "Ta bort",
    "Remove Pin? Linked enrolments and Spots will stop using this area.": "Ta bort Pin? Kopplade deltaganden och Spots kommer inte längre att använda området.",
    "Save failed. Check the Pin and try again.": "Det gick inte att spara. Kontrollera din Pin och försök igen.",
    "Device and manual location": "Enhetens plats och manuell plats",
    "Use device location": "Använd enhetens plats",
    "Refresh device location": "Uppdatera enhetens plats",
    "Locating…": "Söker plats…",
    "Clear area": "Rensa område",
    "Cancel location request": "Avbryt platsförfrågan",
    "Precise device coordinates stay on this device. OZ uses an approximate area.": "Exakta koordinater stannar på enheten. OZ använder ett ungefärligt område.",
    "Advanced": "Avancerat",
    "GeoHash prefix": "GeoHash-prefix",
    "Set area manually": "Ange område manuellt",
    "Use one to six valid GeoHash characters.": "Använd ett till sex giltiga GeoHash-tecken.",
    "Use at least three characters for geographic routes.": "Använd minst tre tecken för geografiska rutter.",
    "Copy": "Kopiera",
    "Copied": "Kopierat",
    "Use your browser’s copy command.": "Använd webbläsarens kopieringskommando.",
    "Updated": "Uppdaterad",
    "Approximate cell": "Ungefärlig cell",
    "Spans multiple cells": "Omfattar flera celler",
    "Location is stale. Refresh to update.": "Platsen är gammal. Uppdatera den.",
    "Permission denied. You can choose a manual area.": "Tillstånd nekades. Du kan välja ett område manuellt.",
    "Location unavailable. Try again or set a manual area.": "Platsen är inte tillgänglig. Försök igen eller ange ett område manuellt.",
    "Device location requires HTTPS.": "Enhetens plats kräver HTTPS.",
    "Location request timed out.": "Platsförfrågan tog för lång tid.",
    "Dismiss the previous location request, then retry.": "Stäng den föregående platsförfrågan och försök igen.",
    "Geographic subscriptions": "Geografiska prenumerationer",
    "Waiting for geographic subscriptions.": "Väntar på geografiska prenumerationer.",
    "No enabled Pin has a current area.": "Ingen aktiverad Pin har ett aktuellt område.",
    "Waiting": "Väntar",
    "km": "km",
    "Close": "Stäng",
    "Provisional IP location": "Preliminär IP-plats",
    "Country sources disagree; using an approximate country area.": "Landskällorna skiljer sig åt; ett ungefärligt landsområde används.",
    "Different country estimate received; saved discovery area preserved.": "En annan landsuppskattning togs emot; det sparade upptäcktsområdet behålls.",
    "Country estimate is provisional.": "Landsuppskattningen är preliminär.",
    "Location refresh failed. Retry or choose on the map.": "Platsen kunde inte uppdateras. Försök igen eller välj på kartan."
  }
};
const levels = ["Region", "District", "Local", "Neighborhood"];
const areaIssues = {
  denied: "Permission denied. You can choose a manual area.",
  insecure: "Device location requires HTTPS.",
  timeout: "Location request timed out.",
  busy: "Dismiss the previous location request, then retry."
};

function locale() {
  return selectedLanguage();
}
function text(source) {
  const language = locale().split("-")[0];
  return europeanTranslations[language]?.[source] ?? translations[source]?.[translatedLocales.indexOf(language)] ?? source;
}
const acquisition102={en:'Acquiring Pin',he:'מאתר מיקום לנעיצה',ru:'Получение метки',es:'Adquiriendo Pin',pt:'Obtendo Pin',hi:'पिन प्राप्त हो रहा है',ja:'ピンを取得中',ko:'핀 획득 중',zh:'正在获取图钉',de:'Pin wird ermittelt',fr:'Acquisition du Pin',it:'Acquisizione Pin',pl:'Pozyskiwanie pinu',uk:'Отримання піна',nl:'Pin ophalen',el:'Απόκτηση Pin',cs:'Získávání pinu',sv:'Hämtar Pin'};
export function pinHudCopy102(key){return key==='Acquiring Pin'?(acquisition102[locale().split('-')[0]]??acquisition102.en):text(key);}
function formatSize(hash) {
  const size = cellSize(hash);
  const formatter = new Intl.NumberFormat(locale(), { maximumSignificantDigits: 2 });
  return formatter.format(size.width) + " × " + formatter.format(size.height) + " " + text("km");
}
function localize(container) {
  for (const node of container.querySelectorAll("[data-pin-ux]")) node.textContent=pinUx093(node.dataset.pinUx);
  for (const node of container.querySelectorAll("[data-pin-text]")) node.textContent = text(node.dataset.pinText);
  for (const node of container.querySelectorAll("[data-pin-label]")) node.setAttribute("aria-label", text(node.dataset.pinLabel));
  container.dir = locale() === "he" ? "rtl" : "ltr";
}
function locationLabel(location) {
  return location?.countryFallback ? "Approximate country area" : location?.coordinateSource === "discovery-grid" ? "Discovery area" : location?.countryEvidence === "host-trace" ? "Approximate IP location" : "Provisional IP location";
}

export function installPinManager({ root, pins, area, subscriptions, acquire, pause, geoip, getDefault=()=>"", selectDefault=()=>{} }) {
  if (root.querySelector("#pin-list")) return;
  root.innerHTML = `
    <div class="oz-pin-head"><h2 data-pin-text="PINS"></h2><button type="button" id="pin-add" class="oz-pin-accent" data-pin-text="Add Pin"></button></div>
    <p class="oz-pin-note" data-pin-ux="discoveryNote"></p>
    <div id="pin-location-progress" class="oz-pin-actions"><p id="pin-location-status" class="oz-pin-feedback" role="status" aria-live="polite"></p><button type="button" id="pin-location-retry" data-pin-text="Retry location" hidden></button></div>
    <div id="pin-list" role="list"></div><p id="pin-geolocation-credit" class="oz-pin-note" hidden></p><p id="pin-action" class="oz-pin-feedback" role="status"></p>
    <details id="my-area" class="oz-pin-details"><summary><bdi id="home-location-name"></bdi><span aria-hidden="true"> · </span><span data-pin-text="Device and manual location"></span></summary>
      <p class="oz-pin-note" data-pin-text="Precise device coordinates stay on this device. OZ uses an approximate area."></p>
      <div class="oz-pin-actions"><button type="button" id="area-acquire"></button><button type="button" id="area-clear"></button></div>
      <p id="area-status" class="oz-pin-feedback" role="status"></p>
      <details class="oz-pin-details"><summary data-pin-text="Advanced"></summary>
        <div id="area-result" hidden>
          <div class="oz-pin-actions"><label for="area-hash">GeoHash</label><input id="area-hash" readonly dir="ltr"><button type="button" id="area-copy" data-pin-text="Copy"></button></div>
          <dl><dt data-pin-text="Approximate cell"></dt><dd id="area-size"></dd><dt data-pin-text="Updated"></dt><dd><time id="area-updated"></time></dd></dl>
        </div>
        <form id="area-manual-form"><label for="area-manual" data-pin-text="GeoHash prefix"></label><div class="oz-pin-actions"><input id="area-manual" dir="ltr" required maxlength="6" autocapitalize="none" autocomplete="off" spellcheck="false"><button type="submit" data-pin-text="Set area manually"></button></div></form>
        <p id="area-action" class="oz-pin-feedback" role="status"></p>
      </details>
    </details>
    <details id="pin-routes" class="oz-pin-details"><summary data-pin-text="Geographic subscriptions"></summary>
      <p id="area-subscription-message"></p><ul id="area-subscription-rows"></ul>
    </details>
    <dialog id="pin-editor" aria-labelledby="pin-editor-title"></dialog>`;
  const get = id => root.querySelector("#" + id);
  const list = get("pin-list");
  const editor = get("pin-editor");
  const homeSettings = get("my-area");
  const action = get("pin-action");
  let editSession, deviceRequest = false;

  function renderRows() {
    const active = document.activeElement;
    const focusId = active?.closest("[data-pin-id]")?.dataset.pinId;
    const focusAction = active?.dataset.pinAction;
    list.replaceChildren();
    for (const pin of pins.list()) {
      const row = document.createElement("div");
      row.className = "oz-pin-row";
      row.setAttribute("role", "listitem");
      row.dataset.pinId = pin.id;
      row.dataset.selected=String(getDefault()===pin.id);
      const edit = document.createElement("button");
      edit.type = "button";
      edit.className = "oz-pin-edit";
      edit.dataset.pinAction = "select";
      const name = document.createElement("bdi");
      name.textContent = pin.name;
      name.translate = false;
      const info = document.createElement("small");
      const live = pins.resolve(pin.id);
      const source = pin.id === "home" && ["manual","device"].includes(live?.source) ? (live.source === "manual" ? "Manual area" : "Device location") : pin.location?.source === "geoip" ? locationLabel(pin.location) : Number.isFinite(pin.lat) ? "Fixed center" : area.snapshot.area?.source === "manual" ? "Manual area" : "Device location";
      const detail = !pin.enabled ? "Paused" : live ? levels[live.precision - 3] : "Choose a location";
      info.textContent = [text(source), text(detail ?? "Choose a location")].join(" · ");
      edit.append(name, info);
      edit.setAttribute("aria-label", pinUx093(getDefault()===pin.id?'defaultPin':'useDefault') + " · " + pin.name);
      edit.setAttribute('aria-pressed',String(getDefault()===pin.id));
      edit.disabled=!pin.enabled||!live;
      const selected=document.createElement('span');selected.className='oz93-pin-selected';selected.textContent=getDefault()===pin.id?'✓ '+pinUx093('defaultPin'):pinUx093('useDefault');
      edit.append(selected);
      edit.onclick=()=>{selectDefault(pin.id);renderRows();};
      const configure=document.createElement('button');configure.type='button';configure.dataset.pinAction='edit';configure.className='oz93-pin-configure';configure.textContent=pinUx093('editPin');configure.setAttribute('aria-label',text('Edit Pin')+' · '+pin.name);configure.onclick=()=>openEditor(pin.id);
      const toggle = document.createElement("input");
      toggle.type = "checkbox";
      toggle.className = "oz-switch";
      toggle.setAttribute("role", "switch");
      toggle.dataset.pinAction = "enable";
      toggle.setAttribute("aria-label", text("Enabled") + " · " + pin.name);
      toggle.checked = pin.enabled;
      toggle.onchange = async () => {
        try { await pins.saveWithLock({ id: pin.id, enabled: toggle.checked }); }
        catch { action.textContent = text("Save failed. Check the Pin and try again."); renderRows(); }
      };
      const listening=document.createElement('label');listening.className='oz93-pin-listening';
      const state=document.createElement('span');state.textContent=pinUx093('listening');listening.append(state,toggle);
      row.append(edit,configure,listening);
      list.append(row);
      if (focusId === pin.id && focusAction) row.querySelector('[data-pin-action="' + focusAction + '"]')?.focus({ preventScroll: true });
    }
    get("home-location-name").textContent = pins.get("home")?.name ?? "HOME";
    const credit = get("pin-geolocation-credit");
    credit.replaceChildren();
    const providers = new Map(pins.list().filter(pin => pin.location?.source === 'geoip' && pin.location.provider).map(pin => [pin.location.provider,pin.location]));
    for (const [provider, location] of providers) {
      if (credit.childNodes.length) credit.append(document.createTextNode(' · '));
      const link = document.createElement('a');
      link.textContent = provider === 'DB-IP' ? 'IP Geolocation by DB-IP' : location.attribution || provider;
      link.href = provider === 'DB-IP' ? 'https://db-ip.com/' : location.attributionUrl || 'https://www.maxmind.com/';
      link.target = '_blank'; link.rel = 'noopener noreferrer';
      credit.append(link);
    }
    credit.hidden = providers.size === 0;
  }

  function renderHome() {
    const { area: current, state, issue } = area.snapshot;
    const home = pins.resolve('home');
    const shownHash = home?.geohash || current?.geohash;
    const busy = ["ACQUIRING", "REQUESTING_PERMISSION"].includes(state);
    const locate = get("area-acquire"), clear = get("area-clear");
    locate.disabled = busy;
    locate.textContent = text(busy ? "Locating…" : current?.source === "device" ? "Refresh device location" : "Use device location");
    clear.disabled = !current && !busy;
    clear.textContent = text(busy ? "Cancel location request" : "Clear area");
    get("area-status").textContent = issue ? text(areaIssues[issue] ?? "Location unavailable. Try again or set a manual area.") :
      busy ? text("Locating…") : current?.status === "stale" ? text("Location is stale. Refresh to update.") :
      current?.coverage === "spans-cells" ? text("Spans multiple cells") :
      current && current.precision < 3 ? text("Use at least three characters for geographic routes.") : "";
    get("area-result").hidden = !shownHash;
    get("area-manual").placeholder = shownHash ?? "";
    get("area-hash").value = shownHash ?? "";
    if (!shownHash) return;
    get("area-size").textContent = formatSize(shownHash);
    const updated = get("area-updated");
    const acquiredAt = current?.geohash === shownHash ? current.acquiredAt : pins.get('home')?.updatedAt;
    updated.dateTime = Number.isFinite(acquiredAt) ? new Date(acquiredAt).toISOString() : "";
    updated.textContent = Number.isFinite(acquiredAt) ? new Date(acquiredAt).toLocaleString(locale()) : "—";
  }

  function renderLocation() {
    const snapshot = geoip?.snapshot ?? {};
    const state = snapshot.state;
    const location = pins.appliedLocation?.() ?? pins.get('home')?.location;
    const busy = ['locating', 'querying', 'rate-limited'].includes(state);
    const failed = ['unresolved', 'contract-unavailable', 'unavailable', 'coarse-context'].includes(state);
    const country = location?.country || location?.countryCode;
    const observed = snapshot.observedCountryCode;
    const note = location?.countryConflict ? ' · ' + text('Country sources disagree; using an approximate country area.') :
      observed && observed !== location?.countryCode ? ' · ' + text('Different country estimate received; saved discovery area preserved.') :
      location && location.countryEvidence !== 'host-trace' ? ' · ' + text('Country estimate is provisional.') : '';
    const saved = country ? text(locationLabel(location)) + ' · ' + country + note : '';
    get('pin-location-status').textContent = busy ? text('Finding approximate location…') :
      state === 'awaiting-connection' ? text('Waiting for connection…') :
      failed ? (saved ? saved + ' · ' + text('Location refresh failed. Retry or choose on the map.') : text('Location unavailable. Retry or choose on the map.')) : saved;
    get('pin-location-retry').hidden = busy || !(failed || country);
    get('pin-location-progress').hidden = !get('pin-location-status').textContent;
  }

  function renderRoutes() {
    if (!get("pin-routes").open) return;
    const entries = subscriptions.status();
    get("area-subscription-message").textContent = entries.length ? "" : text(pins.enabled().length ? "Waiting for geographic subscriptions." : "No enabled Pin has a current area.");
    const rows = get("area-subscription-rows");
    rows.replaceChildren();
    for (const { topic, brokers } of entries) {
      const row = document.createElement("li"), route = document.createElement("code");
      route.textContent = topic;
      row.append(route);
      const state = document.createElement("small");
      state.textContent = brokers.length ? brokers.map(b => b.id + " · " + b.state.toUpperCase()).join(" / ") : text("Waiting");
      row.append(state);
      rows.append(row);
    }
  }

  function openEditor(id, anchor=null) {
    const pin = id && pins.get(id);
    editSession?.dispose();
    editSession = createEditor(editor, pins, pin, area, () => {
      editor.close();
      location.hash="#area";
      requestAnimationFrame(()=>{homeSettings.open=true;get("area-acquire").focus();});
    }, geoip);
    editor.dataset.openRoute=location.hash;
    editor.dataset.hudContext=anchor?"pin":"";
    if(anchor){document.getElementById("client-controls").append(editor);editor.show();}else{root.append(editor);editor.showModal();}
    editSession.opened();
    editor.querySelector("#pin-name").focus();
  }
  editor.addEventListener("keydown",event=>{if(event.key==="Escape"&&editor.dataset.hudContext==="pin"){event.preventDefault();editor.close();}});
  editor.addEventListener("close", () => {
    if(editor.dataset.hudContext==="pin")document.getElementById("oz51-pin-switch")?.focus({preventScroll:true});
    editSession?.dispose();
    editSession = undefined;
    editor.replaceChildren();
    root.append(editor);
    delete editor.dataset.hudContext;
  });
  window.addEventListener("hashchange", () => {
    if (editor.open && location.hash!==editor.dataset.openRoute) editor.close();
  });
  window.addEventListener("oz:pin-edit-context",event=>{const {id,anchor}=event.detail??{};if(!anchor?.isConnected||editor.open||id&&!pins.get(id))return;openEditor(id,anchor);});
  get("pin-add").onclick = () => openEditor();
  get("pin-location-retry").onclick = () => { geoip?.requestLocation({retry:true}); renderLocation(); };
  homeSettings.ontoggle = () => { if (homeSettings.open) area.explain(); };
  get("area-clear").onclick = () => { deviceRequest = false; pause(); area.clear(); get("area-manual").value = ""; get("area-action").textContent = ""; };
  get("area-manual-form").onsubmit = async event => {
    event.preventDefault();
    const input = get("area-manual");
    try {
      if (!await navigator.locks.request('oz.geo.pins.mutate', () => area.setManual(input.value))) {
        input.setAttribute("aria-invalid", "true");
        get("area-action").textContent = text("Use one to six valid GeoHash characters.");
        return;
      }
      deviceRequest = false;
      pause();
      if (area.snapshot.area?.geohash?.length >= 3) await pins.useHomeAreaWithLock();
      input.removeAttribute("aria-invalid");
      input.value = "";
      get("area-action").textContent = "";
    } catch {
      get("area-action").textContent = text("Save failed. Check the Pin and try again.");
    }
  };
  get("area-copy").onclick = async () => {
    const input = get("area-hash");
    try {
      await navigator.clipboard.writeText(input.value);
      get("area-action").textContent = text("Copied");
    } catch {
      input.focus();
      input.select();
      get("area-action").textContent = text("Use your browser’s copy command.");
    }
  };
  function refresh() {
    localize(root);
    for (const entry of document.querySelectorAll('button[data-go="#area"]')) entry.textContent = text("PINS");
    editSession?.refresh();
    renderHome();
    renderRows();
    renderRoutes();
    renderLocation();
  }
  refresh();
  window.addEventListener("oz:language", refresh);
  document.getElementById("catalog-language")?.addEventListener("change", refresh);
  window.addEventListener("oz:scoped-storage", event => { if (event.key === "oz.navigator.locale") refresh(); });
  get("pin-routes").ontoggle = renderRoutes;
  window.addEventListener("oz:default-pin", renderRows);
  pins.addEventListener("change", () => { renderRows(); renderRoutes(); renderHome(); renderLocation(); });
  get("area-acquire").onclick = () => { deviceRequest = true; area.explain(); acquire(); };
  area.addEventListener("change", () => {
    const current = area.snapshot;
    if (deviceRequest && current.state === 'READY' && current.area?.source === 'device' && current.area.status !== 'stale') {
      deviceRequest = false;
      void pins.useHomeAreaWithLock().catch(() => { action.textContent = text('Save failed. Check the Pin and try again.'); });
    } else if (deviceRequest && ['DENIED', 'UNAVAILABLE', 'ERROR', 'CLEARED'].includes(current.state)) deviceRequest = false;
    renderHome();
  });
  geoip?.addEventListener("change", renderLocation);
  subscriptions.addEventListener("change", renderRoutes);
}

function createEditor(dialog, pins, original, deviceArea, openDevice, geoip) {
  const home = original?.id === "home";
  dialog.innerHTML = `
    <form id="pin-form" class="oz-pin-form">
      <header><h2 id="pin-editor-title" data-pin-text="${original ? "Edit Pin" : "Add Pin"}"></h2><button type="button" class="oz-pin-close" data-pin-label="Close">×</button></header>
      <label class="oz-pin-field"><span data-pin-text="Name"></span><input id="pin-name" name="name" autocomplete="off" dir="auto" required maxlength="80"></label>
      <label class="oz-pin-field"><span data-pin-text="Finest area"></span><select id="pin-precision"></select></label>
      ${home ? '<button type="button" id="pin-home-location" data-pin-text="Device and manual location"></button>' : ''}
      <p id="pin-geoip-preview" class="oz-pin-note" hidden></p>
      <div class="oz-pin-map-start"><button type="button" id="pin-open-map" data-pin-text="Place on map"></button><small data-pin-text="OpenStreetMap loads the area you view."></small></div>
      <div id="pin-map-section" hidden>
        <div class="oz-pin-city"><input id="pin-city" list="pin-cities" autocomplete="off" aria-autocomplete="list" data-pin-label="City shortcuts"><datalist id="pin-cities"></datalist><button id="pin-city-go" type="button" data-pin-text="Use city"></button></div>
        <div id="pin-map" dir="ltr" tabindex="0" data-pin-label="Place on map"></div>
        <div class="oz-pin-map-tools"><small data-pin-text="Tap the map to place the Pin."></small><button id="pin-map-center" type="button" data-pin-text="Map center"></button></div>
        <p id="pin-map-status" class="oz-pin-feedback" role="status"></p>
      </div>
      <details id="pin-coordinates" class="oz-pin-details"><summary><span data-pin-text="Coordinates"></span> <bdi id="pin-position"></bdi></summary>
        <div class="oz-pin-coords"><label><span data-pin-text="Latitude"></span><input id="pin-latitude" inputmode="decimal" type="number" step="any" min="-90" max="90" dir="ltr"></label>
        <label><span data-pin-text="Longitude"></span><input id="pin-longitude" inputmode="decimal" type="number" step="any" min="-180" max="180" dir="ltr"></label></div>
      </details>
      <p id="pin-error" class="oz-pin-feedback" role="alert"></p>
      <div class="oz-pin-buttons">${original && !home ? '<button type="button" id="pin-delete" class="oz-pin-quiet" data-pin-text="Remove"></button>' : ""}<button type="button" id="pin-cancel" data-pin-text="Cancel"></button><button type="submit" id="pin-save" class="oz-pin-accent" data-pin-text="Save"></button></div>
      <div id="pin-delete-confirm" hidden><p data-pin-text="Remove Pin? Linked enrolments and Spots will stop using this area."></p><div class="oz-pin-buttons"><button type="button" id="pin-keep" data-pin-text="Cancel"></button><button type="button" id="pin-remove-final" data-pin-text="Remove"></button></div></div>
    </form>`;
  const get = id => dialog.querySelector("#" + id);
  const name = get("pin-name"), precision = get("pin-precision"), form = get("pin-form");
  name.value = original?.name ?? "";
  const error = get("pin-error"), lat = get("pin-latitude"), lon = get("pin-longitude");
  const currentPrecision = () => Number(precision.value);
  let live = true, mapView, previewHash, geoDraft, coordinatesTouched = false, nameTouched = false, precisionTouched = false, mapOpening = false, saving = false;
  name.oninput = () => { nameTouched = true; };

  function coords() {
    if (lat.value === "" || lon.value === "") return;
    const latitude = lat.valueAsNumber, longitude = lon.valueAsNumber;
    if (Number.isFinite(latitude) && Number.isFinite(longitude) && Math.abs(latitude) <= 90 && Math.abs(longitude) <= 180) return { lat: latitude, lon: longitude };
  }
  function pointForHash(hash) {
    if (!/^[0-9bcdefghjkmnpqrstuvwxyz]{3,6}$/.test(hash ?? '')) return;
    const box = cellBounds(hash);
    return {lat:(box.south + box.north)/2, lon:(box.west + box.east)/2};
  }
  function selection(level) {
    const center = coords();
    if (center) return encodeGeoHash(center.lat, center.lon, level);
  }
  function updateRanges() {
    const center = coords();
    const unchanged = original && center && !coordinatesTouched && Math.abs(center.lat-original.lat)<1e-5 && Math.abs(center.lon-original.lon)<1e-5;
    const maximum = geoDraft ? geoDraft.geohash.length : unchanged && original.location?.source === 'geoip' ? original.location.geohash.length : original?.precision === 6 && !coordinatesTouched ? 6 : 5;
    const selected = Math.min(maximum, currentPrecision() || original?.precision || widestPinPrecision);
    while (precision.options.length > maximum - 2) precision.remove(precision.options.length - 1);
    for (let n = 3; n <= maximum; n++) {
      const hash = selection(n);
      const label = text(levels[n - 3]) + (hash?.length === n ? " · " + formatSize(hash) : "");
      const option = precision.options[n - 3];
      if (option) option.textContent = label;
      else precision.add(new Option(label, String(n)));
    }
    precision.value = String(selected);
    previewHash = selection(selected);
    get("pin-position").textContent = center ? [center.lat, center.lon].map(value => Number(value.toFixed(5))).join(", ") : "";
    mapView?.draw(center, previewHash);
  }
  function setCenter(center, automatic = false) {
    if (!automatic) { coordinatesTouched = true; geoDraft = undefined; get("pin-geoip-preview").hidden = true; }
    lat.value = String(automatic ? center.lat : Number(center.lat.toFixed(6)));
    lon.value = String(automatic ? center.lon : Number(center.lon.toFixed(6)));
    error.textContent = "";
    updateRanges();
  }
  function previewLocation(location) {
    const label = [location.city, location.region, location.country || location.countryCode].filter(Boolean).filter((v,i,a)=>a.indexOf(v)===i).join(" · ");
    const preview = get("pin-geoip-preview");
    preview.textContent = text(locationLabel(location)) + (label ? " · " + label : "");
    if (location.provider === "DB-IP") {
      const link = document.createElement("a"); link.href="https://db-ip.com/"; link.target="_blank"; link.rel="noopener noreferrer"; link.textContent="IP Geolocation by DB-IP";
      preview.append(" · ",link);
    }
    preview.hidden = false;
    if (!original && !nameTouched && !name.value) name.value = (label || text(locationLabel(location))).slice(0,80);
  }
  function applyGeoIp() {
    // A delayed reply never displaces a point already chosen, including a
    // valid existing HOME. An unconfigured legacy Pin can still be repaired.
    if (!live || coordinatesTouched || coords()) return;
    const currentHome = pins.get('home'), resolvedHome = pins.resolve('home');
    const own = original && pins.get(original.id);
    const sourcePin = original ? own : currentHome;
    const resolved = original ? pins.resolve(original.id) : resolvedHome;
    let location = own?.location ?? (!original ? currentHome?.location : undefined);
    const dynamicArea = sourcePin?.id === 'home' && sourcePin.centerMode !== 'fixed' ? deviceArea.context?.() : undefined;
    let point = dynamicArea ? pointForHash(dynamicArea.geohash) :
      Number.isFinite(sourcePin?.lat) && Number.isFinite(sourcePin?.lon) ? {lat:sourcePin.lat,lon:sourcePin.lon} : resolved && pointForHash(resolved.geohash);
    if (dynamicArea || sourcePin?.centerMode === 'fixed') location = undefined;
    if (!point) {
      location = geoip?.snapshot?.location;
      if (location?.pinUsable) point = pointForHash(location.geohash);
    }
    if (!point) return;
    if (location?.pinUsable && pointForHash(location.geohash)) { geoDraft = location; previewLocation(location); }
    setCenter(point, true);
    if (!original && !nameTouched && !name.value) name.value = currentHome?.name || 'HOME';
    mapView?.centerView(point);
    if (previewHash) mapView?.fitArea(previewHash);
  }
  function fail() { if (live) error.textContent = text("Save failed. Check the Pin and try again."); }
  function refresh() {
    localize(dialog);
    get("pin-city").placeholder = text("City shortcuts");
    updateRanges();
    if (geoDraft) previewLocation(geoDraft);
  }
  function mapUnavailable() {
    get("pin-map-status").textContent = text(coords() ? "Map tiles unavailable. You can still save this location or enter coordinates." : "Map unavailable. Enter coordinates below.");
    get("pin-coordinates").open = true;
  }

  dialog.querySelector(".oz-pin-close").onclick = get("pin-cancel").onclick = () => dialog.close();
  if (home) get("pin-home-location").onclick = openDevice;
  const activeHomeArea = home && original.centerMode !== 'fixed' ? deviceArea.context?.() : undefined;
  const initial = original && (activeHomeArea ?? pins.resolve(original.id));
  const initialPoint = initial && ['manual','device'].includes(initial.source) ? pointForHash(initial.geohash) :
    original && Number.isFinite(original.lat) && Number.isFinite(original.lon) ? original : initial && pointForHash(initial.geohash);
  if (initialPoint) setCenter(initialPoint, true);
  if (original?.location?.source === 'geoip' && !['manual','device','fixed'].includes(initial?.source)) previewLocation(original.location);
  lat.oninput = lon.oninput = () => { coordinatesTouched = true; geoDraft = undefined; get("pin-geoip-preview").hidden = true; error.textContent = ""; updateRanges(); };
  lat.onchange = lon.onchange = () => { const center = coords(); if (center) mapView?.centerView(center); };
  get("pin-open-map").onclick = async () => {
    if (mapView || mapOpening) return;
    mapOpening = true;
    dialog.querySelector(".oz-pin-map-start").hidden = true;
    get("pin-map-section").hidden = false;
    try {
      const [{ createPinMap }, leaflet, { cityShortcuts }] = await Promise.all([
        import("./pin-map/map.js"), import("./pin-map/leaflet-1.6.0.js"), import("./pin-map/city-shortcuts.js")
      ]);
      if (!live || !dialog.open) return;
      const status = get("pin-map-status");
      mapView = createPinMap({
        leaflet, host: get("pin-map"), center: coords(), initialHash: previewHash, select: setCenter, bounds: cellBounds,
        zoomIn: text("Zoom in"), zoomOut: text("Zoom out"),
        tileError: mapUnavailable, tileReady: () => { status.textContent = ""; }
      });
      mapView.draw(coords(), previewHash);
      get("pin-map-center").onclick = mapView.chooseCenter;
      const city = get("pin-city"), choices = get("pin-cities"), lookup = new Map();
      for (const [name, country, latitude, longitude] of cityShortcuts) {
        const label = name + " · " + country, point = { lat: latitude, lon: longitude, name, label };
        choices.append(new Option(label));
        lookup.set(label.toLowerCase(), point);
        if (!lookup.has(name.toLowerCase())) lookup.set(name.toLowerCase(), point);
      }
      const go = () => {
        const point = lookup.get(city.value.trim().toLowerCase());
        if (!point) { status.textContent = text("Choose a city from the list."); return; }
        status.textContent = "";
        setCenter(point);
        name.value=point.name.slice(0,80); nameTouched=true; city.value=point.label;
        mapView.centerView(point, 11);
        if(previewHash)mapView.fitArea(previewHash);
        get("pin-map").focus({ preventScroll: true });
      };
      get("pin-city-go").onclick = go;
      city.onkeydown = event => { if (event.key === "Enter") { event.preventDefault(); go(); } };
    } catch { if (live) mapUnavailable(); }
    finally { mapOpening = false; }
  };
  precision.onchange = () => {
    precisionTouched = true;
    updateRanges();
    if (previewHash) mapView?.fitArea(previewHash);
  };
  if (get("pin-delete")) {
    const confirmation = get("pin-delete-confirm");
    get("pin-delete").onclick = () => { confirmation.hidden = false; get("pin-keep").focus(); };
    get("pin-keep").onclick = () => { confirmation.hidden = true; get("pin-delete").focus(); };
    get("pin-remove-final").onclick = async () => { try { await pins.removeWithLock(original.id); dialog.close(); } catch { fail(); } };
  }
  form.onsubmit = async event => {
    event.preventDefault();
    if (saving) return;
    if (!name.value.trim()) { name.focus(); return; }
    const current = original && pins.get(original.id);
    if (original && !current) { fail(); return; }
    const selectedPrecision = original && !coordinatesTouched && !precisionTouched ? current.precision : currentPrecision();
    const pin = { ...(original ? {id:original.id} : {}), name:name.value.trim(), enabled:current?.enabled ?? true, precision:selectedPrecision };
    // A HOME label/range change must keep its existing device or manual source.
    // An explicit map/city/coordinate selection fixes HOME just like any Pin.
    if (!home || coordinatesTouched) {
      const unchanged = original && !coordinatesTouched && Number.isFinite(current?.lat) && Number.isFinite(current?.lon);
      const point = unchanged ? {lat:current.lat,lon:current.lon} : coords();
      if (!point) {
        error.textContent = text("Choose a point on the map or enter valid coordinates.");
        get("pin-coordinates").open = true; lat.focus(); return;
      }
      Object.assign(pin, point, {source:home ? 'home' : 'designated'});
      if (geoDraft && !unchanged) pin.location = geoDraft;
      if (coordinatesTouched) pin.location = null;
    }
    saving = true; get('pin-save').disabled = true;
    try { await pins.saveWithLock(pin); if (live) dialog.close(); }
    catch { fail(); }
    finally { saving = false; if (live) get('pin-save').disabled = false; }
  };
  refresh();
  return { refresh, opened() {
    applyGeoIp();
    if (!coords()) {
      geoip?.addEventListener("change", applyGeoIp);
      geoip?.requestLocation();
    }
    if (!original || !coords()) void get("pin-open-map").onclick();
  }, dispose() { live = false; geoip?.removeEventListener("change", applyGeoIp); mapView?.dispose(); } };
}

/* OZ resource 102 */
