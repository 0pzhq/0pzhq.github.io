// Website-only enforcement for topics outside the frozen public catalog.
const unavailable = new Set(['have-a-first-date','go-on-a-blind-date','start-a-rivalry','break-the-ice-badly','make-street-art','play-a-double-game','play-the-villain','roast-each-other'].map(id=>'oz:activity:'+id));
const labels={"de":{"oz:activity:have-a-first-date":"OZ öffnen · Ein erstes Date haben","oz:activity:go-on-a-blind-date":"OZ öffnen · Zu einem Blind Date gehen","oz:activity:start-a-rivalry":"OZ öffnen · Eine Rivalität beginnen","oz:activity:break-the-ice-badly":"OZ öffnen · Das Eis auf peinliche Art brechen","oz:activity:make-street-art":"OZ öffnen · Street-Art gestalten","oz:activity:play-a-double-game":"OZ öffnen · Ein doppeltes Spiel spielen","oz:activity:play-the-villain":"OZ öffnen · Den Bösewicht spielen","oz:activity:roast-each-other":"OZ öffnen · Sich gegenseitig aufziehen"},"fr":{"oz:activity:have-a-first-date":"Entrer dans OZ · Avoir un premier rendez-vous","oz:activity:go-on-a-blind-date":"Entrer dans OZ · Aller à un rendez-vous à l’aveugle","oz:activity:start-a-rivalry":"Entrer dans OZ · Lancer une rivalité","oz:activity:break-the-ice-badly":"Entrer dans OZ · Briser la glace maladroitement","oz:activity:make-street-art":"Entrer dans OZ · Créer du street art","oz:activity:play-a-double-game":"Entrer dans OZ · Jouer un double jeu","oz:activity:play-the-villain":"Entrer dans OZ · Jouer le méchant","oz:activity:roast-each-other":"Entrer dans OZ · Se taquiner mutuellement"},"it":{"oz:activity:have-a-first-date":"Entra in OZ · Avere un primo appuntamento","oz:activity:go-on-a-blind-date":"Entra in OZ · Andare a un appuntamento al buio","oz:activity:start-a-rivalry":"Entra in OZ · Dare inizio a una rivalità","oz:activity:break-the-ice-badly":"Entra in OZ · Rompere il ghiaccio nel modo sbagliato","oz:activity:make-street-art":"Entra in OZ · Creare arte di strada","oz:activity:play-a-double-game":"Entra in OZ · Fare il doppio gioco","oz:activity:play-the-villain":"Entra in OZ · Interpretare il cattivo","oz:activity:roast-each-other":"Entra in OZ · Prendersi in giro a vicenda"},"pl":{"oz:activity:have-a-first-date":"Wejdź do OZ · Pójść na pierwszą randkę","oz:activity:go-on-a-blind-date":"Wejdź do OZ · Pójść na randkę w ciemno","oz:activity:start-a-rivalry":"Wejdź do OZ · Rozpocząć rywalizację","oz:activity:break-the-ice-badly":"Wejdź do OZ · Niezręcznie przełamać lody","oz:activity:make-street-art":"Wejdź do OZ · Tworzyć sztukę uliczną","oz:activity:play-a-double-game":"Wejdź do OZ · Prowadzić podwójną grę","oz:activity:play-the-villain":"Wejdź do OZ · Zagrać czarny charakter","oz:activity:roast-each-other":"Wejdź do OZ · Wzajemnie sobie docinać"},"uk":{"oz:activity:have-a-first-date":"Увійти в OZ · Піти на перше побачення","oz:activity:go-on-a-blind-date":"Увійти в OZ · Піти на побачення наосліп","oz:activity:start-a-rivalry":"Увійти в OZ · Почати суперництво","oz:activity:break-the-ice-badly":"Увійти в OZ · Незграбно розтопити кригу","oz:activity:make-street-art":"Увійти в OZ · Створювати вуличне мистецтво","oz:activity:play-a-double-game":"Увійти в OZ · Вести подвійну гру","oz:activity:play-the-villain":"Увійти в OZ · Зіграти лиходія","oz:activity:roast-each-other":"Увійти в OZ · Дотепно підколювати одне одного"},"nl":{"oz:activity:have-a-first-date":"Ga naar OZ · Een eerste date hebben","oz:activity:go-on-a-blind-date":"Ga naar OZ · Op een blind date gaan","oz:activity:start-a-rivalry":"Ga naar OZ · Een rivaliteit beginnen","oz:activity:break-the-ice-badly":"Ga naar OZ · Het ijs ongemakkelijk breken","oz:activity:make-street-art":"Ga naar OZ · Straatkunst maken","oz:activity:play-a-double-game":"Ga naar OZ · Een dubbel spel spelen","oz:activity:play-the-villain":"Ga naar OZ · De slechterik spelen","oz:activity:roast-each-other":"Ga naar OZ · Elkaar op de hak nemen"},"el":{"oz:activity:have-a-first-date":"Μπες στο OZ · Βγες ένα πρώτο ραντεβού","oz:activity:go-on-a-blind-date":"Μπες στο OZ · Πήγαινε σε ραντεβού στα τυφλά","oz:activity:start-a-rivalry":"Μπες στο OZ · Ξεκίνα μια αντιπαλότητα","oz:activity:break-the-ice-badly":"Μπες στο OZ · Σπάσε τον πάγο αδέξια","oz:activity:make-street-art":"Μπες στο OZ · Δημιούργησε τέχνη δρόμου","oz:activity:play-a-double-game":"Μπες στο OZ · Παίξε διπλό παιχνίδι","oz:activity:play-the-villain":"Μπες στο OZ · Παίξε τον κακό","oz:activity:roast-each-other":"Μπες στο OZ · Πειραχτείτε μεταξύ σας"},"cs":{"oz:activity:have-a-first-date":"Vstoupit do OZ · Jít na první rande","oz:activity:go-on-a-blind-date":"Vstoupit do OZ · Jít na rande naslepo","oz:activity:start-a-rivalry":"Vstoupit do OZ · Začít soupeření","oz:activity:break-the-ice-badly":"Vstoupit do OZ · Neobratně prolomit ledy","oz:activity:make-street-art":"Vstoupit do OZ · Tvořit pouliční umění","oz:activity:play-a-double-game":"Vstoupit do OZ · Hrát dvojí hru","oz:activity:play-the-villain":"Vstoupit do OZ · Zahrát si padoucha","oz:activity:roast-each-other":"Vstoupit do OZ · Vzájemně si dobírat jeden druhého"},"sv":{"oz:activity:have-a-first-date":"Gå in i OZ · Gå på en första dejt","oz:activity:go-on-a-blind-date":"Gå in i OZ · Gå på en blinddejt","oz:activity:start-a-rivalry":"Gå in i OZ · Starta en rivalitet","oz:activity:break-the-ice-badly":"Gå in i OZ · Bryta isen på ett pinsamt sätt","oz:activity:make-street-art":"Gå in i OZ · Skapa gatukonst","oz:activity:play-a-double-game":"Gå in i OZ · Spela ett dubbelspel","oz:activity:play-the-villain":"Gå in i OZ · Spela skurken","oz:activity:roast-each-other":"Gå in i OZ · Driva med varandra"}};
const notes={de:'Im öffentlichen Katalog nicht verfügbar',fr:'Non disponible dans le catalogue public',it:'Non disponibile nel catalogo pubblico',pl:'Niedostępne w katalogu publicznym',uk:'Недоступно в публічному каталозі',nl:'Niet beschikbaar in de openbare catalogus',el:'Δεν διατίθεται στον δημόσιο κατάλογο',cs:'Není dostupné ve veřejném katalogu',sv:'Inte tillgängligt i den offentliga katalogen'};
export default function({document:scope,signal}) {
 const lang=(scope.querySelector('.oz32-page')?.getAttribute('lang') || globalThis.document.documentElement.lang).toLowerCase().split('-')[0];
 if(!notes[lang]||signal.aborted)return;
 const idOf=a=>{
  let url;try {url=new URL(a.getAttribute('href')||'',location.origin)}catch{return null}
  return url.origin===location.origin&&url.pathname==='/app/'?url.searchParams.get('topic'):null;
 };
 const mark=a=>{
  if(!a.matches?.('a'))return;
  const id=idOf(a);
  const referenced=a.dataset.topicId||a.dataset.canonical;
  if(!unavailable.has(id)&&unavailable.has(referenced)) {
   // An internal story link stays usable, but the excluded Topic cannot be saved.
   a.setAttribute('data-oz-no-star','');
   a.closest('.oz-topic-pair')?.querySelector(':scope > .oz-bookmark')?.remove();
  }
  if(!unavailable.has(id)) {
   // A shared portal can be repointed by the scene navigator to a different topic.
   if(a.hasAttribute('data-oz-public-unavailable') && a.hasAttribute('href')) {
    a.removeAttribute('data-oz-public-unavailable');a.removeAttribute('aria-disabled');a.removeAttribute('role');a.removeAttribute('title');
    a.querySelector(':scope > [data-oz-unavailable-note]')?.remove();
    if(a.dataset.ozRestoreEnter!==undefined){a.dataset.ozEnter=a.dataset.ozRestoreEnter;delete a.dataset.ozRestoreEnter}
    if(a.dataset.ozRestoreContext!==undefined){a.dataset.ozContextEntry=a.dataset.ozRestoreContext;delete a.dataset.ozRestoreContext}
    if(a.dataset.ozRestoreLabel!==undefined){if(a.getAttribute('aria-label')===a.dataset.ozTranslatedLabel+' · '+notes[lang])a.setAttribute('aria-label',a.dataset.ozRestoreLabel);delete a.dataset.ozRestoreLabel;delete a.dataset.ozTranslatedLabel}
    if(a.dataset.ozRestoreStar!==undefined){a.removeAttribute('data-oz-no-star');delete a.dataset.ozRestoreStar}
    if(a.dataset.ozRestoreText!==undefined){if(a.textContent===a.dataset.ozTranslatedText)a.textContent=a.dataset.ozRestoreText;delete a.dataset.ozRestoreText;delete a.dataset.ozTranslatedText}
   }
   return;
  }
  a.dataset.canonical=id;
  if(a.dataset.ozEnter!==undefined){a.dataset.ozRestoreEnter=a.dataset.ozEnter;delete a.dataset.ozEnter}
  if(a.dataset.ozContextEntry!==undefined){a.dataset.ozRestoreContext=a.dataset.ozContextEntry;delete a.dataset.ozContextEntry}
  if(!a.hasAttribute('data-oz-public-unavailable')) {
   const translated=labels[lang][id];
   const direct=a.childElementCount===0&&a.textContent.trim().startsWith('Enter OZ · ');
   if(direct){a.dataset.ozRestoreText=a.textContent;a.dataset.ozTranslatedText=translated;a.textContent=translated;a.lang=lang}
   if(a.hasAttribute('aria-label')){a.dataset.ozRestoreLabel=a.getAttribute('aria-label');const caption=a.getAttribute('aria-label').trim().startsWith('Enter OZ · ')?translated:a.getAttribute('aria-label')+' · '+translated;a.dataset.ozTranslatedLabel=caption;a.setAttribute('aria-label',caption+' · '+notes[lang])}
   const note=a.ownerDocument.createElement('span');note.lang=lang;note.dataset.ozUnavailableNote='';note.textContent=(direct?'':' — '+translated)+' ('+notes[lang]+')';a.append(note);
  }
  if(!a.hasAttribute('data-oz-no-star'))a.dataset.ozRestoreStar='';
  a.removeAttribute('href');a.setAttribute('data-oz-no-star','');a.setAttribute('role','link');a.setAttribute('aria-disabled','true');a.setAttribute('title',notes[lang]);a.dataset.ozPublicUnavailable='';
  // Expansion can have queued a star before this observer ran.
  a.closest('.oz-topic-pair')?.querySelector(':scope > .oz-bookmark')?.remove();
 };
 const disableButton=b=>{
  if(!unavailable.has(b.dataset?.ozCollectId))return;
  b.disabled=true;b.setAttribute('aria-disabled','true');b.setAttribute('aria-label',notes[lang]);b.title=notes[lang];
 };
 const scan=root=>{if(root.nodeType!==1)return;if(root.matches('a[href],button[data-oz-collect-id]')){if(root.matches('a'))mark(root);else disableButton(root)}root.querySelectorAll?.('a[href]').forEach(mark);root.querySelectorAll?.('button[data-oz-collect-id]').forEach(disableButton)};
 const container=scope.body;
 scan(container);
 const observer=new MutationObserver(records=>{for(const r of records){if(r.type==='attributes')mark(r.target);else r.addedNodes.forEach(scan)}});
 observer.observe(container,{subtree:true,childList:true,attributes:true,attributeFilter:['href']});
 // Capture closes the brief window before a newly inserted control is observed.
 const guard=e=>{const b=e.target.closest?.('[data-oz-collect-id]');const a=e.target.closest?.('a');if(unavailable.has(b?.dataset.ozCollectId)||a?.hasAttribute('data-oz-public-unavailable')||unavailable.has(a&&idOf(a))){e.preventDefault();e.stopImmediatePropagation()}};
 container.addEventListener('click',guard,true);
 signal.addEventListener('abort',()=>{observer.disconnect();container.removeEventListener('click',guard,true)},{once:true});
}

/* OZ resource 102 */
