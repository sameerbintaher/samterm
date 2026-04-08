(()=>{var e={};e.id=974,e.ids=[974],e.modules={444:(e,t,r)=>{Promise.resolve().then(r.bind(r,6527))},527:(e,t,r)=>{"use strict";r.r(t),r.d(t,{GlobalError:()=>s.a,__next_app__:()=>u,pages:()=>d,routeModule:()=>p,tree:()=>c});var n=r(5239),a=r(8088),i=r(8170),s=r.n(i),o=r(893),l={};for(let e in o)0>["default","tree","pages","GlobalError","__next_app__","routeModule"].indexOf(e)&&(l[e]=()=>o[e]);r.d(t,l);let c=["",{children:["__PAGE__",{},{page:[()=>Promise.resolve().then(r.bind(r,597)),"/Users/macbook/Downloads/files (1)/app/page.tsx"]}]},{layout:[()=>Promise.resolve().then(r.bind(r,8014)),"/Users/macbook/Downloads/files (1)/app/layout.tsx"],"not-found":[()=>Promise.resolve().then(r.t.bind(r,7398,23)),"next/dist/client/components/not-found-error"],forbidden:[()=>Promise.resolve().then(r.t.bind(r,9999,23)),"next/dist/client/components/forbidden-error"],unauthorized:[()=>Promise.resolve().then(r.t.bind(r,5284,23)),"next/dist/client/components/unauthorized-error"]}],d=["/Users/macbook/Downloads/files (1)/app/page.tsx"],u={require:r,loadChunk:()=>Promise.resolve()},p=new n.AppPageRouteModule({definition:{kind:a.RouteKind.APP_PAGE,page:"/page",pathname:"/",bundlePath:"",filename:"",appPaths:[]},userland:{loaderTree:c}})},559:()=>{},597:(e,t,r)=>{"use strict";r.r(t),r.d(t,{default:()=>n});let n=(0,r(2907).registerClientReference)(function(){throw Error("Attempted to call the default export of \"/Users/macbook/Downloads/files (1)/app/page.tsx\" from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.")},"/Users/macbook/Downloads/files (1)/app/page.tsx","default")},846:e=>{"use strict";e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},2300:(e,t,r)=>{Promise.resolve().then(r.bind(r,597))},2580:(e,t,r)=>{Promise.resolve().then(r.t.bind(r,6346,23)),Promise.resolve().then(r.t.bind(r,7924,23)),Promise.resolve().then(r.t.bind(r,5656,23)),Promise.resolve().then(r.t.bind(r,99,23)),Promise.resolve().then(r.t.bind(r,8243,23)),Promise.resolve().then(r.t.bind(r,8827,23)),Promise.resolve().then(r.t.bind(r,2763,23)),Promise.resolve().then(r.t.bind(r,7173,23))},2704:()=>{},3033:e=>{"use strict";e.exports=require("next/dist/server/app-render/work-unit-async-storage.external.js")},3295:e=>{"use strict";e.exports=require("next/dist/server/app-render/after-task-async-storage.external.js")},3873:e=>{"use strict";e.exports=require("path")},5913:(e,t,r)=>{"use strict";r(6397);var n=r(3210),a=function(e){return e&&"object"==typeof e&&"default"in e?e:{default:e}}(n),i="undefined"!=typeof process&&process.env&&!0,s=function(e){return"[object String]"===Object.prototype.toString.call(e)},o=function(){function e(e){var t=void 0===e?{}:e,r=t.name,n=void 0===r?"stylesheet":r,a=t.optimizeForSpeed,o=void 0===a?i:a;l(s(n),"`name` must be a string"),this._name=n,this._deletedRulePlaceholder="#"+n+"-deleted-rule____{}",l("boolean"==typeof o,"`optimizeForSpeed` must be a boolean"),this._optimizeForSpeed=o,this._serverSheet=void 0,this._tags=[],this._injected=!1,this._rulesCount=0,this._nonce=null}var t=e.prototype;return t.setOptimizeForSpeed=function(e){l("boolean"==typeof e,"`setOptimizeForSpeed` accepts a boolean"),l(0===this._rulesCount,"optimizeForSpeed cannot be when rules have already been inserted"),this.flush(),this._optimizeForSpeed=e,this.inject()},t.isOptimizeForSpeed=function(){return this._optimizeForSpeed},t.inject=function(){var e=this;l(!this._injected,"sheet already injected"),this._injected=!0,this._serverSheet={cssRules:[],insertRule:function(t,r){return"number"==typeof r?e._serverSheet.cssRules[r]={cssText:t}:e._serverSheet.cssRules.push({cssText:t}),r},deleteRule:function(t){e._serverSheet.cssRules[t]=null}}},t.getSheetForTag=function(e){if(e.sheet)return e.sheet;for(var t=0;t<document.styleSheets.length;t++)if(document.styleSheets[t].ownerNode===e)return document.styleSheets[t]},t.getSheet=function(){return this.getSheetForTag(this._tags[this._tags.length-1])},t.insertRule=function(e,t){return l(s(e),"`insertRule` accepts only strings"),"number"!=typeof t&&(t=this._serverSheet.cssRules.length),this._serverSheet.insertRule(e,t),this._rulesCount++},t.replaceRule=function(e,t){this._optimizeForSpeed;var r=this._serverSheet;if(t.trim()||(t=this._deletedRulePlaceholder),!r.cssRules[e])return e;r.deleteRule(e);try{r.insertRule(t,e)}catch(n){i||console.warn("StyleSheet: illegal rule: \n\n"+t+"\n\nSee https://stackoverflow.com/q/20007992 for more info"),r.insertRule(this._deletedRulePlaceholder,e)}return e},t.deleteRule=function(e){this._serverSheet.deleteRule(e)},t.flush=function(){this._injected=!1,this._rulesCount=0,this._serverSheet.cssRules=[]},t.cssRules=function(){return this._serverSheet.cssRules},t.makeStyleTag=function(e,t,r){t&&l(s(t),"makeStyleTag accepts only strings as second parameter");var n=document.createElement("style");this._nonce&&n.setAttribute("nonce",this._nonce),n.type="text/css",n.setAttribute("data-"+e,""),t&&n.appendChild(document.createTextNode(t));var a=document.head||document.getElementsByTagName("head")[0];return r?a.insertBefore(n,r):a.appendChild(n),n},function(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}(e.prototype,[{key:"length",get:function(){return this._rulesCount}}]),e}();function l(e,t){if(!e)throw Error("StyleSheet: "+t+".")}var c=function(e){for(var t=5381,r=e.length;r;)t=33*t^e.charCodeAt(--r);return t>>>0},d={};function u(e,t){if(!t)return"jsx-"+e;var r=String(t),n=e+r;return d[n]||(d[n]="jsx-"+c(e+"-"+r)),d[n]}function p(e,t){var r=e+(t=t.replace(/\/style/gi,"\\/style"));return d[r]||(d[r]=t.replace(/__jsx-style-dynamic-selector/g,e)),d[r]}var b=function(){function e(e){var t=void 0===e?{}:e,r=t.styleSheet,n=void 0===r?null:r,a=t.optimizeForSpeed,i=void 0!==a&&a;this._sheet=n||new o({name:"styled-jsx",optimizeForSpeed:i}),this._sheet.inject(),n&&"boolean"==typeof i&&(this._sheet.setOptimizeForSpeed(i),this._optimizeForSpeed=this._sheet.isOptimizeForSpeed()),this._fromServer=void 0,this._indices={},this._instancesCounts={}}var t=e.prototype;return t.add=function(e){var t=this;void 0===this._optimizeForSpeed&&(this._optimizeForSpeed=Array.isArray(e.children),this._sheet.setOptimizeForSpeed(this._optimizeForSpeed),this._optimizeForSpeed=this._sheet.isOptimizeForSpeed());var r=this.getIdAndRules(e),n=r.styleId,a=r.rules;if(n in this._instancesCounts){this._instancesCounts[n]+=1;return}var i=a.map(function(e){return t._sheet.insertRule(e)}).filter(function(e){return -1!==e});this._indices[n]=i,this._instancesCounts[n]=1},t.remove=function(e){var t=this,r=this.getIdAndRules(e).styleId;if(function(e,t){if(!e)throw Error("StyleSheetRegistry: "+t+".")}(r in this._instancesCounts,"styleId: `"+r+"` not found"),this._instancesCounts[r]-=1,this._instancesCounts[r]<1){var n=this._fromServer&&this._fromServer[r];n?(n.parentNode.removeChild(n),delete this._fromServer[r]):(this._indices[r].forEach(function(e){return t._sheet.deleteRule(e)}),delete this._indices[r]),delete this._instancesCounts[r]}},t.update=function(e,t){this.add(t),this.remove(e)},t.flush=function(){this._sheet.flush(),this._sheet.inject(),this._fromServer=void 0,this._indices={},this._instancesCounts={}},t.cssRules=function(){var e=this,t=this._fromServer?Object.keys(this._fromServer).map(function(t){return[t,e._fromServer[t]]}):[],r=this._sheet.cssRules();return t.concat(Object.keys(this._indices).map(function(t){return[t,e._indices[t].map(function(e){return r[e].cssText}).join(e._optimizeForSpeed?"":"\n")]}).filter(function(e){return!!e[1]}))},t.styles=function(e){var t,r;return t=this.cssRules(),void 0===(r=e)&&(r={}),t.map(function(e){var t=e[0],n=e[1];return a.default.createElement("style",{id:"__"+t,key:"__"+t,nonce:r.nonce?r.nonce:void 0,dangerouslySetInnerHTML:{__html:n}})})},t.getIdAndRules=function(e){var t=e.children,r=e.dynamic,n=e.id;if(r){var a=u(n,r);return{styleId:a,rules:Array.isArray(t)?t.map(function(e){return p(a,e)}):[p(a,t)]}}return{styleId:u(n),rules:Array.isArray(t)?t:[t]}},t.selectFromServer=function(){return Array.prototype.slice.call(document.querySelectorAll('[id^="__jsx-"]')).reduce(function(e,t){return e[t.id.slice(2)]=t,e},{})},e}(),g=n.createContext(null);g.displayName="StyleSheetContext";a.default.useInsertionEffect||a.default.useLayoutEffect;var m=void 0;function h(e){var t=m||n.useContext(g);return t&&t.add(e),null}h.dynamic=function(e){return e.map(function(e){return u(e[0],e[1])}).join(" ")},t.style=h},6180:(e,t,r)=>{"use strict";e.exports=r(5913).style},6196:(e,t,r)=>{Promise.resolve().then(r.t.bind(r,6444,23)),Promise.resolve().then(r.t.bind(r,6042,23)),Promise.resolve().then(r.t.bind(r,8170,23)),Promise.resolve().then(r.t.bind(r,9477,23)),Promise.resolve().then(r.t.bind(r,9345,23)),Promise.resolve().then(r.t.bind(r,2089,23)),Promise.resolve().then(r.t.bind(r,6577,23)),Promise.resolve().then(r.t.bind(r,1307,23))},6397:()=>{},6527:(e,t,r)=>{"use strict";r.r(t),r.d(t,{default:()=>p});var n=r(687),a=r(6180),i=r.n(a),s=r(3210);let o=1,l=(e,t)=>({id:o++,kind:e,text:t}),c={help:`Available commands:

about        - About me
quick        - Quick info
journey      - Academic journey
education    - Education summary
focus        - Current focus
skills       - Skills overview
projects     - Featured projects
experience   - Roles & responsibilities
certs        - Certificates & recognition
connect      - Contact and social links
contact      - Contact info
whoami       - Quick identity
clear        - Clear terminal`,whoami:`Md Obaidullah Bin Taher
Researcher
Master's in Computer Science @ Tiangong University`,about:`Md Obaidullah Bin Taher
Computer Science Graduate Student & AI Researcher

Passionate about technology, driven by curiosity. I specialize in artificial intelligence, machine learning, and full-stack development - building intelligent systems that solve real-world problems.

Hello! I'm a dedicated Computer Science graduate student at Tiangong University in Tianjin, China. My journey began with curiosity about how machines learn and adapt, leading me to specialize in AI and ML.

I've built a strong foundation in Python, C/C++, and JavaScript, with a focus on intelligent systems and full-stack web applications.`,quick:`Quick Info

Full Name   : Md Obaidullah Bin Taher
Location    : Tianjin, China
Institution : Tiangong University
Degree      : Master's in Computer Science
Focus Areas : AI/ML, Full-Stack Development
Languages   : English, Bengali, Mandarin (Basic)`,journey:`Academic Journey

2023 - Present | In Progress
Master's \xb7 Computer Science
Tiangong University, Tianjin, China
Computer vision & pattern recognition, deep learning.
Tags: CSC Scholarship \xb7 CVPR Research \xb7 AI/ML Focus

2019 - 2023 | Completed
Bachelor's \xb7 Computer Science & Technology
Tiangong University, Tianjin, China
CS fundamentals, algorithms, software engineering.
Tags: Academic Excellence \xb7 Dean's List \xb7 Software Projects

2015 - 2017 | Completed
High School \xb7 Science
Chittagong Engineering University S&C, Bangladesh
Tags: Science Excellence \xb7 Math Competition \xb7 Physics Olympiad`,education:`Education

Master's Degree
Computer Science
Tiangong University, China

Bachelor's Degree
Computer Science and Technology
Tiangong University, China

High School (Science)
Chittagong Engineering University S&C
Chittagong, Bangladesh

Secondary (SSC)
Chittagong Engineering University S&C
Chittagong, Bangladesh

Primary (PSC)
Nazarer Tilla Abdul Aziz Govt. Primary
Rangunia, Bangladesh`,focus:`Current Focus

Master's in Computer Science at Tiangong University - AI, machine learning, computer vision. Research in deep learning and pattern recognition for real-world applications.

Computer Vision \xb7 Deep Learning \xb7 ML \xb7 Pattern Recognition \xb7 Neural Networks`,skills:`Skills

Python \xb7 TensorFlow \xb7 PyTorch \xb7 OpenCV \xb7 React \xb7 Node.js \xb7 MongoDB \xb7 JavaScript \xb7 Express \xb7 C++ \xb7 Git \xb7 Linux \xb7 SQL

AI & ML
Technologies: Python, TensorFlow, PyTorch, OpenCV, Scikit-learn
Proven: AILAB Research \xb7 Document Scanner \xb7 Shanghai-Lingang Cup

Full-Stack
Technologies: React, Node.js, MongoDB, Express, JavaScript
Proven: Sam Motors \xb7 Sam Hospital \xb7 Sam Travel

Systems
Technologies: Git, Linux, C/C++, SQL, VS Code`,projects:`Projects

[1] Syncora - Real-Time Chat (Web Application \xb7 2026)
Production-grade full-stack chat with Socket.io, @mentions, typing indicators, read receipts, notifications, JWT auth, rate limiting, XSS protection.
Tech: Next.js 14, Socket.io, MongoDB, Express, Zustand, JWT

[2] Ledger - Personal Expense Tracker (Web Application \xb7 2026)
Premium full-stack expense tracker with auth, recurring expenses, budget limits, charts & analytics, CSV/PDF export.
Tech: Next.js 14, MongoDB, NextAuth.js, Recharts, Tailwind CSS, Resend

[3] Color Picker - Image Color Analysis Tool (Desktop Application \xb7 2025)
Python tool for image color analysis with magnification, zoom, and precise color selection.
Tech: Python, Tkinter, Image Processing, Color Analysis, OpenCV`,experience:`Experience

Researcher | Current
AILAB
2023 - Present
Tiangong University

Manager | Current
Tiangong University International Dormitory
2023 - Present
Tiangong University

Admissions Assistant | Current
Tiangong University Admission Office
2023 - Present
Tiangong University

Program Host and Coordinator | Active
Event Coordination`,certs:`Certificates & Recognition

Future Voice Hub
Type: Professional

Shanghai-Lingang Cup AI Global Innovation Competition
Issuer: Fudan University
Type: International

Certificate of Honor for CSC
Issuer: China Scholarship Council
Type: National

President Recognition
Issuer: Tiangong University
Type: Institutional

Administration Recognition
Issuer: Tiangong University
Type: Institutional

Director of Office of Student Life
Issuer: Tiangong University
Type: Institutional

Dormitory Excellence
Issuer: Tiangong University
Type: Institutional

Best Room in the Dormitory
Issuer: Tiangong University
Type: Institutional

HackerRank JavaScript (Intermediate)
Issuer: HackerRank
Type: Professional

HackerRank Problem Solving (Basic)
Issuer: HackerRank
Type: Professional

HackerRank Problem Solving (Intermediate)
Issuer: HackerRank
Type: Professional

HackerRank Python (Basic)
Issuer: HackerRank
Type: Professional`,connect:`Let's Connect

Ideas, collaborations, or a simple hello - I'd love to hear from you.

Reach out anytime
Whether you have a project idea, want to discuss AI research, collaborate on software, or just say hi - drop a line. I'm always open to meaningful conversations.

Send an email
Email     : sameerbintaher@gmail.com
Phone     : +86 159 0221 9914
Location  : Tiangong University, Tianjin, China
Response  : Usually within 24 hours

Social
GitHub \xb7 LinkedIn \xb7 Instagram \xb7 Twitter`,contact:`Contact

GitHub   : github.com/sameerbintaher
LinkedIn : linkedin.com/in/sameer
Email    : sameerbintaher@gmail.com
Phone    : +86 159 0221 9914`},d=["help","whoami","about","quick","journey","education","focus","skills","projects","experience","certs","connect","contact","clear"],u=["whoami","about","education","skills","projects","experience","certs","connect","help"];function p(){let[e,t]=(0,s.useState)([l("system","Landing Screen"),l("system","SameerOS v1.0.0"),l("system","Copyright (C) 2026 Md Obaidullah Bin Taher")]),[r,a]=(0,s.useState)(""),[o,p]=(0,s.useState)(!1),[g,m]=(0,s.useState)([]),[h,x]=(0,s.useState)(-1),[f,y]=(0,s.useState)(0),[v,k]=(0,s.useState)("00:00:00"),j=(0,s.useRef)(null),S=(0,s.useRef)(null),w=(0,s.useMemo)(()=>{let e=r.trim().toLowerCase();return e?d.filter(t=>t.startsWith(e)).slice(0,6):[]},[r]),C=e=>{let r=e.trim();if(!r)return;let n=r.toLowerCase();if(m(e=>[r,...e]),x(-1),"clear"===n){t([]);return}let a=c[n]??`Command not found: ${r}
Try 'help'.`;t(e=>[...e,l("system",""),l("command",r),l("output",a)])};return(0,n.jsxs)("main",{className:"jsx-524961c706ba7816 relative min-h-screen overflow-hidden bg-[#02050d] text-[#e6fff4]",children:[(0,n.jsx)("div",{className:"jsx-524961c706ba7816 hud-grid pointer-events-none absolute inset-0"}),(0,n.jsxs)("div",{className:"jsx-524961c706ba7816 pointer-events-none absolute inset-0",children:[(0,n.jsx)("div",{className:"jsx-524961c706ba7816 absolute -left-32 top-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"}),(0,n.jsx)("div",{className:"jsx-524961c706ba7816 absolute right-0 top-1/3 h-[28rem] w-[28rem] rounded-full bg-fuchsia-600/10 blur-3xl"}),(0,n.jsx)("div",{className:"jsx-524961c706ba7816 absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-emerald-500/15 blur-3xl"})]}),(0,n.jsxs)("div",{className:"jsx-524961c706ba7816 relative mx-auto grid min-h-screen w-full max-w-7xl grid-cols-1 gap-4 p-4 md:grid-cols-[320px_1fr] md:p-8",children:[(0,n.jsxs)("aside",{className:"jsx-524961c706ba7816 glass-card clip-corner rounded-2xl p-5",children:[(0,n.jsx)("p",{className:"jsx-524961c706ba7816 text-[11px] uppercase tracking-[0.28em] text-cyan-300/90",children:"Research Node"}),(0,n.jsxs)("h1",{className:"jsx-524961c706ba7816 mt-3 text-3xl font-semibold leading-tight text-white",children:["Md Obaidullah",(0,n.jsx)("br",{className:"jsx-524961c706ba7816"}),"Bin Taher"]}),(0,n.jsx)("p",{className:"jsx-524961c706ba7816 mt-3 text-sm leading-relaxed text-emerald-100/85",children:"Master's in Computer Science @ Tiangong University. Building intelligent systems and full-stack apps."}),(0,n.jsxs)("div",{className:"jsx-524961c706ba7816 mt-5 grid grid-cols-2 gap-2 text-xs",children:[(0,n.jsx)(b,{k:"Focus",v:"AI/ML"}),(0,n.jsx)(b,{k:"Field",v:"CV"}),(0,n.jsx)(b,{k:"Stack",v:"MERN"}),(0,n.jsx)(b,{k:"Mode",v:"Research"})]}),(0,n.jsx)("div",{className:"jsx-524961c706ba7816 mt-5 flex flex-wrap gap-2",children:["AI","Computer Vision","Deep Learning","MERN","Open Source"].map(e=>(0,n.jsx)("span",{className:"jsx-524961c706ba7816 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-2.5 py-1 text-[11px] text-cyan-100",children:e},e))}),(0,n.jsxs)("div",{className:"jsx-524961c706ba7816 mt-6 rounded-xl border border-emerald-300/20 bg-black/25 p-3 text-xs text-emerald-100/80",children:[(0,n.jsx)("p",{className:"jsx-524961c706ba7816 uppercase tracking-wider text-emerald-300/80",children:"Tip"}),(0,n.jsxs)("p",{className:"jsx-524961c706ba7816 mt-1",children:["Use ",(0,n.jsx)("span",{className:"jsx-524961c706ba7816 text-cyan-200",children:"education"})," to see the full academic profile."]})]})]}),(0,n.jsxs)("section",{className:"jsx-524961c706ba7816 glass-card clip-corner overflow-hidden rounded-2xl",children:[(0,n.jsx)("header",{className:"jsx-524961c706ba7816 border-b border-white/10 px-4 py-3 md:px-6",children:(0,n.jsxs)("div",{className:"jsx-524961c706ba7816 flex flex-wrap items-center gap-2",children:[(0,n.jsx)("span",{className:"jsx-524961c706ba7816 h-3 w-3 rounded-full bg-rose-400"}),(0,n.jsx)("span",{className:"jsx-524961c706ba7816 h-3 w-3 rounded-full bg-amber-300"}),(0,n.jsx)("span",{className:"jsx-524961c706ba7816 h-3 w-3 rounded-full bg-emerald-400"}),(0,n.jsx)("div",{className:"jsx-524961c706ba7816 ml-2 rounded-md border border-white/15 bg-black/30 px-2 py-1 text-xs text-cyan-100",children:"terminal-portfolio"}),(0,n.jsxs)("div",{className:"jsx-524961c706ba7816 ml-auto rounded-md border border-cyan-300/25 bg-cyan-500/10 px-2 py-1 text-[11px] text-cyan-100",children:[d.length," commands"]}),(0,n.jsx)("div",{className:"jsx-524961c706ba7816 rounded-md border border-emerald-300/25 bg-emerald-500/10 px-2 py-1 text-[11px] text-emerald-100",children:v})]})}),(0,n.jsx)("div",{className:"jsx-524961c706ba7816 border-b border-white/10 px-4 py-3 md:px-6",children:(0,n.jsx)("div",{className:"jsx-524961c706ba7816 flex flex-wrap gap-2",children:u.map(e=>(0,n.jsx)("button",{type:"button",onClick:()=>{C(e),S.current?.focus()},className:"jsx-524961c706ba7816 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-emerald-100 transition hover:border-cyan-300/40 hover:bg-cyan-400/10",children:e},e))})}),(0,n.jsxs)("div",{className:"jsx-524961c706ba7816 relative",children:[(0,n.jsx)("div",{className:"jsx-524961c706ba7816 crt-scanlines pointer-events-none absolute inset-0 z-10 opacity-20"}),(0,n.jsx)("div",{ref:j,className:"jsx-524961c706ba7816 h-[62vh] overflow-y-auto bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.08),transparent_45%)] px-4 py-4 md:px-6",children:e.map(e=>(0,n.jsx)("div",{className:"jsx-524961c706ba7816 mb-2 whitespace-pre-wrap text-sm leading-relaxed",children:"command"===e.kind?(0,n.jsxs)("div",{className:"jsx-524961c706ba7816 flex gap-2 text-cyan-300",children:[(0,n.jsx)("span",{className:"jsx-524961c706ba7816 text-emerald-300",children:"sameer@ai:~$"}),(0,n.jsx)("span",{className:"jsx-524961c706ba7816",children:e.text})]}):"output"===e.kind?(0,n.jsx)("div",{className:"jsx-524961c706ba7816 rounded-md border border-emerald-200/10 bg-black/35 px-3 py-2 text-emerald-50/90 shadow-[0_0_0_1px_rgba(16,185,129,0.06)]",children:e.text}):(0,n.jsx)("div",{className:"jsx-524961c706ba7816 text-emerald-200/80",children:e.text})},e.id))})]}),(0,n.jsx)("footer",{className:"jsx-524961c706ba7816 border-t border-white/10 px-4 py-3 md:px-6",children:(0,n.jsxs)("div",{className:"jsx-524961c706ba7816 relative",children:[w.length>0&&(0,n.jsx)("div",{className:"jsx-524961c706ba7816 absolute bottom-[calc(100%+8px)] left-0 right-0 rounded-lg border border-cyan-300/25 bg-[#071021]/95 p-1 backdrop-blur",children:w.map((e,t)=>(0,n.jsxs)("button",{type:"button",onMouseDown:t=>{t.preventDefault(),a(e),y(0),S.current?.focus()},className:`jsx-524961c706ba7816 flex w-full items-center justify-between rounded-md px-2 py-1 text-left text-xs ${t==f?"bg-cyan-400/20 text-cyan-100":"text-emerald-100/80 hover:bg-cyan-400/10"}`,children:[(0,n.jsx)("span",{className:"jsx-524961c706ba7816",children:e}),(0,n.jsx)("span",{className:"jsx-524961c706ba7816 text-[10px] text-cyan-200/70",children:"tab"})]},e))}),(0,n.jsxs)("div",{className:"jsx-524961c706ba7816 flex items-center gap-2 rounded-lg border border-emerald-200/20 bg-black/30 px-3 py-2",children:[(0,n.jsx)("span",{className:"jsx-524961c706ba7816 text-emerald-300",children:"sameer@ai:~$"}),(0,n.jsx)("input",{ref:S,value:r,onChange:e=>{a(e.target.value),y(0)},onKeyDown:e=>{if("Enter"===e.key){C(r),a(""),y(0);return}if("Tab"===e.key&&w.length>0){e.preventDefault(),a(w[f]??w[0]);return}if("ArrowUp"===e.key){if(w.length>0){e.preventDefault(),y(e=>(e-1+w.length)%w.length);return}e.preventDefault();let t=Math.min(h+1,g.length-1);t>=0&&(x(t),a(g[t]));return}if("ArrowDown"===e.key){if(w.length>0){e.preventDefault(),y(e=>(e+1)%w.length);return}e.preventDefault();let t=Math.max(h-1,-1);x(t),a(-1==t?"":g[t])}},spellCheck:!1,autoFocus:o,disabled:!o,placeholder:o?"Type a command...":"Booting terminal...",className:"jsx-524961c706ba7816 w-full bg-transparent text-sm text-emerald-50 outline-none placeholder:text-emerald-200/40 disabled:cursor-not-allowed"}),(0,n.jsx)("span",{"aria-hidden":!0,className:"jsx-524961c706ba7816 crt-cursor h-4 w-[8px] rounded-[1px] bg-cyan-300/90"})]})]})})]})]}),(0,n.jsx)(i(),{id:"524961c706ba7816",children:"*{scrollbar-width:thin;scrollbar-color:rgba(56,189,248,.45)rgba(5,12,24,.55)}*::-webkit-scrollbar{width:10px;height:10px}*::-webkit-scrollbar-track{background:-webkit-linear-gradient(top,rgba(5,12,24,.72),rgba(2,6,12,.72));background:-moz-linear-gradient(top,rgba(5,12,24,.72),rgba(2,6,12,.72));background:-o-linear-gradient(top,rgba(5,12,24,.72),rgba(2,6,12,.72));background:linear-gradient(180deg,rgba(5,12,24,.72),rgba(2,6,12,.72));border-left:1px solid rgba(56,189,248,.12)}*::-webkit-scrollbar-thumb{background:-webkit-linear-gradient(top,rgba(34,211,238,.65),rgba(16,185,129,.55));background:-moz-linear-gradient(top,rgba(34,211,238,.65),rgba(16,185,129,.55));background:-o-linear-gradient(top,rgba(34,211,238,.65),rgba(16,185,129,.55));background:linear-gradient(180deg,rgba(34,211,238,.65),rgba(16,185,129,.55));border:2px solid rgba(3,8,18,.9);-webkit-border-radius:999px;-moz-border-radius:999px;border-radius:999px;-webkit-box-shadow:0 0 10px rgba(34,211,238,.25);-moz-box-shadow:0 0 10px rgba(34,211,238,.25);box-shadow:0 0 10px rgba(34,211,238,.25)}*::-webkit-scrollbar-thumb:hover{background:-webkit-linear-gradient(top,rgba(34,211,238,.88),rgba(16,185,129,.78));background:-moz-linear-gradient(top,rgba(34,211,238,.88),rgba(16,185,129,.78));background:-o-linear-gradient(top,rgba(34,211,238,.88),rgba(16,185,129,.78));background:linear-gradient(180deg,rgba(34,211,238,.88),rgba(16,185,129,.78));-webkit-box-shadow:0 0 12px rgba(34,211,238,.4);-moz-box-shadow:0 0 12px rgba(34,211,238,.4);box-shadow:0 0 12px rgba(34,211,238,.4)}*::-webkit-scrollbar-corner{background:rgba(5,12,24,.7)}.glass-card{border:1px solid rgba(94,234,212,.18);background:-webkit-linear-gradient(top,rgba(11,18,32,.82),rgba(6,12,24,.72));background:-moz-linear-gradient(top,rgba(11,18,32,.82),rgba(6,12,24,.72));background:-o-linear-gradient(top,rgba(11,18,32,.82),rgba(6,12,24,.72));background:linear-gradient(180deg,rgba(11,18,32,.82),rgba(6,12,24,.72));-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);-webkit-box-shadow:0 20px 80px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.04);-moz-box-shadow:0 20px 80px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.04);box-shadow:0 20px 80px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.04)}.clip-corner{-webkit-clip-path:polygon(0 0,-webkit-calc(100% - 14px)0,100%14px,100%100%,0 100%);clip-path:polygon(0 0,-webkit-calc(100% - 14px)0,100%14px,100%100%,0 100%);clip-path:polygon(0 0,-moz-calc(100% - 14px)0,100%14px,100%100%,0 100%);clip-path:polygon(0 0,calc(100% - 14px)0,100%14px,100%100%,0 100%)}.hud-grid{background-image:-webkit-linear-gradient(rgba(148,163,184,.06)1px,transparent 1px),-webkit-linear-gradient(left,rgba(148,163,184,.06)1px,transparent 1px);background-image:-moz-linear-gradient(rgba(148,163,184,.06)1px,transparent 1px),-moz-linear-gradient(left,rgba(148,163,184,.06)1px,transparent 1px);background-image:-o-linear-gradient(rgba(148,163,184,.06)1px,transparent 1px),-o-linear-gradient(left,rgba(148,163,184,.06)1px,transparent 1px);background-image:linear-gradient(rgba(148,163,184,.06)1px,transparent 1px),linear-gradient(90deg,rgba(148,163,184,.06)1px,transparent 1px);-webkit-background-size:32px 32px;-moz-background-size:32px 32px;-o-background-size:32px 32px;background-size:32px 32px;-webkit-mask-image:-webkit-radial-gradient(center,circle,black 20%,transparent 85%);mask-image:-webkit-radial-gradient(center,circle,black 20%,transparent 85%);mask-image:-moz-radial-gradient(center,circle,black 20%,transparent 85%);mask-image:-o-radial-gradient(center,circle,black 20%,transparent 85%);mask-image:radial-gradient(circle at center,black 20%,transparent 85%)}.crt-scanlines{background:-webkit-repeating-linear-gradient(top,rgba(255,255,255,.025)0px,rgba(255,255,255,.025)1px,rgba(0,0,0,.08)2px,rgba(0,0,0,.08)3px);background:-moz-repeating-linear-gradient(top,rgba(255,255,255,.025)0px,rgba(255,255,255,.025)1px,rgba(0,0,0,.08)2px,rgba(0,0,0,.08)3px);background:-o-repeating-linear-gradient(top,rgba(255,255,255,.025)0px,rgba(255,255,255,.025)1px,rgba(0,0,0,.08)2px,rgba(0,0,0,.08)3px);background:repeating-linear-gradient(to bottom,rgba(255,255,255,.025)0px,rgba(255,255,255,.025)1px,rgba(0,0,0,.08)2px,rgba(0,0,0,.08)3px);-webkit-animation:scanMove 8s linear infinite;-moz-animation:scanMove 8s linear infinite;-o-animation:scanMove 8s linear infinite;animation:scanMove 8s linear infinite}@-webkit-keyframes scanMove{from{background-position:0 0}to{background-position:0 10px}}@-moz-keyframes scanMove{from{background-position:0 0}to{background-position:0 10px}}@-o-keyframes scanMove{from{background-position:0 0}to{background-position:0 10px}}@keyframes scanMove{from{background-position:0 0}to{background-position:0 10px}}.crt-cursor{-webkit-animation:cursorBlink 1s steps(1,end)infinite;-moz-animation:cursorBlink 1s steps(1,end)infinite;-o-animation:cursorBlink 1s steps(1,end)infinite;animation:cursorBlink 1s steps(1,end)infinite}@-webkit-keyframes cursorBlink{0%,45%{opacity:1}50%,100%{opacity:.15}}@-moz-keyframes cursorBlink{0%,45%{opacity:1}50%,100%{opacity:.15}}@-o-keyframes cursorBlink{0%,45%{opacity:1}50%,100%{opacity:.15}}@keyframes cursorBlink{0%,45%{opacity:1}50%,100%{opacity:.15}}"})]})}function b({k:e,v:t}){return(0,n.jsxs)("div",{className:"rounded-lg border border-emerald-200/10 bg-black/25 px-3 py-2",children:[(0,n.jsx)("p",{className:"text-[10px] uppercase tracking-wider text-emerald-300/70",children:e}),(0,n.jsx)("p",{className:"mt-1 text-xs text-emerald-100",children:t})]})}},8014:(e,t,r)=>{"use strict";r.r(t),r.d(t,{default:()=>i,metadata:()=>a});var n=r(7413);r(2704);let a={title:"Sameer — Portfolio",description:"Full-Stack Engineer & UI Craftsperson. Open to new opportunities.",openGraph:{title:"Sameer — Portfolio",description:"Full-Stack Engineer & UI Craftsperson",type:"website"}};function i({children:e}){return(0,n.jsx)("html",{lang:"en",children:(0,n.jsx)("body",{children:e})})}},9121:e=>{"use strict";e.exports=require("next/dist/server/app-render/action-async-storage.external.js")},9294:e=>{"use strict";e.exports=require("next/dist/server/app-render/work-async-storage.external.js")},9892:()=>{}};var t=require("../webpack-runtime.js");t.C(e);var r=e=>t(t.s=e),n=t.X(0,[825],()=>r(527));module.exports=n})();