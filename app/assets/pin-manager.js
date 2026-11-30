import {runtime as ozRuntime, navigator} from "../_host/runtime.mjs";
import { aw as encodeGeoHash, at as cellSize, X as cellBounds } from "./index.js";
import { s as selectedLanguage } from "./preference.js";
import { widestPinPrecision } from "./pins.js";

const translatedLocales = ["he", "ru", "es", "pt", "hi", "ja", "ko", "zh"];
const translations = {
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
  return translations[source]?.[translatedLocales.indexOf(language)] ?? source;
}
function formatSize(hash) {
  const size = cellSize(hash);
  const formatter = new Intl.NumberFormat(locale(), { maximumSignificantDigits: 2 });
  return formatter.format(size.width) + " × " + formatter.format(size.height) + " " + text("km");
}
function localize(container) {
  for (const node of container.querySelectorAll("[data-pin-text]")) node.textContent = text(node.dataset.pinText);
  for (const node of container.querySelectorAll("[data-pin-label]")) node.setAttribute("aria-label", text(node.dataset.pinLabel));
  container.dir = locale() === "he" ? "rtl" : "ltr";
}

export function installPinManager({ root, pins, area, subscriptions, acquire, pause, geoip }) {
  if (root.querySelector("#pin-list")) return;
  root.innerHTML = `
    <div class="oz-pin-head"><h2 data-pin-text="PINS"></h2><button type="button" id="pin-add" class="oz-pin-accent" data-pin-text="Add Pin"></button></div>
    <p class="oz-pin-note" data-pin-text="Listen in enabled areas. Choose where to participate in each ENROL or Spot."></p>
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
  let editSession;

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
      const edit = document.createElement("button");
      edit.type = "button";
      edit.className = "oz-pin-edit";
      edit.dataset.pinAction = "edit";
      const name = document.createElement("bdi");
      name.textContent = pin.name;
      name.translate = false;
      const info = document.createElement("small");
      const live = pins.resolve(pin.id);
      const source = pin.id === "home" && ["manual","device"].includes(live?.source) ? (live.source === "manual" ? "Manual area" : "Device location") : pin.location?.source === "geoip" ? "Approximate IP location" : pin.source === "designated" ? "Fixed center" : area.snapshot.area?.source === "manual" ? "Manual area" : "Device location";
      const detail = !pin.enabled ? "Paused" : live ? levels[live.precision - 3] : "Choose a location";
      info.textContent = [text(source), text(detail ?? "Choose a location")].join(" · ");
      edit.append(name, info);
      edit.setAttribute("aria-label", text("Edit Pin") + " · " + pin.name);
      edit.onclick = () => openEditor(pin.id);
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
      row.append(edit, toggle);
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
    get("area-result").hidden = !current;
    get("area-manual").placeholder = current?.geohash ?? "";
    get("area-hash").value = current?.geohash ?? "";
    if (!current) return;
    get("area-size").textContent = formatSize(current.geohash);
    const updated = get("area-updated");
    updated.dateTime = new Date(current.acquiredAt).toISOString();
    updated.textContent = new Date(current.acquiredAt).toLocaleString(locale());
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

  function openEditor(id) {
    const pin = id && pins.get(id);
    editSession?.dispose();
    editSession = createEditor(editor, pins, pin, area, () => {
      editor.close();
      homeSettings.open = true;
      get("area-acquire").focus();
    }, geoip);
    editor.showModal();
    editSession.opened();
    editor.querySelector("#pin-name").focus();
  }
  editor.addEventListener("close", () => {
    editSession?.dispose();
    editSession = undefined;
    editor.replaceChildren();
  });
  window.addEventListener("hashchange", () => {
    if (editor.open && !location.hash.startsWith("#area")) editor.close();
  });
  get("pin-add").onclick = () => openEditor();
  homeSettings.ontoggle = () => { if (homeSettings.open) area.explain(); };
  get("area-acquire").onclick = () => { area.explain(); acquire(); };
  get("area-clear").onclick = () => { pause(); area.clear(); get("area-manual").value = ""; get("area-action").textContent = ""; };
  get("area-manual-form").onsubmit = async event => {
    event.preventDefault();
    const input = get("area-manual");
    if (!await navigator.locks.request('oz.geo.pins.mutate', () => area.setManual(input.value))) {
      input.setAttribute("aria-invalid", "true");
      get("area-action").textContent = text("Use one to six valid GeoHash characters.");
      return;
    }
    pause();
    input.removeAttribute("aria-invalid");
    input.value = "";
    get("area-action").textContent = "";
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
  }
  refresh();
  window.addEventListener("oz:language", refresh);
  document.getElementById("catalog-language")?.addEventListener("change", refresh);
  window.addEventListener("oz:scoped-storage", event => { if (event.key === "oz.navigator.locale") refresh(); });
  get("pin-routes").ontoggle = renderRoutes;
  pins.addEventListener("change", () => { renderRows(); renderRoutes(); });
  area.addEventListener("change", renderHome);
  subscriptions.addEventListener("change", renderRoutes);
}

function createEditor(dialog, pins, original, deviceArea, openDevice, geoip) {
  const home = original?.id === "home";
  dialog.innerHTML = `
    <form id="pin-form" class="oz-pin-form">
      <header><h2 id="pin-editor-title" data-pin-text="${original ? "Edit Pin" : "Add Pin"}"></h2><button type="button" class="oz-pin-close" data-pin-label="Close">×</button></header>
      <label class="oz-pin-field"><span data-pin-text="Name"></span><input id="pin-name" name="name" autocomplete="off" dir="auto" required maxlength="80"></label>
      <label class="oz-pin-field"><span data-pin-text="Finest area"></span><select id="pin-precision"></select></label>
      ${home ? '<button type="button" id="pin-home-location" data-pin-text="Change location"></button>' : `
        <p id="pin-geoip-preview" class="oz-pin-note" hidden></p>
        <div class="oz-pin-map-start"><button type="button" id="pin-open-map" data-pin-text="Place on map"></button><small data-pin-text="OpenStreetMap loads the area you view."></small></div>
        <div id="pin-map-section" hidden>
          <div class="oz-pin-city"><input id="pin-city" list="pin-cities" autocomplete="off" aria-autocomplete="list" data-pin-label="City shortcuts"><datalist id="pin-cities"></datalist><button id="pin-city-go" type="button" data-pin-text="Go"></button></div>
          <div id="pin-map" dir="ltr" tabindex="0" data-pin-label="Place on map"></div>
          <div class="oz-pin-map-tools"><small data-pin-text="Tap the map to place the Pin."></small><button id="pin-map-center" type="button" data-pin-text="Map center"></button></div>
          <p id="pin-map-status" class="oz-pin-feedback" role="status"></p>
        </div>
        <details id="pin-coordinates" class="oz-pin-details"><summary><span data-pin-text="Coordinates"></span> <bdi id="pin-position"></bdi></summary>
          <div class="oz-pin-coords"><label><span data-pin-text="Latitude"></span><input id="pin-latitude" inputmode="decimal" type="number" step="any" min="-90" max="90" dir="ltr"></label>
          <label><span data-pin-text="Longitude"></span><input id="pin-longitude" inputmode="decimal" type="number" step="any" min="-180" max="180" dir="ltr"></label></div>
        </details>`}
      <p id="pin-error" class="oz-pin-feedback" role="alert"></p>
      <div class="oz-pin-buttons">${original && !home ? '<button type="button" id="pin-delete" class="oz-pin-quiet" data-pin-text="Remove"></button>' : ""}<button type="button" id="pin-cancel" data-pin-text="Cancel"></button><button type="submit" id="pin-save" class="oz-pin-accent" data-pin-text="Save"></button></div>
      <div id="pin-delete-confirm" hidden><p data-pin-text="Remove Pin? Linked enrolments and Spots will stop using this area."></p><div class="oz-pin-buttons"><button type="button" id="pin-keep" data-pin-text="Cancel"></button><button type="button" id="pin-remove-final" data-pin-text="Remove"></button></div></div>
    </form>`;
  const get = id => dialog.querySelector("#" + id);
  const name = get("pin-name"), precision = get("pin-precision"), form = get("pin-form");
  name.value = original?.name ?? "";
  const error = get("pin-error");
  const lat = get("pin-latitude"), lon = get("pin-longitude");
  const currentPrecision = () => Number(precision.value);
  let live = true, mapView, previewHash, geoDraft, coordinatesTouched = false, nameTouched = false, mapOpening = false;
  name.oninput = () => { nameTouched = true; };

  function coords() {
    if (!lat || lat.value === "" || lon.value === "") return;
    const latitude = lat.valueAsNumber, longitude = lon.valueAsNumber;
    if (Number.isFinite(latitude) && Number.isFinite(longitude) && Math.abs(latitude) <= 90 && Math.abs(longitude) <= 180) return { lat: latitude, lon: longitude };
  }
  function selection(level) {
    if (home) return (deviceArea.snapshot.area?.geohash || original?.location?.geohash)?.slice(0, level);
    const center = coords();
    if (center) return encodeGeoHash(center.lat, center.lon, level);
  }
  function updateRanges() {
    const center = coords();
    const unchanged = original && center && Math.abs(center.lat-original.lat)<1e-5 && Math.abs(center.lon-original.lon)<1e-5;
    const maximum = geoDraft ? geoDraft.geohash.length : unchanged && original.location?.source === 'geoip' ? original.location.geohash.length : original?.precision === 6 ? 6 : 5;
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
    if (!home) {
      const center = coords();
      get("pin-position").textContent = center ? [center.lat, center.lon].map(value => Number(value.toFixed(5))).join(", ") : "";
      mapView?.draw(center, previewHash);
    }
  }
  function setCenter(center, automatic = false) {
    if (!automatic) { coordinatesTouched = true; geoDraft = undefined; get("pin-geoip-preview").hidden = true; }
    lat.value = String(Number(center.lat.toFixed(6)));
    lon.value = String(Number(center.lon.toFixed(6)));
    error.textContent = "";
    updateRanges();
  }
  function applyGeoIp() {
    if (!live || original || coordinatesTouched || geoDraft) return;
    const location = geoip?.snapshot?.location;
    if (!location?.pinUsable || !/^[0-9bcdefghjkmnpqrstuvwxyz]{3,5}$/.test(location.geohash)) return;
    const box = cellBounds(location.geohash);
    const point = {lat:(box.south+box.north)/2,lon:(box.west+box.east)/2};
    const label = [location.city, location.region, location.country || location.countryCode].filter(Boolean).filter((v,i,a)=>a.indexOf(v)===i).join(" · ");
    geoDraft = location;
    if (!nameTouched && !name.value) name.value = (label || text("Approximate IP location")).slice(0,80);
    const preview = get("pin-geoip-preview");
    preview.textContent = text("Approximate IP location") + (label ? " · " + label : "");
    if (location.provider === "DB-IP") {
      const link = document.createElement("a"); link.href="https://db-ip.com/"; link.target="_blank"; link.rel="noopener noreferrer"; link.textContent="IP Geolocation by DB-IP";
      preview.append(" · ",link);
    }
    preview.hidden = false;
    setCenter(point, true);
    mapView?.centerView(point);
    if (previewHash) mapView?.fitArea(previewHash);
  }
  function fail() { error.textContent = text("Save failed. Check the Pin and try again."); }
  function refresh() {
    localize(dialog);
    if (!home) get("pin-city").placeholder = text("City shortcuts");
    updateRanges();
  }

  dialog.querySelector(".oz-pin-close").onclick = get("pin-cancel").onclick = () => dialog.close();
  if (home) {
    get("pin-home-location").onclick = openDevice;
  } else {
    if (original && Number.isFinite(original.lat) && Number.isFinite(original.lon)) setCenter(original, true);
    lat.oninput = lon.oninput = () => { coordinatesTouched = true; geoDraft = undefined; get("pin-geoip-preview").hidden = true; error.textContent = ""; updateRanges(); };
    lat.onchange = lon.onchange = () => { const center = coords(); if (center) mapView?.centerView(center); };
    get("pin-open-map").onclick = async () => {
      if (mapView || mapOpening) return;
      mapOpening = true;
      const start = dialog.querySelector(".oz-pin-map-start");
      start.hidden = true;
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
          tileError: () => { status.textContent = text("Map unavailable. Enter coordinates below."); get("pin-coordinates").open = true; },
          tileReady: () => { status.textContent = ""; }
        });
        mapView.draw(coords(), previewHash);
        get("pin-map-center").onclick = mapView.chooseCenter;
        const city = get("pin-city"), choices = get("pin-cities");
        const lookup = new Map();
        for (const [name, country, latitude, longitude] of cityShortcuts) {
          const label = name + " · " + country, point = { lat: latitude, lon: longitude };
          choices.append(new Option(label));
          lookup.set(label.toLowerCase(), point);
          if (!lookup.has(name.toLowerCase())) lookup.set(name.toLowerCase(), point);
        }
        const go = () => {
          const point = lookup.get(city.value.trim().toLowerCase());
          if (!point) { status.textContent = text("Choose a city from the list."); return; }
          status.textContent = "";
          mapView.centerView(point, 11);
          get("pin-map").focus({ preventScroll: true });
        };
        get("pin-city-go").onclick = go;
        city.onkeydown = event => { if (event.key === "Enter") { event.preventDefault(); go(); } };
        if (original) get("pin-map").focus({ preventScroll: true });
      } catch {
        if (!live) return;
        get("pin-map-status").textContent = text("Map unavailable. Enter coordinates below.");
        get("pin-coordinates").open = true;
      } finally { mapOpening = false; }
    };
  }
  precision.onchange = () => {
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
    if (!name.value.trim()) { name.focus(); return; }
    const current = original && pins.get(original.id);
    if (original && !current) { fail(); return; }
    const pin = { id: original?.id, name: name.value.trim(), enabled: current?.enabled ?? true, precision: currentPrecision() };
    if (!home) {
      const point = coords();
      if (!point) {
        error.textContent = text("Choose a point on the map or enter valid coordinates.");
        get("pin-coordinates").open = true;
        lat.focus();
        return;
      }
      Object.assign(pin, point, { source: "designated" });
      if (geoDraft) pin.location = geoDraft;
      if (original?.location?.source === 'geoip' && (Math.abs(point.lat-original.lat)>=1e-5 || Math.abs(point.lon-original.lon)>=1e-5)) pin.location = null;
    }
    try { await pins.saveWithLock(pin); dialog.close(); } catch { fail(); }
  };
  refresh();
  return { refresh, opened() {
    if (original) return;
    applyGeoIp();
    geoip?.addEventListener("change", applyGeoIp);
    geoip?.requestLocation();
    // The Add Pin action explicitly opens the map with the selected center;
    // unavailable tiles do not invalidate already populated coordinates.
    void get("pin-open-map").onclick();
  }, dispose() { live = false; geoip?.removeEventListener("change", applyGeoIp); mapView?.dispose(); } };
}

/* OZ resource 077 */
