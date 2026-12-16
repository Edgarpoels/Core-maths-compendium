var kg=Object.defineProperty;var zg=(s,t)=>{for(var e in t)kg(s,e,{get:t[e],enumerable:!0})};var ki={support:{id:"support",label:"Support",badge:"Bronze Track",startCash:300,commissionPct:10,vatOnCommission:!1,bankInterestPct:5,maxSlots:3,episodes:3,desc:"10%, 15%, 20% & 25% changes \xB7 10% auction commission"},core:{id:"core",label:"Core",badge:"Silver Track",startCash:300,commissionPct:15,vatOnCommission:!1,bankInterestPct:5,maxSlots:3,episodes:3,desc:"Decimal multipliers, successive % discounts \xB7 15% commission"},stretch:{id:"stretch",label:"Stretch",badge:"Gold Track",startCash:300,commissionPct:15,vatOnCommission:!0,bankInterestPct:6,maxSlots:3,episodes:3,desc:"Reverse %, compound depreciation \xB7 15% commission + 20% VAT"}},Hg=[["Meadowfield Antiques Fair","DNEP County Saleroom","Spot fair value, haggle smart, and load your van."],["Chatsworth Courtyard Market","Midlands Heritage Auction","Watch for successive discounts and worthwhile restorations."],["Grand Pavilion Collectors Fair","Royal Brass Gavel Finale","High-stakes lots, reverse-% clues, and sharp bidding!"],["Cotswold Barn Bazaar","Gloucestershire Saleroom","Stone-barn curios with compound value shifts."],["York Minster Vintage Fair","Northern Abbey Auction","Minster-square dealers driving harder bargains."],["Bath Regency Arcade","Somerset Assembly Rooms","Georgian silver and double-discount tickets."],["Harrogate Spa Hall Fair","Yorkshire Crown Saleroom","Collectors pay extra for restored ceramics!"],["Brighton Pier Curio Market","Sussex Pavilion Auction","Coastal brassware and reverse-markup clues."],["Edinburgh Old Town Fair","Royal Mile Saleroom","Tartan-wrapped heirlooms and tighter margins."],["Cambridge Market Square","Cambridgeshire Guildhall","Scholarly dealers testing your multiplier speed."],["Oxford Covered Market","Thames Valley Saleroom","Antique instruments and 2-year depreciation."],["Stratford Riverside Fair","Warwickshire Heritage Hall","Theatrical props and tricky successive % drops."],["Norwich Cathedral Fair","East Anglian Saleroom","Fine porcelain and sharper auction reserves."],["Chester Roman Rows","Cheshire Vault Auction","Ancient-style relics with steep markups."],["Canterbury Cloister Fair","Kentish Priory Saleroom","Cathedral-close treasures and keen collectors."],["Blenheim Palace Grounds","Oxfordshire Grand Auction","Estate silverware with high reserve stakes."],["Windsor Guildhall Fair","Berkshire Royal Saleroom","Crown-grade antiques and tight dealer patience."],["Kensington Olympia Fair","West London Fine Auction","Metropolitan dealers\u2014check every reverse %!"],["St James\u2019s Collectors Vault","Mayfair Grand Saleroom","Elite rarities, heavy VAT & high commission!"],["DNEP National Championship","Supreme Golden Gavel Hall","Level 20 Finale \u2014 prove total Year 9 mastery!"]],or=Hg.map(([s,t,e],n)=>({num:n+1,fairName:s,auctionName:t,tagline:e}));function Gg(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Vt(s){return Math.round((s+Number.EPSILON)*100)/100}function Bi(s){return Math.round((s+Number.EPSILON)*10)/10}function lt(s){let t=Vt(s),e=Math.abs(t),n=Number.isInteger(e)?e.toFixed(0):e.toFixed(2);return(t<0?"-\xA3":"\xA3")+n}function Yl(s){let t=ki[s]||ki.core;return t.vatOnCommission?Vt(t.commissionPct*1.2):t.commissionPct}var Vg=[{slot:0,id:"stall-0",dealerName:"Arthur",stallName:"Arthur's Horology",outfit:"#7d3c28",pants:"#2c3a31",hair:"#b9b4aa",hairStyle:"bald",glasses:!0,tie:"#e0b23e",awning:"#1e4d3b",pos:{x:-6.4,z:-4.4},standPos:{x:-6.4,z:-1.6},items:[{name:"Brass Mantel Clock",prop:"clock",desc:"Chimes on the hour, Georgian brass dial."},{name:"Railway Pocket Watch",prop:"watch",desc:"1898 Great Western engraved case."},{name:"Carriage Timepiece",prop:"clock",desc:"Bevelled glass panels with original key."}]},{slot:1,id:"stall-1",dealerName:"Clara",stallName:"Clara's Ceramics",outfit:"#8c246e",pants:"#1d2b22",hair:"#4a2e1d",hairStyle:"bun",apron:"#f6f4ec",awning:"#c75a2a",pos:{x:-1.6,z:-4.8},standPos:{x:-1.6,z:-2},items:[{name:"Cobalt Porcelain Vase",prop:"vase",desc:"Hand-painted glaze, slight rim dust."},{name:"Staffordshire Teapot",prop:"teapot",desc:"Floral transferware from Stoke-on-Trent."},{name:"Delftware Urn",prop:"vase",desc:"18th-century tin-glazed earthenware."}]},{slot:2,id:"stall-2",dealerName:"Barnaby",stallName:"Barnaby's Curios",outfit:"#1e6091",pants:"#2c3a31",hair:"#6b4226",hairStyle:"short",hat:"straw",awning:"#1e6091",pos:{x:3.4,z:-4.8},standPos:{x:3.4,z:-2},items:[{name:"Nautical Brass Telescope",prop:"telescope",desc:"Three-draw maritime spyglass in leather."},{name:"Victorian Brass Globe",prop:"globe",desc:"Turned mahogany stand, crisp meridian ring."},{name:"Box Folding Camera",prop:"camera",desc:"Bellows lens still clicks cleanly."}]},{slot:3,id:"stall-3",dealerName:"Priya",stallName:"Priya's Silverware",outfit:"#2b7a3b",pants:"#1d2b22",hair:"#1f1b18",hairStyle:"ponytail",glasses:!1,scarfColor:"#e0b23e",accessory:"scarf",awning:"#7b2d5a",pos:{x:7.4,z:-1.6},standPos:{x:4.8,z:-.5},items:[{name:"Hallmarked Silver Goblet",prop:"goblet",desc:"Sheffield assay mark, heavy gauge."},{name:"Art Deco Tea Caddy",prop:"caddy",desc:"Hammered pewter and silver inlay."},{name:"Gilded Trophy Cup",prop:"goblet",desc:"1924 regatta prize, needs a light buff."}]}];function Wg(s,t,e){let n=r=>r[Math.floor(e()*r.length)],i=1+(t-1)*.08;return Vg.map((r,o)=>{let a=r.items[(t-1)%r.items.length],l=o===1||o===3&&t>=2,c=n([10,15,20]),h=c===10?25:c===15?35:40,d="direct-discount";s==="support"?d=o===0?"direct-discount":o===1?"markup-tag":o===2?"direct-discount":"auction-estimate":s==="core"?d=o===0?"direct-discount":o===1?"successive-discount":o===2?t>=2?"depreciation":"markup-tag":t===3?"reverse-markup":"successive-discount":d=o===0?"reverse-markup":o===1?"successive-discount":o===2?"depreciation":"reverse-discount";let u,f,p,_,m,x,b,w;if(d==="direct-discount"){_=Math.round(n([80,100,120,140,160])*i/10)*10;let g=n(s==="support"?[10,20,25]:[12,15,20,25]);u=Vt(_*(1-g/100)),f=Vt(u*n([.78,.8,.82])),p=Vt(u*(1.12+e()*.24)),m="Percentage Decrease",x=`Tag says ${lt(_)}, but I've taken ${g}% off today \u2014 asking ${lt(u)}. Care to haggle?`,b=`${lt(_)} \xD7 ${(1-g/100).toFixed(2)} = ${lt(u)}. Try haggling another 10%\u201320% off!`,w=`Sticker ${lt(_)} \xD7 ${(1-g/100).toFixed(2)} = ${lt(u)}`}else if(d==="markup-tag"){let R=Math.round(n([60,80,100,120])*i/10)*10,g=n(s==="support"?[20,25,50]:[25,30,40]);u=Vt(R*(1+g/100)),_=u,f=Vt(R*1.05),p=Vt(R*(1.35+e()*.3)),m="Percentage Increase",x=`I picked this up for ${lt(R)} and added ${g}% markup \u2014 so I'm asking ${lt(u)}. Make me a fair offer!`,b=`Dealer paid ${lt(R)}. They won't go below cost, so aim just above ${lt(R)}!`,w=`Cost ${lt(R)} \xD7 ${(1+g/100).toFixed(2)} = ${lt(u)}`}else if(d==="successive-discount"){let R=Math.round(n([150,180,200,240])*i/10)*10,g=n([20,25]),M=n([10,15]),v=Vt(R*(1-g/100));u=Vt(v*(1-M/100)),_=R,f=Vt(u*.82),p=Vt(u*(1.16+e()*.25)),m="Successive % Changes",x=`Was ${lt(R)}, reduced by ${g}% to ${lt(v)}, then another ${M}% off for the fair! Asking ${lt(u)} \u2014 care to go lower?`,b=`Non-additive! \xD7${(1-g/100).toFixed(2)} then \xD7${(1-M/100).toFixed(2)} = \xD7${Bi((1-g/100)*(1-M/100)*100)/100} (NOT \u2212${g+M}%).`,w=`${lt(R)} \xD7 ${(1-g/100).toFixed(2)} \xD7 ${(1-M/100).toFixed(2)} = ${lt(u)}`}else if(d==="depreciation"){let R=Math.round(n([160,200,220,250])*i/10)*10,g=n([10,15,20]),M=2,v=Math.pow(1-g/100,M),y=Vt(R*v);u=Vt(y*1.15),_=R,f=Vt(y*.9),p=Vt(y*(1.22+e()*.22)),m="Compound Depreciation",x=`Valued at ${lt(R)} two years ago, though storage knocked ${g}% off each year (compound). I'm asking ${lt(u)} \u2014 is that fair?`,b=`After ${M} years: ${lt(R)} \xD7 ${(1-g/100).toFixed(2)}\xB2 = ${lt(y)}. Haggle down towards ${lt(y)}!`,w=`${lt(R)} \xD7 ${(1-g/100).toFixed(2)}\xB2 = ${lt(y)}`}else if(d==="reverse-markup"){let g=Math.round(n([80,100,120,140])*i/10)*10,M=n([20,25,30]);u=Vt(g*(1+M/100)),_=u,f=Vt(g*1.03),p=Vt(g*(1.42+e()*.25)),m="Reverse Percentages",x=`That ${lt(u)} ticket already includes my ${M}% markup! Work out my original cost \u2014 offer below what I paid and I'll walk!`,b=`Reverse %! Don't take ${M}% off ${lt(u)} \u2014 divide by ${(1+M/100).toFixed(2)} to find their real cost!`,w=`Original cost = ${lt(u)} \xF7 ${(1+M/100).toFixed(2)} = ${lt(g)}`}else if(d==="reverse-discount"){let R=Math.round(n([150,180,200,240])*i/10)*10,g=n([20,25]);u=Vt(R*(1-g/100)),_=R,f=Vt(u*.84),p=Vt(R*(.98+e()*.22)),m="Reverse Percentages",x=`Clearance price is ${lt(u)} \u2014 that's already ${g}% below its pre-sale valuation! Work out what it was originally worth before you haggle.`,b=`Reverse %! Pre-sale value = ${lt(u)} \xF7 ${(1-g/100).toFixed(2)}!`,w=`Pre-sale value = ${lt(u)} \xF7 ${(1-g/100).toFixed(2)} = ${lt(R)}`}else{let R=Math.round(n([80,100,120,140])*i/10)*10;u=R,_=R,f=Vt(R*.78),p=Vt(R*(1.15+e()*.25)),m="Profit on Cost",x=`Fine piece for ${lt(u)}. Remember the auction house takes 10% commission \u2014 haggle me down so you make a healthy profit!`,b="Aim to buy well below the middle of the auction guide to cover commission.",w=`Aim for ${lt(u)} \xD7 0.85 = ${lt(u*.85)}`}let E=Math.max(20,Math.floor(p*.82/10)*10),L=Math.ceil(p*1.24/10)*10;return{...r,itemName:a.name,itemProp:a.prop,itemDesc:a.desc,restorable:l,restoreCostPct:c,restoreBoostPct:h,restored:!1,restoreSpent:0,hookType:d,mathsTopic:m,mathsFormula:w,dealerPitch:x,clueHint:b,stickerPrice:_,openingAsk:u,currentAsk:u,dealerFloor:f,trueValue:p,guideLow:E,guideHigh:L,patience:100,maxPatience:100,rounds:0,status:"open",lastDealerLine:x,lastReaction:"smile",history:[]}})}function Qf(s="core",t=Date.now()){let e=ki[s]||ki.core,n=Gg(t),i={tierId:e.id,tier:e,seed:t,phase:"title",episode:1,cash:e.startCash,startCash:e.startCash,totalProfit:0,stalls:[],carrying:null,van:[],activeStallId:null,auctionIdx:0,auctionStage:"reserve",currentLot:null,episodeResults:[],allResults:[],bonusEarned:0,interestLog:[],stats:{dealsWon:0,stallsWalkedOut:0,itemsRestored:0,mathsBonusesRight:0,mathsBonusesTried:0}};function r(g){i.episode=g,i.phase="fair",i.stalls=Wg(i.tierId,g,n),i.carrying=null,i.van=[],i.activeStallId=null,i.episodeResults=[]}function o(g=i.tierId,M=20){let v={...ki[g]||ki.core,episodes:M};return i.tierId=v.id,i.tier=v,i.cash=v.startCash,i.startCash=v.startCash,i.totalProfit=0,i.allResults=[],i.bonusEarned=0,i.interestLog=[],i.stats={dealsWon:0,stallsWalkedOut:0,itemsRestored:0,mathsBonusesRight:0,mathsBonusesTried:0},r(1),i}function a(g){return i.stalls.find(M=>M.id===g)||null}function l(g,M){let v=a(g);if(!v||v.status!=="open")return{ok:!1,reason:"Stall unavailable."};let y=Vt(Number(M));if(!Number.isFinite(y)||y<=0)return{ok:!1,reason:"Enter a valid \xA3 offer."};if(y>i.cash)return{ok:!1,reason:`You only have ${lt(i.cash)} in your purse!`};v.rounds+=1;let S=v.currentAsk;if(y>=S)return v.currentAsk=y,v.lastReaction="happy",v.lastDealerLine=`Done deal at ${lt(y)}! Pleasure doing business \u2014 take good care of it!`,v.history.push({who:"you",amount:y,note:"Accepted!"}),h(v,y,"instant");if(y>=v.dealerFloor&&(S-y)/S<=.045)return v.lastReaction="happy",v.lastDealerLine=`You drive a hard bargain! Shake on ${lt(y)} \u2014 it's yours!`,v.history.push({who:"you",amount:y,note:"Deal struck!"}),h(v,y,"haggled");if(y>=v.dealerFloor){let O=(S-y)/S,B=Math.round(18+O*45);if(v.patience=Math.max(0,v.patience-B),v.patience<=0)return y>=v.dealerFloor*1.04?(v.lastReaction="worried",v.lastDealerLine=`Alright, alright \u2014 final nerve! Take it for ${lt(y)} before I change my mind!`,v.history.push({who:"you",amount:y,note:"Last-second deal!"}),h(v,y,"clutch")):(v.status="closed",v.lastReaction="angry",v.lastDealerLine="Too much back-and-forth for me today! Stall's closed.",i.stats.stallsWalkedOut+=1,{ok:!0,outcome:"walkout",stall:v});let V=Math.max(v.dealerFloor,Vt(S-(S-y)*.55)),N=Bi((S-V)/S*100);return v.currentAsk=V,v.lastReaction="thinking",v.lastDealerLine=`Hmm\u2026 ${lt(y)} is a bit lean, but I'll knock ${N}% off my ask and meet you at ${lt(V)}.`,v.history.push({who:"you",amount:y,note:`Countered \u2192 ${lt(V)}`}),{ok:!0,outcome:"counter",stall:v,nextAsk:V,dropPct:N}}let A=(v.dealerFloor-y)/v.dealerFloor,P=A>.22?45:32;if(v.patience=Math.max(0,v.patience-P),v.patience<=0)return v.status="closed",v.lastReaction="angry",v.lastDealerLine=`${lt(y)}?! That's insulting \u2014 I'd lose money! Pack it up, stall's closed!`,i.stats.stallsWalkedOut+=1,{ok:!0,outcome:"walkout",stall:v};let C=A<.12?Vt(Math.max(v.dealerFloor,S*.96)):S;v.currentAsk=C,v.lastReaction="angry";let F=v.hookType==="reverse-markup"?`Whoa! ${lt(y)} is below what I originally paid! Re-check your reverse percentage \u2014 best I'll say is ${lt(C)}.`:`Not a chance at ${lt(y)} \u2014 I'd be out of pocket! Come back up towards ${lt(C)}.`;return v.lastDealerLine=F,v.history.push({who:"you",amount:y,note:"Too low! \u{1F4A2}"}),{ok:!0,outcome:"rejected",stall:v,nextAsk:C}}function c(g){let M=a(g);return!M||M.status!=="open"?{ok:!1,reason:"Stall unavailable."}:M.currentAsk>i.cash?{ok:!1,reason:`You need ${lt(M.currentAsk)} but only have ${lt(i.cash)}.`}:h(M,M.currentAsk,"accepted")}function h(g,M,v){if(i.carrying)return{ok:!1,reason:"Load the antique in your hands into the van first!"};if(i.van.length>=i.tier.maxSlots)return{ok:!1,reason:`Your Market Van is full (${i.tier.maxSlots} lots max). Drive to the Auction Hall!`};i.cash=Vt(i.cash-M),g.status="bought",i.stats.dealsWon+=1;let y=Bi((g.openingAsk-M)/g.openingAsk*100),S={id:`lot-${i.episode}-${g.slot}`,stallId:g.id,dealerName:g.dealerName,itemName:g.itemName,itemProp:g.itemProp,itemDesc:g.itemDesc,mathsTopic:g.mathsTopic,mathsFormula:g.mathsFormula,openingAsk:g.openingAsk,paidPrice:M,savingsPct:y,restorable:g.restorable,restoreCostPct:g.restoreCostPct,restoreBoostPct:g.restoreBoostPct,restored:!1,restoreSpent:0,totalCost:M,trueValue:g.trueValue,guideLow:g.guideLow,guideHigh:g.guideHigh,reservePct:0};return i.carrying=S,i.activeStallId=null,{ok:!0,outcome:"bought",lot:S,stall:g,style:v}}function d(){let g=i.carrying;if(!g)return{ok:!1,reason:"Carry an antique to the bench first."};if(!g.restorable)return{ok:!1,reason:`${g.itemName} is already in mint condition.`};if(g.restored)return{ok:!1,reason:`${g.itemName} has already been restored!`};let M=Vt(g.paidPrice*(g.restoreCostPct/100));return M>i.cash?{ok:!1,reason:`Restoration costs ${lt(M)}, but you only have ${lt(i.cash)}.`}:(i.cash=Vt(i.cash-M),g.restored=!0,g.restoreSpent=M,g.totalCost=Vt(g.paidPrice+M),g.trueValue=Vt(g.trueValue*(1+g.restoreBoostPct/100)),g.guideLow=Math.round(g.guideLow*(1+g.restoreBoostPct/100)/10)*10,g.guideHigh=Math.round(g.guideHigh*(1+g.restoreBoostPct/100)/10)*10,i.stats.itemsRestored+=1,{ok:!0,lot:g,cost:M})}function u(){if(!i.carrying)return{ok:!1,reason:"Not carrying an antique."};if(i.van.length>=i.tier.maxSlots)return{ok:!1,reason:"Van is full!"};let g=i.carrying;return i.van.push(g),i.carrying=null,{ok:!0,lot:g,vanCount:i.van.length}}function f(){return i.carrying&&i.van.length<i.tier.maxSlots&&(i.van.push(i.carrying),i.carrying=null),i.van.length===0?{ok:!1,reason:"Buy at least 1 antique at the fair before heading to auction!"}:(i.phase="auction",i.auctionIdx=0,p(),{ok:!0})}function p(){let g=i.van[i.auctionIdx];i.currentLot=g||null,i.auctionStage="reserve"}function _(g=0){let M=i.currentLot;if(!M)return null;M.reservePct=g;let v=g>0?Vt(M.totalCost*(1+g/100)):0,y=g===0?1.05:g===15?1:.96,S=Math.max(25,Math.round(M.trueValue*y*(.92+n()*.18)/5)*5),A=v===0||S>=v,P=S,C=Math.max(15,Math.round(P*.56/5)*5),F=[],O=5,B=-1;for(let ut=0;ut<O;ut++){let _t=Math.floor(n()*6);_t===B&&(_t=(_t+1)%6),B=_t;let Ft=(ut+1)/O,ht=ut===O-1?P:Math.round((C+(P-C)*Ft)/5)*5;(F.length===0||ht>F[F.length-1].amount)&&F.push({bidderIdx:_t,paddle:11+_t*7,amount:ht})}let V=Yl(i.tierId),N=0,H=0;A?(N=Vt(P*(V/100)),H=Vt(P-N)):H=Vt(P*.8);let $=Vt(H-M.totalCost),at=Bi($/M.totalCost*100),yt=m(M,P,V,H,$,at,A),Y={episode:i.episode,lot:M,reservePct:g,reservePrice:v,sold:A,hammerPrice:P,commRate:V,commission:N,netPayout:H,netProfit:$,profitPct:at,steps:F,bonusQ:yt,bonusAnswered:!1,bonusCorrect:!1};return i.currentLotOutcome=Y,i.auctionStage="bidding",Y}function m(g,M,v,y,S,A,P){if(!P){let C=y,F=Vt(M*.2),O=Vt(M-20),B=Vt(M*.85);return{prompt:`Reserve missed! Trade salvage pays 80% of the ${lt(M)} top bid. What do you collect?`,formula:`${lt(M)} \xD7 0.80 = ${lt(C)}`,options:x(C,[F,O,B],lt),correctLabel:lt(C)}}if(i.auctionIdx%2===0){let C=y,F=Vt(1-v/100),O=Vt(M*(1+v/100)),B=Vt(Math.max(5,M-v)),V=i.tier.vatOnCommission?Vt(M*(1-i.tier.commissionPct/100)):Vt(M*(v/100));return{prompt:i.tier.vatOnCommission?`Hammer ${lt(M)} minus 15% commission + 20% VAT on commission (${v}% total). What is your net payout?`:`Hammer ${lt(M)} minus ${v}% auction commission. What is your net payout?`,formula:`${lt(M)} \xD7 ${F.toFixed(2)} = ${lt(C)}`,options:x(C,[O,B,V],lt),correctLabel:lt(C)}}else{let C=A,F=Bi(S/Math.max(1,M)*100),O=Bi(-A),B=Bi(S),V=N=>`${N>=0?"+":""}${N.toFixed(1)}%`;return{prompt:`Net payout ${lt(y)} on a total cost of ${lt(g.totalCost)} (${S>=0?"profit":"loss"} ${lt(Math.abs(S))}). What is your ${S>=0?"profit":"loss"} % on cost?`,formula:`(${lt(S)} \xF7 ${lt(g.totalCost)}) \xD7 100 = ${V(C)}`,options:x(C,[F,O,B],V),correctLabel:V(C)}}}function x(g,M,v){let y=new Set([v(g)]),S=[{label:v(g),correct:!0}];for(let P of M){let C=v(P);y.has(C)||(y.add(C),S.push({label:C,correct:!1}))}let A=5;for(;S.length<4;){let P=v(g+A);y.has(P)||(y.add(P),S.push({label:P,correct:!1})),A+=7}for(let P=S.length-1;P>0;P--){let C=Math.floor(n()*(P+1));[S[P],S[C]]=[S[C],S[P]]}return S}function b(){let g=i.currentLotOutcome;return!g||i.auctionStage==="result"||(i.auctionStage="result",i.cash=Vt(i.cash+g.netPayout),i.totalProfit=Vt(i.totalProfit+g.netProfit),i.episodeResults.push(g),i.allResults.push(g)),g}function w(g){let M=i.currentLotOutcome;if(!M||M.bonusAnswered)return{ok:!1};M.bonusAnswered=!0,i.stats.mathsBonusesTried+=1;let v=g===M.bonusQ.correctLabel;return M.bonusCorrect=v,v&&(i.stats.mathsBonusesRight+=1,i.cash=Vt(i.cash+15),i.bonusEarned=Vt(i.bonusEarned+15)),{ok:!0,correct:v,reward:v?15:0,formula:M.bonusQ.formula}}function E(){return i.auctionIdx+=1,i.auctionIdx<i.van.length?(p(),{done:!1}):(i.phase="episodeSummary",{done:!0})}function L(){if(i.episode>=i.tier.episodes)return i.phase="finale",{finale:!0};let g=i.tier.bankInterestPct,M=i.cash,v=Vt(M*(g/100));return i.cash=Vt(M+v),i.interestLog.push({afterEpisode:i.episode,rate:g,before:M,interest:v,after:i.cash}),r(i.episode+1),{finale:!1,interest:v,rate:g}}function R(){let g=Bi((i.cash-i.startCash)/i.startCash*100);return g>=45?{rank:"Golden Gavel Champion",medal:"gold",netChangePct:g}:g>=15?{rank:"Silver Gavel Dealer",medal:"silver",netChangePct:g}:{rank:"Bronze Gavel Apprentice",medal:"bronze",netChangePct:g}}return{state:i,startNewGame:o,startEpisode:r,getStall:a,submitHaggle:l,acceptCurrentAsk:c,restoreCarriedItem:d,loadCarriedIntoVan:u,enterAuctionHall:f,runLotBidding:_,finishBiddingAnimation:b,answerBonusQuestion:w,nextAuctionStep:E,proceedFromEpisodeSummary:L,getGavelRank:R}}var ds={};zg(ds,{ACESFilmicToneMapping:()=>tu,AddEquation:()=>cs,AddOperation:()=>Zd,AdditiveAnimationBlendMode:()=>hu,AdditiveBlending:()=>ho,AgXToneMapping:()=>nu,AlphaFormat:()=>lu,AlwaysCompare:()=>fu,AlwaysDepth:()=>Zo,AlwaysStencilFunc:()=>nf,AmbientLight:()=>Va,AnimationAction:()=>ja,AnimationClip:()=>os,AnimationLoader:()=>rh,AnimationMixer:()=>_h,AnimationObjectGroup:()=>xh,AnimationUtils:()=>sh,ArcCurve:()=>pa,ArrayCamera:()=>Za,ArrowHelper:()=>zh,AttachedBindMode:()=>Bc,Audio:()=>Ka,AudioAnalyser:()=>gh,AudioContext:()=>lo,AudioListener:()=>ph,AudioLoader:()=>dh,AxesHelper:()=>Hh,BackSide:()=>He,BasicDepthPacking:()=>tf,BasicShadowMap:()=>gm,BatchedMesh:()=>la,BezierInterpolant:()=>za,Bone:()=>Hr,BooleanKeyframeTrack:()=>li,Box2:()=>tl,Box3:()=>Te,Box3Helper:()=>Bh,BoxGeometry:()=>ts,BoxHelper:()=>Oh,BufferAttribute:()=>pe,BufferGeometry:()=>ie,BufferGeometryLoader:()=>Ya,ByteType:()=>su,Cache:()=>Jn,Camera:()=>Ys,CameraHelper:()=>Fh,CanvasTexture:()=>ji,CapsuleGeometry:()=>ua,CatmullRomCurve3:()=>ma,CineonToneMapping:()=>jh,CircleGeometry:()=>Ai,ClampToEdgeWrapping:()=>vn,Clock:()=>Eh,Color:()=>Lt,ColorKeyframeTrack:()=>io,ColorManagement:()=>ue,Compatibility:()=>s0,CompressedArrayTexture:()=>th,CompressedCubeTexture:()=>eh,CompressedTexture:()=>zs,CompressedTextureLoader:()=>oh,ConeGeometry:()=>$r,ConstantAlphaFactor:()=>$d,ConstantColorFactor:()=>Wd,Controls:()=>Vh,CubeCamera:()=>Ks,CubeDepthTexture:()=>Wr,CubeReflectionMapping:()=>ui,CubeRefractionMapping:()=>hs,CubeTexture:()=>Qi,CubeTextureLoader:()=>ah,CubicBezierCurve:()=>qr,CubicBezierCurve3:()=>ga,CubicInterpolant:()=>Ba,CullFaceBack:()=>$h,CullFaceFront:()=>Cd,CullFaceFrontBack:()=>mm,CullFaceNone:()=>Rd,Curve:()=>An,CurvePath:()=>_a,CustomBlending:()=>Pd,CustomToneMapping:()=>eu,CylinderGeometry:()=>es,Cylindrical:()=>Th,Data3DTexture:()=>Ds,DataArrayTexture:()=>Ls,DataTexture:()=>sn,DataTextureLoader:()=>lh,DataUtils:()=>Vc,DecrementStencilOp:()=>Um,DecrementWrapStencilOp:()=>Om,DefaultLoadingManager:()=>mf,DepthFormat:()=>ri,DepthStencilFormat:()=>di,DepthTexture:()=>kn,DetachedBindMode:()=>Jd,DirectionalLight:()=>Js,DirectionalLightHelper:()=>Uh,DiscreteInterpolant:()=>ka,DodecahedronGeometry:()=>da,DoubleSide:()=>en,DstAlphaFactor:()=>kd,DstColorFactor:()=>Hd,DynamicCopyUsage:()=>Qm,DynamicDrawUsage:()=>$m,DynamicReadUsage:()=>Zm,EdgesGeometry:()=>fa,EllipseCurve:()=>Hs,EqualCompare:()=>of,EqualDepth:()=>Ko,EqualStencilFunc:()=>Hm,EquirectangularReflectionMapping:()=>po,EquirectangularRefractionMapping:()=>mo,Euler:()=>Bn,EventDispatcher:()=>Tn,ExternalTexture:()=>Xr,ExtrudeGeometry:()=>ba,FileLoader:()=>Hn,Float16BufferAttribute:()=>Zc,Float32BufferAttribute:()=>Ht,FloatType:()=>mn,Fog:()=>Fs,FogExp2:()=>ia,FramebufferTexture:()=>jc,FrontSide:()=>Li,Frustum:()=>ai,FrustumArray:()=>Gr,GLBufferAttribute:()=>Sh,GLSL1:()=>t0,GLSL3:()=>pu,GreaterCompare:()=>af,GreaterDepth:()=>jo,GreaterEqualCompare:()=>du,GreaterEqualDepth:()=>Qo,GreaterEqualStencilFunc:()=>Xm,GreaterStencilFunc:()=>Vm,GridHelper:()=>Dh,Group:()=>we,HTMLTexture:()=>nh,HalfFloatType:()=>Rn,HemisphereLight:()=>$s,HemisphereLightHelper:()=>Lh,IcosahedronGeometry:()=>Sa,ImageBitmapLoader:()=>uh,ImageLoader:()=>as,ImageUtils:()=>na,IncrementStencilOp:()=>Nm,IncrementWrapStencilOp:()=>Fm,InstancedBufferAttribute:()=>Ti,InstancedBufferGeometry:()=>qa,InstancedInterleavedBuffer:()=>bh,InstancedMesh:()=>aa,Int16BufferAttribute:()=>qc,Int32BufferAttribute:()=>Yc,Int8BufferAttribute:()=>Wc,IntType:()=>il,InterleavedBuffer:()=>Os,InterleavedBufferAttribute:()=>Ji,Interpolant:()=>Pi,InterpolateBezier:()=>kc,InterpolateDiscrete:()=>Lr,InterpolateLinear:()=>ea,InterpolateSmooth:()=>Vo,InterpolationSamplingMode:()=>i0,InterpolationSamplingType:()=>n0,InvertStencilOp:()=>Bm,KeepStencilOp:()=>Wo,KeyframeTrack:()=>Mn,LOD:()=>sa,LatheGeometry:()=>Ea,Layers:()=>Ns,LessCompare:()=>rf,LessDepth:()=>Jo,LessEqualCompare:()=>uu,LessEqualDepth:()=>Ps,LessEqualStencilFunc:()=>Gm,LessStencilFunc:()=>zm,Light:()=>jn,LightProbe:()=>Xa,LightShadow:()=>qs,Line:()=>Kn,Line3:()=>Rh,LineBasicMaterial:()=>tn,LineCurve:()=>Yr,LineCurve3:()=>xa,LineDashedMaterial:()=>Oa,LineLoop:()=>ca,LineSegments:()=>Ln,LinearFilter:()=>Ie,LinearInterpolant:()=>no,LinearMipMapLinearFilter:()=>Mm,LinearMipMapNearestFilter:()=>ym,LinearMipmapLinearFilter:()=>Gn,LinearMipmapNearestFilter:()=>go,LinearSRGBColorSpace:()=>Nr,LinearToneMapping:()=>Kh,LinearTransfer:()=>Ur,Loader:()=>on,LoaderUtils:()=>ao,LoadingManager:()=>ro,LoopOnce:()=>Kd,LoopPingPong:()=>jd,LoopRepeat:()=>Qd,MOUSE:()=>fm,Material:()=>$e,MaterialBlending:()=>xm,MaterialLoader:()=>$a,MathUtils:()=>Ni,Matrix2:()=>Ah,Matrix3:()=>ne,Matrix4:()=>Qt,MaxEquation:()=>Nd,Mesh:()=>se,MeshBasicMaterial:()=>De,MeshDepthMaterial:()=>to,MeshDistanceMaterial:()=>eo,MeshLambertMaterial:()=>Ua,MeshMatcapMaterial:()=>Fa,MeshNormalMaterial:()=>Na,MeshPhongMaterial:()=>Da,MeshPhysicalMaterial:()=>La,MeshStandardMaterial:()=>rs,MeshToonMaterial:()=>Vs,MinEquation:()=>Dd,MirroredRepeatWrapping:()=>Ir,MixOperation:()=>Yd,MultiplyBlending:()=>Yh,MultiplyOperation:()=>uo,NearestFilter:()=>Le,NearestMipMapLinearFilter:()=>vm,NearestMipMapNearestFilter:()=>_m,NearestMipmapLinearFilter:()=>tr,NearestMipmapNearestFilter:()=>iu,NeutralToneMapping:()=>fo,NeverCompare:()=>sf,NeverDepth:()=>Yo,NeverStencilFunc:()=>km,NoBlending:()=>ls,NoColorSpace:()=>pi,NoNormalPacking:()=>Cm,NoToneMapping:()=>Dn,NormalAnimationBlendMode:()=>kl,NormalBlending:()=>js,NormalGAPacking:()=>Im,NormalRGPacking:()=>Pm,NotEqualCompare:()=>lf,NotEqualDepth:()=>ta,NotEqualStencilFunc:()=>Wm,NumberKeyframeTrack:()=>Ws,Object3D:()=>_e,ObjectLoader:()=>hh,ObjectSpaceNormalMap:()=>ef,OctahedronGeometry:()=>ss,OneFactor:()=>Fd,OneMinusConstantAlphaFactor:()=>qd,OneMinusConstantColorFactor:()=>Xd,OneMinusDstAlphaFactor:()=>zd,OneMinusDstColorFactor:()=>Gd,OneMinusSrcAlphaFactor:()=>Jh,OneMinusSrcColorFactor:()=>Bd,OrthographicCamera:()=>Ii,PCFShadowMap:()=>co,PCFSoftShadowMap:()=>el,PMREMGenerator:()=>ir,Path:()=>ns,PerspectiveCamera:()=>ze,Plane:()=>pn,PlaneGeometry:()=>Qn,PlaneHelper:()=>kh,PointLight:()=>Ga,PointLightHelper:()=>Ih,Points:()=>ks,PointsMaterial:()=>Vr,PolarGridHelper:()=>Nh,PolyhedronGeometry:()=>Ri,PositionalAudio:()=>mh,PropertyBinding:()=>be,PropertyMixer:()=>Qa,QuadraticBezierCurve:()=>Zr,QuadraticBezierCurve3:()=>Jr,Quaternion:()=>Qe,QuaternionKeyframeTrack:()=>Xs,QuaternionLinearInterpolant:()=>Ha,R11_EAC_Format:()=>gl,RED_GREEN_RGTC2_Format:()=>So,RED_RGTC1_Format:()=>Fl,REVISION:()=>Ad,RG11_EAC_Format:()=>bo,RGBADepthPacking:()=>Tm,RGBAFormat:()=>yn,RGBAIntegerFormat:()=>ll,RGBA_ASTC_10x10_Format:()=>Pl,RGBA_ASTC_10x5_Format:()=>Al,RGBA_ASTC_10x6_Format:()=>Rl,RGBA_ASTC_10x8_Format:()=>Cl,RGBA_ASTC_12x10_Format:()=>Il,RGBA_ASTC_12x12_Format:()=>Ll,RGBA_ASTC_4x4_Format:()=>vl,RGBA_ASTC_5x4_Format:()=>yl,RGBA_ASTC_5x5_Format:()=>Ml,RGBA_ASTC_6x5_Format:()=>bl,RGBA_ASTC_6x6_Format:()=>Sl,RGBA_ASTC_8x5_Format:()=>El,RGBA_ASTC_8x6_Format:()=>wl,RGBA_ASTC_8x8_Format:()=>Tl,RGBA_BPTC_Format:()=>Dl,RGBA_ETC2_EAC_Format:()=>ml,RGBA_PVRTC_2BPPV1_Format:()=>dl,RGBA_PVRTC_4BPPV1_Format:()=>ul,RGBA_S3TC_DXT1_Format:()=>vo,RGBA_S3TC_DXT3_Format:()=>yo,RGBA_S3TC_DXT5_Format:()=>Mo,RGBDepthPacking:()=>Am,RGBFormat:()=>cu,RGBIntegerFormat:()=>bm,RGB_BPTC_SIGNED_Format:()=>Nl,RGB_BPTC_UNSIGNED_Format:()=>Ul,RGB_ETC1_Format:()=>fl,RGB_ETC2_Format:()=>pl,RGB_PVRTC_2BPPV1_Format:()=>hl,RGB_PVRTC_4BPPV1_Format:()=>cl,RGB_S3TC_DXT1_Format:()=>_o,RGDepthPacking:()=>Rm,RGFormat:()=>Di,RGIntegerFormat:()=>al,RawShaderMaterial:()=>jr,Ray:()=>wi,Raycaster:()=>hi,RectAreaLight:()=>Wa,RedFormat:()=>ol,RedIntegerFormat:()=>xo,ReinhardToneMapping:()=>Qh,RenderObjectRefreshType:()=>r0,RenderTarget:()=>Br,RenderTarget3D:()=>vh,RepeatWrapping:()=>Pr,ReplaceStencilOp:()=>Dm,ReverseSubtractEquation:()=>Ld,RingGeometry:()=>zn,SIGNED_R11_EAC_Format:()=>xl,SIGNED_RED_GREEN_RGTC2_Format:()=>Bl,SIGNED_RED_RGTC1_Format:()=>Ol,SIGNED_RG11_EAC_Format:()=>_l,SRGBColorSpace:()=>ke,SRGBTransfer:()=>ye,Scene:()=>oi,ShaderChunk:()=>le,ShaderLib:()=>ti,ShaderMaterial:()=>rn,ShadowMaterial:()=>Ia,Shape:()=>is,ShapeGeometry:()=>wa,ShapePath:()=>Gh,ShapeUtils:()=>On,ShortType:()=>ru,Skeleton:()=>oa,SkeletonHelper:()=>Ph,SkinnedMesh:()=>ra,Source:()=>zc,Sphere:()=>Xe,SphereGeometry:()=>Ci,Spherical:()=>wh,SphericalHarmonics3:()=>oo,SplineCurve:()=>Kr,SpotLight:()=>Zs,SpotLightHelper:()=>Ch,Sprite:()=>Bs,SpriteMaterial:()=>Ki,SrcAlphaFactor:()=>Zh,SrcAlphaSaturateFactor:()=>Vd,SrcColorFactor:()=>Od,StaticCopyUsage:()=>Km,StaticDrawUsage:()=>zl,StaticReadUsage:()=>Ym,StereoCamera:()=>fh,StreamCopyUsage:()=>jm,StreamDrawUsage:()=>qm,StreamReadUsage:()=>Jm,StringKeyframeTrack:()=>ci,SubtractEquation:()=>Id,SubtractiveBlending:()=>qh,TOUCH:()=>pm,TangentSpaceNormalMap:()=>fi,TetrahedronGeometry:()=>Ta,Texture:()=>Oe,TextureLoader:()=>ch,TextureSource:()=>In,TextureUtils:()=>Wh,Timer:()=>Ja,TimestampQuery:()=>e0,TorusGeometry:()=>Aa,TorusKnotGeometry:()=>Ra,Triangle:()=>Zn,TriangleFanDrawMode:()=>wm,TriangleStripDrawMode:()=>Em,TrianglesDrawMode:()=>Sm,TubeGeometry:()=>Ca,UVMapping:()=>nl,Uint16BufferAttribute:()=>kr,Uint32BufferAttribute:()=>zr,Uint8BufferAttribute:()=>Xc,Uint8ClampedBufferAttribute:()=>$c,Uniform:()=>yh,UniformsGroup:()=>Mh,UniformsLib:()=>Nt,UniformsUtils:()=>pf,UnsignedByteType:()=>bn,UnsignedInt101111Type:()=>au,UnsignedInt248Type:()=>us,UnsignedInt5999Type:()=>ou,UnsignedIntType:()=>Nn,UnsignedShort4444Type:()=>sl,UnsignedShort5551Type:()=>rl,UnsignedShortType:()=>er,VSMShadowMap:()=>Qs,Vector2:()=>ct,Vector3:()=>U,Vector4:()=>xe,VectorKeyframeTrack:()=>so,VideoFrameTexture:()=>Qc,VideoTexture:()=>ha,WebGL3DRenderTarget:()=>Gc,WebGLArrayRenderTarget:()=>Hc,WebGLCoordinateSystem:()=>wn,WebGLCubeRenderTarget:()=>wo,WebGLRenderTarget:()=>je,WebGLRenderer:()=>Vl,WebGLUtils:()=>j0,WebGPUCoordinateSystem:()=>Yi,WebXRController:()=>Us,WireframeGeometry:()=>Pa,WrapAroundEnding:()=>Dr,ZeroCurvatureEnding:()=>$i,ZeroFactor:()=>Ud,ZeroSlopeEnding:()=>qi,ZeroStencilOp:()=>Lm,createCanvasElement:()=>cf,error:()=>qt,getConsoleFunction:()=>l0,log:()=>Or,setConsoleFunction:()=>a0,warn:()=>It,warnOnce:()=>si});var Ad="187",fm={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},pm={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Rd=0,$h=1,Cd=2,mm=3,gm=0,co=1,el=2,Qs=3,Li=0,He=1,en=2,ls=0,js=1,ho=2,qh=3,Yh=4,Pd=5,xm=6,cs=100,Id=101,Ld=102,Dd=103,Nd=104,Ud=200,Fd=201,Od=202,Bd=203,Zh=204,Jh=205,kd=206,zd=207,Hd=208,Gd=209,Vd=210,Wd=211,Xd=212,$d=213,qd=214,Yo=0,Zo=1,Jo=2,Ps=3,Ko=4,Qo=5,jo=6,ta=7,uo=0,Yd=1,Zd=2,Dn=0,Kh=1,Qh=2,jh=3,tu=4,eu=5,nu=6,fo=7,Bc="attached",Jd="detached",nl=300,ui=301,hs=302,po=303,mo=304,Pr=1e3,vn=1001,Ir=1002,Le=1003,iu=1004,_m=1004,tr=1005,vm=1005,Ie=1006,go=1007,ym=1007,Gn=1008,Mm=1008,bn=1009,su=1010,ru=1011,er=1012,il=1013,Nn=1014,mn=1015,Rn=1016,sl=1017,rl=1018,us=1020,ou=35902,au=35899,lu=1021,cu=1022,yn=1023,ri=1026,di=1027,ol=1028,xo=1029,Di=1030,al=1031,bm=1032,ll=1033,_o=33776,vo=33777,yo=33778,Mo=33779,cl=35840,hl=35841,ul=35842,dl=35843,fl=36196,pl=37492,ml=37496,gl=37488,xl=37489,bo=37490,_l=37491,vl=37808,yl=37809,Ml=37810,bl=37811,Sl=37812,El=37813,wl=37814,Tl=37815,Al=37816,Rl=37817,Cl=37818,Pl=37819,Il=37820,Ll=37821,Dl=36492,Nl=36494,Ul=36495,Fl=36283,Ol=36284,So=36285,Bl=36286,Kd=2200,Qd=2201,jd=2202,Lr=2300,ea=2301,Vo=2302,kc=2303,$i=2400,qi=2401,Dr=2402,kl=2500,hu=2501,Sm=0,Em=1,wm=2,tf=3200,Tm=3201,Am=3202,Rm=3203,fi=0,ef=1,pi="",ke="srgb",Nr="srgb-linear",Ur="linear",ye="srgb",Cm="",Pm="rg",Im="ga",Lm=0,Wo=7680,Dm=7681,Nm=7682,Um=7683,Fm=34055,Om=34056,Bm=5386,km=512,zm=513,Hm=514,Gm=515,Vm=516,Wm=517,Xm=518,nf=519,sf=512,rf=513,of=514,uu=515,af=516,lf=517,du=518,fu=519,zl=35044,$m=35048,qm=35040,Ym=35045,Zm=35049,Jm=35041,Km=35046,Qm=35050,jm=35042,t0="100",pu="300 es",wn=2e3,Yi=2001,e0={COMPUTE:"compute",RENDER:"render"},n0={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},i0={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},s0={TEXTURE_COMPARE:"depthTextureCompare"},r0={NONE:0,SHARED:1,FULL:2};function Xg(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var $g={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function Ar(s,t){return new $g[s](t)}function o0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Fr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function cf(){let s=Fr("canvas");return s.style.display="block",s}var jf={},Zi=null;function a0(s){Zi=s}function l0(){return Zi}function Or(...s){let t="THREE."+s.shift();Zi?Zi("log",t,...s):console.log(t,...s)}function c0(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function It(...s){s=c0(s);let t="THREE."+s.shift();if(Zi)Zi("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function qt(...s){s=c0(s);let t="THREE."+s.shift();if(Zi)Zi("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function si(...s){let t=s.join(" ");t in jf||(jf[t]=!0,It(...s))}function h0(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var u0={[Yo]:Yo,[Jo]:jo,[Ko]:Ko,[Ps]:Qo,[Zo]:Zo,[jo]:Jo,[ta]:ta,[Qo]:Ps},Tn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tp=1234567,Cs=Math.PI/180,Is=180/Math.PI;function Vn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[s&255]+hn[s>>8&255]+hn[s>>16&255]+hn[s>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function te(s,t,e){return Math.max(t,Math.min(e,s))}function hf(s,t){return(s%t+t)%t}function qg(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Yg(s,t,e){return s!==t?(e-s)/(t-s):0}function Xo(s,t,e){return(1-e)*s+e*t}function Zg(s,t,e,n){return Xo(s,t,1-Math.exp(-e*n))}function Jg(s,t=1){return t-Math.abs(hf(s,t*2)-t)}function Kg(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Qg(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function jg(s,t){return s+Math.floor(Math.random()*(t-s+1))}function tx(s,t){return s+Math.random()*(t-s)}function ex(s){return s*(.5-Math.random())}function nx(s){s!==void 0&&(tp=s);let t=tp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ix(s){return s*Cs}function sx(s){return s*Is}function rx(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function ox(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function uf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function ax(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*d,l*u,a*c);break;case"YZY":s.set(l*u,a*h,l*d,a*c);break;case"ZXZ":s.set(l*d,l*u,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*h,a*c);break;default:It("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function mu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rs(s,t){if(t.constructor===Float32Array)return s;let e=mu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function fn(s,t){if(t.constructor===Float32Array)return s;let e=mu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Ni={DEG2RAD:Cs,RAD2DEG:Is,generateUUID:Vn,clamp:te,euclideanModulo:hf,mapLinear:qg,inverseLerp:Yg,lerp:Xo,damp:Zg,pingpong:Jg,smoothstep:Kg,smootherstep:Qg,randInt:jg,randFloat:tx,randFloatSpread:ex,seededRandom:nx,degToRad:ix,radToDeg:sx,isPowerOfTwo:rx,ceilPowerOfTwo:ox,floorPowerOfTwo:uf,setQuaternionFromProperEuler:ax,normalize:fn,denormalize:Rs},_f=class _f{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_f.prototype.isVector2=!0;var ct=_f,Qe=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(d!==_||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*_;m<0&&(u=-u,f=-f,p=-p,_=-_,m=-m);let x=1-a;if(m<.9995){let b=Math.acos(m),w=Math.sin(b);x=Math.sin(x*b)/w,a=Math.sin(a*b)/w,l=l*x+u*a,c=c*x+f*a,h=h*x+p*a,d=d*x+_*a}else{l=l*x+u*a,c=c*x+f*a,h=h*x+p*a,d=d*x+_*a;let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(r/2),u=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},vf=class vf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ep.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ep.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=i+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lu.copy(this).projectOnVector(t),this.sub(Lu)}reflect(t){return this.sub(Lu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vf.prototype.isVector3=!0;var U=vf,Lu=new U,ep=new Qe,yf=class yf{constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],_=i[0],m=i[3],x=i[6],b=i[1],w=i[4],E=i[7],L=i[2],R=i[5],g=i[8];return r[0]=o*_+a*b+l*L,r[3]=o*m+a*w+l*R,r[6]=o*x+a*E+l*g,r[1]=c*_+h*b+d*L,r[4]=c*m+h*w+d*R,r[7]=c*x+h*E+d*g,r[2]=u*_+f*b+p*L,r[5]=u*m+f*w+p*R,r[8]=u*x+f*E+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=e*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=d*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=u*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Du.makeScale(t,e)),this}rotate(t){return si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Du.makeRotation(-t)),this}translate(t,e){return si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Du.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};yf.prototype.isMatrix3=!0;var ne=yf,Du=new ne,np=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ip=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lx(){let s={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ye&&(i.r=Ei(i.r),i.g=Ei(i.g),i.b=Ei(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(i.r=Cr(i.r),i.g=Cr(i.g),i.b=Cr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===pi?Ur:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Nr]:{primaries:t,whitePoint:n,transfer:Ur,toXYZ:np,fromXYZ:ip,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:np,fromXYZ:ip,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),s}var ue=lx();function Ei(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Cr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ar,na=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ar===void 0&&(ar=Fr("canvas")),ar.width=t.width,ar.height=t.height;let i=ar.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ar}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ei(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ei(e[n]/255)*255):e[n]=Ei(e[n]);return{data:e,width:t.width,height:t.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cx=0,In=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cx++}),this.uuid=Vn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Nu(i[o].image)):r.push(Nu(i[o]))}else r=Nu(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Nu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?na.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}var zc=class extends In{constructor(t=null){si('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(t),this.isSource=!0}},hx=0,Uu=new U,Oe=class s extends Tn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=vn,i=vn,r=Ie,o=Gn,a=yn,l=bn,c=s.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=Vn(),this.name="",this.source=new In(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uu).x}get height(){return this.source.getSize(Uu).y}get depth(){return this.source.getSize(Uu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){It(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){It(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pr:t.x=t.x-Math.floor(t.x);break;case vn:t.x=t.x<0?0:1;break;case Ir:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pr:t.y=t.y-Math.floor(t.y);break;case vn:t.y=t.y<0?0:1;break;case Ir:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=nl;Oe.DEFAULT_ANISOTROPY=1;var Mf=class Mf{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],_=l[2],m=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,E=(f+1)/2,L=(x+1)/2,R=(h+u)/4,g=(d+_)/4,M=(p+m)/4;return w>E&&w>L?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=R/n,r=g/n):E>L?E<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(E),n=R/i,r=M/i):L<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(L),n=g/r,i=M/r),this.set(n,i,r,e),this}let b=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(d-_)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Mf.prototype.isVector4=!0;var xe=Mf,Br=class extends Tn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ie,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Oe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ie,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new In(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends Br{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ls=class extends Oe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Le,this.minFilter=Le,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Hc=class extends je{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Ls(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Ds=class extends Oe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Le,this.minFilter=Le,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Gc=class extends je{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Ds(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Xh=class Xh{constructor(t,e,n,i,r,o,a,l,c,h,d,u,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,d,u,f,p,_,m)}set(t,e,n,i,r,o,a,l,c,h,d,u,f,p,_,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=u,x[3]=f,x[7]=p,x[11]=_,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xh().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/lr.setFromMatrixColumn(t,0).length(),r=1/lr.setFromMatrixColumn(t,1).length(),o=1/lr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,_=c*d;e[0]=u+_*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,_=c*d;e[0]=u-_*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,_=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=_-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-_*d}else if(t.order==="XZY"){let u=o*l,f=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ux,t,dx)}lookAt(t,e,n){let i=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),zi.crossVectors(n,Cn),zi.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),zi.crossVectors(n,Cn)),zi.normalize(),Zl.crossVectors(Cn,zi),i[0]=zi.x,i[4]=Zl.x,i[8]=Cn.x,i[1]=zi.y,i[5]=Zl.y,i[9]=Cn.y,i[2]=zi.z,i[6]=Zl.z,i[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],_=n[6],m=n[10],x=n[14],b=n[3],w=n[7],E=n[11],L=n[15],R=i[0],g=i[4],M=i[8],v=i[12],y=i[1],S=i[5],A=i[9],P=i[13],C=i[2],F=i[6],O=i[10],B=i[14],V=i[3],N=i[7],H=i[11],$=i[15];return r[0]=o*R+a*y+l*C+c*V,r[4]=o*g+a*S+l*F+c*N,r[8]=o*M+a*A+l*O+c*H,r[12]=o*v+a*P+l*B+c*$,r[1]=h*R+d*y+u*C+f*V,r[5]=h*g+d*S+u*F+f*N,r[9]=h*M+d*A+u*O+f*H,r[13]=h*v+d*P+u*B+f*$,r[2]=p*R+_*y+m*C+x*V,r[6]=p*g+_*S+m*F+x*N,r[10]=p*M+_*A+m*O+x*H,r[14]=p*v+_*P+m*B+x*$,r[3]=b*R+w*y+E*C+L*V,r[7]=b*g+w*S+E*F+L*N,r[11]=b*M+w*A+E*O+L*H,r[15]=b*v+w*P+E*B+L*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],_=t[7],m=t[11],x=t[15],b=l*f-c*u,w=a*f-c*d,E=a*u-l*d,L=o*f-c*h,R=o*u-l*h,g=o*d-a*h;return e*(_*b-m*w+x*E)-n*(p*b-m*L+x*R)+i*(p*w-_*L+x*g)-r*(p*E-_*R+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],_=t[13],m=t[14],x=t[15],b=e*a-n*o,w=e*l-i*o,E=e*c-r*o,L=n*l-i*a,R=n*c-r*a,g=i*c-r*l,M=h*_-d*p,v=h*m-u*p,y=h*x-f*p,S=d*m-u*_,A=d*x-f*_,P=u*x-f*m,C=b*P-w*A+E*S+L*y-R*v+g*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/C;return t[0]=(a*P-l*A+c*S)*F,t[1]=(i*A-n*P-r*S)*F,t[2]=(_*g-m*R+x*L)*F,t[3]=(u*R-d*g-f*L)*F,t[4]=(l*y-o*P-c*v)*F,t[5]=(e*P-i*y+r*v)*F,t[6]=(m*E-p*g-x*w)*F,t[7]=(h*g-u*E+f*w)*F,t[8]=(o*A-a*y+c*M)*F,t[9]=(n*y-e*A-r*M)*F,t[10]=(p*R-_*E+x*b)*F,t[11]=(d*E-h*R-f*b)*F,t[12]=(a*v-o*S-l*M)*F,t[13]=(e*S-n*v+i*M)*F,t[14]=(_*w-p*L-m*b)*F,t[15]=(h*L-d*w+u*b)*F,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,_=o*h,m=o*d,x=a*d,b=l*c,w=l*h,E=l*d,L=n.x,R=n.y,g=n.z;return i[0]=(1-(_+x))*L,i[1]=(f+E)*L,i[2]=(p-w)*L,i[3]=0,i[4]=(f-E)*R,i[5]=(1-(u+x))*R,i[6]=(m+b)*R,i[7]=0,i[8]=(p+w)*g,i[9]=(m-b)*g,i[10]=(1-(u+_))*g,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=lr.set(i[0],i[1],i[2]).length(),a=lr.set(i[4],i[5],i[6]).length(),l=lr.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Xn.copy(this);let c=1/o,h=1/a,d=1/l;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=d,Xn.elements[9]*=d,Xn.elements[10]*=d,e.setFromRotationMatrix(Xn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=wn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===wn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Yi)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=wn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===wn)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Yi)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Xh.prototype.isMatrix4=!0;var Qt=Xh,lr=new U,Xn=new Qt,ux=new U(0,0,0),dx=new U(1,1,1),zi=new U,Zl=new U,Cn=new U,sp=new Qt,rp=new Qe,Bn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rp.setFromEuler(this),this.setFromQuaternion(rp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var Ns=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fx=0,op=new U,cr=new Qe,xi=new Qt,Jl=new U,Po=new U,px=new U,mx=new Qe,ap=new U(1,0,0),lp=new U(0,1,0),cp=new U(0,0,1),hp={type:"added"},gx={type:"removed"},hr={type:"childadded",child:null},Fu={type:"childremoved",child:null},_e=class s extends Tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new U,e=new Bn,n=new Qe,i=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Qt},normalMatrix:{value:new ne}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ns,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.multiply(cr),this}rotateOnWorldAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.premultiply(cr),this}rotateX(t){return this.rotateOnAxis(ap,t)}rotateY(t){return this.rotateOnAxis(lp,t)}rotateZ(t){return this.rotateOnAxis(cp,t)}translateOnAxis(t,e){return op.copy(t).applyQuaternion(this.quaternion),this.position.add(op.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ap,t)}translateY(t){return this.translateOnAxis(lp,t)}translateZ(t){return this.translateOnAxis(cp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Jl.copy(t):Jl.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Po,Jl,this.up):xi.lookAt(Jl,Po,this.up),this.quaternion.setFromRotationMatrix(xi),i&&(xi.extractRotation(i.matrixWorld),cr.setFromRotationMatrix(xi),this.quaternion.premultiply(cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hp),hr.child=t,this.dispatchEvent(hr),hr.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gx),Fu.child=t,this.dispatchEvent(Fu),Fu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hp),hr.child=t,this.dispatchEvent(hr),hr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,t,px),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,mx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};_e.DEFAULT_UP=new U(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var we=class extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}},xx={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),x=this._getHandJoint(c,_);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xx)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new we;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},d0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},Kl={h:0,s:0,l:0};function Ou(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ue.workingColorSpace){if(t=hf(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ou(o,r,t+1/3),this.g=Ou(o,r,t),this.b=Ou(o,r,t-1/3)}return ue.colorSpaceToWorking(this,i),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&It("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:It("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);It("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let n=d0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):It("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=Cr(t.r),this.g=Cr(t.g),this.b=Cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return ue.workingToColorSpace(un.copy(this),t),Math.round(te(un.r*255,0,255))*65536+Math.round(te(un.g*255,0,255))*256+Math.round(te(un.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(un.copy(this),e);let n=un.r,i=un.g,r=un.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=ke){ue.workingToColorSpace(un.copy(this),t);let e=un.r,n=un.g,i=un.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Hi),this.setHSL(Hi.h+t,Hi.s+e,Hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hi),t.getHSL(Kl);let n=Xo(Hi.h,Kl.h,e),i=Xo(Hi.s,Kl.s,e),r=Xo(Hi.l,Kl.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Lt;Lt.NAMES=d0;var ia=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Fs=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},oi=class extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$n=new U,_i=new U,Bu=new U,vi=new U,ur=new U,dr=new U,up=new U,ku=new U,zu=new U,Hu=new U,Gu=new xe,Vu=new xe,Wu=new xe,Zn=class s{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),$n.subVectors(t,e),i.cross($n);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){$n.subVectors(i,e),_i.subVectors(n,e),Bu.subVectors(t,e);let o=$n.dot($n),a=$n.dot(_i),l=$n.dot(Bu),c=_i.dot(_i),h=_i.dot(Bu),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(o,vi.y),l.addScaledVector(a,vi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Gu.setScalar(0),Vu.setScalar(0),Wu.setScalar(0),Gu.fromBufferAttribute(t,e),Vu.fromBufferAttribute(t,n),Wu.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Gu,r.x),o.addScaledVector(Vu,r.y),o.addScaledVector(Wu,r.z),o}static isFrontFacing(t,e,n,i){return $n.subVectors(n,e),_i.subVectors(t,e),$n.cross(_i).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),$n.cross(_i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;ur.subVectors(i,n),dr.subVectors(r,n),ku.subVectors(t,n);let l=ur.dot(ku),c=dr.dot(ku);if(l<=0&&c<=0)return e.copy(n);zu.subVectors(t,i);let h=ur.dot(zu),d=dr.dot(zu);if(h>=0&&d<=h)return e.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(ur,o);Hu.subVectors(t,r);let f=ur.dot(Hu),p=dr.dot(Hu);if(p>=0&&f<=p)return e.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(dr,a);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return up.subVectors(r,i),a=(d-h)/(d-h+(f-p)),e.copy(i).addScaledVector(up,a);let x=1/(m+_+u);return o=_*x,a=u*x,e.copy(n).addScaledVector(ur,o).addScaledVector(dr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Te=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ql.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ql.copy(n.boundingBox)),Ql.applyMatrix4(t.matrixWorld),this.union(Ql)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Io),jl.subVectors(this.max,Io),fr.subVectors(t.a,Io),pr.subVectors(t.b,Io),mr.subVectors(t.c,Io),Gi.subVectors(pr,fr),Vi.subVectors(mr,pr),xs.subVectors(fr,mr);let e=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-xs.z,xs.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,xs.z,0,-xs.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-xs.y,xs.x,0];return!Xu(e,fr,pr,mr,jl)||(e=[1,0,0,0,1,0,0,0,1],!Xu(e,fr,pr,mr,jl))?!1:(tc.crossVectors(Gi,Vi),e=[tc.x,tc.y,tc.z],Xu(e,fr,pr,mr,jl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},yi=[new U,new U,new U,new U,new U,new U,new U,new U],qn=new U,Ql=new Te,fr=new U,pr=new U,mr=new U,Gi=new U,Vi=new U,xs=new U,Io=new U,jl=new U,tc=new U,_s=new U;function Xu(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){_s.fromArray(s,r);let a=i.x*Math.abs(_s.x)+i.y*Math.abs(_s.y)+i.z*Math.abs(_s.z),l=t.dot(_s),c=e.dot(_s),h=n.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Si=_x();function _x(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function En(s){Math.abs(s)>65504&&It("DataUtils.toHalfFloat(): Value out of range."),s=te(s,-65504,65504),Si.floatView[0]=s;let t=Si.uint32View[0],e=t>>23&511;return Si.baseTable[e]+((t&8388607)>>Si.shiftTable[e])}function Ho(s){let t=s>>10;return Si.uint32View[0]=Si.mantissaTable[Si.offsetTable[t]+(s&1023)]+Si.exponentTable[t],Si.floatView[0]}var Vc=class{static toHalfFloat(t){return En(t)}static fromHalfFloat(t){return Ho(t)}},We=new U,ec=new ct,vx=0,pe=class extends Tn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zl,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=t!==void 0?mu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ec.fromBufferAttribute(this,e),ec.applyMatrix3(t),this.setXY(e,ec.x,ec.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Rs(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fn(t,this.array)}},Wc=class extends pe{constructor(t,e,n){super(new Int8Array(t),e,n)}},Xc=class extends pe{constructor(t,e,n){super(new Uint8Array(t),e,n)}},$c=class extends pe{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},qc=class extends pe{constructor(t,e,n){super(new Int16Array(t),e,n)}},kr=class extends pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Yc=class extends pe{constructor(t,e,n){super(new Int32Array(t),e,n)}},zr=class extends pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Zc=class extends pe{constructor(t,e,n){super(new Uint16Array(t),e,n),this.isFloat16BufferAttribute=!0}getX(t){let e=Ho(this.array[t*this.itemSize]);return this.normalized&&(e=Rs(e,this.array)),e}setX(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize]=En(e),this}getY(t){let e=Ho(this.array[t*this.itemSize+1]);return this.normalized&&(e=Rs(e,this.array)),e}setY(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+1]=En(e),this}getZ(t){let e=Ho(this.array[t*this.itemSize+2]);return this.normalized&&(e=Rs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+2]=En(e),this}getW(t){let e=Ho(this.array[t*this.itemSize+3]);return this.normalized&&(e=Rs(e,this.array)),e}setW(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+3]=En(e),this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array)),this.array[t+0]=En(e),this.array[t+1]=En(n),this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),i=fn(i,this.array)),this.array[t+0]=En(e),this.array[t+1]=En(n),this.array[t+2]=En(i),this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),i=fn(i,this.array),r=fn(r,this.array)),this.array[t+0]=En(e),this.array[t+1]=En(n),this.array[t+2]=En(i),this.array[t+3]=En(r),this}},Ht=class extends pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},yx=new Te,Lo=new U,$u=new U,Xe=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):yx.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lo.subVectors(t,this.center);let e=Lo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Lo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($u.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lo.copy(t.center).add($u)),this.expandByPoint(Lo.copy(t.center).sub($u))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Mx=0,Fn=new Qt,qu=new _e,gr=new U,Pn=new Te,Do=new Te,Ke=new U,ie=class s extends Tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xg(t)?zr:kr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return qu.lookAt(t),qu.updateMatrix(),this.applyMatrix4(qu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gr).negate(),this.translate(gr.x,gr.y,gr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ht(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Te);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Do.setFromBufferAttribute(a),this.morphTargetsRelative?(Ke.addVectors(Pn.min,Do.min),Pn.expandByPoint(Ke),Ke.addVectors(Pn.max,Do.max),Pn.expandByPoint(Ke)):(Pn.expandByPoint(Do.min),Pn.expandByPoint(Do.max))}Pn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ke.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ke));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ke.fromBufferAttribute(a,c),l&&(gr.fromBufferAttribute(t,c),Ke.add(gr)),i=Math.max(i,n.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new pe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let v=0;v<n.count;v++)a[v]=new U,l[v]=new U;let h=new U,d=new U,u=new U,f=new ct,p=new ct,_=new ct,m=new U,x=new U;function b(v,y,S){c[v]=c[y]=c[S]=1,h.fromBufferAttribute(n,v),d.fromBufferAttribute(n,y),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,v),p.fromBufferAttribute(r,y),_.fromBufferAttribute(r,S),d.sub(h),u.sub(h),p.sub(f),_.sub(f);let A=1/(p.x*_.y-_.x*p.y);isFinite(A)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(A),x.copy(u).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(A),a[v].add(m),a[y].add(m),a[S].add(m),l[v].add(x),l[y].add(x),l[S].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let v=0,y=w.length;v<y;++v){let S=w[v],A=S.start,P=S.count;for(let C=A,F=A+P;C<F;C+=3)b(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let E=new U,L=new U,R=new U,g=new U;function M(v){R.fromBufferAttribute(i,v),g.copy(R);let y=a[v];E.copy(y),E.sub(R.multiplyScalar(R.dot(y))).normalize(),L.crossVectors(g,y);let A=L.dot(l[v])<0?-1:1;o.setXYZW(v,E.x,E.y,E.z,A)}for(let v=0,y=n.count;v<y;++v)c[v]&&M(v);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,d=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let x=0;x<h;x++)u[p++]=c[f++]}return new pe(u,h,d)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Os=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=zl,this.updateRanges=[],this.version=0,this.uuid=Vn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=dp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=dp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function dp(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Vn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var _n=new U,Ji=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?mu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Or("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Or("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Rs(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fn(t,this.data.array)}},Yu=new U,bx=new U,Sx=new ne,pn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Yu.subVectors(n,e).cross(bx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Yu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Sx.getNormalMatrix(t),i=this.coplanarPoint(Yu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ex=0,$e=class extends Tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=Vn(),this.name="",this.type="Material",this.blending=js,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zh,this.blendDst=Jh,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wo,this.stencilZFail=Wo,this.stencilZPass=Wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){It(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){It(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new pn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ki=class extends $e{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xr,No=new U,_r=new U,vr=new U,yr=new ct,Uo=new ct,f0=new Qt,nc=new U,Fo=new U,ic=new U,fp=new ct,Zu=new ct,pp=new ct,Bs=class extends _e{constructor(t=new Ki){if(super(),this.isSprite=!0,this.type="Sprite",xr===void 0){xr=new ie;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Os(e,5);xr.setIndex([0,1,2,0,2,3]),xr.setAttribute("position",new Ji(n,3,0,!1)),xr.setAttribute("uv",new Ji(n,2,3,!1))}this.geometry=xr,this.material=t,this.center=new ct(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_r.setFromMatrixScale(this.matrixWorld),f0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),vr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_r.multiplyScalar(-vr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;sc(nc.set(-.5,-.5,0),vr,o,_r,i,r),sc(Fo.set(.5,-.5,0),vr,o,_r,i,r),sc(ic.set(.5,.5,0),vr,o,_r,i,r),fp.set(0,0),Zu.set(1,0),pp.set(1,1);let a=t.ray.intersectTriangle(nc,Fo,ic,!1,No);if(a===null&&(sc(Fo.set(-.5,.5,0),vr,o,_r,i,r),Zu.set(0,1),a=t.ray.intersectTriangle(nc,ic,Fo,!1,No),a===null))return;let l=t.ray.origin.distanceTo(No);l<t.near||l>t.far||e.push({distance:l,point:No.clone(),uv:Zn.getInterpolation(No,nc,Fo,ic,fp,Zu,pp,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function sc(s,t,e,n,i,r){yr.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Uo.x=r*yr.x-i*yr.y,Uo.y=i*yr.x+r*yr.y):Uo.copy(yr),s.copy(t),s.x+=Uo.x,s.y+=Uo.y,s.applyMatrix4(f0)}var rc=new U,mp=new U,sa=class extends _e{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){rc.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(rc);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){rc.setFromMatrixPosition(t.matrixWorld),mp.setFromMatrixPosition(this.matrixWorld);let n=rc.distanceTo(mp)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let o=e[i].distance;if(e[i].object.visible&&(o-=o*e[i].hysteresis),n>=o)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let o=n[i];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}},Mi=new U,Ju=new U,oc=new U,ac=new U,wi=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ju.copy(t).add(e).multiplyScalar(.5),oc.copy(e).sub(t).normalize(),ac.copy(this.origin).sub(Ju);let r=t.distanceTo(e)*.5,o=-this.direction.dot(oc),a=ac.dot(this.direction),l=-ac.dot(oc),c=ac.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Ju).addScaledVector(oc,u),f}intersectSphere(t,e){if(t.radius<0)return null;Mi.subVectors(t.center,this.origin);let n=Mi.dot(this.direction),i=Mi.dot(Mi)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,_=e.y-o.y,m=e.z-o.z,x=n.x-o.x,b=n.y-o.y,w=n.z-o.z,E=Math.abs(l),L=Math.abs(c),R=Math.abs(h),g,M,v,y,S,A,P,C,F,O,B,V;if(E>=L&&E>=R?(v=l,A=d,F=p,V=x,l>=0?(g=c,M=h,y=u,S=f,P=_,C=m,O=b,B=w):(g=h,M=c,y=f,S=u,P=m,C=_,O=w,B=b)):L>=R?(v=c,A=u,F=_,V=b,c>=0?(g=h,M=l,y=f,S=d,P=m,C=p,O=w,B=x):(g=l,M=h,y=d,S=f,P=p,C=m,O=x,B=w)):(v=h,A=f,F=m,V=w,h>=0?(g=l,M=c,y=d,S=u,P=p,C=_,O=x,B=b):(g=c,M=l,y=u,S=d,P=_,C=p,O=b,B=x)),v===0)return null;let N=g/v,H=M/v,$=1/v,at=y-N*A,yt=S-H*A,Y=P-N*F,ut=C-H*F,_t=O-N*V,Ft=B-H*V,ht=_t*ut-Ft*Y,Z=at*Ft-yt*_t,K=Y*yt-ut*at;if(i){if(ht<0||Z<0||K<0)return null}else if((ht<0||Z<0||K<0)&&(ht>0||Z>0||K>0))return null;let pt=ht+Z+K;if(pt===0)return null;let Et=$*(ht*A+Z*F+K*V);return(pt>0?Et<0:Et>0)?null:this.at(Et/pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class extends $e{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=uo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gp=new Qt,vs=new wi,lc=new Xe,xp=new U,cc=new U,hc=new U,uc=new U,Ku=new U,dc=new U,_p=new U,fc=new U,se=class extends _e{constructor(t=new ie,e=new De){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){dc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Ku.fromBufferAttribute(d,t),o?dc.addScaledVector(Ku,h):dc.addScaledVector(Ku.sub(e),h))}e.add(dc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lc.copy(n.boundingSphere),lc.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(lc.containsPoint(vs.origin)===!1&&(vs.intersectSphere(lc,xp)===null||vs.origin.distanceToSquared(xp)>(t.far-t.near)**2))&&(gp.copy(r).invert(),vs.copy(t.ray).applyMatrix4(gp),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){let m=u[p],x=o[m.materialIndex],b=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let E=b,L=w;E<L;E+=3){let R=a.getX(E),g=a.getX(E+1),M=a.getX(E+2);i=pc(this,x,t,n,c,h,d,R,g,M),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=p,x=_;m<x;m+=3){let b=a.getX(m),w=a.getX(m+1),E=a.getX(m+2);i=pc(this,o,t,n,c,h,d,b,w,E),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){let m=u[p],x=o[m.materialIndex],b=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let E=b,L=w;E<L;E+=3){let R=E,g=E+1,M=E+2;i=pc(this,x,t,n,c,h,d,R,g,M),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,x=_;m<x;m+=3){let b=m,w=m+1,E=m+2;i=pc(this,o,t,n,c,h,d,b,w,E),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function wx(s,t,e,n,i,r,o,a){let l;if(t.side===He?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Li,a),l===null)return null;fc.copy(a),fc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(fc);return c<e.near||c>e.far?null:{distance:c,point:fc.clone(),object:s}}function pc(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,cc),s.getVertexPosition(l,hc),s.getVertexPosition(c,uc);let h=wx(s,t,e,n,cc,hc,uc,_p);if(h){let d=new U;Zn.getBarycoord(_p,cc,hc,uc,d),i&&(h.uv=Zn.getInterpolatedAttribute(i,a,l,c,d,new ct)),r&&(h.uv1=Zn.getInterpolatedAttribute(r,a,l,c,d,new ct)),o&&(h.normal=Zn.getInterpolatedAttribute(o,a,l,c,d,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new U,materialIndex:0};Zn.getNormal(cc,hc,uc,u.normal),h.face=u,h.barycoord=d}return h}var Oo=new xe,vp=new xe,yp=new xe,Tx=new xe,Mp=new Qt,mc=new U,Qu=new Xe,bp=new Qt,ju=new wi,ra=class extends se{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bc,this.bindMatrix=new Qt,this.bindMatrixInverse=new Qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Te),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,mc),this.boundingBox.expandByPoint(mc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xe),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,mc),this.boundingSphere.expandByPoint(mc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qu.copy(this.boundingSphere),Qu.applyMatrix4(i),t.ray.intersectsSphere(Qu)!==!1&&(bp.copy(i).invert(),ju.copy(t.ray).applyMatrix4(bp),!(this.boundingBox!==null&&ju.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ju)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new xe,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Bc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Jd?this.bindMatrixInverse.copy(this.bindMatrix).invert():It("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;vp.fromBufferAttribute(i.attributes.skinIndex,t),yp.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(Oo.copy(e),e.set(0,0,0,0)):(Oo.set(e.x,e.y,e.z,1),e.set(0,0,0)),Oo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=yp.getComponent(r);if(o!==0){let a=vp.getComponent(r);Mp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Tx.copy(Oo).applyMatrix4(Mp),o)}}return e.isVector4&&(e.w=Oo.w),e.applyMatrix4(this.bindMatrixInverse)}},Hr=class extends _e{constructor(){super(),this.isBone=!0,this.type="Bone"}},sn=class extends Oe{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Le,h=Le,d,u){super(null,o,a,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sp=new Qt,Ax=new Qt,oa=class s{constructor(t=[],e=[]){this.uuid=Vn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){It("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Qt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Ax;Sp.multiplyMatrices(a,e[r]),Sp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new sn(e,t,t,yn,mn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(It("Skeleton: No bone found with UUID:",r),o=new Hr),this.bones.push(o),this.boneInverses.push(new Qt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},Ti=class extends pe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Mr=new Qt,Ep=new Qt,gc=[],wp=new Te,Rx=new Qt,Bo=new se,ko=new Xe,aa=class extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ti(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Rx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Te),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mr),wp.copy(t.boundingBox).applyMatrix4(Mr),this.boundingBox.union(wp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xe),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mr),ko.copy(t.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(ko)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Bo.geometry=this.geometry,Bo.material=this.material,Bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ko.copy(this.boundingSphere),ko.applyMatrix4(n),t.ray.intersectsSphere(ko)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Mr),Ep.multiplyMatrices(n,Mr),Bo.matrixWorld=Ep,Bo.raycast(t,gc);for(let o=0,a=gc.length;o<a;o++){let l=gc[o];l.instanceId=r,l.object=this,e.push(l)}gc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new sn(new Float32Array(i*this.count),i,this.count,ol,mn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ys=new Xe,Cx=new ct(.5,.5),xc=new U,ai=class{constructor(t=new pn,e=new pn,n=new pn,i=new pn,r=new pn,o=new pn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],_=r[9],m=r[10],x=r[11],b=r[12],w=r[13],E=r[14],L=r[15];if(i[0].setComponents(c-o,f-h,x-p,L-b).normalize(),i[1].setComponents(c+o,f+h,x+p,L+b).normalize(),i[2].setComponents(c+a,f+d,x+_,L+w).normalize(),i[3].setComponents(c-a,f-d,x-_,L-w).normalize(),n)i[4].setComponents(l,u,m,E).normalize(),i[5].setComponents(c-l,f-u,x-m,L-E).normalize();else if(i[4].setComponents(c-l,f-u,x-m,L-E).normalize(),e===wn)i[5].setComponents(c+l,f+u,x+m,L+E).normalize();else if(e===Yi)i[5].setComponents(l,u,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(t){ys.center.set(0,0,0);let e=Cx.distanceTo(t.center);return ys.radius=.7071067811865476+e,ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(xc.x=i.normal.x>0?t.max.x:t.min.x,xc.y=i.normal.y>0?t.max.y:t.min.y,xc.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(xc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tp=new Qt,Gr=class s{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Tp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ai),n[i].setFromProjectionMatrix(Tp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new ai),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};function td(s,t){return s-t}function Px(s,t){return s.z-t.z}function Ix(s,t){return t.z-s.z}var md=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},Sn=new Qt,Lx=new Lt(1,1,1),Dx=new ai,Nx=new Gr,_c=new Te,Ms=new Xe,ed=new U,Ap=new U,Rp=new U,Ux=new U,nd=new md,dn=new se,vc=[];function Fx(s,t,e=0){let n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let o=0;o<n;o++)t.setComponent(r+e,o,s.getComponent(r,o))}else t.array.set(s.array,e*n);t.needsUpdate=!0}function ni(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let n=0;n<e;n++)t[n]=s[n]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var la=class extends se{constructor(t,e,n=e*2,i){super(new ie,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._previousMatricesTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new sn(e,t,t,yn,mn);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),n=new sn(e,t,t,xo,Nn);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new sn(e,t,t,yn,mn);n.colorSpace=ue.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let o=t.getAttribute(r),{array:a,itemSize:l,normalized:c}=o,h=new a.constructor(n*l),d=new pe(h,l,c);e.setAttribute(r,d)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new pe(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Te);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,Sn),this.getBoundingBoxAt(r,_c).applyMatrix4(Sn),t.union(_c)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xe);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,Sn),this.getBoundingSphereAt(r,Ms).applyMatrix4(Sn),t.union(Ms)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(td),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Sn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(Lx.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(td),l=this._availableGeometryIds.shift(),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(i&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let d=e.getAttribute(h),u=n.getAttribute(h);Fx(d,u,l);let f=d.itemSize;for(let p=d.count,_=c;p<_;p++){let m=l+p;for(let x=0;x<f;x++)u.setComponent(m,x,0)}u.needsUpdate=!0,u.addUpdateRange(l*f,c*f)}if(i){let h=a.indexStart,d=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let u=0;u<o.count;u++)r.setX(h+u,l+o.getX(u));for(let u=o.count,f=d;u<f;u++)r.setX(h+u,l);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let l=i[o],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:d,reservedIndexCount:u}=c,f=r.index,p=f.array,_=t-d;for(let m=h;m<h+u;m++)p[m]=p[m]+_;f.array.copyWithin(e,h,h+u),f.addUpdateRange(e,u),f.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:d}=c,u=r.attributes;for(let f in u){let p=u[f],{array:_,itemSize:m}=p;_.copyWithin(t*m,h*m,(h+d)*m),p.addUpdateRange(t*m,d*m),p.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){let r=new Te,o=n.index,a=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;o&&(h=o.getX(h)),r.expandByPoint(ed.fromBufferAttribute(a,h))}i.boundingBox=r}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){let r=new Xe;this.getBoundingBoxAt(t,_c),_c.getCenter(r.center);let o=n.index,a=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let d=c;o&&(d=o.getX(d)),ed.fromBufferAttribute(a,d),l=Math.max(l,r.center.distanceToSquared(ed))}r.radius=Math.sqrt(l),i.boundingSphere=r}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,i=this._matricesTexture.image.data;return e.toArray(i,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(td);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let i=new Int32Array(t),r=new Int32Array(t);ni(this._multiDrawCounts,i),ni(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r;let o=new Int32Array(t),a=new Int32Array(t),l=new Int32Array(t);ni(this._mergedDrawCounts,o),ni(this._mergedDrawStarts,a),ni(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=o,this._mergedDrawStarts=a,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,h=this._matricesTexture,d=this._colorsTexture;c.dispose(),this._initIndirectTexture(),ni(c.image.data,this._indirectTexture.image.data),h.dispose(),this._initMatricesTexture(),ni(h.image.data,this._matricesTexture.image.data),d&&(d.dispose(),this._initColorsTexture(),ni(d.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new ie,this._initializeGeometry(r));let o=this.geometry;r.index&&ni(r.index.array,o.index.array);for(let a in r.attributes)ni(r.attributes[a].array,o.attributes[a].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,o=this.geometry;dn.material=this.material,dn.geometry.index=o.index,dn.geometry.attributes=o.attributes,dn.geometry.boundingBox===null&&(dn.geometry.boundingBox=new Te),dn.geometry.boundingSphere===null&&(dn.geometry.boundingSphere=new Xe);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;let c=n[a].geometryIndex,h=i[c];dn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,dn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,dn.geometry.boundingBox),this.getBoundingSphereAt(c,dn.geometry.boundingSphere),dn.raycast(t,vc);for(let d=0,u=vc.length;d<u;d++){let f=vc[d];f.object=this,f.batchId=a,e.push(f)}vc.length=0}dn.material=null,dn.geometry.index=null,dn.geometry.attributes={},dn.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}_updateDrawParameters(t,e,n,i="multiDraw"){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let r=e.getIndex(),o=r===null?1:r.array.BYTES_PER_ELEMENT,a=1;n.wireframe&&(a=2,o=e.attributes.position.count>65535?4:2);let l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,d=this._mergedDrawStarts,u=this._mergedDrawCounts,f=this._mergedDrawInstanceCounts,p=this._geometryInfo,_=this.perObjectFrustumCulled,m=this._indirectTexture,x=m.image.data,b=t.isArrayCamera?Nx:Dx;_&&(t.isArrayCamera?b.setFromArrayCamera(t):(Sn.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),b.setFromProjectionMatrix(Sn,t.coordinateSystem,t.reversedDepth)));let w=0,E=0;if(this.sortObjects){Sn.copy(this.matrixWorld).invert(),Ap.setFromMatrixPosition(t.matrixWorld).applyMatrix4(Sn),Rp.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(Sn);for(let g=0,M=l.length;g<M;g++)if(l[g].visible&&l[g].active){let v=l[g].geometryIndex;this.getMatrixAt(g,Sn),this.getBoundingSphereAt(v,Ms).applyMatrix4(Sn);let y=!1;if(_&&(y=!b.intersectsSphere(Ms)),!y){let S=p[v],A=Ux.subVectors(Ms.center,Ap).dot(Rp);nd.push(S.start,S.count,A,g)}}let L=nd.list,R=this.customSort;R===null?L.sort(n.transparent?Ix:Px):R.call(this,L,t);for(let g=0,M=L.length;g<M;g++){let v=L[g],y=v.start*o*a,S=v.count*a;i==="merged"?E>0&&d[E-1]===y&&u[E-1]===S?f[E-1]++:(d[E]=y,u[E]=S,f[E]=1,E++):(c[w]=y,h[w]=S),x[w]=v.index,w++}nd.reset()}else for(let L=0,R=l.length;L<R;L++)if(l[L].visible&&l[L].active){let g=l[L].geometryIndex,M=!1;if(_&&(this.getMatrixAt(L,Sn),this.getBoundingSphereAt(g,Ms).applyMatrix4(Sn),M=!b.intersectsSphere(Ms)),!M){let v=p[g],y=v.start*o*a,S=v.count*a;i==="merged"?E>0&&d[E-1]===y&&u[E-1]===S?f[E-1]++:(d[E]=y,u[E]=S,f[E]=1,E++):(c[w]=y,h[w]=S),x[w]=L,w++}}m.needsUpdate=!0,this._multiDrawCount=w,this._mergedDrawCount=E,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(t,e,n,i,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,i,r)}onBeforeShadow(t,e,n,i,r,o){t.isWebGPURenderer!==!0&&this._updateDrawParameters(i,r,o)}},tn=class extends $e{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Jc=new U,Kc=new U,Cp=new Qt,zo=new wi,yc=new Xe,id=new U,Pp=new U,Kn=class extends _e{constructor(t=new ie,e=new tn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Jc.fromBufferAttribute(e,i-1),Kc.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Jc.distanceTo(Kc);t.setAttribute("lineDistance",new Ht(n,1))}else It("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yc.copy(n.boundingSphere),yc.applyMatrix4(i),yc.radius+=r,t.ray.intersectsSphere(yc)===!1)return;Cp.copy(i).invert(),zo.copy(t.ray).applyMatrix4(Cp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=f,m=p-1;_<m;_+=c){let x=h.getX(_),b=h.getX(_+1),w=Mc(this,t,zo,l,x,b,_);w&&e.push(w)}if(this.isLineLoop){let _=h.getX(p-1),m=h.getX(f),x=Mc(this,t,zo,l,_,m,p-1);x&&e.push(x)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=f,m=p-1;_<m;_+=c){let x=Mc(this,t,zo,l,_,_+1,_);x&&e.push(x)}if(this.isLineLoop){let _=Mc(this,t,zo,l,p-1,f,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mc(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(Jc.fromBufferAttribute(a,i),Kc.fromBufferAttribute(a,r),e.distanceSqToSegment(Jc,Kc,id,Pp)>n)return;id.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(id);if(!(c<t.near||c>t.far))return{distance:c,point:Pp.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Ip=new U,Lp=new U,Ln=class extends Kn{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Ip.fromBufferAttribute(e,i),Lp.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ip.distanceTo(Lp);t.setAttribute("lineDistance",new Ht(n,1))}else It("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ca=class extends Kn{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Vr=class extends $e{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Dp=new Qt,gd=new wi,bc=new Xe,Sc=new U,ks=class extends _e{constructor(t=new ie,e=new Vr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bc.copy(n.boundingSphere),bc.applyMatrix4(i),bc.radius+=r,t.ray.intersectsSphere(bc)===!1)return;Dp.copy(i).invert(),gd.copy(t.ray).applyMatrix4(Dp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=u,_=f;p<_;p++){let m=c.getX(p);Sc.fromBufferAttribute(d,m),Np(Sc,m,l,i,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=u,_=f;p<_;p++)Sc.fromBufferAttribute(d,p),Np(Sc,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Np(s,t,e,n,i,r,o){let a=gd.distanceSqToPoint(s);if(a<e){let l=new U;gd.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ha=class extends Oe{constructor(t,e,n,i,r=Ie,o=Ie,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function d(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(d))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},Qc=class extends ha{constructor(t,e,n,i,r,o,a,l){super({},t,e,n,i,r,o,a,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(t){this.image=t,this.needsUpdate=!0}},jc=class extends Oe{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Le,this.minFilter=Le,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new In(Object.assign({},t.image)),this}},zs=class extends Oe{constructor(t=[],e,n,i,r,o,a,l,c,h,d,u){super(null,o,a,l,c,h,i,r,d,u),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},th=class extends zs{constructor(t,e,n,i,r,o){super(t,e,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=vn,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},eh=class extends zs{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,ui),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},Qi=class extends Oe{constructor(t=[],e=ui,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ji=class extends Oe{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},nh=class extends Oe{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=t?t.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let t=this.image?this.image.parentNode:null;t!==null&&"onpaint"in t&&(t.onpaint=null),super.dispose()}},kn=class extends Oe{constructor(t,e,n=Nn,i,r,o,a=Le,l=Le,c,h=ri,d=1){if(h!==ri&&h!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new In(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Wr=class extends kn{constructor(t,e=Nn,n=ui,i,r,o=Le,a=Le,l,c=ri){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Xr=class extends Oe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ts=class s extends ie{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(d,2));function p(_,m,x,b,w,E,L,R,g,M,v){let y=E/g,S=L/M,A=E/2,P=L/2,C=R/2,F=g+1,O=M+1,B=0,V=0,N=new U;for(let H=0;H<O;H++){let $=H*S-P;for(let at=0;at<F;at++){let yt=at*y-A;N[_]=yt*b,N[m]=$*w,N[x]=C,c.push(N.x,N.y,N.z),N[_]=0,N[m]=0,N[x]=R>0?1:-1,h.push(N.x,N.y,N.z),d.push(at/g),d.push(1-H/M),B+=1}}for(let H=0;H<M;H++)for(let $=0;$<g;$++){let at=u+$+F*H,yt=u+$+F*(H+1),Y=u+($+1)+F*(H+1),ut=u+($+1)+F*H;l.push(at,yt,ut),l.push(yt,Y,ut),V+=6}a.addGroup(f,V,v),f+=V,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ua=class s extends ie{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,p=n*2+r,_=i+1,m=new U,x=new U;for(let b=0;b<=p;b++){let w=0,E=0,L=0,R=0;if(b<=n){let v=b/n,y=v*Math.PI/2;E=-h-t*Math.cos(y),L=t*Math.sin(y),R=-t*Math.cos(y),w=v*d}else if(b<=n+r){let v=(b-n)/r;E=-h+v*e,L=t,R=0,w=d+v*u}else{let v=(b-n-r)/n,y=v*Math.PI/2;E=h+t*Math.sin(y),L=t*Math.cos(y),R=t*Math.sin(y),w=d+u+v*d}let g=Math.max(0,Math.min(1,w/f)),M=0;b===0?M=.5/i:b===p&&(M=-.5/i);for(let v=0;v<=i;v++){let y=v/i,S=y*Math.PI*2,A=Math.sin(S),P=Math.cos(S);x.x=-L*P,x.y=E,x.z=L*A,a.push(x.x,x.y,x.z),m.set(-L*P,R,L*A),m.normalize(),l.push(m.x,m.y,m.z),c.push(y+M,g)}if(b>0){let v=(b-1)*_;for(let y=0;y<i;y++){let S=v+y,A=v+y+1,P=b*_+y,C=b*_+y+1;o.push(S,A,P),o.push(A,C,P)}}}this.setIndex(o),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(l,3)),this.setAttribute("uv",new Ht(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ai=class s extends ie{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new U,h=new ct;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ht(o,3)),this.setAttribute("normal",new Ht(a,3)),this.setAttribute("uv",new Ht(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},es=class s extends ie{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,_=[],m=n/2,x=0;b(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Ht(d,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(f,2));function b(){let E=new U,L=new U,R=0,g=(e-t)/n;for(let M=0;M<=r;M++){let v=[],y=M/r,S=y*(e-t)+t;for(let A=0;A<=i;A++){let P=A/i,C=P*l+a,F=Math.sin(C),O=Math.cos(C);L.x=S*F,L.y=-y*n+m,L.z=S*O,d.push(L.x,L.y,L.z),E.set(F,g,O).normalize(),u.push(E.x,E.y,E.z),f.push(P,1-y),v.push(p++)}_.push(v)}for(let M=0;M<i;M++)for(let v=0;v<r;v++){let y=_[v][M],S=_[v+1][M],A=_[v+1][M+1],P=_[v][M+1];(t>0||v!==0)&&(h.push(y,S,P),R+=3),(e>0||v!==r-1)&&(h.push(S,A,P),R+=3)}c.addGroup(x,R,0),x+=R}function w(E){let L=p,R=new ct,g=new U,M=0,v=E===!0?t:e,y=E===!0?1:-1;for(let A=1;A<=i;A++)d.push(0,m*y,0),u.push(0,y,0),f.push(.5,.5),p++;let S=p;for(let A=0;A<=i;A++){let C=A/i*l+a,F=Math.cos(C),O=Math.sin(C);g.x=v*O,g.y=m*y,g.z=v*F,d.push(g.x,g.y,g.z),u.push(0,y,0),R.x=F*.5+.5,R.y=O*.5*y+.5,f.push(R.x,R.y),p++}for(let A=0;A<i;A++){let P=L+A,C=S+A;E===!0?h.push(C,C+1,P):h.push(C+1,C,P),M+=3}c.addGroup(x,M,E===!0?1:2),x+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$r=class s extends es{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ri=class s extends ie{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Ht(r,3)),this.setAttribute("normal",new Ht(r.slice(),3)),this.setAttribute("uv",new Ht(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let w=new U,E=new U,L=new U;for(let R=0;R<e.length;R+=3)f(e[R+0],w),f(e[R+1],E),f(e[R+2],L),l(w,E,L,b)}function l(b,w,E,L){let R=L+1,g=[];for(let M=0;M<=R;M++){g[M]=[];let v=b.clone().lerp(E,M/R),y=w.clone().lerp(E,M/R),S=R-M;for(let A=0;A<=S;A++)A===0&&M===R?g[M][A]=v:g[M][A]=v.clone().lerp(y,A/S)}for(let M=0;M<R;M++)for(let v=0;v<2*(R-M)-1;v++){let y=Math.floor(v/2);v%2===0?(u(g[M][y+1]),u(g[M+1][y]),u(g[M][y])):(u(g[M][y+1]),u(g[M+1][y+1]),u(g[M+1][y]))}}function c(b){let w=new U;for(let E=0;E<r.length;E+=3)w.x=r[E+0],w.y=r[E+1],w.z=r[E+2],w.normalize().multiplyScalar(b),r[E+0]=w.x,r[E+1]=w.y,r[E+2]=w.z}function h(){let b=new U;for(let w=0;w<r.length;w+=3){b.x=r[w+0],b.y=r[w+1],b.z=r[w+2];let E=m(b)/2/Math.PI+.5,L=x(b)/Math.PI+.5;o.push(E,1-L)}p(),d()}function d(){for(let b=0;b<o.length;b+=6){let w=o[b+0],E=o[b+2],L=o[b+4],R=Math.max(w,E,L),g=Math.min(w,E,L);R>.9&&g<.1&&(w<.2&&(o[b+0]+=1),E<.2&&(o[b+2]+=1),L<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function f(b,w){let E=b*3;w.x=t[E+0],w.y=t[E+1],w.z=t[E+2]}function p(){let b=new U,w=new U,E=new U,L=new U,R=new ct,g=new ct,M=new ct;for(let v=0,y=0;v<r.length;v+=9,y+=6){b.set(r[v+0],r[v+1],r[v+2]),w.set(r[v+3],r[v+4],r[v+5]),E.set(r[v+6],r[v+7],r[v+8]),R.set(o[y+0],o[y+1]),g.set(o[y+2],o[y+3]),M.set(o[y+4],o[y+5]),L.copy(b).add(w).add(E).divideScalar(3);let S=m(L);_(R,y+0,b,S),_(g,y+2,w,S),_(M,y+4,E,S)}}function _(b,w,E,L){L<0&&b.x===1&&(o[w]=b.x-1),E.x===0&&E.z===0&&(o[w]=L/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function x(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},da=class s extends Ri{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ec=new U,wc=new U,sd=new U,Tc=new Zn,fa=class extends ie{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(Cs*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u=new Map,f=[];for(let p=0;p<l;p+=3){o?(c[0]=o.getX(p),c[1]=o.getX(p+1),c[2]=o.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:_,b:m,c:x}=Tc;if(_.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),x.fromBufferAttribute(a,c[2]),Tc.getNormal(sd),d[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,d[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,d[2]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let b=0;b<3;b++){let w=(b+1)%3,E=d[b],L=d[w],R=Tc[h[b]],g=Tc[h[w]],M=`${E}_${L}`,v=`${L}_${E}`,y=u.get(v);y?(sd.dot(y.normal)<=r&&(f.push(R.x,R.y,R.z),f.push(g.x,g.y,g.z)),u.set(v,null)):u.has(M)||u.set(M,{index0:c[b],index1:c[w],normal:sd.clone()})}}for(let p of u.values())if(p){let{index0:_,index1:m}=p;Ec.fromBufferAttribute(a,_),wc.fromBufferAttribute(a,m),f.push(Ec.x,Ec.y,Ec.z),f.push(wc.x,wc.y,wc.z)}this.setAttribute("position",new Ht(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){It("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],u=n[i+1]-h,f=(o-h)/u;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new ct:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,i=[],r=[],o=[],a=new U,l=new Qt;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(te(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(te(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Hs=class extends An{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ct){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},pa=class extends Hs{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function df(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,i(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Up=new U,Fp=new U,rd=new df,od=new df,ad=new df,ma=class extends An{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new U){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Fp.subVectors(i[0],i[1]).add(i[0]),c=Fp);let d=i[a%r],u=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Up.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Up),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),rd.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,_,m),od.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,_,m),ad.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(rd.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),od.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),ad.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(rd.calc(l),od.calc(l),ad.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new U().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Op(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Ox(s,t){let e=1-s;return e*e*t}function Bx(s,t){return 2*(1-s)*s*t}function kx(s,t){return s*s*t}function $o(s,t,e,n){return Ox(s,t)+Bx(s,e)+kx(s,n)}function zx(s,t){let e=1-s;return e*e*e*t}function Hx(s,t){let e=1-s;return 3*e*e*s*t}function Gx(s,t){return 3*(1-s)*s*s*t}function Vx(s,t){return s*s*s*t}function qo(s,t,e,n,i){return zx(s,t)+Hx(s,e)+Gx(s,n)+Vx(s,i)}var qr=class extends An{constructor(t=new ct,e=new ct,n=new ct,i=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ct){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qo(t,i.x,r.x,o.x,a.x),qo(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ga=class extends An{constructor(t=new U,e=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new U){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qo(t,i.x,r.x,o.x,a.x),qo(t,i.y,r.y,o.y,a.y),qo(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yr=class extends An{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends An{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zr=class extends An{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set($o(t,i.x,r.x,o.x),$o(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jr=class extends An{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set($o(t,i.x,r.x,o.x),$o(t,i.y,r.y,o.y),$o(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kr=class extends An{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Op(a,l.x,c.x,h.x,d.x),Op(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ct().fromArray(i))}return this}},ih=Object.freeze({__proto__:null,ArcCurve:pa,CatmullRomCurve3:ma,CubicBezierCurve:qr,CubicBezierCurve3:ga,EllipseCurve:Hs,LineCurve:Yr,LineCurve3:xa,QuadraticBezierCurve:Zr,QuadraticBezierCurve3:Jr,SplineCurve:Kr}),_a=class extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ih[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new ih[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},ns=class extends _a{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Yr(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Zr(this.currentPoint.clone(),new ct(t,e),new ct(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new qr(this.currentPoint.clone(),new ct(t,e),new ct(n,i),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Kr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new Hs(t,e,n,i,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},is=class extends ns{constructor(t){super(t),this.uuid=Vn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new ns().fromJSON(i))}return this}};function Wx(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=p0(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Zx(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,d=l;for(let u=e;u<i;u+=e){let f=s[u],p=s[u+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return va(r,o,e,a,l,c,0),o}function p0(s,t,e,n,i){let r;if(i===o_(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Bp(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Bp(o/n|0,s[o],s[o+1],r);return r&&Qr(r,r.next)&&(Ma(r),r=r.next),r}function Gs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Qr(e,e.next)||Ue(e.prev,e,e.next)===0)){if(Ma(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function va(s,t,e,n,i,r,o){if(!s)return;!o&&r&&t_(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?$x(s,n,i,r):Xx(s)){t.push(l.i,s.i,c.i),Ma(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=qx(Gs(s),t),va(s,t,e,n,i,r,2)):o===2&&Yx(s,t,e,n,i,r):va(Gs(s),t,e,n,i,r,1);break}}}function Xx(s){let t=s.prev,e=s,n=s.next;if(Ue(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),d=Math.min(a,l,c),u=Math.max(i,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Go(i,a,r,l,o,c,p.x,p.y)&&Ue(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function $x(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Ue(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,d=r.y,u=o.y,f=Math.min(a,l,c),p=Math.min(h,d,u),_=Math.max(a,l,c),m=Math.max(h,d,u),x=xd(f,p,t,e,n),b=xd(_,m,t,e,n),w=s.prevZ,E=s.nextZ;for(;w&&w.z>=x&&E&&E.z<=b;){if(w.x>=f&&w.x<=_&&w.y>=p&&w.y<=m&&w!==i&&w!==o&&Go(a,h,l,d,c,u,w.x,w.y)&&Ue(w.prev,w,w.next)>=0||(w=w.prevZ,E.x>=f&&E.x<=_&&E.y>=p&&E.y<=m&&E!==i&&E!==o&&Go(a,h,l,d,c,u,E.x,E.y)&&Ue(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;w&&w.z>=x;){if(w.x>=f&&w.x<=_&&w.y>=p&&w.y<=m&&w!==i&&w!==o&&Go(a,h,l,d,c,u,w.x,w.y)&&Ue(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;E&&E.z<=b;){if(E.x>=f&&E.x<=_&&E.y>=p&&E.y<=m&&E!==i&&E!==o&&Go(a,h,l,d,c,u,E.x,E.y)&&Ue(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function qx(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Qr(n,i)&&g0(n,e,e.next,i)&&ya(n,i)&&ya(i,n)&&(t.push(n.i,e.i,i.i),Ma(e),Ma(e.next),e=s=i),e=e.next}while(e!==s);return Gs(e)}function Yx(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&i_(o,a)){let l=x0(o,a);o=Gs(o,o.next),l=Gs(l,l.next),va(o,t,e,n,i,r,0),va(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Zx(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=p0(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(n_(c))}i.sort(Jx);for(let r=0;r<i.length;r++)e=Kx(i[r],e);return e}function Jx(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Kx(s,t){let e=Qx(s,t);if(!e)return t;let n=x0(e,s);return Gs(n,n.next),Gs(e,e.next)}function Qx(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Qr(s,e))return e;do{if(Qr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&m0(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);ya(e,s)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&jx(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function jx(s,t){return Ue(s.prev,s,t.prev)<0&&Ue(t.next,s,s.next)<0}function t_(s,t,e,n){let i=s;do i.z===0&&(i.z=xd(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,e_(i)}function e_(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function xd(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function n_(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function m0(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Go(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&m0(s,t,e,n,i,r,o,a)}function i_(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!s_(s,t)&&(ya(s,t)&&ya(t,s)&&r_(s,t)&&(Ue(s.prev,s,t.prev)||Ue(s,t.prev,t))||Qr(s,t)&&Ue(s.prev,s,s.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Qr(s,t){return s.x===t.x&&s.y===t.y}function g0(s,t,e,n){let i=Rc(Ue(s,t,e)),r=Rc(Ue(s,t,n)),o=Rc(Ue(e,n,s)),a=Rc(Ue(e,n,t));return!!(i!==r&&o!==a||i===0&&Ac(s,e,t)||r===0&&Ac(s,n,t)||o===0&&Ac(e,s,n)||a===0&&Ac(e,t,n))}function Ac(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Rc(s){return s>0?1:s<0?-1:0}function s_(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&g0(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ya(s,t){return Ue(s.prev,s,s.next)<0?Ue(s,t,s.next)>=0&&Ue(s,s.prev,t)>=0:Ue(s,t,s.prev)<0||Ue(s,s.next,t)<0}function r_(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function x0(s,t){let e=_d(s.i,s.x,s.y),n=_d(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Bp(s,t,e,n){let i=_d(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ma(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function _d(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function o_(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var vd=class{static triangulate(t,e,n=2){return Wx(t,e,n)}},On=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];kp(t),zp(n,t);let o=t.length;e.forEach(kp);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,zp(n,e[l]);let a=vd.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function kp(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function zp(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var ba=class s extends ie{constructor(t=new is([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ht(i,3)),this.setAttribute("uv",new Ht(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:a_,w,E=!1,L,R,g,M;if(x){w=x.getSpacedPoints(h),E=!0,u=!1;let tt=x.isCatmullRomCurve3?x.closed:!1;L=x.computeFrenetFrames(h,tt),R=new U,g=new U,M=new U}u||(m=0,f=0,p=0,_=0);let v=a.extractPoints(c),y=v.shape,S=v.holes;if(!On.isClockWise(y)){y=y.reverse();for(let tt=0,Mt=S.length;tt<Mt;tt++){let mt=S[tt];On.isClockWise(mt)&&(S[tt]=mt.reverse())}}function P(tt){let mt=10000000000000001e-36,dt=tt[0];for(let ft=1;ft<=tt.length;ft++){let kt=ft%tt.length,Dt=tt[kt],Zt=Dt.x-dt.x,Kt=Dt.y-dt.y,ee=Zt*Zt+Kt*Kt,z=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(dt.x),Math.abs(dt.y)),Ae=mt*z*z;if(ee<=Ae){tt.splice(kt,1),ft--;continue}dt=Dt}}P(y),S.forEach(P);let C=S.length,F=y;for(let tt=0;tt<C;tt++){let Mt=S[tt];y=y.concat(Mt)}function O(tt,Mt,mt){return Mt||qt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(Mt,mt)}let B=y.length;function V(tt,Mt,mt){let dt,ft,kt,Dt=tt.x-Mt.x,Zt=tt.y-Mt.y,Kt=mt.x-tt.x,ee=mt.y-tt.y,z=Dt*Dt+Zt*Zt,Ae=Dt*ee-Zt*Kt;if(Math.abs(Ae)>Number.EPSILON){let oe=Math.sqrt(z),Se=Math.sqrt(Kt*Kt+ee*ee),X=Mt.x-Zt/oe,vt=Mt.y+Dt/oe,nt=mt.x-ee/Se,gt=mt.y+Kt/Se,D=((nt-X)*ee-(gt-vt)*Kt)/(Dt*ee-Zt*Kt);dt=X+Dt*D-tt.x,ft=vt+Zt*D-tt.y;let T=dt*dt+ft*ft;if(T<=2)return new ct(dt,ft);kt=Math.sqrt(T/2)}else{let oe=!1;Dt>Number.EPSILON?Kt>Number.EPSILON&&(oe=!0):Dt<-Number.EPSILON?Kt<-Number.EPSILON&&(oe=!0):Math.sign(Zt)===Math.sign(ee)&&(oe=!0),oe?(dt=-Zt,ft=Dt,kt=Math.sqrt(z)):(dt=Dt,ft=Zt,kt=Math.sqrt(z/2))}return new ct(dt/kt,ft/kt)}let N=[];for(let tt=0,Mt=F.length,mt=Mt-1,dt=tt+1;tt<Mt;tt++,mt++,dt++)mt===Mt&&(mt=0),dt===Mt&&(dt=0),N[tt]=V(F[tt],F[mt],F[dt]);let H=[],$,at=N.concat();for(let tt=0,Mt=C;tt<Mt;tt++){let mt=S[tt];$=[];for(let dt=0,ft=mt.length,kt=ft-1,Dt=dt+1;dt<ft;dt++,kt++,Dt++)kt===ft&&(kt=0),Dt===ft&&(Dt=0),$[dt]=V(mt[dt],mt[kt],mt[Dt]);H.push($),at=at.concat($)}let yt;if(m===0)yt=On.triangulateShape(F,S);else{let tt=[],Mt=[];for(let mt=0;mt<m;mt++){let dt=mt/m,ft=f*Math.cos(dt*Math.PI/2),kt=p*Math.sin(dt*Math.PI/2)+_;for(let Dt=0,Zt=F.length;Dt<Zt;Dt++){let Kt=O(F[Dt],N[Dt],kt);Z(Kt.x,Kt.y,-ft),dt===0&&tt.push(Kt)}for(let Dt=0,Zt=C;Dt<Zt;Dt++){let Kt=S[Dt];$=H[Dt];let ee=[];for(let z=0,Ae=Kt.length;z<Ae;z++){let oe=O(Kt[z],$[z],kt);Z(oe.x,oe.y,-ft),dt===0&&ee.push(oe)}dt===0&&Mt.push(ee)}}yt=On.triangulateShape(tt,Mt)}let Y=yt.length,ut=p+_;for(let tt=0;tt<B;tt++){let Mt=u?O(y[tt],at[tt],ut):y[tt];E?(g.copy(L.normals[0]).multiplyScalar(Mt.x),R.copy(L.binormals[0]).multiplyScalar(Mt.y),M.copy(w[0]).add(g).add(R),Z(M.x,M.y,M.z)):Z(Mt.x,Mt.y,0)}for(let tt=1;tt<=h;tt++)for(let Mt=0;Mt<B;Mt++){let mt=u?O(y[Mt],at[Mt],ut):y[Mt];E?(g.copy(L.normals[tt]).multiplyScalar(mt.x),R.copy(L.binormals[tt]).multiplyScalar(mt.y),M.copy(w[tt]).add(g).add(R),Z(M.x,M.y,M.z)):Z(mt.x,mt.y,d/h*tt)}for(let tt=m-1;tt>=0;tt--){let Mt=tt/m,mt=f*Math.cos(Mt*Math.PI/2),dt=p*Math.sin(Mt*Math.PI/2)+_;for(let ft=0,kt=F.length;ft<kt;ft++){let Dt=O(F[ft],N[ft],dt);Z(Dt.x,Dt.y,d+mt)}for(let ft=0,kt=S.length;ft<kt;ft++){let Dt=S[ft];$=H[ft];for(let Zt=0,Kt=Dt.length;Zt<Kt;Zt++){let ee=O(Dt[Zt],$[Zt],dt);E?Z(ee.x,ee.y+w[h-1].y,w[h-1].x+mt):Z(ee.x,ee.y,d+mt)}}}_t(),Ft();function _t(){let tt=i.length/3;if(u){let Mt=0,mt=B*Mt;for(let dt=0;dt<Y;dt++){let ft=yt[dt];K(ft[2]+mt,ft[1]+mt,ft[0]+mt)}Mt=h+m*2,mt=B*Mt;for(let dt=0;dt<Y;dt++){let ft=yt[dt];K(ft[0]+mt,ft[1]+mt,ft[2]+mt)}}else{for(let Mt=0;Mt<Y;Mt++){let mt=yt[Mt];K(mt[2],mt[1],mt[0])}for(let Mt=0;Mt<Y;Mt++){let mt=yt[Mt];K(mt[0]+B*h,mt[1]+B*h,mt[2]+B*h)}}n.addGroup(tt,i.length/3-tt,0)}function Ft(){let tt=i.length/3,Mt=0;ht(F,Mt),Mt+=F.length;for(let mt=0,dt=S.length;mt<dt;mt++){let ft=S[mt];ht(ft,Mt),Mt+=ft.length}n.addGroup(tt,i.length/3-tt,1)}function ht(tt,Mt){let mt=tt.length;for(;--mt>=0;){let dt=mt,ft=mt-1;ft<0&&(ft=tt.length-1);for(let kt=0,Dt=h+m*2;kt<Dt;kt++){let Zt=B*kt,Kt=B*(kt+1),ee=Mt+dt+Zt,z=Mt+ft+Zt,Ae=Mt+ft+Kt,oe=Mt+dt+Kt;pt(ee,z,Ae,oe)}}}function Z(tt,Mt,mt){l.push(tt),l.push(Mt),l.push(mt)}function K(tt,Mt,mt){Et(tt),Et(Mt),Et(mt);let dt=i.length/3,ft=b.generateTopUV(n,i,dt-3,dt-2,dt-1);Bt(ft[0]),Bt(ft[1]),Bt(ft[2])}function pt(tt,Mt,mt,dt){Et(tt),Et(Mt),Et(dt),Et(Mt),Et(mt),Et(dt);let ft=i.length/3,kt=b.generateSideWallUV(n,i,ft-6,ft-3,ft-2,ft-1);Bt(kt[0]),Bt(kt[1]),Bt(kt[3]),Bt(kt[1]),Bt(kt[2]),Bt(kt[3])}function Et(tt){i.push(l[tt*3+0]),i.push(l[tt*3+1]),i.push(l[tt*3+2])}function Bt(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return l_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ih[i.type]().fromJSON(i)),new s(n,t.options)}},a_={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ct(r,o),new ct(a,l),new ct(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],f=t[i*3+1],p=t[i*3+2],_=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ct(o,1-l),new ct(c,1-d),new ct(u,1-p),new ct(_,1-x)]:[new ct(a,1-l),new ct(h,1-d),new ct(f,1-p),new ct(m,1-x)]}};function l_(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Sa=class s extends Ri{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ea=class s extends ie{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=te(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new U,u=new ct,f=new U,p=new U,_=new U,m=0,x=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,x=t[b+1].y-t[b].y,f.x=x*1,f.y=-m,f.z=x*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[b+1].x-t[b].x,x=t[b+1].y-t[b].y,f.x=x*1,f.y=-m,f.z=x*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let b=0;b<=e;b++){let w=n+b*h*i,E=Math.sin(w),L=Math.cos(w);for(let R=0;R<=t.length-1;R++){d.x=t[R].x*E,d.y=t[R].y,d.z=t[R].x*L,o.push(d.x,d.y,d.z),u.x=b/e,u.y=R/(t.length-1),a.push(u.x,u.y);let g=l[3*R+0]*E,M=l[3*R+1],v=l[3*R+0]*L;c.push(g,M,v)}}for(let b=0;b<e;b++)for(let w=0;w<t.length-1;w++){let E=w+b*t.length,L=E,R=E+t.length,g=E+t.length+1,M=E+1;r.push(L,R,M),r.push(g,M,R)}this.setIndex(r),this.setAttribute("position",new Ht(o,3)),this.setAttribute("uv",new Ht(a,2)),this.setAttribute("normal",new Ht(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},ss=class s extends Ri{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Qn=class s extends ie{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],_=[],m=[];for(let x=0;x<h;x++){let b=x*u-o;for(let w=0;w<c;w++){let E=w*d-r;p.push(E,-b,0),_.push(0,0,1),m.push(w/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let b=0;b<a;b++){let w=b+c*x,E=b+c*(x+1),L=b+1+c*(x+1),R=b+1+c*x;f.push(w,E,R),f.push(E,L,R)}this.setIndex(f),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(_,3)),this.setAttribute("uv",new Ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},zn=class s extends ie{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/i,f=new U,p=new ct;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){let x=r+m/n*o;f.x=d*Math.cos(x),f.y=d*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let _=0;_<i;_++){let m=_*(n+1);for(let x=0;x<n;x++){let b=x+m,w=b,E=b+n+1,L=b+n+2,R=b+1;a.push(w,E,R),a.push(E,L,R)}}this.setIndex(a),this.setAttribute("position",new Ht(l,3)),this.setAttribute("normal",new Ht(c,3)),this.setAttribute("uv",new Ht(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},wa=class s extends ie{constructor(t=new is([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ht(i,3)),this.setAttribute("normal",new Ht(r,3)),this.setAttribute("uv",new Ht(o,2));function c(h){let d=i.length/3,u=h.extractPoints(e),f=u.shape,p=u.holes;On.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,x=p.length;m<x;m++){let b=p[m];On.isClockWise(b)===!0&&(p[m]=b.reverse())}let _=On.triangulateShape(f,p);for(let m=0,x=p.length;m<x;m++){let b=p[m];f=f.concat(b)}for(let m=0,x=f.length;m<x;m++){let b=f[m];i.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let m=0,x=_.length;m<x;m++){let b=_[m],w=b[0]+d,E=b[1]+d,L=b[2]+d;n.push(w,E,L),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return c_(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function c_(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Ci=class s extends ie{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new U,u=new U,f=[],p=[],_=[],m=[];for(let x=0;x<=n;x++){let b=[],w=x/n,E=o+w*a,L=t*Math.cos(E),R=Math.sqrt(t*t-L*L),g=0;x===0&&o===0?g=.5/e:x===n&&l===Math.PI&&(g=-.5/e);for(let M=0;M<=e;M++){let v=M/e,y=i+v*r;d.x=-R*Math.cos(y),d.y=L,d.z=R*Math.sin(y),p.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(v+g,1-w),b.push(c++)}h.push(b)}for(let x=0;x<n;x++)for(let b=0;b<e;b++){let w=h[x][b+1],E=h[x][b],L=h[x+1][b],R=h[x+1][b+1];(x!==0||o>0)&&f.push(w,E,R),(x!==n-1||l<Math.PI)&&f.push(E,L,R)}this.setIndex(f),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(_,3)),this.setAttribute("uv",new Ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ta=class s extends Ri{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Aa=class s extends ie{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],d=[],u=new U,f=new U,p=new U;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let x=0;x<=i;x++){let b=x/i*r;f.x=(t+e*Math.cos(m))*Math.cos(b),f.y=(t+e*Math.cos(m))*Math.sin(b),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(x/i),d.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=i;m++){let x=(i+1)*_+m-1,b=(i+1)*(_-1)+m-1,w=(i+1)*(_-1)+m,E=(i+1)*_+m;l.push(x,b,E),l.push(b,w,E)}this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Ra=class s extends ie{constructor(t=1,e=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],d=new U,u=new U,f=new U,p=new U,_=new U,m=new U,x=new U;for(let w=0;w<=n;++w){let E=w/n*r*Math.PI*2;b(E,r,o,t,f),b(E+.01,r,o,t,p),m.subVectors(p,f),x.addVectors(p,f),_.crossVectors(m,x),x.crossVectors(_,m),_.normalize(),x.normalize();for(let L=0;L<=i;++L){let R=L/i*Math.PI*2,g=-e*Math.cos(R),M=e*Math.sin(R);d.x=f.x+(g*x.x+M*_.x),d.y=f.y+(g*x.y+M*_.y),d.z=f.z+(g*x.z+M*_.z),l.push(d.x,d.y,d.z),u.subVectors(d,f).normalize(),c.push(u.x,u.y,u.z),h.push(w/n),h.push(L/i)}}for(let w=1;w<=n;w++)for(let E=1;E<=i;E++){let L=(i+1)*(w-1)+(E-1),R=(i+1)*w+(E-1),g=(i+1)*w+E,M=(i+1)*(w-1)+E;a.push(L,R,M),a.push(R,g,M)}this.setIndex(a),this.setAttribute("position",new Ht(l,3)),this.setAttribute("normal",new Ht(c,3)),this.setAttribute("uv",new Ht(h,2));function b(w,E,L,R,g){let M=Math.cos(w),v=Math.sin(w),y=L/E*w,S=Math.cos(y);g.x=R*(2+S)*.5*M,g.y=R*(2+S)*v*.5,g.z=R*Math.sin(y)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Ca=class s extends ie{constructor(t=new Jr(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new ct,h=new U,d=[],u=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Ht(d,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(f,2));function _(){for(let w=0;w<e;w++)m(w);m(r===!1?e:0),b(),x()}function m(w){h=t.getPointAt(w/e,h);let E=o.normals[w],L=o.binormals[w];for(let R=0;R<=i;R++){let g=R/i*Math.PI*2,M=Math.sin(g),v=-Math.cos(g);l.x=v*E.x+M*L.x,l.y=v*E.y+M*L.y,l.z=v*E.z+M*L.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function x(){for(let w=1;w<=e;w++)for(let E=1;E<=i;E++){let L=(i+1)*(w-1)+(E-1),R=(i+1)*w+(E-1),g=(i+1)*w+E,M=(i+1)*(w-1)+E;p.push(L,R,M),p.push(R,g,M)}}function b(){for(let w=0;w<=e;w++)for(let E=0;E<=i;E++)c.x=w/e,c.y=E/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new ih[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Pa=class extends ie{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new U,r=new U;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start,f=d.count;for(let p=u,_=u+f;p<_;p+=3)for(let m=0;m<3;m++){let x=a.getX(p+m),b=a.getX(p+(m+1)%3);i.fromBufferAttribute(o,x),r.fromBufferAttribute(o,b),Hp(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,d=3*a+(c+1)%3;i.fromBufferAttribute(o,h),r.fromBufferAttribute(o,d),Hp(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ht(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Hp(s,t,e){let n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var Gp=Object.freeze({__proto__:null,BoxGeometry:ts,CapsuleGeometry:ua,CircleGeometry:Ai,ConeGeometry:$r,CylinderGeometry:es,DodecahedronGeometry:da,EdgesGeometry:fa,ExtrudeGeometry:ba,IcosahedronGeometry:Sa,LatheGeometry:Ea,OctahedronGeometry:ss,PlaneGeometry:Qn,PolyhedronGeometry:Ri,RingGeometry:zn,ShapeGeometry:wa,SphereGeometry:Ci,TetrahedronGeometry:Ta,TorusGeometry:Aa,TorusKnotGeometry:Ra,TubeGeometry:Ca,WireframeGeometry:Pa}),Ia=class extends $e{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Lt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function nr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Vp(i))i.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Vp(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function gn(s){let t={};for(let e=0;e<s.length;e++){let n=nr(s[e]);for(let i in n)t[i]=n[i]}return t}function Vp(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function h_(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ff(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var pf={clone:nr,merge:gn},u_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends $e{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=u_,this.fragmentShader=d_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=nr(t.uniforms),this.uniformsGroups=h_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(i.value);break;case"v2":this.uniforms[n].value=new ct().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new xe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Qt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},jr=class extends rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rs=class extends $e{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fi,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},La=class extends rs{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return te(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return si('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){si('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Da=class extends $e{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Lt(16777215),this.specular=new Lt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fi,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=uo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Vs=class extends $e{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Lt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fi,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Na=class extends $e{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fi,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},Ua=class extends $e{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fi,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=uo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},to=class extends $e{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},eo=class extends $e{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Fa=class extends $e{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Lt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fi,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}},Oa=class extends tn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Yn(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Rr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function _0(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function yd(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let l=0;l!==t;++l)i[o++]=s[a+l]}return i}function v0(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}function f_(s,t,e,n,i=30){let r=s.clone();r.name=t;let o=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),d=[],u=[];for(let f=0;f<c.times.length;++f){let p=c.times[f]*i;if(!(p<e||p>=n)){d.push(c.times[f]);for(let _=0;_<h;++_)u.push(c.values[f*h+_])}}d.length!==0&&(c.times=Yn(d,c.times.constructor),c.values=Yn(u,c.values.constructor),o.push(c))}r.tracks=o;let a=1/0;for(let l=0;l<r.tracks.length;++l)a>r.tracks[l].times[0]&&(a=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*a);return r.resetDuration(),r}function p_(s,t=0,e=s,n=30){n<=0&&(n=30);let i=e.tracks.length,r=t/n;for(let o=0;o<i;++o){let a=e.tracks[o],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(x){return x.name===a.name&&x.ValueTypeName===l});if(c===void 0)continue;let h=0,d=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=d/3);let u=0,f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=f/3);let p=a.times.length-1,_;if(r<=a.times[0]){let x=h,b=d-h;_=a.values.slice(x,b)}else if(r>=a.times[p]){let x=p*d+h,b=x+d-h;_=a.values.slice(x,b)}else{let x=a.createInterpolant();x.evaluate(r),_=x.resultBuffer.slice()}l==="quaternion"&&new Qe().fromArray(_).normalize().conjugate().toArray(_);let m=c.times.length;for(let x=0;x<m;++x){let b=x*f+u;if(l==="quaternion")Qe.multiplyQuaternionsFlat(c.values,b,_,0,c.values,b);else{let w=f-u*2;for(let E=0;E<w;++E)c.values[b+E]-=_[E]}}}return s.blendMode=hu,s}var sh=class{static convertArray(t,e){return Yn(t,e)}static isTypedArray(t){return o0(t)}static hasTangents(t){return Rr(t)}static getKeyframeOrder(t){return _0(t)}static sortedArray(t,e,n){return yd(t,e,n)}static flattenJSON(t,e,n,i){v0(t,e,n,i)}static subclip(t,e,n,i,r=30){return f_(t,e,n,i,r)}static makeClipAdditive(t,e=0,n=t,i=30){return p_(t,e,n,i)}},Pi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ba=class extends Pi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$i,endingEnd:$i}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case qi:r=t,a=2*e-n;break;case Dr:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qi:o=t,l=2*n-e;break;case Dr:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),_=p*p,m=_*p,x=-u*m+2*u*_-u*p,b=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*p+1,w=(-1-f)*m+(1.5+f)*_+.5*p,E=f*m-f*_;for(let L=0;L!==a;++L)r[L]=x*o[h+L]+b*o[c+L]+w*o[l+L]+E*o[d+L];return r}},no=class extends Pi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},ka=class extends Pi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},za=class extends Pi{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(i-e),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let u=a*2,f=t-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],x=f*u+p*2,b=d[x],w=d[x+1],E=t*u+p*2,L=h[E],R=h[E+1],g=g_(n,e,b,L,i);r[p]=y0(g,_,w,R,m)}return r}};function y0(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function m_(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function g_(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=y0(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=m_(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Mn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yn(e,this.TimeBufferType),this.values=Yn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Yn(t.times,Array),values:Yn(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Rr(t.settings)&&(n.settings={inTangents:Yn(t.settings.inTangents,Array),outTangents:Yn(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new no(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new za(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Lr:e=this.InterpolantFactoryMethodDiscrete;break;case ea:e=this.InterpolantFactoryMethodLinear;break;case Vo:e=this.InterpolantFactoryMethodSmooth;break;case kc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return It("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lr;case this.InterpolantFactoryMethodLinear:return ea;case this.InterpolantFactoryMethodSmooth:return Vo;case this.InterpolantFactoryMethodBezier:return kc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Rr(this.settings)&&(Wp(this.settings.inTangents,t),Wp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Rr(this.settings)&&(Xp(this.settings.inTangents,t),Xp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){qt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&o0(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Vo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let _=e[d+p];if(_!==e[u+p]||_!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Rr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Wp(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Xp(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=ea;var li=class extends Mn{constructor(t,e,n){super(t,e,n)}};li.prototype.ValueTypeName="bool";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=Lr;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends Mn{constructor(t,e,n,i){super(t,e,n,i)}};io.prototype.ValueTypeName="color";var Ws=class extends Mn{constructor(t,e,n,i){super(t,e,n,i)}};Ws.prototype.ValueTypeName="number";var Ha=class extends Pi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Qe.slerpFlat(r,0,o,c-a,o,c,l);return r}},Xs=class extends Mn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ha(this.times,this.values,this.getValueSize(),t)}};Xs.prototype.ValueTypeName="quaternion";Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var ci=class extends Mn{constructor(t,e,n){super(t,e,n)}};ci.prototype.ValueTypeName="string";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=Lr;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var so=class extends Mn{constructor(t,e,n,i){super(t,e,n,i)}};so.prototype.ValueTypeName="vector";var os=class{constructor(t="",e=-1,n=[],i=kl){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Vn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(__(n[o]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,o=n.length;r!==o;++r)e.push(Mn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=_0(l);l=yd(l,1,h),c=yd(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ws(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],h=c.name.match(r);if(h&&h.length>1){let d=h[1],u=i[d];u||(i[d]=u=[]),u.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function x_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ws;case"vector":case"vector2":case"vector3":case"vector4":return so;case"color":return io;case"quaternion":return Xs;case"bool":case"boolean":return li;case"string":return ci}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function __(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=x_(s.type);if(s.times===void 0){let n=[],i=[];v0(s.keys,n,i,"value"),s.times=n,s.values=i}let e;return t.parse!==void 0?e=t.parse(s):e=new t(s.name,s.times,s.values,s.interpolation),Rr(s.settings)&&(e.settings={inTangents:Yn(s.settings.inTangents,Float32Array),outTangents:Yn(s.settings.outTangents,Float32Array)}),e}var Jn={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&($p(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!$p(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function $p(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ro=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mf=new ro,on=class{constructor(t){this.manager=t!==void 0?t:mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};on.DEFAULT_MATERIAL_NAME="__DEFAULT";var bi={},Md=class extends Error{constructor(t,e){super(t),this.response=e}},Hn=class extends on{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Jn.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(bi[t]!==void 0){bi[t].push({onLoad:e,onProgress:n,onError:i});return}bi[t]=[],bi[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&It("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=bi[t],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,p=f!==0,_=0,m=new ReadableStream({start(x){b();function b(){d.read().then(({done:w,value:E})=>{if(w)x.close();else{_+=E.byteLength;let L=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:f});for(let R=0,g=h.length;R<g;R++){let M=h[R];M.onProgress&&M.onProgress(L)}x.enqueue(E),b()}},w=>{x.error(w)})}}});return new Response(m)}else throw new Md(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Jn.add(`file:${t}`,c);let h=bi[t];delete bi[t];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=bi[t];if(h===void 0)throw this.manager.itemError(t),c;delete bi[t];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},rh=class extends on{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new Hn(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(l){i?i(l):qt(l),r.manager.itemError(t)}},n,i)}parse(t){let e=[];for(let n=0;n<t.length;n++){let i=os.parse(t[n]);e.push(i)}return e}},oh=class extends on{constructor(t){super(t)}load(t,e,n,i){let r=this,o=[],a=new zs,l=new Hn(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(d){l.load(t[d],function(u){let f=r.parse(u,!0);o[d]={width:f.width,height:f.height,format:f.format,mipmaps:f.mipmaps},c+=1,c===6&&(f.mipmapCount===1&&(a.minFilter=Ie),a.image=o,a.format=f.format,a.needsUpdate=!0,e&&e(a))},n,i)}if(Array.isArray(t))for(let d=0,u=t.length;d<u;++d)h(d);else l.load(t,function(d){let u=r.parse(d,!0);if(u.isCubemap){let f=u.mipmaps.length/u.mipmapCount;for(let p=0;p<f;p++){o[p]={mipmaps:[]};for(let _=0;_<u.mipmapCount;_++)o[p].mipmaps.push(u.mipmaps[p*u.mipmapCount+_]),o[p].format=u.format,o[p].width=u.width,o[p].height=u.height}a.image=o}else a.image.width=u.width,a.image.height=u.height,a.mipmaps=u.mipmaps;u.mipmapCount===1&&(a.minFilter=Ie),a.format=u.format,a.needsUpdate=!0,e&&e(a)},n,i);return a}},br=new WeakMap,as=class extends on{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Jn.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let d=br.get(o);d===void 0&&(d=[],br.set(o,d)),d.push({onLoad:e,onError:i})}return o}let a=Fr("img");function l(){h(),e&&e(this);let d=br.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}br.delete(this),r.manager.itemEnd(t)}function c(d){h(),i&&i(d),Jn.remove(`image:${t}`);let u=br.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}br.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Jn.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}},ah=class extends on{constructor(t){super(t)}load(t,e,n,i){let r=new Qi;r.colorSpace=ke;let o=new as(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function l(c){o.load(t[c],function(h){r.images[c]=h,a++,a===6&&(r.needsUpdate=!0,e&&e(r))},void 0,i)}for(let c=0;c<t.length;++c)l(c);return r}},lh=class extends on{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new sn,a=new Hn(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(t,function(l){let c;try{c=r.parse(l)}catch(h){i!==void 0?i(h):qt(h);return}r._applyTexData(o,c),e&&e(o,c)},n,i),o}createDataTexture(t){let e=new sn;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:vn,t.wrapT=e.wrapT!==void 0?e.wrapT:vn,t.magFilter=e.magFilter!==void 0?e.magFilter:Ie,t.minFilter=e.minFilter!==void 0?e.minFilter:Ie,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=Gn),e.mipmapCount===1&&(t.minFilter=Ie),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},ch=class extends on{constructor(t){super(t)}load(t,e,n,i){let r=new Oe,o=new as(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},jn=class extends _e{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},$s=class extends jn{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ld=new Qt,qp=new U,Yp=new U,qs=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ai,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;qp.setFromMatrixPosition(t.matrixWorld),e.position.copy(qp),Yp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){ld.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ld,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Yi||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(ld)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Cc=new U,Pc=new Qe,ii=new U,Ys=class extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Cc,Pc,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cc,Pc,ii.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Cc,Pc,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cc,Pc,ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Wi=new U,Zp=new ct,Jp=new ct,ze=class extends Ys{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Is*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(Cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,Zp,Jp),e.subVectors(Jp,Zp)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},bd=class extends qs{constructor(){super(new ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Is*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Zs=class extends jn{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new bd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Sd=class extends qs{constructor(){super(new ze(90,1,.5,500)),this.isPointLightShadow=!0}},Ga=class extends jn{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Sd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ii=class extends Ys{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ed=class extends qs{constructor(){super(new Ii(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Js=class extends jn{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new Ed}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Va=class extends jn{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},Wa=class extends jn{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},oo=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new U)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,i=t.y,r=t.z,o=this.coefficients;return e.copy(o[0]).multiplyScalar(.282095),e.addScaledVector(o[1],.488603*i),e.addScaledVector(o[2],.488603*r),e.addScaledVector(o[3],.488603*n),e.addScaledVector(o[4],1.092548*(n*i)),e.addScaledVector(o[5],1.092548*(i*r)),e.addScaledVector(o[6],.315392*(3*r*r-1)),e.addScaledVector(o[7],1.092548*(n*r)),e.addScaledVector(o[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){let n=t.x,i=t.y,r=t.z,o=this.coefficients;return e.copy(o[0]).multiplyScalar(.886227),e.addScaledVector(o[1],2*.511664*i),e.addScaledVector(o[2],2*.511664*r),e.addScaledVector(o[3],2*.511664*n),e.addScaledVector(o[4],2*.429043*n*i),e.addScaledVector(o[5],2*.429043*i*r),e.addScaledVector(o[6],.743125*r*r-.247708),e.addScaledVector(o[7],2*.429043*n*r),e.addScaledVector(o[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+i*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+i*3);return t}static getBasisAt(t,e){let n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}},Xa=class extends jn{constructor(t=new oo,e=1){super(void 0,e),this.isLightProbe=!0,this.type="LightProbe",this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},Kp={},$a=class s extends on{constructor(t){super(t),this.textures={}}load(t,e,n,i){let r=this,o=new Hn(r.manager);o.setPriority(r.priority),o.setCache(r.cache),o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(l){i?i(l):qt(l),r.manager.itemError(t)}},n,i)}parse(t){let e=this.createMaterialFromType(t.type);return e.fromJSON(t,this.textures),e}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return s.createMaterialFromType(t)}static createMaterialFromType(t){let n={ShadowMaterial:Ia,SpriteMaterial:Ki,RawShaderMaterial:jr,ShaderMaterial:rn,PointsMaterial:Vr,MeshPhysicalMaterial:La,MeshStandardMaterial:rs,MeshPhongMaterial:Da,MeshToonMaterial:Vs,MeshNormalMaterial:Na,MeshLambertMaterial:Ua,MeshDepthMaterial:to,MeshDistanceMaterial:eo,MeshBasicMaterial:De,MeshMatcapMaterial:Fa,LineDashedMaterial:Oa,LineBasicMaterial:tn,Material:$e,...Kp}[t],i;return n===void 0?(si(`MaterialLoader: Unknown material type "${t}". Use .registerMaterial() before starting the deserialization process.`),i=new $e):i=new n,i}static registerMaterial(t,e){Kp[t]=e}},ao=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},qa=class extends ie{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Ya=class extends on{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new Hn(r.manager);o.setPriority(r.priority),o.setCache(r.cache),o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(l){i?i(l):qt(l),r.manager.itemError(t)}},n,i)}parse(t){let e={},n={};function i(f,p){if(e[p]!==void 0)return e[p];let m=f.interleavedBuffers[p],x=r(f,m.buffer),b=Ar(m.type,x),w=new Os(b,m.stride);return w.uuid=m.uuid,m.usage!==void 0&&w.setUsage(m.usage),e[p]=w,w}function r(f,p){if(n[p]!==void 0)return n[p];let m=f.arrayBuffers[p],x=new Uint32Array(m).buffer;return n[p]=x,x}let o=t.isInstancedBufferGeometry?new qa:new ie,a=t.data.index;if(a!==void 0){let f=Ar(a.type,a.array);o.setIndex(new pe(f,1))}let l=t.data.attributes;for(let f in l){let p=l[f],_;if(p.isInterleavedBufferAttribute){let m=i(t.data,p.data);_=new Ji(m,p.itemSize,p.offset,p.normalized)}else{let m=Ar(p.type,p.array),x=p.isInstancedBufferAttribute?Ti:pe;_=new x(m,p.itemSize,p.normalized)}p.name!==void 0&&(_.name=p.name),p.usage!==void 0&&_.setUsage(p.usage),p.gpuType!==void 0&&(_.gpuType=p.gpuType),o.setAttribute(f,_)}let c=t.data.morphAttributes;if(c)for(let f in c){let p=c[f],_=[];for(let m=0,x=p.length;m<x;m++){let b=p[m],w;if(b.isInterleavedBufferAttribute){let E=i(t.data,b.data);w=new Ji(E,b.itemSize,b.offset,b.normalized)}else{let E=Ar(b.type,b.array);w=new pe(E,b.itemSize,b.normalized)}b.name!==void 0&&(w.name=b.name),b.usage!==void 0&&w.setUsage(b.usage),b.gpuType!==void 0&&(w.gpuType=b.gpuType),_.push(w)}o.morphAttributes[f]=_}t.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);let d=t.data.groups||t.data.drawcalls||t.data.offsets;if(d!==void 0)for(let f=0,p=d.length;f!==p;++f){let _=d[f];o.addGroup(_.start,_.count,_.materialIndex)}let u=t.data.boundingSphere;return u!==void 0&&(o.boundingSphere=new Xe().fromJSON(u)),t.name&&(o.name=t.name),t.userData&&(o.userData=t.userData),o}},cd={},hh=class extends on{constructor(t){super(t)}load(t,e,n,i){let r=this,o=this.path===""?ao.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||o;let a=new Hn(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(d){i!==void 0&&i(d),qt("ObjectLoader: Can't parse "+t+".",d.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+t)),qt("ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,i)}async loadAsync(t,e){let n=this,i=this.path===""?ao.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||i;let r=new Hn(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let o=await r.loadAsync(t,e),a;try{a=JSON.parse(o)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+t+". "+c.message)}let l=a.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(a)}parse(t,e){let n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),o=this.parseImages(t.images,function(){e!==void 0&&e(c)}),a=this.parseTextures(t.textures,o),l=this.parseMaterials(t.materials,a),c=this.parseObject(t.object,r,l,a,n),h=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),e!==void 0){let d=!1;for(let u in o)if(o[u].data instanceof HTMLImageElement){d=!0;break}d===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),o=this.parseTextures(t.textures,r),a=this.parseMaterials(t.materials,o),l=this.parseObject(t.object,i,a,o,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(t,e){cd[t]=e}parseShapes(t){let e={};if(t!==void 0)for(let n=0,i=t.length;n<i;n++){let r=new is().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},i={};if(e.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),t!==void 0)for(let r=0,o=t.length;r<o;r++){let a=new oa().fromJSON(t[r],i);n[a.uuid]=a}return n}parseGeometries(t,e){let n={};if(t!==void 0){let i=new Ya;for(let r=0,o=t.length;r<o;r++){let a,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(l);break;default:l.type in Gp?a=Gp[l.type].fromJSON(l,e):l.type in cd?a=cd[l.type].fromJSON(l,e):It(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}a.uuid=l.uuid,l.name!==void 0&&(a.name=l.name),l.userData!==void 0&&(a.userData=l.userData),n[l.uuid]=a}}return n}parseMaterials(t,e){let n={},i={};if(t!==void 0){let r=new $a;r.setTextures(e);for(let o=0,a=t.length;o<a;o++){let l=t[o];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let i=t[n],r=os.parse(i);e[r.uuid]=r}return e}parseImages(t,e){let n=this,i={},r;function o(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function a(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return o(h)}else return l.data?{data:Ar(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new ro(e);r=new as(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=t.length;c<h;c++){let d=t[c],u=d.url;if(Array.isArray(u)){let f=[];for(let p=0,_=u.length;p<_;p++){let m=u[p],x=a(m);x!==null&&(x instanceof HTMLImageElement?f.push(x):f.push(new sn(x.data,x.width,x.height)))}i[d.uuid]=new In(f)}else{let f=a(d.url);i[d.uuid]=new In(f)}}}return i}async parseImagesAsync(t){let e=this,n={},i;async function r(o){if(typeof o=="string"){let a=o,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:e.resourcePath+a;return await i.loadAsync(l)}else return o.data?{data:Ar(o.type,o.data),width:o.width,height:o.height}:null}if(t!==void 0&&t.length>0){i=new as(this.manager),i.setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin);for(let o=0,a=t.length;o<a;o++){let l=t[o],c=l.url;if(Array.isArray(c)){let h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d],p=await r(f);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new sn(p.data,p.width,p.height)))}n[l.uuid]=new In(h)}else{let h=await r(l.url);n[l.uuid]=new In(h)}}}return n}parseTextures(t,e){function n(r,o){return typeof r=="number"?r:(It("ObjectLoader.parseTexture: Constant should be in numeric form.",r),o[r])}let i={};if(t!==void 0)for(let r=0,o=t.length;r<o;r++){let a=t[r];a.image===void 0&&It('ObjectLoader: No "image" specified for',a.uuid),e[a.image]===void 0&&It("ObjectLoader: Undefined image",a.image);let l=e[a.image],c=l.data,h;Array.isArray(c)?(h=new Qi,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new sn:h=new Oe,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=a.uuid,a.name!==void 0&&(h.name=a.name),a.mapping!==void 0&&(h.mapping=n(a.mapping,v_)),a.channel!==void 0&&(h.channel=a.channel),a.offset!==void 0&&h.offset.fromArray(a.offset),a.repeat!==void 0&&h.repeat.fromArray(a.repeat),a.center!==void 0&&h.center.fromArray(a.center),a.rotation!==void 0&&(h.rotation=a.rotation),a.wrap!==void 0&&(h.wrapS=n(a.wrap[0],Qp),h.wrapT=n(a.wrap[1],Qp)),a.format!==void 0&&(h.format=a.format),a.internalFormat!==void 0&&(h.internalFormat=a.internalFormat),a.type!==void 0&&(h.type=a.type),a.colorSpace!==void 0&&(h.colorSpace=a.colorSpace),a.minFilter!==void 0&&(h.minFilter=n(a.minFilter,jp)),a.magFilter!==void 0&&(h.magFilter=n(a.magFilter,jp)),a.anisotropy!==void 0&&(h.anisotropy=a.anisotropy),a.flipY!==void 0&&(h.flipY=a.flipY),a.generateMipmaps!==void 0&&(h.generateMipmaps=a.generateMipmaps),a.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=a.mipmapsAutoUpdate),a.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(h.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(h.compareFunction=a.compareFunction),a.normalized!==void 0&&(h.normalized=a.normalized),a.userData!==void 0&&(h.userData=a.userData),i[a.uuid]=h}return i}parseObject(t,e,n,i,r){let o;function a(u){return e[u]===void 0&&It("ObjectLoader: Undefined geometry",u),e[u]}function l(u){if(u!==void 0){if(Array.isArray(u)){let f=[];for(let p=0,_=u.length;p<_;p++){let m=u[p];n[m]===void 0&&It("ObjectLoader: Undefined material",m),f.push(n[m])}return f}return n[u]===void 0&&It("ObjectLoader: Undefined material",u),n[u]}}function c(u){return i[u]===void 0&&It("ObjectLoader: Undefined texture",u),i[u]}let h,d;switch(t.type){case"Scene":o=new oi,t.background!==void 0&&(Number.isInteger(t.background)?o.background=new Lt(t.background):o.background=c(t.background)),t.environment!==void 0&&(o.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?o.fog=new Fs(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(o.fog=new ia(t.fog.color,t.fog.density)),t.fog.name!==""&&(o.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(o.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(o.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&o.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":o=new ze(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(o.focus=t.focus),t.zoom!==void 0&&(o.zoom=t.zoom),t.filmGauge!==void 0&&(o.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(o.filmOffset=t.filmOffset),t.view!==void 0&&(o.view=Object.assign({},t.view));break;case"OrthographicCamera":o=new Ii(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(o.zoom=t.zoom),t.view!==void 0&&(o.view=Object.assign({},t.view));break;case"AmbientLight":o=new Va(t.color,t.intensity);break;case"DirectionalLight":o=new Js(t.color,t.intensity),o.target=t.target||"";break;case"PointLight":o=new Ga(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":o=new Wa(t.color,t.intensity,t.width,t.height);break;case"SpotLight":o=new Zs(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),o.target=t.target||"",t.map!==void 0&&(o.map=c(t.map));break;case"HemisphereLight":o=new $s(t.color,t.groundColor,t.intensity);break;case"LightProbe":let u=new oo().fromArray(t.sh);o=new Xa(u,t.intensity);break;case"SkinnedMesh":h=a(t.geometry),d=l(t.material),o=new ra(h,d),t.bindMode!==void 0&&(o.bindMode=t.bindMode),t.bindMatrix!==void 0&&o.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(o.skeleton=t.skeleton);break;case"Mesh":h=a(t.geometry),d=l(t.material),o=new se(h,d);break;case"InstancedMesh":h=a(t.geometry),d=l(t.material);let f=t.count,p=t.instanceMatrix,_=t.instanceColor;o=new aa(h,d,f),o.instanceMatrix=new Ti(new Float32Array(p.array),16),_!==void 0&&(o.instanceColor=new Ti(new Float32Array(_.array),_.itemSize));break;case"BatchedMesh":h=a(t.geometry),d=l(t.material),o=new la(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,d),o.geometry=h,o.perObjectFrustumCulled=t.perObjectFrustumCulled,o.sortObjects=t.sortObjects,o._drawRanges=t.drawRanges,o._reservedRanges=t.reservedRanges,o._geometryInfo=t.geometryInfo.map(m=>{let x=null,b=null;return m.boundingBox!==void 0&&(x=new Te().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(b=new Xe().fromJSON(m.boundingSphere)),{...m,boundingBox:x,boundingSphere:b}}),o._instanceInfo=t.instanceInfo,o._availableInstanceIds=t.availableInstanceIds,o._availableGeometryIds=t.availableGeometryIds,o._nextIndexStart=t.nextIndexStart,o._nextVertexStart=t.nextVertexStart,o._geometryCount=t.geometryCount,o._maxInstanceCount=t.maxInstanceCount,o._maxVertexCount=t.maxVertexCount,o._maxIndexCount=t.maxIndexCount,o._geometryInitialized=t.geometryInitialized,o._matricesTexture=c(t.matricesTexture.uuid),o._indirectTexture=c(t.indirectTexture.uuid),t.colorsTexture!==void 0&&(o._colorsTexture=c(t.colorsTexture.uuid)),t.boundingSphere!==void 0&&(o.boundingSphere=new Xe().fromJSON(t.boundingSphere)),t.boundingBox!==void 0&&(o.boundingBox=new Te().fromJSON(t.boundingBox));break;case"LOD":o=new sa;break;case"Line":o=new Kn(a(t.geometry),l(t.material));break;case"LineLoop":o=new ca(a(t.geometry),l(t.material));break;case"LineSegments":o=new Ln(a(t.geometry),l(t.material));break;case"PointCloud":case"Points":o=new ks(a(t.geometry),l(t.material));break;case"Sprite":o=new Bs(l(t.material)),t.center!==void 0&&o.center.fromArray(t.center);break;case"Group":o=new we;break;case"Bone":o=new Hr;break;default:o=new _e}if(o.uuid=t.uuid,t.name!==void 0&&(o.name=t.name),t.pivot!==void 0&&(o.pivot=new U().fromArray(t.pivot)),t.matrix!==void 0?(o.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=t.matrixAutoUpdate),o.matrixAutoUpdate&&(o.matrix.decompose(o.position,o.quaternion,o.scale),o.pivot!==null&&o.position.copy(o.pivot).applyMatrix4(o.matrix).sub(o.pivot))):(t.position!==void 0&&o.position.fromArray(t.position),t.rotation!==void 0&&o.rotation.fromArray(t.rotation),t.quaternion!==void 0&&o.quaternion.fromArray(t.quaternion),t.scale!==void 0&&o.scale.fromArray(t.scale)),t.up!==void 0&&o.up.fromArray(t.up),t.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),t.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=t.morphTargetInfluences.slice()),t.castShadow!==void 0&&(o.castShadow=t.castShadow),t.receiveShadow!==void 0&&(o.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(o.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(o.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(o.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(o.shadow.radius=t.shadow.radius),t.shadow.blurSamples!==void 0&&(o.shadow.blurSamples=t.shadow.blurSamples),t.shadow.focus!==void 0&&(o.shadow.focus=t.shadow.focus),t.shadow.aspect!==void 0&&(o.shadow.aspect=t.shadow.aspect),t.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.mapType!==void 0&&(o.shadow.mapType=t.shadow.mapType),t.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(o.visible=t.visible),t.frustumCulled!==void 0&&(o.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(o.renderOrder=t.renderOrder),t.static!==void 0&&(o.static=t.static),t.userData!==void 0&&(o.userData=t.userData),t.layers!==void 0&&(o.layers.mask=t.layers),t.children!==void 0){let u=t.children;for(let f=0;f<u.length;f++)o.add(this.parseObject(u[f],e,n,i,r))}if(t.animations!==void 0){let u=t.animations;for(let f=0;f<u.length;f++){let p=u[f];o.animations.push(r[p])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(o.autoUpdate=t.autoUpdate);let u=t.levels;for(let f=0;f<u.length;f++){let p=u[f],_=o.getObjectByProperty("uuid",p.object);_!==void 0&&o.addLevel(_,p.distance,p.hysteresis)}}return o}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=e[n.skeleton];i===void 0?It("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let n=e.target,i=t.getObjectByProperty("uuid",n);i!==void 0?e.target=i:e.target=new _e}})}},v_={UVMapping:nl,CubeReflectionMapping:ui,CubeRefractionMapping:hs,EquirectangularReflectionMapping:po,EquirectangularRefractionMapping:mo},Qp={RepeatWrapping:Pr,ClampToEdgeWrapping:vn,MirroredRepeatWrapping:Ir},jp={NearestFilter:Le,NearestMipmapNearestFilter:iu,NearestMipmapLinearFilter:tr,LinearFilter:Ie,LinearMipmapNearestFilter:go,LinearMipmapLinearFilter:Gn},hd=new WeakMap,uh=class extends on{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&It("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&It("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Jn.get(`image-bitmap:${t}`);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{hd.has(o)===!0?(i&&i(hd.get(o)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Jn.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),hd.set(l,c),Jn.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Jn.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ic,lo=class{static getContext(){return Ic===void 0&&(Ic=new(window.AudioContext||window.webkitAudioContext)),Ic}static setContext(t){Ic=t}},dh=class extends on{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new Hn(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){try{let c=l.slice(0),h=lo.getContext(),d=t+"#decode";r.manager.itemStart(d),h.decodeAudioData(c,function(u){e(u),r.manager.itemEnd(d)}).catch(function(u){a(u),r.manager.itemEnd(d)})}catch(c){a(c)}},n,i);function a(l){i?i(l):qt(l),r.manager.itemError(t)}}},tm=new Qt,em=new Qt,bs=new Qt,fh=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new ze,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new ze,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,bs.copy(t.projectionMatrix);let i=e.eyeSep/2,r=i*e.near/e.focus,o=e.near*Math.tan(Cs*e.fov*.5)/e.zoom,a,l;em.elements[12]=-i,tm.elements[12]=i,a=-o*e.aspect+r,l=o*e.aspect+r,bs.elements[0]=2*e.near/(l-a),bs.elements[8]=(l+a)/(l-a),this.cameraL.projectionMatrix.copy(bs),a=-o*e.aspect-r,l=o*e.aspect-r,bs.elements[0]=2*e.near/(l-a),bs.elements[8]=(l+a)/(l-a),this.cameraR.projectionMatrix.copy(bs)}this.cameraL.matrix.copy(t.matrixWorld).multiply(em),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(t.matrixWorld).multiply(tm),this.cameraR.matrixWorldNeedsUpdate=!0}},Sr=-90,Er=1,Ks=class extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ze(Sr,Er,t,e);i.layers=this.layers,this.add(i);let r=new ze(Sr,Er,t,e);r.layers=this.layers,this.add(r);let o=new ze(Sr,Er,t,e);o.layers=this.layers,this.add(o);let a=new ze(Sr,Er,t,e);a.layers=this.layers,this.add(a);let l=new ze(Sr,Er,t,e);l.layers=this.layers,this.add(l);let c=new ze(Sr,Er,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Yi)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Za=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ja=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=y_.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function y_(){this._document.hidden===!1&&this.reset()}var Ss=new U,ud=new Qe,M_=new U,Es=new U,ws=new U,ph=class extends _e{constructor(){super(),this.type="AudioListener",this.context=lo.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Ja}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t),this._timer.update();let e=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(Ss,ud,M_),Es.set(0,0,-1).applyQuaternion(ud),ws.set(0,1,0).applyQuaternion(ud),e.positionX){let n=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(Ss.x,n),e.positionY.linearRampToValueAtTime(Ss.y,n),e.positionZ.linearRampToValueAtTime(Ss.z,n),e.forwardX.linearRampToValueAtTime(Es.x,n),e.forwardY.linearRampToValueAtTime(Es.y,n),e.forwardZ.linearRampToValueAtTime(Es.z,n),e.upX.linearRampToValueAtTime(ws.x,n),e.upY.linearRampToValueAtTime(ws.y,n),e.upZ.linearRampToValueAtTime(ws.z,n)}else e.setPosition(Ss.x,Ss.y,Ss.z),e.setOrientation(Es.x,Es.y,Es.z,ws.x,ws.y,ws.z)}},Ka=class extends _e{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){It("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){It("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){It("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){It("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){It("Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(It("Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){It("Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}copy(t,e){return super.copy(t,e),t.sourceType!=="buffer"?(It("Audio: Audio source type cannot be copied."),this):(this.autoplay=t.autoplay,this.buffer=t.buffer,this.detune=t.detune,this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.offset=t.offset,this.duration=t.duration,this.playbackRate=t.playbackRate,this.hasPlaybackControl=t.hasPlaybackControl,this.sourceType=t.sourceType,this.filters=t.filters.slice(),this)}clone(t){return new this.constructor(this.listener).copy(this,t)}},Ts=new U,nm=new Qe,b_=new U,As=new U,mh=class extends Ka{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Ts,nm,b_),As.set(0,0,1).applyQuaternion(nm);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(Ts.x,n),e.positionY.linearRampToValueAtTime(Ts.y,n),e.positionZ.linearRampToValueAtTime(Ts.z,n),e.orientationX.linearRampToValueAtTime(As.x,n),e.orientationY.linearRampToValueAtTime(As.y,n),e.orientationZ.linearRampToValueAtTime(As.z,n)}else e.setPosition(Ts.x,Ts.y,Ts.z),e.setOrientation(As.x,As.y,As.z)}},gh=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},Qa=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,o;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,r=t*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=e}else{o+=e;let a=e/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-r,e)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,o=i;r!==o;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)t[e+o]=t[n+o]}_slerp(t,e,n,i){Qe.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){let o=this._workIndex*r;Qe.multiplyQuaternionsFlat(t,o,t,e,t,n),Qe.slerpFlat(t,e,t,e,t,o,i)}_lerp(t,e,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let l=e+a;t[l]=t[l]*o+t[n+a]*i}}_lerpAdditive(t,e,n,i,r){for(let o=0;o!==r;++o){let a=e+o;t[a]=t[a]+t[n+o]*i}}},gf="\\[\\]\\.:\\/",S_=new RegExp("["+gf+"]","g"),xf="[^"+gf+"]",E_="[^"+gf.replace("\\.","")+"]",w_=/((?:WC+[\/:])*)/.source.replace("WC",xf),T_=/(WCOD+)?/.source.replace("WCOD",E_),A_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xf),R_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xf),C_=new RegExp("^"+w_+T_+A_+R_+"$"),P_=["material","materials","bones","map"],wd=class{constructor(t,e,n){let i=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},be=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(S_,"")}static parseTrackName(t){let e=C_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);P_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){It("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=wd;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xh=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Vn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,i=arguments.length;n!==i;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,o=r.length,a,l=t.length,c=this.nCachedObjects_;for(let h=0,d=arguments.length;h!==d;++h){let u=arguments[h],f=u.uuid,p=e[f];if(p===void 0){p=l++,e[f]=p,t.push(u);for(let _=0,m=o;_!==m;++_)r[_].push(new be(u,n[_],i[_]))}else if(p<c){a=t[p];let _=--c,m=t[_];e[m.uuid]=p,t[p]=m,e[f]=_,t[_]=u;for(let x=0,b=o;x!==b;++x){let w=r[x],E=w[_],L=w[p];w[p]=E,L===void 0&&(L=new be(u,n[x],i[x])),w[_]=L}}else t[p]!==a&&qt("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){let l=arguments[o],c=l.uuid,h=e[c];if(h!==void 0&&h>=r){let d=r++,u=t[d];e[u.uuid]=h,t[h]=u,e[c]=d,t[d]=l;for(let f=0,p=i;f!==p;++f){let _=n[f],m=_[d],x=_[h];_[h]=m,_[d]=x}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,o=t.length;for(let a=0,l=arguments.length;a!==l;++a){let c=arguments[a],h=c.uuid,d=e[h];if(d!==void 0)if(delete e[h],d<r){let u=--r,f=t[u],p=--o,_=t[p];d!==u&&(e[f.uuid]=d),t[d]=f,u!==p&&(e[_.uuid]=u),t[u]=_,t.pop();for(let m=0,x=i;m!==x;++m){let b=n[m],w=b[u],E=b[p];b[d]=w,b[u]=E,b.pop()}}else{let u=--o,f=t[u];d!==u&&(e[f.uuid]=d),t[d]=f,t.pop();for(let p=0,_=i;p!==_;++p){let m=n[p];m[d]=m[u],m.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,i=n[t],r=this._bindings;if(i!==void 0)return r[i];let o=this._paths,a=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,d=new Array(c);i=r.length,n[t]=i,o.push(t),a.push(e),r.push(d);for(let u=h,f=l.length;u!==f;++u){let p=l[u];d[u]=new be(p,t,e)}return d}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let i=this._paths,r=this._parsedPaths,o=this._bindings,a=o.length-1,l=o[a],c=i[a];e[c]=n,o[n]=l,o.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}},ja=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let r=e.tracks,o=r.length,a=new Array(o),l={endingStart:$i,endingEnd:$i};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Qd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let i=this._clip.duration,r=t._clip.duration,o=r/i,a=i/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let o=this._updateTime(e),a=this._updateWeight(t);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case hu:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case kl:default:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,r=this._loopCount,o=n===jd;if(t===0)return r===-1?i:o&&(r&1)===1?e-i:i;if(n===Kd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=e||i<0){let a=Math.floor(i/e);i-=e*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=i;if(o&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings;n?(i.endingStart=qi,i.endingEnd=qi):(t?i.endingStart=this.zeroSlopeAtStart?qi:$i:i.endingStart=Dr,e?i.endingEnd=this.zeroSlopeAtEnd?qi:$i:i.endingEnd=Dr)}_scheduleFading(t,e,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=e,a[1]=r+t,l[1]=n,this}},I_=new Float32Array(1),_h=class extends Tn{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let d=0;d!==r;++d){let u=i[d],f=u.name,p=h[f];if(p!==void 0)++p.referenceCount,o[d]=p;else{if(p=o[d],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let _=e&&e._propertyBindings[d].binding.parsedPath;p=new Qa(be.create(n,f,_),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),o[d]=p}a[d].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip[i];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,r=this._actionsByClip,o=r[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=o;else{let a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let d=a.actionByRoot,u=(t._localRoot||this._root).uuid;delete d[u],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[e];o===void 0&&(o={},i[e]=o),o[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new no(new Float32Array(2),new Float32Array(2),1,I_),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let i=e||this._root,r=i.uuid,o=typeof t=="string"?os.findByName(i,t):t,a=o!==null?o.uuid:t,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=kl),l!==void 0){let d=l.actionByRoot[r];if(d!==void 0&&d.blendMode===n)return d;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new ja(this,o,e,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(t,e){let n=e||this._root,i=n.uuid,r=typeof t=="string"?os.findByName(n,t):t,o=r?r.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,d=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=h,e[h]=d,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[e];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},vh=class extends Br{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let o=new Ds(null,t,e,n);o.isRenderTargetTexture=!0,o.renderTarget=this,this.textures[r]=o}this._setTextureOptions(i)}},yh=class s{constructor(t){this.value=t}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},L_=0,Mh=class extends Tn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:L_++}),this.name="",this.usage=zl,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,i=e.length;n<i;n++){let r=e[n];Array.isArray(r)?this.uniforms.push(r.map(o=>o.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},bh=class extends Os{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},Sh=class{constructor(t,e,n,i,r,o=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=o,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},im=new Qt,hi=class{constructor(t,e,n=0,i=1/0){this.ray=new wi(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Ns,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return im.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(im),this}intersectObject(t,e=!0,n=[]){return Td(t,this,n,e),n.sort(sm),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Td(t[i],this,n,e);return n.sort(sm),n}};function sm(s,t){return s.distance-t.distance}function Td(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Td(r[o],t,e,!0)}}var Eh=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,It("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},wh=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=te(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(te(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Th=class{constructor(t=1,e=0,n=0){this.radius=t,this.theta=e,this.y=n}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},bf=class bf{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};bf.prototype.isMatrix2=!0;var Ah=bf,rm=new ct,tl=class{constructor(t=new ct(1/0,1/0),e=new ct(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=rm.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rm).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},om=new U,Lc=new U,wr=new U,Tr=new U,dd=new U,D_=new U,N_=new U,Rh=class{constructor(t=new U,e=new U){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){om.subVectors(t,this.start),Lc.subVectors(this.end,this.start);let n=Lc.dot(Lc);if(n===0)return 0;let r=Lc.dot(om)/n;return e&&(r=te(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(t,e=D_,n=N_){let i=10000000000000001e-32,r,o,a=this.start,l=t.start,c=this.end,h=t.end;wr.subVectors(c,a),Tr.subVectors(h,l),dd.subVectors(a,l);let d=wr.dot(wr),u=Tr.dot(Tr),f=Tr.dot(dd);if(d<=i&&u<=i)return e.copy(a),n.copy(l),e.distanceToSquared(n);if(d<=i)r=0,o=f/u,o=te(o,0,1);else{let p=wr.dot(dd);if(u<=i)o=0,r=te(-p/d,0,1);else{let _=wr.dot(Tr),m=d*u-_*_;m!==0?r=te((_*f-p*u)/m,0,1):r=0,o=(_*r+f)/u,o<0?(o=0,r=te(-p/d,0,1)):o>1&&(o=1,r=te((_-p)/d,0,1))}}return e.copy(a).addScaledVector(wr,r),n.copy(l).addScaledVector(Tr,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},am=new U,Ch=class extends _e{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new ie,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,l=32;o<l;o++,a++){let c=o/l*Math.PI*2,h=a/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Ht(i,3));let r=new tn({fog:!1,toneMapped:!1});this.cone=new Ln(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),am.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(am),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Xi=new U,Dc=new Qt,fd=new Qt,Ph=class extends Ln{constructor(t){let e=M0(t),n=new ie,i=[],r=[];for(let c=0;c<e.length;c++){let h=e[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Ht(i,3)),n.setAttribute("color",new Ht(r,3));let o=new tn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;let a=new Lt(255),l=new Lt(65280);this.setColors(a,l)}updateMatrixWorld(t){let e=this.bones,n=this.geometry,i=n.getAttribute("position");fd.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<e.length;r++){let a=e[r];a.parent&&a.parent.isBone&&(Dc.multiplyMatrices(fd,a.matrixWorld),Xi.setFromMatrixPosition(Dc),i.setXYZ(o,Xi.x,Xi.y,Xi.z),Dc.multiplyMatrices(fd,a.parent.matrixWorld),Xi.setFromMatrixPosition(Dc),i.setXYZ(o+1,Xi.x,Xi.y,Xi.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,t.r,t.g,t.b),i.setXYZ(r+1,e.r,e.g,e.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function M0(s){let t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push(...M0(s.children[e]));return t}var Ih=class extends se{constructor(t,e,n){let i=new Ci(e,4,2),r=new De({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},U_=new U,lm=new Lt,cm=new Lt,Lh=class extends _e{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new ss(e);i.rotateY(Math.PI*.5),this.material=new De({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),o=new Float32Array(r.count*3);i.setAttribute("color",new pe(o,3)),this.add(new se(i,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");lm.copy(this.light.color),cm.copy(this.light.groundColor);for(let n=0,i=e.count;n<i;n++){let r=n<i/2?lm:cm;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),t.lookAt(U_.setFromMatrixPosition(this.light.matrixWorld).negate())}},Dh=class extends Ln{constructor(t=10,e=10,n=4473924,i=8947848){n=new Lt(n),i=new Lt(i);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let u=0,f=0,p=-a;u<=e;u++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);let _=u===r?n:i;_.toArray(c,f),f+=3,_.toArray(c,f),f+=3,_.toArray(c,f),f+=3,_.toArray(c,f),f+=3}let h=new ie;h.setAttribute("position",new Ht(l,3)),h.setAttribute("color",new Ht(c,3));let d=new tn({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Nh=class extends Ln{constructor(t=10,e=16,n=8,i=64,r=4473924,o=8947848){r=new Lt(r),o=new Lt(o);let a=[],l=[];if(e>1)for(let d=0;d<e;d++){let u=d/e*(Math.PI*2),f=Math.sin(u)*t,p=Math.cos(u)*t;a.push(0,0,0),a.push(f,0,p);let _=d&1?r:o;l.push(_.r,_.g,_.b),l.push(_.r,_.g,_.b)}for(let d=0;d<n;d++){let u=d&1?r:o,f=t-t/n*d;for(let p=0;p<i;p++){let _=p/i*(Math.PI*2),m=Math.sin(_)*f,x=Math.cos(_)*f;a.push(m,0,x),l.push(u.r,u.g,u.b),_=(p+1)/i*(Math.PI*2),m=Math.sin(_)*f,x=Math.cos(_)*f,a.push(m,0,x),l.push(u.r,u.g,u.b)}}let c=new ie;c.setAttribute("position",new Ht(a,3)),c.setAttribute("color",new Ht(l,3));let h=new tn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},hm=new U,Nc=new U,um=new U,Uh=class extends _e{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let i=new ie;i.setAttribute("position",new Ht([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new tn({fog:!1,toneMapped:!1});this.lightPlane=new Kn(i,r),this.add(this.lightPlane),i=new ie,i.setAttribute("position",new Ht([0,0,0,0,0,1],3)),this.targetLine=new Kn(i,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),hm.setFromMatrixPosition(this.light.matrixWorld),Nc.setFromMatrixPosition(this.light.target.matrixWorld),um.subVectors(Nc,hm),this.lightPlane.lookAt(Nc),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Nc),this.targetLine.scale.z=um.length()}},Uc=new U,Fe=new Ys,Fh=class extends Ln{constructor(t){let e=new ie,n=new tn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(p,_){l(p),l(_)}function l(p){i.push(0,0,0),r.push(0,0,0),o[p]===void 0&&(o[p]=[]),o[p].push(i.length/3-1)}e.setAttribute("position",new Ht(i,3)),e.setAttribute("color",new Ht(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();let c=new Lt(16755200),h=new Lt(16711680),d=new Lt(43775),u=new Lt(16777215),f=new Lt(3355443);this.setColors(c,h,d,u,f)}setColors(t,e,n,i,r){let a=this.geometry.getAttribute("color");return a.setXYZ(0,t.r,t.g,t.b),a.setXYZ(1,t.r,t.g,t.b),a.setXYZ(2,t.r,t.g,t.b),a.setXYZ(3,t.r,t.g,t.b),a.setXYZ(4,t.r,t.g,t.b),a.setXYZ(5,t.r,t.g,t.b),a.setXYZ(6,t.r,t.g,t.b),a.setXYZ(7,t.r,t.g,t.b),a.setXYZ(8,t.r,t.g,t.b),a.setXYZ(9,t.r,t.g,t.b),a.setXYZ(10,t.r,t.g,t.b),a.setXYZ(11,t.r,t.g,t.b),a.setXYZ(12,t.r,t.g,t.b),a.setXYZ(13,t.r,t.g,t.b),a.setXYZ(14,t.r,t.g,t.b),a.setXYZ(15,t.r,t.g,t.b),a.setXYZ(16,t.r,t.g,t.b),a.setXYZ(17,t.r,t.g,t.b),a.setXYZ(18,t.r,t.g,t.b),a.setXYZ(19,t.r,t.g,t.b),a.setXYZ(20,t.r,t.g,t.b),a.setXYZ(21,t.r,t.g,t.b),a.setXYZ(22,t.r,t.g,t.b),a.setXYZ(23,t.r,t.g,t.b),a.setXYZ(24,e.r,e.g,e.b),a.setXYZ(25,e.r,e.g,e.b),a.setXYZ(26,e.r,e.g,e.b),a.setXYZ(27,e.r,e.g,e.b),a.setXYZ(28,e.r,e.g,e.b),a.setXYZ(29,e.r,e.g,e.b),a.setXYZ(30,e.r,e.g,e.b),a.setXYZ(31,e.r,e.g,e.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,r.r,r.g,r.b),a.setXYZ(41,r.r,r.g,r.b),a.setXYZ(42,r.r,r.g,r.b),a.setXYZ(43,r.r,r.g,r.b),a.setXYZ(44,r.r,r.g,r.b),a.setXYZ(45,r.r,r.g,r.b),a.setXYZ(46,r.r,r.g,r.b),a.setXYZ(47,r.r,r.g,r.b),a.setXYZ(48,r.r,r.g,r.b),a.setXYZ(49,r.r,r.g,r.b),a.needsUpdate=!0,this}update(){let t=this.geometry,e=this.pointMap,n=1,i=1,r,o;if(Fe.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,o=0;else if(this.camera.coordinateSystem===wn)r=-1,o=1;else if(this.camera.coordinateSystem===Yi)r=0,o=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Be("c",e,t,Fe,0,0,r),Be("t",e,t,Fe,0,0,o),Be("n1",e,t,Fe,-n,-i,r),Be("n2",e,t,Fe,n,-i,r),Be("n3",e,t,Fe,-n,i,r),Be("n4",e,t,Fe,n,i,r),Be("f1",e,t,Fe,-n,-i,o),Be("f2",e,t,Fe,n,-i,o),Be("f3",e,t,Fe,-n,i,o),Be("f4",e,t,Fe,n,i,o),Be("u1",e,t,Fe,n*.7,i*1.1,r),Be("u2",e,t,Fe,-n*.7,i*1.1,r),Be("u3",e,t,Fe,0,i*2,r),Be("cf1",e,t,Fe,-n,0,o),Be("cf2",e,t,Fe,n,0,o),Be("cf3",e,t,Fe,0,-i,o),Be("cf4",e,t,Fe,0,i,o),Be("cn1",e,t,Fe,-n,0,r),Be("cn2",e,t,Fe,n,0,r),Be("cn3",e,t,Fe,0,-i,r),Be("cn4",e,t,Fe,0,i,r),t.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Be(s,t,e,n,i,r,o){Uc.set(i,r,o).unproject(n);let a=t[s];if(a!==void 0){let l=e.getAttribute("position");for(let c=0,h=a.length;c<h;c++)l.setXYZ(a[c],Uc.x,Uc.y,Uc.z)}}var Fc=new Te,Oh=class extends Ln{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new ie;r.setIndex(new pe(n,1)),r.setAttribute("position",new pe(i,3)),super(r,new tn({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Fc.setFromObject(this.object),Fc.isEmpty())return;let t=Fc.min,e=Fc.max,n=this.geometry.attributes.position,i=n.array;i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=t.x,i[4]=e.y,i[5]=e.z,i[6]=t.x,i[7]=t.y,i[8]=e.z,i[9]=e.x,i[10]=t.y,i[11]=e.z,i[12]=e.x,i[13]=e.y,i[14]=t.z,i[15]=t.x,i[16]=e.y,i[17]=t.z,i[18]=t.x,i[19]=t.y,i[20]=t.z,i[21]=e.x,i[22]=t.y,i[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Bh=class extends Ln{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new ie;r.setIndex(new pe(n,1)),r.setAttribute("position",new Ht(i,3)),super(r,new tn({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},kh=class extends Kn{constructor(t,e=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new ie;o.setAttribute("position",new Ht(r,3)),o.computeBoundingSphere(),super(o,new tn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new ie;l.setAttribute("position",new Ht(a,3)),l.computeBoundingSphere(),this.add(new se(l,new De({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},dm=new U,Oc,pd,zh=class extends _e{constructor(t=new U(0,0,1),e=new U(0,0,0),n=1,i=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",Oc===void 0&&(Oc=new ie,Oc.setAttribute("position",new Ht([0,0,0,0,1,0],3)),pd=new $r(.5,1,5,1),pd.translate(0,-.5,0)),this.position.copy(e),this.line=new Kn(Oc,new tn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new se(pd,new De({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,o)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{dm.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(dm,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Hh=class extends Ln{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new ie;i.setAttribute("position",new Ht(e,3)),i.setAttribute("color",new Ht(n,3));let r=new tn({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(t,e,n){let i=new Lt,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Gh=class{constructor(){this.type="ShapePath",this.color=new Lt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new ns,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,o){return this.currentPath.bezierCurveTo(t,e,n,i,r,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,d=c.length;for(let u=0,f=d-1;u<d;f=u++){let p=c[u],_=c[f];p.y>l.y!=_.y>l.y&&l.x<(_.x-p.x)*(l.y-p.y)/(_.y-p.y)+p.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new ct);if(t(h,l))return h;let d=h.y,u=[],f=l.length;for(let p=0;p<f;p++){let _=l[p],m=l[(p+1)%f];if(_.y>d!=m.y>d){let x=_.x+(d-_.y)*(m.x-_.x)/(m.y-_.y);u.push(x)}}return u.length>1&&(u.sort((p,_)=>p-_),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(It('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=On.area(c);if(h===0)continue;let d=new tl;for(let u=0;u<c.length;u++)d.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:e(c,d),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let d=l-1;d>=0;d--){let u=r[d];if(u.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}i(c.winding)===i(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let o=[],a=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new is;c.curves=l.subPath.curves,o.push(c),a.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=a.get(l.container);if(!c)continue;let h=new ns;h.curves=l.subPath.curves,c.holes.push(h)}return o}},Vh=class extends Tn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function F_(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function O_(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function B_(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function gu(s,t,e,n){let i=k_(n);switch(e){case lu:return s*t;case ol:return s*t/i.components*i.byteLength;case xo:return s*t/i.components*i.byteLength;case Di:return s*t*2/i.components*i.byteLength;case al:return s*t*2/i.components*i.byteLength;case cu:return s*t*3/i.components*i.byteLength;case yn:return s*t*4/i.components*i.byteLength;case ll:return s*t*4/i.components*i.byteLength;case _o:case vo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case yo:case Mo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case hl:case dl:return Math.max(s,16)*Math.max(t,8)/4;case cl:case ul:return Math.max(s,8)*Math.max(t,8)/2;case fl:case pl:case gl:case xl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ml:case bo:case _l:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case bl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case El:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case wl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Al:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Il:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ll:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Dl:case Nl:case Ul:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Fl:case Ol:return Math.ceil(s/4)*Math.ceil(t/4)*8;case So:case Bl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function k_(s){switch(s){case bn:case su:return{byteLength:1,components:1};case er:case ru:case Rn:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case Nn:case il:case mn:return{byteLength:4,components:1};case ou:case au:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var Wh=class{static contain(t,e){return F_(t,e)}static cover(t,e){return O_(t,e)}static fill(t){return B_(t)}static getByteLength(t,e,n,i){return gu(t,e,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function V0(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function z_(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],_=d[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let _=d[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var H_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,G_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,V_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,q_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Y_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,J_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Q_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,j_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,tv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ev=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ov=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,hv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,uv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,dv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gv="gl_FragColor = linearToOutputTexel( gl_FragColor );",xv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_v=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,vv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Mv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Sv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ev=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Av=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Rv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Iv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Lv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Dv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ov=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Bv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,kv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,zv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Hv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Vv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$v=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Jv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ty=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ey=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ny=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,iy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ry=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,oy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ay=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ly=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cy=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,hy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,py=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,my=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,gy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_y=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,My=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,by=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Sy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ey=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,wy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ty=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ay=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ry=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cy=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Py=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Iy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ly=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ny=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Uy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,By=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ky=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$y=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,qy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Yy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Zy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ky=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,eM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,iM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,rM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,oM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,aM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,lM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,uM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,mM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_M=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,le={alphahash_fragment:H_,alphahash_pars_fragment:G_,alphamap_fragment:V_,alphamap_pars_fragment:W_,alphatest_fragment:X_,alphatest_pars_fragment:$_,aomap_fragment:q_,aomap_pars_fragment:Y_,batching_pars_vertex:Z_,batching_vertex:J_,begin_vertex:K_,beginnormal_vertex:Q_,bsdfs:j_,iridescence_fragment:tv,bumpmap_pars_fragment:ev,clipping_planes_fragment:nv,clipping_planes_pars_fragment:iv,clipping_planes_pars_vertex:sv,clipping_planes_vertex:rv,color_fragment:ov,color_pars_fragment:av,color_pars_vertex:lv,color_vertex:cv,common:hv,defaultnormal_vertex:uv,displacementmap_pars_vertex:dv,displacementmap_vertex:fv,emissivemap_fragment:pv,emissivemap_pars_fragment:mv,colorspace_fragment:gv,colorspace_pars_fragment:xv,envmap_fragment:_v,envmap_common_pars_fragment:vv,envmap_pars_fragment:yv,envmap_pars_vertex:Mv,envmap_physical_pars_fragment:Lv,envmap_vertex:bv,fog_vertex:Sv,fog_pars_vertex:Ev,fog_fragment:wv,fog_pars_fragment:Tv,gradientmap_pars_fragment:Av,lightmap_pars_fragment:Rv,lights_lambert_fragment:Cv,lights_lambert_pars_fragment:Pv,lights_pars_begin:Iv,lights_toon_fragment:Dv,lights_toon_pars_fragment:Nv,lights_phong_fragment:Uv,lights_phong_pars_fragment:Fv,lights_physical_fragment:Ov,lights_physical_pars_fragment:Bv,lights_fragment_begin:kv,lights_fragment_maps:zv,lights_fragment_end:Hv,lightprobes_pars_fragment:Gv,logdepthbuf_fragment:Vv,logdepthbuf_pars_fragment:Wv,logdepthbuf_pars_vertex:Xv,logdepthbuf_vertex:$v,map_fragment:qv,map_pars_fragment:Yv,map_particle_fragment:Zv,map_particle_pars_fragment:Jv,metalnessmap_fragment:Kv,metalnessmap_pars_fragment:Qv,morphinstance_vertex:jv,morphcolor_vertex:ty,morphnormal_vertex:ey,morphtarget_pars_vertex:ny,morphtarget_vertex:iy,normal_fragment_begin:sy,normal_fragment_maps:ry,normal_pars_fragment:oy,normal_pars_vertex:ay,normal_vertex:ly,normalmap_pars_fragment:cy,clearcoat_normal_fragment_begin:hy,clearcoat_normal_fragment_maps:uy,clearcoat_pars_fragment:dy,iridescence_pars_fragment:fy,opaque_fragment:py,packing:my,premultiplied_alpha_fragment:gy,project_vertex:xy,dithering_fragment:_y,dithering_pars_fragment:vy,roughnessmap_fragment:yy,roughnessmap_pars_fragment:My,shadowmap_pars_fragment:by,shadowmap_pars_vertex:Sy,shadowmap_vertex:Ey,shadowmask_pars_fragment:wy,skinbase_vertex:Ty,skinning_pars_vertex:Ay,skinning_vertex:Ry,skinnormal_vertex:Cy,specularmap_fragment:Py,specularmap_pars_fragment:Iy,tonemapping_fragment:Ly,tonemapping_pars_fragment:Dy,transmission_fragment:Ny,transmission_pars_fragment:Uy,uv_pars_fragment:Fy,uv_pars_vertex:Oy,uv_vertex:By,worldpos_vertex:ky,background_vert:zy,background_frag:Hy,backgroundCube_vert:Gy,backgroundCube_frag:Vy,cube_vert:Wy,cube_frag:Xy,depth_vert:$y,depth_frag:qy,distance_vert:Yy,distance_frag:Zy,equirect_vert:Jy,equirect_frag:Ky,linedashed_vert:Qy,linedashed_frag:jy,meshbasic_vert:tM,meshbasic_frag:eM,meshlambert_vert:nM,meshlambert_frag:iM,meshmatcap_vert:sM,meshmatcap_frag:rM,meshnormal_vert:oM,meshnormal_frag:aM,meshphong_vert:lM,meshphong_frag:cM,meshphysical_vert:hM,meshphysical_frag:uM,meshtoon_vert:dM,meshtoon_frag:fM,points_vert:pM,points_frag:mM,shadow_vert:gM,shadow_frag:xM,sprite_vert:_M,sprite_frag:vM},Nt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},ti={basic:{uniforms:gn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:gn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:gn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:gn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:gn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:gn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:gn([Nt.points,Nt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:gn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:gn([Nt.common,Nt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:gn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:gn([Nt.sprite,Nt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:gn([Nt.common,Nt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:gn([Nt.lights,Nt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};ti.physical={uniforms:gn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var xu={r:0,b:0,g:0},yM=new Qt,W0=new ne;W0.set(-1,0,0,0,1,0,0,0,1);function MM(s,t,e,n,i,r){let o=new Lt(0),a=i===!0?0:1,l,c,h=null,d=0,u=null;function f(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){let E=b.backgroundBlurriness>0;w=t.get(w,E)}return w}function p(b){let w=!1,E=f(b);E===null?m(o,a):E&&E.isColor&&(m(E,1),w=!0);let L=s.xr.getEnvironmentBlendMode();L==="additive"?e.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(b,w){let E=f(w);E&&E.isCubeTexture?(c===void 0&&(c=new se(new ts(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:nr(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(L,R,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yM.makeRotationFromEuler(w.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(W0),c.material.toneMapped=ue.getTransfer(E.colorSpace)!==ye,(h!==E||d!==E.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=E,d=E.version,u=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new se(new Qn(2,2),new rn({name:"BackgroundMaterial",uniforms:nr(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ue.getTransfer(E.colorSpace)!==ye,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||d!==E.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=E,d=E.version,u=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,w){b.getRGB(xu,ff(s)),e.buffers.color.setClear(xu.r,xu.g,xu.b,w,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,w=1){o.set(b),a=w,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,m(o,a)},render:p,addToRenderList:_,dispose:x}}function bM(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,o=!1;function a(S,A,P,C,F){let O=!1,B=d(S,C,P,A);r!==B&&(r=B,c(r.object)),O=f(S,C,P,F),O&&p(S,C,P,F),F!==null&&t.update(F,s.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,E(S,A,P,C),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function d(S,A,P,C){let F=C.wireframe===!0,O=n[A.id];O===void 0&&(O={},n[A.id]=O);let B=S.isInstancedMesh===!0?S.id:0,V=O[B];V===void 0&&(V={},O[B]=V);let N=V[P.id];N===void 0&&(N={},V[P.id]=N);let H=N[F];return H===void 0&&(H=u(l()),N[F]=H),H}function u(S){let A=[],P=[],C=[];for(let F=0;F<e;F++)A[F]=0,P[F]=0,C[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:P,attributeDivisors:C,object:S,attributes:{},index:null}}function f(S,A,P,C){let F=r.attributes,O=A.attributes,B=0,V=P.getAttributes();for(let N in V)if(V[N].location>=0){let $=F[N],at=O[N];if(at===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(at=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(at=S.instanceColor)),$===void 0||$.attribute!==at||at&&$.data!==at.data)return!0;B++}return r.attributesNum!==B||r.index!==C}function p(S,A,P,C){let F={},O=A.attributes,B=0,V=P.getAttributes();for(let N in V)if(V[N].location>=0){let $=O[N];$===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&($=S.instanceColor));let at={};at.attribute=$,$&&$.data&&(at.data=$.data),F[N]=at,B++}r.attributes=F,r.attributesNum=B,r.index=C}function _(){let S=r.newAttributes;for(let A=0,P=S.length;A<P;A++)S[A]=0}function m(S){x(S,0)}function x(S,A){let P=r.newAttributes,C=r.enabledAttributes,F=r.attributeDivisors;P[S]=1,C[S]===0&&(s.enableVertexAttribArray(S),C[S]=1),F[S]!==A&&(s.vertexAttribDivisor(S,A),F[S]=A)}function b(){let S=r.newAttributes,A=r.enabledAttributes;for(let P=0,C=A.length;P<C;P++)A[P]!==S[P]&&(s.disableVertexAttribArray(P),A[P]=0)}function w(S,A,P,C,F,O,B){B===!0?s.vertexAttribIPointer(S,A,P,F,O):s.vertexAttribPointer(S,A,P,C,F,O)}function E(S,A,P,C){_();let F=C.attributes,O=P.getAttributes(),B=A.defaultAttributeValues;for(let V in O){let N=O[V];if(N.location>=0){let H=F[V];if(H===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(H=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(H=S.instanceColor)),H!==void 0){let $=H.normalized,at=H.itemSize,yt=t.get(H);if(yt===void 0)continue;let Y=yt.buffer,ut=yt.type,_t=yt.bytesPerElement,Ft=ut===s.INT||ut===s.UNSIGNED_INT||H.gpuType===il;if(H.isInterleavedBufferAttribute){let ht=H.data,Z=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,K=H.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let pt=0;pt<N.locationSize;pt++)x(N.location+pt,ht.meshPerAttribute);S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let pt=0;pt<N.locationSize;pt++)m(N.location+pt);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let pt=0;pt<N.locationSize;pt++)w(N.location+pt,at/N.locationSize,ut,$,Z*_t,(K+at/N.locationSize*pt)*_t,Ft)}else{if(H.isInstancedBufferAttribute){for(let ht=0;ht<N.locationSize;ht++)x(N.location+ht,H.meshPerAttribute);S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ht=0;ht<N.locationSize;ht++)m(N.location+ht);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let ht=0;ht<N.locationSize;ht++)w(N.location+ht,at/N.locationSize,ut,$,at*_t,at/N.locationSize*ht*_t,Ft)}}else if(B!==void 0){let $=B[V];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(N.location,$);break;case 3:s.vertexAttrib3fv(N.location,$);break;case 4:s.vertexAttrib4fv(N.location,$);break;default:s.vertexAttrib1fv(N.location,$)}}}}b()}function L(){v();for(let S in n){let A=n[S];for(let P in A){let C=A[P];for(let F in C){let O=C[F];for(let B in O)h(O[B].object),delete O[B];delete C[F]}}delete n[S]}}function R(S){if(n[S.id]===void 0)return;let A=n[S.id];for(let P in A){let C=A[P];for(let F in C){let O=C[F];for(let B in O)h(O[B].object),delete O[B];delete C[F]}}delete n[S.id]}function g(S){for(let A in n){let P=n[A];for(let C in P){let F=P[C];if(F[S.id]===void 0)continue;let O=F[S.id];for(let B in O)h(O[B].object),delete O[B];delete F[S.id]}}}function M(S){for(let A in n){let P=n[A],C=S.isInstancedMesh===!0?S.id:0,F=P[C];if(F!==void 0){for(let O in F){let B=F[O];for(let V in B)h(B[V].object),delete B[V];delete F[O]}delete P[C],Object.keys(P).length===0&&delete n[A]}}}function v(){y(),o=!0,r!==i&&(r=i,c(r.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:v,resetDefaultState:y,dispose:L,releaseStatesOfGeometry:R,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function SM(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function EM(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(g){return!(g!==yn&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let M=g===Rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==bn&&g!==mn&&!M&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(It("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&It("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),E=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=s.getParameter(s.MAX_SAMPLES),R=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:E,maxSamples:L,samples:R}}function wM(s){let t=this,e=null,n=0,i=!1,r=!1,o=new pn,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,x=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,w=b*4,E=x.clippingState||null;l.value=E,E=h(p,u,w,f);for(let L=0;L!==w;++L)E[L]=e[L];x.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let x=f+_*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<x)&&(m=new Float32Array(x));for(let w=0,E=f;w!==_;++w,E+=4)o.copy(d[w]).applyMatrix4(b,a),o.normal.toArray(m,E),m[E+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var wo=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Qi(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new ts(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:ls});r.uniforms.tEquirect.value=e;let o=new se(i,r),a=e.minFilter;return e.minFilter===Gn&&(e.minFilter=Ie),new Ks(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},b0=256,TM=3,AM=20,X0=256,$0=16,RM=3,CM=new U,PM=new Lt,ir=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ks(1,10,null),this._boxMesh=new se(new ts(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=CM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(PM));let m=new Ks(n,i,h);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=w0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=E0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(b0,uf(t))}_fromTexture(t,e){t.mapping===ui||t.mapping===hs?this._setSize(t.image.length===0?b0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=S0(t,!1,!1),n=Math.log2(t)-TM;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=S0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ui||t.mapping===hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=w0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=E0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=IM(),this._integrationMaterial=LM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/$0);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-RM)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(X0*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=DM());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function S0(s,t,e){return new wo(s,{minFilter:Gn,generateMipmaps:t,type:Rn,colorSpace:Nr,depthBuffer:e})}function Wl(s,t,e){return new rn({name:s,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:He,blending:ls,depthTest:!1,depthWrite:!1})}function IM(){return Wl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${X0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function LM(){return Wl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function DM(){return Wl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${AM}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function E0(){return Wl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function w0(){return Wl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function NM(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===po||f===mo)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new wo(p.height);return _.fromEquirectangularTexture(s,u),t.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===po||f===mo,_=f===ui||f===hs;if(p||_){let m=e.get(u),x=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new ir(s)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let b=u.image;return p&&b&&b.height>0||_&&b&&l(b)?(n===null&&(n=new ir(s)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===po?u.mapping=ui:f===mo&&(u.mapping=hs),u}function l(u){let f=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function UM(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&si("WebGLRenderer: "+n+" extension not supported."),i}}}function FM(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return i[_.id]!==void 0||(_.addEventListener("dispose",a),i[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],s.ARRAY_BUFFER)}function d(p){let _=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let b=_!==null?_.array.length:m.array.length/3-1,w=m.count>=65535?zr:kr,E=new w(Math.ceil(b/3)*6,1),L=E.array;if(_!==null){let g=_.array;x=_.version;for(let M=0,v=0;M<b;M+=3){let y=g[M+0],S=g[M+1],A=g[M+2];L[v++]=y,L[v++]=S,L[v++]=S,L[v++]=A,L[v++]=A,L[v++]=y}}else{x=m.version;for(let g=0,M=0;g<b;g+=3){let v=g+0,y=g+1,S=g+2;L[M++]=v,L[M++]=y,L[M++]=y,L[M++]=S,L[M++]=S,L[M++]=v}}E.version=x;let R=r.get(p);R&&t.remove(R),r.set(p,E)}function u(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in i){let _=i[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function OM(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*o,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=u[m];e.update(_,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function BM(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:qt("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function kM(s,t,e){let n=new WeakMap,i=new xe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let v=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",v)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),_===!0&&(w=3);let E=a.attributes.position.count*w,L=1;E>t.maxTextureSize&&(L=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let R=new Float32Array(E*L*4*d),g=new Ls(R,E,L,d);g.type=mn,g.needsUpdate=!0;let M=w*4;for(let y=0;y<d;y++){let S=m[y],A=x[y],P=b[y],C=E*L*4*y;for(let F=0;F<S.count;F++){let O=F*M;f===!0&&(i.fromBufferAttribute(S,F),R[C+O+0]=i.x,R[C+O+1]=i.y,R[C+O+2]=i.z,R[C+O+3]=0),p===!0&&(i.fromBufferAttribute(A,F),R[C+O+4]=i.x,R[C+O+5]=i.y,R[C+O+6]=i.z,R[C+O+7]=0),_===!0&&(i.fromBufferAttribute(P,F),R[C+O+8]=i.x,R[C+O+9]=i.y,R[C+O+10]=i.z,R[C+O+11]=P.itemSize===4?i.w:1)}}u={count:d,texture:g,size:new ct(E,L)},n.set(a,u),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function zM(s,t,e,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var HM={[Kh]:"LINEAR_TONE_MAPPING",[Qh]:"REINHARD_TONE_MAPPING",[jh]:"CINEON_TONE_MAPPING",[tu]:"ACES_FILMIC_TONE_MAPPING",[nu]:"AGX_TONE_MAPPING",[fo]:"NEUTRAL_TONE_MAPPING",[eu]:"CUSTOM_TONE_MAPPING"};function GM(s,t,e,n,i,r){let o=new je(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ie;h.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ht([0,2,0,0,2,0],2));let d=new jr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new se(h,d),f=new Ii(-1,1,1,-1,0,1),p=null,_=null,m=!1,x,b=null,w=[],E=!1;this.setSize=function(L,R){o.setSize(L,R),a!==null&&a.setSize(L,R),l!==null&&l.setSize(L,R);for(let g=0;g<w.length;g++){let M=w[g];M.setSize&&M.setSize(L,R)}},this.setEffects=function(L){w=L,E=w.length>0&&w[0].isRenderPass===!0;let R=o.width,g=o.height;w.length>0&&a===null&&(a=new je(R,g,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new je(R,g,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let M=i===!0&&w.some(v=>v.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new kn(R,g),r===!0&&(c.format=di,c.type=us)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let v=0;v<w.length;v++){let y=w[v];y.setSize&&y.setSize(R,g),M&&y.needsDepthTexture===!0&&y.setDepthTexture&&y.setDepthTexture(c)}},this.begin=function(L,R){if(m||L.toneMapping===Dn&&w.length===0)return!1;if(b=R,R!==null){let g=R.width,M=R.height;(o.width!==g||o.height!==M)&&this.setSize(g,M)}return E===!1&&L.setRenderTarget(o),x=L.toneMapping,L.toneMapping=Dn,!0},this.hasRenderPass=function(){return E},this.end=function(L,R){L.toneMapping=x,m=!0;let g=o,M=a;for(let v=0;v<w.length;v++){let y=w[v];y.enabled!==!1&&(y.render(L,M,g,R),y.needsSwap!==!1&&(g=M,M=M===a?l:a))}if(p!==L.outputColorSpace||_!==L.toneMapping){p=L.outputColorSpace,_=L.toneMapping,d.defines={},ue.getTransfer(p)===ye&&(d.defines.SRGB_TRANSFER="");let v=HM[_];v&&(d.defines[v]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,L.setRenderTarget(b),L.render(u,f),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var q0=new Oe,Y0=new kn(1,1),Z0=new Wr(1),J0=new Ls,K0=new Ds,Q0=new Qi,T0=[],A0=[],R0=new Float32Array(16),C0=new Float32Array(9),P0=new Float32Array(4);function To(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=T0[i];if(r===void 0&&(r=new Float32Array(i),T0[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function qe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ye(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function vu(s,t){let e=A0[t];e===void 0&&(e=new Int32Array(t),A0[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function VM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function WM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2fv(this.addr,t),Ye(e,t)}}function XM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;s.uniform3fv(this.addr,t),Ye(e,t)}}function $M(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4fv(this.addr,t),Ye(e,t)}}function qM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;P0.set(n),s.uniformMatrix2fv(this.addr,!1,P0),Ye(e,n)}}function YM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;C0.set(n),s.uniformMatrix3fv(this.addr,!1,C0),Ye(e,n)}}function ZM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;R0.set(n),s.uniformMatrix4fv(this.addr,!1,R0),Ye(e,n)}}function JM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function KM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2iv(this.addr,t),Ye(e,t)}}function QM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;s.uniform3iv(this.addr,t),Ye(e,t)}}function jM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4iv(this.addr,t),Ye(e,t)}}function tb(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function eb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2uiv(this.addr,t),Ye(e,t)}}function nb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;s.uniform3uiv(this.addr,t),Ye(e,t)}}function ib(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4uiv(this.addr,t),Ye(e,t)}}function yu(s){return s.version===0&&(s.compareFunction=fu,s.needsUpdate=!0),s}function sb(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=yu(Y0):r=q0,e.setTexture2D(t||r,i)}function rb(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||K0,i)}function ob(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=yu(Z0):r=Q0,e.setTextureCube(t||r,i)}function ab(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||J0,i)}function lb(s){switch(s){case 5126:return VM;case 35664:return WM;case 35665:return XM;case 35666:return $M;case 35674:return qM;case 35675:return YM;case 35676:return ZM;case 5124:case 35670:return JM;case 35667:case 35671:return KM;case 35668:case 35672:return QM;case 35669:case 35673:return jM;case 5125:return tb;case 36294:return eb;case 36295:return nb;case 36296:return ib;case 35678:case 36198:case 36298:case 36306:case 35682:return sb;case 35679:case 36299:case 36307:return rb;case 35680:case 36300:case 36308:case 36293:return ob;case 36289:case 36303:case 36311:case 36292:return ab}}function cb(s,t){s.uniform1fv(this.addr,t)}function hb(s,t){let e=To(t,this.size,2);s.uniform2fv(this.addr,e)}function ub(s,t){let e=To(t,this.size,3);s.uniform3fv(this.addr,e)}function db(s,t){let e=To(t,this.size,4);s.uniform4fv(this.addr,e)}function fb(s,t){let e=To(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function pb(s,t){let e=To(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function mb(s,t){let e=To(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function gb(s,t){s.uniform1iv(this.addr,t)}function xb(s,t){s.uniform2iv(this.addr,t)}function _b(s,t){s.uniform3iv(this.addr,t)}function vb(s,t){s.uniform4iv(this.addr,t)}function yb(s,t){s.uniform1uiv(this.addr,t)}function Mb(s,t){s.uniform2uiv(this.addr,t)}function bb(s,t){s.uniform3uiv(this.addr,t)}function Sb(s,t){s.uniform4uiv(this.addr,t)}function Eb(s,t,e){let n=this.cache,i=t.length,r=vu(e,i);qe(n,r)||(s.uniform1iv(this.addr,r),Ye(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=yu(Y0):o=q0;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function wb(s,t,e){let n=this.cache,i=t.length,r=vu(e,i);qe(n,r)||(s.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||K0,r[o])}function Tb(s,t,e){let n=this.cache,i=t.length,r=vu(e,i);qe(n,r)||(s.uniform1iv(this.addr,r),Ye(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=yu(Z0):o=Q0;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function Ab(s,t,e){let n=this.cache,i=t.length,r=vu(e,i);qe(n,r)||(s.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||J0,r[o])}function Rb(s){switch(s){case 5126:return cb;case 35664:return hb;case 35665:return ub;case 35666:return db;case 35674:return fb;case 35675:return pb;case 35676:return mb;case 5124:case 35670:return gb;case 35667:case 35671:return xb;case 35668:case 35672:return _b;case 35669:case 35673:return vb;case 5125:return yb;case 36294:return Mb;case 36295:return bb;case 36296:return Sb;case 35678:case 36198:case 36298:case 36306:case 35682:return Eb;case 35679:case 36299:case 36307:return wb;case 35680:case 36300:case 36308:case 36293:return Tb;case 36289:case 36303:case 36311:case 36292:return Ab}}var wf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=lb(e.type)}},Tf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rb(e.type)}},Af=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Sf=/(\w+)(\])?(\[|\.)?/g;function I0(s,t){s.seq.push(t),s.map[t.id]=t}function Cb(s,t,e){let n=s.name,i=n.length;for(Sf.lastIndex=0;;){let r=Sf.exec(n),o=Sf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){I0(e,c===void 0?new wf(a,s,t):new Tf(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new Af(a),I0(e,d)),e=d}}}var Eo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Cb(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function L0(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Pb=37297,Ib=0;function Lb(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var D0=new ne;function Db(s){ue._getMatrix(D0,ue.workingColorSpace,s);let t=`mat3( ${D0.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(s)){case Ur:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function N0(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Lb(s.getShaderSource(t),a)}else return r}function Nb(s,t){let e=Db(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ub={[Kh]:"Linear",[Qh]:"Reinhard",[jh]:"Cineon",[tu]:"ACESFilmic",[nu]:"AgX",[fo]:"Neutral",[eu]:"Custom"};function Fb(s,t){let e=Ub[t];return e===void 0?(It("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _u=new U;function Ob(){ue.getLuminanceCoefficients(_u);let s=_u.x.toFixed(4),t=_u.y.toFixed(4),e=_u.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gl).join(`
`)}function kb(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function zb(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Gl(s){return s!==""}function U0(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function F0(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rf(s){return s.replace(Hb,Gb)}function Gb(s,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Rf(e)}var Vb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function O0(s){return s.replace(Vb,Wb)}function Wb(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function B0(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Xb={[co]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};function $b(s){return Xb[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var qb={[hs]:"ENVMAP_MODE_REFRACTION"};function Yb(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":qb[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Zb={[uo]:"ENVMAP_BLENDING_MULTIPLY",[Yd]:"ENVMAP_BLENDING_MIX",[Zd]:"ENVMAP_BLENDING_ADD"};function Jb(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Zb[s.combine]||"ENVMAP_BLENDING_NONE"}function Kb(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=$b(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Yb(e),d=Jb(e),u=Bb(e),f=kb(r),p=i.createProgram(),_,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Gl).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Gl).join(`
`),m.length>0&&(m+=`
`)):(_=[B0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gl).join(`
`),m=[B0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Dn?"#define TONE_MAPPING":"",e.toneMapping!==Dn?le.tonemapping_pars_fragment:"",e.toneMapping!==Dn?Fb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,Nb("linearToOutputTexel",e.outputColorSpace),Ob(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gl).join(`
`)),o=Rf(o),o=U0(o,e),o=F0(o,e),a=Rf(a),a=U0(a,e),a=F0(a,e),o=O0(o),a=O0(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=x+_+o,w=x+m+a,E=L0(i,i.VERTEX_SHADER,b),L=L0(i,i.FRAGMENT_SHADER,w);i.attachShader(p,E),i.attachShader(p,L),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function R(y){if(s.debug.checkShaderErrors){let S=i.getProgramInfoLog(p)||"",A=i.getShaderInfoLog(E)||"",P=i.getShaderInfoLog(L)||"",C=S.trim(),F=A.trim(),O=P.trim(),B=!0,V=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,E,L);else{let N=N0(i,E,"vertex"),H=N0(i,L,"fragment");qt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+C+`
`+N+`
`+H)}else C!==""?It("WebGLProgram: Program Info Log:",C):(F===""||O==="")&&(V=!1);V&&(y.diagnostics={runnable:B,programLog:C,vertexShader:{log:F,prefix:_},fragmentShader:{log:O,prefix:m}})}i.deleteShader(E),i.deleteShader(L),g=new Eo(i,p),M=zb(i,p)}let g;this.getUniforms=function(){return g===void 0&&R(this),g};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(p,Pb)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ib++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=L,this}var Qb=0,Cf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Pf(t),e.set(t,n)),n}},Pf=class{constructor(t){this.id=Qb++,this.code=t,this.usedTimes=0}};function jb(s){return s===Di||s===bo||s===So}function tS(s,t,e,n,i,r){let o=new Ns,a=new Cf,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,M,v,y,S,A){let P=y.fog,C=S.geometry,F=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?y.environment:null,O=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,B=t.get(g.envMap||F,O),V=u[g.type],N=n.precision;g.precision!==null&&(N=n.getMaxPrecision(g.precision),N!==g.precision&&It("WebGLProgram.getParameters:",g.precision,"not supported, using",N,"instead."));let H=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,$=H!==void 0?H.length:0,at=0;C.morphAttributes.position!==void 0&&(at=1),C.morphAttributes.normal!==void 0&&(at=2),C.morphAttributes.color!==void 0&&(at=3);let yt,Y,ut,_t;if(V){let Ut=ti[V];yt=Ut.vertexShader,Y=Ut.fragmentShader}else{yt=g.vertexShader,Y=g.fragmentShader;let Ut=a.getVertexShaderStage(g),Ee=a.getFragmentShaderStage(g);a.update(g,Ut,Ee),ut=Ut.id,_t=Ee.id}let Ft=s.getRenderTarget(),ht=s.state.buffers.depth.getReversed(),Z=S.isInstancedMesh===!0,K=S.isBatchedMesh===!0,pt=!!g.map,Et=!!g.matcap,Bt=!!B,tt=Bt&&B.isPMREMTexture===!0,Mt=!!g.aoMap,mt=!!g.lightMap,dt=!!g.bumpMap&&g.wireframe===!1,ft=!!g.normalMap,kt=!!g.displacementMap,Dt=!!g.emissiveMap,Zt=!!g.metalnessMap,Kt=!!g.roughnessMap,ee=g.anisotropy>0,z=g.clearcoat>0,Ae=g.diffuseRoughness>0,oe=g.dispersion>0,Se=g.retroreflectivity>0,X=g.iridescence>0,vt=g.sheen>0,nt=g.transmission>0,gt=ee&&!!g.anisotropyMap,D=z&&!!g.clearcoatMap,T=z&&!!g.clearcoatNormalMap,W=z&&!!g.clearcoatRoughnessMap,st=Ae&&!!g.diffuseRoughnessMap,q=X&&!!g.iridescenceMap,xt=X&&!!g.iridescenceThicknessMap,bt=vt&&!!g.sheenColorMap,et=vt&&!!g.sheenRoughnessMap,rt=!!g.specularMap,Tt=!!g.specularColorMap,k=!!g.specularIntensityMap,ot=nt&&!!g.transmissionMap,it=nt&&!!g.thicknessMap,Rt=!!g.gradientMap,wt=!!g.alphaMap,At=g.alphaTest>0,Yt=!!g.alphaHash,ce=!!g.extensions,St=Dn;g.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(St=s.toneMapping);let Jt=tt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,ae={shaderID:V,shaderType:g.type,shaderName:g.name,vertexShader:yt,fragmentShader:Y,defines:g.defines,customVertexShaderID:ut,customFragmentShaderID:_t,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:N,batching:K,batchingColor:K&&S._colorsTexture!==null,instancing:Z,instancingColor:Z&&S.instanceColor!==null,instancingMorph:Z&&S.morphTexture!==null,outputColorSpace:Ft===null?s.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:pt,matcap:Et,envMap:Bt,envMapMode:Bt&&B.mapping,envMapPMREM:tt,envMapMaxLod:tt?Jt.length-1:null,envMapSize:tt?Jt[0].width:null,aoMap:Mt,lightMap:mt,bumpMap:dt,normalMap:ft,displacementMap:kt,emissiveMap:Dt,normalMapObjectSpace:ft&&g.normalMapType===ef,normalMapTangentSpace:ft&&g.normalMapType===fi,packedNormalMap:ft&&g.normalMapType===fi&&jb(g.normalMap.format),metalnessMap:Zt,roughnessMap:Kt,anisotropy:ee,anisotropyMap:gt,clearcoat:z,clearcoatMap:D,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:Ae,diffuseRoughnessMap:st,dispersion:oe,retroreflection:Se,iridescence:X,iridescenceMap:q,iridescenceThicknessMap:xt,sheen:vt,sheenColorMap:bt,sheenRoughnessMap:et,specularMap:rt,specularColorMap:Tt,specularIntensityMap:k,transmission:nt,transmissionMap:ot,thicknessMap:it,gradientMap:Rt,opaque:g.transparent===!1&&g.blending===js&&g.alphaToCoverage===!1,alphaMap:wt,alphaTest:At,alphaHash:Yt,combine:g.combine,mapUv:pt&&f(g.map.channel),aoMapUv:Mt&&f(g.aoMap.channel),lightMapUv:mt&&f(g.lightMap.channel),bumpMapUv:dt&&f(g.bumpMap.channel),normalMapUv:ft&&f(g.normalMap.channel),displacementMapUv:kt&&f(g.displacementMap.channel),emissiveMapUv:Dt&&f(g.emissiveMap.channel),metalnessMapUv:Zt&&f(g.metalnessMap.channel),roughnessMapUv:Kt&&f(g.roughnessMap.channel),anisotropyMapUv:gt&&f(g.anisotropyMap.channel),clearcoatMapUv:D&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:q&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:et&&f(g.sheenRoughnessMap.channel),specularMapUv:rt&&f(g.specularMap.channel),specularColorMapUv:Tt&&f(g.specularColorMap.channel),specularIntensityMapUv:k&&f(g.specularIntensityMap.channel),transmissionMapUv:ot&&f(g.transmissionMap.channel),thicknessMapUv:it&&f(g.thicknessMap.channel),alphaMapUv:wt&&f(g.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ft||ee),vertexNormals:!!C.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!C.attributes.uv&&(pt||wt),fog:!!P,useFog:g.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||C.attributes.normal===void 0&&ft===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ht,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:at,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:A.filter(Ut=>Ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:s.shadowMap.enabled&&v.length>0,shadowMapType:s.shadowMap.type,toneMapping:St,decodeVideoTexture:pt&&g.map.isVideoTexture===!0&&ue.getTransfer(g.map.colorSpace)===ye,decodeVideoTextureEmissive:Dt&&g.emissiveMap.isVideoTexture===!0&&ue.getTransfer(g.emissiveMap.colorSpace)===ye,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===en,flipSided:g.side===He,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ce&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&g.extensions.multiDraw===!0||K)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ae.vertexUv1s=l.has(1),ae.vertexUv2s=l.has(2),ae.vertexUv3s=l.has(3),l.clear(),ae}function _(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let v in g.defines)M.push(v),M.push(g.defines[v]);return g.isRawShaderMaterial===!1&&(m(M,g),x(M,g),M.push(s.outputColorSpace)),M.push(g.customProgramCacheKey),M.join()}function m(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbes),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function x(g,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function b(g){let M=u[g.type],v;if(M){let y=ti[M];v=pf.clone(y.uniforms)}else v=g.uniforms;return v}function w(g,M){let v=h.get(M);return v!==void 0?++v.usedTimes:(v=new Kb(s,M,g,i),c.push(v),h.set(M,v)),v}function E(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function L(g){a.remove(g)}function R(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:b,acquireProgram:w,releaseProgram:E,releaseShaderCache:L,programs:c,dispose:R}}function eS(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function nS(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function k0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function z0(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,_,m,x){let b=s[t];return b===void 0?(b={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:x},s[t]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=p,b.materialVariant=o(u),b.groupOrder=_,b.renderOrder=u.renderOrder,b.z=m,b.group=x),t++,b}function l(u,f,p,_,m,x,b){b.reversedDepth===!0&&(m=-m);let w=a(u,f,p,_,m,x);p.transmission>0?n.push(w):p.transparent===!0?i.push(w):e.push(w)}function c(u,f,p,_,m,x){let b=a(u,f,p,_,m,x);p.transmission>0?n.unshift(b):p.transparent===!0?i.unshift(b):e.unshift(b)}function h(u,f){e.length>1&&e.sort(u||nS),n.length>1&&n.sort(f||k0),i.length>1&&i.sort(f||k0)}function d(){for(let u=t,f=s.length;u<f;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function iS(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new z0,s.set(n,[o])):i>=r.length?(o=new z0,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function sS(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Lt};break;case"SpotLight":e={position:new U,direction:new U,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function rS(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var oS=0;function aS(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function lS(s){let t=new sS,e=rS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let i=new U,r=new Qt,o=new Qt;function a(c){let h=0,d=0,u=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let f=0,p=0,_=0,m=0,x=0,b=0,w=0,E=0,L=0,R=0,g=0,M=0,v=0,y=0;c.sort(aS);for(let A=0,P=c.length;A<P;A++){let C=c[A],F=C.color,O=C.intensity,B=C.distance,V=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Di?V=C.shadow.map.texture:V=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=F.r*O,d+=F.g*O,u+=F.b*O;else if(C.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(C.sh.coefficients[N],O);y++}else if(C.isSunLight){let N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let H=C.shadow,$=e.get(C);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[p]=$,n.sunShadowMap[p]=V;let at=H.getViewportCount();for(let yt=0;yt<at;yt++)n.sunShadowMatrix[_+yt]=H.getMatrix(yt),n.sunShadowCascade[_+yt]=H._cascadeData[yt];_+=at,p++}n.sun[f]=N,f++}else if(C.isDirectionalLight){let N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let H=C.shadow,$=e.get(C);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=C.shadow.matrix,L++}n.directional[m]=N,m++}else if(C.isSpotLight){let N=t.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(F).multiplyScalar(O),N.distance=B,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,n.spot[b]=N;let H=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,H.updateMatrices(C),C.castShadow&&v++),n.spotLightMatrix[b]=H.matrix,C.castShadow){let $=e.get(C);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,n.spotShadow[b]=$,n.spotShadowMap[b]=V,g++}b++}else if(C.isRectAreaLight){let N=t.get(C);N.color.copy(F).multiplyScalar(O),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),n.rectArea[w]=N,w++}else if(C.isPointLight){let N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){let H=C.shadow,$=e.get(C);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,$.shadowCameraNear=H.camera.near,$.shadowCameraFar=H.camera.far,n.pointShadow[x]=$,n.pointShadowMap[x]=V,n.pointShadowMatrix[x]=C.shadow.matrix,R++}n.point[x]=N,x++}else if(C.isHemisphereLight){let N=t.get(C);N.skyColor.copy(C.color).multiplyScalar(O),N.groundColor.copy(C.groundColor).multiplyScalar(O),n.hemi[E]=N,E++}}w>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let S=n.hash;(S.sunLength!==f||S.directionalLength!==m||S.pointLength!==x||S.spotLength!==b||S.rectAreaLength!==w||S.hemiLength!==E||S.numSunShadows!==p||S.numDirectionalShadows!==L||S.numPointShadows!==R||S.numSpotShadows!==g||S.numSpotMaps!==M||S.numLightProbes!==y)&&(n.sun.length=f,n.directional.length=m,n.spot.length=b,n.rectArea.length=w,n.point.length=x,n.hemi.length=E,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.directionalShadowMatrix.length=L,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+M-v,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=y,S.sunLength=f,S.directionalLength=m,S.pointLength=x,S.spotLength=b,S.rectAreaLength=w,S.hemiLength=E,S.numSunShadows=p,S.numDirectionalShadows=L,S.numPointShadows=R,S.numSpotShadows=g,S.numSpotMaps=M,S.numLightProbes=y,n.version=oS++)}function l(c,h){let d=0,u=0,f=0,p=0,_=0,m=0,x=h.matrixWorldInverse;for(let b=0,w=c.length;b<w;b++){let E=c[b];if(E.isSunLight){let L=n.sun[d];L.direction.setFromMatrixPosition(E.matrixWorld),L.direction.transformDirection(x),d++}else if(E.isDirectionalLight){let L=n.directional[u];L.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),L.direction.sub(i),L.direction.transformDirection(x),u++}else if(E.isSpotLight){let L=n.spot[p];L.position.setFromMatrixPosition(E.matrixWorld),L.position.applyMatrix4(x),L.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),L.direction.sub(i),L.direction.transformDirection(x),p++}else if(E.isRectAreaLight){let L=n.rectArea[_];L.position.setFromMatrixPosition(E.matrixWorld),L.position.applyMatrix4(x),o.identity(),r.copy(E.matrixWorld),r.premultiply(x),o.extractRotation(r),L.halfWidth.set(E.width*.5,0,0),L.halfHeight.set(0,E.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),_++}else if(E.isPointLight){let L=n.point[f];L.position.setFromMatrixPosition(E.matrixWorld),L.position.applyMatrix4(x),f++}else if(E.isHemisphereLight){let L=n.hemi[m];L.direction.setFromMatrixPosition(E.matrixWorld),L.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function H0(s){let t=new lS(s),e=[],n=[],i=[];function r(d){h.camera=d,e.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function cS(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new H0(s),t.set(i,[a])):r>=o.length?(a=new H0(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var hS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,dS=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],fS=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],G0=new Qt,Hl=new U,Ef=new U;function pS(s,t,e){let n=new ai,i=new ct,r=new ct,o=new xe,a=new to,l=new eo,c={},h=e.maxTextureSize,d={[Li]:He,[He]:Li,[en]:en},u=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:hS,fragmentShader:uS}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new ie;p.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new se(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=co;let x=this.type;this.render=function(R,g,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;this.type===el&&(It("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=co);let v=s.getRenderTarget(),y=s.getActiveCubeFace(),S=s.getActiveMipmapLevel(),A=s.state;A.setBlending(ls),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let P=x!==this.type;P&&g.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(F=>F.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,F=R.length;C<F;C++){let O=R[C],B=O.shadow;if(B===void 0){It("WebGLShadowMap:",O,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let V=B.getFrameExtents();i.multiply(V),r.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/V.x),i.x=r.x*V.x,B.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/V.y),i.y=r.y*V.y,B.mapSize.y=r.y));let N=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=N,B.map===null||P===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Qs){if(O.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new je(i.x,i.y,{format:Di,type:Rn,minFilter:Ie,magFilter:Ie,generateMipmaps:!1}),B.map.texture.name=O.name+".shadowMap",B.map.depthTexture=new kn(i.x,i.y,mn),B.map.depthTexture.name=O.name+".shadowMapDepth",B.map.depthTexture.format=ri,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Le,B.map.depthTexture.magFilter=Le}else O.isPointLight?(B.map=new wo(i.x),B.map.depthTexture=new Wr(i.x,Nn)):(B.map=new je(i.x,i.y),B.map.depthTexture=new kn(i.x,i.y,Nn)),B.map.depthTexture.name=O.name+".shadowMap",B.map.depthTexture.format=ri,this.type===co?(B.map.depthTexture.compareFunction=N?du:uu,B.map.depthTexture.minFilter=Ie,B.map.depthTexture.magFilter=Ie):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Le,B.map.depthTexture.magFilter=Le);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==i.x||B.map.height!==i.y)&&B.map.setSize(i.x,i.y);let H=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();O.isPointLight!==!0&&B.updateMatrices(O,M);let $=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:M.layers;for(let at=0;at<H;at++){let yt=B.getCamera(at);if(O.isPointLight){let Y=B.camera,ut=B.matrix,_t=O.distance||Y.far;_t!==Y.far&&(Y.far=_t,Y.updateProjectionMatrix()),Hl.setFromMatrixPosition(O.matrixWorld),Y.position.copy(Hl),Ef.copy(Y.position),Ef.add(dS[at]),Y.up.copy(fS[at]),Y.lookAt(Ef),Y.updateMatrixWorld(),ut.makeTranslation(-Hl.x,-Hl.y,-Hl.z),G0.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(G0,Y.coordinateSystem,Y.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,at),s.clear();else{at===0&&(s.setRenderTarget(B.map),s.clear());let Y=B.getViewport(at);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),A.viewport(o)}n=B.getFrustum(at),E(g,M,yt,O,$,this.type)}B.isPointLightShadow!==!0&&this.type===Qs&&b(B,M),B.needsUpdate=!1}x=this.type,m.needsUpdate=!1,s.setRenderTarget(v,y,S)};function b(R,g){let M=t.update(_);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null?R.mapPass=new je(i.x,i.y,{format:Di,type:Rn}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),u.uniforms.shadow_pass.value=R.map.depthTexture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(g,null,M,u,_,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(g,null,M,f,_,null)}function w(R,g,M,v){let y=null,S=M.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(S!==void 0)y=S;else if(y=M.isPointLight===!0?l:a,s.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let A=y.uuid,P=g.uuid,C=c[A];C===void 0&&(C={},c[A]=C);let F=C[P];F===void 0&&(F=y.clone(),C[P]=F,g.addEventListener("dispose",L)),y=F}if(y.visible=g.visible,y.wireframe=g.wireframe,v===Qs?y.side=g.shadowSide!==null?g.shadowSide:g.side:y.side=g.shadowSide!==null?g.shadowSide:d[g.side],y.alphaMap=g.alphaMap,y.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,y.map=g.map,y.clipShadows=g.clipShadows,y.clippingPlanes=g.clippingPlanes,y.clipIntersection=g.clipIntersection,y.displacementMap=g.displacementMap,y.displacementScale=g.displacementScale,y.displacementBias=g.displacementBias,y.wireframeLinewidth=g.wireframeLinewidth,y.linewidth=g.linewidth,M.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let A=s.properties.get(y);A.light=M}return y}function E(R,g,M,v,y,S){if(R.visible===!1)return;if(R.layers.test(y)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&S===Qs)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,R.matrixWorld);let C=t.update(R),F=R.material;if(Array.isArray(F)){let O=C.groups;for(let B=0,V=O.length;B<V;B++){let N=O[B],H=F[N.materialIndex];if(H&&H.visible){let $=w(R,H,v,S);R.onBeforeShadow(s,R,g,M,C,$,N),s.renderBufferDirect(M,null,C,$,R,N),R.onAfterShadow(s,R,g,M,C,$,N)}}}else if(F.visible){let O=w(R,F,v,S);R.onBeforeShadow(s,R,g,M,C,O,null),s.renderBufferDirect(M,null,C,O,R,null),R.onAfterShadow(s,R,g,M,C,O,null)}}let P=R.children;for(let C=0,F=P.length;C<F;C++)E(P[C],g,M,v,y,S)}function L(R){R.target.removeEventListener("dispose",L);for(let M in c){let v=c[M],y=R.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}function mS(s,t){function e(){let k=!1,ot=new xe,it=null,Rt=new xe(0,0,0,0);return{setMask:function(wt){it!==wt&&!k&&(s.colorMask(wt,wt,wt,wt),it=wt)},setLocked:function(wt){k=wt},setClear:function(wt,At,Yt,ce,St){St===!0&&(wt*=ce,At*=ce,Yt*=ce),ot.set(wt,At,Yt,ce),Rt.equals(ot)===!1&&(s.clearColor(wt,At,Yt,ce),Rt.copy(ot))},reset:function(){k=!1,it=null,Rt.set(-1,0,0,0)}}}function n(){let k=!1,ot=!1,it=null,Rt=null,wt=null;return{setReversed:function(At){if(ot!==At){let Yt=t.get("EXT_clip_control");At?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),ot=At;let ce=wt;wt=null,this.setClear(ce)}},getReversed:function(){return ot},setTest:function(At){At?ht(s.DEPTH_TEST):Z(s.DEPTH_TEST)},setMask:function(At){it!==At&&!k&&(s.depthMask(At),it=At)},setFunc:function(At){if(ot&&(At=u0[At]),Rt!==At){switch(At){case Yo:s.depthFunc(s.NEVER);break;case Zo:s.depthFunc(s.ALWAYS);break;case Jo:s.depthFunc(s.LESS);break;case Ps:s.depthFunc(s.LEQUAL);break;case Ko:s.depthFunc(s.EQUAL);break;case Qo:s.depthFunc(s.GEQUAL);break;case jo:s.depthFunc(s.GREATER);break;case ta:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Rt=At}},setLocked:function(At){k=At},setClear:function(At){wt!==At&&(wt=At,ot&&(At=1-At),s.clearDepth(At))},reset:function(){k=!1,it=null,Rt=null,wt=null,ot=!1}}}function i(){let k=!1,ot=null,it=null,Rt=null,wt=null,At=null,Yt=null,ce=null,St=null;return{setTest:function(Jt){k||(Jt?ht(s.STENCIL_TEST):Z(s.STENCIL_TEST))},setMask:function(Jt){ot!==Jt&&!k&&(s.stencilMask(Jt),ot=Jt)},setFunc:function(Jt,ae,Ut){(it!==Jt||Rt!==ae||wt!==Ut)&&(s.stencilFunc(Jt,ae,Ut),it=Jt,Rt=ae,wt=Ut)},setOp:function(Jt,ae,Ut){(At!==Jt||Yt!==ae||ce!==Ut)&&(s.stencilOp(Jt,ae,Ut),At=Jt,Yt=ae,ce=Ut)},setLocked:function(Jt){k=Jt},setClear:function(Jt){St!==Jt&&(s.clearStencil(Jt),St=Jt)},reset:function(){k=!1,ot=null,it=null,Rt=null,wt=null,At=null,Yt=null,ce=null,St=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],_=null,m=!1,x=null,b=null,w=null,E=null,L=null,R=null,g=null,M=new Lt(0,0,0),v=0,y=!1,S=null,A=null,P=null,C=null,F=null,O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,V=0,N=s.getParameter(s.VERSION);N.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(N)[1]),B=V>=1):N.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),B=V>=2);let H=null,$={},at=s.getParameter(s.SCISSOR_BOX),yt=s.getParameter(s.VIEWPORT),Y=new xe().fromArray(at),ut=new xe().fromArray(yt);function _t(k,ot,it,Rt){let wt=new Uint8Array(4),At=s.createTexture();s.bindTexture(k,At),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Yt=0;Yt<it;Yt++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(ot,0,s.RGBA,1,1,Rt,0,s.RGBA,s.UNSIGNED_BYTE,wt):s.texImage2D(ot+Yt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,wt);return At}let Ft={};Ft[s.TEXTURE_2D]=_t(s.TEXTURE_2D,s.TEXTURE_2D,1),Ft[s.TEXTURE_CUBE_MAP]=_t(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[s.TEXTURE_2D_ARRAY]=_t(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ft[s.TEXTURE_3D]=_t(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(s.DEPTH_TEST),o.setFunc(Ps),dt(!1),ft($h),ht(s.CULL_FACE),Mt(ls);function ht(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function Z(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function K(k,ot){return u[k]!==ot?(s.bindFramebuffer(k,ot),u[k]=ot,k===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ot),k===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ot),!0):!1}function pt(k,ot){let it=p,Rt=!1;if(k){it=f.get(ot),it===void 0&&(it=[],f.set(ot,it));let wt=k.textures;if(it.length!==wt.length||it[0]!==s.COLOR_ATTACHMENT0){for(let At=0,Yt=wt.length;At<Yt;At++)it[At]=s.COLOR_ATTACHMENT0+At;it.length=wt.length,Rt=!0}}else it[0]!==s.BACK&&(it[0]=s.BACK,Rt=!0);Rt&&s.drawBuffers(it)}function Et(k){return _!==k?(s.useProgram(k),_=k,!0):!1}let Bt={[cs]:s.FUNC_ADD,[Id]:s.FUNC_SUBTRACT,[Ld]:s.FUNC_REVERSE_SUBTRACT};Bt[Dd]=s.MIN,Bt[Nd]=s.MAX;let tt={[Ud]:s.ZERO,[Fd]:s.ONE,[Od]:s.SRC_COLOR,[Zh]:s.SRC_ALPHA,[Vd]:s.SRC_ALPHA_SATURATE,[Hd]:s.DST_COLOR,[kd]:s.DST_ALPHA,[Bd]:s.ONE_MINUS_SRC_COLOR,[Jh]:s.ONE_MINUS_SRC_ALPHA,[Gd]:s.ONE_MINUS_DST_COLOR,[zd]:s.ONE_MINUS_DST_ALPHA,[Wd]:s.CONSTANT_COLOR,[Xd]:s.ONE_MINUS_CONSTANT_COLOR,[$d]:s.CONSTANT_ALPHA,[qd]:s.ONE_MINUS_CONSTANT_ALPHA};function Mt(k,ot,it,Rt,wt,At,Yt,ce,St,Jt){if(k===ls){m===!0&&(Z(s.BLEND),m=!1);return}if(m===!1&&(ht(s.BLEND),m=!0),k!==Pd){if(k!==x||Jt!==y){if((b!==cs||L!==cs)&&(s.blendEquation(s.FUNC_ADD),b=cs,L=cs),Jt)switch(k){case js:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ho:s.blendFunc(s.ONE,s.ONE);break;case qh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Yh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:qt("WebGLState: Invalid blending: ",k);break}else switch(k){case js:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ho:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case qh:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yh:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",k);break}w=null,E=null,R=null,g=null,M.set(0,0,0),v=0,x=k,y=Jt}return}wt=wt||ot,At=At||it,Yt=Yt||Rt,(ot!==b||wt!==L)&&(s.blendEquationSeparate(Bt[ot],Bt[wt]),b=ot,L=wt),(it!==w||Rt!==E||At!==R||Yt!==g)&&(s.blendFuncSeparate(tt[it],tt[Rt],tt[At],tt[Yt]),w=it,E=Rt,R=At,g=Yt),(ce.equals(M)===!1||St!==v)&&(s.blendColor(ce.r,ce.g,ce.b,St),M.copy(ce),v=St),x=k,y=!1}function mt(k,ot){k.side===en?Z(s.CULL_FACE):ht(s.CULL_FACE);let it=k.side===He;ot&&(it=!it),dt(it),k.blending===js&&k.transparent===!1?Mt(ls):Mt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Rt=k.stencilWrite;a.setTest(Rt),Rt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Dt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ht(s.SAMPLE_ALPHA_TO_COVERAGE):Z(s.SAMPLE_ALPHA_TO_COVERAGE)}function dt(k){S!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),S=k)}function ft(k){k!==Rd?(ht(s.CULL_FACE),k!==A&&(k===$h?s.cullFace(s.BACK):k===Cd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Z(s.CULL_FACE),A=k}function kt(k){k!==P&&(B&&s.lineWidth(k),P=k)}function Dt(k,ot,it){k?(ht(s.POLYGON_OFFSET_FILL),(C!==ot||F!==it)&&(C=ot,F=it,o.getReversed()&&(ot=-ot,it=-it),s.polygonOffset(ot,it))):Z(s.POLYGON_OFFSET_FILL)}function Zt(k){k?ht(s.SCISSOR_TEST):Z(s.SCISSOR_TEST)}function Kt(k){k===void 0&&(k=s.TEXTURE0+O-1),H!==k&&(s.activeTexture(k),H=k)}function ee(k,ot,it){it===void 0&&(H===null?it=s.TEXTURE0+O-1:it=H);let Rt=$[it];Rt===void 0&&(Rt={type:void 0,texture:void 0},$[it]=Rt),(Rt.type!==k||Rt.texture!==ot)&&(H!==it&&(s.activeTexture(it),H=it),s.bindTexture(k,ot||Ft[k]),Rt.type=k,Rt.texture=ot)}function z(){let k=$[H];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Ae(){try{s.compressedTexImage2D(...arguments)}catch(k){qt("WebGLState:",k)}}function oe(){try{s.compressedTexImage3D(...arguments)}catch(k){qt("WebGLState:",k)}}function Se(){try{s.texSubImage2D(...arguments)}catch(k){qt("WebGLState:",k)}}function X(){try{s.texSubImage3D(...arguments)}catch(k){qt("WebGLState:",k)}}function vt(){try{s.compressedTexSubImage2D(...arguments)}catch(k){qt("WebGLState:",k)}}function nt(){try{s.compressedTexSubImage3D(...arguments)}catch(k){qt("WebGLState:",k)}}function gt(){try{s.texStorage2D(...arguments)}catch(k){qt("WebGLState:",k)}}function D(){try{s.texStorage3D(...arguments)}catch(k){qt("WebGLState:",k)}}function T(){try{s.texImage2D(...arguments)}catch(k){qt("WebGLState:",k)}}function W(){try{s.texImage3D(...arguments)}catch(k){qt("WebGLState:",k)}}function st(k){return d[k]!==void 0?d[k]:s.getParameter(k)}function q(k,ot){d[k]!==ot&&(s.pixelStorei(k,ot),d[k]=ot)}function xt(k){Y.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),Y.copy(k))}function bt(k){ut.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),ut.copy(k))}function et(k,ot){let it=c.get(ot);it===void 0&&(it=new WeakMap,c.set(ot,it));let Rt=it.get(k);Rt===void 0&&(Rt=s.getUniformBlockIndex(ot,k.name),s.uniformBlockBinding(ot,Rt,Rt),it.set(k,Rt))}function rt(k,ot,it){let wt=c.get(ot).get(k);l[wt]!==it&&(s.bindBufferBase(s.UNIFORM_BUFFER,wt,it),l[wt]=it)}function Tt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},H=null,$={},u={},l={},f=new WeakMap,p=[],_=null,m=!1,x=null,b=null,w=null,E=null,L=null,R=null,g=null,M=new Lt(0,0,0),v=0,y=!1,S=null,A=null,P=null,C=null,F=null,Y.set(0,0,s.canvas.width,s.canvas.height),ut.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:Z,bindFramebuffer:K,drawBuffers:pt,useProgram:Et,setBlending:Mt,setMaterial:mt,setFlipSided:dt,setCullFace:ft,setLineWidth:kt,setPolygonOffset:Dt,setScissorTest:Zt,activeTexture:Kt,bindTexture:ee,unbindTexture:z,compressedTexImage2D:Ae,compressedTexImage3D:oe,texImage2D:T,texImage3D:W,pixelStorei:q,getParameter:st,updateUBOMapping:et,uniformBlockBinding:rt,texStorage2D:gt,texStorage3D:D,texSubImage2D:Se,texSubImage3D:X,compressedTexSubImage2D:vt,compressedTexSubImage3D:nt,scissor:xt,viewport:bt,reset:Tt}}function gS(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,_=new FinalizationRegistry(D=>p.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,T){return m?new OffscreenCanvas(D,T):Fr("canvas")}function b(D,T,W){let st=1,q=gt(D);if((q.width>W||q.height>W)&&(st=W/Math.max(q.width,q.height)),st<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let xt=Math.floor(st*q.width),bt=Math.floor(st*q.height);u===void 0&&(u=x(xt,bt));let et=T?x(xt,bt):u;return et.width=xt,et.height=bt,et.getContext("2d").drawImage(D,0,0,xt,bt),It("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+xt+"x"+bt+")."),et}else return"data"in D&&It("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),D;return D}function w(D){return D.generateMipmaps}function E(D){s.generateMipmap(D)}function L(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function R(D,T,W,st,q,xt=!1){if(D!==null){if(s[D]!==void 0)return s[D];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let bt;st&&(bt=t.get("EXT_texture_norm16"),bt||It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=T;if(T===s.RED&&(W===s.FLOAT&&(et=s.R32F),W===s.HALF_FLOAT&&(et=s.R16F),W===s.UNSIGNED_BYTE&&(et=s.R8),W===s.UNSIGNED_SHORT&&bt&&(et=bt.R16_EXT),W===s.SHORT&&bt&&(et=bt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(et=s.R8UI),W===s.UNSIGNED_SHORT&&(et=s.R16UI),W===s.UNSIGNED_INT&&(et=s.R32UI),W===s.BYTE&&(et=s.R8I),W===s.SHORT&&(et=s.R16I),W===s.INT&&(et=s.R32I)),T===s.RG&&(W===s.FLOAT&&(et=s.RG32F),W===s.HALF_FLOAT&&(et=s.RG16F),W===s.UNSIGNED_BYTE&&(et=s.RG8),W===s.UNSIGNED_SHORT&&bt&&(et=bt.RG16_EXT),W===s.SHORT&&bt&&(et=bt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(et=s.RG8UI),W===s.UNSIGNED_SHORT&&(et=s.RG16UI),W===s.UNSIGNED_INT&&(et=s.RG32UI),W===s.BYTE&&(et=s.RG8I),W===s.SHORT&&(et=s.RG16I),W===s.INT&&(et=s.RG32I)),T===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(et=s.RGB8UI),W===s.UNSIGNED_SHORT&&(et=s.RGB16UI),W===s.UNSIGNED_INT&&(et=s.RGB32UI),W===s.BYTE&&(et=s.RGB8I),W===s.SHORT&&(et=s.RGB16I),W===s.INT&&(et=s.RGB32I)),T===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(et=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(et=s.RGBA16UI),W===s.UNSIGNED_INT&&(et=s.RGBA32UI),W===s.BYTE&&(et=s.RGBA8I),W===s.SHORT&&(et=s.RGBA16I),W===s.INT&&(et=s.RGBA32I)),T===s.RGB&&(W===s.UNSIGNED_SHORT&&bt&&(et=bt.RGB16_EXT),W===s.SHORT&&bt&&(et=bt.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(et=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(et=s.R11F_G11F_B10F)),T===s.RGBA){let rt=xt?Ur:ue.getTransfer(q);W===s.FLOAT&&(et=s.RGBA32F),W===s.HALF_FLOAT&&(et=s.RGBA16F),W===s.UNSIGNED_BYTE&&(et=rt===ye?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&bt&&(et=bt.RGBA16_EXT),W===s.SHORT&&bt&&(et=bt.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(et=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(et=s.RGB5_A1)}return(et===s.R16F||et===s.R32F||et===s.RG16F||et===s.RG32F||et===s.RGBA16F||et===s.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function g(D,T){let W;return D?T===null||T===Nn||T===us?W=s.DEPTH24_STENCIL8:T===mn?W=s.DEPTH32F_STENCIL8:T===er&&(W=s.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Nn||T===us?W=s.DEPTH_COMPONENT24:T===mn?W=s.DEPTH_COMPONENT32F:T===er&&(W=s.DEPTH_COMPONENT16),W}function M(D,T){return w(D)===!0||D.isFramebufferTexture&&D.minFilter!==Le&&D.minFilter!==Ie?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function v(D){let T=new WeakRef(D);n.get(D).__ref=T,p.add(T),_.register(D,T,T)}function y(D){let T=n.get(D).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function S(D){P(D.target)}function A(D){C(D.target)}function P(D){D.removeEventListener("dispose",S),y(D),O(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&d.delete(D)}function C(D){D.removeEventListener("dispose",A),y(D),V(D)}function F(){for(let D of p){let T=D.deref();T!==void 0&&(T.isRenderTarget===!0?C(T):P(T))}p.clear(),d.clear()}function O(D){let T=n.get(D);if(T.__webglInit===void 0)return;let W=D.source,st=f.get(W);if(st){let q=st[T.__cacheKey];q.usedTimes--,q.usedTimes===0&&B(D),Object.keys(st).length===0&&f.delete(W)}n.remove(D)}function B(D){let T=n.get(D);s.deleteTexture(T.__webglTexture);let W=D.source,st=f.get(W);delete st[T.__cacheKey],o.memory.textures--}function V(D){let T=n.get(D);T.__depthDisposeCallback&&T.__depthDisposeCallback();let W=D.depthTexture;if(W&&W.renderTarget===D&&P(W),D.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(T.__webglFramebuffer[q]))for(let xt=0;xt<T.__webglFramebuffer[q].length;xt++)s.deleteFramebuffer(T.__webglFramebuffer[q][xt]);else s.deleteFramebuffer(T.__webglFramebuffer[q]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[q])}else{if(Array.isArray(T.__webglFramebuffer))for(let q=0;q<T.__webglFramebuffer.length;q++)s.deleteFramebuffer(T.__webglFramebuffer[q]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let q=0;q<T.__webglColorRenderbuffer.length;q++)T.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[q]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let st=D.textures;for(let q=0,xt=st.length;q<xt;q++){let bt=n.get(st[q]);bt.__webglTexture&&(s.deleteTexture(bt.__webglTexture),o.memory.textures--),n.remove(st[q])}n.remove(D)}let N=0;function H(){N=0}function $(){return N}function at(D){N=D}function yt(){let D=N;return D>=i.maxTextures&&It("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+i.maxTextures),N+=1,D}function Y(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.mipmapsAutoUpdate),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function ut(D,T){let W=n.get(D);if(D.isVideoTexture&&vt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&W.__version!==D.version){let st=D.image;if(st===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(W,D,T);return}}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+T)}function _t(D,T){let W=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){mt(W,D,T);return}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+T)}function Ft(D,T){let W=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){mt(W,D,T);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+T)}function ht(D,T){let W=n.get(D);if(D.version>0&&W.__version!==D.version){dt(W,D,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+T)}let Z={[Pr]:s.REPEAT,[vn]:s.CLAMP_TO_EDGE,[Ir]:s.MIRRORED_REPEAT},K={[Le]:s.NEAREST,[iu]:s.NEAREST_MIPMAP_NEAREST,[tr]:s.NEAREST_MIPMAP_LINEAR,[Ie]:s.LINEAR,[go]:s.LINEAR_MIPMAP_NEAREST,[Gn]:s.LINEAR_MIPMAP_LINEAR},pt={[sf]:s.NEVER,[fu]:s.ALWAYS,[rf]:s.LESS,[uu]:s.LEQUAL,[of]:s.EQUAL,[du]:s.GEQUAL,[af]:s.GREATER,[lf]:s.NOTEQUAL};function Et(D,T){if(T.type===mn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Ie||T.magFilter===go||T.magFilter===tr||T.magFilter===Gn||T.minFilter===Ie||T.minFilter===go||T.minFilter===tr||T.minFilter===Gn)&&It("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,Z[T.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,Z[T.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,Z[T.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,K[T.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,K[T.minFilter]),T.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,pt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Le||T.minFilter!==tr&&T.minFilter!==Gn||T.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");s.texParameterf(D,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Bt(D,T){let W=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",S),v(T));let st=T.source,q=f.get(st);q===void 0&&(q={},f.set(st,q));let xt=Y(T);if(xt!==D.__cacheKey){q[xt]===void 0&&(q[xt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),q[xt].usedTimes++;let bt=q[D.__cacheKey];bt!==void 0&&(q[D.__cacheKey].usedTimes--,bt.usedTimes===0&&B(T)),D.__cacheKey=xt,D.__webglTexture=q[xt].texture}return W}function tt(D,T,W){return Math.floor(Math.floor(D/W)/T)}function Mt(D,T,W,st){let xt=D.updateRanges;if(xt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,W,st,T.data);else{xt.sort((k,ot)=>k.start-ot.start);let bt=0;for(let k=1;k<xt.length;k++){let ot=xt[bt],it=xt[k],Rt=ot.start+ot.count,wt=tt(it.start,T.width,4),At=tt(ot.start,T.width,4);it.start<=Rt+1&&wt===At&&tt(it.start+it.count-1,T.width,4)===wt?ot.count=Math.max(ot.count,it.start+it.count-ot.start):(++bt,xt[bt]=it)}xt.length=bt+1;let et=e.getParameter(s.UNPACK_ROW_LENGTH),rt=e.getParameter(s.UNPACK_SKIP_PIXELS),Tt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let k=0,ot=xt.length;k<ot;k++){let it=xt[k],Rt=Math.floor(it.start/4),wt=Math.ceil(it.count/4),At=Rt%T.width,Yt=Math.floor(Rt/T.width),ce=wt,St=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,At),e.pixelStorei(s.UNPACK_SKIP_ROWS,Yt),e.texSubImage2D(s.TEXTURE_2D,0,At,Yt,ce,St,W,st,T.data)}D.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,et),e.pixelStorei(s.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Tt)}}function mt(D,T,W){let st=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(st=s.TEXTURE_3D);let q=Bt(D,T),xt=T.source;e.bindTexture(st,D.__webglTexture,s.TEXTURE0+W);let bt=n.get(xt);if(xt.version!==bt.__version||q===!0){if(e.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let St=ue.getPrimaries(ue.workingColorSpace),Jt=T.colorSpace===pi?null:ue.getPrimaries(T.colorSpace),ae=T.colorSpace===pi||St===Jt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let rt=b(T.image,!1,i.maxTextureSize);rt=nt(T,rt);let Tt=r.convert(T.format,T.colorSpace),k=r.convert(T.type),ot=R(T.internalFormat,Tt,k,T.normalized,T.colorSpace,T.isVideoTexture);Et(st,T);let it,Rt=T.mipmaps,wt=T.isVideoTexture!==!0,At=bt.__version===void 0||q===!0,Yt=xt.dataReady,ce=M(T,rt);if(T.isDepthTexture)ot=g(T.format===di,T.type),At&&(wt?e.texStorage2D(s.TEXTURE_2D,1,ot,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,ot,rt.width,rt.height,0,Tt,k,null));else if(T.isDataTexture)if(Rt.length>0){wt&&At&&e.texStorage2D(s.TEXTURE_2D,ce,ot,Rt[0].width,Rt[0].height);for(let St=0,Jt=Rt.length;St<Jt;St++)it=Rt[St],wt?Yt&&e.texSubImage2D(s.TEXTURE_2D,St,0,0,it.width,it.height,Tt,k,it.data):e.texImage2D(s.TEXTURE_2D,St,ot,it.width,it.height,0,Tt,k,it.data);T.generateMipmaps=!1}else wt?(At&&e.texStorage2D(s.TEXTURE_2D,ce,ot,rt.width,rt.height),Yt&&Mt(T,rt,Tt,k)):e.texImage2D(s.TEXTURE_2D,0,ot,rt.width,rt.height,0,Tt,k,rt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){wt&&At&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ce,ot,Rt[0].width,Rt[0].height,rt.depth);for(let St=0,Jt=Rt.length;St<Jt;St++)if(it=Rt[St],T.format!==yn)if(Tt!==null)if(wt){if(Yt)if(T.layerUpdates.size>0){let ae=gu(it.width,it.height,T.format,T.type);for(let Ut of T.layerUpdates){let Ee=it.data.subarray(Ut*ae/it.data.BYTES_PER_ELEMENT,(Ut+1)*ae/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,St,0,0,Ut,it.width,it.height,1,Tt,Ee)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,St,0,0,0,it.width,it.height,rt.depth,Tt,it.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,St,ot,it.width,it.height,rt.depth,0,it.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?Yt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,St,0,0,0,it.width,it.height,rt.depth,Tt,k,it.data):e.texImage3D(s.TEXTURE_2D_ARRAY,St,ot,it.width,it.height,rt.depth,0,Tt,k,it.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{wt&&At&&e.texStorage2D(s.TEXTURE_2D,ce,ot,Rt[0].width,Rt[0].height);for(let St=0,Jt=Rt.length;St<Jt;St++)it=Rt[St],T.format!==yn?Tt!==null?wt?Yt&&e.compressedTexSubImage2D(s.TEXTURE_2D,St,0,0,it.width,it.height,Tt,it.data):e.compressedTexImage2D(s.TEXTURE_2D,St,ot,it.width,it.height,0,it.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?Yt&&e.texSubImage2D(s.TEXTURE_2D,St,0,0,it.width,it.height,Tt,k,it.data):e.texImage2D(s.TEXTURE_2D,St,ot,it.width,it.height,0,Tt,k,it.data)}else if(T.isDataArrayTexture)if(wt){if(At&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ce,ot,rt.width,rt.height,rt.depth),Yt)if(T.layerUpdates.size>0){let St=gu(rt.width,rt.height,T.format,T.type);for(let Jt of T.layerUpdates){let ae=rt.data.subarray(Jt*St/rt.data.BYTES_PER_ELEMENT,(Jt+1)*St/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Jt,rt.width,rt.height,1,Tt,k,ae)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Tt,k,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ot,rt.width,rt.height,rt.depth,0,Tt,k,rt.data);else if(T.isData3DTexture)wt?(At&&e.texStorage3D(s.TEXTURE_3D,ce,ot,rt.width,rt.height,rt.depth),Yt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Tt,k,rt.data)):e.texImage3D(s.TEXTURE_3D,0,ot,rt.width,rt.height,rt.depth,0,Tt,k,rt.data);else if(T.isFramebufferTexture){if(At)if(wt)e.texStorage2D(s.TEXTURE_2D,ce,ot,rt.width,rt.height);else{let St=rt.width,Jt=rt.height;for(let ae=0;ae<ce;ae++)e.texImage2D(s.TEXTURE_2D,ae,ot,St,Jt,0,Tt,k,null),St>>=1,Jt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){let St=s.canvas;if(St.hasAttribute("layoutsubtree")||St.setAttribute("layoutsubtree","true"),rt.parentNode!==St){St.appendChild(rt),d.add(T),St.onpaint=Jt=>{let ae=Jt.changedElements;for(let Ut of d)ae.includes(Ut.image)&&(Ut.needsUpdate=!0)},St.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,rt);else{let ae=s.RGBA,Ut=s.RGBA,Ee=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,ae,Ut,Ee,rt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(wt&&At){let St=gt(Rt[0]);e.texStorage2D(s.TEXTURE_2D,ce,ot,St.width,St.height)}for(let St=0,Jt=Rt.length;St<Jt;St++)it=Rt[St],wt?Yt&&e.texSubImage2D(s.TEXTURE_2D,St,0,0,Tt,k,it):e.texImage2D(s.TEXTURE_2D,St,ot,Tt,k,it);T.generateMipmaps=!1}else if(wt){if(At){let St=gt(rt);e.texStorage2D(s.TEXTURE_2D,ce,ot,St.width,St.height)}Yt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Tt,k,rt)}else e.texImage2D(s.TEXTURE_2D,0,ot,Tt,k,rt);w(T)&&T.mipmapsAutoUpdate===!0&&E(st),bt.__version=xt.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function dt(D,T,W){if(T.image.length!==6)return;let st=Bt(D,T),q=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+W);let xt=n.get(q);if(q.version!==xt.__version||st===!0){e.activeTexture(s.TEXTURE0+W);let bt=ue.getPrimaries(ue.workingColorSpace),et=T.colorSpace===pi?null:ue.getPrimaries(T.colorSpace),rt=T.colorSpace===pi||bt===et?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let Tt=T.isCompressedTexture||T.image[0].isCompressedTexture,k=T.image[0]&&T.image[0].isDataTexture,ot=[];for(let Ut=0;Ut<6;Ut++)!Tt&&!k?ot[Ut]=b(T.image[Ut],!0,i.maxCubemapSize):ot[Ut]=k?T.image[Ut].image:T.image[Ut],ot[Ut]=nt(T,ot[Ut]);let it=ot[0],Rt=r.convert(T.format,T.colorSpace),wt=r.convert(T.type),At=R(T.internalFormat,Rt,wt,T.normalized,T.colorSpace),Yt=T.isVideoTexture!==!0,ce=xt.__version===void 0||st===!0,St=q.dataReady,Jt=M(T,it);Et(s.TEXTURE_CUBE_MAP,T);let ae;if(T.isDepthTexture){if(At=g(T.format===di,T.type),ce)if(Yt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,At,it.width,it.height);else for(let Ut=0;Ut<6;Ut++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,At,it.width,it.height,0,Rt,wt,null)}else if(Tt){Yt&&ce&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Jt,At,it.width,it.height);for(let Ut=0;Ut<6;Ut++){ae=ot[Ut].mipmaps;for(let Ee=0;Ee<ae.length;Ee++){let Ze=ae[Ee];T.format!==yn?Rt!==null?Yt?St&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Ee,0,0,Ze.width,Ze.height,Rt,Ze.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Ee,At,Ze.width,Ze.height,0,Ze.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?St&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Ee,0,0,Ze.width,Ze.height,Rt,wt,Ze.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Ee,At,Ze.width,Ze.height,0,Rt,wt,Ze.data)}}}else{if(ae=T.mipmaps,Yt&&ce){ae.length>0&&Jt++;let Ut=gt(ot[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Jt,At,Ut.width,Ut.height)}for(let Ut=0;Ut<6;Ut++)if(k){Yt?St&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,ot[Ut].width,ot[Ut].height,Rt,wt,ot[Ut].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,At,ot[Ut].width,ot[Ut].height,0,Rt,wt,ot[Ut].data);for(let Ee=0;Ee<ae.length;Ee++){let Fi=ae[Ee].image[Ut].image;Yt?St&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Ee+1,0,0,Fi.width,Fi.height,Rt,wt,Fi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Ee+1,At,Fi.width,Fi.height,0,Rt,wt,Fi.data)}}else{Yt?St&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,Rt,wt,ot[Ut]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,At,Rt,wt,ot[Ut]);for(let Ee=0;Ee<ae.length;Ee++){let Ze=ae[Ee];Yt?St&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Ee+1,0,0,Rt,wt,Ze.image[Ut]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Ee+1,At,Rt,wt,Ze.image[Ut])}}}w(T)&&T.mipmapsAutoUpdate===!0&&E(s.TEXTURE_CUBE_MAP),xt.__version=q.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function ft(D,T,W,st,q,xt){let bt=r.convert(W.format,W.colorSpace),et=r.convert(W.type),rt=R(W.internalFormat,bt,et,W.normalized,W.colorSpace),Tt=n.get(T),k=n.get(W);if(k.__renderTarget=T,!Tt.__hasExternalTextures){let ot=Math.max(1,T.width>>xt),it=Math.max(1,T.height>>xt);q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?e.texImage3D(q,xt,rt,ot,it,T.depth,0,bt,et,null):e.texImage2D(q,xt,rt,ot,it,0,bt,et,null)}e.bindFramebuffer(s.FRAMEBUFFER,D),X(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,q,k.__webglTexture,0,Se(T)):(q===s.TEXTURE_2D||q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,q,k.__webglTexture,xt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function kt(D,T,W){if(s.bindRenderbuffer(s.RENDERBUFFER,D),T.depthBuffer){let st=T.depthTexture,q=st&&st.isDepthTexture?st.type:null,xt=g(T.stencilBuffer,q),bt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;X(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se(T),xt,T.width,T.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se(T),xt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,xt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,bt,s.RENDERBUFFER,D)}else{let st=T.textures;for(let q=0;q<st.length;q++){let xt=st[q],bt=r.convert(xt.format,xt.colorSpace),et=r.convert(xt.type),rt=R(xt.internalFormat,bt,et,xt.normalized,xt.colorSpace);X(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se(T),rt,T.width,T.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se(T),rt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,rt,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Dt(D,T,W){let st=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let q=n.get(T.depthTexture);q.__renderTarget=T;let xt=st?T.depthTexture.image[0]:T.depthTexture.image;(!q.__webglTexture||xt.width!==T.width||xt.height!==T.height)&&(xt.width=T.width,xt.height=T.height,T.depthTexture.needsUpdate=!0),st?ht(T.depthTexture,0):ut(T.depthTexture,0);let bt=q.__webglTexture,et=Se(T),rt=st?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,Tt=T.depthTexture.format===di?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===ri)X(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Tt,rt,bt,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,Tt,rt,bt,0);else if(T.depthTexture.format===di)X(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Tt,rt,bt,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,Tt,rt,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zt(D){let T=n.get(D),W=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let st=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),st){let q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,st.removeEventListener("dispose",q)};st.addEventListener("dispose",q),T.__depthDisposeCallback=q}T.__boundDepthTexture=st}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let st=0;st<6;st++)Dt(T.__webglFramebuffer[st],D,st);else D.texture.mipmaps.length>0?Dt(T.__webglFramebuffer[0],D,0):Dt(T.__webglFramebuffer,D,0);else if(W){T.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[st]),T.__webglDepthbuffer[st]===void 0)T.__webglDepthbuffer[st]=s.createRenderbuffer(),kt(T.__webglDepthbuffer[st],D,!1);else{let q=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=T.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,xt),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,xt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),kt(T.__webglDepthbuffer,D,!1);else{let q=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,xt),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,xt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Kt(D,T,W){let st=n.get(D);T!==void 0&&ft(st.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&Zt(D)}function ee(D){let T=D.texture,W=n.get(D),st=n.get(T);D.addEventListener("dispose",A),v(D);let q=D.textures,xt=D.isWebGLCubeRenderTarget===!0,bt=q.length>1;if(bt||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=T.version,o.memory.textures++),xt){W.__webglFramebuffer=[];for(let et=0;et<6;et++)if(T.mipmaps.length>0){W.__webglFramebuffer[et]=[];for(let rt=0;rt<T.mipmaps.length;rt++)W.__webglFramebuffer[et][rt]=s.createFramebuffer()}else W.__webglFramebuffer[et]=s.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let et=0;et<T.mipmaps.length;et++)W.__webglFramebuffer[et]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(bt)for(let et=0,rt=q.length;et<rt;et++){let Tt=n.get(q[et]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=s.createTexture(),o.memory.textures++)}if(D.samples>0&&X(D)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let et=0;et<q.length;et++){let rt=q[et];W.__webglColorRenderbuffer[et]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[et]);let Tt=r.convert(rt.format,rt.colorSpace),k=r.convert(rt.type),ot=R(rt.internalFormat,Tt,k,rt.normalized,rt.colorSpace,D.isXRRenderTarget===!0),it=Se(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,it,ot,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+et,s.RENDERBUFFER,W.__webglColorRenderbuffer[et])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),kt(W.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(xt){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),Et(s.TEXTURE_CUBE_MAP,T);for(let et=0;et<6;et++)if(T.mipmaps.length>0)for(let rt=0;rt<T.mipmaps.length;rt++)ft(W.__webglFramebuffer[et][rt],D,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,rt);else ft(W.__webglFramebuffer[et],D,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);w(T)?E(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let et=0,rt=q.length;et<rt;et++){let Tt=q[et],k=n.get(Tt),ot=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ot=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ot,k.__webglTexture),Et(ot,Tt),ft(W.__webglFramebuffer,D,Tt,s.COLOR_ATTACHMENT0+et,ot,0),w(Tt)&&E(ot)}e.unbindTexture()}else{let et=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(et=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(et,st.__webglTexture),Et(et,T),T.mipmaps.length>0)for(let rt=0;rt<T.mipmaps.length;rt++)ft(W.__webglFramebuffer[rt],D,T,s.COLOR_ATTACHMENT0,et,rt);else ft(W.__webglFramebuffer,D,T,s.COLOR_ATTACHMENT0,et,0);w(T)?E(et):T.mipmaps.length>0&&s.texParameteri(et,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&Zt(D)}function z(D){let T=D.textures;for(let W=0,st=T.length;W<st;W++){let q=T[W];if(w(q)&&q.mipmapsAutoUpdate===!0){let xt=L(D),bt=n.get(q).__webglTexture;e.bindTexture(xt,bt),E(xt),e.unbindTexture()}}}let Ae=[];function oe(D){if(D.samples>0){if(X(D)===!1){let T=D.textures,W=D.width,st=D.height,q=s.COLOR_BUFFER_BIT,xt=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=n.get(D),et=T.length>1;if(et)for(let Tt=0;Tt<T.length;Tt++)e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Tt=0;Tt<T.length;Tt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(q|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(q|=s.STENCIL_BUFFER_BIT)),et){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,bt.__webglColorRenderbuffer[Tt]);let k=n.get(T[Tt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,k,0)}s.blitFramebuffer(0,0,W,st,0,0,W,st,q,s.NEAREST),l===!0&&(Ae.length=0,Ae.push(s.COLOR_ATTACHMENT0+Tt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ae.push(xt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ae))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),et)for(let Tt=0;Tt<T.length;Tt++){e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,bt.__webglColorRenderbuffer[Tt]);let k=n.get(T[Tt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,k,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let T=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Se(D){return Math.min(i.maxSamples,D.samples)}function X(D){let T=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function vt(D){let T=o.render.frame;h.get(D)!==T&&(h.set(D,T),D.update())}function nt(D,T){let W=D.colorSpace,st=D.format,q=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||W!==Nr&&W!==pi&&(ue.getTransfer(W)===ye?(st!==yn||q!==bn)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",W)),T}function gt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=yt,this.resetTextureUnits=H,this.getTextureUnits=$,this.setTextureUnits=at,this.setTexture2D=ut,this.setTexture2DArray=_t,this.setTexture3D=Ft,this.setTextureCube=ht,this.rebindTextures=Kt,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=X,this.dispose=F}function j0(s,t){function e(n,i=pi){let r,o=ue.getTransfer(i);if(n===bn)return s.UNSIGNED_BYTE;if(n===sl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===rl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ou)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===au)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===su)return s.BYTE;if(n===ru)return s.SHORT;if(n===er)return s.UNSIGNED_SHORT;if(n===il)return s.INT;if(n===Nn)return s.UNSIGNED_INT;if(n===mn)return s.FLOAT;if(n===Rn)return s.HALF_FLOAT;if(n===lu)return s.ALPHA;if(n===cu)return s.RGB;if(n===yn)return s.RGBA;if(n===ri)return s.DEPTH_COMPONENT;if(n===di)return s.DEPTH_STENCIL;if(n===ol)return s.RED;if(n===xo)return s.RED_INTEGER;if(n===Di)return s.RG;if(n===al)return s.RG_INTEGER;if(n===ll)return s.RGBA_INTEGER;if(n===_o||n===vo||n===yo||n===Mo)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cl||n===hl||n===ul||n===dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fl||n===pl||n===ml||n===gl||n===xl||n===bo||n===_l)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fl||n===pl)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ml)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gl)return r.COMPRESSED_R11_EAC;if(n===xl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===bo)return r.COMPRESSED_RG11_EAC;if(n===_l)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===vl||n===yl||n===Ml||n===bl||n===Sl||n===El||n===wl||n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ml)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===El)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Al)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Il)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ll)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dl||n===Nl||n===Ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Dl)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fl||n===Ol||n===So||n===Bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===So)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var xS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_S=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,If=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Xr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new rn({vertexShader:xS,fragmentShader:_S,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new Qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lf=class extends Tn{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new If,x={},b=e.getContextAttributes(),w=null,E=null,L=[],R=[],g=new ct,M=null,v=null,y=new ze;y.viewport=new xe;let S=new ze;S.viewport=new xe;let A=[y,S],P=new Za,C=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ut=L[Y];return ut===void 0&&(ut=new Us,L[Y]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(Y){let ut=L[Y];return ut===void 0&&(ut=new Us,L[Y]=ut),ut.getGripSpace()},this.getHand=function(Y){let ut=L[Y];return ut===void 0&&(ut=new Us,L[Y]=ut),ut.getHandSpace()};function O(Y){let ut=R.indexOf(Y.inputSource);if(ut===-1)return;let _t=L[ut];_t!==void 0&&(_t.update(Y.inputSource,Y.frame,c||o),_t.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",V);for(let Y=0;Y<L.length;Y++){let ut=R[Y];ut!==null&&(R[Y]=null,L[Y].disconnect(ut))}C=null,F=null,m.reset();for(let Y in x)delete x[Y];if(t.setRenderTarget(w),f=null,u=null,d=null,i=null,E=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(g.width,g.height,!1),v!==null){let Y=v.camera;Y.fov=v.fov,Y.zoom=v.zoom,Y.updateProjectionMatrix(),v=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",B),i.addEventListener("inputsourceschange",V),b.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Ft=null,ht=null;b.depth&&(ht=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=b.stencil?di:ri,Ft=b.stencil?us:Nn);let Z={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Z),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),E=new je(u.textureWidth,u.textureHeight,{format:yn,type:bn,depthTexture:new kn(u.textureWidth,u.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let _t={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,_t),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new je(f.framebufferWidth,f.framebufferHeight,{format:yn,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),yt.setContext(i),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(Y){for(let ut=0;ut<Y.removed.length;ut++){let _t=Y.removed[ut],Ft=R.indexOf(_t);Ft>=0&&(R[Ft]=null,L[Ft].disconnect(_t))}for(let ut=0;ut<Y.added.length;ut++){let _t=Y.added[ut],Ft=R.indexOf(_t);if(Ft===-1){for(let Z=0;Z<L.length;Z++)if(Z>=R.length){R.push(_t),Ft=Z;break}else if(R[Z]===null){R[Z]=_t,Ft=Z;break}if(Ft===-1)break}let ht=L[Ft];ht&&ht.connect(_t)}}function N(Y,ut){ut===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ut.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let ut=Y.near,_t=Y.far;m.texture!==null&&(m.depthNear>0&&(ut=m.depthNear),m.depthFar>0&&(_t=m.depthFar)),P.near=S.near=y.near=ut,P.far=S.far=y.far=_t,(C!==P.near||F!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),C=P.near,F=P.far),P.layers.mask=Y.layers.mask|6,y.layers.mask=P.layers.mask&-5,S.layers.mask=P.layers.mask&-3;let Ft=Y.parent,ht=P.cameras;N(P,Ft);for(let Z=0;Z<ht.length;Z++)N(ht[Z],Ft);P.projectionMatrix.copy(y.projectionMatrix),P.projectionMatrixInverse.copy(y.projectionMatrixInverse),v===null&&Y.isPerspectiveCamera&&(v={camera:Y,fov:Y.fov,zoom:Y.zoom}),H(Y,P,Ft)};function H(Y,ut,_t){_t===null?Y.matrix.copy(ut.matrixWorld):(Y.matrix.copy(_t.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ut.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ut.projectionMatrix),Y.projectionMatrixInverse.copy(ut.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Is*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Y){return x[Y]};let $=null;function at(Y,ut){if(h=ut.getViewerPose(c||o),p=ut,h!==null){let _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let Ft=!1;_t.length!==P.cameras.length&&(P.cameras.length=0,Ft=!0);for(let pt=0;pt<_t.length;pt++){let Et=_t[pt],Bt=null;if(f!==null)Bt=f.getViewport(Et);else{let Mt=d.getViewSubImage(u,Et);Bt=Mt.viewport,pt===0&&(t.setRenderTargetTextures(E,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(E))}let tt=A[pt];tt===void 0&&(tt=new ze,tt.layers.enable(pt),tt.viewport=new xe,A[pt]=tt),tt.matrix.fromArray(Et.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Et.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),pt===0&&(P.matrix.copy(tt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ft===!0&&P.cameras.push(tt)}let ht=i.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let pt=d.getDepthInformation(_t[0]);pt&&pt.isValid&&pt.texture&&m.init(pt,i.renderState)}if(ht&&ht.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let pt=0;pt<_t.length;pt++){let Et=_t[pt].camera;if(Et){let Bt=x[Et];Bt||(Bt=new Xr,x[Et]=Bt);let tt=d.getCameraImage(Et);Bt.sourceTexture=tt}}}}for(let _t=0;_t<L.length;_t++){let Ft=R[_t],ht=L[_t];Ft!==null&&ht!==void 0&&ht.update(Ft,ut,c||o)}$&&$(Y,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),p=null}let yt=new V0;yt.setAnimationLoop(at),this.setAnimationLoop=function(Y){$=Y},this.dispose=function(){}}},vS=new Qt,tg=new ne;tg.set(-1,0,0,0,1,0,0,0,1);function yS(s,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,ff(s)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function i(m,x,b,w,E){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),d(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),u(m,x),x.isMeshPhysicalMaterial&&f(m,x,E)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),_(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,b,w):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===He&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===He&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let b=t.get(x),w=b.envMap,E=b.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(vS.makeRotationFromEuler(E)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(tg),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,b,w){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*b,m.scale.value=w*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function d(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function u(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function f(m,x,b){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===He&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function _(m,x){let b=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function MS(s,t,e,n){let i={},r={};function o(b,w){let E=w.program;n.uniformBlockBinding(b,E,i[b.id])}function a(b,w){let E=i[b.id];E===void 0&&(p(b),E=l(b),i[b.id]=E,b.addEventListener("dispose",m));let L=w.program;n.updateUBOMapping(b,L);let R=t.render.frame;r[b.id]!==R&&(c(b),r[b.id]=R)}function l(b){let w=s.createBuffer(),E=b.__size,L=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,E,L),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function c(b){let w=i[b.id],E=b.uniforms,L=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let R=0,g=E.length;R<g;R++){let M=E[R];if(Array.isArray(M))for(let v=0,y=M.length;v<y;v++)h(M[v],R,v,L);else h(M,R,0,L)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(b,w,E,L){if(u(b,w,E,L)===!0){let R=b.__offset,g=b.value;if(Array.isArray(g)){let M=0;for(let v=0;v<g.length;v++){let y=g[v],S=_(y,!0);d(y,b.__data,M),M+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,b.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,R,b.__data)}}function d(b,w,E){typeof b=="number"||typeof b=="boolean"?w[E]=b:b.isMatrix3?(w[E]=b.elements[0],w[E+1]=b.elements[1],w[E+2]=b.elements[2],w[E+3]=0,w[E+4]=b.elements[3],w[E+5]=b.elements[4],w[E+6]=b.elements[5],w[E+7]=0,w[E+8]=b.elements[6],w[E+9]=b.elements[7],w[E+10]=b.elements[8],w[E+11]=0):ArrayBuffer.isView(b)?w.set(b.subarray(0,w.length-E),E):b.toArray(w,E)}function u(b,w,E,L){let R=b.value,g=w+"_"+E;if(Array.isArray(R)){L[g]===void 0&&(L[g]=[]);let M=L[g],v=!1;for(let y=0;y<R.length;y++)f(R[y],M,y)===!0&&(v=!0);return v}return f(R,L,g)}function f(b,w,E){if(w[E]===void 0)return typeof b=="number"||typeof b=="boolean"?w[E]=b:ArrayBuffer.isView(b)?w[E]=b.slice():w[E]=b.clone(),!0;{let L=w[E];if(typeof b=="number"||typeof b=="boolean"){if(L!==b)return w[E]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(L.equals(b)===!1)return L.copy(b),!0}}return!1}function p(b){let w=b.uniforms,E=0,L=16;for(let g=0,M=w.length;g<M;g++){let v=Array.isArray(w[g])?w[g]:[w[g]];for(let y=0,S=v.length;y<S;y++){let A=v[y],P=Array.isArray(A.value)?A.value:[A.value],C=Array.isArray(w[g])||Array.isArray(A.value),F=E;for(let B=0,V=P.length;B<V;B++){let N=P[B],H=_(N,C),$=E%L,at=$%H.boundary,yt=$+at;E+=at,yt!==0&&L-yt<H.storage&&(E+=L-yt),B===0&&(F=E),E+=H.storage}let O=A.type==="int"?Int32Array:A.type==="uint"?Uint32Array:Float32Array;A.__data=new O((E-F)/Float32Array.BYTES_PER_ELEMENT),A.__offset=F}}let R=E%L;return R>0&&(E+=L-R),b.__size=E,b.__cache={},this}function _(b,w){let E={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(E.boundary=4,E.storage=4):b.isVector2?(E.boundary=8,E.storage=8):b.isVector3||b.isColor?(E.boundary=16,E.storage=12):b.isVector4?(E.boundary=16,E.storage=16):b.isMatrix3?(E.boundary=16,E.storage=48):b.isMatrix4?(E.boundary=16,E.storage=64):b.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(E.boundary=16,E.storage=b.byteLength):It("WebGLRenderer: Unsupported uniform value type.",b),w===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(b){let w=b.target;w.removeEventListener("dispose",m),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function x(){for(let b in i)s.deleteBuffer(i[b]);i={},r={}}return{bind:o,update:a,dispose:x}}var bS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null;function SS(){return mi===null&&(mi=new sn(bS,16,16,Di,Rn),mi.name="DFG_LUT",mi.minFilter=Ie,mi.magFilter=Ie,mi.wrapS=vn,mi.wrapT=vn,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}var Vl=class{constructor(t={}){let{canvas:e=cf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=bn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=f,m=new Set([ll,al,xo]),x=new Set([bn,Nn,er,us,sl,rl]),b=new Uint32Array(4),w=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},L=null,R=null,g=[],M=[],v=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,S=!1,A=null,P=null,C=null,F=null;this._outputColorSpace=ke;let O=0,B=0,V=null,N=-1,H=null,$=new xe,at=new xe,yt=null,Y=new Lt(0),ut=0,_t=e.width,Ft=e.height,ht=1,Z=null,K=null,pt=new xe(0,0,_t,Ft),Et=new xe(0,0,_t,Ft),Bt=!1,tt=new ai,Mt=new Gr,mt=!1,dt=!1,ft=new Qt,kt=new U,Dt=new xe,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kt=!1;function ee(){return V===null?ht:1}let z=n;function Ae(I,G){return e.getContext(I,G)}let oe,Se,X,vt,nt,gt,D,T,W,st,q,xt,bt,et,rt,Tt,k,ot,it,Rt,wt,At,Yt;try{let I={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),z===null){let G="webgl2";if(z=Ae(G,I),z===null)throw Ae(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(I){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),qt("WebGLRenderer: "+I.message),I}function ce(){oe=new UM(z),oe.init(),wt=new j0(z,oe),Se=new EM(z,oe,t,wt),X=new mS(z,oe),Se.reversedDepthBuffer&&u&&X.buffers.depth.setReversed(!0),P=z.createFramebuffer(),C=z.createFramebuffer(),F=z.createFramebuffer(),vt=new BM(z),nt=new eS,gt=new gS(z,oe,X,nt,Se,wt,vt),D=new NM(y),T=new z_(z),At=new bM(z,T),W=new FM(z,T,vt,At),st=new zM(z,W,T,At,vt),ot=new kM(z,Se,gt),rt=new wM(nt),q=new tS(y,D,oe,Se,At,rt),xt=new yS(y,nt),bt=new iS,et=new cS(oe),k=new MM(y,D,X,st,p,l),Tt=new pS(y,st,Se),Yt=new MS(z,vt,Se,X),it=new SM(z,oe,vt),Rt=new OM(z,oe,vt),vt.programs=q.programs,y.capabilities=Se,y.extensions=oe,y.properties=nt,y.renderLists=bt,y.shadowMap=Tt,y.state=X,y.info=vt}_!==bn&&(v=new GM(_,e.width,e.height,a,i,r));let St=new Lf(y,z);this.xr=St,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let I=oe.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=oe.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(I){I!==void 0&&(ht=I,this.setSize(_t,Ft,!1))},this.getSize=function(I){return I.set(_t,Ft)},this.setSize=function(I,G,j=!0){if(St.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=I,Ft=G,e.width=Math.floor(I*ht),e.height=Math.floor(G*ht),j===!0&&(e.style.width=I+"px",e.style.height=G+"px"),v!==null&&v.setSize(e.width,e.height),this.setViewport(0,0,I,G)},this.getDrawingBufferSize=function(I){return I.set(_t*ht,Ft*ht).floor()},this.setDrawingBufferSize=function(I,G,j){_t=I,Ft=G,ht=j,e.width=Math.floor(I*j),e.height=Math.floor(G*j),this.setViewport(0,0,I,G)},this.setEffects=function(I){if(_===bn){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let G=0;G<I.length;G++)if(I[G].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy($)},this.getViewport=function(I){return I.copy(pt)},this.setViewport=function(I,G,j,J){I.isVector4?pt.set(I.x,I.y,I.z,I.w):pt.set(I,G,j,J),X.viewport($.copy(pt).multiplyScalar(ee()).round())},this.getScissor=function(I){return I.copy(Et)},this.setScissor=function(I,G,j,J){I.isVector4?Et.set(I.x,I.y,I.z,I.w):Et.set(I,G,j,J),X.scissor(at.copy(Et).multiplyScalar(ee()).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(I){X.setScissorTest(Bt=I)},this.setOpaqueSort=function(I){Z=I},this.setTransparentSort=function(I){K=I},this.getClearColor=function(I){return I.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(I=!0,G=!0,j=!0){let J=0;if(I){let Q=!1;if(V!==null){let Pt=V.texture.format;Q=m.has(Pt)}if(Q){let Pt=V.texture.type,Gt=x.has(Pt),Ct=k.getClearColor(),Ot=k.getClearAlpha(),$t=Ct.r,re=Ct.g,de=Ct.b;Gt?(b[0]=$t,b[1]=re,b[2]=de,b[3]=Ot,z.clearBufferuiv(z.COLOR,0,b)):(w[0]=$t,w[1]=re,w[2]=de,w[3]=Ot,z.clearBufferiv(z.COLOR,0,w))}else J|=z.COLOR_BUFFER_BIT}G&&(J|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(J|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&z.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),A=I},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),k.dispose(),bt.dispose(),et.dispose(),gt.dispose(),nt.dispose(),D.dispose(),st.dispose(),W.dispose(),At.dispose(),Yt.dispose(),q.dispose(),St.dispose(),St.removeEventListener("sessionstart",Gf),St.removeEventListener("sessionend",Vf),ps.stop()};function Jt(I){I.preventDefault(),Or("WebGLRenderer: Context Lost."),S=!0}function ae(){Or("WebGLRenderer: Context Restored."),S=!1;let I=vt.autoReset,G=Tt.enabled,j=Tt.autoUpdate,J=Tt.needsUpdate,Q=Tt.type;ce(),vt.autoReset=I,Tt.enabled=G,Tt.autoUpdate=j,Tt.needsUpdate=J,Tt.type=Q}function Ut(I){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Ee(I){let G=I.target;G.removeEventListener("dispose",Ee),Ze(G)}function Ze(I){Fi(I),nt.remove(I)}function Fi(I){let G=nt.get(I).programs;G!==void 0&&(G.forEach(function(j){q.releaseProgram(j)}),I.isShaderMaterial&&q.releaseShaderCache(I))}this.renderBufferDirect=function(I,G,j,J,Q,Pt){G===null&&(G=Zt);let Gt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ct=Fg(I,G,j,J,Q);X.setMaterial(J,Gt);let Ot=j.index,$t=1;if(J.wireframe===!0){if(Ot=W.getWireframeAttribute(j),Ot===void 0)return;$t=2}let re=j.drawRange,de=j.attributes.position,Wt=re.start*$t,fe=(re.start+re.count)*$t;Pt!==null&&(Wt=Math.max(Wt,Pt.start*$t),fe=Math.min(fe,(Pt.start+Pt.count)*$t)),Ot!==null?(Wt=Math.max(Wt,0),fe=Math.min(fe,Ot.count)):de!=null&&(Wt=Math.max(Wt,0),fe=Math.min(fe,de.count));let Ve=fe-Wt;if(Ve<0||Ve===1/0)return;At.setup(Q,J,Ct,j,Ot);let Ce,Re=it;if(Ot!==null&&(Ce=T.get(Ot),Re=Rt,Re.setIndex(Ce)),Q.isMesh)J.wireframe===!0?(X.setLineWidth(J.wireframeLinewidth*ee()),Re.setMode(z.LINES)):Re.setMode(z.TRIANGLES);else if(Q.isLine){let ln=J.linewidth;ln===void 0&&(ln=1),X.setLineWidth(ln*ee()),Q.isLineSegments?Re.setMode(z.LINES):Q.isLineLoop?Re.setMode(z.LINE_LOOP):Re.setMode(z.LINE_STRIP)}else Q.isPoints?Re.setMode(z.POINTS):Q.isSprite&&Re.setMode(z.TRIANGLES);if(Q.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))Re.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let ln=Q._multiDrawStarts,Xt=Q._multiDrawCounts,xn=Q._multiDrawCount,ve=Ot?T.get(Ot).bytesPerElement:1,ms=nt.get(J).currentProgram.getUniforms();for(let cn=0;cn<xn;cn++)ms.setValue(z,"_gl_DrawID",cn),Re.render(ln[cn]/ve,Xt[cn])}else if(Q.isInstancedMesh)Re.renderInstances(Wt,Ve,Q.count);else if(j.isInstancedBufferGeometry){let ln=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Xt=Math.min(j.instanceCount,ln);Re.renderInstances(Wt,Ve,Xt)}else Re.render(Wt,Ve)};function Hf(I,G,j,J){A!==null&&I.isNodeMaterial&&A.setObject(J,I),mt===!0&&rt.setState(I,j,!1),I.transparent===!0&&I.side===en&&I.forceSinglePass===!1?(I.side=He,I.needsUpdate=!0,Co(I,G,J),I.side=Li,I.needsUpdate=!0,Co(I,G,J),I.side=en):Co(I,G,J)}this.compile=function(I,G,j=null){j===null&&(j=I),A!==null&&A.renderStart(I,G,j),R=et.get(j),R.init(G),M.push(R),j.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(R.pushLight(Q),Q.castShadow&&R.pushShadow(Q))}),I!==j&&I.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(R.pushLight(Q),Q.castShadow&&R.pushShadow(Q))}),R.setupLights(),A!==null&&A.updateLights(R.state.lightsArray),dt=this.localClippingEnabled,mt=rt.init(this.clippingPlanes,dt),mt===!0&&rt.setGlobalState(this.clippingPlanes,G),A!==null&&Tt.render(R.state.shadowsArray,j,G);let J=new Set;return I.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Pt=Q.material;if(Pt)if(Array.isArray(Pt))for(let Gt=0;Gt<Pt.length;Gt++){let Ct=Pt[Gt];Hf(Ct,j,G,Q),J.add(Ct)}else Hf(Pt,j,G,Q),J.add(Pt)}),R=M.pop(),A!==null&&A.renderEnd(),J},this.compileAsync=function(I,G,j=null){let J=this.compile(I,G,j);return new Promise(Q=>{function Pt(){if(J.forEach(function(Gt){let Ot=nt.get(Gt).currentProgram;(Ot===void 0||Ot.isReady())&&J.delete(Gt)}),J.size===0){Q(I);return}setTimeout(Pt,10)}oe.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Pu=null;function Ng(I){Pu&&Pu(I)}function Gf(){ps.stop()}function Vf(){ps.start()}let ps=new V0;ps.setAnimationLoop(Ng),typeof self<"u"&&ps.setContext(self),this.setAnimationLoop=function(I){Pu=I,St.setAnimationLoop(I),I===null?ps.stop():ps.start()},St.addEventListener("sessionstart",Gf),St.addEventListener("sessionend",Vf),this.render=function(I,G){if(G!==void 0&&G.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;A!==null&&A.renderStart(I,G);let j=St.enabled===!0&&St.isPresenting===!0,J=v!==null&&(V===null||j)&&v.begin(y,V);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&(St.cameraAutoUpdate===!0&&St.updateCamera(G),G=St.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,G,V),R=et.get(I,M.length),R.init(G),R.state.textureUnits=gt.getTextureUnits(),M.push(R),ft.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Mt.setFromArrayCamera(G):tt.setFromProjectionMatrix(ft,wn,G.reversedDepth),dt=this.localClippingEnabled,mt=rt.init(this.clippingPlanes,dt),L=bt.get(I,g.length),L.init(),g.push(L),this.info.render.frame++,St.enabled===!0&&St.isPresenting===!0){let Gt=y.xr.getDepthSensingMesh();Gt!==null&&Iu(Gt,G,-1/0,y.sortObjects)}Iu(I,G,0,y.sortObjects),L.finish(),A!==null&&A.updateLights(R.state.lightsArray),y.sortObjects===!0&&L.sort(Z,K),Kt=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,Kt&&k.addToRenderList(L,I),this.info.autoReset===!0&&this.info.reset(),mt===!0&&rt.beginShadows();let Q=R.state.shadowsArray;if(Tt.render(Q,I,G),mt===!0&&rt.endShadows(),(J&&v.hasRenderPass())===!1){let Gt=L.opaque,Ct=L.transmissive;if(R.setupLights(),G.isArrayCamera){let Ot=G.cameras;if(Ct.length>0)for(let $t=0,re=Ot.length;$t<re;$t++){let de=Ot[$t];Xf(Gt,Ct,I,de)}Kt&&k.render(I);for(let $t=0,re=Ot.length;$t<re;$t++){let de=Ot[$t];Wf(L,I,de,de.viewport)}}else Ct.length>0&&Xf(Gt,Ct,I,G),Kt&&k.render(I),Wf(L,I,G)}V!==null&&B===0&&(gt.updateMultisampleRenderTarget(V),gt.updateRenderTargetMipmap(V)),J&&v.end(y),I.isScene===!0&&I.onAfterRender(y,I,G),At.resetDefaultState(),N=-1,H=null,M.pop(),M.length>0?(R=M[M.length-1],gt.setTextureUnits(R.state.textureUnits),mt===!0&&rt.setGlobalState(y.clippingPlanes,R.state.camera)):R=null,g.pop(),g.length>0?L=g[g.length-1]:L=null,A!==null&&A.renderEnd()};function Iu(I,G,j,J){if(I.visible===!1)return;if(I.layers.test(G.layers)){if(I.isGroup)j=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(G);else if(I.isLight)R.pushLight(I),I.castShadow&&R.pushShadow(I);else if(I.isSprite){let Gt=G.isArrayCamera?Mt:tt;if(!I.frustumCulled||I.intersectsFrustum(Gt)){J&&Dt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ft);let Ct=st.update(I),Ot=I.material;Ot.visible&&L.push(I,Ct,Ot,j,Dt.z,null,G)}}else if(I.isMesh||I.isLine||I.isPoints){let Gt=G.isArrayCamera?Mt:tt;if(!I.frustumCulled||I.intersectsFrustum(Gt)){let Ct=st.update(I),Ot=I.material;if(J&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Dt.copy(I.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Dt.copy(Ct.boundingSphere.center)),Dt.applyMatrix4(I.matrixWorld).applyMatrix4(ft)),Array.isArray(Ot)){let $t=Ct.groups;for(let re=0,de=$t.length;re<de;re++){let Wt=$t[re],fe=Ot[Wt.materialIndex];fe&&fe.visible&&L.push(I,Ct,fe,j,Dt.z,Wt,G)}}else Ot.visible&&L.push(I,Ct,Ot,j,Dt.z,null,G)}}}let Pt=I.children;for(let Gt=0,Ct=Pt.length;Gt<Ct;Gt++)Iu(Pt[Gt],G,j,J)}function Wf(I,G,j,J){let{opaque:Q,transmissive:Pt,transparent:Gt}=I;R.setupLightsView(j),mt===!0&&rt.setGlobalState(y.clippingPlanes,j),J&&X.viewport($.copy(J)),Q.length>0&&$l(Q,G,j),Pt.length>0&&$l(Pt,G,j),Gt.length>0&&$l(Gt,G,j),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function Xf(I,G,j,J){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[J.id]===void 0){let Wt=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[J.id]=new je(1,1,{generateMipmaps:!0,type:Wt?Rn:bn,minFilter:Gn,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let Pt=R.state.transmissionRenderTarget[J.id],Gt=J.viewport||$;Pt.setSize(Gt.z*y.transmissionResolutionScale,Gt.w*y.transmissionResolutionScale);let Ct=y.getRenderTarget(),Ot=y.getActiveCubeFace(),$t=y.getActiveMipmapLevel();y.setRenderTarget(Pt),y.getClearColor(Y),ut=y.getClearAlpha(),ut<1&&y.setClearColor(16777215,.5),y.clear(),Kt&&k.render(j);let re=y.toneMapping;y.toneMapping=Dn;let de=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),R.setupLightsView(J),mt===!0&&rt.setGlobalState(y.clippingPlanes,J),$l(I,j,J),gt.updateMultisampleRenderTarget(Pt),gt.updateRenderTargetMipmap(Pt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let fe=0,Ve=G.length;fe<Ve;fe++){let Ce=G[fe],{object:Re,geometry:ln,material:Xt,group:xn}=Ce;if(Xt.side===en&&Re.layers.test(J.layers)){let ve=Xt.side;Xt.side=He,Xt.needsUpdate=!0,$f(Re,j,J,ln,Xt,xn),Xt.side=ve,Xt.needsUpdate=!0,Wt=!0}}Wt===!0&&(gt.updateMultisampleRenderTarget(Pt),gt.updateRenderTargetMipmap(Pt))}y.setRenderTarget(Ct,Ot,$t),y.setClearColor(Y,ut),de!==void 0&&(J.viewport=de),y.toneMapping=re}function $l(I,G,j){let J=G.isScene===!0?G.overrideMaterial:null;for(let Q=0,Pt=I.length;Q<Pt;Q++){let Gt=I[Q],{object:Ct,geometry:Ot,group:$t}=Gt,re=Gt.material;re.allowOverride===!0&&J!==null&&(re=J),Ct.layers.test(j.layers)&&$f(Ct,G,j,Ot,re,$t)}}function $f(I,G,j,J,Q,Pt){A!==null&&Q.isNodeMaterial&&A.setObject(I,Q),I.onBeforeRender(y,G,j,J,Q,Pt),I.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Q.onBeforeRender(y,G,j,J,I,Pt),Q.transparent===!0&&Q.side===en&&Q.forceSinglePass===!1?(Q.side=He,Q.needsUpdate=!0,y.renderBufferDirect(j,G,J,Q,I,Pt),Q.side=Li,Q.needsUpdate=!0,y.renderBufferDirect(j,G,J,Q,I,Pt),Q.side=en):y.renderBufferDirect(j,G,J,Q,I,Pt),I.onAfterRender(y,G,j,J,Q,Pt)}function qf(I){let G=0;for(let j of I)j.texture!==null&&G++;return G}function Co(I,G,j){G.isScene!==!0&&(G=Zt);let J=nt.get(I),Q=R.state.lights,Pt=R.state.shadowsArray,Gt=Q.state.version,Ct=q.getParameters(I,Q.state,Pt,G,j,R.state.lightProbeGridArray),Ot=q.getProgramCacheKey(Ct),$t=J.programs;J.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?G.environment:null,J.fog=G.fog;let re=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;J.envMap=D.get(I.envMap||J.environment,re),J.envMapRotation=J.environment!==null&&I.envMap===null?G.environmentRotation:I.envMapRotation,$t===void 0&&(I.addEventListener("dispose",Ee),$t=new Map,J.programs=$t,J.programVariants=new Map);let de=$t.get(Ot);if(de!==void 0){if(J.currentProgram===de&&J.lightsStateVersion===Gt)return Zf(I,Ct),de}else Ct.uniforms=q.getUniforms(I),A!==null&&I.isNodeMaterial&&A.build(I,j,Ct),I.onBeforeCompile(Ct,y),de=q.acquireProgram(Ct,Ot),$t.set(Ot,de),J.uniforms=Ct.uniforms;let Wt=J.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Wt.clippingPlanes=rt.uniform),Zf(I,Ct),J.needsLights=Bg(I),J.lightsStateVersion=Gt,J.needsLights&&(Wt.ambientLightColor.value=Q.state.ambient,Wt.lightProbe.value=Q.state.probe,Wt.sunLights.value=Q.state.sun,Wt.sunLightShadows.value=Q.state.sunShadow,Wt.directionalLights.value=Q.state.directional,Wt.directionalLightShadows.value=Q.state.directionalShadow,Wt.spotLights.value=Q.state.spot,Wt.spotLightShadows.value=Q.state.spotShadow,Wt.rectAreaLights.value=Q.state.rectArea,Wt.ltc_1.value=Q.state.rectAreaLTC1,Wt.ltc_2.value=Q.state.rectAreaLTC2,Wt.pointLights.value=Q.state.point,Wt.pointLightShadows.value=Q.state.pointShadow,Wt.hemisphereLights.value=Q.state.hemi,Wt.sunShadowMatrix.value=Q.state.sunShadowMatrix,Wt.sunShadowCascade.value=Q.state.sunShadowCascade,Wt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Wt.spotLightMatrix.value=Q.state.spotLightMatrix,Wt.spotLightMap.value=Q.state.spotLightMap,Wt.pointShadowMatrix.value=Q.state.pointShadowMatrix),J.numLightProbeGrids=qf(R.state.lightProbeGridArray),J.currentProgram=de,J.uniformsList=null,de}function Ug(I,G,j,J,Q){let Pt=nt.get(I),Gt=Pt.currentProgram.id+","+J+","+Q,Ct=Pt.programVariants.get(Gt);return Ct===void 0?(Ct=Co(I,G,j),Pt.programVariants.set(Gt,Ct)):(Pt.currentProgram=Ct,Pt.uniformsList=null,Pt.outputColorSpace=J,Pt.toneMapping=Q),Ct}function Yf(I){if(I.uniformsList===null){let G=I.currentProgram.getUniforms();I.uniformsList=Eo.seqWithValue(G.seq,I.uniforms)}return I.uniformsList}function Zf(I,G){let j=nt.get(I);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function Fg(I,G,j,J,Q){G.isScene!==!0&&(G=Zt),gt.resetTextureUnits();let Pt=G.fog,Gt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?G.environment:null,Ct=V===null?y.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ue.workingColorSpace,Ot=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,$t=D.get(J.envMap||Gt,Ot),re=J.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,de=!!j.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Wt=!!j.morphAttributes.position,fe=!!j.morphAttributes.normal,Ve=!!j.morphAttributes.color,Ce=Dn;J.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ce=y.toneMapping);let Re=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ln=Re!==void 0?Re.length:0,Xt=nt.get(J),xn=R.state.lights;if(mt===!0&&(dt===!0||I!==H)){let Ne=I===H&&J.id===N;rt.setState(J,I,Ne)}let ve=!1,ms=!1;J.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==xn.state.version||Q.isBatchedMesh&&Xt.batching===!1||!Q.isBatchedMesh&&Xt.batching===!0||Q.isBatchedMesh&&Xt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Xt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Xt.instancing===!1||!Q.isInstancedMesh&&Xt.instancing===!0||Q.isSkinnedMesh&&Xt.skinning===!1||!Q.isSkinnedMesh&&Xt.skinning===!0||Q.isInstancedMesh&&Xt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Xt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Xt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Xt.instancingMorph===!1&&Q.morphTexture!==null||Xt.envMap!==$t||J.fog===!0&&Xt.fog!==Pt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==rt.numPlanes||Xt.numIntersection!==rt.numIntersection)||Xt.vertexAlphas!==re||Xt.vertexTangents!==de||Xt.morphTargets!==Wt||Xt.morphNormals!==fe||Xt.morphColors!==Ve||Xt.morphTargetsCount!==ln||Xt.numLightProbeGrids!==qf(R.state.lightProbeGridArray)?ve=!0:(Xt.outputColorSpace!==Ct||Xt.toneMapping!==Ce)&&(ms=!0):(ve=!0,Xt.__version=J.version);let cn=Xt.currentProgram;(ve===!0||ms===!0)&&(cn=ms===!0?Ug(J,G,Q,Ct,Ce):Co(J,G,Q),A&&J.isNodeMaterial&&A.onUpdateProgram(J,cn,Xt));let ql=!1,Oi=!1,gs=!1,ge=cn.getUniforms(),nn=Xt.uniforms;if(X.useProgram(cn.program)&&(ql=!0,Oi=!0,gs=!0),J.id!==N&&(N=J.id,Oi=!0),ql||H!==I){X.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),ge.setValue(z,"projectionMatrix",I.projectionMatrix),ge.setValue(z,"viewMatrix",I.matrixWorldInverse);let Je=ge.map.cameraPosition;Je!==void 0&&Je.setValue(z,kt.setFromMatrixPosition(I.matrixWorld)),Se.logarithmicDepthBuffer&&ge.setValue(z,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ge.setValue(z,"isOrthographic",I.isOrthographicCamera===!0),H!==I&&(H=I,Oi=!0,gs=!0)}if(Xt.needsLights&&(xn.state.sunShadowMap.length>0&&ge.setValue(z,"sunShadowMap",xn.state.sunShadowMap,gt),xn.state.directionalShadowMap.length>0&&ge.setValue(z,"directionalShadowMap",xn.state.directionalShadowMap,gt),xn.state.spotShadowMap.length>0&&ge.setValue(z,"spotShadowMap",xn.state.spotShadowMap,gt),xn.state.pointShadowMap.length>0&&ge.setValue(z,"pointShadowMap",xn.state.pointShadowMap,gt)),Q.isSkinnedMesh){ge.setOptional(z,Q,"bindMatrix"),ge.setOptional(z,Q,"bindMatrixInverse");let Ne=Q.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),ge.setValue(z,"boneTexture",Ne.boneTexture,gt))}Q.isBatchedMesh&&(ge.setOptional(z,Q,"batchingTexture"),ge.setValue(z,"batchingTexture",Q._matricesTexture,gt),ge.setOptional(z,Q,"batchingIdTexture"),ge.setValue(z,"batchingIdTexture",Q._indirectTexture,gt),ge.setOptional(z,Q,"batchingColorTexture"),Q._colorsTexture!==null&&ge.setValue(z,"batchingColorTexture",Q._colorsTexture,gt));let Wn=j.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&ot.update(Q,j,cn),(Oi||Xt.receiveShadow!==Q.receiveShadow)&&(Xt.receiveShadow=Q.receiveShadow,ge.setValue(z,"receiveShadow",Q.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&G.environment!==null&&(nn.envMapIntensity.value=G.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=SS()),Oi){if(ge.setValue(z,"toneMappingExposure",y.toneMappingExposure),Xt.needsLights&&Og(nn,gs),Pt&&J.fog===!0&&xt.refreshFogUniforms(nn,Pt),xt.refreshMaterialUniforms(nn,J,ht,Ft,R.state.transmissionRenderTarget[I.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let Ne=E,Je=0;for(let gi of R.state.lightProbeGridArray)gi.texture!==null&&(Ne.textures[Je]=gi.texture,Ne.min[Je]=gi.boundingBox.min,Ne.max[Je]=gi.boundingBox.max,Ne.resolution[Je]=gi.resolution,Je++);for(let gi in Ne)Ne[gi].length=Je;nn.probesSH.value=Ne.textures,nn.probesMin.value=Ne.min,nn.probesMax.value=Ne.max,nn.probesResolution.value=Ne.resolution}Eo.upload(z,Yf(Xt),nn,gt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Eo.upload(z,Yf(Xt),nn,gt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ge.setValue(z,"center",Q.center),ge.setValue(z,"modelViewMatrix",Q.modelViewMatrix),ge.setValue(z,"normalMatrix",Q.normalMatrix),ge.setValue(z,"modelMatrix",Q.matrixWorld),J.uniformsGroups!==void 0){let Ne=J.uniformsGroups;for(let Je=0,gi=Ne.length;Je<gi;Je++){let Kf=Ne[Je];Yt.update(Kf,cn),Yt.bind(Kf,cn)}}return cn}function Og(I,G){I.ambientLightColor.needsUpdate=G,I.lightProbe.needsUpdate=G,I.sunLights.needsUpdate=G,I.sunLightShadows.needsUpdate=G,I.directionalLights.needsUpdate=G,I.directionalLightShadows.needsUpdate=G,I.pointLights.needsUpdate=G,I.pointLightShadows.needsUpdate=G,I.spotLights.needsUpdate=G,I.spotLightShadows.needsUpdate=G,I.rectAreaLights.needsUpdate=G,I.hemisphereLights.needsUpdate=G}function Bg(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(I,G,j){let J=nt.get(I);J.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),nt.get(I.texture).__webglTexture=G,nt.get(I.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:j,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,G){let j=nt.get(I);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(I,G=0,j=0){V=I,O=G,B=j;let J=null,Q=!1,Pt=!1;if(I){let Ct=nt.get(I);if(Ct.__useDefaultFramebuffer!==void 0){X.bindFramebuffer(z.FRAMEBUFFER,Ct.__webglFramebuffer),$.copy(I.viewport),at.copy(I.scissor),yt=I.scissorTest,X.viewport($),X.scissor(at),X.setScissorTest(yt),N=-1;return}else if(Ct.__webglFramebuffer===void 0)gt.setupRenderTarget(I);else if(Ct.__hasExternalTextures)gt.rebindTextures(I,nt.get(I.texture).__webglTexture,nt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let re=I.depthTexture;if(Ct.__boundDepthTexture!==re){if(re!==null&&nt.has(re)&&(I.width!==re.image.width||I.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");gt.setupDepthRenderbuffer(I)}}let Ot=I.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Pt=!0);let $t=nt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray($t[G])?J=$t[G][j]:J=$t[G],Q=!0):I.samples>0&&gt.useMultisampledRTT(I)===!1?J=nt.get(I).__webglMultisampledFramebuffer:Array.isArray($t)?J=$t[j]:J=$t,$.copy(I.viewport),at.copy(I.scissor),yt=I.scissorTest}else $.copy(pt).multiplyScalar(ht).floor(),at.copy(Et).multiplyScalar(ht).floor(),yt=Bt;if(j!==0&&(J=P),X.bindFramebuffer(z.FRAMEBUFFER,J)&&X.drawBuffers(I,J),X.viewport($),X.scissor(at),X.setScissorTest(yt),Q){let Ct=nt.get(I.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ct.__webglTexture,j)}else if(Pt){let Ct=G;for(let Ot=0;Ot<I.textures.length;Ot++){let $t=nt.get(I.textures[Ot]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ot,$t.__webglTexture,j,Ct)}}else if(I!==null&&j!==0){let Ct=nt.get(I.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ct.__webglTexture,j)}N=-1};function Jf(I){let G=nt.get(I);return(G.__readFormat!==I.format||G.__readType!==I.type)&&(G.__readFormat=I.format,G.__readType=I.type,G.__formatReadable=Se.textureFormatReadable(I.format),G.__typeReadable=Se.textureTypeReadable(I.type)),G}this.readRenderTargetPixels=function(I,G,j,J,Q,Pt,Gt,Ct=0){if(!(I&&I.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=nt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ot=Ot[Gt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot){X.bindFramebuffer(z.FRAMEBUFFER,Ot);try{let $t=I.textures[Ct],re=$t.format,de=$t.type;I.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ct);let Wt=Jf($t);if(Wt.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=I.width-J&&j>=0&&j<=I.height-Q&&z.readPixels(G,j,J,Q,wt.convert(re),wt.convert(de),Pt)}finally{let $t=V!==null?nt.get(V).__webglFramebuffer:null;X.bindFramebuffer(z.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(I,G,j,J,Q,Pt,Gt,Ct=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=nt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ot=Ot[Gt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot)if(G>=0&&G<=I.width-J&&j>=0&&j<=I.height-Q){X.bindFramebuffer(z.FRAMEBUFFER,Ot);let $t=I.textures[Ct],re=$t.format,de=$t.type;I.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ct);let Wt=Jf($t);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,fe),z.bufferData(z.PIXEL_PACK_BUFFER,Pt.byteLength,z.STREAM_READ),z.readPixels(G,j,J,Q,wt.convert(re),wt.convert(de),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Ve=V!==null?nt.get(V).__webglFramebuffer:null;X.bindFramebuffer(z.FRAMEBUFFER,Ve);let Ce=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await h0(z,Ce,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,fe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Pt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(fe),z.deleteSync(Ce),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,G=null,j=0){let J=Math.pow(2,-j),Q=Math.floor(I.image.width*J),Pt=Math.floor(I.image.height*J),Gt=G!==null?G.x:0,Ct=G!==null?G.y:0;gt.setTexture2D(I,0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,Gt,Ct,Q,Pt),X.unbindTexture()},this.copyTextureToTexture=function(I,G,j=null,J=null,Q=0,Pt=0){let Gt,Ct,Ot,$t,re,de,Wt,fe,Ve,Ce=I.isCompressedTexture?I.mipmaps[Pt]:I.image;if(j!==null)Gt=j.max.x-j.min.x,Ct=j.max.y-j.min.y,Ot=j.isBox3?j.max.z-j.min.z:1,$t=j.min.x,re=j.min.y,de=j.isBox3?j.min.z:0;else{let ge=Math.pow(2,-Q);Gt=Math.floor(Ce.width*ge),Ct=Math.floor(Ce.height*ge),I.isDataArrayTexture?Ot=Ce.depth:I.isData3DTexture?Ot=Math.floor(Ce.depth*ge):Ot=1,$t=0,re=0,de=0}J!==null?(Wt=J.x,fe=J.y,Ve=J.z):(Wt=0,fe=0,Ve=0);let Re=wt.convert(G.format),ln=wt.convert(G.type),Xt;G.isData3DTexture?(gt.setTexture3D(G,0),Xt=z.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(gt.setTexture2DArray(G,0),Xt=z.TEXTURE_2D_ARRAY):(gt.setTexture2D(G,0),Xt=z.TEXTURE_2D),X.activeTexture(z.TEXTURE0),X.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,G.flipY),X.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),X.pixelStorei(z.UNPACK_ALIGNMENT,G.unpackAlignment);let xn=X.getParameter(z.UNPACK_ROW_LENGTH),ve=X.getParameter(z.UNPACK_IMAGE_HEIGHT),ms=X.getParameter(z.UNPACK_SKIP_PIXELS),cn=X.getParameter(z.UNPACK_SKIP_ROWS),ql=X.getParameter(z.UNPACK_SKIP_IMAGES);X.pixelStorei(z.UNPACK_ROW_LENGTH,Ce.width),X.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ce.height),X.pixelStorei(z.UNPACK_SKIP_PIXELS,$t),X.pixelStorei(z.UNPACK_SKIP_ROWS,re),X.pixelStorei(z.UNPACK_SKIP_IMAGES,de);let Oi=I.isDataArrayTexture||I.isData3DTexture,gs=G.isDataArrayTexture||G.isData3DTexture;if(I.isDepthTexture){let ge=nt.get(I),nn=nt.get(G),Wn=nt.get(ge.__renderTarget),Ne=nt.get(nn.__renderTarget);X.bindFramebuffer(z.READ_FRAMEBUFFER,Wn.__webglFramebuffer),X.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Je=0;Je<Ot;Je++)Oi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,nt.get(I).__webglTexture,Q,de+Je),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,nt.get(G).__webglTexture,Pt,Ve+Je)),z.blitFramebuffer($t,re,$t+Gt,re+Ct,Wt,fe,Wt+Gt,fe+Ct,z.DEPTH_BUFFER_BIT,z.NEAREST);X.bindFramebuffer(z.READ_FRAMEBUFFER,null),X.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Q!==0||I.isRenderTargetTexture||nt.has(I)){let ge=nt.get(I),nn=nt.get(G);X.bindFramebuffer(z.READ_FRAMEBUFFER,C),X.bindFramebuffer(z.DRAW_FRAMEBUFFER,F);for(let Wn=0;Wn<Ot;Wn++)Oi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ge.__webglTexture,Q,de+Wn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ge.__webglTexture,Q),gs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,nn.__webglTexture,Pt,Ve+Wn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,nn.__webglTexture,Pt),Q!==0?z.blitFramebuffer($t,re,$t+Gt,re+Ct,Wt,fe,Wt+Gt,fe+Ct,z.COLOR_BUFFER_BIT,z.NEAREST):gs?z.copyTexSubImage3D(Xt,Pt,Wt,fe,Ve+Wn,$t,re,Gt,Ct):z.copyTexSubImage2D(Xt,Pt,Wt,fe,$t,re,Gt,Ct);X.bindFramebuffer(z.READ_FRAMEBUFFER,null),X.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else gs?I.isDataTexture||I.isData3DTexture?z.texSubImage3D(Xt,Pt,Wt,fe,Ve,Gt,Ct,Ot,Re,ln,Ce.data):G.isCompressedArrayTexture?z.compressedTexSubImage3D(Xt,Pt,Wt,fe,Ve,Gt,Ct,Ot,Re,Ce.data):z.texSubImage3D(Xt,Pt,Wt,fe,Ve,Gt,Ct,Ot,Re,ln,Ce):I.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Pt,Wt,fe,Gt,Ct,Re,ln,Ce.data):I.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Pt,Wt,fe,Ce.width,Ce.height,Re,Ce.data):z.texSubImage2D(z.TEXTURE_2D,Pt,Wt,fe,Gt,Ct,Re,ln,Ce);X.pixelStorei(z.UNPACK_ROW_LENGTH,xn),X.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ve),X.pixelStorei(z.UNPACK_SKIP_PIXELS,ms),X.pixelStorei(z.UNPACK_SKIP_ROWS,cn),X.pixelStorei(z.UNPACK_SKIP_IMAGES,ql),Pt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&z.generateMipmap(Xt),X.unbindTexture()},this.initRenderTarget=function(I){nt.get(I).__webglFramebuffer===void 0&&gt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?gt.setTextureCube(I,0):I.isData3DTexture?gt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?gt.setTexture2DArray(I,0):gt.setTexture2D(I,0),X.unbindTexture()},this.resetState=function(){O=0,B=0,V=null,X.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var eg={ink:"#1d2747",sky:"#f6e7cc",skyLight:"#fff4dc",groundLight:"#c9a27a",sun:"#fff1d6",wall:"#f4e2c1",trim:"#7fb5a9",floorA:"#f7e5c4",floorB:"#efcfa1",wood:"#c9864e",woodDark:"#9a5d33",woodLight:"#e2a96b",brass:"#e9b949",paper:"#fffdf6",glass:"#bfe3f2",skinA:"#ffd7b5",skinB:"#e9b48a",skinC:"#b97a52",accent:"#e8483a",accent2:"#f5c33b",navy:"#2f3f73",skyTop:"#9fcbea",leaf:"#5aa65a",leafLight:"#79bf5e",grass:"#9fcf72",grassDark:"#7db35a",path:"#e8d3a6",stone:"#b9b2a6"};function ES(s,t,e,n,i=Math.min(.06,Math.min(t,e,n)*.18)){let r=new s.BoxGeometry(t,e,n,3,3,3);if(i<=.002)return r;let o=r.attributes.position,a=r.attributes.normal,l=new s.Vector3,c=new s.Vector3,h=t/2-i,d=e/2-i,u=n/2-i;for(let f=0;f<o.count;f++){l.fromBufferAttribute(o,f),l.set(Math.abs(l.x)<t/2-1e-4?Math.sign(l.x)*(t/2-i)*(Math.abs(l.x)>1e-4?1:0):l.x,Math.abs(l.y)<e/2-1e-4?Math.sign(l.y)*(e/2-i)*(Math.abs(l.y)>1e-4?1:0):l.y,Math.abs(l.z)<n/2-1e-4?Math.sign(l.z)*(n/2-i)*(Math.abs(l.z)>1e-4?1:0):l.z),c.set(Math.max(-h,Math.min(h,l.x)),Math.max(-d,Math.min(d,l.y)),Math.max(-u,Math.min(u,l.z)));let p=l.clone().sub(c);p.lengthSq()>1e-10&&(p.normalize(),l.copy(c).addScaledVector(p,i),a.setXYZ(f,p.x,p.y,p.z)),o.setXYZ(f,l.x,l.y,l.z)}return r.computeBoundingBox(),r.computeBoundingSphere(),r}var Mu=(s,t)=>({box:(e,n,i)=>ES(s,e,n,i),sphere:(e,n=24,i=18,...r)=>new s.SphereGeometry(e,t(n),t(i),...r),capsule:(e,n,i=6,r=14)=>new s.CapsuleGeometry(e,n,t(i),t(r)),cylinder:(e,n,i,r=16,...o)=>new s.CylinderGeometry(e,n,i,t(r),...o),cone:(e,n,i=16,...r)=>new s.ConeGeometry(e,n,t(i),...r),torus:(e,n,i=8,r=18,o)=>new s.TorusGeometry(e,n,t(i),t(r),o)}),wS=(s,t)=>{let e={...Mu(s,t),box:(i,r,o)=>new s.BoxGeometry(i,r,o)},n=(i,r,o)=>new s.BoxGeometry(i,r,o);return{...e,sphere:(i,r,o,a,l,c,h)=>h&&h<Math.PI*.7?n(i*2.02,i*.9,i*2.02).translate(0,i*.62,0):n(i*1.8,i*1.8,i*1.8),capsule:(i,r)=>n(i*2,r+i*2,i*2),cylinder:(i,r,o)=>n(Math.max(i,r)*1.9,o,Math.max(i,r)*1.9),cone:(i,r)=>n(i*1.5,r,i*1.5)}},Df={toon:{shading:"toon",ramp:[120,205,255],outline:.045,segments:1,minSegments:4,hemi:1.7,sun:2.4,palette:{},geometry:Mu},lowpoly:{shading:"standard",flat:!0,roughness:.92,outline:0,segments:.32,minSegments:3,hemi:1.5,sun:2.6,palette:{sky:"#e9efe6",skyLight:"#f5fbff",groundLight:"#b59a7c"},geometry:Mu},clay:{shading:"standard",flat:!1,roughness:1,outline:0,segments:1.4,minSegments:6,hemi:1.45,sun:2.2,boil:12,palette:{sky:"#f3e3d3",skyLight:"#fff1e2",groundLight:"#c79a82",ink:"#3b2b2b"},geometry:Mu},voxel:{shading:"standard",flat:!0,roughness:.85,outline:0,segments:.25,minSegments:3,hemi:1.6,sun:2.4,palette:{sky:"#dcecf5",skyLight:"#f4fbff",groundLight:"#a99070"},geometry:wS}};var Nf={neutral:{brows:0,mouth:"flat"},happy:{brows:.15,mouth:"smile",eyes:"closed"},smile:{brows:.1,mouth:"smile"},angry:{brows:.45,mouth:"frown"},worried:{brows:-.4,mouth:"frown"},shocked:{brows:-.25,lift:.07,mouth:"open",eyes:"wide"},sad:{brows:-.5,mouth:"frown",eyes:"down"},thinking:{brows:.25,mouth:"o"}},ng={idle:[[0,0,.3],[0,0,-.3]],point:[[0,0,-.3],[-1.5,0,-.1]],cheer:[[0,0,-2.6],[0,0,2.6]],slump:[[.3,0,-.1],[.3,0,.1]],think:[[0,0,-.3],[-2.2,0,.75]],carry:[[-1.25,0,-.15],[-1.25,0,.15]],shrug:[[0,0,-1.1],[0,0,1.1]],wave:[[0,0,-.3],[0,0,2.5]],work:[[-1.1,0,-.2],[-1.1,0,.2]]},TS={"!":"#e8483a","?":"#2f3f73","\u2665":"#e8483a","\u2026":"#1d2747","\u266A":"#2a8c86","\u{1F4A2}":"#e8483a","\u2713":"#3f9b5a","\u2717":"#c0392b"};function ig(s,t){let{scene:e,part:n,geo:i,C:r}=s,o={},a=[],l=u=>new se(u,s.material(r.ink));function c(u){let f=document.createElement("canvas");f.width=f.height=128;let p=f.getContext("2d");p.fillStyle="#ffffff",p.strokeStyle=r.ink,p.lineWidth=8,p.beginPath(),p.arc(64,58,46,0,Math.PI*2),p.fill(),p.stroke(),p.beginPath(),p.moveTo(52,100),p.lineTo(64,122),p.lineTo(76,100),p.fill(),p.stroke(),p.fillStyle=TS[u]??r.ink,p.font="bold 64px system-ui, sans-serif",p.textAlign="center",p.textBaseline="middle",p.fillText(u,64,60);let _=new ji(f);_.colorSpace=ke;let m=new Bs(new Ki({map:_,depthTest:!1}));return m.scale.setScalar(.85),m.renderOrder=10,m.userData.live=!0,m}function h(u,f={}){let{x:p=0,z:_=0,ry:m=0,scale:x=1,seated:b=0,skin:w=r.skinA,outfit:E=r.navy,pants:L=r.ink,hair:R="#3b2a20",hairStyle:g="short",hat:M=null,glasses:v=!1,tie:y=null,apron:S=null,accessory:A=null,face:P="neutral",robe:C=!1}=f,F=new we,O=n(i.capsule(.42,C?.75:.55),E);if(O.position.y=.95,F.add(O),S){let Z=n(i.box(.62,.72,.06),S,{outline:t.outline?.05:0});Z.position.set(0,.86,.39),F.add(Z);let K=n(i.box(.5,.06,.05),S,{outline:0});K.position.set(0,1.32,.35),F.add(K)}if(y){let Z=n(i.box(.12,.42,.05),y,{outline:t.outline?.06:0});Z.position.set(0,1.12,.41),F.add(Z);let K=n(i.box(.42,.12,.08),"#ffffff",{outline:t.outline?.05:0});K.position.set(0,1.38,.33),F.add(K)}let B=[];if(!b)for(let Z of[-.18,.18]){let K=new we;K.position.set(Z,.52,0);let pt=n(i.capsule(.13,.28,4,8),L,{outline:0});pt.position.y=-.24,K.add(pt);let Et=n(i.box(.22,.12,.32),r.ink,{outline:0});Et.position.set(0,-.48,.06),K.add(Et),F.add(K),B.push(K)}let V=n(i.sphere(.62,28,22),w,{outline:t.outline});V.position.y=2,F.add(V);let N=new we;N.position.y=2,F.add(N);let H=(Z,K,pt=R,Et=.66)=>{let Bt=n(i.sphere(Et,24,16,0,Math.PI*2,0,Math.PI*Z),pt,{outline:t.outline?.04:0});return Bt.rotation.x=K,N.add(Bt),Bt};if(g==="short"&&H(.45,-.25),g==="bun"){H(.42,-.12);let Z=n(i.sphere(.27,14,12),R);Z.position.set(0,.55,-.35),N.add(Z)}if(g==="bob"&&H(.55,-.4,R,.7),g==="long"){H(.5,-.3,R,.69);let Z=n(i.capsule(.5,.55),R,{outline:t.outline?.03:0});Z.position.set(0,-.35,-.22),Z.scale.z=.6,N.add(Z)}if(g==="ponytail"){H(.45,-.2);let Z=n(i.capsule(.16,.45,4,10),R);Z.position.set(0,.15,-.72),Z.rotation.x=.6,N.add(Z)}if(g==="spiky"){H(.4,-.2);for(let Z=0;Z<6;Z++){let K=n(i.cone(.16,.42,8),R,{outline:0}),pt=Z/6*Math.PI*2;K.position.set(Math.cos(pt)*.32,.52,Math.sin(pt)*.3-.05),K.rotation.set(Math.sin(pt)*.5,0,-Math.cos(pt)*.5),N.add(K)}}if(g==="bald"){let Z=n(i.torus(.5,.13,8,20,Math.PI*1.3),"#e8e8e8",{outline:t.outline?.05:0});Z.rotation.set(Math.PI/2,0,Math.PI*.85),Z.position.y=.05,N.add(Z)}if(g==="cap"){H(.45,-.2,f.capColor??r.accent);let Z=n(i.cylinder(.38,.38,.06,18,1,!1,0,Math.PI),f.capColor??r.accent);Z.position.set(0,.2,.42),Z.rotation.y=Math.PI/2,N.add(Z)}if(g==="curls"){H(.53,-.15);for(let Z=0;Z<7;Z++){let K=n(i.sphere(.25,12,10),R);K.position.set(Math.cos(Z*Math.PI*2/7)*.41,.43+Z%2*.11,Math.sin(Z*Math.PI*2/7)*.39),N.add(K)}}if(M==="chef"){let Z=n(i.cylinder(.5,.5,.22,20),"#ffffff");Z.position.y=.5,N.add(Z);for(let K=0;K<4;K++){let pt=n(i.sphere(.3,14,12),"#ffffff",{outline:t.outline?.04:0});pt.position.set(Math.cos(K*1.57)*.22,.85,Math.sin(K*1.57)*.22),N.add(pt)}}if(M==="straw"){let Z=n(i.cylinder(.95,.95,.05,24),"#e7c46a");Z.position.y=.42,N.add(Z);let K=n(i.cylinder(.5,.56,.32,20),"#e7c46a");K.position.y=.6,N.add(K);let pt=n(i.cylinder(.565,.565,.08,20),r.accent,{outline:0});pt.position.y=.5,N.add(pt)}if(M==="beanie"){let Z=n(i.sphere(.69,22,14,0,Math.PI*2,0,Math.PI*.45),f.hatColor??r.accent);Z.rotation.x=-.15,N.add(Z);let K=n(i.sphere(.16,10,8),"#ffffff");K.position.set(0,.72,-.1),N.add(K)}if(M==="helmet"){let Z=n(i.sphere(.72,22,14,0,Math.PI*2,0,Math.PI*.42),f.hatColor??r.accent2);Z.rotation.x=-.12,N.add(Z);let K=n(i.box(.12,.12,1.2),f.hatColor??r.accent2,{outline:0});K.position.y=.62,N.add(K)}if(M==="crown"){let Z=n(i.cylinder(.42,.42,.28,10,1,!0),r.brass);Z.position.y=.72,N.add(Z)}if(A==="scarf"){let Z=n(i.torus(.35,.11,8,18),f.scarfColor??"#df9862");Z.rotation.x=Math.PI/2,Z.position.y=1.46,F.add(Z)}if(A==="radio"){let Z=n(i.box(.14,.21,.08),r.ink,{outline:0});Z.position.set(-.29,1.37,.37),F.add(Z)}if(A==="badge"){let Z=n(i.box(.19,.24,.06),r.glass,{outline:0});Z.position.set(.19,1.22,.38),F.add(Z)}if(A==="bag"){let Z=n(i.box(.36,.42,.2),"#8a5a3a");Z.position.set(.5,.85,.05),F.add(Z);let K=n(i.box(.06,.9,.06),"#6a4228",{outline:0});K.position.set(.1,1.2,.3),K.rotation.z=.55,F.add(K)}let $=new we;$.position.set(0,2,.56),F.add($);let at=[],yt=[],Y=[];for(let Z of[-.2,.2]){let K=l(i.sphere(.075,10,8));K.position.set(Z,.05,.03),K.scale.y=1.35,$.add(K),at.push(K);let pt=new se(i.sphere(.025,6,6),s.material("#ffffff"));pt.position.set(.025,.04,.06),K.add(pt);let Et=l(i.torus(.07,.022,6,12,Math.PI));Et.position.set(Z,.02,.03),Et.visible=!1,$.add(Et),yt.push(Et);let Bt=l(i.box(.2,.05,.04));Bt.position.set(Z,.25,0),Bt.userData.side=Math.sign(Z),$.add(Bt),Y.push(Bt)}let ut={flat:l(i.box(.16,.04,.04)),smile:l(i.torus(.09,.025,6,12,Math.PI)),frown:l(i.torus(.08,.025,6,12,Math.PI)),open:new se(i.sphere(.1,10,8),s.material("#8c2f2a")),o:new se(i.sphere(.055,8,8),s.material("#8c2f2a"))};ut.smile.rotation.z=Math.PI,ut.open.scale.set(1.3,.9,.5);for(let[Z,K]of Object.entries(ut))K.position.set(0,Z==="frown"?-.25:-.2,0),$.add(K);for(let Z of[-.33,.33]){let K=new se(new Ai(.08,12),new De({color:"#f59a8a",transparent:!0,opacity:.6}));K.position.set(Z,-.08,.02),$.add(K)}if(v)for(let Z of[-.2,.2]){let K=l(i.torus(.13,.025,6,18));K.position.set(Z,.05,.06),$.add(K)}let _t=n(i.sphere(.1,10,8),"#9fd8f2",{outline:t.outline?.1:0});_t.scale.y=1.5,_t.position.set(.55,2.35,.3),_t.visible=!1,F.add(_t);let Ft=[];for(let Z of[-1,1]){let K=new we;K.position.set(Z*.48,1.42,.05);let pt=n(i.capsule(.12,.42,4,8),E,{outline:t.outline?.06:0});pt.position.y=-.3,K.add(pt);let Et=n(i.sphere(.12,10,8),w,{outline:t.outline?.06:0});Et.position.y=-.6,K.add(Et);let Bt=new we;Bt.position.y=-.72,K.add(Bt),K.userData.held=Bt,K.rotation.z=Z*.3,F.add(K),Ft.push(K)}for(let Z of[...Ft,...B])s.bake(Z,new Set([Z.userData.held].filter(Boolean)));s.bake(F,new Set([...Ft,...B,...at,...yt,...Y,...Object.values(ut),_t])),F.position.set(p,b,_),F.rotation.y=m,F.scale.setScalar(x),e.add(F),s.pickable(u,F),F.userData.height=2.8,F.userData.ring=.9*x;let ht={id:u,g:F,base:b,phase:a.length*2.399%(Math.PI*2),brows:Y,eyes:at,closed:yt,mouths:ut,arms:Ft,legs:B,drop:_t,fg:$,tagY:2.95*x+b,top:2.66*x,pose:"idle",bounce:0,talk:0,mouth:"flat",eyeMode:"normal",emote:null,emoteT:0,walk:null,crowd:!!f.crowd};return ht.setFace=(Z="neutral")=>{let{brows:K=0,lift:pt=0,mouth:Et="flat",eyes:Bt="normal"}=typeof Z=="string"?Nf[Z]??Nf.neutral:Z;ht.mouth=Et,ht.eyeMode=Bt;for(let tt of Y)tt.rotation.z=-tt.userData.side*K,tt.position.y=.25+pt;for(let[tt,Mt]of Object.entries(ut))Mt.visible=tt===Et},ht.setPose=Z=>{ht.pose=ng[Z]?Z:"idle"},ht.hold=Z=>{let K=Ft[1].userData.held;K.clear(),Z&&(Z.position.set(0,0,0),K.add(Z))},ht.setFace(P),o[u]=ht,a.push(ht),ht}let d=u=>typeof u=="string"?o[u]:u;return{people:o,FACES:Nf,person:h,crowd:()=>a.filter(u=>u.crowd),talk(u,f=1.4){for(let p of a)p.talk=0;d(u).talk=f},react(u,f,{emote:p,hop:_=!0,sweat:m}={}){u=d(u),u.setFace(f),_&&(u.bounce=1),m!==void 0&&(u.drop.visible=m),u.emote&&(u.emote.removeFromParent(),u.emote=null),p&&(u.emote=c(p),e.add(u.emote),u.emoteT=1.6)},walkTo(u,f,p,_=2.4){return u=d(u),new Promise(m=>{u.walk={from:u.g.position.clone(),to:new U(f,u.base,p),t:0,speed:_,resolve:m}})},face(u,f){u=d(u);let p=s.positionOf(f);u.g.rotation.y=Math.atan2(p.x-u.g.position.x,p.z-u.g.position.z)},figure(u){u=d(u);let f=s.positionOf(u),p=u.g.position.y,[_,m]=s.project(f.x,p+u.top,f.z),[,x]=s.project(f.x,p,f.z);return{x:_,top:m,feet:x}},stance(u){u=d(u);let f=s.positionOf(u),p=u.g.position.y,_=u.g.scale.y;return{head:s.project(f.x,p+u.top,f.z),feet:s.project(f.x,p+.03*_,f.z),floor:s.project(f.x,0,f.z),standing:u.base===0}},animate(u,f,p){let _=t.boil&&!p?Math.floor(u*t.boil)/t.boil:u;for(let m of a){m.bounce=Math.max(0,m.bounce-f*3);let x=0;if(m.walk){let A=m.walk,P=A.from.distanceTo(A.to);A.t=p||!P?1:Math.min(1,A.t+f*A.speed/P),m.g.position.x=Ni.lerp(A.from.x,A.to.x,A.t),m.g.position.z=Ni.lerp(A.from.z,A.to.z,A.t),P&&(m.g.rotation.y=Math.atan2(A.to.x-A.from.x,A.to.z-A.from.z)),x=p?0:Math.sin(_*11),A.t>=1&&(m.walk=null,A.resolve())}m.g.position.y=m.base+(p?0:Math.abs(Math.sin(_*2.2+m.phase))*.04+Math.sin(m.bounce*Math.PI)*.35+Math.abs(x)*.08),m.legs.forEach((A,P)=>{A.rotation.x=x*.6*(P?1:-1)});let[[b,w,E],[L,R,g]]=ng[m.pose],[M,v]=m.arms,y=p?0:Math.sin(_*12)*.2;if(M.rotation.set(b+(x?-x*.5:0),w,E),v.rotation.set(L+(x?x*.5:0),R,g),m.pose==="cheer"&&(v.rotation.z+=y,M.rotation.z-=y),m.pose==="wave"&&!p&&(v.rotation.z=2.5+Math.sin(_*9)*.35),m.pose==="work"&&!p&&(M.rotation.x=-1.1-Math.max(0,Math.sin(_*8))*.7,v.rotation.x=-1.1-Math.max(0,-Math.sin(_*8))*.7),m.talk>0){p||(m.talk=Math.max(0,m.talk-f));let A=p||Math.floor(_*9)%2===0;for(let[P,C]of Object.entries(m.mouths))C.visible=P===(A?"open":"flat");m.pose==="idle"&&v.rotation.set(-.9-(p?.3:Math.abs(Math.sin(_*7))*.6),0,-.2),p||(m.g.position.y+=Math.abs(Math.sin(_*9))*.06)}else if(m.talked)for(let[A,P]of Object.entries(m.mouths))P.visible=A===m.mouth;m.talked=m.talk>0;let S=!p&&m.eyeMode==="normal"&&(_+m.phase*1.7)%3.6<.12;if(m.eyes.forEach(A=>{A.visible=m.eyeMode!=="closed",A.scale.set(m.eyeMode==="wide"?1.35:1,S?.15:m.eyeMode==="wide"?1.8:1.35,1),A.position.y=m.eyeMode==="down"?0:.05}),m.closed.forEach(A=>{A.visible=m.eyeMode==="closed"}),m.drop.visible&&(m.drop.position.y=2.35-(p?.2:_*.6%1*.4)),m.emote){m.emoteT-=p?0:f;let A=s.positionOf(m);m.emote.position.set(A.x+.5*m.g.scale.x,m.g.position.y+m.top+.7+(p?0:Math.sin(_*6)*.05),A.z),m.emoteT<=0&&(m.emote.removeFromParent(),m.emote=null)}}}}}var sg=["observatory","telescope","orrery"];function rg({THREE:s,geo:t,part:e,C:n},i){let r=Math.PI*2;function o(h,d,u,f,p,_,m=0){let x=e(d,u,{outline:m});return x.position.set(f,p,_),h.add(x),x}function a(h,d,u,f){let p=new s.Group;return p.position.set(d,u,f),h.add(p),p}let l=(h,d,u,f,p)=>o(h,t.cylinder(d,d,u,32),p,0,f,0);function c(h,d){o(h,t.cylinder(.28,.19,1.75,24),d,0,0,0);for(let[u,f,p,_]of[[.21,.1,-.85,n.brass],[.105,.35,-1.05,n.ink],[.135,.07,-1.23,n.brass],[.25,.14,-.25,n.brass],[.27,.05,.4,n.brass],[.34,.3,.9,n.brass],[.31,.035,1.055,n.ink],[.25,.04,1.07,"#2a8598"]])l(h,u,f,p,_);o(h,t.sphere(.07,8,6),n.paper,.09,1.09,.1).scale.y=.2}return{observatory(h,{color:d="#247b83"}){l(h,1.82,.32,.16,n.navy),l(h,1.7,2.25,1.42,"#fae1b6"),l(h,1.76,.09,.41,n.brass),l(h,1.84,.23,2.54,n.navy),l(h,1.89,.09,2.68,n.brass);for(let _=0;_<12;_++){let m=a(h,0,0,0);if(m.rotation.y=_*r/12,_%2)o(m,t.box(.13,2,.14),n.wood,0,1.44,1.66);else if(_){o(m,t.cylinder(.37,.37,.13,18),n.navy,0,1.54,1.69).rotation.x=r/4,o(m,t.cylinder(.3,.3,.1,18),"#ffda70",0,1.54,1.74).rotation.x=r/4;for(let x of[0,r/4])o(m,t.box(.055,.63,.04),n.woodDark,0,1.54,1.8).rotation.z=x}}o(h,t.box(1.04,1.67,.18),n.navy,0,1.11,1.68);for(let _ of[-1,1])o(h,t.box(.41,1.49,.1),d,_*.22,1.1,1.78),o(h,t.sphere(.063,8,6),n.brass,_*.1,1.03,1.87);o(h,t.box(1.37,.18,.48),n.woodDark,0,1.96,1.82);for(let _=0;_<2;_++)o(h,t.box(1.62-_*.19,.16,.48),n.stone,0,.08+_*.16,2.21-_*.33);let u=a(h,0,2.72,0);o(u,t.sphere(1.76,36,12,0,r,0,r/4),d,0,0,0);for(let _=0;_<6;_++)o(u,t.torus(1.76,.035,5,24,Math.PI),n.brass,0,0,0).rotation.y=_*r/12;l(u,.22,.16,1.77,n.brass);let f=a(u,0,0,0);f.rotation.set(1.04,0,0,"YXZ");let p=a(f,0,1.74,0);return p.scale.setScalar(1.45),c(p,n.navy),4.8},telescope(h,{color:d=n.navy}){for(let f=0;f<3;f++){let p=a(h,0,0,0);p.rotation.y=f*r/3+Math.PI,o(p,t.box(.16,1.66,.16),n.woodDark,0,.84,.38).rotation.x=-.43,o(p,t.box(.2,.16,.2),n.brass,0,.08,.73)}l(h,.39,.08,.93,n.brass),l(h,.23,.16,1.57,n.brass),l(h,.12,.39,1.79,n.ink);let u=a(h,0,2,0);return u.rotation.x=1.02,c(u,d),2.9},orrery(h,{color:d=n.navy}){l(h,.76,.16,.08,n.woodDark),l(h,.65,.09,.2,n.brass),o(h,t.cylinder(.28,.43,.55),d,0,.51,0),l(h,.56,.11,.83,n.brass),l(h,.08,.8,1.22,n.wood),o(h,t.sphere(.34),"#ffad35",0,1.63,0);for(let[u,f,p,_,m]of[[.65,.12,1.46,n.accent,.85],[1,.21,1.3,"#31a8ad",-.35]]){o(h,t.torus(u,.024,5,36),n.brass,0,p,0).rotation.x=r/4;let x=a(h,0,p,0);x.userData.live=!0,o(x,t.box(u,.046,.046),n.brass,u/2,0,0),o(x,t.sphere(f,16,12),_,u,0,0),u===1&&(o(x,t.torus(.31,.028),n.paper,u,0,0).rotation.x=1.1),i.push({kind:"orbit",mesh:x,speed:m,phase:u===1?.4:3.8})}return 1.97}}}var og=[...sg,"table","desk","chair","stool","bench","counter","shelf","cabinet","crate","barrel","sack","plant","tree","pine","bush","rock","fence","lamp","lantern","sign","rug","papers","cup","jar","oven","stove","cart","bed","stall","well","house","flower","board","clock","bread","pot","anvil","mailbox","easel","books"];function ag(s,t){let{THREE:e,scene:n,part:i,geo:r,box:o,C:a,lod:l}=s,c=[];function h(v,y,S=8,A="rgba(160,110,60,.25)",P=!1){let C=document.createElement("canvas");C.width=C.height=512;let F=C.getContext("2d"),O=512/S;for(let V=0;V<S;V++)for(let N=0;N<S;N++)F.fillStyle=P?(V*7+N*3)%5<2?v:y:(V+N)%2?v:y,P?F.fillRect(0,N*O+V%2*0,512,O):F.fillRect(V*O,N*O,O,O);F.strokeStyle=A,F.lineWidth=3;for(let V=0;V<=S;V++)if(F.beginPath(),F.moveTo(0,V*O),F.lineTo(512,V*O),F.stroke(),!P)F.beginPath(),F.moveTo(V*O,0),F.lineTo(V*O,512),F.stroke();else for(let N=0;N<3;N++){let H=(V*137+N*211)%512;F.beginPath(),F.moveTo(H,V*O),F.lineTo(H,V*O+O),F.stroke()}let B=new e.CanvasTexture(C);return B.colorSpace=e.SRGBColorSpace,B.wrapS=B.wrapT=e.RepeatWrapping,B}function d(v,y,S,A){S.repeat.set(v/A,y/A);let P=t.shading==="toon"?new e.MeshToonMaterial({map:S}):new e.MeshStandardMaterial({map:S,roughness:t.roughness}),C=new e.Mesh(new e.PlaneGeometry(v,y),P);return C.rotation.x=-Math.PI/2,C.receiveShadow=!0,n.add(C),C}function u({w:v=16,d:y=12,floor:S="tiles",wall:A=a.wall,trim:P=a.trim,windows:C=[-4.5,4.5],lamp:F=!0}={}){let O=-y/2,B=-v/2,V=S==="planks"?h(a.woodLight,"#d99a5e",10,"rgba(110,60,30,.35)",!0):h(a.floorA,a.floorB);d(v+8,y+8,V,4).position.set(.5,0,0),o(v+4,6.5,.4,A,.5,0,O-.2,{outline:0,cast:!1}),o(.4,6.5,y+4,A,B-.2,0,.5,{outline:0,cast:!1}),o(v+4,1.6,.2,P,.5,0,O+.02,{outline:0}),o(.2,1.6,y+4,P,B+.02,0,.5,{outline:0}),o(v+4,.15,.3,a.woodDark,.5,1.6,O+.05,{outline:0}),o(.3,.15,y+4,a.woodDark,B+.05,1.6,.5,{outline:0});for(let N of C){o(2.2,3,.12,a.woodDark,N,2.3,O+.1,{outline:t.outline?.03:0});let H=new e.Mesh(new e.PlaneGeometry(1.9,2.7),new e.MeshBasicMaterial({color:a.glass}));H.position.set(N,3.8,O+.18),n.add(H);let $=new e.Mesh(new e.CircleGeometry(.35,20),new e.MeshBasicMaterial({color:"#ffffff"}));$.position.set(N-.3,4.4,O+.19),$.scale.x=1.8,n.add($),o(.08,2.7,.06,a.woodDark,N,2.45,O+.2,{outline:0}),o(1.9,.08,.06,a.woodDark,N,3.75,O+.2,{outline:0});let at=new e.Mesh(new e.PlaneGeometry(1.8,4.5),new e.MeshBasicMaterial({color:"#fff6d8",transparent:!0,opacity:.35}));at.rotation.x=-Math.PI/2,at.rotation.z=.35,at.position.set(N+.9,.012,O+3.2),n.add(at)}if(F)for(let N of C.length?[(C[0]+C.at(-1))/2]:[0]){let H=i(r.cylinder(.02,.02,2.2,6),a.ink,{outline:0});H.position.set(N,5.4,O+3),n.add(H);let $=i(r.cone(.55,.45,18,1,!0),a.accent);$.position.set(N,4.2,O+3),n.add($);let at=new e.Mesh(r.sphere(.16,10,8),new e.MeshBasicMaterial({color:"#fff3c0"}));at.position.set(N,3.98,O+3),n.add(at)}return s.setStage({kind:"room",x0:B,x1:v/2,z0:O,z1:y/2}),{back:O,left:B,w:v,d:y}}let f=(v,y)=>{let S=Math.sin(v*127.1+y*311.7)*43758.5453;return S-Math.floor(S)},p=(v,y)=>{let S=Math.floor(v),A=Math.floor(y),P=v-S,C=y-A,F=P*P*(3-2*P),O=C*C*(3-2*C),B=f(S,A),V=f(S+1,A),N=f(S,A+1),H=f(S+1,A+1);return B+(V-B)*F+(N-B)*O+(B-V-N+H)*F*O},_=(v,y)=>p(v,y)*.6+p(v*2.1,y*2.1)*.28+p(v*4.3,y*4.3)*.12,m=null;function x({w:v=22,d:y=16,path:S=!0,grass:A=6}={}){s.setStage({kind:"yard",x0:-v/2,x1:v/2,z0:-y/2,z1:y/2}),s.frame({landscape:{cam:[0,13,19],look:[0,.4,-1.6],fov:34}},!1);let P=document.createElement("canvas");P.width=P.height=512;let C=P.getContext("2d");C.fillStyle=a.grass,C.fillRect(0,0,512,512);for(let K=0;K<900;K++){let pt=K*97%512,Et=(K*61+(K>>3)*13)%512;C.fillStyle=K%3?a.grassDark:"#b7dc8a",C.fillRect(pt,Et,2,5)}let F=new e.CanvasTexture(P);F.colorSpace=e.SRGBColorSpace,F.wrapS=F.wrapT=e.RepeatWrapping;let O=v+60,B=y+50,V=new e.PlaneGeometry(O,B,s.software?48:120,s.software?40:100);V.rotateX(-Math.PI/2);let N=V.attributes.position,H=(K,pt)=>{let Et=Math.max(0,Math.abs(K)-v/2-3),Bt=Math.max(0,-pt-y/2-4)+Math.max(0,pt-y/2-6)*.3,tt=Math.min(1,Math.hypot(Et,Bt)/12);return tt*tt*(3-2*tt)},$=(K,pt)=>H(K,pt)*(_(K*.08,pt*.08)*3.2-.4),at=new Float32Array(N.count*3),yt=new e.Color("#ffffff"),Y=new e.Color("#cfe0b0"),ut=new e.Color;for(let K=0;K<N.count;K++){let pt=N.getX(K),Et=N.getZ(K);N.setY(K,$(pt,Et)),ut.copy(Y).lerp(yt,Math.min(1,Math.max(0,_(pt*.12+3,Et*.12)*1.6-.3))),at.set([ut.r,ut.g,ut.b],K*3)}V.setAttribute("color",new e.BufferAttribute(at,3)),V.computeVertexNormals();let _t=V.attributes.uv;for(let K=0;K<_t.count;K++)_t.setXY(K,_t.getX(K)*O/6,_t.getY(K)*B/6);let Ft=t.shading==="toon"?new e.MeshToonMaterial({map:F,vertexColors:!0}):new e.MeshStandardMaterial({map:F,vertexColors:!0,roughness:t.roughness}),ht=new e.Mesh(V,Ft);ht.receiveShadow=!0,n.add(ht);let Z=()=>!1;if(S){let K=new e.Shape;K.moveTo(-1,-y),K.bezierCurveTo(-3,-2,3,1,.5,y),K.lineTo(2.3,y),K.bezierCurveTo(5,1,-1,-2,1,-y),K.closePath();let pt=new e.ShapeGeometry(K,48),Et=pt.attributes.position;for(let mt=0;mt<Et.count;mt++)Et.setZ(mt,$(Et.getX(mt),-Et.getY(mt))+.015);pt.computeVertexNormals();let Bt=new e.Mesh(pt,s.material(a.path));Bt.rotation.x=-Math.PI/2,Bt.receiveShadow=!0,n.add(Bt);let tt=K.getPoints(24),Mt=new e.Group;tt.forEach((mt,dt)=>{if(dt%2||Math.abs(mt.y)>y/2+1)return;let ft=i(r.sphere(.13+f(dt,9)*.08,7,5),dt%4?a.stone:"#cfc8bb",{outline:0,cast:!1});ft.scale.y=.55,ft.position.set(mt.x,$(mt.x,-mt.y)+.03,-mt.y),Mt.add(ft)}),n.add(Mt),Z=(mt,dt)=>{let ft=!1,kt=-dt;for(let Dt=0,Zt=tt.length-1;Dt<tt.length;Zt=Dt++){let Kt=tt[Dt],ee=tt[Zt];Kt.y>kt!=ee.y>kt&&mt<(ee.x-Kt.x)*(kt-Kt.y)/(ee.y-Kt.y)+Kt.x&&(ft=!ft)}return ft}}for(let K=0;K<7;K++){let pt=i(r.sphere(6+K%3*2,20,12,0,Math.PI*2,0,Math.PI/2),K%2?a.grassDark:"#8fc47a",{outline:0,cast:!1});pt.position.set(-24+K*8,-1.2,-y/2-20-K%2*4),pt.scale.y=.45,n.add(pt)}A>0&&(m={w:v,d:y,density:A*(s.software?.25:1),inPath:Z,rise:H})}function b(){if(!m)return;let{w:v,d:y,density:S,inPath:A,rise:P}=m;m=null;let C=(dt,ft,kt)=>{let Dt=new e.PlaneGeometry(.1,dt,1,3);Dt.translate(0,dt/2,0);let Zt=Dt.attributes.position;for(let Kt=0;Kt<Zt.count;Kt++){let ee=Zt.getY(Kt)/dt;Zt.setX(Kt,Zt.getX(Kt)*(1-ee*.85)+ft*ee*ee)}return Dt.rotateY(kt),Dt},F=[C(.26,.05,0),C(.2,-.04,2.1),C(.23,.04,4.2),C(.17,.06,1),C(.19,-.05,5.3)],O=new e.BufferGeometry,B=0;for(let dt of F)B+=dt.attributes.position.count;let V=new Float32Array(B*3),N=new Float32Array(B*3),H=new Float32Array(B*3),$=[],at=new e.Color(a.grassDark),yt=new e.Color("#c4e48c"),Y=0;for(let dt of F){let ft=dt.attributes.position;for(let kt=0;kt<ft.count;kt++){V.set([ft.getX(kt),ft.getY(kt),ft.getZ(kt)],(Y+kt)*3),N.set([0,1,0],(Y+kt)*3);let Dt=at.clone().lerp(yt,Math.min(1,ft.getY(kt)/.3));H.set([Dt.r,Dt.g,Dt.b],(Y+kt)*3)}for(let kt of dt.index.array)$.push(kt+Y);Y+=ft.count}O.setAttribute("position",new e.BufferAttribute(V,3)),O.setAttribute("normal",new e.BufferAttribute(N,3)),O.setAttribute("color",new e.BufferAttribute(H,3)),O.setIndex($);let ut=new e.MeshStandardMaterial({vertexColors:!0,side:e.DoubleSide,roughness:1,envMapIntensity:.6});ut.onBeforeCompile=dt=>{dt.uniforms.time=w,dt.vertexShader=`uniform float time;
`+dt.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vec2 ip = instanceMatrix[3].xz; float sway = sin(time * 1.6 + ip.x * 0.55 + ip.y * 0.35) + 0.4 * sin(time * 3.1 + ip.x * 1.7);
        transformed.x += sway * 0.07 * position.y * position.y * 8.0; transformed.z += cos(time * 1.2 + ip.x * 0.4) * 0.03 * position.y * 4.0;`)};let _t=s.layoutItems.filter(dt=>dt.base||dt.person).map(dt=>(dt.person?new e.Box3().setFromObject(dt.person.g):dt.base).clone().expandByScalar(.2)),Ft=v+16,ht=y+14,Z=Math.round(Ft*ht*S),K=new e.Matrix4,pt=new e.Quaternion,Et=new e.Euler,Bt=new e.Vector3,tt=new e.Vector3,Mt=new e.InstancedMesh(O,ut,Z),mt=0;for(let dt=0;dt<Z;dt++){let ft=(f(dt,.31)-.5)*Ft,kt=(f(dt,.77)-.5)*ht-2;if(P(ft,kt)>.05||A(ft,kt)||A(ft+.3,kt)||A(ft-.3,kt)||(tt.set(ft,0,kt),_t.some(Zt=>tt.x>Zt.min.x&&tt.x<Zt.max.x&&tt.z>Zt.min.z&&tt.z<Zt.max.z))||_(ft*.3,kt*.3)<.47)continue;let Dt=.55+f(dt,5.5)*.6;Et.set(0,f(dt,2.2)*6.28,0),pt.setFromEuler(Et),Bt.set(Dt,Dt*(.8+f(dt,3.3)*.6),Dt),K.compose(tt,pt,Bt),Mt.setMatrixAt(mt++,K)}Mt.count=mt,Mt.instanceMatrix.needsUpdate=!0,Mt.receiveShadow=!0,Mt.userData.live=!0,Mt.frustumCulled=!1,n.add(Mt)}let w={value:0},E=(v,y,S,A,P,C=.2,F=.14)=>{for(let O of[-y/2+C,y/2-C])for(let B of[-S/2+C,S/2-C])o(F,A,F,P,O,0,B,{parent:v,outline:t.outline?.02:0})},L=(v,y,S,A,P,C=5,F=[a.leaf,a.leafLight])=>{for(let O=0;O<C;O++){let B=i(r.sphere(P,12,10),F[O%2],{outline:t.outline?.05:0});B.position.set(y+Math.sin(O*1.3)*P*.7,S+O%3*P*.75,A+Math.cos(O*1.3)*P*.7),B.scale.y=1.15,v.add(B)}},R=v=>[a.accent,"#2a8c86",a.accent2,a.navy,"#f08c7e",a.trim,a.paper][v%7],g={...rg(s,c),table(v,{w:y=3,color:S=a.woodLight}){return o(y,.12,1.3,S,0,1.05,0,{parent:v}),E(v,y,1.3,1.05,a.woodDark),1.2},desk(v,{color:y=a.wood}){return o(2.6,.12,1.2,a.woodLight,0,1.05,0,{parent:v}),o(.8,1.05,1.1,y,-.85,0,0,{parent:v}),o(.12,1.05,1.1,y,1.2,0,0,{parent:v}),o(.5,.08,.04,a.brass,-.85,.7,.57,{parent:v,outline:0}),1.2},chair(v,{color:y=a.wood}){return o(.7,.1,.65,a.woodDark,0,.6,0,{parent:v}),o(.7,.8,.1,y,0,.7,-.32,{parent:v}),E(v,.7,.65,.6,a.woodDark,.08,.08),1.5},stool(v,{color:y=a.wood}){let S=i(r.cylinder(.35,.35,.12,16),y);S.position.y=.8,v.add(S);for(let A of[0,2.1,4.2]){let P=i(r.cylinder(.04,.05,.8,6),a.woodDark,{outline:0});P.position.set(Math.sin(A)*.24,.4,Math.cos(A)*.24),v.add(P)}return .9},bench(v,{w:y=3}){o(y,.12,.7,a.woodDark,0,.55,0,{parent:v}),o(y,.7,.12,a.wood,0,.6,-.38,{parent:v});for(let S of[-y/2+.2,y/2-.2])o(.14,.55,.6,a.woodDark,S,0,0,{parent:v});return 1.3},counter(v,{w:y=4,color:S=a.wood,top:A=a.woodLight}){o(y,1.15,1,S,0,0,0,{parent:v}),o(y+.2,.14,1.2,A,0,1.15,0,{parent:v});for(let P=0;P<Math.floor(y/1.1);P++)o(.7,.7,.04,a.woodDark,-y/2+.6+P*1.1,.2,.51,{parent:v,outline:0});return 1.4},shelf(v,{w:y=2,h:S=3.2,items:A=!0}){o(y,S,.1,a.woodDark,0,0,-.28,{parent:v});for(let P of[-y/2,y/2])o(.12,S,.62,a.wood,P,0,0,{parent:v});for(let P of[.05,1.15,2.15,S-.1])o(y,.1,.6,a.wood,0,P,0,{parent:v,outline:0});if(A)for(let P=0;P<3;P++){let C=-y/2+.12;for(;C<y/2-.3;){let F=.12+((C*13.7+P*3)%1+1)%1*.12,O=.5+((C*7.1+P)%1+1)%1*.3,B=o(F,O,.42,R(Math.floor(((C*31+P*5)%7+7)%7)),C+F/2,.15+P*1+(P?.05:0),.02,{parent:v,outline:t.outline?.02:0,cast:!1});((C*17+P)%1+1)%1>.85&&(B.rotation.z=.18),C+=F+.02}}return S},cabinet(v,{color:y=a.trim}){o(.9,2.2,.7,y,0,0,0,{parent:v});for(let S=0;S<3;S++)o(.5,.08,.05,a.brass,0,.5+S*.6,.37,{parent:v,outline:0});return 2.3},crate(v,{color:y="#c99a5b"}){o(1,1,1,y,0,0,0,{parent:v});for(let A of[.1,.85])o(1.04,.1,1.04,a.woodDark,0,A,0,{parent:v,outline:0});let S=i(r.box(.1,1.2,1.04),a.woodDark,{outline:0});return S.rotation.z=.78,S.position.set(0,.5,0),S.scale.set(1,1,1),v.add(S),1.1},barrel(v,{color:y="#b0743f"}){let S=i(r.cylinder(.45,.45,1.1,16),y);S.position.y=.55,S.scale.set(1,1,1),v.add(S);for(let A of[.25,.85]){let P=i(r.torus(.46,.04,6,18),a.ink,{outline:0});P.rotation.x=Math.PI/2,P.position.y=A,v.add(P)}return 1.2},sack(v,{color:y="#d9c08f"}){let S=i(r.sphere(.45,14,12),y);S.position.y=.4,S.scale.set(1,.95,.85),v.add(S);let A=i(r.cone(.2,.3,10),y,{outline:0});return A.position.y=.88,v.add(A),1},plant(v,{s:y=1,pot:S=a.accent}){let A=i(r.cylinder(.32*y,.24*y,.55*y,14),S);return A.position.y=.28*y,v.add(A),L(v,0,.75*y,0,.32*y),1.6*y},tree(v,{s:y=1}){let S=i(r.cylinder(.22*y,.32*y,1.8*y,10),a.woodDark);return S.position.y=.9*y,v.add(S),L(v,0,2.1*y,0,.9*y,6),4*y},pine(v,{s:y=1}){let S=i(r.cylinder(.16*y,.22*y,.9*y,8),a.woodDark);S.position.y=.45*y,v.add(S);for(let A=0;A<3;A++){let P=i(r.cone((1.1-A*.28)*y,1.3*y,10),A%2?a.leaf:"#3f8a4f");P.position.y=(1.3+A*.75)*y,v.add(P)}return 3.6*y},bush(v,{s:y=1}){return L(v,0,.35*y,0,.45*y,4),1*y},flower(v,{color:y=a.accent}){let S=i(r.cylinder(.03,.03,.5,6),a.leaf,{outline:0});S.position.y=.25,v.add(S);for(let P=0;P<5;P++){let C=i(r.sphere(.09,8,6),y,{outline:0});C.position.set(Math.cos(P*1.26)*.1,.55,Math.sin(P*1.26)*.1),v.add(C)}let A=i(r.sphere(.07,8,6),a.accent2,{outline:0});return A.position.y=.57,v.add(A),.7},rock(v,{s:y=1}){let S=i(new e.DodecahedronGeometry(.6*y,0),a.stone);return S.position.y=.35*y,S.scale.y=.7,S.rotation.y=.5,v.add(S),.8*y},fence(v,{w:y=4}){for(let S=-y/2;S<=y/2+.01;S+=.8)o(.14,1,.14,a.woodLight,S,0,0,{parent:v});for(let S of[.35,.75])o(y,.1,.08,a.wood,0,S,0,{parent:v});return 1.1},lamp(v){let y=i(r.cylinder(.05,.08,2.4,8),a.ink);y.position.y=1.2,v.add(y);let S=i(r.cone(.4,.4,14,1,!0),a.accent2);S.position.y=2.5,v.add(S);let A=new e.Mesh(r.sphere(.14,10,8),new e.MeshBasicMaterial({color:"#fff3c0"}));return A.position.y=2.32,v.add(A),2.8},lantern(v){let y=i(r.cylinder(.06,.08,2.2,8),a.ink);y.position.y=1.1,v.add(y);let S=i(r.box(.35,.45,.35),a.accent2);S.position.y=2.4,v.add(S);let A=i(r.cone(.32,.25,4),a.ink,{outline:0});return A.position.y=2.75,A.rotation.y=Math.PI/4,v.add(A),2.9},sign(v,{color:y=a.accent2}){let S=i(r.cylinder(.06,.06,1.6,8),a.woodDark);return S.position.y=.8,v.add(S),o(1.3,.6,.1,y,0,1.4,.05,{parent:v}),2.1},rug(v,{w:y=3,d:S=2,color:A=a.accent}){let P=new e.Mesh(new e.PlaneGeometry(y,S),s.material(A));P.rotation.x=-Math.PI/2,P.position.y=.012,P.receiveShadow=!0,v.add(P);let C=new e.Mesh(new e.PlaneGeometry(y-.4,S-.4),s.material(a.accent2));C.rotation.x=-Math.PI/2,C.position.y=.014,v.add(C);let F=new e.Mesh(new e.PlaneGeometry(y-.6,S-.6),s.material(A));return F.rotation.x=-Math.PI/2,F.position.y=.016,v.add(F),.1},papers(v,{n:y=3,y:S=0}){for(let A=0;A<y;A++)o(.62,.08,.46,[a.paper,"#fff3c8",a.accent2][A%3],A%2*.04,S+A*.09,A%3*.02,{parent:v,outline:t.outline?.03:0});return S+y*.1},books(v,{y=0}){for(let S=0;S<3;S++){let A=o(.7-S*.06,.16,.5,R(S+1),0,y+S*.17,0,{parent:v,outline:t.outline?.03:0});A.rotation.y=(S-1)*.15}return y+.5},cup(v,{y=0,color:S="#cfeaf5"}){let A=i(r.cylinder(.12,.1,.25,12),S,{outline:t.outline?.06:0});return A.position.y=y+.125,v.add(A),y+.3},jar(v,{y=0,color:S=a.accent2}){let A=i(r.cylinder(.18,.2,.4,12),a.glass,{outline:t.outline?.05:0});A.position.y=y+.2,v.add(A);let P=i(r.cylinder(.19,.19,.08,12),S,{outline:0});return P.position.y=y+.44,v.add(P),y+.5},bread(v,{y=0}){for(let S=0;S<3;S++){let A=i(r.capsule(.13,.3,4,10),"#d99a4e",{outline:t.outline?.05:0});A.rotation.z=Math.PI/2,A.position.set(0,y+.14+(S===2?.2:0),(S%2-.5)*.3*(S<2?1:0)),v.add(A)}return y+.5},pot(v,{y=0,color:S=a.ink}){let A=i(r.cylinder(.3,.26,.4,14),S);A.position.y=y+.2,v.add(A);let P=i(r.box(.8,.05,.06),S,{outline:0});return P.position.y=y+.36,v.add(P),y+.5},oven(v){o(1.8,2,1.2,"#c76a45",0,0,0,{parent:v});let y=i(r.sphere(.9,18,10,0,Math.PI*2,0,Math.PI/2),"#c76a45");y.position.y=2,y.scale.z=.66,v.add(y);let S=new e.Mesh(new e.CircleGeometry(.45,18,0,Math.PI),new e.MeshBasicMaterial({color:"#ffb347"}));S.position.set(0,.65,.61),v.add(S);let A=new e.Mesh(new e.CircleGeometry(.3,14,0,Math.PI),new e.MeshBasicMaterial({color:"#fff0a0"}));return A.position.set(0,.65,.62),v.add(A),S.userData.live=!0,c.push({kind:"flicker",mesh:S}),2.9},stove(v){o(1.4,1.1,1,"#e6e1d6",0,0,0,{parent:v});for(let y of[-.35,.35]){let S=i(r.cylinder(.25,.25,.05,14),a.ink,{outline:0});S.position.set(y,1.13,0),v.add(S)}return 1.3},cart(v,{color:y=a.accent}){o(2,.7,1.2,y,0,.5,0,{parent:v});for(let S of[-.7,.7]){let A=i(r.cylinder(.4,.4,.12,14),a.woodDark);A.rotation.x=Math.PI/2,A.position.set(S,.4,.65),v.add(A)}return 1.3},bed(v,{color:y=a.trim}){return o(1.6,.5,2.6,a.woodDark,0,0,0,{parent:v}),o(1.5,.25,2.4,a.paper,0,.5,0,{parent:v}),o(1.52,.2,1.6,y,0,.62,.45,{parent:v}),o(.9,.2,.5,"#ffffff",0,.75,-.9,{parent:v}),1},stall(v,{color:y=a.accent,w:S=3}){o(S,1.1,1.1,a.wood,0,0,0,{parent:v});for(let A of[-S/2+.1,S/2-.1])o(.12,2.6,.12,a.woodDark,A,0,-.45,{parent:v});for(let A=0;A<6;A++){let P=i(r.box(S/6+.02,.08,1.6),A%2?y:"#fffdf6",{outline:0});P.position.set(-S/2+S/12+A*S/6,2.7,.1),P.rotation.x=.28,v.add(P)}return 3},well(v){let y=i(r.cylinder(.85,.9,.9,16,1,!0),a.stone);y.position.y=.45,v.add(y);for(let A of[-.8,.8])o(.12,1.9,.12,a.woodDark,A,.6,0,{parent:v});let S=i(r.cone(1.25,.7,4),a.accent);return S.position.y=2.75,S.rotation.y=Math.PI/4,v.add(S),3.1},house(v,{color:y=a.wall,roof:S=a.accent,w:A=3.4,d:P=3}){o(A,2.4,P,y,0,0,0,{parent:v});let C=i(r.cylinder(.01,P*.78,1.6,4,1),S);C.rotation.y=Math.PI/4,C.scale.set(A/P*1,1,1),C.position.y=3.2,v.add(C),o(.8,1.4,.08,a.woodDark,0,0,P/2+.02,{parent:v});for(let F of[-A/3,A/3])o(.6,.6,.06,a.glass,F,1.2,P/2+.02,{parent:v,outline:t.outline?.03:0});return 4},board(v,{color:y="#2f4a3a"}){o(2.4,1.5,.1,a.woodDark,0,1.2,0,{parent:v}),o(2.2,1.3,.04,y,0,1.3,.06,{parent:v,outline:0});for(let S of[-1,1])o(.1,1.2,.1,a.woodDark,S,0,0,{parent:v});return 2.8},clock(v){let y=i(r.cylinder(.6,.6,.1,30),a.paper,{outline:t.outline?.08:0});y.rotation.x=Math.PI/2,y.position.y=.6,v.add(y);let S=i(r.box(.05,.45,.04),a.ink,{outline:0});return S.position.set(0,.6,.07),S.geometry=S.geometry.clone().translate(0,.2,0),v.add(S),S.userData.live=!0,c.push({kind:"spin",mesh:S}),1.2},anvil(v){return o(.5,.5,.4,a.ink,0,0,0,{parent:v}),o(1.1,.3,.45,"#4a4f5a",0,.5,0,{parent:v}),.9},mailbox(v){let y=i(r.cylinder(.06,.06,1,8),a.woodDark);return y.position.y=.5,v.add(y),o(.5,.4,.7,a.accent,0,1,0,{parent:v}),1.5},easel(v){for(let y of[-.4,.4]){let S=i(r.box(.08,2,.08),a.woodLight,{outline:0});S.position.set(y,1,0),S.rotation.z=y*-.15,v.add(S)}return o(1.2,.9,.05,a.paper,0,1.1,.08,{parent:v}),o(.9,.5,.02,a.trim,0,1.3,.11,{parent:v,outline:0}),2.1}};function M(v,{slot:y,x:S=0,y:A=0,z:P=0,ry:C,scale:F=1,id:O,on:B,...V}={}){let N=new e.Group,H=g[v];if(!H)throw new Error(`unknown prop "${v}"; one of ${og.join(", ")}`);let $=A;if(B){let Y=typeof B=="string"?s.pickables?.get?.(B):B;$+=Y?.userData.height??0}let at=H(N,V)*F;if(N.scale.setScalar(F),y){let Y=s.spot(y,N,{ry:C});S=Y.x,P=Y.z,$+=Y.y,C=Y.ry}N.userData.height=at+$,N.position.set(S,$,P),N.rotation.y=C??0,n.add(N),O&&(s.pickable(O,N),N.userData.ring=Math.max(.7,Math.min(2.2,(V.w??1.4)*.5))*F),N.updateMatrixWorld(!0);let yt=y?.startsWith("on:")?y.slice(3):B?String(B):A>.5?"wall":null;return s.register({id:O,kind:v,obj:N,flat:v==="rug",stacked:yt,seat:["chair","stool","bench"].includes(v)}),N}return{room:u,yard:x,prop:M,finish:b,PROP_KINDS:og,animate(v,y,S){w.value=S?0:v;for(let A of c)A.kind==="flicker"&&A.mesh.material.color.setHSL(.09,1,S?.62:.6+Math.sin(v*13)*.04),A.kind==="orbit"&&(A.mesh.rotation.y=A.phase+(S?0:v*A.speed)),A.kind==="spin"&&(A.mesh.rotation.z=S?-1:-v*.5)}}}var lg=["back-wall","left-wall","corner","floor","front","left","right","back","behind:<id>","front:<id>","beside:<id>","on:<id>","around:<id>"],Un={overlap:.15,edge:.015,band:.075,minHeight:.07,bareFloor:.45,bareReach:2.2};function cg(s){let{camera:t}=s,e=[],n={x0:-8,x1:8,z0:-6,z1:6,kind:"open"},i=.12,r=g=>new Te().setFromObject(g,!0);function o(g,M=1.25){g.updateMatrixWorld(!0);let v=new Te,y=new U,S=r(g).min.y;return g.traverse(A=>{if(!A.isMesh||A.material.side===He)return;let P=A.geometry.attributes.position;for(let C=0;C<P.count;C++)y.fromBufferAttribute(P,C).applyMatrix4(A.matrixWorld),y.y-S<M&&v.expandByPoint(y)}),v.isEmpty()?r(g):v}let a=(g,M,v=0)=>g.min.x<M.max.x+v&&g.max.x>M.min.x-v&&g.min.z<M.max.z+v&&g.max.z>M.min.z-v,l=()=>e.filter(g=>!g.flat&&!g.stacked),c=g=>{let M=e.find(v=>v.id===g);if(!M)throw new Error(`slot target "${g}" is not placed yet; give that prop or person id "${g}" first`);return M},h=g=>g.person?d(g.person):g.base;function d(g){let M=g.g.getWorldPosition(new U),v=.42*g.g.scale.x;return new Te(new U(M.x-v,g.g.position.y,M.z-v),new U(M.x+v,g.g.position.y+g.top,M.z+v))}function u(g,M,v,y){for(let[S,A]of g){let P=new Te(new U(S-M,0,A-v),new U(S+M,1,A+v));if(!(S-M<n.x0-.01||S+M>n.x1+.01||A-v<n.z0-.01||A+v>n.z1+.01)&&!l().some(C=>C!==y&&a(P,h(C),i)))return[S,A]}return null}let f=(g,M,v=.25)=>{let y=[],S=Math.max(1,Math.round(Math.abs(M-g)/v));for(let A=0;A<=S;A++)y.push(g+(M-g)*A/S);return y},p=(g,M,v,y=.25)=>{let S=[g];for(let A=y;g-A>=M||g+A<=v;A+=y)g+A<=v&&S.push(g+A),g-A>=M&&S.push(g-A);return S};function _(g,M,{ry:v}={}){let[y,S]=g.split(":"),A=S?c(S):null,P=A?h(A):null,C=v,F=K=>{C===void 0&&(C=K)},O=P?P.getCenter(new U):null;F(y==="left-wall"?Math.PI/2:y==="behind"?0:y==="front"&&A?Math.PI:0),M.position.set(0,0,0),M.rotation.y=C,M.updateMatrixWorld(!0);let B=o(M),V=(B.max.x-B.min.x)/2,N=(B.max.z-B.min.z)/2,H=(B.max.x+B.min.x)/2,$=(B.max.z+B.min.z)/2,{x0:at,x1:yt,z0:Y,z1:ut}=n,_t=[],Ft=0,ht=(at+yt)/2;switch(y){case"back-wall":case"back":_t=p(ht,at+V,yt-V).map(K=>[K,Y+N+.05]);break;case"left-wall":case"left":_t=f(Y+N+.05,ut-N).map(K=>[at+V+.05,K]);break;case"right":_t=f(Y+N+.05,ut-N).map(K=>[yt-V-.05,K]);break;case"corner":_t=[[at+V+.1,Y+N+.1],[yt-V-.1,Y+N+.1],[at+V+.1,ut-N-1.5]];break;case"front":if(A){_t=p(O.x,P.min.x,P.max.x).map(K=>[K,P.max.z+N+.25]),M.userData.person&&(C=Math.PI);break}_t=p(ht,at+V,yt-V).map(K=>[K,ut-N-1.2]);break;case"behind":_t=p(O.x,P.min.x-V,P.max.x+V).map(K=>[K,P.min.z-N-.15]);break;case"beside":_t=[...f(O.z,O.z).map(K=>[P.max.x+V+.2,K]),[P.min.x-V-.2,O.z],[P.max.x+V+.2,O.z+1],[P.min.x-V-.2,O.z+1]];break;case"around":{let K=[[O.x,P.max.z+N+i+.06,Math.PI],[O.x,P.min.z-N-i-.06,0],[P.min.x-V-i-.06,O.z,Math.PI/2],[P.max.x+V+i+.06,O.z,-Math.PI/2]];for(let[pt,Et,Bt]of K)if(u([[pt,Et]],V,N))return C=v??Bt,C!==M.rotation.y&&(M.rotation.y=C),{x:pt-H,y:0,z:Et-$,ry:C};break}case"on":{Ft=P.max.y;let K=Math.max(0,(P.max.x-P.min.x)/2-V-.05),pt=e.filter(Et=>Et.stacked===S).map(Et=>Et.base);for(let Et of p(O.x,O.x-K,O.x+K,.15)){let Bt=new Te(new U(Et-V,0,O.z-N),new U(Et+V,1,O.z+N));if(!pt.some(tt=>a(Bt,tt,.04)))return{x:Et-H,y:Ft,z:O.z-$,ry:C}}throw new Error(`no room left on top of "${S}" for this ${V*2<.4?"small":"wide"} item; put it on another surface or use a smaller prop`)}default:{let K=(Y+ut)/2;for(let pt of f(0,Math.max(yt-at,ut-Y)/2,.5))for(let Et=0;Et<16;Et++){let Bt=Et/16*Math.PI*2;_t.push([ht+Math.cos(Bt)*pt,K+Math.sin(Bt)*pt*.7])}}}if(y==="around")throw new Error(`no free side around "${S}"; use beside:${S} or a bigger table`);y==="front"&&A&&M.userData.person&&(C=v??Math.PI*.8,M.rotation.y=C);let Z=u(_t,V,N);if(!Z)throw new Error(`no free spot at "${g}" for something ${(V*2).toFixed(1)} wide; try ${y==="back-wall"?"left-wall":"floor"}, a smaller size, or a bigger room`);return{x:Z[0]-H,y:Ft,z:Z[1]-$,ry:C}}let m=new hi,x=new ct,b=g=>g.id?`"${g.id}"`:`a ${g.kind}`;function w(g){let M=1,v=0,y=1,S=0;for(let A of[g.min.x,g.max.x])for(let P of[g.min.y,g.max.y])for(let C of[g.min.z,g.max.z]){let[F,O]=s.project(A,P,C);M=Math.min(M,F),v=Math.max(v,F),y=Math.min(y,O),S=Math.max(S,O)}return{x0:M,x1:v,y0:y,y1:S}}let E=g=>g.isMesh&&g.visible&&!g.userData.live&&!(g.material.transparent&&g.material.opacity<1)&&!g.isSprite;function L(g){for(;g;g=g.parent){let M=e.find(v=>(v.person?.g??v.obj)===g);if(M)return M}return null}function R({bands:g=Un.band}={}){s.scene.updateMatrixWorld(!0),t.updateMatrixWorld(!0);let M=[],v=(N,H,$)=>M.push({severity:N,code:H,message:$}),y=e.filter(N=>!N.flat&&!N.stacked);for(let N=0;N<y.length;N++)for(let H=N+1;H<y.length;H++){let $=y[N],at=y[H];if($.person?.base>0&&at.seat||at.person?.base>0&&$.seat)continue;let yt=h($),Y=h(at),ut=Math.min(yt.max.x,Y.max.x)-Math.max(yt.min.x,Y.min.x),_t=Math.min(yt.max.z,Y.max.z)-Math.max(yt.min.z,Y.min.z);ut>Un.overlap&&_t>Un.overlap&&v("fail","overlap",`${b($)} and ${b(at)} pass through each other near x ${((yt.min.x+yt.max.x)/2).toFixed(1)}, z ${((yt.min.z+yt.max.z)/2).toFixed(1)}; place one with a slot so they keep apart`)}for(let N of e.filter(H=>H.id||H.person)){let H=w(N.person?d(N.person):N.box),$=H.x0<Un.edge?"left":H.x1>1-Un.edge?"right":H.y1>1-Un.edge?"bottom":null,at=(Math.min(1,H.x1)-Math.max(0,H.x0))/Math.max(1e-6,H.x1-H.x0)*(Math.min(1,H.y1)-Math.max(0,H.y0))/Math.max(1e-6,H.y1-H.y0);$&&(N.person||at<.5)?v("fail","offscreen",`${b(N)} is cut off by the ${$} edge of the screen; move it toward the middle of the stage`):H.y0<g&&v("fail","under-hud",`the top of ${b(N)} sits under the top HUD band; move it forward (larger z) or lower the shot`);let yt=N.person?H.y1-H.y0:Math.max(H.y1-H.y0,(H.x1-H.x0)*innerWidth/innerHeight);yt<Un.minHeight&&v("fail","tiny",`${b(N)} is only ${Math.round(yt*100)}% of the screen tall; bring it forward or scale it up`)}let S=[];s.scene.traverse(N=>{E(N)&&S.push(N)});for(let N of e.filter(H=>H.person)){let H=N.person,$=H.g.getWorldPosition(new U),yt=new U($.x,H.g.position.y+H.top-.55*H.g.scale.y,$.z).clone().sub(t.position),Y=yt.length();yt.normalize(),m.set(t.position,yt),m.far=Y-.7*H.g.scale.y;let ut=m.intersectObjects(S,!1).find(ht=>L(ht.object)!==N);if(ut){let ht=L(ut.object);v("fail","hidden-face",`the face of ${b(N)} is hidden behind ${ht?b(ht):"the scenery"}; move ${b(N)} or the thing in front`)}let _t=t.position.clone().sub($).setY(0).normalize();new U(Math.sin(H.g.rotation.y),0,Math.cos(H.g.rotation.y)).dot(_t)<-.5&&N.id&&v("warn","back-turned",`only the back of ${b(N)}'s head shows; turn them partly toward the camera if they speak or react`)}let A=0,P=0,C={left:0,middle:0,right:0},F=new pn(new U(0,1,0),0),O=new U,B=y.map(h).concat(e.filter(N=>N.flat).map(N=>N.base));for(let N=0;N<16;N++)for(let H=0;H<10;H++){let $=(N+.5)/16,at=g+(H+.5)/10*(1-2*g);if(x.set($*2-1,-(at*2-1)),m.setFromCamera(x,t),m.far=1/0,!m.ray.intersectPlane(F,O)||O.x<n.x0||O.x>n.x1||O.z<n.z0||O.z>n.z1)continue;A++,B.some(Y=>O.x>Y.min.x-Un.bareReach&&O.x<Y.max.x+Un.bareReach&&O.z>Y.min.z-Un.bareReach&&O.z<Y.max.z+Un.bareReach)||(P++,C[$<.34?"left":$<.67?"middle":"right"]++)}let V=A?P/A:0;if(V>Un.bareFloor){let N=Object.entries(C).sort((H,$)=>$[1]-H[1])[0][0];v("fail","bare-floor",`${Math.round(V*100)}% of the visible floor is empty, mostly on the ${N}; add props there (slot "floor", "front" or a wall) or make the room smaller`)}return{ok:!M.some(N=>N.severity==="fail"),bareFloor:Number(V.toFixed(2)),issues:M}}return{SLOTS:lg,spot:_,audit:R,layoutItems:e,register(g){return g.obj&&(g.box=r(g.obj),g.base=o(g.obj)),e.push(g),g},setStage(g){n={...n,...g}},get stage(){return n}}}var AS="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",RS=`
uniform sampler2D tDepth; uniform mat4 projInv; uniform float projScale; uniform float aspectFix; uniform float radius; uniform float strength;
varying vec2 vUv;
vec3 viewPos(vec2 uv) { vec4 v = projInv * vec4(uv * 2.0 - 1.0, texture2D(tDepth, uv).x * 2.0 - 1.0, 1.0); return v.xyz / v.w; }
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  if (texture2D(tDepth, vUv).x >= 1.0) { gl_FragColor = vec4(1.0); return; }
  vec3 P = viewPos(vUv);
  vec3 N = normalize(cross(dFdx(P), dFdy(P)));
  if (dot(N, P) > 0.0) N = -N;
  float rUV = radius * projScale * 0.5 / -P.z, a = hash(vUv * 731.0) * 6.2831, occ = 0.0;
  for (int i = 0; i < 12; i++) {
    float t = (float(i) + 0.5) / 12.0;
    vec3 v = viewPos(vUv + vec2(cos(a), sin(a)) * rUV * t * vec2(aspectFix, 1.0)) - P;
    float d = length(v);
    occ += max(0.0, dot(v, N) / d - 0.12) * smoothstep(radius, radius * 0.3, d);
    a += 2.399;
  }
  gl_FragColor = vec4(vec3(clamp(1.0 - strength * occ / 6.0, 0.0, 1.0)), 1.0);
}`,CS=`
uniform sampler2D tColor; uniform float threshold; varying vec2 vUv;
void main() { vec3 c = texture2D(tColor, vUv).rgb; float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  gl_FragColor = vec4(c * smoothstep(threshold, threshold + 0.35, l), 1.0); }`,PS=`
uniform sampler2D tSrc; uniform vec2 dir; varying vec2 vUv;
void main() {
  vec3 c = texture2D(tSrc, vUv).rgb * 0.227;
  c += (texture2D(tSrc, vUv + dir * 1.385).rgb + texture2D(tSrc, vUv - dir * 1.385).rgb) * 0.316;
  c += (texture2D(tSrc, vUv + dir * 3.231).rgb + texture2D(tSrc, vUv - dir * 3.231).rgb) * 0.070;
  gl_FragColor = vec4(c, 1.0);
}`,IS=`
uniform sampler2D tColor; uniform sampler2D tSoft; uniform sampler2D tAO;
uniform sampler2D tB0; uniform sampler2D tB1; uniform sampler2D tB2; uniform sampler2D tB3;
uniform float bloom; uniform float exposure; uniform float focus; uniform float band; uniform float tilt;
uniform float saturation; uniform vec3 lift; uniform vec3 gain; uniform float vignette; uniform float time; uniform float useAO;
varying vec2 vUv;
// Khronos PBR Neutral: compresses highlights only, so the authored palette keeps its hue and saturation.
vec3 neutral(vec3 c) {
  float x = min(c.r, min(c.g, c.b)), off = x < 0.08 ? x - 6.25 * x * x : 0.04; c -= off;
  float peak = max(c.r, max(c.g, c.b)); if (peak < 0.76) return c;
  float d = 0.24, np = 1.0 - d * d / (peak + d - 0.76); c *= np / peak;
  return mix(c, vec3(np), 1.0 - 1.0 / (0.15 * (peak - np) + 1.0));
}
vec3 toSRGB(vec3 c) { return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
void main() {
  vec3 sharp = texture2D(tColor, vUv).rgb;
  vec3 soft = texture2D(tSoft, vUv).rgb;
  float blur = smoothstep(band, band + 0.35, abs(vUv.y - focus)) * tilt;
  vec3 c = mix(sharp, soft, blur);
  if (useAO > 0.5) {
    vec2 t = vec2(1.0) / vec2(textureSize(tAO, 0));
    float ao = 0.0;
    for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) ao += texture2D(tAO, vUv + vec2(x, y) * t * 1.5).r;
    c *= ao / 9.0;
  }
  c += (texture2D(tB0, vUv).rgb * 0.5 + texture2D(tB1, vUv).rgb * 0.7 + texture2D(tB2, vUv).rgb * 0.9 + texture2D(tB3, vUv).rgb) * bloom;
  c = neutral(c * exposure);
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = mix(vec3(l), c, saturation);
  c = c * gain + lift * (1.0 - c);
  vec2 q = vUv - 0.5; c *= 1.0 - vignette * dot(q, q) * 1.6;
  c = toSRGB(clamp(c, 0.0, 1.0));
  c += (fract(sin(dot(vUv * 1000.0 + time, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
  gl_FragColor = vec4(c, 1.0);
}`;function hg(s,t,e,{software:n=!1}={}){let i={bloom:.4,threshold:1.15,exposure:1,focus:.45,band:.24,tilt:.8,saturation:1.03,lift:new U(.006,.004,.01),gain:new U(1.02,1,.97),vignette:.28,ao:1.1,aoRadius:.9};if(n)return s.toneMapping=fo,s.toneMappingExposure=i.exposure,{enabled:!1,settings:i,render:()=>s.render(t,e),resize(){}};s.toneMapping=Dn;let r=(g,M,v=!1,y=0)=>{let S=new je(g,M,{type:Rn,samples:y});return v&&(S.depthTexture=new kn(g,M)),S},o=r(4,4,!0,4),a=r(2,2),l=r(2,2),c=r(2,2),h=[0,1,2,3].map(()=>[r(2,2),r(2,2)]),d=new se(new Qn(2,2)),u=new oi;u.add(d);let f=new Ii(-1,1,1,-1,0,1),p=(g,M)=>new rn({vertexShader:AS,fragmentShader:g,uniforms:M,depthTest:!1,depthWrite:!1}),_=p(RS,{tDepth:{value:null},projInv:{value:new Qt},projScale:{value:1},aspectFix:{value:1},radius:{value:0},strength:{value:0}}),m=p(CS,{tColor:{value:null},threshold:{value:1}}),x=p(PS,{tSrc:{value:null},dir:{value:new ct}}),b=p(IS,{tColor:{value:null},tSoft:{value:null},tAO:{value:null},tB0:{value:null},tB1:{value:null},tB2:{value:null},tB3:{value:null},bloom:{value:0},exposure:{value:1},focus:{value:.5},band:{value:.2},tilt:{value:0},saturation:{value:1},lift:{value:new U},gain:{value:new U(1,1,1)},vignette:{value:0},time:{value:0},useAO:{value:1}}),w=(g,M)=>{d.material=g,s.setRenderTarget(M),s.render(u,f)},E=([g,M],v)=>{x.uniforms.tSrc.value=v,x.uniforms.dir.value.set(1/g.width,0),w(x,M),x.uniforms.tSrc.value=M.texture,x.uniforms.dir.value.set(0,1/g.height),w(x,g)};function L(g,M,v=1){let y=Math.max(1,Math.round(g*v)),S=Math.max(1,Math.round(M*v));o.setSize(y,S),o.depthTexture.image.width=y,o.depthTexture.image.height=S,a.setSize(y>>2,S>>2),l.setSize(y>>2,S>>2),c.setSize(y>>1,S>>1),h.forEach((A,P)=>A.forEach(C=>C.setSize(Math.max(1,y>>P+1),Math.max(1,S>>P+1))))}function R(g=0){let M=i;s.setRenderTarget(o),s.render(t,e),M.ao>0&&(_.uniforms.projInv.value.copy(e.projectionMatrixInverse),_.uniforms.projScale.value=e.projectionMatrix.elements[5],_.uniforms.aspectFix.value=1/e.aspect,_.uniforms.tDepth.value=o.depthTexture,_.uniforms.radius.value=M.aoRadius,_.uniforms.strength.value=M.ao,w(_,c)),M.tilt>0&&(E([a,l],o.texture),E([a,l],a.texture)),m.uniforms.tColor.value=o.texture,m.uniforms.threshold.value=M.threshold,w(m,h[0][0]),E(h[0],h[0][0].texture);for(let y=1;y<4;y++)E(h[y],h[y-1][0].texture);let v=b.uniforms;v.tColor.value=o.texture,v.tSoft.value=a.texture,v.tAO.value=c.texture,v.useAO.value=M.ao>0?1:0,[v.tB0,v.tB1,v.tB2,v.tB3].forEach((y,S)=>{y.value=h[S][0].texture}),v.bloom.value=M.bloom,v.exposure.value=M.exposure,v.focus.value=M.focus,v.band.value=M.band,v.tilt.value=M.tilt,v.saturation.value=M.saturation,v.lift.value.copy(M.lift),v.gain.value.copy(M.gain),v.vignette.value=M.vignette,v.time.value=g%10,w(b,null)}return{enabled:!0,settings:i,render:R,resize:L}}var ug={landscape:{cam:[1.2,11,14.5],look:[0,.4,-1.4],fov:32},portrait:{auto:!0,fov:40,cam:[0,24,13],look:[0,0,.2]}};function Uf(s,{look:t="toon",palette:e={},shots:n={},width:i=1440,height:r=900}={}){let o=Df[t]??Df.toon,a={...eg,...o.palette,...e},l=(()=>{let X=document.createElement("canvas").getContext("webgl2"),vt=X?.getExtension("WEBGL_debug_renderer_info"),nt=vt?X.getParameter(vt.UNMASKED_RENDERER_WEBGL):"";return X?.getExtension("WEBGL_lose_context")?.loseContext(),/swiftshader|llvmpipe|software/i.test(nt)&&new URLSearchParams(location.search).get("quality")!=="full"})(),c=X=>Math.max(o.minSegments,Math.round(X*o.segments*(l?.5:1))),h=new Vl({antialias:!l,preserveDrawingBuffer:!0});h.setPixelRatio(1),h.setSize(i,r,!1),h.shadowMap.enabled=!l,h.shadowMap.type=el,h.shadowMap.autoUpdate=!1,h.outputColorSpace=ke,h.domElement.dataset.gaWorld="",s.prepend(h.domElement);let d=0,u=new oi;u.background=new Lt(a.sky),u.fog=new Fs(a.sky,24,75);let f=new ze(30,i/r,.1,200),p=new rn({side:He,depthWrite:!1,fog:!1,uniforms:{top:{value:new Lt(a.skyTop)},bottom:{value:new Lt(a.sky)},glow:{value:new Lt(a.sun)},sunDir:{value:new U(-.35,.55,-.75).normalize()}},vertexShader:"varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position.z = gl_Position.w; }",fragmentShader:`uniform vec3 top; uniform vec3 bottom; uniform vec3 glow; uniform vec3 sunDir; varying vec3 vDir;
      void main() { float h = clamp(vDir.y * 2.2, 0.0, 1.0); vec3 c = mix(bottom, top, pow(h, 0.8));
        c += glow * pow(max(dot(normalize(vDir), sunDir), 0.0), 24.0) * 0.6; gl_FragColor = vec4(c, 1.0); }`}),_=new se(new Ci(150,32,16),p);if(_.userData.live=!0,_.frustumCulled=!1,_.renderOrder=-1,u.add(_),!l){let X=new ir(h),vt=new oi;vt.add(new se(new Ci(10,32,16),p)),u.environment=X.fromScene(vt,.04).texture,u.environmentIntensity=.45,X.dispose()}let m=hg(h,u,f,{software:l}),x={landscape:{...ug.landscape,...n.landscape},portrait:{...ug.portrait,...n.portrait}};function b(X,vt){let nt=Math.tan(Ni.degToRad(X/2)),gt=nt*vt,D=st=>{let q=new Te;for(let et of st)q.union(et.person?new Te().setFromObject(et.person.g):et.box);let xt=(q.max.x-q.min.x)/2+.8,bt=(q.max.z-q.min.z)/2+.8;return{c:q.getCenter(new U),dist:Math.max(xt/gt,(bt*.75+1.6)/nt)+1}},{c:T,dist:W}=D(z.layoutItems.filter(st=>st.id||st.person));L.set(T.x,.9,T.z),E.copy(L).add(new U(0,.78,.63).multiplyScalar(W))}function w(X,vt=!0){for(let nt of["landscape","portrait"])X[nt]&&(vt||!n[nt])&&(x[nt]={...x[nt],...X[nt]});g()}let E=new U,L=new U,R=30;function g(X=s.clientWidth||i,vt=s.clientHeight||r,nt=Math.min(3,devicePixelRatio||1),gt=vt>X){let D=gt?x.portrait:x.landscape;E.fromArray(D.cam),L.fromArray(D.look),gt&&D.auto&&z.layoutItems?.some(q=>q.id||q.person)&&b(D.fov,X/vt);let T=X/vt,W=gt?D.auto?T:.9:i/r,st=Math.tan(Ni.degToRad(D.fov/2));R=T<W?Ni.radToDeg(2*Math.atan(st*W/T)):D.fov,f.aspect=T,f.fov=R,f.updateProjectionMatrix(),f.position.copy(E),f.lookAt(L),h.setPixelRatio(nt),h.setSize(Math.round(X),Math.round(vt),!1),m.resize(Math.round(X),Math.round(vt),Math.min(2,nt)),h.shadowMap.needsUpdate=!0}let M=new sn(new Uint8Array((o.ramp??[255]).flatMap(X=>[X,X,X,255])),(o.ramp??[255]).length,1);M.minFilter=M.magFilter=Le,M.needsUpdate=!0;let v=new Map,y=(X,vt=!1)=>{let nt=X+(vt?":v":"");if(!v.has(nt)){let gt={color:vt?"#ffffff":X,vertexColors:vt};v.set(nt,o.shading==="toon"?new Vs({...gt,gradientMap:M}):new rs({...gt,flatShading:o.flat,roughness:o.roughness,metalness:0}))}return v.get(nt)},S=new De({color:a.ink,side:He}),A=o.geometry(ds,c);function P(X,vt,{outline:nt=o.outline,cast:gt=!0,receive:D=!0}={}){let T=new se(X,y(vt));if(T.castShadow=gt,T.receiveShadow=D,nt){let W=new se(X,S);if(X.type==="BoxGeometry"){let st=X.parameters,q=nt*1.1;W.scale.set(1+q/st.width*2,1+q/st.height*2,1+q/st.depth*2)}else W.scale.setScalar(1+nt);T.add(W)}return T}function C(X,vt,nt,gt,D,T,W,{parent:st=u,...q}={}){let xt=P(A.box(X,vt,nt),gt,q);return xt.position.set(D,T+vt/2,W),st.add(xt),xt}let F=(()=>{let X=l?40:180,vt=new Float32Array(X*4);for(let T=0;T<X;T++)vt.set([Math.sin(T*12.9898)*.5+.5,Math.sin(T*78.233)*.5+.5,Math.sin(T*39.425)*.5+.5,Math.sin(T*4.1414)*.5+.5],T*4);let nt=new ie;nt.setAttribute("position",new pe(new Float32Array(X*3),3)),nt.setAttribute("seed",new pe(vt,4));let gt=new rn({transparent:!0,depthWrite:!1,blending:ho,fog:!1,uniforms:{time:{value:0},color:{value:new Lt("#fff2c8")},bright:{value:.5},size:{value:7},box:{value:new xe(-11,11,-8,8)}},vertexShader:`attribute vec4 seed; uniform float time; uniform float size; uniform vec4 box; varying float vFade;
        void main() { vec3 p = vec3(mix(box.x, box.y, seed.x), 0.4 + seed.y * 4.5, mix(box.z, box.w, seed.z));
          p += vec3(sin(time * 0.3 + seed.w * 20.0), sin(time * 0.5 + seed.x * 17.0) * 0.6, cos(time * 0.25 + seed.y * 13.0)) * 0.9;
          vFade = 0.5 + 0.5 * sin(time * (1.0 + seed.w * 2.0) + seed.z * 30.0);
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_PointSize = size * (0.6 + seed.w) * 20.0 / -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform vec3 color; uniform float bright; varying float vFade;
        void main() { float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(color * bright * vFade * a, a); }`}),D=new ks(nt,gt);return D.userData.live=!0,D.frustumCulled=!1,u.add(D),{mode(T){let W=T==="fireflies";gt.uniforms.color.value.set(W?"#d8ff7a":"#fff2c8"),gt.uniforms.bright.value=W?3.2:.45,gt.uniforms.size.value=W?6:5},area(T,W,st,q){gt.uniforms.box.value.set(T,W,st,q)},update(T,W){gt.uniforms.time.value=W?0:T}}})(),O=new $s(a.skyLight,a.groundLight,o.hemi),B=new Js(a.sun,o.sun);B.position.set(-6,14,9),B.castShadow=!0,B.shadow.mapSize.set(2048,2048),Object.assign(B.shadow.camera,{left:-16,right:16,top:14,bottom:-14,near:1,far:44}),B.shadow.bias=-8e-4,B.shadow.radius=4,u.add(O,B);let V=new Zs("#cfe0ff",0,16,.34,.5,1);V.visible=!1,u.add(V,V.target);let N={hemi:O.intensity,sun:B.intensity,sky:O.color.clone(),ground:O.groundColor.clone(),sunColor:B.color.clone(),bg:u.background.clone(),top:new Lt(a.skyTop),post:{...m.settings,gain:m.settings.gain.clone()}},H={gold:{hemi:1.25,sun:1.17,sky:"#fff0c2",sunColor:"#ffe2a0",bg:"#ffe0b0",top:"#f7b98a",gain:[1.07,1,.9],bloom:.6},dusk:{hemi:.45,sun:.25,sky:"#5d6b8f",ground:"#3c3550",sunColor:"#8fa3d6",bg:"#e39a7d",top:"#2b3350",gain:[.95,.95,1.08],bloom:.9,threshold:.65,motes:"fireflies"},night:{hemi:.3,sun:.12,sky:"#3a4a7a",ground:"#1e2236",sunColor:"#a8b8ff",bg:"#26305a",top:"#0b1022",gain:[.9,.95,1.12],bloom:1.1,threshold:.5,exposure:1.25,motes:"fireflies"}},$=[];function at(X="day",{spotOn:vt}={}){let nt=H[X]??{};O.intensity=N.hemi*(nt.hemi??1),B.intensity=N.sun*(nt.sun??1),O.color.set(nt.sky??N.sky),O.groundColor.set(nt.ground??N.ground),B.color.set(nt.sunColor??N.sunColor),u.background.set(nt.bg??N.bg),p.uniforms.bottom.value.set(nt.bg??N.bg),p.uniforms.top.value.set(nt.top??N.top),p.uniforms.glow.value.set(nt.sunColor??N.sunColor),u.fog.color.set(nt.bg??N.bg),Object.assign(m.settings,{bloom:nt.bloom??N.post.bloom,threshold:nt.threshold??N.post.threshold,exposure:nt.exposure??N.post.exposure}),m.settings.gain.set(...nt.gain??N.post.gain.toArray()),F.mode(nt.motes??"dust");for(let gt of $)gt.material.opacity=X==="night"||X==="dusk"?.9:.25;if(V.visible=!!vt,V.intensity=vt?60:0,vt){let gt=ee(vt);V.position.set(gt.x,9,gt.z+1.6),V.target.position.copy(gt)}h.shadowMap.needsUpdate=!0}let yt=new Map,Y=new hi,ut=new ct;function _t(X,vt){return vt.userData.pick=X,yt.set(X,vt),vt}function Ft(X,vt){let nt=h.domElement.getBoundingClientRect();ut.set((X-nt.left)/nt.width*2-1,-(vt-nt.top)/nt.height*2+1),Y.setFromCamera(ut,f);for(let gt of Y.intersectObjects([...yt.values()].filter(D=>D.visible),!0))for(let D=gt.object;D;D=D.parent)if(D.userData.pick)return D.userData.pick;return null}let ht=new we;{let X=new se(new zn(.62,.8,40),new De({color:a.accent2,transparent:!0})),vt=new se(new zn(.8,.88,40),new De({color:a.ink}));for(let nt of[X,vt])nt.rotation.x=-Math.PI/2,ht.add(nt);ht.position.y=.03,ht.visible=!1,u.add(ht)}let Z=null;function K(X){if(Z=X&&yt.get(X)?X:null,ht.visible=!!Z,Z){let vt=ee(Z);ht.position.set(vt.x,.03,vt.z);let nt=yt.get(Z).userData.ring??1;ht.scale.setScalar(nt)}}let pt=y("#ffffff",!0);function Et(X,vt){let nt=0,gt=0;for(let{g:et}of X)nt+=et.attributes.position.count,gt+=et.index?et.index.count:et.attributes.position.count;let D=new Float32Array(nt*3),T=new Float32Array(nt*3),W=new Uint32Array(gt),st=vt?new Float32Array(nt*3):null,q=0,xt=0;for(let{g:et,rgb:rt}of X){let Tt=et.attributes.position.count;if(D.set(et.attributes.position.array,q*3),T.set(et.attributes.normal.array,q*3),st)for(let k=0;k<Tt;k++)st.set(rt,(q+k)*3);if(et.index)for(let k of et.index.array)W[xt++]=k+q;else for(let k=0;k<Tt;k++)W[xt++]=q+k;q+=Tt}let bt=new ie;return bt.setAttribute("position",new pe(D,3)),bt.setAttribute("normal",new pe(T,3)),st&&bt.setAttribute("color",new pe(st,3)),bt.setIndex(new pe(W,1)),bt.computeBoundingSphere(),bt}function Bt(X=u,vt=new Set){X.updateMatrixWorld(!0);let nt=X.matrixWorld.clone().invert(),gt=new Qt,D={cast:[],still:[]},T=[],W=[];(function st(q){if(vt.has(q)||q.userData.live)return;if(q!==X&&q.userData.pick){Bt(q);return}if(q.isMesh&&q.visible&&(q.material===S||!q.material.map&&!q.material.transparent&&q.material!==pt&&[...v.values()].includes(q.material))){gt.multiplyMatrices(nt,q.matrixWorld);let bt=q.geometry.clone().applyMatrix4(gt);bt.attributes.uv&&bt.deleteAttribute("uv"),q.material===S?T.push({g:bt}):(q.castShadow?D.cast:D.still).push({g:bt,rgb:q.material.color.toArray()}),W.push(q)}for(let bt of[...q.children])st(bt)})(X);for(let st of W){let q=st.children.filter(xt=>!W.includes(xt));st.removeFromParent();for(let xt of q)X.attach(xt)}for(let[st,q]of Object.entries(D)){if(!q.length)continue;let xt=new se(Et(q,!0),pt);xt.castShadow=st==="cast",xt.receiveShadow=!0,X.add(xt)}T.length&&X.add(new se(Et(T,!1),S)),h.shadowMap.needsUpdate=!0}let tt=[];{let X=new Qn(.3,.18),vt=[a.accent2,a.accent,"#7fb5a9","#ffffff","#6fb7e8","#f08c7e"];for(let nt=0;nt<120;nt++){let gt=new se(X,new De({color:vt[nt%vt.length],side:en})),D=Math.sin(nt*12.9898)*43758.5453,T=Math.sin(nt*78.233)*12345.678;gt.userData={live:!0,x:-7+(D-Math.floor(D))*14,z:-5+(T-Math.floor(T))*10,off:nt*.37,spin:1+nt%5*.6},gt.visible=!1,u.add(gt),tt.push(gt)}}let Mt=[];for(let X=0;X<14;X++){let vt=P(new ss(.16),X%2?a.accent2:"#ffffff",{outline:o.outline?.15:0});vt.userData.live=!0,vt.visible=!1,u.add(vt),Mt.push(vt)}let mt=0,dt=0,ft=0,kt=new U,Dt=!1,Zt=new U,Kt=(X,vt,nt)=>(Zt.set(X,vt,nt).project(f),[Zt.x*.5+.5,-Zt.y*.5+.5]);function ee(X){return(typeof X=="string"?Ae.people[X]?.g??yt.get(X):X.g??X).getWorldPosition(new U)}let z={THREE:ds,C:a,look:t,scene:u,camera:f,renderer:h,software:l,post:m,lod:c,geo:A,pickables:yt,part:P,box:C,material:y,pickable:_t,pick:Ft,highlight:K,bake:Bt,mood:at,view:g,frame:w,project:Kt,positionOf:ee,anchor(X,vt=0){let nt=typeof X=="string"?Ae.people[X]:X;if(nt?.g){let T=ee(nt);return Kt(T.x,nt.tagY+vt+(nt.g.position.y-nt.base),T.z)}let gt=ee(X),D=(yt.get(X)?.userData.height??1.5)+vt;return Kt(gt.x,gt.y+D,gt.z)},punch(X){mt=1,X&&(z.punchAt=ee(X))},shake(X=1){dt=X},sparkle(X){ft=1,kt=ee(X)},celebrate(X=!0){Dt=X;for(let vt of tt)vt.visible=X}};Object.assign(z,cg(z));let Ae=ig(z,o),oe=ag(z,o);Object.assign(z,Ae,oe);let Se=z.setStage;return z.setStage=X=>{Se(X),F.area(X.x0,X.x1,X.z0,X.z1)},z.bake=(...X)=>(oe.finish(),Bt(...X)),z.person=function(vt,nt={}){let{slot:gt,...D}=nt;if(gt){let W=new se(A.box(.84*(D.scale??1),2.6,.84*(D.scale??1)));W.geometry.translate(0,1.3,0),W.userData.person=!0;let st=z.spot(gt,W,{ry:D.ry});D={...D,x:st.x,z:st.z,ry:st.ry}}let T=Ae.person(vt,D);return z.register({id:vt,kind:"person",person:T}),T},z.update=function(vt,nt=1/60,gt=matchMedia("(prefers-reduced-motion: reduce)").matches){nt=Math.max(0,nt),Ae.animate(vt,nt,gt),oe.animate(vt,nt,gt);for(let T of tt){if(!T.visible)continue;let{x:W,z:st,off:q,spin:xt}=T.userData,bt=gt?q%5:(vt*1.6+q)%5;T.position.set(W+(gt?0:Math.sin(vt*xt+q)*.3),6.2-bt*1.2,st),T.rotation.set(gt?q:vt*xt*2+q,gt?q*2:vt*xt+q,0)}if(Dt&&!gt)for(let T of Ae.crowd())T.bounce<=0&&Math.random()<nt*1.2&&(T.bounce=1);ft=gt?0:Math.max(0,ft-nt*.8),Mt.forEach((T,W)=>{T.visible=ft>0;let st=W/14*Math.PI*2+vt,q=1.2+(1-ft)*1.2;T.position.set(kt.x+Math.cos(st)*q,2.4+Math.sin(st)*q*.7,kt.z),T.rotation.y=vt*4}),ht.visible&&!gt&&(ht.children[0].material.opacity=.7+Math.sin(vt*5)*.3),mt=Math.max(0,mt-nt*2.5),dt=Math.max(0,dt-nt*3);let D=gt?0:mt*mt;f.position.copy(E),D&&z.punchAt&&f.position.lerp(new U(z.punchAt.x+2,8,z.punchAt.z+7),D*.25),!gt&&dt&&(f.position.x+=(Math.random()-.5)*dt*.5,f.position.y+=(Math.random()-.5)*dt*.5),f.lookAt(L),d++%3===0&&(h.shadowMap.needsUpdate=!0),F.update(vt,gt),m.render(vt)},g(i,r,1,!1),z}var dg={sky:"#cfe9f2",skyTop:"#6ab4d8",sun:"#fff2c2",grass:"#89be6f",grassDark:"#6b9d54",path:"#e8dec5",stone:"#cfc6b4",wall:"#1e4d3b",trim:"#2c3a31",floorA:"#f2ece0",floorB:"#e3dac8",wood:"#9a6239",woodLight:"#c98e59",woodDark:"#5b371e",ink:"#1d2b22",navy:"#1e4d3b",accent:"#e0b23e",accent2:"#3da24b",brass:"#e0b23e",glass:"#cde9f5"};function fg(){let s=null,t=!1;function e(){if(t)return null;if(!s){let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;s=new i}return s.state==="suspended"&&s.resume().catch(()=>{}),s}function n(i,r=.12,o="triangle",a=.14,l=0){let c=e();if(!c)return;let h=c.currentTime+l,d=c.createOscillator(),u=c.createGain();d.type=o,d.frequency.setValueAtTime(i,h),u.gain.setValueAtTime(.001,h),u.gain.exponentialRampToValueAtTime(a,h+.015),u.gain.exponentialRampToValueAtTime(8e-4,h+r),d.connect(u).connect(c.destination),d.start(h),d.stop(h+r+.02)}return{get muted(){return t},toggleMute(){return t=!t,t},step(){n(140+Math.random()*35,.04,"sine",.035)},coin(){n(880,.12,"triangle",.13,0),n(1318,.2,"triangle",.13,.08)},deal(){n(523,.11,"triangle",.14,0),n(659,.11,"triangle",.14,.08),n(784,.22,"triangle",.16,.16)},counter(){n(440,.1,"sine",.1,0),n(523,.12,"sine",.1,.07)},angry(){n(210,.14,"sawtooth",.09,0),n(165,.22,"sawtooth",.09,.11)},restore(){n(587,.1,"triangle",.12,0),n(740,.1,"triangle",.12,.08),n(880,.12,"triangle",.12,.16),n(1174,.25,"triangle",.14,.24)},load(){n(310,.08,"triangle",.12,0),n(465,.14,"triangle",.14,.07)},bid(i=0){n(420+i*55,.1,"triangle",.11,0)},gavel(){n(130,.09,"square",.2,0),n(95,.14,"triangle",.18,.02)},fanfare(){[523,659,784,1046].forEach((i,r)=>n(i,.24,"triangle",.14,r*.09))}}}function bu(s,t="clock",e=1){let{part:n,geo:i}=s,r=new we,o=s.look==="toon"?.05:0;if(t==="clock"){let a=n(i.box(.62,.12,.34),"#5b371e",{outline:o});a.position.y=.06,r.add(a);let l=n(i.box(.5,.56,.26),"#854e27",{outline:o});l.position.y=.38,r.add(l);let c=n(i.cylinder(.25,.25,.26,16),"#854e27",{outline:o});c.rotation.x=Math.PI/2,c.position.y=.65,r.add(c);let h=n(i.cylinder(.17,.17,.04,16),"#fff9ea",{outline:0});h.rotation.x=Math.PI/2,h.position.set(0,.52,.14),r.add(h);let d=n(i.torus(.18,.025,8,16),"#e0b23e",{outline:0});d.position.set(0,.52,.155),r.add(d);let u=n(i.sphere(.07,10,8),"#e0b23e",{outline:0});u.position.y=.94,r.add(u)}else if(t==="watch"){let a=n(i.box(.52,.1,.42),"#8c2443",{outline:o});a.position.y=.05,r.add(a);let l=n(i.cylinder(.22,.22,.09,18),"#e0b23e",{outline:o});l.position.y=.16,r.add(l);let c=n(i.cylinder(.17,.17,.1,16),"#fffdf6",{outline:0});c.position.y=.165,r.add(c);let h=n(i.torus(.08,.02,6,12),"#e0b23e",{outline:0});h.position.set(0,.22,-.23),h.rotation.x=Math.PI/2,r.add(h)}else if(t==="vase"){let a=n(i.cylinder(.14,.18,.1,14),"#1e6091",{outline:o});a.position.y=.05,r.add(a);let l=n(i.sphere(.28,16,12),"#1e6091",{outline:o});l.scale.y=1.18,l.position.y=.36,r.add(l);let c=n(i.torus(.275,.028,8,18),"#f6f4ec",{outline:0});c.rotation.x=Math.PI/2,c.position.y=.38,r.add(c);let h=n(i.cylinder(.13,.1,.28,14),"#f6f4ec",{outline:o});h.position.y=.72,r.add(h);let d=n(i.torus(.14,.025,8,16),"#e0b23e",{outline:0});d.rotation.x=Math.PI/2,d.position.y=.86,r.add(d)}else if(t==="teapot"){let a=n(i.sphere(.27,16,12),"#f6f4ec",{outline:o});a.scale.y=.85,a.position.y=.25,r.add(a);let l=n(i.torus(.26,.03,8,16),"#2b7a3b",{outline:0});l.rotation.x=Math.PI/2,l.position.y=.26,r.add(l);let c=n(i.cylinder(.035,.06,.28,10),"#f6f4ec",{outline:o});c.position.set(.28,.3,0),c.rotation.z=-.8,r.add(c);let h=n(i.torus(.13,.03,8,14),"#e0b23e",{outline:0});h.position.set(-.26,.26,0),r.add(h);let d=n(i.sphere(.06,10,8),"#e0b23e",{outline:0});d.position.y=.5,r.add(d)}else if(t==="telescope"){let a=n(i.box(.42,.08,.24),"#5b371e",{outline:o});a.position.y=.04,r.add(a);let l=n(i.cylinder(.04,.05,.34,10),"#e0b23e",{outline:0});l.position.y=.22,r.add(l);let c=n(i.cylinder(.09,.075,.58,14),"#e0b23e",{outline:o});c.rotation.z=Math.PI/2-.32,c.position.set(0,.44,0),r.add(c);let h=n(i.cylinder(.086,.086,.24,14),"#6c3821",{outline:0});h.rotation.z=Math.PI/2-.32,h.position.set(-.08,.41,0),r.add(h)}else if(t==="globe"){let a=n(i.cylinder(.18,.22,.09,14),"#5b371e",{outline:o});a.position.y=.05,r.add(a);let l=n(i.cylinder(.04,.05,.24,10),"#e0b23e",{outline:0});l.position.y=.18,r.add(l);let c=n(i.sphere(.26,16,12),"#3e92a3",{outline:o});c.position.y=.52,r.add(c);let h=n(i.torus(.31,.025,8,20),"#e0b23e",{outline:0});h.position.y=.52,h.rotation.z=.38,r.add(h)}else if(t==="camera"){let a=n(i.box(.44,.38,.36),"#2c3a31",{outline:o});a.position.y=.22,r.add(a);let l=n(i.cylinder(.12,.14,.18,14),"#e0b23e",{outline:o});l.rotation.x=Math.PI/2,l.position.set(0,.22,.23),r.add(l);let c=n(i.cylinder(.08,.08,.04,14),"#cde9f5",{outline:0});c.rotation.x=Math.PI/2,c.position.set(0,.22,.31),r.add(c)}else if(t==="goblet"){let a=n(i.cylinder(.13,.18,.08,14),"#d8e0e6",{outline:o});a.position.y=.04,r.add(a);let l=n(i.cylinder(.045,.05,.3,12),"#d8e0e6",{outline:o});l.position.y=.22,r.add(l);let c=n(i.cylinder(.24,.12,.36,16),"#e0b23e",{outline:o});c.position.y=.52,r.add(c);let h=n(i.torus(.24,.025,8,16),"#fff4c4",{outline:0});h.rotation.x=Math.PI/2,h.position.y=.7,r.add(h)}else{let a=n(i.box(.5,.34,.34),"#b9c6cc",{outline:o});a.position.y=.18,r.add(a);let l=n(i.box(.54,.1,.38),"#e0b23e",{outline:o});l.position.y=.39,r.add(l);let c=n(i.sphere(.06,10,8),"#1e4d3b",{outline:0});c.position.y=.48,r.add(c)}return r.scale.setScalar(e),r}function LS(s){let{part:t,geo:e}=s,n=new we,i=t(e.cylinder(.032,.038,.32,10),"#5b371e",{outline:0});i.position.y=-.1,n.add(i);let r=t(e.torus(.15,.03,8,16),"#e0b23e",{outline:0});r.position.y=.18,n.add(r);let o=new se(new Ai(.13,14),new De({color:"#d7f2ff",transparent:!0,opacity:.55,side:en}));return o.position.y=.18,n.add(o),n.rotation.x=Math.PI*.42,n}function DS(s){let{part:t,geo:e}=s,n=new we,i=t(e.cylinder(.03,.035,.48,10),"#5b371e",{outline:0});i.position.y=-.05,n.add(i);let r=t(e.cylinder(.09,.09,.28,12),"#854e27",{outline:0});r.rotation.z=Math.PI/2,r.position.y=.2,n.add(r);let o=t(e.cylinder(.096,.096,.06,12),"#e0b23e",{outline:0});return o.rotation.z=Math.PI/2,o.position.y=.2,n.add(o),n.rotation.x=Math.PI*.4,n}function NS(s,t){let{part:e,geo:n}=s,i=new we,r=e(n.cylinder(.025,.025,.36,8),"#854e27",{outline:0});r.position.y=.05,i.add(r);let o=document.createElement("canvas");o.width=128,o.height=128;let a=o.getContext("2d");a.fillStyle="#f6f4ec",a.beginPath(),a.arc(64,64,58,0,Math.PI*2),a.fill(),a.lineWidth=10,a.strokeStyle="#1e4d3b",a.stroke(),a.fillStyle="#1e4d3b",a.font="bold 54px system-ui, sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(String(t),64,66);let l=new ji(o);l.colorSpace=ke;let c=new se(new es(.22,.22,.04,18),[s.material("#1e4d3b"),new De({map:l}),new De({map:l})]);return c.rotation.x=Math.PI/2,c.position.y=.38,i.add(c),i}function US(s,t,e){let{part:n,geo:i}=s,r=new we,o=s.look==="toon"?.04:0,a=n(i.box(1.9,1.55,1.8),"#1e4d3b",{outline:o});a.position.set(1.05,1.08,0),r.add(a);let l=n(i.box(.85,.92,1.72),"#1e4d3b",{outline:o});l.position.set(2.3,.78,0),r.add(l);let c=n(i.box(3.9,.18,1.86),"#e0b23e",{outline:0});c.position.set(.1,.72,0),r.add(c);let h=n(i.box(.12,.58,1.48),"#cde9f5",{outline:0});h.position.set(1.98,1.42,0),r.add(h);for(let m of[-.55,.55]){let x=n(i.cylinder(.14,.14,.08,12),"#fff4c4",{outline:0});x.rotation.z=Math.PI/2,x.position.set(2.74,.76,m),r.add(x)}let d=n(i.box(2.35,.24,1.84),"#854e27",{outline:o});d.position.set(-1.05,.52,0),r.add(d);for(let m of[-.88,.88]){let x=n(i.box(2.35,.42,.12),"#6a3d24",{outline:o});x.position.set(-1.05,.82,m),r.add(x)}let u=n(i.box(.12,.42,1.84),"#6a3d24",{outline:o});u.position.set(-2.18,.82,0),r.add(u);for(let[m,x]of[[-1.3,.94],[-1.3,-.94],[1.75,.94],[1.75,-.94]]){let b=n(i.cylinder(.36,.36,.22,16),"#1d2b22",{outline:0});b.rotation.x=Math.PI/2,b.position.set(m,.36,x),r.add(b);let w=n(i.cylinder(.16,.16,.24,12),"#e0b23e",{outline:0});w.rotation.x=Math.PI/2,w.position.set(m,.36,x),r.add(w)}let f=n(i.box(1.3,.36,.16),"#f6f4ec",{outline:o});f.position.set(1,2.04,0),r.add(f);let p=[];for(let m=0;m<3;m++){let x=new we;x.position.set(-1.7+m*.68,.66,m%2===0?-.25:.25),r.add(x),p.push(x)}let _=new se(new zn(1.7,2.05,32),new De({color:"#e0b23e",side:en,transparent:!0,opacity:.85}));return _.rotation.x=-Math.PI/2,_.position.set(-.2,.06,0),_.visible=!1,r.add(_),r.position.set(t,0,e),r.rotation.y=-.32,s.scene.add(r),s.pickable("market-van",r),r.userData.height=2.4,{g:r,cargoSlots:p,beacon:_,standPos:{x:t-2.3,z:e-.6}}}function pg(s,t,e,n){s.innerHTML="";let i=Uf(s,{look:t,palette:dg,shots:{landscape:{cam:[0,12.2,16.5],look:[.2,.6,-1.3],fov:35},portrait:{auto:!1,cam:[0,21.5,22.5],look:[.2,.4,-1.2],fov:44}}});i.yard({w:20,d:14,path:!0,grass:5}),i.prop("tree",{x:-9.8,z:-6.8,scale:1.15}),i.prop("pine",{x:-10.5,z:1.6,scale:1.05}),i.prop("tree",{x:9.8,z:-6.4,scale:1.1}),i.prop("bush",{x:-8.6,z:-2.2}),i.prop("bush",{x:8.8,z:-4.2}),i.prop("fence",{x:-8.2,z:-6.4,ry:.1}),i.prop("fence",{x:7.4,z:-6.4,ry:-.15}),i.prop("sign",{x:.7,z:-6.4,id:"fair-sign"}),i.prop("flower",{x:-4.2,z:4.5}),i.prop("flower",{x:1.4,z:4.8});let r=new Map,o=[];for(let P of e.state.stalls){let C=P.slot===3?-Math.PI*.46:0,F=i.prop("stall",{x:P.pos.x,z:P.pos.z,ry:C,id:P.id,color:P.awning});o.push({x:P.pos.x,z:P.pos.z,rx:1.65,rz:1.15});let O=P.slot===3?P.pos.x+.55:P.pos.x,B=P.slot===3?P.pos.z:P.pos.z-.55,V=i.person(`dealer-${P.id}`,{x:O,z:B,ry:C,outfit:P.outfit,pants:P.pants,hair:P.hair,hairStyle:P.hairStyle,hat:P.hat||null,glasses:!!P.glasses,tie:P.tie||null,apron:P.apron||null,accessory:P.accessory||null,scarfColor:P.scarfColor,face:"smile",scale:.92});V.g.traverse(at=>{at.isMesh&&(at.userData.pickId=P.id)});let N=bu(i,P.itemProp,1.05),H=P.slot===3?P.pos.x-.45:P.pos.x,$=P.slot===3?P.pos.z:P.pos.z+.48;N.position.set(H,1.04,$),N.userData.live=!0,i.scene.add(N),r.set(P.id,{stall:P,stallGroup:F,dealer:V,antiqueMesh:N})}let a={x:-6.2,z:2.8},l=i.prop("table",{x:a.x,z:a.z,ry:.35,id:"restore-bench"});i.prop("lantern",{x:a.x-.6,z:a.z-.3}),i.prop("crate",{x:a.x-1.5,z:a.z+.6,ry:.2}),o.push({x:a.x,z:a.z,rx:1.4,rz:1});let c=new se(new zn(1.15,1.45,28),new De({color:"#3da24b",side:en,transparent:!0,opacity:.85}));c.rotation.x=-Math.PI/2,c.position.set(a.x,.06,a.z),c.visible=!1,i.scene.add(c);let h=US(i,5.4,3.2);o.push({x:5.4,z:3.2,rx:2.3,rz:1.35});let d=i.person("player",{x:-.4,z:2.2,ry:Math.PI,outfit:"#1e4d3b",pants:"#2c3a31",hair:"#4a2c18",hairStyle:"cap",capColor:"#b98a52",tie:"#e0b23e",accessory:"badge",face:"smile",scale:1}),u=new we;u.position.set(0,1.12,.72),d.g.add(u);let f=LS(i);d.hold(f);let p=new se(new zn(.32,.48,24),new De({color:"#e0b23e",side:en,transparent:!0,opacity:.9}));p.rotation.x=-Math.PI/2,p.position.y=.05,p.visible=!1,i.scene.add(p),i.bake();function _(){for(let P of e.state.stalls){let C=r.get(P.id);C&&(C.antiqueMesh.visible=P.status==="open",P.status==="closed"?(C.dealer.setFace("angry"),C.dealer.setPose("slump")):P.status==="bought"&&(C.dealer.setFace("happy"),C.dealer.setPose("wave")))}if(u.clear(),e.state.carrying){d.hold(null),d.setPose("carry");let P=bu(i,e.state.carrying.itemProp,.95);u.add(P),h.beacon.visible=!0,c.visible=!!(e.state.carrying.restorable&&!e.state.carrying.restored)}else d.setPose("idle"),d.hold(f),h.beacon.visible=!1,c.visible=!1;h.cargoSlots.forEach((P,C)=>{P.clear();let F=e.state.van[C];if(F){let O=bu(i,F.itemProp,.82);P.add(O)}})}_();let m={w:!1,a:!1,s:!1,d:!1},x={x:0,z:0},b=null,w=null,E=0;function L(P,C){let F=Math.max(-8.8,Math.min(8.6,P)),O=Math.max(-3.6,Math.min(5.6,C));for(let B of o){let V=F-B.x,N=O-B.z;if(Math.abs(V)<B.rx&&Math.abs(N)<B.rz){let H=B.rx-Math.abs(V),$=B.rz-Math.abs(N);H<$?F+=V>=0?H:-H:O+=N>=0?$:-$}}return{x:F,z:O}}function R(P,C,F=null){let O=L(P,C);b=O,w=F,p.position.set(O.x,.05,O.z),p.visible=!0}let g=new hi,M=new pn(new U(0,1,0),0),v=new U;function y(P,C){let F=i.renderer.domElement.getBoundingClientRect(),O=new ct((P-F.left)/F.width*2-1,-((C-F.top)/F.height)*2+1);return g.setFromCamera(O,i.camera),g.ray.intersectPlane(M,v)?{x:v.x,z:v.z}:null}function S(){let P=d.g.position.x,C=d.g.position.z,F=null,O=3.2;for(let N of e.state.stalls){let H=Math.hypot(P-N.standPos.x,C-N.standPos.z);H<O&&(O=H,F={kind:"stall",id:N.id,stall:N,dist:H})}let B=Math.hypot(P-(a.x+1.3),C-a.z);B<O&&(O=B,F={kind:"bench",id:"restore-bench",dist:B});let V=Math.hypot(P-h.standPos.x,C-h.standPos.z);return V<O+.5&&(F={kind:"van",id:"market-van",dist:V}),F}function A(P,C){let F=(m.d?1:0)-(m.a?1:0)+x.x,O=(m.s?1:0)-(m.w?1:0)+x.z,B=Math.hypot(F,O),V=!1;if(B>.08){b=null,w=null,p.visible=!1;let N=Math.min(1,B),H=d.g.position.x+F/B*N*5.6*C,$=d.g.position.z+O/B*N*5.6*C,at=L(H,$);d.g.position.x=at.x,d.g.position.z=at.z,d.g.rotation.y=Math.atan2(F,O),V=!0}else if(b){let N=b.x-d.g.position.x,H=b.z-d.g.position.z,$=Math.hypot(N,H);if($<.25){let at=w;b=null,w=null,p.visible=!1,at&&at()}else{let at=Math.min($,5.8*C),yt=L(d.g.position.x+N/$*at,d.g.position.z+H/$*at);d.g.position.x=yt.x,d.g.position.z=yt.z,d.g.rotation.y=Math.atan2(N,H),V=!0}}if(i.update(P,C),V){let N=Math.sin(P*13);d.legs[0].rotation.x=-N*.65,d.legs[1].rotation.x=N*.65,d.g.position.y+=Math.abs(N)*.09,E+=C,E>.28&&(E=0,n.step())}for(let N of r.values())N.antiqueMesh.visible&&(N.antiqueMesh.rotation.y=Math.sin(P*1.1+N.stall.slot)*.35);if(h.beacon.visible){let N=1+Math.sin(P*5)*.07;h.beacon.scale.set(N,N,1)}if(c.visible){let N=1+Math.sin(P*5+1.2)*.08;c.scale.set(N,N,1)}if(p.visible){let N=1+Math.sin(P*8)*.14;p.scale.set(N,N,1)}}return{kind:"fair",d:i,player:d,stallActors:r,van:h,benchPos:a,keys:m,setJoy(P,C){x={x:P,z:C}},walkPlayerTo:R,pickGround:y,getNearestInteractable:S,syncVisuals:_,reactDealer(P,C,F){let O=r.get(P);O&&(i.face(O.dealer,d),i.talk(O.dealer,1.3),i.react(O.dealer,C,{emote:F,hop:!0}),C==="angry"&&i.shake(.6),C==="happy"&&i.sparkle(O.dealer))},celebrateDeal(P){let C=r.get(P);C&&i.sparkle(C.antiqueMesh),i.react(d,"happy",{emote:"\u2713",hop:!0}),_()},celebrateRestore(){i.sparkle(d),i.react(d,"happy",{emote:"\u2665",hop:!0}),_()},celebrateVanLoad(){i.sparkle(h.g),i.react(d,"happy",{emote:"\u2713",hop:!0}),_()},update:A,dispose(){i.renderer.dispose()}}}function mg(s,t){s.innerHTML="";let e=Uf(s,{look:t,palette:dg,shots:{landscape:{cam:[.4,9.5,13.5],look:[0,1.3,-1.2],fov:34},portrait:{auto:!1,cam:[0,14.5,16],look:[0,1,-.6],fov:42}}});e.room({w:16,d:12,floor:"planks",wall:"#1e4d3b",trim:"#2c3a31",windows:[-4.8,4.8],lamp:!0}),e.prop("rug",{x:0,z:-2.6}),e.prop("counter",{x:-1.4,z:-3.8,id:"podium"});let n=new we,i=e.part(e.geo.box(1.7,1.15,1.7),"#2c3a31",{outline:t==="toon"?.04:0});i.position.y=.58,n.add(i);let r=e.part(e.geo.box(1.55,.14,1.55),"#9e2636",{outline:0});r.position.y=1.22,n.add(r);let o=e.part(e.geo.box(1.74,.08,1.74),"#e0b23e",{outline:0});o.position.y=1.14,n.add(o),n.position.set(1.6,0,-3.5),e.scene.add(n);let a=new we;a.position.set(1.6,1.32,-3.5),e.scene.add(a);let l=e.person("auctioneer",{x:-1.4,z:-4.7,ry:0,outfit:"#1d2b22",pants:"#1d2b22",hair:"#d2cfc7",hairStyle:"short",glasses:!0,tie:"#c03221",face:"smile",scale:1.02}),c=DS(e);l.hold(c);let h=e.person("hunter",{x:3.7,z:-3.2,ry:-.45,outfit:"#1e4d3b",pants:"#2c3a31",hair:"#4a2c18",hairStyle:"cap",capColor:"#b98a52",tie:"#e0b23e",accessory:"badge",face:"smile",scale:.96}),u=[{x:-3.8,z:.6,outfit:"#1e6091",hair:"#4a2e1d",hairStyle:"bob",paddle:11},{x:-1.3,z:.9,outfit:"#8c246e",hair:"#d8b467",hairStyle:"bun",paddle:18},{x:1.3,z:.9,outfit:"#c75a2a",hair:"#2c221e",hairStyle:"curls",paddle:25},{x:3.8,z:.6,outfit:"#2b7a3b",hair:"#88837b",hairStyle:"bald",glasses:!0,paddle:32},{x:-2.4,z:3.1,outfit:"#7d3c28",hair:"#3b2a20",hairStyle:"spiky",paddle:39},{x:2.4,z:3.1,outfit:"#513b75",hair:"#1f1b18",hairStyle:"ponytail",paddle:46}].map((b,w)=>{e.prop("chair",{x:b.x,z:b.z,ry:Math.PI});let E=e.person(`bidder-${w}`,{x:b.x,z:b.z-.1,ry:Math.PI,seated:.45,outfit:b.outfit,hair:b.hair,hairStyle:b.hairStyle,glasses:!!b.glasses,face:"neutral",scale:.9,crowd:!0}),L=NS(e,b.paddle);return E.hold(L),E});e.bake();function f(b){if(a.clear(),!b)return;let w=bu(e,b,1.55);a.add(w),e.sparkle(a)}function p(b){u.forEach((w,E)=>{E===b?(w.setPose("wave"),e.react(w,"happy",{emote:"!",hop:!0})):(w.setPose("idle"),w.setFace("thinking"))}),e.talk(l,.9),l.setPose("point"),e.react(h,"smile",{hop:!1})}function _(b){u.forEach(w=>w.setPose("idle")),l.setPose("work"),e.react(l,"happy",{emote:"!",hop:!0}),e.punch(a),b?(e.react(h,"happy",{emote:"\u2665",hop:!0}),h.setPose("cheer"),e.celebrate(!0),setTimeout(()=>e.celebrate(!1),2600)):(e.react(h,"worried",{emote:"\u2026",hop:!1,sweat:!0}),h.setPose("shrug"))}function m(){u.forEach(b=>{b.setPose("idle"),b.setFace("neutral")}),l.setPose("idle"),h.setPose("idle"),h.setFace("smile"),h.drop.visible=!1,e.celebrate(!1)}function x(b,w){e.update(b,w),a.rotation.y=b*.65}return{kind:"auction",d:e,auctioneer:l,player:h,bidders:u,lotTurntable:a,setLotProp:f,triggerBid:p,triggerSold:_,resetPoses:m,update:x,dispose(){e.renderer.dispose()}}}var fs=document.getElementById("stage"),Mg=document.getElementById("world-labels"),Pe=document.getElementById("overlay-root"),FS=document.getElementById("hud-stats"),OS=document.getElementById("hud-tier"),BS=document.getElementById("hud-episode"),kS=document.getElementById("hud-cash"),zS=document.getElementById("hud-van"),gg=document.getElementById("mission-bar"),Su=document.getElementById("mission-text"),bg=document.getElementById("btn-quick-auction"),Bf=document.getElementById("interact-bar"),Tu=document.getElementById("btn-interact"),Ff=document.getElementById("toast"),Eu=document.getElementById("look-select"),xg=document.getElementById("btn-mute"),HS=document.getElementById("btn-help"),_g=document.getElementById("joystick-zone"),Ro=document.getElementById("joystick-base"),Sg=document.getElementById("joystick-knob"),Ge=fg(),jt=Qf("core",20261213),kf="toon",zt=null,Me=null,Of="core",Xl=20,sr=0,Ao=null,Au=[],vg=null,ei=null,Eg="ontouchstart"in window||navigator.maxTouchPoints>0||window.innerWidth<=900,me={stallId:null,offerVal:"",activeChip:null,showScratch:!1,showHint:!1,scratchExpr:"",scratchOut:""};function an(s,t=2600){Ff.textContent=s,Ff.hidden=!1,clearTimeout(vg),vg=setTimeout(()=>{Ff.hidden=!0},t)}function zf(){Au.forEach(s=>clearTimeout(s)),Au=[],Ao=null}function GS(s){let t=String(s||"").replace(/×/g,"*").replace(/÷/g,"/").replace(/£/g,"").trim();if(!t)return"";if(!/^[0-9+\-*/().\s^]+$/.test(t))return"Use numbers & + \u2212 \xD7 \xF7 ( ) ^";try{let e=t.replace(/\^/g,"**"),n=Function(`"use strict"; return (${e});`)();return Number.isFinite(n)?`= ${Vt(n)}`:"Check brackets / division"}catch{return"Incomplete expression"}}function Ui(s){zt&&(zt.dispose(),zt=null),s==="fair"?zt=pg(fs,kf,jt,Ge):(zt=mg(fs,kf),jt.state.currentLot&&zt.setLotProp(jt.state.currentLot.itemProp)),wg()}function wg(){if(!zt)return;let s=fs.clientWidth||window.innerWidth,t=fs.clientHeight||window.innerHeight,e=t>s;zt.d.view(s,t,Math.min(2,window.devicePixelRatio||1),e),Eg="ontouchstart"in window||navigator.maxTouchPoints>0||s<=900,rr()}window.addEventListener("resize",wg);function rr(){let s=jt.state;OS.textContent=s.tier.label;let t=s.phase==="fair"||s.phase==="auction";if(FS.hidden=!t,t&&(BS.textContent=`Ep ${s.episode}/${s.tier.episodes} \xB7 ${s.phase==="fair"?"Fair":"Auction"}`,kS.textContent=`Purse ${lt(s.cash)}`,zS.textContent=`Van ${s.van.length}/${s.tier.maxSlots}`),s.phase==="fair"&&!Me){if(gg.hidden=!1,_g.hidden=!Eg,s.carrying)Su.textContent=s.carrying.restorable&&!s.carrying.restored?`Carrying ${s.carrying.itemName}! Walk to Restore Bench (+${s.carrying.restoreBoostPct}% est.) or load into DNEP Van.`:`Carrying ${s.carrying.itemName}! Walk it over to your DNEP Market Van to load it.`;else if(s.van.length>=s.tier.maxSlots)Su.textContent=`Market Van full (${s.van.length}/${s.tier.maxSlots})! Head to the Auction Hall to sell your haul!`;else if(s.van.length>0)Su.textContent=`Walk to another stall to haggle, or drive ${s.van.length} lot${s.van.length>1?"s":""} to the Auction Hall!`;else{let e=or[s.episode-1];Su.textContent=`${e.fairName}: Walk or tap a stall to haggle for antiquities!`}bg.hidden=s.van.length===0&&!s.carrying}else gg.hidden=!0,_g.hidden=!0,Bf.hidden=!0}var Ru=new Map;function wu(s,{cls:t,html:e,pickId:n,x:i,y:r,visible:o=!0}){let a=Ru.get(s);if(a||(a=n?document.createElement("button"):document.createElement("div"),n&&(a.type="button",a.dataset.pick=n),Mg.appendChild(a),Ru.set(s,a)),a.hidden=!o,!o)return;let l=t?`wlabel ${t}`:"wlabel";a.className!==l&&(a.className=l),a.innerHTML!==e&&(a.innerHTML=e),a.style.left=`${Math.round(Math.max(58,Math.min((fs.clientWidth||window.innerWidth)-58,i)))}px`,a.style.top=`${Math.round(r)}px`}function VS(){if(!zt){for(let i of Ru.values())i.hidden=!0;return}let s=jt.state,t=fs.clientWidth||window.innerWidth,e=fs.clientHeight||window.innerHeight,n=new Set;if(zt.kind==="fair"&&s.phase==="fair"){for(let l of s.stalls){let c=zt.stallActors.get(l.id);if(!c)continue;let[h,d]=zt.d.anchor(c.dealer,.35),u=h*t,f=d*e;if(u<-40||u>t+40||f<45||f>e-25)continue;let p=l.status==="bought"?"sold":l.status==="closed"?"closed":"",_=l.status==="open"?`<span class="price-tag">${lt(l.currentAsk)}</span>`:l.status==="bought"?"\u2713 Bought":"\u2717 Closed";n.add(l.id),wu(l.id,{cls:p,html:`${l.dealerName} ${_}`,pickId:l.id,x:u,y:f})}let[i,r]=zt.d.project(zt.benchPos.x,1.9,zt.benchPos.z);n.add("restore-bench"),wu("restore-bench",{cls:"bench",html:"Restore Bench",pickId:"restore-bench",x:i*t,y:r*e});let[o,a]=zt.d.project(zt.van.g.position.x,2.55,zt.van.g.position.z);n.add("market-van"),wu("market-van",{cls:"van",html:`DNEP Van (${s.van.length}/${s.tier.maxSlots})`,pickId:"market-van",x:o*t,y:a*e})}else if(zt.kind==="auction"&&Ao&&performance.now()<Ao.until){let i=zt.bidders[Ao.bidderIdx];if(i){let[r,o]=zt.d.anchor(i,.55);n.add("bid-pop"),wu("bid-pop",{cls:"bid-pop",html:Ao.text,pickId:null,x:r*t,y:o*e})}}for(let[i,r]of Ru.entries())n.has(i)||(r.hidden=!0)}Mg.addEventListener("click",s=>{let t=s.target.closest("[data-pick]");!t||!zt||zt.kind!=="fair"||Me||Tg(t.dataset.pick)});function Tg(s){if(!zt||zt.kind!=="fair")return;let t=jt.state;if(s==="market-van"){zt.walkPlayerTo(zt.van.standPos.x,zt.van.standPos.z,()=>{if(t.carrying){let n=jt.loadCarriedIntoVan();n.ok&&(Ge.load(),zt.celebrateVanLoad(),an(`Loaded ${n.lot.itemName} into your DNEP Van (${n.vanCount}/${t.tier.maxSlots})!`),rr())}else Me={kind:"van"},he()});return}if(s==="restore-bench"){zt.walkPlayerTo(zt.benchPos.x+1.35,zt.benchPos.z,()=>{Me={kind:"bench"},he()});return}let e=jt.getStall(s);e&&zt.walkPlayerTo(e.standPos.x,e.standPos.z,()=>{Ag(e.id)})}function Ag(s){let t=jt.getStall(s);if(t){if(t.status==="bought"){an(`You already bought ${t.itemName} from ${t.dealerName}!`);return}if(t.status==="closed"){an(`${t.dealerName}'s stall is closed for this episode.`);return}if(jt.state.carrying){an(`Load ${jt.state.carrying.itemName} into your Market Van first!`);return}if(jt.state.van.length>=jt.state.tier.maxSlots){an(`Van is full (${jt.state.tier.maxSlots} lots). Drive to the Auction Hall!`);return}me={stallId:s,offerVal:String(Vt(t.currentAsk*.9)),activeChip:-10,showScratch:!1,showHint:!1,scratchExpr:"",scratchOut:""},Me={kind:"haggle",stallId:s},zt?.kind==="fair"&&zt.reactDealer(s,t.lastReaction||"smile"),he()}}fs.addEventListener("pointerdown",s=>{if(!zt||zt.kind!=="fair"||jt.state.phase!=="fair"||Me)return;let t=zt.d.pick(s);if(t&&(t.startsWith("stall-")||t==="market-van"||t==="restore-bench")){Tg(t);return}let e=zt.pickGround(s.clientX,s.clientY);e&&zt.walkPlayerTo(e.x,e.z)});window.addEventListener("keydown",s=>{if(s.target.tagName==="INPUT"||s.target.tagName==="SELECT")return;let t=s.key.toLowerCase();zt?.kind==="fair"&&!Me&&jt.state.phase==="fair"&&((t==="w"||t==="arrowup")&&(zt.keys.w=!0),(t==="s"||t==="arrowdown")&&(zt.keys.s=!0),(t==="a"||t==="arrowleft")&&(zt.keys.a=!0),(t==="d"||t==="arrowright")&&(zt.keys.d=!0),(t==="e"||t===" ")&&ei&&(s.preventDefault(),Rg())),t==="escape"&&Me&&(Me=null,he())});window.addEventListener("keyup",s=>{if(!zt?.keys)return;let t=s.key.toLowerCase();(t==="w"||t==="arrowup")&&(zt.keys.w=!1),(t==="s"||t==="arrowdown")&&(zt.keys.s=!1),(t==="a"||t==="arrowleft")&&(zt.keys.a=!1),(t==="d"||t==="arrowright")&&(zt.keys.d=!1)});function Rg(){if(ei){if(ei.kind==="stall")Ag(ei.id);else if(ei.kind==="bench")Me={kind:"bench"},he();else if(ei.kind==="van")if(jt.state.carrying){let s=jt.loadCarriedIntoVan();s.ok&&(Ge.load(),zt.celebrateVanLoad(),an(`Loaded ${s.lot.itemName} into your DNEP Van (${s.vanCount}/${jt.state.tier.maxSlots})!`),rr())}else Me={kind:"van"},he()}}Tu.addEventListener("click",Rg);bg.addEventListener("click",()=>{jt.state.phase==="fair"&&Ig()});var Cu=null;function Cg(s,t){let e=Ro.getBoundingClientRect(),n=e.left+e.width/2,i=e.top+e.height/2,r=e.width*.36,o=s-n,a=t-i,l=Math.hypot(o,a);l>r&&(o=o/l*r,a=a/l*r),Sg.style.transform=`translate(calc(-50% + ${o}px), calc(-50% + ${a}px))`,zt?.setJoy&&zt.setJoy(o/r,a/r)}Ro.addEventListener("pointerdown",s=>{Cu=s.pointerId,Ro.setPointerCapture(s.pointerId),Cg(s.clientX,s.clientY)});Ro.addEventListener("pointermove",s=>{s.pointerId===Cu&&Cg(s.clientX,s.clientY)});function Pg(s){s.pointerId===Cu&&(Cu=null,Sg.style.transform="translate(-50%, -50%)",zt?.setJoy&&zt.setJoy(0,0))}Ro.addEventListener("pointerup",Pg);Ro.addEventListener("pointercancel",Pg);Eu.addEventListener("change",()=>{kf=Eu.value,jt.state.phase==="auction"?Ui("auction"):Ui("fair"),an(`3D Look switched to ${Eu.options[Eu.selectedIndex].text}`)});xg.addEventListener("click",()=>{let s=Ge.toggleMute();xg.innerHTML=s?"&#128263;":"&#128266;"});HS.addEventListener("click",()=>{jt.state.phase!=="title"&&(Me=Me?.kind==="help"?null:{kind:"help"},he())});function Ig(){let s=jt.enterAuctionHall();if(!s.ok){an(s.reason);return}Me=null,sr=0,Ge.fanfare(),Ui("auction"),he(),rr()}function WS(){let s=jt.runLotBidding(sr);if(!s)return;zf(),he(),s.steps.forEach((n,i)=>{let r=setTimeout(()=>{Ge.bid(i),zt.triggerBid(n.bidderIdx),Ao={bidderIdx:n.bidderIdx,text:`Paddle #${n.paddle}: ${lt(n.amount)}!`,until:performance.now()+950};let o=document.getElementById("live-bid-amt"),a=document.getElementById("live-bid-call");o&&(o.textContent=lt(n.amount)),a&&(a.textContent=`Paddle #${n.paddle} bids ${lt(n.amount)}!`)},450+i*650);Au.push(r)});let t=450+s.steps.length*650+550,e=setTimeout(()=>{Lg()},t);Au.push(e)}function Lg(){zf();let s=jt.finishBiddingAnimation();s&&(Ge.gavel(),s.netProfit>0?setTimeout(()=>Ge.deal(),180):setTimeout(()=>Ge.angry(),180),zt.triggerSold(s.netProfit>0),rr(),he())}function he(){let s=jt.state;if(rr(),Pe.className="overlay-root",Pe.innerHTML="",s.phase==="title"){Pe.classList.add("backdrop"),Pe.innerHTML=`
      <div class="card wide">
        <div class="card-header">
          <div>
            <h1 class="card-title">DNEP Bargain &amp; Gavel 3D</h1>
            <p class="card-sub">Roam the Antiques Fair, haggle with Year 9 percentages, and sell live at UK TV Auction!</p>
          </div>
          <span class="topic-badge">Year 9 Percentages</span>
        </div>

        <div class="loop-strip">
          <div class="loop-step"><strong>1. Roam &amp; Haggle</strong>Walk to 4 stalls, decode % markups &amp; discounts, and haggle without losing dealer patience.</div>
          <div class="loop-step"><strong>2. Carry &amp; Restore</strong>Carry antiques to your DNEP Van (3 slots) or pay % at the bench to boost auction value.</div>
          <div class="loop-step"><strong>3. Live Auction</strong>Set a reserve, watch 3D bidders raise paddles, deduct commission, and claim the Golden Gavel!</div>
        </div>

        <div style="font-size:12.5px;font-weight:800;color:var(--dnep-green);margin-bottom:4px;">Choose your DNEP Year 9 Tier:</div>
        <div class="tier-grid">
          ${Object.values(ki).map(t=>`
            <button type="button" class="tier-card ${Of===t.id?"selected":""}" data-tier="${t.id}">
              <div class="t-badge">${t.badge}</div>
              <div class="t-name">${t.label}</div>
              <div class="t-desc">${t.desc}</div>
            </button>
          `).join("")}
        </div>

        <div style="font-size:12.5px;font-weight:800;color:var(--dnep-green);margin:8px 0 4px;">Choose Game Length:</div>
        <div class="pct-chips" style="margin-bottom:10px;">
          <button type="button" class="pct-chip ${Xl===20?"active":""}" data-eps="20">20-Level Grand Tour</button>
          <button type="button" class="pct-chip ${Xl===3?"active":""}" data-eps="3">3-Level Quick Lesson</button>
        </div>

        <div class="btn-row">
          <button type="button" class="btn btn-gold" id="btn-start-game">Start Level 1 of ${Xl} \xB7 Enter Antiques Fair &#8594;</button>
        </div>
      </div>
    `,Pe.querySelectorAll("[data-tier]").forEach(t=>{t.addEventListener("click",()=>{Of=t.dataset.tier,he()})}),Pe.querySelectorAll("[data-eps]").forEach(t=>{t.addEventListener("click",()=>{Xl=Number(t.dataset.eps),he()})}),document.getElementById("btn-start-game").addEventListener("click",()=>{jt.startNewGame(Of,Xl),Ge.fanfare(),Ui("fair"),he(),an("Walk with WASD / Arrows or Tap a stall to start haggling!",3400)});return}if(Me?.kind==="help"){Pe.classList.add("backdrop");let t=Yl(s.tierId);Pe.innerHTML=`
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">How to Play \xB7 ${s.tier.label} Track</h2>
            <p class="card-sub">3 Fair-to-Auction Episodes \xB7 Starting Purse \xA3300</p>
          </div>
          <button type="button" class="btn-close" id="close-drawer">&#10005;</button>
        </div>
        <ul style="margin:0 0 12px;padding-left:18px;font-size:13.5px;line-height:1.55;">
          <li><strong>Move:</strong> Use <strong>WASD / Arrow keys</strong>, tap anywhere on the fairground, or use the on-screen thumbstick on Android.</li>
          <li><strong>Haggle:</strong> Click a stall (or press <strong>E</strong>). Use % counter chips or type your exact <strong>\xA3</strong> offer. Watch the dealer's patience bar!</li>
          <li><strong>Carry &amp; Restore:</strong> Carry bought antiques to the <strong>Restore Bench</strong> (optional % polish for a bigger auction boost) and load up to <strong>3 lots</strong> into your <strong>DNEP Market Van</strong>.</li>
          <li><strong>Auction Commission:</strong> This tier deducts <strong>${t}%</strong>${s.tier.vatOnCommission?" (15% commission + 20% VAT on commission)":""} from hammer prices, and unspent purse cash earns <strong>${s.tier.bankInterestPct}% compound interest</strong> between episodes!</li>
        </ul>
        <div class="btn-row">
          <button type="button" class="btn btn-primary" id="close-drawer-btn">Back to Game</button>
          <button type="button" class="btn btn-secondary" id="restart-title">Change Tier / Restart</button>
        </div>
      </div>
    `;let e=()=>{Me=null,he()};document.getElementById("close-drawer").addEventListener("click",e),document.getElementById("close-drawer-btn").addEventListener("click",e),document.getElementById("restart-title").addEventListener("click",()=>{zf(),Me=null,jt.state.phase="title",Ui("fair"),he()});return}if(s.phase==="fair"&&Me){if(Pe.classList.add("backdrop"),Me.kind==="haggle"){let t=jt.getStall(Me.stallId);if(!t||t.status!=="open"){Me=null,he();return}let e=t.patience>55?"":t.patience>25?"mid":"low",n=t.currentAsk,i=[{pct:-5,mult:"\xD70.95"},{pct:-10,mult:"\xD70.90"},{pct:-15,mult:"\xD70.85"},{pct:-20,mult:"\xD70.80"},{pct:5,mult:"\xD71.05"}],r=me.activeChip!==null?`Counter move: ${lt(n)} \xD7 ${(1+me.activeChip/100).toFixed(2)} = ${lt(n*(1+me.activeChip/100))}`:"Type any exact \xA3 offer (e.g. from your Reverse % or Compound calculation).";Pe.innerHTML=`
        <div class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">${t.itemName}</h2>
              <p class="card-sub">${t.stallName} (${t.dealerName}) \xB7 ${t.itemDesc}</p>
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              <span class="topic-badge">${t.mathsTopic}</span>
              <button type="button" class="btn-close" id="close-drawer">&#10005;</button>
            </div>
          </div>

          <div class="speech-box"><strong>${t.dealerName}:</strong> \u201C${t.lastDealerLine}\u201D</div>

          <div class="meta-row">
            <div><strong>Asking:</strong> ${lt(n)}</div>
            <div><strong>Auction Guide:</strong> ${lt(t.guideLow)}\u2013${lt(t.guideHigh)}</div>
            ${t.restorable?`<span class="topic-badge" style="background:#fff4d6;border-color:var(--dnep-gold);">Restorable (+${t.restoreBoostPct}%)</span>`:""}
            <div class="patience-wrap">
              <strong>Patience:</strong>
              <div class="patience-track"><div class="patience-fill ${e}" style="width:${t.patience}%"></div></div>
              <span>${t.patience}%</span>
            </div>
          </div>

          <div style="font-size:12px;font-weight:700;color:var(--dnep-green);">Quick % counter (from current ask ${lt(n)}) or type your own \xA3 offer:</div>
          <div class="pct-chips">
            ${i.map(l=>`
              <button type="button" class="pct-chip ${me.activeChip===l.pct?"active":""}" data-pct="${l.pct}">
                ${l.pct>0?`+${l.pct}%`:`${l.pct}%`} <small>(${l.mult})</small>
              </button>
            `).join("")}
          </div>

          <div class="offer-row">
            <div class="offer-input-wrap">
              <span class="offer-prefix">\xA3</span>
              <input id="offer-input" class="offer-input" type="number" step="0.5" min="1" value="${me.offerVal}" aria-label="Your offer in pounds" />
            </div>
            <button type="button" class="nudge-btn" id="nudge-down">\u2212\xA35</button>
            <button type="button" class="nudge-btn" id="nudge-up">+\xA35</button>
          </div>
          <div class="mult-readout" id="mult-readout">${r}</div>

          <div class="tools-bar">
            <button type="button" class="link-btn" id="toggle-scratch">${me.showScratch?"Hide":"Open"} Brass Scratchpad Calculator</button>
            <button type="button" class="link-btn" id="toggle-hint">${me.showHint?"Hide":"Show"} % Method Hint</button>
          </div>

          ${me.showScratch?`
            <div class="scratchpad">
              <strong>DNEP Scratchpad</strong> (try e.g. <code>150 / 1.25</code> or <code>200 * 0.8 * 0.9</code>):
              <div class="scratch-row">
                <input id="scratch-in" class="scratch-input" type="text" placeholder="Type calculation..." value="${me.scratchExpr}" />
                <button type="button" class="nudge-btn" id="scratch-use">Use \xA3</button>
              </div>
              <div id="scratch-out" style="margin-top:5px;font-weight:800;color:var(--dnep-green);">${me.scratchOut}</div>
            </div>
          `:""}

          ${me.showHint?`<div class="hint-box"><strong>% Method Hint:</strong> ${t.clueHint}</div>`:""}

          <div class="btn-row">
            <button type="button" class="btn btn-gold" id="btn-haggle">HAGGLE!</button>
            <button type="button" class="btn btn-primary" id="btn-accept" ${n>s.cash?"disabled":""}>Accept ${lt(n)}</button>
            <button type="button" class="btn btn-secondary" id="btn-walk">Walk Away</button>
          </div>
        </div>
      `;let o=document.getElementById("offer-input");if(o.addEventListener("input",()=>{me.offerVal=o.value,me.activeChip=null,document.getElementById("mult-readout").textContent="Custom exact \xA3 offer entered.",Pe.querySelectorAll(".pct-chip").forEach(l=>l.classList.remove("active"))}),Pe.querySelectorAll("[data-pct]").forEach(l=>{l.addEventListener("click",()=>{let c=Number(l.dataset.pct),h=Vt(n*(1+c/100));me.activeChip=c,me.offerVal=String(h),he()})}),document.getElementById("nudge-down").addEventListener("click",()=>{let l=Number(o.value)||n;me.offerVal=String(Math.max(1,Vt(l-5))),me.activeChip=null,he()}),document.getElementById("nudge-up").addEventListener("click",()=>{let l=Number(o.value)||n;me.offerVal=String(Vt(l+5)),me.activeChip=null,he()}),document.getElementById("toggle-scratch").addEventListener("click",()=>{me.showScratch=!me.showScratch,he()}),document.getElementById("toggle-hint").addEventListener("click",()=>{me.showHint=!me.showHint,he()}),me.showScratch){let l=document.getElementById("scratch-in"),c=document.getElementById("scratch-out");l.addEventListener("input",()=>{me.scratchExpr=l.value,me.scratchOut=GS(l.value),c.textContent=me.scratchOut}),document.getElementById("scratch-use").addEventListener("click",()=>{let h=me.scratchOut.match(/=\s*([0-9.]+)/);h&&(me.offerVal=h[1],me.activeChip=null,he())})}document.getElementById("btn-haggle").addEventListener("click",()=>{let l=Number(o.value),c=jt.submitHaggle(t.id,l);if(!c.ok){an(c.reason);return}c.outcome==="bought"?(Ge.deal(),zt.celebrateDeal(t.id),Me=null,an(`Deal struck! Carry ${c.lot.itemName} to your DNEP Van (or Restore Bench)!`,3500),he()):c.outcome==="walkout"?(Ge.angry(),zt.reactDealer(t.id,"angry","\u2717"),zt.syncVisuals(),Me=null,an(`${t.dealerName} lost patience and closed the stall!`,3200),he()):c.outcome==="counter"?(Ge.counter(),zt.reactDealer(t.id,"thinking","\u2026"),me.offerVal=String(Vt(t.currentAsk*.92)),me.activeChip=null,he()):(Ge.angry(),zt.reactDealer(t.id,"angry","\u{1F4A2}"),me.offerVal=String(Vt(t.currentAsk*.95)),me.activeChip=null,he())}),document.getElementById("btn-accept").addEventListener("click",()=>{let l=jt.acceptCurrentAsk(t.id);if(!l.ok){an(l.reason);return}Ge.deal(),zt.celebrateDeal(t.id),Me=null,an(`Bought ${l.lot.itemName} for ${lt(l.lot.paidPrice)}! Carry it to your Van.`,3200),he()});let a=()=>{Me=null,he()};document.getElementById("close-drawer").addEventListener("click",a),document.getElementById("btn-walk").addEventListener("click",a);return}if(Me.kind==="bench"){let t=s.carrying,e=t&&t.restorable&&!t.restored,n=t?Vt(t.paidPrice*(t.restoreCostPct/100)):0,i=t?Math.round(t.guideLow*(1+t.restoreBoostPct/100)/10)*10:0,r=t?Math.round(t.guideHigh*(1+t.restoreBoostPct/100)/10)*10:0;Pe.innerHTML=`
        <div class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">Fairground Restoration Bench</h2>
              <p class="card-sub">Spend a percentage of your buy price to polish worn antiques before auction.</p>
            </div>
            <button type="button" class="btn-close" id="close-drawer">&#10005;</button>
          </div>

          ${t?t.restorable?t.restored?`
            <p style="font-size:14px;"><strong>${t.itemName}</strong> is gleaming and restored! Carry it over to your <strong>DNEP Market Van</strong>.</p>
          `:`
            <div class="speech-box">
              <strong>Bench Specialist:</strong> \u201CI can polish <strong>${t.itemName}</strong> for <strong>+${t.restoreCostPct}%</strong> of what you paid (${lt(t.paidPrice)} \xD7 ${(t.restoreCostPct/100).toFixed(2)} = <strong>${lt(n)}</strong>). That should raise auction demand by <strong>+${t.restoreBoostPct}%</strong>!\u201D
            </div>
            <div class="meta-row">
              <div><strong>Current Guide:</strong> ${lt(t.guideLow)}\u2013${lt(t.guideHigh)}</div>
              <div><strong>Restored Guide:</strong> ${lt(i)}\u2013${lt(r)}</div>
              <div><strong>New Total Cost:</strong> ${lt(t.paidPrice+n)}</div>
            </div>
          `:`
            <p style="font-size:14px;"><strong>${t.itemName}</strong> is already in mint condition \u2014 carry it straight over to your <strong>DNEP Market Van</strong>!</p>
          `:`
            <p style="font-size:14px;">You aren't carrying an antique right now! Buy a <strong>Restorable</strong> piece from a stall and walk it over here before loading your van.</p>
          `}

          <div class="btn-row">
            ${e?`<button type="button" class="btn btn-gold" id="btn-do-restore" ${n>s.cash?"disabled":""}>Restore for ${lt(n)} (+${t.restoreCostPct}%)</button>`:""}
            <button type="button" class="btn btn-secondary" id="btn-close-bench">Close</button>
          </div>
        </div>
      `;let o=()=>{Me=null,he()};document.getElementById("close-drawer").addEventListener("click",o),document.getElementById("btn-close-bench").addEventListener("click",o);let a=document.getElementById("btn-do-restore");a&&a.addEventListener("click",()=>{let l=jt.restoreCarriedItem();if(!l.ok){an(l.reason);return}Ge.restore(),zt.celebrateRestore(),Me=null,an(`Restored ${l.lot.itemName} for ${lt(l.cost)}! Now carry it to your Van.`,3200),he()});return}if(Me.kind==="van"){Pe.innerHTML=`
        <div class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">DNEP Market Van (${s.van.length}/${s.tier.maxSlots} Lots)</h2>
              <p class="card-sub">Load up to ${s.tier.maxSlots} antiques, then drive to ${or[s.episode-1].auctionName}!</p>
            </div>
            <button type="button" class="btn-close" id="close-drawer">&#10005;</button>
          </div>

          ${s.van.length===0?`
            <p style="font-size:14px;">Your cargo bed is empty! Walk to the stalls to buy your first antique.</p>
          `:`
            <table class="summary-table">
              <thead><tr><th>Lot</th><th>Total Cost</th><th>Restored?</th><th>Auction Guide</th></tr></thead>
              <tbody>
                ${s.van.map((e,n)=>`
                  <tr>
                    <td><strong>#${n+1} ${e.itemName}</strong></td>
                    <td>${lt(e.totalCost)}</td>
                    <td>${e.restored?`Yes (+${e.restoreCostPct}%)`:"No"}</td>
                    <td>${lt(e.guideLow)}\u2013${lt(e.guideHigh)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          `}

          <div class="btn-row">
            <button type="button" class="btn btn-gold" id="btn-drive-auction" ${s.van.length===0?"disabled":""}>Drive to Live Auction Hall &#8594;</button>
            <button type="button" class="btn btn-secondary" id="btn-keep-shopping">Keep Hunting</button>
          </div>
        </div>
      `;let t=()=>{Me=null,he()};document.getElementById("close-drawer").addEventListener("click",t),document.getElementById("btn-keep-shopping").addEventListener("click",t),document.getElementById("btn-drive-auction").addEventListener("click",Ig);return}}if(s.phase==="auction"){Pe.classList.add("bottom-dock");let t=s.currentLot,e=or[s.episode-1],n=Yl(s.tierId);if(s.auctionStage==="reserve"&&t){let i=Vt(t.totalCost*1.15),r=Vt(t.totalCost*1.3);Pe.innerHTML=`
        <div class="card compact-dock">
          <div class="card-header" style="margin-bottom:8px;padding-bottom:7px;">
            <div>
              <h2 class="card-title" style="font-size:18px;">Lot ${s.auctionIdx+1} of ${s.van.length}: ${t.itemName}</h2>
              <p class="card-sub">${e.auctionName} \xB7 Total Cost ${lt(t.totalCost)} \xB7 Guide ${lt(t.guideLow)}\u2013${lt(t.guideHigh)} \xB7 Commission ${n}%</p>
            </div>
            <span class="topic-badge">${t.restored?"Restored \u2605":"As Found"}</span>
          </div>

          <div style="font-size:12.5px;font-weight:700;color:var(--dnep-green);">Choose your Auction Reserve Price:</div>
          <div class="reserve-grid">
            <button type="button" class="reserve-opt ${sr===0?"selected":""}" data-res="0">
              <strong>No Reserve</strong>
              <span>Guaranteed sale \xB7 +5% buzz</span>
            </button>
            <button type="button" class="reserve-opt ${sr===15?"selected":""}" data-res="15">
              <strong>+15% (${lt(i)})</strong>
              <span>Balanced safety net</span>
            </button>
            <button type="button" class="reserve-opt ${sr===30?"selected":""}" data-res="30">
              <strong>+30% (${lt(r)})</strong>
              <span>High target \xB7 risk of unsold</span>
            </button>
          </div>

          <div class="btn-row" style="margin-top:6px;">
            <button type="button" class="btn btn-gold" id="btn-go-bid">Start Live Bidding! &#128296;</button>
          </div>
        </div>
      `,Pe.querySelectorAll("[data-res]").forEach(o=>{o.addEventListener("click",()=>{sr=Number(o.dataset.res),he()})}),document.getElementById("btn-go-bid").addEventListener("click",WS);return}if(s.auctionStage==="bidding"&&t){Pe.innerHTML=`
        <div class="card compact-dock">
          <div class="bid-ticker">
            <div>
              <div style="font-size:11.5px;opacity:0.8;text-transform:uppercase;">Live on the Plinth \xB7 ${t.itemName}</div>
              <div id="live-bid-call" style="font-size:15px;font-weight:700;margin-top:2px;">Auctioneer opening the bidding\u2026</div>
            </div>
            <div class="bid-amount" id="live-bid-amt">\xA3\u2014</div>
          </div>
          <div class="btn-row" style="margin-top:6px;">
            <button type="button" class="btn btn-secondary" id="btn-skip-bid">Skip to Gavel Strike</button>
          </div>
        </div>
      `,document.getElementById("btn-skip-bid").addEventListener("click",Lg);return}if(s.auctionStage==="result"&&s.currentLotOutcome){let i=s.currentLotOutcome,r=i.netProfit>=0?"profit":"loss",o=`${i.profitPct>=0?"+":""}${i.profitPct.toFixed(1)}%`;Pe.innerHTML=`
        <div class="card compact-dock">
          <div class="card-header" style="margin-bottom:8px;padding-bottom:7px;">
            <div>
              <h2 class="card-title" style="font-size:18px;">${i.sold?"SOLD! Hammer "+lt(i.hammerPrice):"RESERVE MISSED (80% Salvage)"}</h2>
              <p class="card-sub">${i.lot.itemName} \xB7 Maths clue from fair: ${i.lot.mathsFormula}</p>
            </div>
            <span class="topic-badge" style="background:${i.netProfit>=0?"#d8f2df":"#fae0de"};color:${i.netProfit>=0?"#165229":"#b83227"};">${o} on cost</span>
          </div>

          <div class="ledger-grid">
            <div class="ledger-cell"><span class="lbl">Total Cost</span><span class="val">${lt(i.lot.totalCost)}</span></div>
            <div class="ledger-cell"><span class="lbl">Hammer</span><span class="val">${lt(i.hammerPrice)}</span></div>
            <div class="ledger-cell"><span class="lbl">${i.sold?`Comm. (${i.commRate}%)`:"Salvage 80%"}</span><span class="val">${i.sold?"\u2212"+lt(i.commission):lt(i.netPayout)}</span></div>
            <div class="ledger-cell ${r}"><span class="lbl">Net Profit</span><span class="val">${i.netProfit>=0?"+":""}${lt(i.netProfit)} (${o})</span></div>
          </div>

          <div class="bonus-box">
            <div style="font-size:12.5px;font-weight:800;color:var(--dnep-green);">TV Expert Bonus (+\xA315):</div>
            <div style="font-size:13px;margin-top:2px;">${i.bonusQ.prompt}</div>
            ${i.bonusAnswered?`
              <div style="margin-top:6px;font-size:13px;font-weight:700;color:${i.bonusCorrect?"#165229":"#b83227"};">
                ${i.bonusCorrect?"\u2713 Spot on! +\xA315 added to your purse.":`\u2717 Not quite \u2014 correct answer is ${i.bonusQ.correctLabel}.`}
                <span style="display:block;font-weight:600;color:var(--dnep-ink);margin-top:2px;">Working: ${i.bonusQ.formula}</span>
              </div>
            `:`
              <div class="bonus-opts">
                ${i.bonusQ.options.map(a=>`<button type="button" class="bonus-btn" data-ans="${a.label}">${a.label}</button>`).join("")}
              </div>
            `}
          </div>

          <div class="btn-row" style="margin-top:10px;">
            <button type="button" class="btn btn-primary" id="btn-next-lot">
              ${s.auctionIdx+1<s.van.length?"Next Lot on the Plinth &#8594;":`View Episode ${s.episode} Tally &#8594;`}
            </button>
          </div>
        </div>
      `,Pe.querySelectorAll("[data-ans]").forEach(a=>{a.addEventListener("click",()=>{let l=jt.answerBonusQuestion(a.dataset.ans);l.ok&&(l.correct?Ge.coin():Ge.angry(),rr(),he())})}),document.getElementById("btn-next-lot").addEventListener("click",()=>{jt.nextAuctionStep().done||(sr=0,zt.resetPoses(),zt.setLotProp(jt.state.currentLot.itemProp)),he()});return}}if(s.phase==="episodeSummary"){Pe.classList.add("backdrop");let t=Vt(s.episodeResults.reduce((i,r)=>i+r.netProfit,0)),e=Vt(s.cash*(s.tier.bankInterestPct/100)),n=s.episode<s.tier.episodes;Pe.innerHTML=`
      <div class="card wide">
        <div class="card-header">
          <div>
            <h2 class="card-title">Episode ${s.episode} Complete!</h2>
            <p class="card-sub">${or[s.episode-1].auctionName} \xB7 Current Purse: <strong>${lt(s.cash)}</strong></p>
          </div>
          <span class="topic-badge">${t>=0?"+":""}${lt(t)} Auction Net</span>
        </div>

        <table class="summary-table">
          <thead><tr><th>Antique</th><th>Total Cost</th><th>Hammer</th><th>Net Payout</th><th>Profit %</th></tr></thead>
          <tbody>
            ${s.episodeResults.map(i=>`
              <tr>
                <td><strong>${i.lot.itemName}</strong></td>
                <td>${lt(i.lot.totalCost)}</td>
                <td>${lt(i.hammerPrice)}</td>
                <td>${lt(i.netPayout)}</td>
                <td style="font-weight:800;color:${i.netProfit>=0?"#22723b":"#b83227"};">${i.profitPct>=0?"+":""}${i.profitPct.toFixed(1)}%</td>
              </tr>
            `).join("")}
          </tbody>
        </table>

        ${n?`
          <div class="hint-box">
            <strong>Compound Bank Interest (\xD7${(1+s.tier.bankInterestPct/100).toFixed(2)}):</strong>
            Your ${lt(s.cash)} purse earns <strong>+${s.tier.bankInterestPct}% (+${lt(e)})</strong> before Episode ${s.episode+1}, giving you <strong>${lt(s.cash+e)}</strong> to hunt with!
          </div>
        `:""}

        <div class="btn-row">
          <button type="button" class="btn btn-gold" id="btn-next-ep">
            ${n?`Head to Episode ${s.episode+1}: ${or[s.episode].fairName} &#8594;`:"Claim Your Final Gavel Rank! &#127942;"}
          </button>
        </div>
      </div>
    `,document.getElementById("btn-next-ep").addEventListener("click",()=>{let i=jt.proceedFromEpisodeSummary();i.finale?(Ge.fanfare(),zt.d.celebrate(!0),he()):(Ge.coin(),Ui("fair"),he(),an(`+${lt(i.interest)} compound interest (${i.rate}%) added! Welcome to Episode ${jt.state.episode}!`,3500))});return}if(s.phase==="finale"){Pe.classList.add("backdrop");let t=jt.getGavelRank();Pe.innerHTML=`
      <div class="card wide">
        <div class="card-header">
          <div>
            <h1 class="card-title">${t.rank}!</h1>
            <p class="card-sub">DNEP Year 9 Percentages \xB7 ${s.tier.label} Track Complete</p>
          </div>
          <span class="topic-badge" style="background:var(--dnep-gold);color:var(--dnep-ink);">${t.netChangePct>=0?"+":""}${t.netChangePct.toFixed(1)}% Overall</span>
        </div>

        <div class="ledger-grid">
          <div class="ledger-cell"><span class="lbl">Started With</span><span class="val">${lt(s.startCash)}</span></div>
          <div class="ledger-cell profit"><span class="lbl">Final Purse</span><span class="val">${lt(s.cash)}</span></div>
          <div class="ledger-cell"><span class="lbl">Deals / Restored</span><span class="val">${s.stats.dealsWon} / ${s.stats.itemsRestored}</span></div>
          <div class="ledger-cell"><span class="lbl">TV Maths Bonus</span><span class="val">${s.stats.mathsBonusesRight}/${s.stats.mathsBonusesTried} (+${lt(s.bonusEarned)})</span></div>
        </div>

        <div class="hint-box">
          <strong>Your Overall Percentage Change:</strong>
          (${lt(s.cash-s.startCash)} \xF7 ${lt(s.startCash)}) \xD7 100 = <strong>${t.netChangePct>=0?"+":""}${t.netChangePct.toFixed(1)}%</strong>
          ${s.interestLog.length?` \xB7 Compound bank interest earned across ${s.interestLog.length} transfers!`:""}
        </div>

        <div class="btn-row">
          <button type="button" class="btn btn-gold" id="btn-play-again">Play Again (New Fair)</button>
          <button type="button" class="btn btn-primary" id="btn-change-tier">Switch Tier (Support / Core / Stretch)</button>
        </div>
      </div>
    `,document.getElementById("btn-play-again").addEventListener("click",()=>{jt.startNewGame(s.tierId),Ge.fanfare(),Ui("fair"),he()}),document.getElementById("btn-change-tier").addEventListener("click",()=>{jt.state.phase="title",Ui("fair"),he()})}}var yg=performance.now();function Dg(s){let t=Math.min(.05,(s-yg)/1e3);yg=s;let e=s/1e3;if(zt&&(zt.update(e,t),VS(),zt.kind==="fair"&&jt.state.phase==="fair"&&!Me))if(ei=zt.getNearestInteractable(),ei)if(Bf.hidden=!1,ei.kind==="stall"){let n=ei.stall;Tu.textContent=n.status==="open"?`Haggle with ${n.dealerName} (${lt(n.currentAsk)}) [E]`:`${n.dealerName}: ${n.status==="bought"?"Bought \u2713":"Closed \u2717"}`}else ei.kind==="bench"?Tu.textContent=jt.state.carrying?.restorable&&!jt.state.carrying.restored?`Restore ${jt.state.carrying.itemName} (+${jt.state.carrying.restoreCostPct}%) [E]`:"Inspect Restoration Bench [E]":Tu.textContent=jt.state.carrying?`Load ${jt.state.carrying.itemName} into Van [E]`:`Open DNEP Market Van (${jt.state.van.length}/${jt.state.tier.maxSlots}) [E]`;else Bf.hidden=!0;requestAnimationFrame(Dg)}try{jt.startEpisode(1),jt.state.phase="title",Ui("fair"),he(),requestAnimationFrame(Dg)}catch(s){console.error("Boot error:",s),Pe.className="overlay-root backdrop",Pe.innerHTML=`<div class="card"><h2 class="card-title">3D Graphics Unavailable</h2><p class="card-sub">Please enable WebGL / hardware acceleration or try another browser.</p><pre style="font-size:11px;white-space:pre-wrap;color:#b83227;">${String(s?.message||s)}</pre></div>`}
/*! Bundled license information:

game-anything/harness/kits/engine-templates/diorama/game/assets/three/three.core.js:
game-anything/harness/kits/engine-templates/diorama/game/assets/three/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
