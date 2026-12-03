// Authored Topic invitation and participation text. Values never include user data.
const keys = ['joinClipboard','foundClipboard','joinLabel','foundLabel','copy','copied','invite','challengePrompt','earnPrompt','challenge','qualify','people','relevant','enrolToUse','disconnected'];
const editions = {
 en: ['Join me here on OZ!','Found this on OZ!','Join me here :','Found this on OZ :','Copy Topic invitation','Copied to clipboard','INVITE','Challenge someone','Earn the badge','CHALLENGE','QUALIFY','PEOPLE','RELEVANT','Enrol to use','Disconnected'],
 he: ['בואו להצטרף אליי כאן ב־OZ!','מצאתי את זה ב־OZ!','בואו להצטרף אליי כאן:','מצאתי את זה ב־OZ:','העתקת הזמנה לנושא','הועתק ללוח','הזמנה','אתגרו מישהו','השיגו את התג','אתגר','קבלת זכאות','אנשים','רלוונטיים','יש להירשם כדי להשתמש','לא מחובר'],
 ru: ['Присоединяйтесь ко мне в OZ!','Найдено в OZ!','Присоединяйтесь ко мне:','Найдено в OZ:','Копировать приглашение в тему','Скопировано в буфер','ПРИГЛАСИТЬ','Бросить вызов','Получить значок','ВЫЗОВ','ПОЛУЧИТЬ ДОСТУП','ЛЮДИ','ПО ТЕМЕ','Запишитесь, чтобы использовать','Нет подключения'],
 ja: ['OZで一緒に参加しませんか！','OZで見つけました！','ここで一緒に参加しませんか：','OZで見つけました：','トピックへの招待をコピー','クリップボードにコピーしました','招待','誰かにチャレンジ','バッジを獲得','チャレンジ','資格を得る','参加者','関連','参加登録して利用','切断中'],
 zh: ['来 OZ 和我一起参与吧！','我在 OZ 发现了这个！','来这里和我一起参与：','我在 OZ 发现了这个：','复制话题邀请','已复制到剪贴板','邀请','向他人发起挑战','赢取徽章','挑战','获得资格','参与者','相关','加入后使用','已断开'],
 ko: ['OZ에서 함께해요!','OZ에서 이걸 발견했어요!','여기서 함께해요:','OZ에서 발견했어요:','토픽 초대 복사','클립보드에 복사됨','초대','다른 사람에게 도전','배지 획득','도전','자격 얻기','사람','관련','참여 등록 후 사용','연결 끊김'],
 es: ['¡Únete a mí aquí en OZ!','¡Encontré esto en OZ!','Únete a mí aquí:','Encontré esto en OZ:','Copiar invitación al tema','Copiado al portapapeles','INVITAR','Reta a alguien','Consigue la insignia','RETAR','OBTENER ACCESO','PERSONAS','RELACIONADOS','Inscríbete para usar','Desconectado'],
 pt: ['Venha participar comigo no OZ!','Encontrei isto no OZ!','Venha participar comigo:','Encontrei isto no OZ:','Copiar convite para o tópico','Copiado para a área de transferência','CONVIDAR','Desafie alguém','Conquiste o emblema','DESAFIAR','QUALIFICAR','PESSOAS','RELACIONADOS','Inscreva-se para usar','Desconectado'],
 hi: ['OZ पर यहाँ मेरे साथ जुड़ें!','मुझे यह OZ पर मिला!','यहाँ मेरे साथ जुड़ें:','मुझे यह OZ पर मिला:','विषय का निमंत्रण कॉपी करें','क्लिपबोर्ड पर कॉपी हुआ','निमंत्रण दें','किसी को चुनौती दें','बैज पाएँ','चुनौती दें','योग्यता पाएँ','लोग','संबंधित','इस्तेमाल के लिए भाग लें','कनेक्शन नहीं है'],
 de: ['Mach hier bei OZ mit!','Das habe ich auf OZ gefunden!','Mach hier mit:','Auf OZ gefunden:','Topic-Einladung kopieren','In die Zwischenablage kopiert','EINLADEN','Jemanden herausfordern','Badge verdienen','HERAUSFORDERN','QUALIFIZIEREN','PERSONEN','RELEVANT','Zum Verwenden anmelden','Nicht verbunden'],
 fr: ['Rejoignez-moi ici sur OZ !','J’ai trouvé ceci sur OZ !','Rejoignez-moi ici :','Trouvé sur OZ :','Copier l’invitation au Topic','Copié dans le presse-papiers','INVITER','Défier quelqu’un','Obtenir le badge','DÉFIER','SE QUALIFIER','PERSONNES','PERTINENTS','Inscrivez-vous pour utiliser','Déconnecté'],
 it: ['Unisciti a me qui su OZ!','Ho trovato questo su OZ!','Unisciti a me qui:','Trovato su OZ:','Copia l’invito al Topic','Copiato negli appunti','INVITA','Sfida qualcuno','Ottieni il badge','SFIDA','QUALIFICATI','PERSONE','PERTINENTI','Iscriviti per usare','Disconnesso'],
 pl: ['Dołącz do mnie tutaj w OZ!','Znaleziono w OZ!','Dołącz do mnie tutaj:','Znalezione w OZ:','Kopiuj zaproszenie do Topic','Skopiowano do schowka','ZAPROŚ','Rzuć komuś wyzwanie','Zdobądź odznakę','WYZWANIE','ZDOBĄDŹ DOSTĘP','OSOBY','POWIĄZANE','Dołącz, aby używać','Rozłączono'],
 uk: ['Приєднуйтеся до мене тут, в OZ!','Знайдено в OZ!','Приєднуйтеся до мене тут:','Знайдено в OZ:','Копіювати запрошення до теми','Скопійовано в буфер','ЗАПРОСИТИ','Кинути комусь виклик','Отримати значок','ВИКЛИК','ОТРИМАТИ ДОСТУП','ЛЮДИ','ПОВ’ЯЗАНІ','Приєднайтеся, щоб користуватися','Відключено'],
 nl: ['Doe hier met me mee op OZ!','Dit vond ik op OZ!','Doe hier met me mee:','Gevonden op OZ:','Topic-uitnodiging kopiëren','Gekopieerd naar klembord','UITNODIGEN','Daag iemand uit','Verdien de badge','UITDAGEN','KWALIFICEREN','MENSEN','RELEVANT','Meld je aan om te gebruiken','Verbinding verbroken'],
 el: ['Ελάτε μαζί μου εδώ στο OZ!','Το βρήκα στο OZ!','Ελάτε μαζί μου εδώ:','Το βρήκα στο OZ:','Αντιγραφή πρόσκλησης Topic','Αντιγράφηκε στο πρόχειρο','ΠΡΟΣΚΛΗΣΗ','Προκαλέστε κάποιον','Κερδίστε το σήμα','ΠΡΟΚΛΗΣΗ','ΑΠΟΚΤΗΣΗ ΠΡΟΣΒΑΣΗΣ','ΑΤΟΜΑ','ΣΧΕΤΙΚΑ','Εγγραφείτε για χρήση','Αποσυνδέθηκε'],
 cs: ['Přidejte se ke mně tady v OZ!','Nalezeno v OZ!','Přidejte se ke mně:','Nalezeno v OZ:','Kopírovat pozvánku k Topic','Zkopírováno do schránky','POZVAT','Vyzvat někoho','Získat odznak','VÝZVA','ZÍSKAT PŘÍSTUP','LIDÉ','SOUVISEJÍCÍ','Pro použití se přihlaste','Odpojeno'],
 sv: ['Häng med mig här på OZ!','Det här hittade jag på OZ!','Häng med mig här:','Hittat på OZ:','Kopiera Topic-inbjudan','Kopierat till urklipp','BJUD IN','Utmana någon','Få märket','UTMANA','KVALIFICERA','PERSONER','RELEVANTA','Anmäl dig för att använda','Frånkopplad']
};
const dictionaries = Object.fromEntries(Object.entries(editions).map(([language,values]) => {
  if(values.length!==keys.length) throw Error('Invalid Topic dictionary: '+language);
  return [language,Object.fromEntries(keys.map((key,index)=>[key,values[index]]))];
}));
export function topicCopy(locale,key) {
  const language=String(locale || 'en').toLowerCase().replaceAll('_','-').split('-')[0];
  return dictionaries[language]?.[key] ?? dictionaries.en[key] ?? key;
}

/* OZ resource 091 */
