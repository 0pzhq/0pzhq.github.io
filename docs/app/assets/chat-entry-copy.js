// Static conversation-entry text; no peer, message or workspace data is translated.
const keys=['spotTitle','groupUnavailable','browseSpots','noPrivate','workspaceUnavailable'];
const values={
 en:['Spot conversations','Group conversations are unavailable on this Spot participation service.','Browse Spots ›','No private conversations yet. An accepted INTRO opens a conversation here.','This conversation is unavailable in its owning workspace.'],
 he:['שיחות ספוט','שיחות קבוצתיות אינן זמינות בשירות ההשתתפות בספוט הזה.','עיון בספוטים ›','עדיין אין שיחות פרטיות. INTRO שאושר פותח כאן שיחה.','השיחה אינה זמינה בסביבת העבודה שאליה היא שייכת.'],
 ru:['Общение в Спотах','Групповые беседы недоступны в этом сервисе участия в Споте.','Посмотреть Споты ›','Личных бесед пока нет. После принятого INTRO здесь откроется беседа.','Эта беседа недоступна в своей рабочей области.'],
 ja:['スポットの会話','このスポット参加サービスではグループ会話を利用できません。','スポットを見る ›','プライベートな会話はまだありません。INTROが承認されると、ここに会話が開きます。','この会話は、所属するワークスペースで利用できません。'],
 zh:['地点会话','此地点参与服务不提供群组会话。','浏览地点 ›','还没有私密会话。INTRO 获得接受后，会在这里开启会话。','此会话在其所属工作区中不可用。'],
 ko:['스팟 대화','이 스팟 참여 서비스에서는 그룹 대화를 사용할 수 없습니다.','스팟 둘러보기 ›','아직 비공개 대화가 없습니다. INTRO가 수락되면 여기에 대화가 열립니다.','이 대화는 해당 대화가 속한 작업 공간에서 사용할 수 없습니다.'],
 es:['Conversaciones de Spots','Las conversaciones de grupo no están disponibles en este servicio de participación en Spots.','Explorar Spots ›','Aún no hay conversaciones privadas. Un INTRO aceptado abre una conversación aquí.','Esta conversación no está disponible en el espacio de trabajo al que pertenece.'],
 pt:['Conversas de Spots','Conversas em grupo não estão disponíveis neste serviço de participação em Spots.','Explorar Spots ›','Ainda não há conversas privadas. Um INTRO aceito abre uma conversa aqui.','Esta conversa não está disponível no espaço de trabalho ao qual pertence.'],
 hi:['स्पॉट बातचीत','इस स्पॉट भागीदारी सेवा में समूह बातचीत उपलब्ध नहीं है।','स्पॉट देखें ›','अभी कोई निजी बातचीत नहीं है। INTRO स्वीकार होने पर यहाँ बातचीत खुलती है।','यह बातचीत अपने संबंधित कार्यक्षेत्र में उपलब्ध नहीं है।'],
 de:['Spot-Unterhaltungen','Gruppenunterhaltungen sind in diesem Spot-Teilnahmedienst nicht verfügbar.','Spots entdecken ›','Noch keine privaten Unterhaltungen. Ein angenommenes INTRO öffnet hier eine Unterhaltung.','Diese Unterhaltung ist in ihrem zugehörigen Arbeitsbereich nicht verfügbar.'],
 fr:['Conversations des Spots','Les conversations de groupe ne sont pas disponibles dans ce service de participation aux Spots.','Explorer les Spots ›','Aucune conversation privée pour le moment. Une INTRO acceptée ouvre une conversation ici.','Cette conversation n’est pas disponible dans son espace de travail d’origine.'],
 it:['Conversazioni degli Spot','Le conversazioni di gruppo non sono disponibili in questo servizio di partecipazione agli Spot.','Esplora gli Spot ›','Non ci sono ancora conversazioni private. Un’INTRO accettata apre una conversazione qui.','Questa conversazione non è disponibile nello spazio di lavoro a cui appartiene.'],
 pl:['Rozmowy w Spotach','Rozmowy grupowe są niedostępne w tej usłudze uczestnictwa w Spotach.','Przeglądaj Spoty ›','Nie ma jeszcze prywatnych rozmów. Zaakceptowane INTRO otwiera tutaj rozmowę.','Ta rozmowa jest niedostępna w swoim obszarze roboczym.'],
 uk:['Розмови у Spot','Групові розмови недоступні в цьому сервісі участі у Spot.','Переглянути Spot ›','Приватних розмов ще немає. Після прийняття INTRO тут відкриється розмова.','Ця розмова недоступна у своєму робочому просторі.'],
 nl:['Spotgesprekken','Groepsgesprekken zijn niet beschikbaar in deze Spot-deelnamevoorziening.','Spots bekijken ›','Nog geen privégesprekken. Een geaccepteerde INTRO opent hier een gesprek.','Dit gesprek is niet beschikbaar in de werkruimte waartoe het behoort.'],
 el:['Συνομιλίες Spot','Οι ομαδικές συνομιλίες δεν είναι διαθέσιμες σε αυτή την υπηρεσία συμμετοχής σε Spot.','Περιήγηση στα Spots ›','Δεν υπάρχουν ακόμη ιδιωτικές συνομιλίες. Ένα αποδεκτό INTRO ανοίγει εδώ μια συνομιλία.','Αυτή η συνομιλία δεν είναι διαθέσιμη στον χώρο εργασίας στον οποίο ανήκει.'],
 cs:['Konverzace Spotů','Skupinové konverzace nejsou v této službě účasti ve Spotech dostupné.','Procházet Spoty ›','Zatím žádné soukromé konverzace. Přijaté INTRO zde otevře konverzaci.','Tato konverzace není dostupná ve svém pracovním prostoru.'],
 sv:['Spot-samtal','Gruppsamtal är inte tillgängliga i den här tjänsten för deltagande i Spots.','Bläddra bland Spots ›','Det finns inga privata samtal ännu. Ett accepterat INTRO öppnar ett samtal här.','Det här samtalet är inte tillgängligt i sin tillhörande arbetsyta.']
};
const dictionaries=Object.fromEntries(Object.entries(values).map(([language,items])=>{
 if(items.length!==keys.length)throw Error('Invalid conversation-entry dictionary: '+language);
 return [language,Object.fromEntries(keys.map((key,index)=>[key,items[index]]))];
}));
export function chatEntryText(locale,key){
 const language=String(locale??'en').toLowerCase().replaceAll('_','-').split('-')[0];
 return dictionaries[language]?.[key]??dictionaries.en[key]??key;
}

/* OZ resource 091 */
