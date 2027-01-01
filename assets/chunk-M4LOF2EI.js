import{b as te,l as $e,ta as pe}from"./chunk-R7QKB5CF.js";var Rt=[["FORESIGHT","FutureX","#leaderboard","用真实事件检验 AI 预测的准确性","See how accurately AI models predict real-world events."],["EXECUTION","SWE-CoWork","swe-cowork","团队协同开发与代码交接 · 101 项任务","Collaborative software development · 101 tasks"],["VERIFICATION","TestEngineerBench","testengineer-bench","自主软件测试与缺陷定位","Autonomous testing and defect localization"],["SYNTHESIS","NL2Repo-Pro","nl2repo-pro","从分层需求到生产级代码库 · 150 项任务","Build software libraries from specifications · 150 tasks"]];function Gt(t,e=!1){return t.startsWith("#")?t:"https://tokenwave.ai/"+(e?"zh/":"")+"project/"+t+"/"}var se=te($e());var ne=te(pe()),qt=[[0,2,4,6,8],[0,1,3,5,7,8],[2,3,5,7],[0,2,3,6,7,8]];function Ut({index:t,dimensional:e=!1}){var n;let i=(n=qt[t])!=null?n:qt[0];return e?(0,ne.jsx)("svg",{viewBox:"0 0 100 90",width:"96",height:"86","aria-hidden":"true",children:[...i].sort((o,a)=>Math.floor(o/3)-Math.floor(a/3)||a-o).map(o=>{let a=Math.floor(o/3),r=o%3;return(0,ne.jsx)("g",{transform:"translate("+(6+r*27+a*2)+" "+(15+a*25-r*2)+")",children:(0,ne.jsxs)("g",{"data-block":o,children:[(0,ne.jsx)("path",{fill:"var(--block-left)",d:"M0 0 9-8 34-10 25-2Z"}),(0,ne.jsx)("path",{fill:"var(--block-right)",d:"M25-2 34-10 36 13 27 21Z"}),(0,ne.jsx)("path",{fill:"currentColor",d:"M0 0 25-2 27 21 2 23Z"}),(0,ne.jsx)("path",{fill:"none",stroke:"#fff",strokeOpacity:".56",strokeWidth:".7",d:"M0 0 25-2 34-10M25-2 27 21"})]})},o)})}):(0,ne.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 30 30","aria-hidden":"true",children:i.map(o=>(0,ne.jsx)("rect",{x:o%3*10,y:Math.floor(o/3)*10,width:"10",height:"10",fill:"currentColor"},o))})}var f=te(pe());var Yt=Array.from({length:12},(t,e)=>Array.from({length:45},(i,n)=>"01X0+1x0X=0X1#X1"[Math.imul(n+45*e,2654435761)>>>12+n%11&15]).join(""));function St({id:t,color:e}){return(0,f.jsxs)("pattern",{id:t,width:"216",height:"94.8",patternUnits:"userSpaceOnUse",children:[(0,f.jsx)("rect",{width:"216",height:"94.8",fill:e,opacity:".34"}),(0,f.jsx)("g",{fill:e,fontFamily:"monospace",fontSize:"8.55",fontWeight:"bold",children:Yt.map((i,n)=>(0,f.jsx)("text",{y:7.1+n*7.9,textLength:"216",lengthAdjust:"spacingAndGlyphs",opacity:n%5===1?.86:1,children:i},n))})]})}var Wt="01X0+1X0X=0x1#X1";function Ze(t){let e=Math.imul(t+119,73244475);return e=Math.imul(e^e>>>16,73244475),Wt[(e^e>>>16)&15]}var Tt=Array.from({length:22},(t,e)=>Array.from({length:205},(i,n)=>Ze(e*205+n)).join("")),kt=["000000","000000","000000","110011","110011","110011","110011","110011","110011","111111","011111"],be=[{left:2,right:139,rows:["111111","111111","110000","110000","111110","111110","110000","110000","110000","110000","110000"]},{left:157,right:288,rows:kt},{left:302,right:392,rows:["00100","01100","01100","11111","11111","01100","01100","01100","01100","01111","00111"]},{left:408,right:539,rows:kt},{left:563,right:648,rows:["00000","00000","00000","11011","11111","11100","11000","11000","11000","11000","11000"]},{left:651,right:793,rows:["0000000","0000000","0000000","0111110","1111111","1100011","1111111","1111111","1100000","1111111","0111110"]},{left:806,right:1e3,rows:["1110000111","0111001110","0011111100","0001111000","0001111000","0000110000","0001111000","0011111100","0111001110","1110000111","1110000111"]}];function Se(t){let e=Math.min(1,Math.max(0,t));return e*e*(3-2*e)}var Ot=be.map(({left:t,right:e,rows:i})=>i.flatMap((n,o)=>Array.from(n).flatMap((a,r)=>{if(a==="0")return[];let d=t+(r+.5)*(e-t)/n.length,s=8+o*15.4;return Array.from({length:5},(l,c)=>{let p=o*67+r*13+c*37,m=p*2.4;return{x:d+Math.cos(m)*5,y:s+Math.sin(m)*5,fromX:500+Math.sin(p)*86,fromY:85+Math.cos(p*1.6)*54,bend:Math.sin(m)*56,delay:o*8+p%83}})})));function Bt(t,e,i){if(i<0||i>810){t.hasAttribute("d")&&t.removeAttribute("d");return}let n=Se(i/170)*(1-Se((i-540)/270));t.setAttribute("opacity",String(n));let o="";for(let a of Ot[e]){let r=(i-a.delay)/565;if(r<=0)continue;let d=Se(r),s=a.fromX+(a.x-a.fromX)*d,l=a.fromY+(a.y-a.fromY)*d+4*d*(1-d)*a.bend;o+="M"+s.toFixed(1)+" "+l.toFixed(1)+"h.01"}t.setAttribute("d",o)}function Dt(){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)("g",{"data-streams":"","aria-hidden":"true",strokeWidth:"1.65",strokeLinecap:"round",fill:"none",children:be.map(({left:t},e)=>(0,f.jsx)("path",{stroke:e===6?"#acff03":"#79caff"},t))}),(0,f.jsx)("g",{"data-codes":"","aria-hidden":"true",fontFamily:"Menlo, monospace",fontWeight:"bold",fontSize:"16",children:be.map(({left:t,right:e,rows:i},n)=>(0,f.jsx)("g",{opacity:"0",fill:n===6?"#acff03":"#fff",children:i.map((o,a)=>(0,f.jsx)("text",{x:t,y:13.5+a*15.4,textLength:e-t,lengthAdjust:"spacingAndGlyphs",xmlSpace:"preserve",children:o},a))},t))})]})}function Nt(t){let e=Array.from(t.querySelectorAll(":scope > g:first-of-type > path")),i=Array.from(t.querySelectorAll("[data-streams] path")),n=Array.from(t.querySelectorAll("[data-codes] > g")),o=n.map(p=>Array.from(p.querySelectorAll("text"))),a=be.map(()=>-1/0),r=-1,d=-1,s=1/0,l=0;function c(p){i[p].removeAttribute("d"),e[p].style.removeProperty("clip-path"),n[p].setAttribute("opacity","0")}return{reset(){r=d=-1,s=1/0,l=0,a.fill(-1/0),be.forEach((p,m)=>c(m))},point(p,m,u=!1){let F=be.findIndex(({left:A,right:v,rows:k})=>p>=A&&p<=v&&m>=(k[0].includes("1")?0:45)&&m<=171);(F!==r||u)&&(r=F,u&&(d=F),s=F<0||u?1/0:performance.now()+115)},draw(p,m,u){let F=d>=0?d:r;return(d>=0||r>=0&&p>=s)&&(d=-1,Number.isFinite(m)||(a[F]=p,l=p+490),s=1/0),be.forEach(({rows:A},v)=>{let k=m*1.32-v*62;Number.isFinite(k)&&Bt(i[v],v,k);let M=k-325,E=p-a[v],b=M<820;if(!b&&E>=490){e[v].style.clipPath&&c(v);return}let y=b?M:E,S=Math.min(1,Math.max(0,(y-(b?145:65))/(b?650:405))),x=b?171*Se(S):171*(1-Math.pow(1-S,2)),w=A[0].includes("1")?0:45,C=Math.max(0,(x-w)/(171-w))*100;e[v].style.clipPath="inset(0 0 "+(100-C)+"% 0) fill-box",n[v].setAttribute("opacity",String(b?Se((y+50)/250):1)),o[v].forEach((P,X)=>{let L=X*15.4+8-x,B=Se((L+9)/16),D=.84+.15*Math.sin(X*1.6+u*.37);P.setAttribute("opacity",String(B*(L<18?1:D))),B&&(P.setAttribute("fill",L<24?v===6?"#efffc8":"#54caff":v===6?"#acff03":"#fff"),P.textContent=Array.from(A[X],(U,N)=>U==="0"?" ":Ze(Math.floor(u/2)*71+v*113+X*19+N)).join(""))})}),p<l}}}var zt=(0,se.memo)(function({id:e,color:i,accent:n}){let o=(0,se.useRef)(null),a=n?164:0,r=a*1e3/205,d=n?41:164;return(0,se.useEffect)(()=>{let s=o.current,l=s.ownerSVGElement,c=n?null:Nt(l),p=l.closest("section"),m=matchMedia("(prefers-reduced-motion: reduce)"),u=Array.from(s.querySelectorAll("text")),F=s.querySelector("radialGradient"),A=s.querySelector("[data-glint]"),v=s.querySelector("linearGradient"),k=Tt.map(g=>g.slice(a,a+d)),M=r+d*1e3/205,E=-500,b=-500,y=0,S=0,x=0,w=!1,C=!1,P=!1,X=0,L=new Set;function B(g){L.delete(g)&&(u[g].textContent=k[g])}function D(g){if(x=0,m.matches||p.dataset.paused==="true"){H();return}let T=g-X;if(g-S<(w?50:16)){x=requestAnimationFrame(D);return}S=g;let V=Math.floor(g/50),ie=-120+(w?2e3:T)*.94,W=ie>=r-120&&ie<=M+120;y+=((P?1:0)-y)*.32,y<.02&&(y=0),A.setAttribute("opacity",String(y)),F.setAttribute("cx",String(E)),F.setAttribute("cy",String(b)),v.setAttribute("gradientTransform","translate("+ie+" 0) skewX(-12)");for(let O=0;O<u.length;O++){let _=(O+.5)*7.8-b,he=y>0&&Math.abs(_)<80*y,ze=ie-O*1.66,we=W&&ze>r-65&&ze<M+65;if(!he&&!we){B(O);continue}let Le=k[O].split("");for(let $=0;$<d;$++){let xe=($+a)*1e3/205;(we&&Math.abs(xe-ze)<55||he&&(xe-E)**2+_*_<(80*y)**2)&&(Le[$]=Ze(V*97+O*205+$))}u[O].textContent=Le.join(""),L.add(O)}let ye=c==null?void 0:c.draw(g,w?1/0:T,V);T>1380&&(w=!0),(ye||P||y||!w)&&(x=requestAnimationFrame(D))}function U(){!C||document.hidden||m.matches||p.dataset.paused==="true"||p.dataset.arrival==="full"||p.querySelector("dialog[open]")||x||(x=requestAnimationFrame(D))}function N(g){if(!g.isPrimary||m.matches||p.dataset.paused==="true")return;let T=l.getBoundingClientRect();E=(g.clientX-T.left)*1e3/T.width,b=(g.clientY-T.top)*171/T.height,c==null||c.point(E,b,g.type==="pointerdown"),P=!n&&E>=0&&E<=1e3&&b>=0&&b<=171||E>=r-90&&E<=M+90&&b>=-75&&b<=246,P&&U()}function Y(){c==null||c.point(-1,-1),P=!1}function oe(g){g.pointerType==="touch"&&Y()}function H(){cancelAnimationFrame(x),x=0,P=!1,y=0,(m.matches||p.dataset.paused==="true")&&(w=!0),c==null||c.reset(),L.forEach(B),A.setAttribute("opacity","0"),v.setAttribute("gradientTransform","translate(-150 0)"),X=performance.now()-(p.dataset.arrival==="quick"?630:275),!w&&C&&!m.matches&&!document.hidden&&p.dataset.paused!=="true"&&!p.querySelector("dialog[open]")&&(c==null||c.draw(performance.now(),performance.now()-X,0)),U()}let j=new IntersectionObserver(([g])=>{C=g.isIntersecting,H()});j.observe(l);let J=new MutationObserver(H);return J.observe(p,{attributes:!0,subtree:!0,attributeFilter:["data-paused","data-arrival","open"]}),m.addEventListener("change",H),document.addEventListener("visibilitychange",H),p.addEventListener("pointerdown",N),p.addEventListener("pointermove",N),p.addEventListener("pointerup",oe),p.addEventListener("pointercancel",Y),p.addEventListener("pointerleave",Y),window.addEventListener("scroll",Y,{passive:!0}),()=>{cancelAnimationFrame(x),J.disconnect(),j.disconnect(),m.removeEventListener("change",H),document.removeEventListener("visibilitychange",H),p.removeEventListener("pointerdown",N),p.removeEventListener("pointermove",N),p.removeEventListener("pointerup",oe),p.removeEventListener("pointercancel",Y),p.removeEventListener("pointerleave",Y),window.removeEventListener("scroll",Y)}},[n,r,d,a]),(0,f.jsxs)("pattern",{ref:o,patternUnits:"userSpaceOnUse",id:e,width:"1000",height:"172",children:[(0,f.jsxs)("linearGradient",{id:e+"scan",gradientUnits:"userSpaceOnUse",x1:"-94",x2:"94",gradientTransform:"translate(-150 0)",children:[(0,f.jsx)("stop",{stopColor:i}),(0,f.jsx)("stop",{offset:".36",stopColor:n?"#4c9700":"#1d73ff"}),(0,f.jsx)("stop",{offset:".54",stopColor:"#061732"}),(0,f.jsx)("stop",{offset:".73",stopColor:n?"#8cf700":"#55caff"}),(0,f.jsx)("stop",{offset:"1",stopColor:i})]}),(0,f.jsx)("rect",{className:"glyph-base",width:"1000",height:"172",fill:"url(#"+e+"scan)"}),(0,f.jsxs)("radialGradient",{id:e+"glow",gradientUnits:"userSpaceOnUse",r:"114",children:[(0,f.jsx)("stop",{stopColor:"#03112a"}),(0,f.jsx)("stop",{offset:".52",stopColor:n?"#214700":"#0057d6",stopOpacity:".94"}),(0,f.jsx)("stop",{offset:"1",stopColor:"#061732",stopOpacity:"0"})]}),(0,f.jsx)("rect",{"data-glint":"",width:"1000",height:"172",fill:"url(#"+e+"glow)",opacity:"0"}),(0,f.jsx)("g",{fill:i,fontFamily:"Menlo, monospace",fontSize:"8.78",fontWeight:"bold",children:Tt.map((s,l)=>(0,f.jsx)("text",{style:{animationDelay:65+l*7%22*23+"ms"},x:r,y:6.9+l*7.8,textLength:d*1e3/205,lengthAdjust:"spacingAndGlyphs",children:s.slice(a,a+d)},l))})]})});function yn({coded:t=!1,live:e=!1}){let i=(0,se.useId)(),n=i+"w",o=i+"x",a="M0 46h37v66c0 18 10 26 26 26 19 0 31-12 31-31V46h37v120H95v-15q-14 18-43 18C21 169 0 153 0 119Z";return(0,f.jsxs)("svg",{className:"wordmark",viewBox:"0 0 1000 171",role:"img","aria-label":"FutureX",children:[t&&(0,f.jsx)("defs",{children:e?(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(zt,{id:n,color:"#fff"}),(0,f.jsx)(zt,{accent:!0,id:o,color:"#acff03"})]}):(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(St,{id:n,color:"#fff"}),(0,f.jsx)(St,{id:o,color:"#baff00"})]})}),(0,f.jsxs)("g",{fill:t?"url(#"+n+")":"currentColor",children:[(0,f.jsx)("path",{d:"M2 1h137v30H40v34h86v30H40v71H2Z"}),(0,f.jsx)("path",{d:a,transform:"translate(157 0)"}),(0,f.jsx)("path",{d:"M302 46h22V21l37-18v43h31v28h-31v49c0 12 4 15 17 15h14v28h-25q-43 0-43-41V74h-22Z"}),(0,f.jsx)("path",{d:a,transform:"translate(408 0)"}),(0,f.jsx)("path",{d:"M563 46h36v19q13-26 49-21l-7 34c-27-6-41 8-41 32v56h-37Z"}),(0,f.jsx)("path",{fillRule:"evenodd",d:"M793 115H689q4 26 36 26 19 0 29-14l36 5q-16 37-66 37c-45 0-73-25-73-63s30-63 72-63c45 0 73 27 70 72ZM689 92h66q-6-22-32-22t-34 22Z"}),(0,f.jsx)("path",{fill:t?"url(#"+o+")":"currentColor",d:"M809 1h49l44 56 45-56h49l-69 81 73 84h-51l-47-58-46 58h-50l71-84Z"})]}),e&&(0,f.jsx)(Dt,{})]})}var jt={direction:["价格涨跌","Price direction",["上涨","下跌"],["Up","Down"]],benchmark:["相对大盘","Against the market",["跑赢","未跑赢"],["Outperform","Not outperform"]],pair:["两两比较","Relative return",[],[]],volatility:["波动率","Volatility",[],[]],joint:["涨跌组合","Joint direction",["同涨","同跌","一涨一跌"],["Both up","Both down","Opposite directions"]],total:["总回报","Total return",["正回报","负回报"],["Positive","Negative"]],jointTotal:["总回报组合","Joint returns",["均为正","均为负","一正一负"],["Both positive","Both negative","Opposite signs"]],yield:["利率变化","Yield change",["上升","下降"],["Rise","Fall"]],spread:["利差变化","Credit spread",["扩大","收窄"],["Widen","Narrow"]],currency:["升贬值","Currency change",["升值","贬值"],["Appreciate","Depreciate"]],jointFX:["升贬组合","Joint FX moves",["均升值","均贬值","一升一贬"],["Both appreciate","Both depreciate","Opposite directions"]]};function xn(t,e){return t.mode==="pair"?t.symbol.split(" / "):jt[t.mode][e?2:3]}function q(t,e,i,n){return{symbol:t,mode:e,question:[i,n]}}var le=(t,e,i)=>q(t,"direction",e+"（"+t+"）是涨还是跌？","Will "+i+" ("+t+") rise or fall?"),fe=(t,e,i)=>q(t,"volatility",e+"（"+t+"）的日收益率波动率是多少？","What will the volatility of daily returns on "+i+" ("+t+") be?"),Qe=(t,e,i)=>q(t+" / SPY","benchmark",e+"行业 ETF（"+t+"）能否跑赢标普 500 ETF（SPY）？","Will the "+i+" ETF ("+t+") outperform the S&P 500 ETF (SPY)?"),Te=(t,e,i)=>q(t,"total",e+" ETF（"+t+"）的总回报是正还是负？","Will the "+i+" ETF ("+t+") have a positive or negative total return?"),Lt=(t,e,i)=>q(t,"spread","美国"+e+"企业债的期权调整利差（OAS）会扩大还是收窄？","Will the option-adjusted spread on US "+i+" corporate bonds widen or narrow?"),En=[{id:"equities",title:["股权","Equities"],quota:40,scope:["覆盖美国、其他发达市场和新兴市场的宽基指数，比较行业与大盘、细分行业之间的表现。","Forecast broad equity markets and compare sectors with the S&P 500 or with each other."],tasks:[le("SPY","标普 500 ETF","the S&P 500 ETF"),le("VEA","美国以外发达市场股票 ETF","the developed markets ex-US equity ETF"),le("VWO","新兴市场股票 ETF","the emerging markets equity ETF"),Qe("XLF","金融","financial sector"),Qe("XLI","工业","industrial sector"),Qe("XLV","医疗","health care sector"),q("XLY / XLP","pair","可选消费 ETF（XLY）和必需消费 ETF（XLP），哪个收益率更高？","Which ETF will return more, consumer discretionary (XLY) or consumer staples (XLP)?"),q("XLI / XLB","pair","工业 ETF（XLI）和材料 ETF（XLB），哪个收益率更高？","Which ETF will return more, industrials (XLI) or materials (XLB)?"),q("XSD / IGV","pair","半导体 ETF（XSD）和软件 ETF（IGV），哪个收益率更高？","Which ETF will return more, semiconductors (XSD) or software (IGV)?"),fe("SPY","标普 500 ETF","the S&P 500 ETF"),fe("XLK","信息技术 ETF","the technology ETF"),fe("VWO","新兴市场股票 ETF","the emerging markets equity ETF"),q("XLY / XLP","joint","可选消费 ETF（XLY）与必需消费 ETF（XLP）的涨跌组合是什么？","How will consumer discretionary (XLY) and consumer staples (XLP) move?"),q("XLF / XLRE","joint","金融 ETF（XLF）与房地产 ETF（XLRE）的涨跌组合是什么？","How will financials (XLF) and real estate (XLRE) move?"),q("VEA / VWO","joint","发达市场 ETF（VEA）与新兴市场 ETF（VWO）的涨跌组合是什么？","How will developed (VEA) and emerging (VWO) markets move?")]},{id:"rates",title:["利率与通胀","Rates & Inflation"],quota:20,scope:["对比不同期限的美国国债与通胀保护债，预测收益率变化、基金总回报和波动率。","Compare nominal and inflation-protected Treasuries across maturities. Forecast yields, fund returns and volatility."],tasks:[Te("SHY","短期美国国债","short-term US Treasury"),Te("IEF","中期美国国债","intermediate US Treasury"),Te("TLT","长期美国国债","long-term US Treasury"),Te("TIP","通胀保护国债","inflation-protected Treasury"),fe("TLT","长期美国国债 ETF","the long-term US Treasury ETF"),fe("TIP","通胀保护国债 ETF","the inflation-protected Treasury ETF"),q("TIP / IEF","pair","通胀保护国债 ETF（TIP）和中期美国国债 ETF（IEF），哪个总回报更高？","Which ETF will have the higher total return, inflation-protected Treasuries (TIP) or intermediate Treasuries (IEF)?"),q("IEF / TLT","jointTotal","中期国债 ETF（IEF）与长期国债 ETF（TLT）的总回报组合是什么？","What will the signs of the total returns on intermediate (IEF) and long-term (TLT) Treasuries be?"),q("US 2Y","yield","美国 2 年期国债收益率会上升还是下降？","Will the 2-year US Treasury yield rise or fall?"),q("US 10Y","yield","美国 10 年期国债收益率会上升还是下降？","Will the 10-year US Treasury yield rise or fall?")]},{id:"credit",title:["信用","Credit"],quota:10,scope:["比较投资级和高收益企业债的总回报，观察信用利差扩大还是收窄。","Compare total returns on investment-grade and high-yield corporate bonds and forecast changes in credit spreads."],tasks:[Te("LQD","投资级企业债","investment-grade corporate bond"),Te("HYG","高收益企业债","high-yield corporate bond"),fe("HYG","高收益企业债 ETF","the high-yield corporate bond ETF"),q("HYG / LQD","pair","高收益企业债 ETF（HYG）和投资级企业债 ETF（LQD），哪个总回报更高？","Which ETF will have the higher total return, high-yield (HYG) or investment-grade (LQD) corporate bonds?"),q("LQD / HYG","jointTotal","投资级企业债 ETF（LQD）与高收益企业债 ETF（HYG）的总回报组合是什么？","What will the signs of the total returns on investment-grade (LQD) and high-yield (HYG) corporate bonds be?"),Lt("IG OAS","投资级","investment-grade"),Lt("HY OAS","高收益","high-yield")]},{id:"fx",title:["汇率","FX"],quota:10,scope:["以欧元、美元、日元和英镑为标的，预测货币升贬值、波动率及相对表现。","Forecast how the euro, US dollar, yen and pound will move against one another, including exchange rate volatility."],tasks:[q("EUR/USD","currency","欧元相对美元会升值还是贬值？","Will the euro appreciate or depreciate against the US dollar?"),q("USD/JPY","currency","美元相对日元会升值还是贬值？","Will the US dollar appreciate or depreciate against the yen?"),q("GBP/USD","currency","英镑相对美元会升值还是贬值？","Will the pound appreciate or depreciate against the US dollar?"),q("USD/JPY","volatility","美元兑日元汇率（每美元兑换的日元数）的日变化率波动率是多少？","What will the volatility of daily percentage changes in USD/JPY (yen per US dollar) be?"),q("EUR / GBP","pair","欧元和英镑相对美元，哪个变化率更高？","Which currency will perform better against the US dollar, the euro or the pound?"),q("EUR / GBP","jointFX","欧元和英镑相对美元的升贬组合是什么？","How will the euro and the pound move against the US dollar?")]},{id:"commodities",title:["商品","Commodities"],quota:15,scope:["覆盖贵金属、工业金属、能源和农产品，比较有供需联系的商品表现。","Forecast metals, energy, agriculture and broad commodity products. Compare products linked by supply and demand."],tasks:[le("GLD","黄金产品","the gold product"),le("SLV","白银产品","the silver product"),le("CPER","铜期货产品","the copper futures product"),le("USO","原油期货产品","the crude oil futures product"),le("UNG","天然气期货产品","the natural gas futures product"),le("CORN","玉米期货产品","the corn futures product"),le("DBC","综合商品产品","the broad commodities product"),fe("GLD","黄金产品","the gold product"),fe("UNG","天然气期货产品","the natural gas futures product"),q("SLV / GLD","pair","白银产品（SLV）和黄金产品（GLD），哪个收益率更高？","Which will return more, silver (SLV) or gold (GLD)?"),q("GLD / SLV","joint","黄金产品（GLD）与白银产品（SLV）的涨跌组合是什么？","How will gold (GLD) and silver (SLV) move?"),q("CPER / USO","joint","铜期货产品（CPER）与原油期货产品（USO）的涨跌组合是什么？","How will copper (CPER) and crude oil (USO) futures products move?")]},{id:"crypto",title:["加密资产","Crypto Assets"],quota:5,scope:["聚焦比特币和以太币的美元价格，预测涨跌、日收益率波动及两种资产的相对表现。","Forecast US dollar price moves for Bitcoin and Ether, estimate volatility and compare returns."],tasks:[q("BTC","direction","比特币（BTC）美元价格会上涨还是下跌？","Will the US dollar price of Bitcoin (BTC) rise or fall?"),q("ETH","direction","以太币（ETH）美元价格会上涨还是下跌？","Will the US dollar price of Ether (ETH) rise or fall?"),q("ETH","volatility","以太币（ETH）美元价格的日收益率波动率是多少？","What will the volatility of daily USD returns on Ether (ETH) be?"),q("ETH / BTC","pair","以太币（ETH）和比特币（BTC），哪个美元价格收益率更高？","Which will have the higher USD return, Ether (ETH) or Bitcoin (BTC)?"),q("BTC / ETH","joint","比特币（BTC）与以太币（ETH）美元价格的涨跌组合是什么？","How will the US dollar prices of Bitcoin (BTC) and Ether (ETH) move?")]}];var ce=te($e());var Vt=`#version 300 es
precision highp float;
precision highp int;

uniform vec2 viewport, orbitRadii;
uniform float ratio;
uniform float seconds;
uniform float scroll;
uniform float intro;
uniform float side;
uniform vec3 framing;
uniform vec3 angles;
uniform vec3 pointer;
uniform vec3 pulse;
uniform vec3 path[32];
uniform int density;
out vec4 light;

const float perspective = 0.125;
const float tau = 6.283185307;
const int orbitCount = 8192;
const vec2 cells[5] = vec2[5](vec2(-1,-1),vec2(1,-1),vec2(0,0),vec2(-1,1),vec2(1,1));

uint mixBits(uint x) {
  x = (x ^ (x >> 16)) * 0x7feb352du;
  x = (x ^ (x >> 15)) * 0x846ca68bu;
  return x ^ (x >> 16);
}
float number(uint seed) {
  return float(mixBits(seed)) * (1.0 / 4294967296.0);
}
mat2 turn(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c,s,-s,c);
}
// Optical distance inside the five boxes, in object space. A ray starts
// at the grain and ends at the camera. This also occludes the back arc.
float thickness(vec3 origin, vec3 camera) {
  vec3 ray = normalize(camera - origin);
  vec3 inv = 1.0 / mix(ray,vec3(0.00001),lessThan(abs(ray),vec3(0.00001)));
  float total = 0.0;
  for(int i=0;i<5;i++){
    vec3 mid = (vec3(cells[i],0.0)-origin)*inv;
    vec3 halfSpan = abs(inv)*${.445};
    vec3 lo = mid-halfSpan, hi = mid+halfSpan;
    total += max(0.0,min(min(hi.x,hi.y),hi.z)-max(max(lo.x,lo.y),max(lo.z,0.0)));
  }
  return total;
}
vec3 unrotate(vec3 p) {
  p.xy = turn(-angles.z)*p.xy;
  p.yz = turn(-angles.y)*p.yz;
  p.xz = turn(angles.x)*p.xz;
  return p;
}
void place(vec2 point, float size, vec3 color, float brightness){
  gl_Position = vec4((point / viewport * 2.0 - 1.0) * vec2(1,-1), 0.0, 1.0);
  gl_PointSize = max(1.0, size * ratio);
  light = vec4(color, brightness);
}
void main(){
  int id = gl_VertexID;
  uint seed = uint(id) * 13u;
  vec3 random = vec3(number(seed+1u),number(seed+2u),number(seed+3u));
  float sparkle = number(seed+4u);
  float phase = number(seed+5u) * tau;
  float t = seconds;
  float flash = 0.91 + 0.09 * sin(phase + t * (0.4 + sparkle));
  float radius = 0.39 * side;
  // Ease out pointer forces as the camera pulls back.
  float interaction = 1.0-smoothstep(0.06,0.30,scroll);
  bool mobile = viewport.x <= 700.0;
  vec2 center = framing.xy;
  vec3 camera = unrotate(vec3(0.,0.,1.0/perspective));
  float tilt = smoothstep(0.08,0.57,scroll);

  // An inclined ring viewed nearly edge-on. Sample four strands in 3D so
  // the near and far arcs trade places when the visitor turns the mark.
  if (id >= density && id < density + orbitCount) {
    int particle = id - density;
    int band = particle % 4;
    float lane = float(band);
    float u = float(particle / 4) / float(orbitCount / 4);
    float a = tau * u;
    float head = t * 0.22 + 0.35 + angles.x * 0.54 + (band > 1 ? 3.14 : 0.0);
    float tail = fract((head - a) / tau);
    float trail = exp(-tail * 8.5);
    float spark = exp(-tail * 165.0);
    float orbit = mix(mobile ? 1.79 : 2.87,3.15,tilt) - lane * 0.043;
    float fuzz = band == 0 ? 0.002 : 0.008 + 0.046 * random.y;
    vec3 p = orbit * vec3(cos(a), 0., sin(a)) + (random - 0.5) * fuzz;
    p.yz = turn(-0.32 + 0.042 * lane + 0.08 * sin(t*0.34) + angles.y * 0.51) * p.yz;
    p.xz = turn(angles.x * 0.65) * p.xz;
    p.xy = turn(mix(mobile ? -0.56 : -0.36,0.035,tilt) - 0.024 * lane + angles.z) * p.xy;
    float focus = 1.0 / (1.0 - p.z * perspective);
    float nearSide = smoothstep(-1.9,1.9,p.z);
    vec2 pos = center + p.xy * side * focus;
    // A single engraved orbit with 64 hairline divisions echoes the
    // knowledge graph dial. All marks share the same perspective.
    bool notch = band == 1 && (particle / 4) % 32 == 0;
    float lit = (band == 0 ? .25 : notch ? .55 : .068)
                + trail*.21 + spark*.37;
    lit *= .39 + .61*nearSide;
    if (notch) pos += normalize(pos-center)*side*.013;
    float size = (band == 0 ? 1.78 : 1.16 + 1.28*pow(sparkle,4.0)) + 1.25*spark;
    vec3 color = mix(vec3(0.085,0.43,1.0),vec3(0.34,0.82,1.0),trail);
    color = mix(color,vec3(.94,.92,.77),notch ? .74 : spark);
    // The fine orbital engraving gives way to the grains from the mark.
    lit *= 1.0-smoothstep(.06,.28,scroll);
    pos += (pos-center) * intro;
    float fade = 1.0-smoothstep(0.0,0.21,intro);
    lit *= exp(-3.5*thickness(unrotate(p),camera));
    place(pos,size * focus * clamp(side/195.0,0.68,1.38),color,lit*fade*flash);
    return;
  }

  // Each segment owns a stable set of grains. The sample buffer wraps in
  // place, so old particles drift and fade without reshuffling on each move.
  int grain = id - density - orbitCount - 3160;
  if (grain >= 0) {
    int link = grain / 72;
    vec3 a = path[(link + 31) % 32];
    vec3 b = path[link];
    float dt = b.z-a.z;
    vec2 delta = b.xy-a.xy;
    float span = length(delta);
    if (a.z < 0.0 || dt <= 0.0 || dt > 0.14 || t-b.z > ${.54} || span < 0.5) {
      place(vec2(-2.0),1.0,vec3(0.0),0.0);
      return;
    }
    float u = (float(grain % 72) + random.z) / float(72);
    vec3 samplePoint = mix(a,b,u);
    float age = clamp((t-samplePoint.z) / ${.54},0.0,1.0);
    float speed = smoothstep(0.12,1.45,span/(dt * max(580.0,viewport.x)));
    vec2 normal = vec2(-delta.y,delta.x) / span;
    float width = (0.73 + 0.78*speed) * (1.1 + age*8.0);
    float curl = sin(samplePoint.z * 22.0 + t*4.5);
    bool core = grain % 3 == 0;
    float drift = core ? 0.12 * curl : (random.x < 0.5 ? curl : -curl);
    float spread = (random.y - 0.5) * (core ? 0.45 : 2.9);
    vec2 pos = samplePoint.xy + normal * (drift + spread) * width;
    pos += vec2(cos(phase),sin(phase)) * age * age * 18.0;
    bool lime = sparkle > 0.993 && !core;
    vec3 color = lime ? vec3(.78,.94,.59)
                      : mix(vec3(0.05,0.34,1.0),vec3(0.46,0.90,1.0),core ? 0.75 : sparkle*0.5);
    float size = lime ? 3.3 : 1.2 + random.x * 1.45 + speed * 0.63;
    float strength = (1.0-age)*(1.0-age) * min(1.0,span/12.0);
    strength *= (0.58 + 0.42*speed) * (lime ? 1.5 : core ? 0.8 : 0.67);
    place(pos,size,color,strength*flash*interaction);
    return;
  }

  // Distant stars and the magnetic ring around the pointer.
  if (id >= density + orbitCount) {
    int star = id - density - orbitCount;
    vec2 point = random.xy * viewport;
    vec3 color = mix(vec3(0.34,0.65,1.0), vec3(0.76,1.0,0.52),step(0.89,phase/tau));
    float brightness = (0.25 + 0.55 * random.z) * flash;
    float size = 1.0 + pow(sparkle, 7.0)*2.0;
    if (star < 1300) {
      brightness *= 0.16;
      point.y = fract(random.y + scroll * (0.33 + 0.52 * random.z)) * viewport.y + sin(t * 0.48 + phase) * 13.0;
    } else {
      bool wave = star >= 2150;
      vec2 origin = wave ? pulse.xy : pointer.xy;
      float a = phase + 0.54 * t;
      float r = wave ? side * (0.12 + 3.45 * pulse.z) : radius;
      point = origin + vec2(cos(a),sin(a)) * r *
        (1.0 + (random.x - 0.5) * (wave ? 0.13 : 0.25) + 0.04*sin(phase*4.0+t));
      brightness *= interaction * (wave ? pow(1.0-pulse.z,2.0) : pointer.z*0.22);
      color = vec3(0.58,0.83,1.0);
    }
    place(point,size,color,brightness*(1.0-smoothstep(.30,.65,scroll)));
    return;
  }

  // Five volumes with denser surface particles. Face illumination, distance
  // and small bright grains preserve the edges even as the cubes turn.
  vec3 local = random - 0.5;
  int face = id % 3;
  bool skin = id % 7 < 5;
  if (skin) local[face] = sign(local[face]) * (0.499 - 0.013*number(seed+6u));
  vec3 objectPoint = vec3(cells[id % 5],0.0) + local * ${.89};
  vec3 cube = objectPoint;
  float phaseY = random.x * 3.0 + cube.y * 4.0 - 0.66 * t;
  cube += vec3(sin(phaseY),cos(phaseY*1.2),sin(phaseY*1.4))*0.004;
  cube.xz = turn(-angles.x) * cube.xz;
  cube.yz = turn(angles.y) * cube.yz;
  cube.xy = turn(angles.z) * cube.xy;
  float depth = 1.0 / (1.0 - cube.z * perspective);
  vec2 point = center + cube.xy * side * depth;
  // The five occupied cells of TokenWave's 3 x 4 mark map onto the five X volumes.
  if(intro>0.0){
    const vec2 starts[5]=vec2[5](vec2(-1.,-.5),vec2(1.,-1.5),vec2(0.,-.5),vec2(0.,.5),vec2(1.,1.5));
    vec2 origin=center+(starts[id%5]+local.xy)*side*.42;
    float u=smoothstep(0.,.88,1.-intro-.12*random.z);
    float arc=4.*u*(1.-u);
    // A coherent fold per cell replaces the isotropic explosion.
    // Near grains travel farther before returning to their own facet.
    vec2 chord=(point-origin)/side;
    vec2 bend=vec2(-chord.y,chord.x)*(.09+.22*random.z);
    vec2 dust=vec2(cos(phase),sin(phase))*(.028+.19*random.x);
    point=mix(origin,point,u)+(bend+dust)*arc*side;
  }
  float glint = pow(sparkle,9.0);
  float shape = 1.0-intro;
  float rim = 0.0;
  float faceLight = 0.62;
  float top = 0.0;
  if (skin) {
    vec2 uv = face == 0 ? local.yz : face == 1 ? local.xz : local.xy;
    rim = smoothstep(0.47,0.5,max(abs(uv.x),abs(uv.y)));
    vec3 normal = vec3(0.0);
    normal[face] = sign(local[face]);
    float facing = abs(dot(normal,normalize(camera-objectPoint)));
    // Compensate for foreshortening so a grazing face doesn't turn white.
    top = max(0.0,-normal.y);
    faceLight = (face == 0 ? 0.72 : face == 1 ? 0.52 + top*2.52 : 1.58)
      * (0.16+0.84*facing);
  }
  float sweep = exp(-11.0 * pow(abs(cube.y + cube.x*0.35 - 2.4*cos(0.25*t)),2.0));
  vec3 color = mix(vec3(0.022,0.22,0.98),vec3(0.13,0.61,1.0),random.z);
  // A soft key from the upper left separates the front plane from the edges.
  float keyLight = smoothstep(-0.72,0.68,-local.y-local.x*0.65);
  vec3 blue = mix(vec3(0.014,0.16,0.94),vec3(0.24,0.69,1.0),0.10+0.44*top+0.37*keyLight);
  color = mix(color,blue,shape);
  color = mix(color,vec3(0.71,0.93,1.0),glint*0.145 + sweep*0.047 + rim*0.39*shape);
  float transmittance = shape > 0.0 ? exp(-3.6*thickness(objectPoint,camera)) : 1.0;
  float lighting = (faceLight*(0.50+0.62*keyLight)+rim*1.29)*transmittance*(1.14+0.20*cube.z);
  float intensity = (0.74+glint*0.65) * flash * (1.0+sweep*0.27) * mix(0.86,lighting,shape);
  float scale = clamp(side/164.0,0.67,1.62);
  float size = (1.19 + glint*1.44 + random.y*0.46) * scale * mix(1.0,depth*1.09,shape);

  intensity *= 1.0 - .52*intro;
  if (pointer.z * interaction > 0.01) {
    vec2 delta = point - pointer.xy;
    float falloff = max(0.0,1.0-dot(delta,delta)/(radius*radius));
    float push = falloff*falloff*pointer.z*interaction;
    float nearLayer = smoothstep(-1.4,1.4,cube.z);
    vec2 tangent = vec2(-delta.y,delta.x);
    point += push*(delta*(1.1+1.45*nearLayer)+tangent*(0.8+0.6*sin(phase+t*2.)));
    color = mix(color,vec3(0.39,0.87,1.),push*0.86);
    intensity += push*(0.25+0.62*nearLayer);
    size *= 1.0+push*nearLayer*0.74;
  }
  if(pulse.z < 1.0 && interaction > 0.0) {
    vec2 delta = point - pulse.xy;
    float distanceToTap = length(delta);
    float d = (distanceToTap - side*(0.12+pulse.z*3.45))/(side*0.37);
    float force = pow(max(0.0,1.0-d*d),2.0) * (1.0-pulse.z)*interaction;
    point += delta * (side * 0.18 * force / (distanceToTap+1.0));
    intensity += force * 0.32;
  }
  intensity *= framing.z * mix(.21,1.,smoothstep(.10,.35,side/min(viewport.x,viewport.y)*2.6));
  intensity *= 1.0-smoothstep(0.89,0.995,point.y/viewport.y);
  // Leave a quieter band of light directly behind the lettering.
  float band = abs(point.y-center.y) / min(viewport.x*0.085,viewport.y*0.14);
  intensity *= 1.0 - shape*(0.13+0.50*(1.-smoothstep(.06,.25,scroll))*(1.0-smoothstep(0.42,1.22,band)));
  // Release the five volumes into the same inclined orbit. Keep the near
  // and far grains in different focal planes and reserve the centre for type.
  if (scroll > .035) {
    float q = smoothstep(.035 + .095*random.z, .245 + .075*random.z, scroll);
    vec2 cell = cells[id % 5];
    float azimuth = random.x * tau;
    if (cell.x != 0.) {
      azimuth = (cell.x < 0. ? 3.141593 : 0.) +
        cell.y*cell.x*random.x*1.570796;
    }
    float fibre = 2.*random.y-1.;
    float lane = fibre*fibre*fibre;
    float a = azimuth + q*.33 + .2*sin(.24*t+.45*fibre);
    float front = .5 + .5*sin(a);
    float ribbon = .93 + lane*.095 + .021*sin(3.*a+fibre*2.+.24*t);
    float jitter = (random.z-.5)*(.013+.09*abs(lane));
    vec2 rimPoint = vec2(cos(a)*ribbon, .62*sin(a)*ribbon);
    rimPoint.y += -.74*rimPoint.x + .062*fibre*cos(a+.2*t) + jitter;
    rimPoint.x += jitter*.35;
    vec2 offset = rimPoint*orbitRadii;
    float path = 4.*q*(1.-q);
    point = mix(point,center+offset,q) +
      vec2(-rimPoint.y,rimPoint.x)*side*path*(.12+.25*fibre);
    float highlight = pow(.5+.5*cos(a*2.+.58-t*.19), 4.);
    float spine = 1.-smoothstep(.04,.71,abs(fibre));
    float veil = .21 + .79*smoothstep(.13,.65,abs(rimPoint.y));
    float lightness = (.09+.23*front+.34*highlight)*(.18+.62*spine+.67*glint);
    float densityScale = clamp(orbitRadii.x*orbitRadii.y/88000.,.36,1.3);
    vec3 ink = mix(vec3(.028,.18,.74),vec3(.1,.55,1.),.19+.78*highlight);
    ink = mix(ink,vec3(.68,.91,1.),glint*.65+.21*spine*highlight);
    color = mix(color,ink,q);
    size = mix(size,(1.12+glint*1.48+front*.54)*(mobile?.85:1.),q);
    intensity = mix(intensity,lightness*flash*framing.z*veil*densityScale,q);
    intensity *= 1.-.64*path;
  }
  place(point,size,color,intensity);
}`,_t=`#version 300 es
precision mediump float;
in vec4 light;
out vec4 outputColor;
void main() {
  vec2 delta = gl_PointCoord * 2.0 - 1.0;
  float r = dot(delta,delta);
  // A crisp micro-square core retains a soft, antialiased shoulder.
  r = mix(r,max(delta.x*delta.x,delta.y*delta.y),.48);
  float opacity = (1.0 - smoothstep(0.0, 1.0, r)) * light.a;
  outputColor = vec4(light.rgb * opacity, opacity);
}`;function Ft(t){let e=t.getContext("webgl2",{antialias:!1,depth:!1,stencil:!1,alpha:!0,premultipliedAlpha:!0,powerPreference:"low-power"});if(!e)return null;let i=e.createProgram();function n(y,S){let x=e.createShader(y);x&&(e.shaderSource(x,S),e.compileShader(x),e.attachShader(i,x),e.deleteShader(x))}if(n(e.VERTEX_SHADER,Vt),n(e.FRAGMENT_SHADER,_t),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))return e.deleteProgram(i),null;e.useProgram(i);let o=y=>e.getUniformLocation(i,y),a=o("viewport"),r=o("orbitRadii"),d=o("ratio"),s=o("seconds"),l=o("scroll"),c=o("intro"),p=o("side"),m=o("framing"),u=o("angles"),F=o("pointer"),A=o("pulse"),v=o("path[0]"),k=o("density");e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE);let M=0,E=new Float32Array(96).fill(-1),b=-1;return{track(y,S,x){b<0?b=0:x-E[b+2]>.004&&(b=(b+3)%E.length),E[b]=y,E[b+1]=S,E[b+2]=x},clearTrail(){b<0||(E.fill(-1),b=-1)},resize(y,S,x){M=y<700?47e3:106e3,e.viewport(0,0,t.width,t.height),e.uniform1i(k,M),e.uniform2f(a,y,S),e.uniform1f(d,x)},draw(y,S,x,w,C,P,X,L,B,D,U,N,Y,oe,H,j,J,g){if(e.clear(e.COLOR_BUFFER_BIT),X===0)return;e.uniform2f(r,L,B),e.uniform1f(s,y),e.uniform1f(l,S),e.uniform1f(c,x),e.uniform1f(p,w),e.uniform3f(m,C,P,X),e.uniform3f(u,D,U,N),e.uniform3f(F,Y,oe,H),e.uniform3f(A,j,J,g);let T=g<1?3160:H>.01?2150:1300;b>=0&&y-E[b+2]<.54&&(e.uniform3fv(v,E),T=5464),e.drawArrays(e.POINTS,0,M+8192+T)},dispose(){e.useProgram(null),e.deleteProgram(i)}}}function Q(t,e,i){let n=Math.max(0,Math.min(1,(i-t)/(e-t)));return n*n*(3-2*n)}function Pt(t){let e=document.querySelector(".nav"),i=t.querySelector(".hero-copy"),n=t.querySelector("h1"),o=0,a=0,r=0,d=0,s=-1;function l(){var u,F,A;s=-1,o=e?e.offsetTop+e.offsetHeight:0,a=(u=i==null?void 0:i.offsetTop)!=null?u:t.offsetHeight,r=(F=n==null?void 0:n.offsetHeight)!=null?F:0,d=(A=n==null?void 0:n.offsetTop)!=null?A:0}function c(u,F,A,v,k){let M=Math.max(0,a-o-u*A),E=Q(0,.38,u),b=d||k,y=o+M*.5+A*u,S=b+(y-b)*E,x=S-b,w=1-(F<=700?.19:.34)*Q(.01,.58,u),C=r*w+24,P=(1-Q(.53,.72,u))*Q(C,C+72,M),X=(1-Q(.39,.64,u))*Q(42,180,M),L=Math.min(F*.46,A*.88);return s!==u&&(s=u,t.style.setProperty("--type-shift",x+"px"),t.style.setProperty("--type-scale",String(w)),t.style.setProperty("--type-alpha",String(P)),t.style.setProperty("--sky-shift",x+"px"),t.style.setProperty("--sky-alpha",String(1-Q(.44,.79,u)))),{x:F*.5,y:S,side:v*(1-.29*E),fade:X,radiusX:L,radiusY:Math.min(L*.47,M*.385)}}function p(){s=-1}function m(){for(let u of["type-shift","type-scale","type-alpha","sky-shift","sky-alpha"])t.style.removeProperty("--"+u)}return{measure:l,sample:c,clear:p,dispose:m}}var At=te(pe()),Je=[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]];function Zt(){let t=71;return()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)}function Qt(t,e,i){return["#1552ba","#2363dc","#368bfa","#78c7ff","#c7faff"].map((o,a)=>({color:o,points:Array.from({length:Math.floor(t*[.34,.3,.23,.105,.025][a])},(r,d)=>{let[s,l]=Je[d%5],c=[e()-.5,e()-.5,e()-.5];return d%3===0&&(c[d%7%3]=(e()>.5?1:-1)*.495),{block:d%5,x:s+c[0]*.991*i,y:l+c[1]*.991*i,z:c[2]*i,size:.55+e()**5*1.42,dx:e()*2-1,dy:e()*2-1}})}))}function zn({filmTime:t,paused:e=!1}){let[i,n]=(0,ce.useState)(!1),o=(0,ce.useRef)(null),a=(0,ce.useRef)(null),r=t!==void 0,d=(0,ce.useRef)(null);return(0,ce.useEffect)(()=>{let s=a.current,l=r||i?null:Ft(s),c=l?null:s.getContext("2d",{alpha:!0});function p(){n(!0)}if(!c&&!l){if(!i&&!r){let h=requestAnimationFrame(p);return()=>cancelAnimationFrame(h)}return}l&&s.addEventListener("webglcontextlost",p);let m=matchMedia("(prefers-reduced-motion: reduce)"),u=Zt(),F=l?[]:Qt(r?24500:innerWidth<680?18500:39800,u,r?1:.89),A=Array.from({length:l?0:r?220:1080},()=>({x:u(),y:u(),size:.45+u()**4*1.57,a:u()*Math.PI*2,radius:u()-.5})),v=0,k=0,M=!1,E=!1,b=0,y=0,S=0,x=0,w=0,C=0,P=0,X=!1,L=0,B=0,D=0,U=null,N=0,Y=0,oe=0,H=-2e3,j=0,J=0,g=s.parentElement,T=r?null:Pt(g),V=!1,ue=0;if(!r){try{V=sessionStorage.getItem("futurex:arrival")==="1"||!!location.hash||!!location.search}catch{}g.dataset.arrival=V?"quick":"full"}let ie=[[-1,-.5],[1,-1.5],[0,-.5],[0,.5],[1,1.5]],W=r?null:g.querySelector("dialog");function ye(h){!h.isPrimary||h.button!==0||E||m.matches||h.target.closest("a,button,dialog")||(h.pointerType!=="air"&&(U=h.pointerId,g.setPointerCapture(U)),N=h.clientX,H=S,_(h),j=x,J=w)}function O(h){h.pointerId===U&&(U=null,h.pointerType==="touch"&&he())}function _(h){if(E||m.matches||!h.isPrimary)return;if(h.target.closest("a,button,dialog")){he(),L=0;return}if(U===h.pointerId)oe=Math.max(-Math.PI,Math.min(Math.PI,(h.clientX-N)*5/v));else if(h.pointerType==="touch")return;let R=s.getBoundingClientRect();x=h.clientX-R.left,w=h.clientY-R.top,X||(C=x,P=w,l==null||l.clearTrail()),X=!0,l==null||l.track(x,w,S/1e3)}function he(){X=!1}function ze(){U=null,X=!1,L=0,H=-2e3,l==null||l.clearTrail()}function we(){var ht,mt,gt,vt,bt,yt;if(!M||!v||!k)return;let h=m.matches,R=h?0:S/1e3,Z=r||h||E?0:Math.min(1,Math.max(0,scrollY/k)),de=h||r||V||E||Z>.02?1:Math.max(0,Math.min(1,(R-.08)/1.12)),Ee=1-de*de*(3-2*de);if(!r&&!V&&g.dataset.arrival==="full"&&de>=.34&&(g.dataset.arrival=h||E||Z>.02?"quick":"assembled"),!r&&!V&&de===1){V=!0,ue=R;try{sessionStorage.setItem("futurex:arrival","1")}catch{}}let Me=!r&&v<=700,qe=(S-H)/1120,We=!r&&!h&&qe>=0&&qe<1,Oe=r&&S>=5800&&S<9500,Xt=r&&S>=13050,rt=r?k*(Oe?.214:Xt?.205:.235):Math.min(v*(Me?.265:.177),k*(Me?.146:.198)),ot=k*(Me?.396:Oe?.425:r?.5:.439),G=T==null?void 0:T.sample(Z,v,k,rt,ot),Re=(ht=G==null?void 0:G.x)!=null?ht:v*(Oe?.778:.5),Ge=(mt=G==null?void 0:G.y)!=null?mt:ot,ee=(gt=G==null?void 0:G.side)!=null?gt:rt,Fe=(vt=G==null?void 0:G.fade)!=null?vt:1,it=ee*(.12+qe*3.45);U===null&&(oe*=.92),Y+=(oe-Y)*.175;let at=Q(0,.33,Z),Be=Math.sin(Math.PI*Q(.012,.32,Z));L+=((X&&!h?1-Q(.06,.3,Z):0)-L)*.17,B+=((x/v-.5)*L-B)*.08,D+=((w/k-.5)*L-D)*.08;let De=Math.max(0,R-ue-2.2),Pe=Math.min(1,De/3.4),st=Pe*Pe*Pe*(Pe*(6*Pe-15)+10)*(1-at),Ne=r?R*1.08-.25:st*(.143+.022*Math.sin(De*.32))+B*.44+Be*.245+(h?0:Y*(1-at)),je=r?Math.cos(R*1.6)*.26:st*(-.116+Math.sin(De*.26)*.015)-D*.27-Be*.148,Ve=r?Math.sin(R*1.8)*.135:-Be*.029;if(C+=(x-C)*.245,P+=(w-P)*.245,l){l.draw(R,Z,Ee,ee,Re,Ge,Fe,(bt=G==null?void 0:G.radiusX)!=null?bt:0,(yt=G==null?void 0:G.radiusY)!=null?yt:0,Ne,je,Ve,C,P,h?0:L,j,J,We?qe:1);return}if(!c)return;let lt=Math.cos(Ne),ct=Math.sin(Ne),dt=Math.cos(je),pt=Math.sin(je),ft=Math.cos(Ve),ut=Math.sin(Ve),Ht=r?Math.max(.51,Math.min(1.55,ee/130)):Math.max(.74,Math.min(1.9,ee/150));if(c.clearRect(0,0,v,k),Fe===0)return;c.globalCompositeOperation="lighter";let _e=ee*.53,Ae=Q(.075,.32,Z);for(let I of F){if(c.fillStyle=I.color,c.globalAlpha=r?.75:(Me?.72:.8)*Fe*(1-Ae),Ae>0&&G){c.globalAlpha=Ae*Fe*(Me?.28:.54);for(let z of I.points){let Ce=Math.PI*z.dx+.08*R+z.z*.25,Ie=.93+.14*z.dy**3,Xe=Math.cos(Ce)*Ie,Ue=Math.sin(Ce)*Ie*.62-.74*Xe+z.z*.11;c.fillRect(Re+Xe*G.radiusX,Ge+Ue*G.radiusY,z.size,z.size)}if(Ae===1)continue;c.globalAlpha=(Me?.72:.8)*Fe*(1-Ae)}for(let z of I.points){let Ce=z.x*lt+z.z*ct,Ie=z.z*lt-z.x*ct,Xe=z.y*dt-Ie*pt,Ue=Ie*dt+z.y*pt,wt=1/(1-Ue*(r?.077:.125)),xt=ee*wt,Et=z.size*Ht*wt*(r?1:1+Ue*.19),me=Re+(Ce*ft-Xe*ut)*xt,ge=Ge+(Ce*ut+Xe*ft)*xt;if(Ee>0){let K=z.block,ae=Ee*(1-Ee)*ee*(r?5:2.1);me+=(Re+(ie[K][0]+z.x-Je[K][0])*ee*.42-me)*Ee+z.dx*ae,ge+=(Ge+(ie[K][1]+z.y-Je[K][1])*ee*.42-ge)*Ee+z.dy*ae}if(L>.01){let K=me-C,ae=ge-P,He=(K*K+ae*ae)/(_e*_e);if(He<1){let ve=(1-He)**2*L*1.9;me+=K*ve,ge+=ae*ve}}if(We){let K=me-j,ae=ge-J,He=Math.sqrt(K*K+ae*ae),ve=(He-it)/(ee*.37);if(ve*ve<1){let Mt=ee*.18*(1-qe)*(1-ve*ve)**2/(He+1);me+=K*Mt,ge+=ae*Mt}}c.fillRect(me,ge,Et,Et)}}if(We){c.fillStyle="#87cfff",c.globalAlpha=(1-qe)**2*.84;for(let I of A){let z=it*(1+I.radius*.13+I.size*.014);c.fillRect(j+Math.cos(I.a)*z,J+Math.sin(I.a)*z,I.size,I.size)}}c.fillStyle=r?"#4d9aff":"#65adff",c.globalAlpha=r?.2:.48*(1-Q(.3,.65,Z));for(let I of A){let z=I.size*(r?.75:.94);c.fillRect(I.x*v,(I.y+Z*(.61+I.radius*.42))%1*k+Math.sin(R*.48+I.a)*13,z,z)}if(!(r||h||L<.01)){c.globalAlpha=L*.82,c.fillStyle="#a9edff";for(let I of A){let z=(1+I.radius*.24+Math.sin(I.a*4+R*2)*.035)*_e;c.fillRect(C+Math.cos(I.a+R*.65)*z,P+Math.sin(I.a+R*.65)*z,I.size,I.size)}}}function Le(h){!M||document.hidden||E||W!=null&&W.open||(m.matches||(b=requestAnimationFrame(Le)),!(h-y<(l||U!==null?15:32))&&(y&&(S+=Math.min(V||r?70:250,h-y)),y=h,we()))}function $(){cancelAnimationFrame(b),y=0,!r&&(!M||document.hidden||W!=null&&W.open||E||m.matches)&&ze(),M||T==null||T.clear(),!(!M||document.hidden||W!=null&&W.open)&&(r||m.matches||E?we():b=requestAnimationFrame(Le))}function xe(){l==null||l.clearTrail(),T==null||T.measure(),v=s.clientWidth,k=s.clientHeight;let h=s.getBoundingClientRect();M=h.bottom>0&&h.top<window.innerHeight;let R=Math.min(devicePixelRatio,2);if(!v||!k){M=!1,$();return}let Z=Math.round(v*R),de=Math.round(k*R);s.width!==Z&&(s.width=Z),s.height!==de&&(s.height=de),c==null||c.setTransform(R,0,0,R,0,0),l==null||l.resize(v,k,R),$()}o.current=h=>{E=h,$()};let et=new MutationObserver($);W&&et.observe(W,{attributes:!0,attributeFilter:["open"]}),document.addEventListener("visibilitychange",$);let Ye=new ResizeObserver(xe);Ye.observe(s);let tt=!r&&g.querySelector(".hero-copy");tt&&Ye.observe(tt);let nt=new IntersectionObserver(h=>{M=h[h.length-1].isIntersecting,M&&(T==null||T.measure()),$()});return nt.observe(s),r?d.current=h=>{S=h,we()}:(g.addEventListener("pointerdown",ye),g.addEventListener("lostpointercapture",O),g.addEventListener("pointermove",_),g.addEventListener("pointerleave",he)),m.addEventListener("change",xe),()=>{d.current=null,o.current=null,et.disconnect(),document.removeEventListener("visibilitychange",$),s.removeEventListener("webglcontextlost",p),T==null||T.dispose(),l==null||l.dispose(),cancelAnimationFrame(b),Ye.disconnect(),nt.disconnect(),g.removeEventListener("pointerdown",ye),g.removeEventListener("lostpointercapture",O),g.removeEventListener("pointermove",_),g.removeEventListener("pointerleave",he),m.removeEventListener("change",xe)}},[r,i]),(0,ce.useEffect)(()=>{var s;(s=o.current)==null||s.call(o,e)},[e,i]),(0,ce.useEffect)(()=>{var s;t!==void 0&&((s=d.current)==null||s.call(d,t))},[t]),(0,At.jsx)("canvas",{className:r?"mini-cloud":"particles",ref:a,"aria-hidden":"true"},i?"fallback":"primary")}var Pn={trigger:"Ma",dialog:"_e",close:"Qi",controls:"K",screen:"Zo",frame:"at",meta:"Ti",title:"Mt",content:"Me",end:"He",instruction:"Ht",code:"et",file:"oe",task:"Ui",option:"tt",dial:"si",leader:"ia",results:"ne",period:"Ge",track:"he",wipe:"xi",tap:"Dn",portraitDownload:"_o",landscapeDownload:"En"};var ke=te($e()),It=te(pe()),re=Math.PI*2,Ke=[-.57,-.33,-.11,-.31,-.04,.19,.04,-.12,.08,.31,.56],Kt=(t,e,i,n)=>{if(n>.8){let m=n<.9?t:Math.round(t*10)/10,u=n<.9?Math.round(e*6)/6:e;return[(m-.5)*1.95+.085,(u-.5)*1.25-.08,-.35,3]}let o=Math.floor(t*(Ke.length-1)),a=(o-4.5)*.195,r=Ke[o],d=Ke[o+1];if(n<.18){let m=Math.min(r,d)-.1;return[a+i*.009,m+e*(Math.abs(r-d)+.2),0,1]}let l=e<.28?(e<.14?-1:1)*.061:(e-.64)*.17,c=(i-.5)*.122,p=r+(d-r)*((n-.18)/.62);return[a+l,p,c,o===9?2:d>r?1:0]},en=(t,e,i,n)=>{if(n<.022){let s=re*t,l=n<.003?.013*e:.11;return[Math.cos(s)*l,Math.sin(s)*l*.87,0,2]}let o=.16+.76*t**1.5,r=Math.floor((n-.022)*3/.978)*(re/3)-5*o+(e-.5)*(2.4-o*2.25),d=o+(i-.5)*o*.28+.019*Math.sin(11*r+e);return[d*Math.cos(r),d*Math.sin(r)*.82+.04*Math.sin(3*r)*o,o*(.3*Math.sin(r)+.4*(i-.5)),e<.37?1:0]},tn=(t,e,i,n)=>{let o=n<.23,a=o?Math.round(t*28)/28:t,r=(a-.5)*1.83,d=a*re*1.75+.8,s=o?(e-.5)*.64:(e<.5?1:-1)*(.285+.078*i),l=s*Math.cos(d)+(e%.5-.25)*(o?.025:.2);return[r*.85-l*.527,r*.527+l*.85,s*Math.sin(d),o?a>.39&&a<.58?2:1:e<.5?1:0]},nn=(t,e,i,n)=>{let a=.32*(i<.5?-1:1),r=(i%.5-.25)*.05;if(n<.18){let c=n<.155?.086+.023*e:.028*e;return[(e<.5?-.23:.52)+c*Math.cos(re*t),-.6+c*Math.sin(re*t),a,n<.155?1:2]}if(n<.24)return[-.85+r,.56+r,(t-.5)*.74,2];if(n<.29)return[-.85+.25*t,.56+r,a,1];if(n<.4)return[-.6+.33*t,.56-1.04*t+r,a,1];if(n<.46)return[-.27+.88*t,-.48+r,a,1];if(n<.51)return[e<.5?-.23:.52,-.48+r,(t-.5)*.64,0];if(n<.56)return[e<.5?-.54:.84,.37+r,(t-.5)*.64,1];if(n<.62)return[.84-.205*t,.37-.63*t,(Math.round(e*5)/5-.5)*.64,0];let d=n<.74,s=d?e<.5?0:1:n<.82?t:Math.round(e*5)/5,l=d||n>=.82?t:Math.round(e*11)/11;return[-.54+.195*s+(1.38-.4*s)*l,.37-.63*s+r,a,d?1:0]},rn=(t,e,i,n)=>{if(n<.3){let r=(t-.5)*1.34;return[r*.9+(e-.5)*.12,r,(i-.5)*.2,e>.92?2:1]}let o=n<.65?1:-1,a=.17+(e<.24?.09:.09*e);return[-o*.39+a*Math.cos(re*t),o*.38+a*Math.sin(re*t),(i-.5)*.22,e<.24?1:0]},on=(t,e,i,n)=>{let o=n<.5,a=Math.floor(e*34)/34,r=t*6+1.15*a,d=.15*Math.sin(r)+.16*Math.cos(1.8*r)+.4*t-.22,s=.18+.25*Math.sin(t*Math.PI)**2;return[(t-.5)*1.76,d+(o?1:-1)*s+(i-.5)*.01,(a-.5)*.96,a>.965?o?2:1:o?1:0]},an=(t,e,i,n)=>{let o=re*t;if(n<.21){let s=Math.floor(e*3),l=-.6+s*.65,c=.96*Math.cos(o),p=.22*Math.sin(o);return[c*Math.cos(l)-p*Math.sin(l),c*Math.sin(l)+p*Math.cos(l),.94*Math.sin(o)+(i-.5)*.02,s===0&&t<.36?2:1]}let a=n<.46?Math.round(t*28)/28*re:o,r=n<.72?Math.round(e*24)/24*Math.PI:e*Math.PI,d=.655+i*.009;return[d*Math.sin(r)*Math.sin(a),d*Math.cos(r),d*Math.sin(r)*Math.cos(a),n<.94?0:1]},sn=(t,e,i,n)=>{let o=Math.floor(3*n),a=e<.17,r=i<.24?i<.12?-1:1:t*2-1,d=i<.24?t*2-1:i<.56?i<.4?-1:1:2*e-1,s=i>=.56?1:a?e<.085?0:1:e,l=(o-1)*.47+r*(.23-.06*s),c=d*(.69-.08*s);return[l*.84+c*.54,(o===1?.05:-.32)+s*.33-c*.24,c*.84-l*.54,a&&i<.56?o===1&&s===1?2:1:s===1?1:0]},ln=(t,e,i,n)=>{if(n<.66){let c=re*t,p=Math.floor(120*t)%2,m=n<.18?Math.sqrt(e)*.72:n<.35?.63+.045*e:.74+p*.012,u=n<.35?.107:n<.43?.125:(i-.5)*.24;return[m*Math.cos(c),m*Math.sin(c),u,n<.18?3:n<.35?1:n<.43&&t<.28?2:p]}let o=t<.5,a=t%.5*re-Math.PI/2,r=n<.75,d=n<.81,s=r?(o?-.15:-.016)+(e-.5)*.052:d?.32*e-.27:-.1+(.31+(e-.5)*.108)*Math.cos(a),l=r?(i-.5)*.96:d?(Math.floor(3*i)-1)*.347+(t-.5)*.078:(o?.17:-.17)+(.17+(e-.5)*.082)*Math.sin(a);return[s+.21*l,l-.21*s,.14+e*.04,1]},cn={equities:Kt,rates:rn,credit:on,fx:an,commodities:sn,crypto:ln,cyclone:en,helix:tn,cart:nn};function Ct(t,e){let i=cn[t],n=81;function o(){return n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296}return Array.from({length:e},()=>i(o(),o(),o(),o()))}var dn=["#135dff","#50baff","#acff03","#0a3893"];function An({active:t}){let e=(0,ke.useRef)(null),i=(0,ke.useRef)(null);return(0,ke.useEffect)(()=>{let n=e.current,o=n.getContext("2d");if(!o)return;let a=matchMedia("(prefers-reduced-motion: reduce)"),r=[],d=[],s="equities",l=!1,c=0,p=0,m=-600,u=0,F=0,A=0,v=0,k=w=>{c=0;let C=Math.min(64,w-p);p=w;let P=a.matches?0:Math.max(0,1-Math.max(0,w-m)/600),X=P?1-(P/Math.min(1,P+C/600))**3:1,L=a.matches?1:1-Math.exp(-C/105);u+=(A-u)*L,F+=(v-F)*L;let B=Math.cos(.27+u),D=Math.sin(.27+u),U=Math.cos(.22+F),N=Math.sin(.22+F),Y=n.width*.46,oe=n.width/(r.length<5e3?164:305);o.clearRect(0,0,n.width,n.height),o.globalCompositeOperation="lighter";for(let H=0;H<r.length;H++){let j=r[H],J=d[H];for(let _=0;_<3;_++)j[_]+=(J[_]-j[_])*X;let[g,T,V]=j,ue=B*V-D*g,ie=Y/(1-.11*ue),W=n.width/2+(B*g+D*V)*ie,ye=n.height/2-(U*T-N*ue)*ie,O=oe*(H%19?1:2);o.fillStyle=dn[J[3]],o.globalAlpha=(.37+ue*.37)*(H%7?.68:1.58),o.fillRect(W,ye,O,O)}(P||Math.abs(u-A)+Math.abs(F-v)>.001)&&M()};function M(){!c&&l&&(c=requestAnimationFrame(k))}function E(){let w=Math.round(n.clientWidth*Math.min(2,devicePixelRatio));n.width=w,n.height=Math.round(w*7/8);let C=n.clientWidth<195?4600:14200;d.length!==C&&(r=Ct(s,C),d=r),M()}function b(w){w.pointerType!=="mouse"||a.matches||(A=(w.offsetX/n.clientWidth-.5)*.48,v=(w.offsetY/n.clientHeight-.5)*.4,M())}function y(){A=v=0,M()}i.current=w=>{s!==w&&(s=w,r.length&&(d=Ct(s,r.length),m=performance.now(),M()))};let S=new IntersectionObserver(([w])=>{l=w.isIntersecting,l?E():(cancelAnimationFrame(c),c=0)},{rootMargin:"320px 0px"}),x=new ResizeObserver(()=>{l&&E()});return S.observe(n),x.observe(n),n.addEventListener("pointermove",b),n.addEventListener("pointerleave",y),a.addEventListener("change",y),()=>{i.current=null,cancelAnimationFrame(c),x.disconnect(),S.disconnect(),n.removeEventListener("pointermove",b),n.removeEventListener("pointerleave",y),a.removeEventListener("change",y)}},[]),(0,ke.useEffect)(()=>{var n;(n=i.current)==null||n.call(i,t)},[t]),(0,It.jsx)("canvas",{ref:e,width:"400",height:"350","aria-hidden":"true"})}export{Rt as a,Gt as b,Ut as c,yn as d,jt as e,xn as f,En as g,zn as h,Pn as i,An as j};
