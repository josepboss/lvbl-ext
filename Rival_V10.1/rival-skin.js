/* ===== Rival V10.1 skin: brand text, Discord link, placeholder, tooltips, EN/AR/FR ===== */
(() => {
  'use strict';
  if (window.__RIVAL_SKIN__) return;
  window.__RIVAL_SKIN__ = true;
  const DISCORD = 'https://discord.gg/HMdDaPvt4';

  const RAW = {
    // brand / version
    'Vibex Academy':['Rival','Rival','Rival'], 'Vibex':['Rival','Rival','Rival'],
    'Developed by Vibex Academy':['Developed by Rival','تطوير Rival','Développé par Rival'],
    // license gate
    'Activate License':['Activate License','تفعيل الترخيص','Activer la licence'],
    'Enter your license key to unlock.':['Enter your license key to unlock.','أدخل مفتاح الترخيص لإلغاء القفل.','Entrez votre clé de licence pour déverrouiller.'],
    'Validate License':['Validate License','التحقق من الترخيص','Valider la licence'],
    'Buy License':['Buy License','شراء ترخيص','Acheter une licence'],
    'Invalid license':['Invalid license','ترخيص غير صالح','Licence invalide'],
    'License valid':['License valid','الترخيص صالح','Licence valide'],
    // profile / status
    'User':['User','المستخدم','Utilisateur'], 'Active':['Active','نشط','Actif'], 'Pro':['Pro','احترافي','Pro'],
    'Synced!':['Synced!','تمت المزامنة!','Synchronisé !'],
    'License expires in':['License expires in','تنتهي صلاحية الترخيص خلال','La licence expire dans'],
    'Trial expires in':['Trial expires in','تنتهي الفترة التجريبية خلال','L’essai expire dans'],
    'Expired':['Expired','منتهي الصلاحية','Expiré'],
    // tabs / composer
    'Prompt':['Prompt','موجه','Invite'], 'History':['History','السجل','Historique'],
    'Enter your command...':['Enter your command...','أدخل أمرك...','Entrez votre commande...'],
    'Plan Mode':['Plan Mode','وضع الخطة','Mode Plan'], 'Think Mode':['Think Mode','وضع التفكير','Mode Réflexion'],
    'Send':['Send','إرسال','Envoyer'], 'Sending...':['Sending...','جارٍ الإرسال...','Envoi...'],
    'Quick Shortcuts':['Quick Shortcuts','اختصارات سريعة','Raccourcis rapides'],
    'No messages':['No messages','لا توجد رسائل','Aucun message'],
    'Your sent prompts will appear here.':['Your sent prompts will appear here.','ستظهر نصوصك المرسلة هنا.','Vos invites envoyées apparaîtront ici.'],
    // actions / tools
    'Clear':['Clear','مسح','Effacer'], 'Optimize':['Optimize','تحسين','Optimiser'],
    'Remove watermark':['Remove watermark','إزالة العلامة المائية','Supprimer le filigrane'],
    'Remove Watermark':['Remove Watermark','إزالة العلامة المائية','Supprimer le filigrane'],
    'Shield':['Shield','الدرع','Bouclier'], 'Standard':['Standard','قياسي','Standard'],
    'Download':['Download','تنزيل','Télécharger'], 'Downloading...':['Downloading...','جارٍ التنزيل...','Téléchargement...'],
    'Download source code':['Download source code','تنزيل الكود المصدري','Télécharger le code source'],
    'Support':['Support','الدعم','Support'], 'Sign out':['Sign out','تسجيل الخروج','Déconnexion'], 'Logout':['Logout','تسجيل الخروج','Déconnexion'],
    'Attention':['Attention','تنبيه','Attention'], 'Error':['Error','خطأ','Erreur'], 'Success':['Success','نجاح','Succès'],
    'Limit':['Limit','الحد','Limite'], 'Empty prompt':['Empty prompt','النص فارغ','Invite vide'],
    'Preparing...':['Preparing...','جارٍ التحضير...','Préparation...'], 'Packaging...':['Packaging...','جارٍ التجهيز...','Empaquetage...'],
    'Text field not found.':['Text field not found.','لم يتم العثور على حقل النص.','Champ de texte introuvable.'],
    'Chat editor not found on page.':['Chat editor not found on page.','لم يتم العثور على محرر الدردشة.','Éditeur de chat introuvable.'],
    // PT leftovers (in case some strings are still Portuguese)
    'Limpar':['Clear','مسح','Effacer'], 'Modo Plano':['Plan Mode','وضع الخطة','Mode Plan'], 'Modo Pensar':['Think Mode','وضع التفكير','Mode Réflexion'],
    'Enviar':['Send','إرسال','Envoyer'], 'Suporte':['Support','الدعم','Support'], 'Sair':['Sign out','تسجيل الخروج','Déconnexion'],
    'Atenção':['Attention','تنبيه','Attention'], 'Erro':['Error','خطأ','Erreur'], 'Nenhuma mensagem':['No messages','لا توجد رسائل','Aucun message'],
    'Domingo':['Sunday','الأحد','Dimanche'],'Segunda':['Monday','الإثنين','Lundi'],'Terça':['Tuesday','الثلاثاء','Mardi'],
    'Quarta':['Wednesday','الأربعاء','Mercredi'],'Quinta':['Thursday','الخميس','Jeudi'],'Sexta':['Friday','الجمعة','Vendredi'],'Sábado':['Saturday','السبت','Samedi']
  };
  const LANGI = { en:0, ar:1, fr:2 };
  const T = {}, LC = {};
  for (const k in RAW){ const v=RAW[k]; const o={en:v[0],ar:v[1],fr:v[2]}; T[k]=o; LC[k.toLowerCase()]=o; }
  const RX = [
    { re:/^(\d+)\s+messages?$/i, en:'$1 message', ar:'$1 رسالة', fr:'$1 message(s)' },
    { re:/^(\d+)\s+mensage(?:m|n|ns|ms)$/i, en:'$1 message', ar:'$1 رسالة', fr:'$1 message(s)' }
  ];
  
  const TIPS = {
    'ql-watermark-btn':{en:'Remove the Lovable watermark',ar:'إزالة علامة Lovable المائية',fr:'Supprimer le filigrane Lovable'},
    'ql-remove-watermark':{en:'Remove the Lovable watermark',ar:'إزالة علامة Lovable المائية',fr:'Supprimer le filigrane Lovable'},
    'sp-watermark-btn':{en:'Remove the Lovable watermark',ar:'إزالة علامة Lovable المائية',fr:'Supprimer le filigrane Lovable'},
    'ql-shield-btn':{en:'Enable shield to protect your project',ar:'تفعيل الدرع لحماية مشروعك',fr:'Activer le bouclier'},
    'ql-download-project':{en:'Download the project source code',ar:'تنزيل الكود المصدري',fr:'Télécharger le code source'},
    'ql-optimize-btn':{en:'Optimize your prompt',ar:'تحسين النص',fr:'Optimiser votre invite'},
    'ql-speech-btn':{en:'Voice input',ar:'الإدخال الصوتي',fr:'Saisie vocale'},
    'ql-toggle':{en:'Use standard chat',ar:'استخدام الدردشة القياسية',fr:'Utiliser le chat standard'},
    'ql-chat-clear':{en:'Clear chat history',ar:'مسح سجل الدردشة',fr:"Effacer l'historique"},
    'ql-logout-btn':{en:'Sign out of Rival',ar:'تسجيل الخروج',fr:'Se déconnecter'},
    'ql-support-link':{en:'Join our Discord support',ar:'انضم إلى دعم ديسكورد',fr:'Rejoindre le Discord'}
  };

  const getLang = () => localStorage.getItem('rival_lang') || 'en';
  // translate from an ORIGINAL string (always the app's source text) -> current language
  function tr(orig){
    const lang=getLang(); const key=(orig||'').trim(); if(!key) return null;
    const hit=T[key]||LC[key.toLowerCase()];
    if(hit) return (orig.startsWith(' ')?' ':'')+hit[lang]+(orig.endsWith(' ')?' ':'');
    const m=key.match(/^(\p{Extended_Pictographic}+\s*)(.+)$/u); if(m){const h2=T[m[2]]||LC[m[2].toLowerCase()]; if(h2) return m[1]+h2[lang];}
    for(const r of RX){const mm=key.match(r.re); if(mm) return key.replace(r.re,r[lang]);}
    return null;
  }
  const ORIG = new WeakMap();         // text node -> its original (untranslated) value
  function walk(n){
    if(n.nodeType===3){
      let orig = ORIG.get(n);
      if(orig===undefined){ orig=n.nodeValue; }          // first sight: current value is the original
      const t=tr(orig);
      if(t!=null){ if(!ORIG.has(n)) ORIG.set(n,orig); if(n.nodeValue!==t) n.nodeValue=t; }
      return;
    }
    if(n.nodeType!==1) return; const tag=n.tagName;
    if(tag==='SCRIPT'||tag==='STYLE'||n.isContentEditable) return;
    for(let c=n.firstChild;c;c=c.nextSibling) walk(c);
  }
  function qa(sel){ return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function fixBrand(){
    const lang=getLang();
    // tooltips (id OR class)
    for(const id in TIPS){ qa('#'+id+', .'+id).forEach(el=>{ el.title=TIPS[id][lang]; }); }
    // support -> discord
    qa('.ql-support-link, #ql-support-link, .sp-support-link, a[href*="discord"], a[href*="suporte"], a[href*="support"]').forEach(el=>{
      try{ el.href=DISCORD; el.target='_blank'; el.rel='noopener'; el.onclick=function(e){ e.preventDefault(); e.stopPropagation(); window.open(DISCORD,'_blank','noopener'); }; }catch(_){}
    });
    // license placeholder VIBEX-XXXX -> RIVAL-XXXX
    qa('#ql-license-input, #sp-license-input, input[placeholder*="VIBEX" i], input[placeholder*="license" i]').forEach(el=>{
      if(el.placeholder && /vibex/i.test(el.placeholder)) el.placeholder=el.placeholder.replace(/vibex/ig,'RIVAL');
      else if(el.placeholder && /xxxx/i.test(el.placeholder) && !/rival/i.test(el.placeholder)) el.placeholder='RIVAL-XXXX-XXXX-XXXX';
    });
    // 1) remove crescent-moon theme toggle
    qa('.ql-icon-btn[title="Tema"], [title="Tema"], [title="Theme"], #ql-theme-btn').forEach(el=>{ el.classList.add('rival-hidden'); });
    // 4) remove version number (e.g. v3.8.6 / v10.1) in the header
    const hdr = document.getElementById('ql-header') || document.querySelector('.sp-header');
    if(hdr) qa('#ql-header *, .sp-header *').forEach(el=>{
      if(el.children.length===0){ const t=(el.textContent||'').trim(); if(/^v?\d+\.\d+(\.\d+)?$/i.test(t)) el.classList.add('rival-hidden'); }
    });
  }
  function dir(){ qa('#ql-floating, .sp-root, body').forEach(r=>r.setAttribute('dir', getLang()==='ar'?'rtl':'ltr')); }
  function run(){ walk(document.body); fixBrand(); dir(); inject(); }

  function inject(){
    if(document.getElementById('rival-lang-switch')) return;
    const host = document.querySelector('#ql-header .ql-header-right') || document.getElementById('ql-header')
              || document.querySelector('.sp-header') || document.querySelector('#ql-floating');
    if(!host) return;
    const box=document.createElement('div'); box.id='rival-lang-switch';
    ['en','ar','fr'].forEach(l=>{ const b=document.createElement('button'); b.textContent=l.toUpperCase(); b.dataset.l=l;
      if(getLang()===l) b.classList.add('active');
      b.addEventListener('click',ev=>{ ev.preventDefault(); ev.stopPropagation(); localStorage.setItem('rival_lang',l);
        box.querySelectorAll('button').forEach(x=>x.classList.toggle('active',x.dataset.l===l)); run(); });
      box.appendChild(b);
    });
    host.appendChild(box);
    console.log('[Rival skin] language switcher added');
  }

  let to; const obs=new MutationObserver(()=>{ clearTimeout(to); to=setTimeout(run,150); });
  function start(){ obs.observe(document.documentElement,{childList:true,subtree:true,characterData:true}); run(); setInterval(run,1500); console.log('[Rival skin] active, lang=',getLang()); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
