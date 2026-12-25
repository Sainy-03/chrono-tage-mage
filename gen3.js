/* Générateurs, 3e lot : Raisonnement et Expression (qui n’en avaient pas), grilles, et calculs en plus.
   Toutes les phrases sont écrites par Claude. Les énigmes (ordre, menteurs, grilles) sont vérifiées par le code avant d’être posées. */
(function(){
const R=ri, P=pick;
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const fr=x=>String(Math.round(x*100)/100).replace(".",",");
function mk(good,bads,extra){ const set=[good]; bads.forEach(b=>{ if(set.indexOf(b)<0&&set.length<5) set.push(b); }); if(set.length<5) throw 0; const c=shuffle(set); return Object.assign({c,a:c.indexOf(good)},extra||{}); }
const NAMES=["Inès","Hugo","Léa","Malik","Zoé","Noah","Sarah","Yanis","Jade","Tom","Lina","Adam","Emma","Rayan","Chloé","Sami"];
const pickN=(arr,n)=>shuffle(arr.slice()).slice(0,n);

/* ---------- Raisonnement ---------- */
const TOUS=[
 {A:"adhérents du club",B:"a une licence",nB:"n’a pas de licence",V:"ont une licence"},
 {A:"stagiaires de l’agence",B:"a signé une convention",nB:"n’a pas signé de convention",V:"ont signé une convention"},
 {A:"finalistes du concours",B:"a été interviewé",nB:"n’a pas été interviewé",V:"ont été interviewés"},
 {A:"bénévoles du festival",B:"porte un badge",nB:"ne porte pas de badge",V:"portent un badge"},
 {A:"joueurs de l’équipe",B:"a passé la visite médicale",nB:"n’a pas passé la visite médicale",V:"ont passé la visite médicale"},
 {A:"élèves de la section",B:"parle espagnol",nB:"ne parle pas espagnol",V:"parlent espagnol"},
 {A:"clients premium",B:"reçoit la lettre mensuelle",nB:"ne reçoit pas la lettre mensuelle",V:"reçoivent la lettre mensuelle"}];
const COND=[
 ["il pleut","le marché est annulé","il ne pleut pas","le marché n’est pas annulé"],
 ["le train a du retard","Nora rate sa correspondance","le train n’a pas de retard","Nora ne rate pas sa correspondance"],
 ["la batterie est vide","l’écran reste noir","la batterie n’est pas vide","l’écran ne reste pas noir"],
 ["le seuil de 20 inscrits n’est pas atteint","l’atelier est supprimé","le seuil de 20 inscrits est atteint","l’atelier n’est pas supprimé"],
 ["Karim gagne la demi-finale","il joue la finale","Karim ne gagne pas la demi-finale","il ne joue pas la finale"],
 ["le colis part avant midi","il arrive le lendemain","le colis ne part pas avant midi","il n’arrive pas le lendemain"]];
const NONE="On ne peut rien conclure avec certitude.";
const AFF=["Une cause écartée, l’effet ne l’est pas forcément.","La réciproque n’est pas garantie."];
Object.assign(GEN,{
 syl:{n:"Syllogismes et « tous »",k:"r-syllo",f(){ const T=P(TOUS), x=P(NAMES), f=R(0,3);
   const C=[x+" "+T.B+".",x+" "+T.nB+".",x+" fait partie des "+T.A+".",x+" ne fait pas partie des "+T.A+".",NONE];
   const pre=["fait partie des "+T.A,T.B,T.nB,"ne fait pas partie des "+T.A][f], good=[C[0],C[4],C[3],C[4]][f];
   const why=["La règle : tous les "+T.A+" "+T.V+". "+x+" en fait partie, donc "+x+" "+T.B+".","La règle va des "+T.A+" vers « "+T.B+" », pas dans l’autre sens. Quelqu’un qui "+T.B+" n’est pas forcément un des "+T.A+". Donc rien de certain.","Si "+x+" faisait partie des "+T.A+", la règle dirait que "+x+" "+T.B+". Or "+x+" "+T.nB+" : donc "+x+" ne fait pas partie des "+T.A+". C’est la contraposée.","La règle ne parle que des "+T.A+". Pour quelqu’un qui n’en fait pas partie, elle ne dit rien : peut-être que "+x+" "+T.B+", peut-être pas. Comme « s’il pleut, le sol est mouillé » : s’il ne pleut pas, le sol peut quand même être mouillé."][f];
   const dup=C[[2,0,1,3][f]], o=mk(good,C.filter(c=>c!==good&&c!==dup).concat(["Toute personne qui "+T.B+" fait partie des "+T.A+"."])); return Object.assign(o,{q:"Tous les "+T.A+" "+T.V+". "+x+" "+pre+".\nQue peut-on conclure ?",m:why}); }},
 cond:{n:"Si… alors (contraposée)",k:"r-deduc",f(){ const [p,q,np,nq]=P(COND), f=R(0,3);
   const C=[cap(q)+".",cap(nq)+".",cap(p)+".",cap(np)+".",NONE];
   const fact=[p,nq,q,np][f], good=[C[0],C[3],C[4],C[4]][f];
   const why=["La règle : si "+p+", alors "+q+". Ici "+p+", donc "+q+".","Si "+p+", on aurait « "+q+" ». Or "+nq+" : donc "+np+". C’est la contraposée.","Piège : « "+q+" » peut avoir une autre cause. La règle ne marche que dans un sens.","Piège : la règle ne dit rien quand "+np+". Peut-être que "+q+" quand même, pour une autre raison."][f];
   const dup=C[[2,1,0,3][f]], o=mk(good,C.filter(c=>c!==good&&c!==dup).concat(["Si "+q+", alors "+p+"."])); return Object.assign(o,{q:"Si "+p+", alors "+q+". Or "+fact+".\nQue peut-on conclure ?",m:why}); }},
 ord:{n:"Classements",k:"r-ordre",f(){ const n=R(4,5), ppl=pickN(NAMES,n), cr=P([["a marqué plus de points que","points"],["a vendu plus de billets que","billets vendus"],["a lu plus de livres que","livres lus"],["a fait plus de pas que","pas"]]);
   const pairs=[]; for(let i=0;i<n-1;i++) pairs.push(ppl[i]+" "+cr[0]+" "+ppl[i+1]+".");
   const k=R(1,n), ask=k===1?"Qui a le plus de "+cr[1]+" ?":k===n?"Qui a le moins de "+cr[1]+" ?":"Qui est "+["","","deuxième","troisième","quatrième"][k]+" pour le nombre de "+cr[1]+" ?";
   const good=ppl[k-1]; const o=mk(good,ppl.filter(p=>p!==good).concat(["On ne peut pas savoir."]));
   return Object.assign(o,{q:shuffle(pairs).join(" ")+"\n"+ask,m:"Aligne, du plus au moins : "+ppl.join(" > ")+"."}); }},
 ment:{n:"Menteurs et vérités",k:"r-menteur",f(){ const ppl=pickN(NAMES,3), nT=R(1,2);
   for(let g=0;g<200;g++){ const st=ppl.map(()=>{ const t=R(0,2), o=R(0,2); return t===0?{s:"C’est "+ppl[o]+".",f:c=>c===o}:t===1?{s:"Ce n’est pas "+ppl[o]+".",f:c=>c!==o}:{s:"Ce n’est pas moi.",self:true}; });
     st.forEach((x,i)=>{ if(x.self) x.f=c=>c!==i; if(!x.self&&x.s.indexOf(ppl[i])>=0) x.bad=true; }); if(st.some(x=>x.bad)) continue;
     const ok=[0,1,2].filter(c=>st.filter(x=>x.f(c)).length===nT); if(ok.length!==1) continue;
     const c=ok[0]; const o=mk(ppl[c],ppl.filter((_,i)=>i!==c).concat(["Personne","On ne peut pas savoir."]));
     return Object.assign(o,{q:"Une seule de ces trois personnes a pris la dernière part de gâteau. "+(nT===1?"Une seule dit":"Exactement deux disent")+" la vérité.\n"+ppl.map((p,i)=>p+" : « "+st[i].s+" »").join("\n")+"\nQui a pris la part ?",m:"Suppose chaque coupable et compte les phrases vraies : seul "+ppl[c]+" donne "+nT+" vérité"+(nT>1?"s":"")+"."}); }
   throw 0; }},

/* ---------- Expression ---------- */
 homo:{n:"Homophones",k:"e-homo",f(){ const it=P([
   ["Il … parti tôt ce matin.","est",["et","ait","es","ai"],"« était parti » marche : verbe être."],
   ["Elle pense … ses examens.","à",["a","as","ah","là"],"« avait ses examens » ne marche pas : préposition."],
   ["… livres sont à toi ?","Ces",["Ses","C’est","S’est","Sait"],"Démonstratif : « ces livres-là »."],
   ["Je ne sais pas … il habite.","où",["ou","hou","août","oû"],"Lieu : où. « ou bien » ne marche pas."],
   ["Il … venir demain.","peut",["peu","peux","peut-être","peus"],"« pouvait venir » : verbe pouvoir, 3e personne."],
   ["Elle est partie … dire au revoir.","sans",["s’en","sent","cent","sang"],"Préposition : sans (contraire de avec)."],
   ["… à moi, je reste ici.","Quant",["Quand","Qu’en","Camp","Quan"],"Quant à = pour ce qui est de."],
   ["Je … ai rendu leurs cahiers.","leur",["leurs","l’heure","leure","leurre"],"Pronom devant un verbe : leur, sans s."],
   ["Ils … sont allés sans prévenir.","s’en",["sans","sent","cent","c’en"],"Verbe s’en aller."],
   ["Ce … mes meilleurs amis.","sont",["son","sons","s’ont","sonts"],"Verbe être : « ce étaient » → sont."],
   ["Il a eu … de chance.","peu",["peut","peux","peue","peus"],"Quantité : peu (contraire de beaucoup)."],
   ["On … voit rien dans ce brouillard.","n’y",["ni","n’i","nie","nid"],"Ne… rien + y : on n’y voit rien."],
   ["Quelles … soient tes raisons, préviens-moi.","que",["qu’elle","quel","quelque","queue"],"Quel(le)s que soient : en deux mots, accordé."],
   ["Il faut … rendre compte avant de signer.","s’en",["sans","sent","cent","s’an"],"Verbe se rendre compte + en."],
   ["Elle s’est … mal au dos en portant les cartons.","fait",["faite","faits","fée","faix"],"Se faire mal : « mal » est le COD, placé après → fait invariable."]]);
   return Object.assign(mk(it[1],it[2]),{q:"Complétez : « "+it[0]+" »",m:it[3]}); }},
 paro:{n:"Paronymes et sens des mots",k:"e-lex",f(){ const it=P([
   ["Le départ du train est … : montez vite !","imminent",["éminent","immanent","émanant","imminant"],"Imminent = sur le point d’arriver."],
   ["Les pluies ont permis de … le manque d’eau.","pallier",["palier","pallier à","pailler","piller"],"On pallie un manque (sans « à »)."],
   ["Il a fait une … discrète à son passé.","allusion",["illusion","élusion","allution","alusion"],"Allusion = évocation indirecte."],
   ["Cette sanction est … : rien ne la justifie.","arbitraire",["arbitrale","arbitrée","arbitrable","arbitre"],"Arbitraire = qui dépend du bon vouloir."],
   ["Le ministre a … la rumeur de démission.","démenti",["dément","démentiel","démantelé","démis"],"Démentir = déclarer faux."],
   ["Le préfet a pris un … interdisant la manifestation.","arrêté",["arrêt","arête","arrête","arêté"],"Un arrêté = une décision administrative."],
   ["Le conducteur a … le code de la route.","enfreint",["enfreindu","enfreinté","enfrein","empreint"],"Enfreindre, participe : enfreint."],
   ["Ils ont … un crime en pleine nuit.","perpétré",["perpétué","perpétuel","perpétrer","perpétu"],"Perpétrer = commettre ; perpétuer = faire durer."],
   ["Ce chercheur est un … spécialiste du climat.","éminent",["imminent","émanant","immanent","éminant"],"Éminent = remarquable."],
   ["Cette loi est entrée en … le mois dernier.","vigueur",["rigueur","vigeur","vigilance","vigueure"],"Entrer en vigueur = s’appliquer."],
   ["Le juge lui a … une amende.","infligé",["affligé","inflingé","afligé","infligeait"],"Infliger une peine ; affliger = attrister."],
   ["Les pompiers ont … l’immeuble en dix minutes.","évacué",["évoqué","invoqué","évacuait","évaqué"],"Évacuer = vider un lieu."],
   ["Ce témoignage a été décisif : il a … le doute.","dissipé",["disséqué","dissimulé","dissuadé","dicipé"],"Dissiper = faire disparaître."]]);
   return Object.assign(mk(it[1],it[2]),{q:"Quel mot convient ?\n« "+it[0]+" »",m:it[3]}); }},
 pleo:{n:"Pléonasmes",k:"e-pleo",f(){ const B=[
   ["Il faut monter en haut de la tour.","Il faut monter au sommet de la tour."],
   ["Nous devons prévoir à l’avance le budget.","Nous devons prévoir le budget."],
   ["Ils vont collaborer ensemble sur ce dossier.","Ils vont collaborer sur ce dossier."],
   ["C’est un hasard imprévu.","C’est un pur hasard."],
   ["Les voisins s’entraident mutuellement.","Les voisins s’entraident."],
   ["Il a reculé en arrière pour mieux voir.","Il a reculé pour mieux voir."],
   ["Au jour d’aujourd’hui, tout a changé.","Aujourd’hui, tout a changé."],
   ["Il a inventé un faux prétexte.","Il a inventé un prétexte."],
   ["Ce remède serait une panacée universelle.","Ce remède serait une panacée."],
   ["Il faut réunir ensemble tous les documents.","Il faut réunir tous les documents."],
   ["Prends un fruit, comme par exemple une pomme.","Prends un fruit, par exemple une pomme."],
   ["Il a lu le contrat, puis ensuite il l’a signé.","Il a lu le contrat, puis il l’a signé."],
   ["Va jouer dehors, sors dehors !","Va jouer dehors, sors !"],
   ["Je reste, car en effet il pleut.","Je reste, car il pleut."]];
   const S=pickN(B,5), inv=R(0,1);
   if(!inv){ const o=mk(S[0][1],S.slice(1).map(x=>x[0])); return Object.assign(o,{q:"Quelle phrase ne contient pas de pléonasme ?",m:"Les quatre autres répètent une idée : « "+S.slice(1).map(x=>x[0]).join(" » ; « ")+" »."}); }
   const o=mk(S[0][0],S.slice(1).map(x=>x[1])); return Object.assign(o,{q:"Quelle phrase contient un pléonasme ?",m:"« "+S[0][0]+" » répète une idée. Version correcte : « "+S[0][1]+" »"}); }},
 conn:{n:"Connecteurs logiques",k:"e-connect",f(){ const F={op:["pourtant","cependant","néanmoins","toutefois"],cs:["par conséquent","dès lors","de ce fait"],ca:["en effet"],ad:["de plus","en outre","par ailleurs"]};
   const NM={op:"une opposition",cs:"une conséquence",ca:"une explication (cause)",ad:"un ajout"};
   const S=P([["op","Il était épuisé ; …, il a terminé la course."],["op","Le film a reçu de mauvaises critiques ; …, il a attiré beaucoup de spectateurs."],["op","Elle déteste le froid ; …, elle part skier chaque hiver."],["op","Le projet était risqué ; …, les investisseurs l’ont soutenu."],
     ["cs","Les routes étaient verglacées ; …, le car scolaire n’a pas circulé."],["cs","Il n’a pas révisé ; …, il a échoué à l’examen."],["cs","Le magasin a baissé ses prix ; …, ses ventes ont augmenté."],["cs","La salle était pleine ; …, les retardataires sont restés dehors."],
     ["ca","Le match a été reporté ; …, le terrain était inondé."],["ca","Elle a pris un parapluie ; …, la météo annonçait de la pluie."],["ca","Il a refusé le poste ; …, le salaire était trop bas."],
     ["ad","Ce téléphone est léger ; …, sa batterie dure deux jours."],["ad","Le quartier est calme ; …, il est proche de la gare."],["ad","Cette méthode est rapide ; …, elle évite les erreurs de calcul."]]);
   const good=P(F[S[0]]), others=Object.keys(F).filter(k=>k!==S[0]), bads=others.map(k=>P(F[k])); bads.push(P(F[P(others.filter(k=>k!=="ca"))]));
   return Object.assign(mk(good,bads),{q:"Complétez : « "+S[1]+" »",m:"La phrase exprime "+NM[S[0]]+" : « "+good+" ». Nomme la relation avant de lire les choix."}); }},
 expr:{n:"Expressions",k:"e-expr",f(){ const it=P([
   ["avoir du pain sur la planche","avoir beaucoup de travail à faire",["être riche","avoir faim","préparer un repas","être en avance"]],
   ["tomber des nues","être très surpris",["tomber malade","perdre son emploi","s’endormir brusquement","échouer"]],
   ["mettre la puce à l’oreille","éveiller les soupçons",["chuchoter un secret","agacer quelqu’un","faire du bruit","rendre sourd"]],
   ["prendre le taureau par les cornes","affronter une difficulté de face",["se battre","fuir un problème","agir avec brutalité","prendre un risque inutile"]],
   ["avoir le cœur sur la main","être généreux",["être courageux","être naïf","être en colère","être malade"]],
   ["couper l’herbe sous le pied","devancer quelqu’un et lui enlever un avantage",["faire tomber quelqu’un","tondre une pelouse","économiser","interrompre une conversation"]],
   ["se mettre le doigt dans l’œil","se tromper lourdement",["se blesser","pleurer","surveiller","refuser de voir"]],
   ["avoir un poil dans la main","être paresseux",["être maladroit","être avare","être sale","être habile"]],
   ["faire la sourde oreille","faire semblant de ne pas entendre",["être malentendant","écouter attentivement","parler fort","chuchoter"]],
   ["jeter l’éponge","abandonner",["nettoyer","se mettre en colère","gaspiller","recommencer"]],
   ["être dans de beaux draps","être dans une situation difficile",["être à l’aise","dormir","être riche","être bien habillé"]],
   ["mettre de l’eau dans son vin","modérer ses exigences",["boire moins","tricher","mentir","économiser"]],
   ["avoir la main verte","être doué pour le jardinage",["être jaloux","être débutant","être écologiste","être malade"]],
   ["donner sa langue au chat","renoncer à deviner",["trahir un secret","parler trop","se taire par peur","nourrir un animal"]],
   ["tourner autour du pot","ne pas aller droit au but",["cuisiner","hésiter entre deux choix","se perdre","danser"]],
   ["sauter du coq à l’âne","passer brusquement d’un sujet à un autre",["changer d’avis","raconter une fable","faire le pitre","se dépêcher"]]]);
   return Object.assign(mk(cap(it[1])+".",it[2].map(x=>cap(x)+".")),{q:"Que signifie « "+it[0]+" » ?",m:"Sens figuré : "+it[1]+"."}); }},
 accord:{n:"Accords et conjugaison",k:"e-gram",f(){ const it=P([
   ["Les fleurs qu’il a cueillies sont fanées.",["Les fleurs qu’il a cueilli sont fanées.","Les fleurs qu’il a cueillis sont fanées.","Les fleurs qu’il a cueillie sont fanées.","Les fleurs qu’il a cueillir sont fanées."],"Avoir + COD placé avant (que = les fleurs) → accord."],
   ["Elles se sont souvenues de cette journée.",["Elles se sont souvenu de cette journée.","Elles se sont souvenus de cette journée.","Elles se sont souvenue de cette journée.","Elles se sont souvenir de cette journée."],"Verbe essentiellement pronominal : accord avec le sujet."],
   ["Ils se sont téléphoné hier soir.",["Ils se sont téléphonés hier soir.","Ils se sont téléphonées hier soir.","Ils se sont téléphonée hier soir.","Ils se sont téléphoner hier soir."],"Téléphoner à quelqu’un : « se » est COI → invariable."],
   ["Quels que soient tes choix, je te soutiens.",["Quelque soient tes choix, je te soutiens.","Quelques soient tes choix, je te soutiens.","Quelles que soient tes choix, je te soutiens.","Quels que soit tes choix, je te soutiens."],"Quel que + être : en deux mots, accordé avec le sujet (choix : masculin pluriel)."],
   ["Je doute qu’il soit prêt à temps.",["Je doute qu’il est prêt à temps.","Je doute qu’il sera prêt à temps.","Je doute qu’il serait prêt à temps.","Je doute qu’il était prêt à temps."],"Douter que + subjonctif."],
   ["Si j’avais su, je serais venu.",["Si j’aurais su, je serais venu.","Si j’avais su, je serai venu.","Si j’aurais su, je serai venu.","Si j’avais su, je suis venu."],"Si + plus-que-parfait, puis conditionnel passé. Jamais de conditionnel après « si »."],
   ["Ce sont les livres dont je t’ai parlé.",["Ce sont les livres que je t’ai parlé.","Ce sont les livres dont je t’en ai parlé.","Ce sont les livres qui je t’ai parlé.","Ce sont les livres desquels que je t’ai parlé."],"Parler de → dont. « dont… en » fait double emploi."],
   ["Elle s’est fait couper les cheveux.",["Elle s’est faite couper les cheveux.","Elle s’est fait coupé les cheveux.","Elle s’est faite coupée les cheveux.","Elle s’est faits couper les cheveux."],"Fait suivi d’un infinitif : toujours invariable."],
   ["Les efforts qu’il a fallu ont été énormes.",["Les efforts qu’il a fallus ont été énormes.","Les efforts qu’il a fallues ont été énormes.","Les efforts qu’il a fallue ont été énormes.","Les efforts qu’il a falloir ont été énormes."],"Falloir est impersonnel : participe invariable."],
   ["Ils ont acheté des chaussures marron.",["Ils ont acheté des chaussures marrons.","Ils ont acheté des chaussures marronnes.","Ils ont acheté des chaussures marronne.","Ils ont acheté des chaussures marons."],"Couleur tirée d’un nom (marron, orange) : invariable."],
   ["Elle est arrivée une demi-heure en avance.",["Elle est arrivée une demie-heure en avance.","Elle est arrivée une demi heure en avance.","Elle est arrivée une demie heure en avance.","Elle est arrivée une demi-heures en avance."],"Demi devant le nom : invariable et suivi d’un trait d’union."],
   ["Après qu’il est arrivé, nous avons dîné.",["Après qu’il soit arrivé, nous avons dîné.","Après qu’il serait arrivé, nous avons dîné.","Après qu’il arriva, nous avons dîné.","Après qu’il arrive, nous avons dîné."],"Après que + indicatif (fait réel). Le subjonctif est fréquent mais fautif selon la norme."]]);
   return Object.assign(mk(it[0],it[1]),{q:"Quelle phrase est correcte ?",m:it[2]}); }},

/* ---------- Logique et calcul ---------- */
 grille:{n:"Grilles de nombres",k:"l-grille",f(){ const RU=[["a × b + 1",(a,b)=>a*b+1],["a² − b",(a,b)=>a*a-b],["(a + b) × 2",(a,b)=>(a+b)*2],["a × b − a",(a,b)=>a*b-a],["a + 3b",(a,b)=>a+3*b],["2a + b",(a,b)=>2*a+b],["a² + b",(a,b)=>a*a+b],["a × b + b",(a,b)=>a*b+b]];
   const ti=R(0,RU.length-1), t=RU[ti][1];
   for(let g=0;g<300;g++){ const rows=[0,1,2].map(()=>[R(2,9),R(1,8)]); const vals=rows.map(r=>t(r[0],r[1]));
     if(RU.some((r,i)=>i!==ti&&r[1](...rows[0])===vals[0]&&r[1](...rows[1])===vals[1]&&r[1](...rows[2])!==vals[2])) continue;
     const ans=vals[2], ds=RU.filter((r,i)=>i!==ti).map(r=>r[1](...rows[2])).concat([ans+1,ans-1,ans+2,ans+rows[2][1]]);
     const o=opts(ans,ds.filter(d=>d!==ans&&d>0));
     return Object.assign(o,{q:"Dans chaque ligne, le 3e nombre se calcule à partir des deux premiers. Quel nombre manque ?\n"+rows[0].join(" · ")+" · "+vals[0]+"\n"+rows[1].join(" · ")+" · "+vals[1]+"\n"+rows[2].join(" · ")+" · ?",m:"Règle : "+RU[ti][0]+" → "+ans+". Vérifie toujours sur deux lignes."}); }
   throw 0; }},
 vmoy:{n:"Vitesse moyenne aller-retour",k:"vit",f(){ const [a,b,v]=P([[30,60,40],[40,60,48],[60,90,72],[20,30,24],[30,70,42],[60,120,80],[40,120,60],[50,75,60],[45,90,60],[80,120,96]]);
   const o=opts(v,[(a+b)/2,v+5,Math.round((a+b)/2)-5,b-a]); return Object.assign(o,{c:o.c.map(x=>x+" km/h"),q:"Un cycliste fait l’aller à "+a+" km/h et le retour, même distance, à "+b+" km/h. Quelle est sa vitesse moyenne sur l’ensemble ?",m:"Moyenne harmonique : 2 × "+a+" × "+b+" ÷ ("+a+" + "+b+") = "+v+" km/h. La moyenne simple ("+fr((a+b)/2)+") est le piège : on passe plus de temps à la vitesse lente."}); }},
 recip:{n:"Retrouver le prix de départ",k:"pct",f(){ const t=P([10,20,25,50]), up=R(0,1), p0=R(2,15)*20, y=Math.round(p0*(100+(up?t:-t))/100);
   const o=opts(p0,[Math.round(up?y*(1-t/100):y*(1+t/100)),up?y-t:y+t,Math.round(y),p0+10]); return Object.assign(o,{c:o.c.map(x=>fr(+x)+" €"),q:"Après "+(up?"une hausse":"une baisse")+" de "+t+" %, un prix vaut "+fr(y)+" €. Quel était le prix de départ ?",m:fr(y)+" ÷ "+fr(up?1+t/100:1-t/100)+" = "+p0+" €. Appliquer "+(up?"−":"+")+t+" % au nouveau prix est le piège."}); }},
 conv:{n:"Conversions express",k:"vit",f(){ const t=R(0,2);
   if(t===0){ const [kmh,ms]=P([[36,10],[72,20],[90,25],[54,15],[108,30],[18,5],[126,35]]); const o=opts(ms,[kmh/6,ms*2,kmh/10,ms+5].map(Math.round)); return Object.assign(o,{c:o.c.map(x=>x+" m/s"),q:kmh+" km/h, cela fait combien de mètres par seconde ?",m:"÷ 3,6 : "+kmh+" ÷ 3,6 = "+ms+" m/s."}); }
   if(t===1){ const h=P([1.25,1.5,1.75,2.2,0.4,0.75,1.1,2.6]), mn=Math.round(h*60), H=Math.floor(mn/60), M=mn%60, lab=(H?H+" h ":"")+String(M).padStart(H?2:1,"0")+(H?"":" min");
     const bad=[Math.floor(h)+" h "+String(Math.round((h%1)*100)).padStart(2,"0"),(H?H+" h ":"")+String((M+10)%60).padStart(H?2:1,"0")+(H?"":" min"),(H+1)+" h 00",(H?H+" h ":"")+String(Math.abs(M-15)).padStart(H?2:1,"0")+(H?"":" min")];
     return Object.assign(mk(lab,bad),{q:fr(h)+" h, cela fait combien ?",m:"La partie décimale × 60 : "+fr(h%1)+" × 60 = "+M+" min."}); }
   const a=P([2,3,4,5,1.5,0.5]), cm=a*10000; const o=opts(cm,[a*100,a*1000,a*100000,a*10]); return Object.assign(o,{c:o.c.map(x=>String(x).replace(/\B(?=(\d{3})+(?!\d))/g," ")+" cm²"),q:fr(a)+" m², cela fait combien de cm² ?",m:"1 m² = 100 × 100 = 10 000 cm²."}); }}
});
})();
