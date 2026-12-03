// Shared Spot rows use the same six windows, normalization and activity bins as Explore.
export function spotText054(locale = 'en') {
  const en = {now:'NOW',my:'MY SPOTS',member:'SPOTS',online:'ONLINE SPOTS',radar:'RADAR',activity:'ACTIVITY',owner:'OWNER',abc:'ABC',near:'Near',further:'Further',far:'Far',widest:'Wider',range:'Range',visitors:'visitors',members:'members',edit:'EDIT',pin:'Pin',unknown:'Unavailable',coverage:'Approximate area covered per pin',noOwned:'No Spots published by this Persona.',noMember:'No enrolled Spots for this Persona.',noNew:'No new Spots in this view.'};
  const other = {
    he:{now:'עכשיו',my:'הספוטים שלי',member:'ספוטים',online:'ספוטים ברשת',radar:'רדאר',activity:'פעילות',owner:'שלי קודם',abc:'א–ת',near:'קרוב',further:'רחוק יותר',far:'רחוק',widest:'הכי רחוק',range:'טווח',visitors:'מבקרים',members:'חברים',edit:'עריכה',pin:'נעיצה',unknown:'לא זמין',coverage:'שטח כיסוי משוער לכל נעיצה',noOwned:'אין ספוטים שפורסמו בפרסונה הזו.',noMember:'אין ספוטים שהפרסונה הזו הצטרפה אליהם.',noNew:'אין ספוטים חדשים בתצוגה הזו.'},
    ru:{now:'СЕЙЧАС',my:'МОИ СПОТЫ',member:'СПОТЫ',online:'ОНЛАЙН',radar:'РАДАР',activity:'АКТИВНОСТЬ',owner:'МОИ ПЕРВЫМИ',abc:'А–Я',near:'Рядом',further:'Дальше',far:'Далеко',widest:'Шире',range:'Радиус',visitors:'посетителей',members:'участников',edit:'ИЗМЕНИТЬ',pin:'Метка',unknown:'Недоступно',coverage:'Примерная область каждой метки',noOwned:'У этой персоны пока нет своих спотов.',noMember:'У этой персоны пока нет спотов с участием.',noNew:'В этой области нет новых спотов.'},
    hi:{now:'अभी',my:'मेरे स्पॉट',member:'स्पॉट',online:'ऑनलाइन स्पॉट',radar:'रडार',activity:'गतिविधि',owner:'मेरे पहले',abc:'अ–ह',near:'पास',further:'और दूर',far:'दूर',widest:'व्यापक',range:'दायरा',visitors:'आगंतुक',members:'सदस्य',edit:'संपादित',pin:'पिन',unknown:'उपलब्ध नहीं',coverage:'हर पिन का अनुमानित क्षेत्र',noOwned:'इस पर्सोना ने कोई स्पॉट प्रकाशित नहीं किया है।',noMember:'यह पर्सोना किसी स्पॉट का सदस्य नहीं है।',noNew:'इस दृश्य में कोई नया स्पॉट नहीं है।'},
    es:{now:'AHORA',my:'MIS SPOTS',member:'SPOTS',online:'SPOTS EN LÍNEA',radar:'RADAR',activity:'ACTIVIDAD',owner:'LOS MÍOS PRIMERO',abc:'A–Z',near:'Cerca',further:'Más lejos',far:'Lejos',widest:'Más amplio',range:'Alcance',visitors:'visitantes',members:'miembros',edit:'EDITAR',pin:'Pin',unknown:'No disponible',coverage:'Área aproximada que abarca cada Pin',noOwned:'Esta persona aún no ha publicado ningún Spot.',noMember:'Esta persona aún no se ha unido a ningún Spot.',noNew:'No hay Spots nuevos en esta vista.'},
    pt:{now:'AGORA',my:'MEUS SPOTS',member:'SPOTS',online:'SPOTS ONLINE',radar:'RADAR',activity:'ATIVIDADE',owner:'MEUS PRIMEIRO',abc:'A–Z',near:'Perto',further:'Mais longe',far:'Longe',widest:'Mais amplo',range:'Alcance',visitors:'visitantes',members:'membros',edit:'EDITAR',pin:'Pin',unknown:'Indisponível',coverage:'Área aproximada coberta por cada Pin',noOwned:'Esta persona ainda não publicou nenhum Spot.',noMember:'Esta persona ainda não participa de nenhum Spot.',noNew:'Nenhum Spot novo nesta tela.'},
    ja:{now:'いま',my:'マイスポット',member:'スポット',online:'オンラインのスポット',radar:'レーダー',activity:'アクティビティ',owner:'自分のスポット優先',abc:'名前順',near:'近い',further:'やや遠い',far:'遠い',widest:'広域',range:'範囲',visitors:'訪問者',members:'メンバー',edit:'編集',pin:'ピン',unknown:'不明',coverage:'ピンごとのおおよその範囲',noOwned:'このペルソナが公開したスポットはありません。',noMember:'このペルソナはまだスポットに参加していません。',noNew:'新しいスポットはありません。'},
    ko:{now:'지금',my:'내 스팟',member:'스팟',online:'온라인 스팟',radar:'레이더',activity:'활동',owner:'내 스팟 먼저',abc:'이름순',near:'가까움',further:'조금 멂',far:'멀리',widest:'넓은 범위',range:'범위',visitors:'방문자',members:'멤버',edit:'편집',pin:'핀',unknown:'확인 불가',coverage:'핀마다 적용되는 대략적인 범위',noOwned:'이 페르소나가 공개한 스팟이 없습니다.',noMember:'이 페르소나가 참여한 스팟이 없습니다.',noNew:'이 화면에 새 스팟이 없습니다.'},
    zh:{now:'此刻',my:'我的地点',member:'地点',online:'在线地点',radar:'雷达',activity:'活跃度',owner:'我的优先',abc:'按名称',near:'附近',further:'稍远',far:'较远',widest:'更广',range:'范围',visitors:'访客',members:'成员',edit:'编辑',pin:'图钉',unknown:'不可用',coverage:'每个图钉的大致覆盖范围',noOwned:'当前身份还没有发布地点。',noMember:'当前身份还没有加入任何地点。',noNew:'此视图中没有新地点。'}
  };
  const modes={
    en:{visitorMode:'VISITOR',memberMode:'MEMBER',notEnrolled:'Not enrolled'},
    he:{visitorMode:'מבקר',memberMode:'חבר',notEnrolled:'לא רשום'},
    ru:{visitorMode:'ГОСТЬ',memberMode:'УЧАСТНИК',notEnrolled:'Нет участия'},
    hi:{visitorMode:'आगंतुक',memberMode:'सदस्य',notEnrolled:'सदस्य नहीं'},
    es:{visitorMode:'VISITANTE',memberMode:'MIEMBRO',notEnrolled:'Sin inscripción'},
    pt:{visitorMode:'VISITANTE',memberMode:'MEMBRO',notEnrolled:'Sem inscrição'},
    ja:{visitorMode:'訪問者',memberMode:'メンバー',notEnrolled:'未参加'},
    ko:{visitorMode:'방문자',memberMode:'멤버',notEnrolled:'미참여'},
    zh:{visitorMode:'访客',memberMode:'成员',notEnrolled:'未加入'}
  };
  Object.assign(other, {"de": {"now": "JETZT", "my": "MEINE SPOTS", "member": "SPOTS", "online": "ONLINE-SPOTS", "radar": "RADAR", "activity": "AKTIVITÄT", "owner": "EIGENE ZUERST", "abc": "A–Z", "near": "Nah", "further": "Weiter", "far": "Fern", "widest": "Weiterer Bereich", "range": "Reichweite", "visitors": "Besucher", "members": "Mitglieder", "edit": "BEARBEITEN", "pin": "Pin", "unknown": "Nicht verfügbar", "coverage": "Ungefährer Bereich pro Pin", "noOwned": "Diese Persona hat keine Spots veröffentlicht.", "noMember": "Diese Persona ist keinen Spots beigetreten.", "noNew": "Keine neuen Spots in dieser Ansicht."}, "fr": {"now": "MAINTENANT", "my": "MES SPOTS", "member": "SPOTS", "online": "SPOTS EN LIGNE", "radar": "RADAR", "activity": "ACTIVITÉ", "owner": "LES MIENS D’ABORD", "abc": "A–Z", "near": "Proche", "further": "Plus loin", "far": "Loin", "widest": "Plus large", "range": "Portée", "visitors": "visiteurs", "members": "membres", "edit": "MODIFIER", "pin": "Pin", "unknown": "Indisponible", "coverage": "Zone approximative couverte par Pin", "noOwned": "Cette Persona n’a publié aucun Spot.", "noMember": "Cette Persona n’a rejoint aucun Spot.", "noNew": "Aucun nouveau Spot dans cette vue."}, "it": {"now": "ORA", "my": "I MIEI SPOT", "member": "SPOT", "online": "SPOT ONLINE", "radar": "RADAR", "activity": "ATTIVITÀ", "owner": "I MIEI PER PRIMI", "abc": "A–Z", "near": "Vicino", "further": "Più lontano", "far": "Lontano", "widest": "Più ampio", "range": "Raggio", "visitors": "visitatori", "members": "membri", "edit": "MODIFICA", "pin": "Pin", "unknown": "Non disponibile", "coverage": "Area approssimativa coperta da ogni Pin", "noOwned": "Questa Persona non ha pubblicato Spot.", "noMember": "Questa Persona non partecipa ad alcuno Spot.", "noNew": "Nessun nuovo Spot in questa vista."}, "pl": {"now": "TERAZ", "my": "MOJE SPOTY", "member": "SPOTY", "online": "SPOTY ONLINE", "radar": "RADAR", "activity": "AKTYWNOŚĆ", "owner": "MOJE NAJPIERW", "abc": "A–Z", "near": "Blisko", "further": "Dalej", "far": "Daleko", "widest": "Szerzej", "range": "Zasięg", "visitors": "odwiedzający", "members": "uczestnicy", "edit": "EDYTUJ", "pin": "Pin", "unknown": "Niedostępne", "coverage": "Przybliżony obszar każdego Pinu", "noOwned": "Ta Persona nie opublikowała żadnych Spotów.", "noMember": "Ta Persona nie dołączyła do żadnych Spotów.", "noNew": "Brak nowych Spotów w tym widoku."}, "uk": {"now": "ЗАРАЗ", "my": "МОЇ СПОТИ", "member": "СПОТИ", "online": "СПОТИ ОНЛАЙН", "radar": "РАДАР", "activity": "АКТИВНІСТЬ", "owner": "МОЇ СПОЧАТКУ", "abc": "А–Я", "near": "Поруч", "further": "Далі", "far": "Далеко", "widest": "Ширше", "range": "Радіус", "visitors": "відвідувачі", "members": "учасники", "edit": "РЕДАГУВАТИ", "pin": "Пін", "unknown": "Недоступно", "coverage": "Приблизна зона покриття кожного Піна", "noOwned": "Ця Персона не опублікувала жодного Споту.", "noMember": "Ця Персона не долучилася до жодного Споту.", "noNew": "У цьому поданні немає нових Спотів."}, "nl": {"now": "NU", "my": "MIJN SPOTS", "member": "SPOTS", "online": "ONLINE SPOTS", "radar": "RADAR", "activity": "ACTIVITEIT", "owner": "EIGEN EERST", "abc": "A–Z", "near": "Dichtbij", "further": "Verder", "far": "Ver", "widest": "Breder", "range": "Bereik", "visitors": "bezoekers", "members": "leden", "edit": "BEWERKEN", "pin": "Pin", "unknown": "Niet beschikbaar", "coverage": "Geschat bereik per Pin", "noOwned": "Deze Persona heeft geen Spots gepubliceerd.", "noMember": "Deze Persona neemt aan geen Spots deel.", "noNew": "Geen nieuwe Spots in deze weergave."}, "el": {"now": "ΤΩΡΑ", "my": "ΤΑ SPOTS ΜΟΥ", "member": "SPOTS", "online": "SPOTS ΣΥΝΔΕΔΕΜΕΝΑ", "radar": "ΡΑΝΤΑΡ", "activity": "ΔΡΑΣΤΗΡΙΟΤΗΤΑ", "owner": "ΤΑ ΔΙΚΑ ΜΟΥ ΠΡΩΤΑ", "abc": "Α–Ω", "near": "Κοντά", "further": "Πιο μακριά", "far": "Μακριά", "widest": "Ευρύτερα", "range": "Εμβέλεια", "visitors": "επισκέπτες", "members": "μέλη", "edit": "ΕΠΕΞΕΡΓΑΣΙΑ", "pin": "Pin", "unknown": "Μη διαθέσιμο", "coverage": "Περίπου περιοχή κάλυψης ανά Pin", "noOwned": "Αυτή η Persona δεν έχει δημοσιεύσει Spots.", "noMember": "Αυτή η Persona δεν συμμετέχει σε κανένα Spot.", "noNew": "Δεν υπάρχουν νέα Spots σε αυτή την προβολή."}, "cs": {"now": "TEĎ", "my": "MOJE SPOTY", "member": "SPOTY", "online": "ONLINE SPOTY", "radar": "RADAR", "activity": "AKTIVITA", "owner": "MOJE NEJDŘÍVE", "abc": "A–Z", "near": "Blízko", "further": "Dále", "far": "Daleko", "widest": "Širší okolí", "range": "Dosah", "visitors": "návštěvníci", "members": "členové", "edit": "UPRAVIT", "pin": "Pin", "unknown": "Nedostupné", "coverage": "Přibližná oblast pokrytá jedním Pinem", "noOwned": "Tato Persona nezveřejnila žádné Spoty.", "noMember": "Tato Persona se nepřipojila k žádným Spotům.", "noNew": "V tomto zobrazení nejsou žádné nové Spoty."}, "sv": {"now": "NU", "my": "MINA SPOTAR", "member": "SPOTAR", "online": "SPOTAR ONLINE", "radar": "RADAR", "activity": "AKTIVITET", "owner": "MINA FÖRST", "abc": "A–Ö", "near": "Nära", "further": "Längre bort", "far": "Långt bort", "widest": "Större område", "range": "Räckvidd", "visitors": "besökare", "members": "medlemmar", "edit": "REDIGERA", "pin": "Pin", "unknown": "Inte tillgänglig", "coverage": "Ungefärligt område per Pin", "noOwned": "Den här Personan har inte publicerat några Spotar.", "noMember": "Den här Personan deltar inte i några Spotar.", "noNew": "Inga nya Spotar i den här vyn."}});
  Object.assign(modes, {"de": {"visitorMode": "BESUCHER", "memberMode": "MITGLIED", "notEnrolled": "Nicht beigetreten"}, "fr": {"visitorMode": "VISITEUR", "memberMode": "MEMBRE", "notEnrolled": "Non inscrit"}, "it": {"visitorMode": "VISITATORE", "memberMode": "MEMBRO", "notEnrolled": "Non iscritto"}, "pl": {"visitorMode": "GOŚĆ", "memberMode": "UCZESTNIK", "notEnrolled": "Bez uczestnictwa"}, "uk": {"visitorMode": "ВІДВІДУВАЧ", "memberMode": "УЧАСНИК", "notEnrolled": "Не зареєстровано"}, "nl": {"visitorMode": "BEZOEKER", "memberMode": "LID", "notEnrolled": "Niet aangemeld"}, "el": {"visitorMode": "ΕΠΙΣΚΕΠΤΗΣ", "memberMode": "ΜΕΛΟΣ", "notEnrolled": "Χωρίς συμμετοχή"}, "cs": {"visitorMode": "NÁVŠTĚVNÍK", "memberMode": "ČLEN", "notEnrolled": "Bez účasti"}, "sv": {"visitorMode": "BESÖKARE", "memberMode": "MEDLEM", "notEnrolled": "Inte ansluten"}});
  const language=String(locale).toLowerCase().split('-')[0];
  return {...en,...other[language],...modes.en,...modes[language]};
}

