(function filmModule(){
"use strict";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const defs=[
{title:"Choosing a possible future",theme:"PROCREATIVE BENEFICENCE",meaning:"Savulescu proposes that reproductive choices should consider a future child's expected welfare. He includes non-disease traits in that philosophical argument.",impact:"It supports allowing a wider range of reproductive choices by asking whether available information could benefit the future child.",limit:"This is a contested ethical principle, not evidence that one sex has a better life or that parents can predict a child's future happiness.",beats:["Imagine several possible futures.","Information may help inform a choice.","A better life cannot be guaranteed."]},
{title:"A family is not a formula",theme:"WHAT COUNTS AS BALANCE?",meaning:"The historical HFEA position challenges the assumption that a family needs children of different sexes to be complete.",impact:"It weakens the claim that medical intervention is necessary just to change the composition of a family.",limit:"Different family compositions can be equally meaningful. The quotation describes a historical ethical position, not a verdict on individual families.",beats:["A family with children of the same sex.","A family with children of different sexes.","Neither family is inherently incomplete."]},
{title:"The boundary of medical practice",theme:"PROFESSIONAL ETHICS",meaning:"The ASRM opinion discourages sex selection for nonmedical reasons while acknowledging competing ethical considerations.",impact:"It gives NO a professional-ethics argument: a medically intensive intervention should not be promoted solely to satisfy a preference.",limit:"Discouraging a practice is not a universal prohibition; the 2022 opinion allows clinics to establish their own policies.",beats:["Medical technology has a purpose.","A nonmedical request raises questions.","Professional guidance urges caution."]},
{title:"Is there a dominant preference?",theme:"PREFERENCE PATTERNS",meaning:"Gleicher cited studies in 2001 to argue that requests did not consistently favor one sex.",impact:"It challenges the assumption that allowing choice necessarily creates a one-sided demand.",limit:"The article reports his historical claim. The equal groups shown here are illustrative, not measured study results or current population data.",beats:["Different people make different requests.","Requests are grouped by preference.","No dominant choice in this illustrative example."]},
{title:"Reducing inherited disease risk",theme:"MEDICAL PURPOSE",meaning:"Sex can be relevant to the inheritance of certain disorders, such as some forms of haemophilia. Embryo testing can help identify affected embryos.",impact:"It supplies a medical-benefit argument for permitting selection in particular circumstances rather than prohibiting every use.",limit:"Sex selection alone does not guarantee an unaffected child. The appropriate assessment depends on the particular genetic condition and clinical testing.",beats:["A family faces an inherited condition.","Genetic information helps distinguish risks.","The goal is reducing disease transmission."]},
{title:"Different wishes, shared demand",theme:"AGGREGATE DEMAND",meaning:"Gleicher argued in the 2001 BMJ report that Western couples wanted boys and girls in similar numbers.",impact:"If preferences offset each other, the argument suggests the aggregate social effect may differ from an individual choice.",limit:"This is a dated generalization reported in the article, not a representative modern survey; preferences vary by population and context.",beats:["One couple expresses a preference.","Another couple expresses the opposite.","Different wishes can offset one another."]},
{title:"Where should the line be drawn?",theme:"ETHICAL BOUNDARIES",meaning:"This position distinguishes preventing a serious inherited disorder from choosing sex only because of personal preference.",impact:"It gives NO a narrower standard: allow the medical purpose while questioning expansion beyond it.",limit:"This paraphrases an opposing ethical argument; it is not a claim that ASRM bans all nonmedical selection.",beats:["Two reasons for the same technology.","A medical threshold separates the reasons.","The debate is about where to set that threshold."]},
{title:"A historical rule for clinics",theme:"CLINIC POLICY",meaning:"The BMJ report quoted the UK HFEA's then-current guidance opposing embryo sex selection for social purposes.",impact:"It illustrates how a regulator may set boundaries for providers rather than leaving the decision solely to prospective parents.",limit:"The quote refers to guidance reported in 2001. This scene is historical, not a current legal determination or a statement about every jurisdiction.",beats:["A clinic receives a nonmedical request.","A historical code of practice sets a limit.","Clinical choices operate within policy."]},
{title:"Preference is not proof of prejudice",theme:"INTENT AND INTERPRETATION",meaning:"A preference does not automatically establish discrimination. The same request can have different motivations.",impact:"The wording ordinarily supports YES by challenging a broad assumption of bias. It remains assigned NO in this simulator because that is how the original prompt classified it.",limit:"A preference can still reflect bias in some cases. The source's supporting context and the user's NO label must not be confused.",beats:["A preference is expressed.","Its motivation is not automatically known.","Preference and discriminatory intent are distinct."]},
{title:"The experience of family variety",theme:"FAMILY BALANCING",meaning:"Some parents hope to have children of different sexes because they value a variety of family experiences.",impact:"It frames selection as a matter of personal family aspirations and reproductive autonomy.",limit:"Children are individuals; sex does not determine interests, personality, future gender identity, or the experiences parents will have.",beats:["A family has its own story.","Parents imagine another chapter.","Every child writes a story of their own."]},
{title:"The price of access",theme:"FAIRNESS AND AFFORDABILITY",meaning:"Nonmedical reproductive technology may be accessible primarily to people who can pay for it.",impact:"It raises a NO argument about unequal access: the same option may be practically available to some families but not others.",limit:"The illustration shows a possible cost barrier without asserting specific prices or that all families have the same insurance coverage.",beats:["Two families want the same option.","A cost barrier separates their access.","A choice on paper is not always a choice in practice."]},
{title:"The limits of questioning",theme:"PRIVACY AND AUTONOMY",meaning:"Intrusive inquiry into a prospective parent's private reasons can conflict with respect for autonomy and privacy.",impact:"It asks whether restrictions would require providers to investigate intimate motivations unnecessarily.",limit:"Privacy concerns do not eliminate the importance of informed consent, safety counseling and safeguards against coercion.",beats:["A confidential clinical conversation.","Questions can cross a personal boundary.","Consent and privacy can both matter."]},
{title:"From choices to population patterns",theme:"SOCIAL CONSEQUENCES",meaning:"If many people consistently favor one sex, individual choices could accumulate into a wider demographic imbalance.",impact:"It gives NO a social-consequences argument, shifting attention from one family to a whole population.",limit:"This hypothetical animation is not a forecast. Actual effects depend on uptake, preferences, and social context.",beats:["One individual choice has a small effect.","Repeated choices may accumulate.","A skewed pattern is possible, not inevitable."]},
{title:"Information already in the test",theme:"EXISTING EMBRYO TESTING",meaning:"When PGT-A is already planned, it may provide information about embryo sex as part of the existing testing process.",impact:"It distinguishes using information already available from undertaking an additional procedure solely to determine sex.",limit:"This does not make IVF or genetic testing risk-free, and it does not guarantee a pregnancy, health outcome, or future gender identity.",beats:["Testing is already part of a treatment plan.","The report includes chromosome information.","The decision uses information already available."]}
];
const ink="#e8edf6",muted="#9caec1",blue="#83baf0",gold="#e6bd7b",green="#62e8b1",red="#ff8492",panel="#182431",line="#3a5064";
const T=(x,y,s,size=20,color=ink,anchor="middle",weight=600)=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="${anchor}" font-weight="${weight}" font-family="system-ui, sans-serif">${esc(s)}</text>`;
const R=(x,y,w,h,f=panel,stroke=line,rx=15)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${stroke}" stroke-width="1.5"/>`;
const C=(x,y,r,f=panel,stroke=line,sw=1.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${stroke}" stroke-width="${sw}"/>`;
const L=(x,y,x2,y2,s=line,w=2,dash="")=>`<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" ${dash?'stroke-dasharray="'+dash+'"':""}/>`;
const P=(d,stroke=ink,w=3,fill="none")=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G=(x,y,inside,cls="",scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})"><g class="${cls}">${inside}</g></g>`;
const arrow=(x,y,x2,y2,color=blue)=>`<g class="film-draw">${L(x,y,x2,y2,color,2.8)}${P("M "+(x2-11)+" "+(y2-7)+" L "+x2+" "+y2+" L "+(x2-11)+" "+(y2+7),color,2.8)}</g>`;
const person=(x,y,color=blue,s=1,cls="")=>G(x,y,C(0,-31,15,color,"none")+P("M -28 23 Q -28 -9 0 -9 Q 28 -9 28 23 Z",color,1,color)+L(-12,27,-12,43,color,8)+L(12,27,12,43,color,8),cls,s);
const people=(x,y,colors,scale=1)=>colors.map((v,i)=>person(x+i*49*scale,y,v,scale,"film-rise")).join("");
const embryo=(x,y,s=1,color=blue,cls="film-float")=>G(x,y,C(0,0,47,"#152638",color,2)+[[-15,-12],[13,-16],[-14,13],[16,14]].map(([a,b],i)=>C(a,b,13,i%2?"#425d74":"#355066",color,1)).join("")+C(0,0,44,"none",color,.6),cls,s);
const doc=(x,y,title,rows,color=blue,s=1)=>G(x,y,R(-81,-100,162,200,"#142433",color,13)+R(-57,-79,30,29,color,color,5)+P("M -50 -65 L -43 -59 L -33 -73","#10202c",3)+T(4,-57,title,14,ink,"middle",700)+rows.map((r,i)=>T(-56,-19+i*28,r,13,muted,"start",500)).join("")+L(-56,70,54,70,line,2),"film-rise",s);
const family=(x,y,childColors,caption)=>G(x,y,R(-139,-102,278,205,"#142333",line,19)+person(-35,-33,gold,.8)+person(35,-33,blue,.8)+people(-((childColors.length-1)*34)/2,44,childColors,.7)+T(0,130,caption,18,ink),"film-rise");
const heart=(x,y,s=1,color=gold)=>G(x,y,P("M 0 33 C -65 -8 -40 -52 0 -22 C 40 -52 65 -8 0 33 Z",color,1,color),"film-pulse",s);
const shield=(x,y,s=1,color=green)=>G(x,y,P("M 0 -61 L 49 -44 L 45 8 Q 37 43 0 62 Q -37 43 -45 8 L -49 -44 Z",color,2,"#18352f")+P("M -22 0 L -6 17 L 25 -19",color,7),"film-rise",s);
const lock=(x,y,s=1)=>G(x,y,P("M -26 -7 V -29 A 26 26 0 0 1 26 -29 V -7",gold,7)+R(-40,-8,80,63,"#453a28",gold,10)+C(0,13,6,gold,"none")+L(0,18,0,34,gold,5),"film-rise",s);
const clinic=(x,y,s=1)=>G(x,y,R(-94,-69,188,154,"#172b3b",blue,11)+R(-108,-82,216,22,"#2b455c",blue,5)+R(-23,17,46,68,"#0d1721",line,4)+R(-67,-35,34,34,"#263f53",line,4)+R(33,-35,34,34,"#263f53",line,4)+R(-12,-56,24,40,green,"none",3)+R(-20,-48,40,24,green,"none",3)+T(0,112,"CLINIC",15,muted),"film-rise",s);
const tag=(x,y,txt,color=blue,w=150)=>R(x-w/2,y-18,w,36,"#172637",color,18)+T(x,y+5,txt,13,color,"middle",800);
const speech=(x,y,text,color=blue)=>G(x,y,R(-97,-36,194,72,"#1b2f42",color,15)+P("M -14 35 L -29 52 L 9 35",color,1.5,"#1b2f42")+T(0,6,text,18,ink),"film-rise");
const balance=(x,y,tilt=0)=>G(x,y,L(0,-60,0,90,muted,6)+L(-45,90,45,90,muted,6)+C(0,-35,7,gold,"none")+`<g transform="rotate(${tilt} 0 -35)" class="film-rise">${L(-124,-35,124,-35,gold,5)}${[-102,102].map(q=>L(q,-35,q-35,28,muted,1.5)+L(q,-35,q+35,28,muted,1.5)+P("M "+(q-42)+" 28 Q "+q+" 80 "+(q+42)+" 28 Z",gold,2,"#302c27")).join("")}</g>`);
const grid=(x,y,cols,rows,colors,spacing=24)=>Array.from({length:cols*rows},(_,i)=>`<g class="film-pop" style="animation-delay:${(i%cols)*55+Math.floor(i/cols)*45}ms">${C(x+(i%cols)*spacing,y+Math.floor(i/cols)*spacing,7,colors[i%colors.length],"none")}</g>`).join("");
const cross=(x,y,s=1)=>G(x,y,C(0,0,25,"#392630",red,2)+L(-10,-10,10,10,red,4)+L(-10,10,10,-10,red,4),"film-pop",s);
const check=(x,y,s=1)=>G(x,y,C(0,0,25,"#17352e",green,2)+P("M -10 0 L -2 9 L 13 -11",green,4),"film-pop",s);
const dna=(x,y,s=1)=>G(x,y,Array.from({length:9},(_,i)=>{const a=i*16-64,v=Math.sin(i*.65)*32;return L(-v,a,v,a,muted,2)+C(-v,a,5,blue,"none")+C(v,a,5,gold,"none")}).join("")+P("M 0 -64 C -55 -18 55 18 0 64",blue,3)+P("M 0 -64 C 55 -18 -55 18 0 64",gold,3),"film-float",s);
const equal=(x,y)=>T(x,y,"=",46,gold);
const diagram=(id,p)=>{
switch(id){
case 0:return [
embryo(180,162,.9)+embryo(360,162,.9,gold)+embryo(540,162,.9)+T(180,242,"Possible life A",17,muted)+T(360,242,"Possible life B",17,muted)+T(540,242,"Possible life C",17,muted),
dna(130,158,.9)+arrow(195,158,278,158)+doc(370,158,"INFORMATION",["Health factors","Uncertainty","Future welfare"],blue,.92)+arrow(465,158,548,158)+heart(603,155,.65),
G(360,166,balance(0,0,0)+T(-102,-67,"Information",15,blue)+T(102,-67,"Uncertainty",15,gold))+T(360,291,"No guaranteed future",23,ink)
][p];
case 1:return [
family(360,160,[blue,blue,blue],"One family composition")+heart(360,72,.38),
family(180,155,[blue,blue,blue],"Same-sex siblings")+family(540,155,[blue,gold,blue],"Different-sex siblings"),
family(180,155,[blue,blue,blue],"A complete family")+family(540,155,[blue,gold,blue],"A complete family")+equal(360,166)
][p];
case 2:return [
clinic(360,143,1.05)+tag(360,281,"MEDICAL CARE",green,175),
doc(145,156,"REQUEST",["Personal preference","No medical indication"],gold,.8)+arrow(235,158,310,158)+clinic(400,156,.73)+G(590,159,C(0,0,38,"#392630",red,2)+T(0,13,"?",42,red),"film-pop"),
doc(330,157,"GUIDANCE",["Medical ethics","Informed consent","Clinic policies"],blue,1)+G(485,151,C(0,0,43,"#382d26",gold,2)+T(0,11,"!",42,gold),"film-pulse")+T(360,293,"Discourage ≠ prohibit",20,muted)
][p];
case 3:return [
people(130,151,[blue,gold,blue,gold,gold,blue,gold,blue,gold,blue],.95)+T(360,238,"Different requests",22,ink),
R(95,83,240,206)+R(385,83,240,206)+T(215,115,"Preference A",18,blue)+T(505,115,"Preference B",18,gold)+grid(160,153,4,3,[blue],36)+grid(450,153,4,3,[gold],36),
R(125,100,470,185)+T(360,140,"Illustrative comparison",16,muted)+R(185,165,175,36,blue,"none",5)+R(360,165,175,36,gold,"none",5)+L(360,155,360,215,ink,2)+T(270,239,"A",22,blue)+T(450,239,"B",22,gold)+T(360,273,"Not measured data",13,muted)
][p];
case 4:return [
person(180,158,gold,1.2)+person(270,158,blue,1.2)+dna(470,152,1.1)+tag(360,274,"INHERITED RISK",gold,170),
embryo(147,160,.85,blue)+arrow(207,160,270,160)+doc(365,156,"GENETIC TEST",["Specific condition","Inheritance risk"],blue,.9)+arrow(460,160,528,160)+shield(587,160,.7),
dna(155,160,.95)+arrow(218,160,297,160)+shield(373,160,1)+heart(550,162,.65)+T(360,285,"Reduce a specific risk — not eliminate all risk",17,muted)
][p];
case 5:return [
speech(225,95,"We hope for a boy",blue)+people(200,220,[blue,gold],1.25)+T(465,200,"One preference",22,muted),
speech(495,95,"We hope for a girl",gold)+people(460,220,[gold,blue],1.25)+T(240,200,"Another preference",22,muted),
speech(175,96,"Preference A",blue)+speech(545,96,"Preference B",gold)+balance(360,168)+person(258,120,blue,.55)+person(462,120,gold,.55)+T(360,296,"Possible offsetting demand",20,ink)
][p];
case 6:return [
R(85,88,250,191)+R(385,88,250,191)+shield(210,155,.72)+heart(510,154,.7)+T(210,247,"Prevent disease",20,ink)+T(510,247,"Personal preference",20,ink),
T(360,76,"Proposed ethical boundary",20,muted)+shield(157,164,.78)+arrow(221,164,314,164)+L(360,108,360,268,gold,6)+check(302,235,.7)+heart(556,164,.68)+cross(408,235,.7),
R(120,105,480,177)+T(360,143,"The same technology",22,ink)+T(245,196,"Medical use",18,green)+T(475,196,"Nonmedical use",18,gold)+L(360,160,360,235,line,3,"5 6")+tag(360,258,"ETHICAL THRESHOLD",red,240)
][p];
case 7:return [
people(115,155,[blue,gold],1)+arrow(240,153,300,153)+clinic(412,155,.9)+T(360,287,"A request for social selection",19,muted),
doc(360,161,"HFEA · 2001",["Code of practice","Historical guidance","Social reasons"],gold,1.03)+cross(516,150,.9),
clinic(360,148,.91)+L(250,225,470,225,red,8)+C(360,225,28,"#402630",red,2)+L(344,225,376,225,red,6)+T(360,303,"A historical policy boundary",20,ink)
][p];
case 8:return [
person(180,185,blue,1.2)+speech(180,77,"A preference",blue)+G(485,171,C(0,0,60,"#223044",gold,2)+T(0,16,"?",58,gold),"film-pulse")+T(485,270,"What is the intent?",18,muted),
R(80,105,260,155)+R(380,105,260,155)+T(210,150,"Preference",22,blue)+T(210,192,"Expressed choice",15,muted)+T(510,150,"Discrimination",22,gold)+T(510,192,"Requires context",15,muted)+T(360,190,"≠",45,ink),
tag(360,90,"SOURCE CONTEXT: SUPPORTING",green,285)+balance(360,176)+T(258,113,"Preference",15,blue)+T(462,113,"Intent",15,gold)+T(360,301,"NO label retained from the original prompt",17,muted)
][p];
case 9:return [
family(360,153,[blue,blue],"An existing family")+G(590,80,heart(0,0,.35),"film-rise"),
R(105,84,510,212,"#182838",line,15)+R(130,105,212,142,"#223c4d",blue,9)+R(378,105,212,142,"#2f3442",gold,9)+people(191,180,[blue,gold],.75)+people(438,180,[blue,gold],.75)+T(236,272,"Memories",16,muted)+T(484,272,"New experiences",16,muted),
G(360,163,R(-225,-86,450,172,"#172c3a",line,14)+people(-100,-4,[gold,blue,blue,gold],1.25)+heart(0,-57,.32))+T(360,288,"A child is more than a category.",22,ink)
][p];
case 10:return [
R(82,80,250,210)+R(388,80,250,210)+people(160,166,[blue,gold],1.1)+people(466,166,[blue,gold],1.1)+T(207,267,"Family A",18,muted)+T(513,267,"Family B",18,muted),
clinic(360,125,.8)+people(117,232,[blue,gold],.72)+people(525,232,[blue,gold],.72)+R(273,194,174,39,"#3a3027",gold,6)+T(360,219,"COST BARRIER",16,gold)+arrow(210,226,264,226)+cross(477,226,.65),
R(80,104,260,170)+R(380,104,260,170)+T(210,145,"Can pay",22,green)+T(510,145,"Cannot afford",22,red)+check(210,206,1)+lock(510,211,.76)+T(360,309,"Same option, unequal access",19,ink)
][p];
case 11:return [
person(175,172,blue,1.13)+person(545,172,gold,1.13)+R(230,191,260,18,"#30475c",line,7)+speech(360,98,"Your reasons?",blue),
R(138,87,444,211)+doc(271,192,"QUESTIONS",["Personal motives","Family details"],blue,.72)+lock(468,181,1.05)+T(360,322,"Where is the privacy boundary?",19,muted),
shield(185,170,.82)+lock(535,170,.95)+T(185,270,"Informed consent",18,green)+T(535,270,"Personal privacy",18,gold)+T(360,180,"+",40,ink)
][p];
case 12:return [
grid(257,123,9,5,[blue,gold],26)+C(361,175,19,"none",ink,2)+T(360,278,"One choice among many",20,muted),
grid(257,123,9,5,[blue,blue,gold],26)+G(580,174,arrow(-70,0,20,0,gold),"film-rise")+T(360,278,"Repeated preferences",20,muted),
R(105,83,510,210)+T(360,123,"Hypothetical distribution",18,muted)+T(183,171,"A",20,blue)+R(220,151,340,28,blue,"none",5)+T(183,221,"B",20,gold)+R(220,201,145,28,gold,"none",5)+T(360,266,"Illustrative, not a prediction",15,muted)
][p];
case 13:return [
embryo(165,163,1.06)+arrow(235,163,285,163)+doc(388,159,"PGT-A",["Already planned","Chromosome screen"],blue,.94)+check(573,163,.82),
doc(235,160,"TEST REPORT",["Chromosome results","Existing test data"],blue,1)+arrow(335,160,407,160)+R(431,110,170,103,"#1b3534",green,13)+T(516,144,"Information",18,green)+T(516,173,"Embryo sex",17,ink)+check(516,220,.6),
R(104,101,512,180)+T(360,142,"One existing test",24,ink)+doc(240,208,"REPORT",["Information"],blue,.49)+equal(360,211)+tag(500,202,"NO EXTRA TEST",green,155)+T(360,315,"Underlying procedures still carry risks.",17,muted)
][p];
default:return [C(360,164,65,"#172a3a",blue,2)+T(360,176,"?",42,blue),doc(360,160,"ARGUMENT",["Consider its claim","Check its context"],blue,1),balance(360,150)][p];
}
};
const styles=`
#filmPage{max-width:1000px;padding:24px 20px 60px;--accent:#62e8b1}
#filmPage[hidden],#arenaPage[hidden]{display:none!important}
#filmPage .film-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:30px}
#filmPage .film-kicker{letter-spacing:2px;font-size:11px;font-weight:800;color:var(--accent)}
#filmPage h1{text-align:left;margin:12px 0 12px;font-size:clamp(29px,5vw,50px);max-width:900px}
#filmPage .film-quote{font-size:clamp(17px,2.8vw,25px);line-height:1.4;color:#edf3fa;border-left:3px solid var(--accent);padding:3px 0 3px 17px;margin:22px 0 20px;font-weight:550}
#filmPage .film-frame{position:relative;border:1px solid #33485e;overflow:hidden;border-radius:18px;background:#0b1622;box-shadow:0 16px 45px #0005}
#filmPage .film-frame svg{display:block;width:100%;height:auto;aspect-ratio:720/390}
#filmPage .film-caption{padding:14px 17px 17px;background:#111e2b;color:#d8e3ef;min-height:63px;border-top:1px solid #283e51;font-size:clamp(14px,2vw,17px);font-weight:600}
#filmPage .film-beats{display:flex;gap:6px;margin:12px 0}
#filmPage .film-beats button{flex:1;border:0;padding:0;min-width:0;background:#2a3848;height:6px;border-radius:10px;overflow:hidden}
#filmPage .film-beats button:focus-visible{outline:2px solid white;outline-offset:4px}
#filmPage .film-beats span{display:block;height:100%;background:var(--accent);width:0}
#filmPage .film-controls{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
#filmPage .film-info{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:24px}
#filmPage .film-info article{background:#131e2a;border:1px solid #2a3b4b;padding:18px;border-radius:13px}
#filmPage .film-info h2{margin:0 0 8px;font-size:16px}
#filmPage .film-info p{margin:0;color:#c8d3df;line-height:1.65}
#filmPage .film-note{margin-top:12px;background:#141b25;border:1px solid #334153;border-radius:13px;padding:16px;color:#ccd5e0}
#filmPage .film-source{font-size:13px;color:#9cabbc;overflow-wrap:anywhere}
#filmPage .film-recap{font-size:14px;color:#c9d7e5;margin:20px 0;padding:16px;border-top:1px solid #2b3c4b}
#filmPage .film-rise{animation:filmRise .85s both cubic-bezier(.2,.8,.2,1);transform-box:fill-box;transform-origin:center}
#filmPage .film-float{animation:filmFloat 3.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
#filmPage .film-pulse{animation:filmPulse 2.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
#filmPage .film-pop{animation:filmPop .65s both cubic-bezier(.25,.8,.25,1.25);transform-box:fill-box;transform-origin:center}
#filmPage .film-draw{animation:filmDraw 1.5s both}
#filmPage .film-enter{animation:filmEnter .65s both}
#filmPage .film-paused *{animation-play-state:paused!important}
@keyframes filmRise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
@keyframes filmFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
@keyframes filmPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
@keyframes filmPop{from{opacity:0;transform:scale(.55)}to{opacity:1;transform:scale(1)}}
@keyframes filmDraw{from{opacity:0;stroke-dasharray:10 9;stroke-dashoffset:35}to{opacity:1;stroke-dashoffset:0}}
@keyframes filmEnter{from{opacity:.25}to{opacity:1}}
@media(max-width:570px){#filmPage .film-info{grid-template-columns:1fr}#filmPage .film-top{margin-bottom:19px}#filmPage .film-quote{padding-left:12px}#filmPage .film-caption{min-height:70px}#filmPage{padding:16px 12px 40px}}
@media(prefers-reduced-motion:reduce){#filmPage *{animation:none!important;transition:none!important}}
`;
function art(id,beat,accent){
const content=diagram(id,beat);
return `<svg viewBox="0 0 720 390" role="img" aria-label="${esc((defs[id]?.beats||["Argument","Evidence","Context"])[beat])}" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="filmGlow" cx="50%" cy="38%" r="75%"><stop stop-color="#253b4e"/><stop offset="1" stop-color="#0b1420"/></radialGradient><pattern id="filmGrid" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0V36" fill="none" stroke="#9cb2c9" stroke-opacity=".055"/></pattern></defs><rect width="720" height="390" fill="url(#filmGlow)"/><rect width="720" height="390" fill="url(#filmGrid)"/><path d="M28 55H12V24H42 M678 24H708V55 M12 335V366H42 M678 366H708V335" fill="none" stroke="#456079" stroke-width="1.2"/>${T(28,36,"DEBATE ARENA  /  VISUAL EXPLAINER",12,muted,"start",700)}${T(690,36,"0"+(beat+1)+" / 03",12,accent,"end",800)}<g class="film-enter">${content}</g><rect x="25" y="348" width="670" height="1" fill="#3b5267"/>${T(28,372,"ILLUSTRATIVE MODEL",11,muted,"start",750)}${T(692,372,"NO AUDIO  ·  12 SEC",11,muted,"end",750)}</svg>`;
}
function fallback(a){return {title:"Argument in focus",theme:"USER-ADDED ARGUMENT",meaning:a.quote,impact:"The argument is assigned to "+(a.side?"YES":"NO")+" and contributes its selected strength to the simulation.",limit:"This newly added argument does not yet have a custom source explanation. Review its source before drawing conclusions.",beats:["Read the argument.","Consider the evidence.","Consider its context."]}}
function mount(root,config){
const a=config.argument,index=config.index,d=defs[index]||fallback(a),accent=a.side?green:red;
let elapsed=0,playing=true,frame=0,lastTime=null,beat=-1,disposed=false;
const quote=a.paraphrase?a.quote:"“"+a.quote+"”";
const sourceLink=a.url&&/^https?:\/\//i.test(a.url)?`<a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">${esc(a.source)}</a>`:esc(a.source);
root.style.setProperty("--accent",accent);
root.innerHTML=`<style>${styles}</style><div class="film-top"><button id="filmBack" type="button">← Back to debate</button><span class="film-kicker">ARGUMENT ${String(index+1).padStart(2,"0")} / ${config.count}</span></div><div class="film-kicker">${a.side?"YES":"NO"} &nbsp; / &nbsp; ${esc(d.theme)}</div><h1 id="filmHeading" tabindex="-1">${esc(d.title)}</h1><div class="film-quote">${esc(quote)}</div><div class="film-frame" id="filmFrame"><div id="filmArt"></div><div class="film-caption" id="filmCaption"></div></div><div class="film-beats" aria-label="Film chapters">${d.beats.map((b,i)=>`<button type="button" title="${esc(b)}" aria-label="Scene ${i+1}: ${esc(b)}" data-beat="${i}"><span></span></button>`).join("")}</div><div class="film-controls"><div><button type="button" id="filmPlay">Ⅱ Pause film</button> <button type="button" id="filmReplay">↻ Replay</button></div><small id="filmTime">00:00 / 00:12</small></div><div class="film-info"><article><h2>What it means</h2><p>${esc(d.meaning)}</p></article><article><h2>Effect on the debate</h2><p>${esc(d.impact)}</p></article></div><div class="film-note"><b>Important context</b><div>${esc(d.limit)}</div></div><div class="film-recap"><b style="color:var(--accent)">${a.side?"YES":"NO"} · ${esc(a.strength)}/10 simulation strength</b><p>${esc(quote)}</p><div class="film-source">Source: ${sourceLink}</div><small>Strength is an editable simulation setting, not a measured persuasion effect. The scenes illustrate arguments, not real patient outcomes.</small></div>`;
const $=s=>root.querySelector(s),bars=[...root.querySelectorAll("[data-beat]")];
const seconds=v=>String(Math.floor(v)).padStart(2,"0");
function paint(force=false){const next=Math.min(2,Math.floor(elapsed/4));if(force||next!==beat){beat=next;$("#filmArt").innerHTML=art(index,beat,accent);$("#filmCaption").textContent=d.beats[beat];}bars.forEach((b,i)=>{b.firstElementChild.style.width=(Math.max(0,Math.min(1,(elapsed-i*4)/4))*100)+"%";b.setAttribute("aria-current",i===beat?"step":"false")});$("#filmTime").textContent="00:"+seconds(elapsed)+" / 00:12";$("#filmPlay").textContent=elapsed>=12?"▶ Play again":playing?"Ⅱ Pause film":"▶ Play film";$("#filmFrame").classList.toggle("film-paused",!playing)}
function tick(now){if(disposed)return;if(lastTime!==null&&playing)elapsed=Math.min(12,elapsed+Math.min(.1,(now-lastTime)/1000));lastTime=now;if(elapsed>=12)playing=false;paint();frame=requestAnimationFrame(tick)}
$("#filmBack").onclick=config.onBack;
$("#filmPlay").onclick=()=>{if(elapsed>=12){elapsed=0;playing=true;paint(true)}else{playing=!playing;paint()}lastTime=null};
$("#filmReplay").onclick=()=>{elapsed=0;playing=true;lastTime=null;paint(true)};
bars.forEach((b,i)=>b.onclick=()=>{elapsed=i*4;lastTime=null;paint(true)});
paint(true);frame=requestAnimationFrame(tick);
return ()=>{disposed=true;cancelAnimationFrame(frame);root.replaceChildren()};
}
window.DebateFilms={definitions:defs,art,mount};
})();
