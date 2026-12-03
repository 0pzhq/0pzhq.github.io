// Pin filters affect presentation only. All routes keep their existing subscribers.
const copy = {
  en: {peerHere:'Active participants on this Topic',peerBelow:'Active participants below this Topic',pins:'Pins', all:'All Pins', radar:'Radar center', near:'Near Pins', none:'No active Pins', listening:'Listening in', via:'Heard through', awaiting:'Waiting for Spot announcements.', offline:'Offline · awaiting geographic coverage.', rejected:'Geographic subscription rejected', connecting:'Connecting to the selected areas…', noSpots:'No current Spots in this view.', center:'Pin center'},
  he: {peerHere:'משתתפים פעילים בנושא זה',peerBelow:'משתתפים פעילים בנושאי המשנה',pins:'נעיצות', all:'כל הנעיצות', radar:'מרכז הרדאר', near:'בקרבת הנעיצות', none:'אין נעיצות פעילות', listening:'האזנה באזור', via:'התקבל דרך', awaiting:'בהמתנה לפרסומי ספוטים.', offline:'לא מקוון · בהמתנה לכיסוי גאוגרפי.', rejected:'המינוי הגאוגרפי נדחה', connecting:'מתבצע חיבור לאזורים שנבחרו…', noSpots:'אין ספוטים פעילים בתצוגה זו.', center:'מרכז הנעיצה'},
  ru: {peerHere:'Активные участники этой темы',peerBelow:'Активные участники вложенных тем',pins:'Метки', all:'Все метки', radar:'Центр радара', near:'Рядом с метками', none:'Нет активных меток', listening:'Прослушивание', via:'Получено через', awaiting:'Ожидание объявлений о спотах.', offline:'Нет подключения · ожидание географического покрытия.', rejected:'Географическая подписка отклонена', connecting:'Подключение к выбранным областям…', noSpots:'В этой области пока нет активных спотов.', center:'Центр метки'},
  es: {peerHere:'Participantes activos en este tema',peerBelow:'Participantes activos en los subtemas',pins:'Pines',all:'Todos los Pines',radar:'Centro del radar',near:'Cerca de los Pines',none:'No hay Pines activos',listening:'Escuchando en',via:'Recibido a través de',awaiting:'Esperando anuncios de Spots.',offline:'Sin conexión · esperando cobertura geográfica.',rejected:'Suscripción geográfica rechazada',connecting:'Conectando con las áreas elegidas…',noSpots:'No hay Spots activos en esta vista.',center:'Centro del Pin'},
  pt: {peerHere:'Participantes ativos neste tópico',peerBelow:'Participantes ativos nos subtópicos',pins:'Pins',all:'Todos os Pins',radar:'Centro do radar',near:'Perto dos Pins',none:'Nenhum Pin ativo',listening:'Escutando em',via:'Recebido via',awaiting:'Aguardando anúncios de Spots.',offline:'Offline · aguardando cobertura geográfica.',rejected:'Assinatura geográfica rejeitada',connecting:'Conectando às áreas selecionadas…',noSpots:'Nenhum Spot ativo nesta tela.',center:'Centro do Pin'},
  hi: {peerHere:'इस विषय में सक्रिय सदस्य',peerBelow:'उपविषयों में सक्रिय सदस्य',pins:'पिन',all:'सभी पिन',radar:'रडार का केंद्र',near:'पिन के पास',none:'कोई सक्रिय पिन नहीं',listening:'इन इलाकों की गतिविधि सुन रहे हैं',via:'इसके ज़रिए मिला',awaiting:'स्पॉट की सूचनाओं की प्रतीक्षा है।',offline:'ऑफ़लाइन · भौगोलिक कवरेज की प्रतीक्षा है।',rejected:'भौगोलिक सदस्यता अस्वीकार हुई',connecting:'चुने हुए इलाकों से जुड़ रहे हैं…',noSpots:'इस दृश्य में अभी कोई स्पॉट नहीं है।',center:'पिन का केंद्र'},
  ja: {peerHere:'このトピックで活動中の参加者',peerBelow:'サブトピックで活動中の参加者',pins:'ピン',all:'すべてのピン',radar:'レーダーの中心',near:'ピンの近く',none:'有効なピンがありません',listening:'受信中のエリア',via:'経由したピン',awaiting:'スポットの情報を待っています。',offline:'オフライン · エリアの接続待ち',rejected:'エリアの購読が拒否されました',connecting:'選択したエリアに接続中…',noSpots:'このビューに有効なスポットはありません。',center:'ピンの中心'},
  ko: {peerHere:'이 주제에서 활동 중인 참여자',peerBelow:'하위 주제에서 활동 중인 참여자',pins:'핀',all:'모든 핀',radar:'레이더 중심',near:'핀 근처',none:'활성 핀 없음',listening:'수신 중인 지역',via:'수신 경로',awaiting:'스팟 소식을 기다리는 중입니다.',offline:'오프라인 · 지역 연결 대기 중',rejected:'지역 구독이 거부되었습니다',connecting:'선택한 지역에 연결 중…',noSpots:'이 화면에 활성 스팟이 없습니다.',center:'핀 중심'},
  de: {"peerHere":"Aktive Teilnehmende in diesem Topic","peerBelow":"Aktive Teilnehmende in untergeordneten Topics","pins":"Pins","all":"Alle Pins","radar":"Radarzentrum","near":"In der Nähe von Pins","none":"Keine aktiven Pins","listening":"Empfangsbereich","via":"Empfangen über","awaiting":"Warten auf Spot-Ankündigungen.","offline":"Offline · Warten auf geografische Abdeckung.","rejected":"Geografisches Abonnement abgelehnt","connecting":"Verbindung mit den ausgewählten Bereichen wird hergestellt…","noSpots":"Keine aktuellen Spots in dieser Ansicht.","center":"Pin-Zentrum"},
  fr: {"peerHere":"Participants actifs dans ce Topic","peerBelow":"Participants actifs dans les Topics associés","pins":"Pins","all":"Tous les Pins","radar":"Centre du radar","near":"Près des Pins","none":"Aucun Pin actif","listening":"Écoute dans","via":"Reçu par","awaiting":"En attente des annonces de Spots.","offline":"Hors ligne · en attente de couverture géographique.","rejected":"Abonnement géographique refusé","connecting":"Connexion aux zones sélectionnées…","noSpots":"Aucun Spot actuel dans cette vue.","center":"Centre du Pin"},
  it: {"peerHere":"Partecipanti attivi in questo Topic","peerBelow":"Partecipanti attivi nei Topic subordinati","pins":"Pin","all":"Tutti i Pin","radar":"Centro radar","near":"Vicino ai Pin","none":"Nessun Pin attivo","listening":"In ascolto in","via":"Ricevuto tramite","awaiting":"In attesa degli annunci degli Spot.","offline":"Offline · in attesa di copertura geografica.","rejected":"Abbonamento geografico rifiutato","connecting":"Connessione alle aree selezionate…","noSpots":"Nessuno Spot attuale in questa vista.","center":"Centro del Pin"},
  pl: {"peerHere":"Aktywni uczestnicy tego Topic","peerBelow":"Aktywni uczestnicy podrzędnych Topic","pins":"Piny","all":"Wszystkie Piny","radar":"Środek radaru","near":"W pobliżu Pinów","none":"Brak aktywnych Pinów","listening":"Nasłuchiwanie w","via":"Odebrano przez","awaiting":"Oczekiwanie na ogłoszenia Spotów.","offline":"Offline · oczekiwanie na zasięg geograficzny.","rejected":"Subskrypcja geograficzna odrzucona","connecting":"Łączenie z wybranymi obszarami…","noSpots":"Brak aktualnych Spotów w tym widoku.","center":"Środek Pinu"},
  uk: {"peerHere":"Активні учасники цієї теми","peerBelow":"Активні учасники підтем","pins":"Піни","all":"Усі піни","radar":"Центр радара","near":"Поблизу пінів","none":"Немає активних пінів","listening":"Прослуховування в","via":"Отримано через","awaiting":"Очікування оголошень про Spot.","offline":"Офлайн · очікування географічного покриття.","rejected":"Географічну підписку відхилено","connecting":"Підключення до вибраних областей…","noSpots":"У цьому поданні немає поточних Spot.","center":"Центр піна"},
  nl: {"peerHere":"Actieve deelnemers aan dit Topic","peerBelow":"Actieve deelnemers aan onderliggende Topics","pins":"Pins","all":"Alle Pins","radar":"Radarcentrum","near":"In de buurt van Pins","none":"Geen actieve Pins","listening":"Luisteren in","via":"Ontvangen via","awaiting":"Wachten op Spot-aankondigingen.","offline":"Offline · wachten op geografische dekking.","rejected":"Geografisch abonnement geweigerd","connecting":"Verbinding maken met de geselecteerde gebieden…","noSpots":"Geen actuele Spots in deze weergave.","center":"Midden van de Pin"},
  el: {"peerHere":"Ενεργοί συμμετέχοντες σε αυτό το Topic","peerBelow":"Ενεργοί συμμετέχοντες στα υποκείμενα Topics","pins":"Pins","all":"Όλα τα Pins","radar":"Κέντρο ραντάρ","near":"Κοντά στα Pins","none":"Δεν υπάρχουν ενεργά Pins","listening":"Ακρόαση στην περιοχή","via":"Λήψη μέσω","awaiting":"Αναμονή για ανακοινώσεις Spot.","offline":"Εκτός σύνδεσης · αναμονή γεωγραφικής κάλυψης.","rejected":"Η γεωγραφική συνδρομή απορρίφθηκε","connecting":"Σύνδεση στις επιλεγμένες περιοχές…","noSpots":"Δεν υπάρχουν τρέχοντα Spots σε αυτή την προβολή.","center":"Κέντρο του Pin"},
  cs: {"peerHere":"Aktivní účastníci tohoto Topic","peerBelow":"Aktivní účastníci podřízených Topic","pins":"Piny","all":"Všechny Piny","radar":"Střed radaru","near":"V blízkosti Pinů","none":"Žádné aktivní Piny","listening":"Naslouchání v oblasti","via":"Přijato přes","awaiting":"Čekání na oznámení Spotů.","offline":"Offline · čekání na geografické pokrytí.","rejected":"Geografický odběr zamítnut","connecting":"Připojování k vybraným oblastem…","noSpots":"V tomto zobrazení nejsou žádné aktuální Spoty.","center":"Střed Pinu"},
  sv: {"peerHere":"Aktiva deltagare i detta Topic","peerBelow":"Aktiva deltagare i underordnade Topics","pins":"Pins","all":"Alla Pins","radar":"Radarcentrum","near":"Nära Pins","none":"Inga aktiva Pins","listening":"Lyssnar i","via":"Mottaget via","awaiting":"Väntar på Spot-annonser.","offline":"Offline · väntar på geografisk täckning.","rejected":"Geografisk prenumeration avvisad","connecting":"Ansluter till de valda områdena…","noSpots":"Inga aktuella Spots i den här vyn.","center":"Pinens mitt"},
  zh: {peerHere:'此话题的活跃参与者',peerBelow:'子话题的活跃参与者',pins:'图钉',all:'所有图钉',radar:'雷达中心',near:'图钉附近',none:'没有已启用的图钉',listening:'正在接收的区域',via:'接收来源',awaiting:'正在等待地点公告。',offline:'离线 · 正在等待区域覆盖',rejected:'区域订阅被拒绝',connecting:'正在连接到所选区域…',noSpots:'此视图中暂无活跃地点。',center:'图钉中心'}
};
export function pinViewText(locale) {
  return copy[String(locale).toLowerCase().split('-')[0]] ?? copy.en;
}
// The current view always refers to a real, enabled, resolved Pin. Callers
// persist this choice once; invalid legacy selections are migrated, not rerolled
// on each render. The scope is supplied by PinCollection.enabled().
export function selectValidPinId(scope, preferred = [], random = Math.random) {
  if (!scope.length) return '';
  for (const id of preferred) if (id && scope.some(pin => pin.id === id)) return id;
  return scope[Math.min(scope.length - 1, Math.max(0, Math.floor(random() * scope.length) || 0))].id;
}
export function renderViewSelector(select, label, scope, selected, text, radar=false) {
  const options = scope.map(pin => [pin.id,pin.name]);
  if (!scope.length) options.push(['',text.none]);
  const signature = JSON.stringify(options);
  if (select.dataset.options !== signature) {
    select.replaceChildren(...options.map(([value,name]) => new Option(name,value)));
    select.dataset.options = signature;
  }
  select.value = selectValidPinId(scope, [selected]);
  select.disabled = options.length < 2;
  label.textContent = radar ? text.radar : text.pins;
  select.title = scope.map(pin => pin.name).join(' · ');
  select.dir = 'auto';
  return select.value;
}
export function spotOrigins(record, cell, scope, precision, minReceivedAt) {
  const routes = Object.entries(record.routes ?? {}).filter(([,at]) => minReceivedAt == null || at > minReceivedAt).map(([path]) => path.split('/')[3]).filter(Boolean);
  return scope.filter(pin => {
    if (!routes.some(prefix => pin.geohash.startsWith(prefix))) return false;
    if (!precision) return true;
    const digits = Math.min(precision,pin.geohash.length);
    return cell.length >= digits && pin.geohash.slice(0,digits) === cell.slice(0,digits);
  });
}

/* OZ resource 067 */

/* OZ resource 091 */