export function rangeCoverage054(scope, precision, bounds, locale = 'en') {
  const cells = [...new Set(scope.map(pin => pin.geohash.slice(0, Math.min(precision,pin.geohash.length))))];
  const sizes = cells.map(cell => {
    const b=bounds(cell),lat=(b.north+b.south)/2*Math.PI/180;
    return [(b.north-b.south)*Math.PI/180*6371.0088,(b.east-b.west)*Math.PI/180*6371.0088*Math.cos(lat)];
  });
  if(!sizes.length)return '—';
  const format=value=>new Intl.NumberFormat(locale,{maximumFractionDigits:value<10?1:0}).format(value);
  const interval=axis=>{
    const values=sizes.map(size=>size[axis]),low=Math.min(...values),high=Math.max(...values);
    return format(low)===format(high)?format(high):format(low)+'–'+format(high);
  };
  // Geohash scopes are rectangles. Width × height avoids pretending they are radius circles.
  const language=locale.toLowerCase().split('-')[0];
  const unit={he:'ק״מ',ru:'км',hi:'किमी',zh:'公里'}[language]??'km';
  return '≈ '+interval(1)+' × '+interval(0)+' '+unit;
}

export class SpotLists054 {
  constructor({heat,owner,resolve,locale}) {
    Object.assign(this,{heat,owner,resolve,locale});
    this.markup=new WeakMap();this.key='';this.result=null;this.sort='activity';
  }
  record(owner,spot,token,at,now=Date.now()){this.heat.record(owner,spot,token,at,now);}
  draw(host,html) {
    host.dataset.oz54List='';
    const template=document.createElement('template');template.innerHTML=html;
    const fresh=[...template.content.children];
    if(!fresh.length||!fresh.every(row=>row.hasAttribute('data-oz54-spot-row'))){
      if(host.dataset.draw!==html)host.innerHTML=html;
      host.dataset.draw=html;return;
    }
    const old=new Map([...host.children].filter(row=>row.hasAttribute('data-oz54-spot-row')).map(row=>[row.dataset.oz54SpotRow,row]));
    const active=host.contains(document.activeElement)?document.activeElement:null;
    const activeId=active?.closest('[data-oz54-spot-row]')?.dataset.oz54SpotRow;
    const edit=active?.hasAttribute('data-spot-edit');
    const wanted=fresh.map(next=>{
      const current=old.get(next.dataset.oz54SpotRow),signature=next.outerHTML;
      if(current&&this.markup.get(current)===signature)return current;
      if(current){
        current.className=next.className;
        for(const key of ['oz54Label','oz54Owned'])current.dataset[key]=next.dataset[key];
        current.replaceChildren(...next.childNodes);this.markup.set(current,signature);return current;
      }
      this.markup.set(next,signature);return next;
    });
    const keep=new Set(wanted);for(const row of [...host.children])if(!keep.has(row))row.remove();
    // Retain existing positions; newly discovered rows join the next buffered sort.
    for(const row of wanted)if(row.parentElement!==host)host.append(row);
    host.dataset.draw=html;
    if(activeId&&document.activeElement!==active){
      const row=[...host.children].find(node=>node.dataset.oz54SpotRow===activeId);
      row?.querySelector(edit?'[data-spot-edit]':'[data-spot]')?.focus({preventScroll:true});
    }
  }
  bin(row){
    const values=this.result?.normalized.get(row.dataset.oz54SpotRow)??[];
    const peak=Math.max(0,...values);return peak===0?0:Math.min(4,Math.ceil(peak*4));
  }
  order(host,force=false) {
    if(!force&&(host.matches(':hover')||host.contains(document.activeElement)))return;
    const rows=[...host.children].filter(row=>row.hasAttribute('data-oz54-spot-row'));
    const collator=new Intl.Collator(this.locale(),{sensitivity:'base',numeric:true});
    rows.sort((a,b)=>(this.sort==='owner'?Number(b.dataset.oz54Owned)-Number(a.dataset.oz54Owned):0)||
      (this.sort!=='abc'?this.bin(b)-this.bin(a):0)||collator.compare(a.dataset.oz54Label,b.dataset.oz54Label)||a.dataset.oz54SpotRow.localeCompare(b.dataset.oz54SpotRow));
    rows.forEach((row,index)=>{if(host.children[index]!==row){if(typeof host.moveBefore==='function')host.moveBefore(row,host.children[index]??null);else host.insertBefore(row,host.children[index]??null);}});
  }
  paint(force=false,forceOrder=false) {
    const now=Date.now();this.heat.prune(now);
    const owner=this.owner();if(document.hidden||!owner)return;
    const bars=[...document.querySelectorAll('[data-oz54-spot-heat]')].filter(bar=>!bar.closest('[hidden]'));
    if(!bars.length)return;
    const ids=[...new Set(bars.map(bar=>bar.dataset.oz54SpotHeat))].sort(),key=JSON.stringify([owner,Math.floor(now/10000),ids]);
    if(this.key!==key||!this.result){this.key=key;this.result=this.heat.snapshot(owner,ids,token=>this.resolve(owner,token),now);force=true;}
    if(!force)return;
    for(const bar of bars){
      const values=this.result.normalized.get(bar.dataset.oz54SpotHeat)??[];
      [...bar.children].forEach((cell,index)=>{const value=values[index]??0;if(value>0){cell.dataset.signal='rx';cell.style.setProperty('--lamp',String(value));}else{delete cell.dataset.signal;cell.style.removeProperty('--lamp');}});
    }
    for(const host of document.querySelectorAll('[data-oz54-list]'))if(!host.closest('[hidden]'))this.order(host,forceOrder);
  }
}

/* OZ resource 091 */
