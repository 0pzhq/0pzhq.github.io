// Peer-card display copy. Values are presentation only, never identifiers or protocol data.
const peerCopy = {
en:['Anonymous participant','Currently anonymous','Contact','Active on a Topic or Spot','Active','Online','Offline','Acknowledgement pending','Relevant topics','Public Persona badges','Invite to enrol','INVITE TO ENROL','{count} more topics: {topics}'],
he:['משתתף אנונימי','כרגע אנונימי','איש קשר','פעיל בנושא או בספוט','פעיל','מחובר','לא מקוון','ממתין לאישור','נושאים רלוונטיים','תגי פרסונה ציבוריים','הזמנה להצטרף','הזמנה להצטרפות','עוד {count} נושאים: {topics}'],
ru:['Анонимный участник','Сейчас анонимно','Контакт','Активен в теме или споте','Активен','В сети','Не в сети','Ожидается подтверждение','Связанные темы','Публичные значки персоны','Пригласить к участию','ПРИГЛАСИТЬ','Ещё тем: {count}: {topics}'],
es:['Participante anónimo','Actualmente anónimo','Contacto','Activo en un tema o Spot','Activo','En línea','Sin conexión','Confirmación pendiente','Temas relevantes','Insignias públicas de Persona','Invitar a unirse','INVITAR A UNIRSE','{count} temas más: {topics}'],
pt:['Participante anônimo','Anônimo no momento','Contato','Ativo em um tópico ou Spot','Ativo','Online','Offline','Aguardando confirmação','Tópicos relevantes','Emblemas públicos da Persona','Convidar para participar','CONVIDAR PARA PARTICIPAR','Mais {count} tópicos: {topics}'],
hi:['गुमनाम प्रतिभागी','अभी गुमनाम','संपर्क','किसी विषय या स्पॉट पर सक्रिय','सक्रिय','ऑनलाइन','ऑफ़लाइन','पुष्टि की प्रतीक्षा','संबंधित विषय','सार्वजनिक पर्सोना बैज','जुड़ने का निमंत्रण दें','जुड़ने का निमंत्रण दें','और {count} विषय: {topics}'],
ja:['匿名の参加者','現在は匿名','連絡先','トピックまたはスポットで活動中','活動中','オンライン','オフライン','確認待ち','関連トピック','公開ペルソナバッジ','参加を招待','参加を招待','他{count}件のトピック: {topics}'],
ko:['익명 참가자','현재 익명','연락처','주제 또는 스팟에서 활동 중','활동 중','온라인','오프라인','확인 대기 중','관련 주제','공개 페르소나 배지','참여 초대','참여 초대','외 {count}개 주제: {topics}'],
zh:['匿名参与者','当前匿名','联系人','在话题或地点中活跃','活跃','在线','离线','等待确认','相关话题','公开身份徽章','邀请加入','邀请加入','另外 {count} 个话题：{topics}'],
de:['Anonyme teilnehmende Person','Derzeit anonym','Kontakt','In einem Thema oder Spot aktiv','Aktiv','Online','Offline','Bestätigung ausstehend','Relevante Themen','Öffentliche Persona-Abzeichen','Zur Teilnahme einladen','ZUR TEILNAHME EINLADEN','{count} weitere Themen: {topics}'],
fr:['Participant anonyme','Actuellement anonyme','Contact','Actif sur un sujet ou un Spot','Actif','En ligne','Hors ligne','Confirmation en attente','Sujets pertinents','Badges publics de Persona','Inviter à participer','INVITER À PARTICIPER','{count} autres sujets : {topics}'],
it:['Partecipante anonimo','Attualmente anonimo','Contatto','Attivo in un argomento o Spot','Attivo','Online','Offline','Conferma in attesa','Argomenti pertinenti','Badge pubblici della Persona','Invita a partecipare','INVITA A PARTECIPARE','Altri {count} argomenti: {topics}'],
pl:['Anonimowy uczestnik','Obecnie anonimowo','Kontakt','Aktywność w temacie lub Spocie','Aktywny','Online','Offline','Oczekiwanie na potwierdzenie','Powiązane tematy','Publiczne odznaki Persony','Zaproś do udziału','ZAPROŚ DO UDZIAŁU','Więcej tematów ({count}): {topics}'],
uk:['Анонімний учасник','Зараз анонімно','Контакт','Активність у темі або Споті','Активно','У мережі','Не в мережі','Очікується підтвердження','Пов’язані теми','Публічні відзнаки Персони','Запросити до участі','ЗАПРОСИТИ ДО УЧАСТІ','Ще тем: {count}: {topics}'],
nl:['Anonieme deelnemer','Momenteel anoniem','Contact','Actief in een Topic of Spot','Actief','Online','Offline','Wacht op bevestiging','Relevante Topics','Openbare Persona-badges','Uitnodigen om deel te nemen','UITNODIGEN OM DEEL TE NEMEN','Nog {count} Topics: {topics}'],
el:['Ανώνυμος συμμετέχων','Αυτή τη στιγμή ανώνυμα','Επαφή','Ενεργός σε Θέμα ή Spot','Ενεργός','Συνδεδεμένος','Εκτός σύνδεσης','Αναμένεται επιβεβαίωση','Σχετικά θέματα','Δημόσια σήματα Περσόνας','Πρόσκληση συμμετοχής','ΠΡΟΣΚΛΗΣΗ ΣΥΜΜΕΤΟΧΗΣ','Ακόμη {count} θέματα: {topics}'],
cs:['Anonymní účastník','Právě anonymně','Kontakt','Aktivní v tématu nebo Spotu','Aktivní','Online','Offline','Čeká se na potvrzení','Související témata','Veřejné odznaky Persony','Pozvat k účasti','POZVAT K ÚČASTI','Další témata ({count}): {topics}'],
sv:['Anonym deltagare','Anonym just nu','Kontakt','Aktiv i ett ämne eller en Spot','Aktiv','Online','Offline','Väntar på bekräftelse','Relevanta ämnen','Personans offentliga märken','Bjud in till deltagande','BJUD IN TILL DELTAGANDE','Ytterligare {count} ämnen: {topics}']
};
const keys=['anonymousParticipant','anonymous','contact','activeContext','active','online','offline','ackPending','relevantTopics','badges','inviteTitle','inviteButton','moreTopics'];
export function peerText(locale,key,values={}) {
 const language=String(locale??'').toLowerCase().split(/[-_]/)[0];
 const message=(peerCopy[language]??peerCopy.en)[keys.indexOf(key)] ?? '';
 return message.replace(/\{(\w+)\}/g,(token,name)=>Object.hasOwn(values,name)?String(values[name]):token);
}

/* OZ resource 091 */
