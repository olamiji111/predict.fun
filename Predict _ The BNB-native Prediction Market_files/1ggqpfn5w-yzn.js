(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,94300,e=>{"use strict";var t=e.i(843476),r=e.i(997053);let n=r.z.span`
  && {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 2;
  }
`,o=r.z.span`
  position: relative;
  width: 82px;
  height: 82px;
  display: inline-block;
`,i=r.z.span`
  && {
    width: 82px;
    height: 82px;
    border-width: 4px;
    border-style: solid;
    border-color: ${e=>e.color??"var(--privy-color-icon-subtle)"};
    border-bottom-color: transparent;
    border-radius: 50%;
    display: inline-block;
    box-sizing: border-box;
    animation: rotation 1.2s linear infinite;
    transition: border-color 800ms;
  }

  @keyframes rotation {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  &&&.success {
    border-color: var(--privy-color-icon-success);
  }

  &&&.fail {
    border-color: var(--privy-color-icon-error);
  }
`,a=(0,r.z)(i)`
  && {
    border-color: ${e=>e.color??"var(--privy-color-border-default)"};
    animation: none;
    opacity: 0.5;
  }
`,l=(0,r.z)(i)`
  && {
    height: 1rem;
    width: 1rem;
    margin: 2px 0;
    border-width: 1.5px;

    /* Override default Loader to match button transitions */
    transition: border-color 200ms ease;
  }
`;e.s(["B",0,e=>(0,t.jsx)(l,{color:e.color||"var(--privy-color-foreground-3)"}),"C",0,({success:e,fail:r})=>(0,t.jsxs)(o,{children:[(0,t.jsx)(n,{children:(0,t.jsx)(a,{className:e?"success":r?"fail":""})}),(0,t.jsx)(n,{children:(0,t.jsx)(i,{className:e?"success":r?"fail":""})})]}),"L",0,i,"a",0,a])},475055,e=>{"use strict";var t=e.i(166953),r=e.i(81039);let n=Symbol("solana-funding-plugin"),o=Symbol("solana-ledger-plugin");e.s(["S",0,n,"a",0,o,"b",0,({message:e,address:n})=>{let o=e.match(/^URI: (.+)$/m)?.[1];if(!o)throw Error("SIWS message must include a URI");return(0,r.H)({message:e,signerPublicKey:t.e.decode(n),domain:o})},"p",0,({address:e,nonce:t})=>`${window.location.host} wants you to sign in with your Solana account:
${e}

You are proving you own ${e}.

URI: ${window.location.origin}
Version: 1
Chain ID: mainnet
Nonce: ${t}
Issued At: ${(new Date).toISOString()}
Resources:
- https://privy.io`])},379231,e=>{"use strict";var t=e.i(271645),r=e.i(997053),n=e.i(675107),o=e.i(3994),i=e.i(559701),a=e.i(843476),l=e.i(553635),s=e.i(667825),c=e.i(595693),d=e.i(323557),u=e.i(547253),p=e.i(803959);let f=r.z.div`
  text-align: left;
  flex-grow: 1;
`,m=r.z.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  flex-grow: 1;
`,h=r.z.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  /* for Internet Explorer, Edge */
  -ms-overflow-style: none;

  /* for Firefox */
  scrollbar-width: none;

  /* for Chrome, Safari, and Opera */
  &::-webkit-scrollbar {
    display: none;
  }
`,y=(0,r.z)(h)`
  ${e=>"light"===e.$colorScheme?"background: linear-gradient(var(--privy-color-background), var(--privy-color-background) 70%) bottom, linear-gradient(rgba(0, 0, 0, 0) 20%, rgba(0, 0, 0, 0.06)) bottom;":"dark"===e.$colorScheme?"background: linear-gradient(var(--privy-color-background), var(--privy-color-background) 70%) bottom, linear-gradient(rgba(255, 255, 255, 0) 20%, rgba(255, 255, 255, 0.06)) bottom;":void 0}

  background-repeat: no-repeat;
  background-size:
    100% 32px,
    100% 16px;
  background-attachment: local, scroll;
  max-height: 400px;
  overflow-y: auto;
  scrollbar-width: none;
  padding: 3px;
`,g=r.m`
  && {
    width: 100%;
    font-size: 16px;
    line-height: 24px;
    min-height: 56px;

    /* Tablet and Up */
    @media (min-width: 440px) {
      font-size: 14px;
    }

    display: flex;
    gap: 12px;
    align-items: center;
    color: var(--privy-color-foreground);

    padding: 10px 12px;
    border: 1px solid var(--privy-color-foreground-4) !important;
    border-radius: var(--privy-border-radius-md);
    transition: background-color 200ms ease;

    cursor: pointer;

    &:hover {
      background-color: var(--privy-color-background-2);
    }

    &:disabled {
      cursor: pointer;
      background-color: var(--privy-color-background-2);
    }
  }
`,b=r.z.div`
  text-align: center;
  font-size: 14px;
  margin-bottom: 24px;
`,v=r.z.button.attrs({className:"login-method-button"})`
  ${g}
`;r.z.a`
  ${g}
`;let w=r.z.div`
  width: 32px;
  height: 32px;
  border-radius: ${e=>e.$fullSize?"0":"4px"};
  background: ${e=>e.$fullSize?"transparent":"var(--privy-color-background-2)"};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  svg {
    width: ${e=>e.$fullSize?"32px":"18px"};
    height: ${e=>e.$fullSize?"32px":"18px"};
    color: ${e=>e.$fullSize?"inherit":"var(--privy-color-icon-muted)"};
  }
`,x=r.z.div`
  width: 100%;
  height: 100%;
  min-height: inherit;
  display: flex;
  flex-direction: column;
  ${e=>e.$if?"display: none;":""}
`,k=r.z.div`
  width: 100%;
  height: 100%;
  padding: ${e=>e.$withPadding?"64px 0px":"0px"};
`,C=r.z.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 32px;
  gap: 12px;
  & h3 {
    font-size: 18px;
    font-style: normal;
    font-weight: 600;
    line-height: 24px;
  }
  & p {
    max-width: 300px;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 20px;
  }
`;async function j(e,t,r){if(!t.shouldEnforceDefaultChainOnConnect)return;let a=Number(e.chainId.replace("eip155:",""));if(!t.chains.find(e=>e.id===a)&&("wallet_connect_v2"!==e.connectorType||"metamask"!==e.walletClientType)){r?.();try{await e.switchChain(t.defaultChain.id),e.chainId=(0,o.f)((0,n.g)(t.defaultChain.id))}catch{i.c.warn("Unable to switch to default chain after connect",{chainId:t.defaultChain.id})}}}let S=(0,t.createContext)({}),E=e=>`privy:${e}:recent-login-method`,T=e=>`privy:${e}:recent-login-wallet-client`,I=e=>`privy:${e}:recent-login-chain-type`,P=(0,p.f)(()=>({isModalOpen:!1,resolvers:null})),_=(0,p.f)(()=>({})),$=async()=>{let e,t,r=new Promise((r,n)=>{e=r,t=n});return _.setState({}),P.setState({isModalOpen:!0,resolvers:{resolve:e,reject:t}}),await r},O=({address:e,client:t,appId:r})=>{let n=`${t}:${e}`;r&&o.s.put(z(r),n),P.setState({wallet:n})},z=e=>`privy:${e}:active-wallet-connection`;e.s(["A",0,m,"E",0,k,"G",0,f,"H",0,x,"L",0,v,"R",0,({children:e})=>{let r=(0,l.a)(),[n,i]=(0,t.useState)({});return(0,s.u)("login",{onComplete:({loginAccount:e})=>{e&&"passkey"!==e.type&&"cross_app"!==e.type&&("wallet"!==e.type||"privy"!==e.walletClientType)&&(o.s.put(E(r.id),e.type),"wallet"===e.type?(o.s.put(T(r.id),e.walletClientType),o.s.put(I(r.id),e.chainType),i({accountType:e.type,walletClientType:e.walletClientType,chainType:e.chainType})):(o.s.del(T(r.id)),o.s.del(I(r.id)),i({accountType:e.type})))}}),(0,t.useEffect)(()=>{if(!r.id)return;let e=o.s.get(E(r.id)),t=o.s.get(T(r.id)),n=o.s.get(I(r.id));e&&i("wallet"===e?{accountType:e,walletClientType:t,chainType:n}:{accountType:e})},[r.id]),(0,a.jsx)(S.Provider,{value:n,children:e})},"S",0,b,"a",0,e=>{(0,s.u)("fundWallet",e);let{fundWallet:t}=(0,c.u)();return{fundWallet:({address:e,options:r})=>t(e,r)}},"b",0,()=>{let e=(0,l.a)(),{wallets:r}=(0,u.u)(),{connectors:n}=(0,c.u)(),i=(0,t.useMemo)(()=>n.filter(d.b).flatMap(e=>e.wallets),[n]),a=P(e=>e.wallet);(0,t.useEffect)(()=>{if(!e.id)return;let t=o.s.get(z(e.id));P.setState({wallet:t})},[e.id]);let s=(0,t.useMemo)(()=>{if(!a)return;let[,e]=a.split(":");return r.find(t=>t.address===e)||i.find(t=>t.address===e)},[a,r,i]),p=(0,t.useMemo)(()=>s?"ethereum"===s.type?s.chainId:"solana":void 0,[s]);return{connect:async t=>{t?.reset&&(o.s.del(z(e.id)),P.setState({wallet:void 0}));let{wallet:n}=await $();if(!n)return{};let[,a]=n.split(":"),l=r.find(e=>e.address===a);if(l)return{wallet:l,network:l.chainId};let s=i.find(e=>e.address===a);return s?{wallet:s,network:"solana"}:{}},setActiveWallet:(0,t.useCallback)(t=>{O({address:t.address,client:t.walletClientType,appId:e.id})},[e.id]),wallet:s,network:p}},"c",0,function(e){let{connectWallet:r}=(0,t.useContext)(l.P);return(0,s.u)("connectWallet",e),{connectWallet:r}},"d",0,function(e){let{login:r}=(0,t.useContext)(l.P);return(0,s.u)("login",e),{login:r}},"e",0,j,"f",0,function(e){let{logout:r}=(0,t.useContext)(l.P);return(0,s.u)("logout",e),{logout:r}},"h",0,()=>(0,t.useContext)(S),"m",0,w,"n",0,C,"o",0,y,"p",0,h,"s",0,O,"u",0,e=>{let[r,n]=(0,t.useState)("auto");return(0,t.useEffect)(()=>{let t=new ResizeObserver(e=>{n(e[0]?.contentRect.height??"auto")});return e.current&&t.observe(e.current),()=>{e.current&&t.unobserve(e.current)}},[e.current]),r}])},116693,e=>{"use strict";var t=e.i(379231);e.s(["f",()=>t.d])},20616,e=>{"use strict";var t=e.i(33750),r=e.i(951341);function n(e){return{name:e.metadata?.shortName||e.name||"",universalLink:e.mobile.universal,deepLink:e.mobile.native}}let o="WALLETCONNECT_DEEPLINK_CHOICE";function i(e){return e.startsWith("http://")||e.startsWith("https://")}function a(e,t){if(i(e))return l(e,t);let r=e;return r.includes("://")||(r=e.replaceAll("/","").replaceAll(":",""),r=`${r}://`),r.endsWith("/")||(r=`${r}/`),{redirect:`${r}wc?uri=${encodeURIComponent(t)}`,href:r}}function l(e,t){if(!i(e))return a(e,t);let r=e;return r.endsWith("/")||(r=`${r}/`),{redirect:`${r}wc?uri=${encodeURIComponent(t)}`,href:r}}e.s(["a",0,function(e,t){let r=n(t);if(r.universalLink)return l(r.universalLink,e)},"b",0,function(e,o){let i=n(o);if(t.isMobile&&t.isAndroid&&i.universalLink)return l(i.universalLink,e);if(i.deepLink)return a(i.deepLink,e);if(i.universalLink)return l(i.universalLink,e);throw new r.P(`Unsupported wallet ${o.id}`)},"d",0,function(){try{localStorage.removeItem(o)}catch{}},"o",0,function(e,t){window.open(e,t,"noreferrer noopener")},"r",0,function(){try{localStorage.removeItem(o)}catch{}},"s",0,function({href:e,name:t}){try{localStorage.setItem(o,JSON.stringify({href:e,name:t}))}catch{}}])},57716,e=>{"use strict";e.s(["f",0,({origin:e,path:t,query:r={},hash:n={}})=>{let o=new URL(t,e.endsWith("/")?e:`${e}/`);for(let[e,t]of Object.entries(r))void 0!==t&&o.searchParams.set(e,t);let i=Object.entries(n);if(i.length>0){let e=new URLSearchParams;for(let[t,r]of i)void 0!==r&&e.append(t,r);o.hash=e.toString()}return o.href}])},186336,e=>{"use strict";let t;var r=e.i(271645),n=e.i(981140),o=e.i(820783),i=e.i(30030),a=e.i(726330),l=e.i(610772),s=e.i(853660),c=e.i(774606),d=e.i(296626),u=e.i(248425),p=e.i(843476),f=Symbol("radix.slottable"),m=e.i(369340),h=Object.freeze({position:"absolute",border:0,width:1,height:1,padding:0,margin:-1,overflow:"hidden",clip:"rect(0, 0, 0, 0)",whiteSpace:"nowrap",wordWrap:"normal"}),y=r.forwardRef((e,t)=>(0,p.jsx)(u.V.span,{...e,ref:t,style:{...h,...e.style}}));y.displayName="VisuallyHidden";var[g,b]=(0,i.f)("Tooltip",[s.y]),v=(0,s.y)(),w="TooltipProvider",x="tooltip.open",[k,C]=g(w),j=e=>{let{__scopeTooltip:t,delayDuration:n=700,skipDelayDuration:o=300,disableHoverableContent:i=!1,children:a}=e,l=r.useRef(!0),s=r.useRef(!1),c=r.useRef(0);return r.useEffect(()=>{let e=c.current;return()=>window.clearTimeout(e)},[]),(0,p.jsx)(k,{scope:t,isOpenDelayedRef:l,delayDuration:n,onOpen:r.useCallback(()=>{window.clearTimeout(c.current),l.current=!1},[]),onClose:r.useCallback(()=>{window.clearTimeout(c.current),c.current=window.setTimeout(()=>l.current=!0,o)},[o]),isPointerInTransitRef:s,onPointerInTransitChange:r.useCallback(e=>{s.current=e},[]),disableHoverableContent:i,children:a})};j.displayName=w;var S="Tooltip",[E,T]=g(S),I=e=>{let{__scopeTooltip:t,children:n,open:o,defaultOpen:i,onOpenChange:a,disableHoverableContent:c,delayDuration:d}=e,u=C(S,e.__scopeTooltip),f=v(t),[h,y]=r.useState(null),g=(0,l.f)(),b=r.useRef(0),w=c??u.disableHoverableContent,k=d??u.delayDuration,j=r.useRef(!1),[T,I]=(0,m.f)({prop:o,defaultProp:i??!1,onChange:e=>{e?(u.onOpen(),document.dispatchEvent(new CustomEvent(x))):u.onClose(),a?.(e)},caller:S}),P=r.useMemo(()=>T?j.current?"delayed-open":"instant-open":"closed",[T]),_=r.useCallback(()=>{window.clearTimeout(b.current),b.current=0,j.current=!1,I(!0)},[I]),$=r.useCallback(()=>{window.clearTimeout(b.current),b.current=0,I(!1)},[I]),O=r.useCallback(()=>{window.clearTimeout(b.current),b.current=window.setTimeout(()=>{j.current=!0,I(!0),b.current=0},k)},[k,I]);return r.useEffect(()=>()=>{b.current&&(window.clearTimeout(b.current),b.current=0)},[]),(0,p.jsx)(s.F,{...f,children:(0,p.jsx)(E,{scope:t,contentId:g,open:T,stateAttribute:P,trigger:h,onTriggerChange:y,onTriggerEnter:r.useCallback(()=>{u.isOpenDelayedRef.current?O():_()},[u.isOpenDelayedRef,O,_]),onTriggerLeave:r.useCallback(()=>{w?$():(window.clearTimeout(b.current),b.current=0)},[$,w]),onOpen:_,onClose:$,disableHoverableContent:w,children:n})})};I.displayName=S;var P="TooltipTrigger",_=r.forwardRef((e,t)=>{let{__scopeTooltip:i,...a}=e,l=T(P,i),c=C(P,i),d=v(i),f=r.useRef(null),m=(0,o.j)(t,f,l.onTriggerChange),h=r.useRef(!1),y=r.useRef(!1),g=r.useCallback(()=>h.current=!1,[]);return r.useEffect(()=>()=>document.removeEventListener("pointerup",g),[g]),(0,p.jsx)(s.g,{asChild:!0,...d,children:(0,p.jsx)(u.V.button,{"aria-describedby":l.open?l.contentId:void 0,"data-state":l.stateAttribute,...a,ref:m,onPointerMove:(0,n.f)(e.onPointerMove,e=>{"touch"!==e.pointerType&&(y.current||c.isPointerInTransitRef.current||(l.onTriggerEnter(),y.current=!0))}),onPointerLeave:(0,n.f)(e.onPointerLeave,()=>{l.onTriggerLeave(),y.current=!1}),onPointerDown:(0,n.f)(e.onPointerDown,()=>{l.open&&l.onClose(),h.current=!0,document.addEventListener("pointerup",g,{once:!0})}),onFocus:(0,n.f)(e.onFocus,()=>{h.current||l.onOpen()}),onBlur:(0,n.f)(e.onBlur,l.onClose),onClick:(0,n.f)(e.onClick,l.onClose)})})});_.displayName=P;var $="TooltipPortal",[O,z]=g($,{forceMount:void 0}),A=e=>{let{__scopeTooltip:t,forceMount:r,children:n,container:o}=e,i=T($,t);return(0,p.jsx)(O,{scope:t,forceMount:r,children:(0,p.jsx)(d.f,{present:r||i.open,children:(0,p.jsx)(c.f,{asChild:!0,container:o,children:n})})})};A.displayName=$;var L="TooltipContent",R=r.forwardRef((e,t)=>{let r=z(L,e.__scopeTooltip),{forceMount:n=r.forceMount,side:o="top",...i}=e,a=T(L,e.__scopeTooltip);return(0,p.jsx)(d.f,{present:n||a.open,children:a.disableHoverableContent?(0,p.jsx)(B,{side:o,...i,ref:t}):(0,p.jsx)(M,{side:o,...i,ref:t})})}),M=r.forwardRef((e,t)=>{let n=T(L,e.__scopeTooltip),i=C(L,e.__scopeTooltip),a=r.useRef(null),l=(0,o.j)(t,a),[s,c]=r.useState(null),{trigger:d,onClose:u}=n,f=a.current,{onPointerInTransitChange:m}=i,h=r.useCallback(()=>{c(null),m(!1)},[m]),y=r.useCallback((e,t)=>{let r,n=e.currentTarget,o={x:e.clientX,y:e.clientY},i=function(e,t){let r=Math.abs(t.top-e.y),n=Math.abs(t.bottom-e.y),o=Math.abs(t.right-e.x),i=Math.abs(t.left-e.x);switch(Math.min(r,n,o,i)){case i:return"left";case o:return"right";case r:return"top";case n:return"bottom";default:throw Error("unreachable")}}(o,n.getBoundingClientRect());c(((r=[...function(e,t,r=5){let n=[];switch(t){case"top":n.push({x:e.x-r,y:e.y+r},{x:e.x+r,y:e.y+r});break;case"bottom":n.push({x:e.x-r,y:e.y-r},{x:e.x+r,y:e.y-r});break;case"left":n.push({x:e.x+r,y:e.y-r},{x:e.x+r,y:e.y+r});break;case"right":n.push({x:e.x-r,y:e.y-r},{x:e.x-r,y:e.y+r})}return n}(o,i),...function(e){let{top:t,right:r,bottom:n,left:o}=e;return[{x:o,y:t},{x:r,y:t},{x:r,y:n},{x:o,y:n}]}(t.getBoundingClientRect())].slice()).sort((e,t)=>e.x<t.x?-1:e.x>t.x?1:e.y<t.y?-1:1*!!(e.y>t.y)),function(e){if(e.length<=1)return e.slice();let t=[];for(let r=0;r<e.length;r++){let n=e[r];for(;t.length>=2;){let e=t[t.length-1],r=t[t.length-2];if((e.x-r.x)*(n.y-r.y)>=(e.y-r.y)*(n.x-r.x))t.pop();else break}t.push(n)}t.pop();let r=[];for(let t=e.length-1;t>=0;t--){let n=e[t];for(;r.length>=2;){let e=r[r.length-1],t=r[r.length-2];if((e.x-t.x)*(n.y-t.y)>=(e.y-t.y)*(n.x-t.x))r.pop();else break}r.push(n)}return(r.pop(),1===t.length&&1===r.length&&t[0].x===r[0].x&&t[0].y===r[0].y)?t:t.concat(r)}(r))),m(!0)},[m]);return r.useEffect(()=>()=>h(),[h]),r.useEffect(()=>{if(d&&f){let e=e=>y(e,f),t=e=>y(e,d);return d.addEventListener("pointerleave",e),f.addEventListener("pointerleave",t),()=>{d.removeEventListener("pointerleave",e),f.removeEventListener("pointerleave",t)}}},[d,f,y,h]),r.useEffect(()=>{if(s){let e=e=>{let t=e.target,r={x:e.clientX,y:e.clientY},n=d?.contains(t)||f?.contains(t),o=!function(e,t){let{x:r,y:n}=e,o=!1;for(let e=0,i=t.length-1;e<t.length;i=e++){let a=t[e],l=t[i],s=a.x,c=a.y,d=l.x,u=l.y;c>n!=u>n&&r<(d-s)*(n-c)/(u-c)+s&&(o=!o)}return o}(r,s);n?h():o&&(h(),u())};return document.addEventListener("pointermove",e),()=>document.removeEventListener("pointermove",e)}},[d,f,s,u,h]),(0,p.jsx)(B,{...e,ref:l})}),[N,W]=g(S,{isInside:!1}),F=((t=({children:e})=>(0,p.jsx)(p.Fragment,{children:e})).displayName="TooltipContent.Slottable",t.__radixId=f,t),B=r.forwardRef((e,t)=>{let{__scopeTooltip:n,children:o,"aria-label":i,onEscapeKeyDown:l,onPointerDownOutside:c,...d}=e,u=T(L,n),f=v(n),{onClose:m}=u;return r.useEffect(()=>(document.addEventListener(x,m),()=>document.removeEventListener(x,m)),[m]),r.useEffect(()=>{if(u.trigger){let e=e=>{let t=e.target;t?.contains(u.trigger)&&m()};return window.addEventListener("scroll",e,{capture:!0}),()=>window.removeEventListener("scroll",e,{capture:!0})}},[u.trigger,m]),(0,p.jsx)(a.f,{asChild:!0,disableOutsidePointerEvents:!1,onEscapeKeyDown:l,onPointerDownOutside:c,onFocusOutside:e=>e.preventDefault(),onDismiss:m,children:(0,p.jsxs)(s.c,{"data-state":u.stateAttribute,...f,...d,ref:t,style:{...d.style,"--radix-tooltip-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-tooltip-content-available-width":"var(--radix-popper-available-width)","--radix-tooltip-content-available-height":"var(--radix-popper-available-height)","--radix-tooltip-trigger-width":"var(--radix-popper-anchor-width)","--radix-tooltip-trigger-height":"var(--radix-popper-anchor-height)"},children:[(0,p.jsx)(F,{children:o}),(0,p.jsx)(N,{scope:n,isInside:!0,children:(0,p.jsx)(y,{id:u.contentId,role:"tooltip",children:i||o})})]})})});R.displayName=L;var D="TooltipArrow",U=r.forwardRef((e,t)=>{let{__scopeTooltip:r,...n}=e,o=v(r);return W(D,r).isInside?null:(0,p.jsx)(s.j,{...o,...n,ref:t})});U.displayName=D,e.s(["j",0,U,"c",0,R,"z",0,A,"g",0,j,"F",0,I,"d",0,_],186336)},355661,e=>{"use strict";e.s(["f",0,function(){let e=new Set,t=[],r=()=>(function(e){if("u"<typeof window)return;let t=t=>e(t.detail);return window.addEventListener("eip6963:announceProvider",t),window.dispatchEvent(new CustomEvent("eip6963:requestProvider")),()=>window.removeEventListener("eip6963:announceProvider",t)})(r=>{t.some(({info:e})=>e.uuid===r.info.uuid)||(t=[...t,r],e.forEach(e=>e(t,{added:[r]})))}),n=r();return{_listeners:()=>e,clear(){e.forEach(e=>e([],{removed:[...t]})),t=[]},destroy(){this.clear(),e.clear(),n?.()},findProvider:({rdns:e})=>t.find(t=>t.info.rdns===e),getProviders:()=>t,reset(){this.clear(),n?.(),n=r()},subscribe:(r,{emitImmediately:n}={})=>(e.add(r),n&&r(t,{added:t}),()=>e.delete(r))}}],355661)},363178,e=>{"use strict";var t=e.i(271645),r=(e,t,r,n,o,i,a,l)=>{let s=document.documentElement,c=["light","dark"];function d(t){var r;(Array.isArray(e)?e:[e]).forEach(e=>{let r="class"===e,n=r&&i?o.map(e=>i[e]||e):o;r?(s.classList.remove(...n),s.classList.add(i&&i[t]?i[t]:t)):s.setAttribute(e,t)}),r=t,l&&c.includes(r)&&(s.style.colorScheme=r)}if(n)d(n);else try{let e=localStorage.getItem(t)||r,n=a&&"system"===e?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":e;d(n)}catch(e){}},n=["light","dark"],o="(prefers-color-scheme: dark)",i="u"<typeof window,a=t.createContext(void 0),l={setTheme:e=>{},themes:[]},s=["light","dark"],c=({forcedTheme:e,disableTransitionOnChange:r=!1,enableSystem:i=!0,enableColorScheme:l=!0,storageKey:c="theme",themes:m=s,defaultTheme:h=i?"system":"light",attribute:y="data-theme",value:g,children:b,nonce:v,scriptProps:w})=>{let[x,k]=t.useState(()=>u(c,h)),[C,j]=t.useState(()=>"system"===x?f():x),S=g?Object.values(g):m,E=t.useCallback(e=>{let t=e;if(!t)return;"system"===e&&i&&(t=f());let o=g?g[t]:t,a=r?p(v):null,s=document.documentElement,c=e=>{"class"===e?(s.classList.remove(...S),o&&s.classList.add(o)):e.startsWith("data-")&&(o?s.setAttribute(e,o):s.removeAttribute(e))};if(Array.isArray(y)?y.forEach(c):c(y),l){let e=n.includes(h)?h:null,r=n.includes(t)?t:e;s.style.colorScheme=r}null==a||a()},[v]),T=t.useCallback(e=>{let t="function"==typeof e?e(x):e;k(t);try{localStorage.setItem(c,t)}catch(e){}},[x]),I=t.useCallback(t=>{j(f(t)),"system"===x&&i&&!e&&E("system")},[x,e]);t.useEffect(()=>{let e=window.matchMedia(o);return e.addListener(I),I(e),()=>e.removeListener(I)},[I]),t.useEffect(()=>{let e=e=>{e.key===c&&(e.newValue?k(e.newValue):T(h))};return window.addEventListener("storage",e),()=>window.removeEventListener("storage",e)},[T]),t.useEffect(()=>{E(null!=e?e:x)},[e,x]);let P=t.useMemo(()=>({theme:x,setTheme:T,forcedTheme:e,resolvedTheme:"system"===x?C:x,themes:i?[...m,"system"]:m,systemTheme:i?C:void 0}),[x,T,e,C,i,m]);return t.createElement(a.Provider,{value:P},t.createElement(d,{forcedTheme:e,storageKey:c,attribute:y,enableSystem:i,enableColorScheme:l,defaultTheme:h,value:g,themes:m,nonce:v,scriptProps:w}),b)},d=t.memo(({forcedTheme:e,storageKey:n,attribute:o,enableSystem:i,enableColorScheme:a,defaultTheme:l,value:s,themes:c,nonce:d,scriptProps:u})=>{let p=JSON.stringify([o,n,l,e,c,s,i,a]).slice(1,-1);return t.createElement("script",{...u,suppressHydrationWarning:!0,nonce:"u"<typeof window?d:"",dangerouslySetInnerHTML:{__html:`(${r.toString()})(${p})`}})}),u=(e,t)=>{let r;if(!i){try{r=localStorage.getItem(e)||void 0}catch(e){}return r||t}},p=e=>{let t=document.createElement("style");return e&&t.setAttribute("nonce",e),t.appendChild(document.createTextNode("*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}")),document.head.appendChild(t),()=>{window.getComputedStyle(document.body),setTimeout(()=>{document.head.removeChild(t)},1)}},f=e=>(e||(e=window.matchMedia(o)),e.matches?"dark":"light");e.s(["J",0,e=>t.useContext(a)?t.createElement(t.Fragment,null,e.children):t.createElement(c,{...e}),"i",0,()=>{var e;return null!=(e=t.useContext(a))?e:l}])},90317,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0});var n={bindSnapshot:function(){return d},createAsyncLocalStorage:function(){return s},createSnapshot:function(){return u},getOrCreateGlobalAsyncLocalStorage:function(){return c}};for(var o in n)Object.defineProperty(r,o,{enumerable:!0,get:n[o]});let i=Error("Invariant: AsyncLocalStorage accessed in runtime where it is not available");class a{disable(){throw i}getStore(){}run(){throw i}exit(){throw i}enterWith(){throw i}static bind(e){return e}}let l="u">typeof globalThis&&globalThis.AsyncLocalStorage;function s(){return l?new l:new a}function c(e){let t=Symbol.for(`@next/${e}@16.4.5`),r=globalThis;return r[t]??=s()}function d(e){return l?l.bind(e):a.bind(e)}function u(){return l?l.snapshot():function(e,...t){return e(...t)}}},242344,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"workAsyncStorageInstance",{enumerable:!0,get:function(){return n}});let n=(0,e.r(90317).getOrCreateGlobalAsyncLocalStorage)("work-async-storage")},563599,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"workAsyncStorage",{enumerable:!0,get:function(){return n.workAsyncStorageInstance}});let n=e.r(242344)},770703,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"default",{enumerable:!0,get:function(){return o}});let n=e.r(555682)._(e.r(869093));function o(e,t){let r={};"function"==typeof e&&(r.loader=e);let o={...r,...t};return(0,n.default)({...o,modules:o.loadableGenerated?.modules})}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},309885,(e,t,r)=>{"use strict";function n(e){return e.split("/").map(e=>encodeURIComponent(e)).join("/")}Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"encodeURIPath",{enumerable:!0,get:function(){return n}})},667585,(e,t,r)=>{"use strict";e.i(247167),Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"BailoutToCSRForNextDynamic",{enumerable:!0,get:function(){return a}});let n=e.r(271645),o=e.r(174080);e.r(132061);let i=e.r(349354).createReactBrowserBailoutReason.bind(null,"next/dynamic");function a({children:e}){return(0,n.use)((0,o.browser)(i)),e}},869093,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"default",{enumerable:!0,get:function(){return c}});let n=e.r(843476),o=e.r(271645),i=e.r(667585),a=e.r(652157);function l(e){return{default:e&&"default"in e?e.default:e}}let s={loader:()=>Promise.resolve(l(()=>null)),loading:null,ssr:!0},c=function(e){let t={...s,...e},r=(0,o.lazy)(()=>t.loader().then(l)),c=t.loading;function d(e){let l=c?(0,n.jsx)(c,{isLoading:!0,pastDelay:!0,error:null}):null,s=!t.ssr||!!t.loading,d=s?o.Suspense:o.Fragment,u=t.ssr?(0,n.jsxs)(n.Fragment,{children:["u"<typeof window?(0,n.jsx)(a.PreloadChunks,{moduleIds:t.modules}):null,(0,n.jsx)(r,{...e})]}):(0,n.jsx)(i.BailoutToCSRForNextDynamic,{children:(0,n.jsx)(r,{...e})});return(0,n.jsx)(d,{...s?{fallback:l}:{},children:u})}return d.displayName="LoadableComponent",d}},652157,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"PreloadChunks",{enumerable:!0,get:function(){return s}});let n=e.r(843476),o=e.r(174080),i=e.r(563599),a=e.r(309885),l=e.r(543369);function s({moduleIds:e}){if("u">typeof window)return null;let t=i.workAsyncStorage.getStore();if(void 0===t)return null;let r=[];if(t.reactLoadableManifest&&e){let n=t.reactLoadableManifest;for(let t of e){if(!n[t])continue;let e=n[t].files;r.push(...e)}}if(0===r.length)return null;let c=(0,l.getAssetTokenQuery)();return(0,n.jsx)(n.Fragment,{children:r.map(e=>{let r=`${t.assetPrefix}/_next/${(0,a.encodeURIPath)(e)}${c}`;return e.endsWith(".css")?(0,n.jsx)("link",{precedence:"dynamic",href:r,rel:"stylesheet",as:"style",nonce:t.nonce},e):((0,o.preload)(r,{as:"script",fetchPriority:"low",nonce:t.nonce}),null)})})}},349354,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0});var n={createReactBrowserBailoutReason:function(){return a},getReactBrowserBailoutReason:function(){return l},isNextBrowserBailoutError:function(){return s}};for(var o in n)Object.defineProperty(r,o,{enumerable:!0,get:n[o]});let i=Symbol.for("next.browser-bailout-reason");function a(e){return{$$typeof:i,reason:e}}function l(e){let t=e?.cause;return t?.$$typeof===i?t.reason:void 0}function s(e){return void 0!==l(e)}},8597,e=>{"use strict";var t=e.i(271645);let r=(0,t.createContext)(null),n={didCatch:!1,error:null};class o extends t.Component{constructor(e){super(e),this.resetErrorBoundary=this.resetErrorBoundary.bind(this),this.state=n}static getDerivedStateFromError(e){return{didCatch:!0,error:e}}resetErrorBoundary(...e){let{error:t}=this.state;null!==t&&(this.props.onReset?.({args:e,reason:"imperative-api"}),this.setState(n))}componentDidCatch(e,t){this.props.onError?.(e,t)}componentDidUpdate(e,t){let{didCatch:r}=this.state,{resetKeys:o}=this.props;r&&null!==t.error&&function(e=[],t=[]){return e.length!==t.length||e.some((e,r)=>!Object.is(e,t[r]))}(e.resetKeys,o)&&(this.props.onReset?.({next:o,prev:e.resetKeys,reason:"keys"}),this.setState(n))}render(){let{children:e,fallbackRender:n,FallbackComponent:o,fallback:i}=this.props,{didCatch:a,error:l}=this.state,s=e;if(a){let e={error:l,resetErrorBoundary:this.resetErrorBoundary};if("function"==typeof n)s=n(e);else if(o)s=(0,t.createElement)(o,e);else if(void 0!==i)s=i;else throw l}return(0,t.createElement)(r.Provider,{value:{didCatch:a,error:l,resetErrorBoundary:this.resetErrorBoundary}},s)}}e.s(["f",0,o])},288398,e=>{"use strict";var t=e.i(843476),r=e.i(271645),n=e.i(519441);let o="dev-overlay-hidden-until",i="development"===n.z.nodeEnv;e.s(["DevOverlay",0,()=>{let[e,a]=(0,r.useState)(!1),[l,s]=(0,r.useState)(!0);(0,r.useEffect)(()=>{let e=localStorage.getItem(o);(!e||Date.now()>Number(e))&&(localStorage.removeItem(o),s(!1))},[]);let c=i?n.z.buildChain.id:null,d=[n.z.branchCroppedName,c].filter(Boolean).join(" | ");if(l||!d)return null;let u=e=>{null===e||localStorage.setItem(o,String(Date.now()+e)),s(!0),a(!1)};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("div",{onClick:()=>a(!0),className:"fixed right-0 bottom-0 z-9999 cursor-pointer rounded-tl-md bg-gray-500/50 px-2 py-0 font-mono text-[10px] text-gray-200 hover:bg-black",children:d}),e&&(0,t.jsx)("div",{className:"fixed inset-0 z-10000 flex items-center justify-center bg-black/50",onClick:()=>a(!1),children:(0,t.jsxs)("div",{className:"flex flex-col gap-2 rounded-lg bg-zinc-900 p-4 shadow-xl",onClick:e=>e.stopPropagation(),children:[(0,t.jsx)("p",{className:"mb-2 text-sm text-gray-300",children:"Hide dev overlay?"}),(0,t.jsx)("button",{type:"button",onClick:()=>u(null),className:"rounded-sm bg-zinc-700 px-3 py-1.5 text-sm text-white hover:bg-zinc-600",children:"Until reload"}),(0,t.jsx)("button",{type:"button",onClick:()=>u(864e5),className:"rounded-sm bg-zinc-700 px-3 py-1.5 text-sm text-white hover:bg-zinc-600",children:"For 1 day"}),(0,t.jsx)("button",{type:"button",onClick:()=>u(2592e6),className:"rounded-sm bg-zinc-700 px-3 py-1.5 text-sm text-white hover:bg-zinc-600",children:"For 30 days"})]})})]})}])},675028,e=>{"use strict";let t,r;var n=e.i(843476),o=e.i(473815),i=e.i(924571),i=i,a=e.i(200057),l=e.i(574983),s=e.i(271645),c=e.i(210920),d=e.i(527094),u=e.i(794702),p=e.i(681592),f=e.i(326295),m=e.i(379231),m=m,h=i,y=e.i(116693),g=e.i(461167);let b=async(e,t)=>{let r=await Promise.all(e.map(async e=>{let r=await e.getEthereumProvider(),n=(0,g.f)(e),o=t.connectors.find(e=>e.id===n);if(o)return o;let i=(0,u.f)({target:{provider:r,id:n,name:e.meta.name,icon:"string"==typeof e.meta.icon?e.meta.icon:void 0}});return t._internal.connectors.setup(i)}));return t._internal.connectors.setState(r),r},v=async(e,t,r)=>{let n=t.id;await Promise.all([r.storage?.removeItem(`${n}.disconnected`),r.storage?.setItem("recentConnectorId",n)]);let o=Number(e.chainId.replace("eip155:",""));r.chains.find(e=>e.id===o)||(o=r.chains[0].id);let i=new Map([[t.uid,{accounts:[e.address],chainId:o,connector:t}]]);r.setState(e=>({...e,chainId:o,connections:i,current:t.uid,status:"connected"}))},w=({children:e,setActiveWalletForWagmi:t})=>((({setActiveWalletForWagmi:e})=>{let{wallets:t,ready:r}=(0,p.f)(),{user:n}=(0,f.f)(),o=(0,c.f)(),{reconnect:i}=(0,d.f)();(0,m.c)({onSuccess:async({wallet:t})=>{let r=(0,g.f)(t);await o.storage?.removeItem(`${r}.disconnected`),!e&&(await o.storage?.setItem("recentConnectorId",r),o.connectors.some(e=>e.id===r)&&i())}}),(0,h.M)({onSuccess:async({wallet:t})=>{let r=(0,g.f)(t);await o.storage?.removeItem(`${r}.disconnected`),!e&&(await o.storage?.setItem("recentConnectorId",r),o.connectors.some(e=>e.id===r)&&i())}}),(0,y.f)({onComplete:async({user:e,loginAccount:t})=>{if(!t||"wallet"===t.type)return;let r=e.linkedAccounts.filter(e=>"wallet"===e.type&&"privy"===e.walletClientType);0!==r.length&&(await o.storage?.removeItem("io.privy.wallet.disconnected"),await Promise.all(r.map(async e=>{let t=`io.privy.wallet.${e.address}`;await o.storage?.removeItem(`${t}.disconnected`)})),"connected"!==o.state.status&&i())}}),(0,s.useEffect)(()=>{e&&(async()=>{let r=e({wallets:t,user:n});if(!r){var a;return(a=o)._internal.connectors.setState([]),a.setState(e=>({chainId:e.chainId,connections:new Map,current:null,status:"disconnected"})),void i()}let[l]=await b([r],o);l?(await v(r,l,o),i()):console.error(`Failed to setup connector for ${r.address}`)})()},[t,n,e]),(0,s.useEffect)(()=>{e||b(t,o).then(async()=>{if(!r||"connected"===o.state.status)return;let e=await o.storage?.getItem("recentConnectorId");e&&await o.storage?.getItem(`${e}.disconnected`)||i()})},[t,!e,r])})({setActiveWalletForWagmi:t}),(0,n.jsx)(n.Fragment,{children:e})),x=({children:e,setActiveWalletForWagmi:t,...r})=>(0,n.jsx)(l.Z,{reconnectOnMount:!1,...r,children:(0,n.jsx)(w,{setActiveWalletForWagmi:t,children:e})});var k=e.i(619273),C=e.i(58345),j=e.i(317751),S=e.i(912598),E=function(){return null},T=e.i(363178),I=e.i(770703),P=e.i(307075),_=e.i(746256),$=e.i(939786),O=e.i(321960),z=e.i(519441),A=e.i(819750),L=e.i(999752),R=e.i(725101),M=e.i(110163),N=e.i(792890),W=e.i(198464),F=e.i(875664),B=e.i(967495),D=e.i(618566),U=e.i(78658),q=e.i(546475);let K=()=>{let e=(0,S.d)(),t=(0,D.usePathname)(),{ready:r,authenticated:n}=(0,f.f)(),o=r&&n,{data:i}=(0,q.j)();return(0,s.useEffect)(()=>{o&&i&&e.invalidateQueries({queryKey:["categories","infinite"]})},[o,i,e]),(0,s.useEffect)(()=>{o&&i&&(e.invalidateQueries({queryKey:["category"],predicate:e=>2!==e.queryKey.length}),e.invalidateQueries({queryKey:(0,U.E)("auth")}))},[o,i,t,e]),null};var H=e.i(490740),Q=e.i(894251),G=e.i(423976);let V=()=>{let{ready:e,authenticated:t,getAccessToken:r}=(0,f.f)(),{activeAddress:n}=(0,L.useWalletAddress)(),o=(0,S.d)(),i=(0,s.useRef)(null);return(0,s.useEffect)(()=>{let r=e&&t&&n?n:null;i.current&&i.current!==r&&(0,Q.j)(),i.current=r},[e,t,n]),(0,s.useEffect)(()=>e&&t&&n?((0,H.G)(async()=>{let e=(0,Q.M)(),t=await (0,q.t)({address:n,getAccessToken:r});return(0,Q.E)(e)?((0,q.E)(t,n),o.setQueryData((0,G.c)(n),t),t):null}),()=>(0,H.G)(null)):void(0,H.G)(null),[e,t,n,r,o]),null};var Y=e.i(759801),J=e.i(8597);let X=(0,s.lazy)(()=>e.A(103301).then(e=>({default:e.FunkitIsland}))),Z=()=>((0,s.useEffect)(()=>()=>Y.c.setState({failed:!1}),[]),(0,n.jsx)(J.f,{fallback:null,onError:e=>{(0,F.W)("Funkit island failed",{error:e}),Y.c.setState({failed:!0})},children:(0,n.jsx)(s.Suspense,{fallback:null,children:(0,n.jsx)(X,{})})})),ee=()=>{let{ready:e,authenticated:t}=(0,f.f)();return z.z.keys.funkitApiKey&&e&&t?(0,n.jsx)(Z,{}):null};var et=e.i(730967);let er=new WeakMap,en=()=>{let e=(0,S.d)(),t=(0,et.t)((0,D.usePathname)());return(0,s.useEffect)(()=>{let r=er.get(e);er.set(e,t),r&&r!==t&&e.invalidateQueries()},[t,e]),null},eo=({children:e,...t})=>(0,n.jsx)(T.J,{attribute:"class",defaultTheme:"system",enableSystem:!0,disableTransitionOnChange:!0,...t,children:e}),ei=(0,I.default)(()=>e.A(629339).then(e=>e.Next13ProgressBar),{loadableGenerated:{modules:[438358]},ssr:!1}),ea=(r={chains:[...o.H,z.z.buildChain],transports:{...(()=>{let e={};for(let t of o.H){let r=o.z[t.id]?.fallbackRpcUrls;if(r&&r.length>0){let n=t.id===N.f.id?r.map(e=>(0,M.f)(e)):[(0,M.f)(),...r.map(e=>(0,M.f)(e))];e[t.id]=(0,P.f)(n)}else e[t.id]=(0,M.f)()}return e})(),[O.f.id]:(0,P.f)([(0,B.x)("https://eth.drpc.org"),(0,B.x)("https://ethereum-rpc.publicnode.com"),(0,B.x)("https://mainnet.gateway.tenderly.co")]),[_.f.id]:B.K,[$.f.id]:B.K}},(0,a.f)({ssr:!0,...r,connectors:r.connectors?.filter(e=>"mock"===e.type),multiInjectedProviderDiscovery:!1})),el=(e,t)=>{if((0,W.x)(t))return!1;let r=t instanceof W.a?t.clientError.response?.status:void 0;return(void 0===r||!(r>=400)||!(r<500))&&e<3},es=()=>new j.f({queryCache:new C.f({onError:e=>{(0,F.W)("React Query",{error:e})}}),defaultOptions:{queries:{staleTime:2e4,refetchOnWindowFocus:!1,retry:el}}}),ec=["binance","okx_wallet","metamask","rabby_wallet","coinbase_wallet","backpack","detected_ethereum_wallets","wallet_connect","rainbow","phantom","zerion","cryptocom","uniswap","universal_profile","bybit_wallet","ronin_wallet","haha_wallet","safe","solflare","bitget_wallet","kraken_wallet","jupiter"],ed=({children:e})=>{let{resolvedTheme:t}=(0,T.i)();return(0,n.jsx)(i.z,{appId:z.z.keys.privyAppId,config:{defaultChain:z.z.buildChain,supportedChains:[z.z.buildChain],loginMethods:["wallet","twitter","email","google"],walletConnectCloudProjectId:z.z.keys.walletConnectProjectId,embeddedWallets:{showWalletUIs:!1,ethereum:{createOnLogin:"all-users"}},mfa:{noPromptOnMfaRequired:!1},appearance:{theme:"dark"===t?"dark":"light",accentColor:"#6E57F9",logo:"/images/brand.png",walletChainType:"ethereum-only",walletList:[...ec]}},children:e})};e.s(["ClientProvider",0,({children:e,nonce:r})=>{let o=k.l?es():(t||(t=es()),t);return(0,n.jsx)(eo,{defaultTheme:"system",nonce:r,children:(0,n.jsxs)(ed,{children:[(0,n.jsxs)(S.P,{client:o,children:[(0,n.jsx)(x,{config:ea,children:(0,n.jsxs)(L.WalletAddressProvider,{children:[(0,n.jsx)(V,{}),(0,n.jsx)(A.o,{children:(0,n.jsx)(R.g,{delayDuration:100,children:e})}),(0,n.jsx)(K,{}),(0,n.jsx)(en,{}),(0,n.jsx)(ee,{})]})}),(0,n.jsx)(E,{initialIsOpen:!1})]}),(0,n.jsx)(ei,{height:"4px",color:"#a56eff",showOnShallow:!0,options:{showSpinner:!1}})]})})}],675028)},759801,e=>{"use strict";var t=e.i(806344),r=e.i(519441);let n={ready:!1,failed:!1,startDeposit:()=>{},beginWithdrawal:async()=>{},deposits:void 0,withdrawals:void 0,userInfoId:void 0,historyUserIds:{},historyByUserId:{}},o=(0,t.f)(()=>n);e.s(["h",0,e=>(o.setState(t=>{let r={...t.historyUserIds};for(let t of e)r[t]=(r[t]??0)+1;return{historyUserIds:r}}),()=>o.setState(t=>{let r={...t.historyUserIds};for(let t of e){let e=(r[t]??0)-1;e>0?r[t]=e:delete r[t]}return{historyUserIds:r}})),"H",0,()=>o.setState(({historyUserIds:e,failed:t})=>({...n,historyUserIds:e,failed:t})),"c",0,o,"N",0,()=>o(e=>r.z.keys.funkitApiKey?e.ready?"ready":e.failed?"failed":"loading":"disabled")])},819750,148326,e=>{"use strict";var t=e.i(843476),r=e.i(271645),n=e.i(741100),o=e.i(326295),i=e.i(954616),a=e.i(912598),l=e.i(948148),s=e.i(806344),c=e.i(266027),d=e.i(748696),u=e.i(999752),p=e.i(546475),f=e.i(914930),m=e.i(376827),h=e.i(105602);let y=["bookmarkedSeries"],g=new Map,b=(0,n.f)(`
  query GetBookmarkedSeries(
    $marketsFilter: CategoryMarketsFilterInput
    $withAdditionalCategories: Boolean = false
  ) {
    bookmarkedSeries {
      series {
        slug
        symbol
        intervalSeconds
      }
      currentRound {
        ...CategoryFeedCard
      }
      nextRoundStartsAt
      bookmarkedAt
    }
  }
`);e.s(["$",0,y,"c",0,e=>g.get(e),"t",0,({enabled:e})=>{let{ready:t,authenticated:r}=(0,o.f)(),{activeAddress:n}=(0,u.useWalletAddress)(),{data:i,isError:a}=(0,p.j)(),l=(0,h.useMarketPageQueryPolicy)("GetBookmarkedSeries"),s=(0,c.useQuery)({queryKey:[...y,n],queryFn:e=>l.execute(e,async e=>{let t=await (0,f.T)({query:b,params:{marketsFilter:{status:"OPEN"}},requestHeaders:{Authorization:`Bearer ${i}`},...e});for(let{series:e,currentRound:r}of t.bookmarkedSeries)r?.imageUrl&&g.set(e.slug,r.imageUrl);return t.bookmarkedSeries}),enabled:e&&r&&!!n&&!!i,refetchOnWindowFocus:!0,refetchInterval:({state:e})=>{let t=(0,m.Y)(e.data??[]);if(void 0===t)return!1;let r=t-Date.now();return r<=0?5e3:Math.min(r,d.$)},...l.queryOptions});return{data:s.data,isPending:e&&(!t||r&&!!n&&!a&&s.isPending&&0===s.failureCount)}}],148326),e.i(596380);var v=e.i(340065);let w=()=>{let e=(0,l.r)("Bookmark"),t=(0,v.f)();return(0,r.useCallback)(()=>t({title:e("couldNotUpdate"),description:e("pleaseTryAgain"),colorScheme:"failure"}),[e,t])},x=(0,n.f)(`
  mutation BookmarkCategory($data: BookmarkCategoryInput!) {
    bookmarkCategory(data: $data)
  }
`),k=(0,n.f)(`
  mutation UnbookmarkCategory($data: UnbookmarkCategoryInput!) {
    unbookmarkCategory(data: $data)
  }
`),C=(0,n.f)(`
  mutation UnbookmarkSeries($data: UnbookmarkSeriesInput!) {
    unbookmarkSeries(data: $data)
  }
`),j=e=>({Authorization:`Bearer ${e}`}),S=(e,t)=>(0,f.T)({query:x,params:{data:e},requestHeaders:j(t)}),E=(e,t)=>(0,f.T)({query:k,params:{data:e},requestHeaders:j(t)}),T=(e,t)=>(0,f.T)({query:C,params:{data:e},requestHeaders:j(t)}),I=(e,{categoryId:t,onSuccess:r,onError:n})=>{let{refetch:o}=(0,p.j)(),l=(0,a.d)();return(0,i.f)({mutationFn:async({categoryId:t,...r})=>{let{data:n}=await o();await e(r,n)},onSuccess:(e,n)=>{var o=t??n.categoryId;for(let e of[["categories"],["searchCategories"],["featuredCategories"],["hero-markets"],y])l.invalidateQueries({queryKey:e});o&&l.invalidateQueries({queryKey:["category",o]}),r?.()},onError:n})},P=(0,s.f)(e=>({overrides:{},setOverride:(t,r)=>e(e=>({overrides:{...e.overrides,[t]:r}})),clearOverrides:()=>e({overrides:{}})})),_=(0,r.createContext)(null);e.s(["o",0,({children:e})=>{let{ready:n,authenticated:i,login:a}=(0,o.f)(),l=(0,v.f)(),{mutateAsync:s}=I(S,{}),{mutateAsync:c}=I(E,{}),d=P(e=>e.setOverride),u=(0,r.useCallback)(async({categoryId:e,categorySlug:t,isBookmarked:r,errorToast:o})=>{if(n&&!i)return void a();try{r?(await c({categorySlug:t,categoryId:e}),d(e,!1)):(await s({categorySlug:t,categoryId:e}),d(e,!0))}catch(e){console.error("Failed to toggle bookmark",e),l({...o,colorScheme:"failure"})}},[n,i,a,s,c,d,l]),p=(0,r.useMemo)(()=>({toggle:u}),[u]);return(0,t.jsx)(_.Provider,{value:p,children:e})},"p",0,e=>I(S,{categoryId:e,onError:w()}),"t",0,({categoryId:e,isBookmarkedByUser:t})=>{let n=(0,r.useContext)(_);if(!n)throw Error("useToggleBookmarkCategory must be used within a BookmarkProvider");let o=(0,l.r)("Bookmark"),i=P(t=>t.overrides[e])??t,a=(0,r.useCallback)(t=>n.toggle({categoryId:e,categorySlug:t,isBookmarked:i,errorToast:{title:o("couldNotUpdate"),description:o("pleaseTryAgain")}}),[n,e,i,o]);return{isBookmarked:i,toggleBookmark:a}},"m",0,e=>I(E,{categoryId:e,onError:w()}),"i",0,()=>{let e=(0,a.d)();return I(T,{onSuccess:()=>{P.getState().clearOverrides(),e.invalidateQueries({queryKey:["category"]})},onError:w()})}],819750)},725101,e=>{"use strict";var t=e.i(843476),r=e.i(271645),n=e.i(186336),o=e.i(67290),i=e.i(551360),a=e.i(862580);let l=n.g,s=n.F,c=n.z,d=n.d,u=n.j,p=({className:e,sideOffset:r=4,ref:o,...a})=>(0,t.jsx)(n.c,{ref:o,sideOffset:r,className:(0,i.f)("token-detail rounded-button bg-ui-inverse text-inverse animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-w-[90vw] overflow-hidden px-3 py-2 whitespace-pre-wrap shadow-md",e),...a});e.s(["W",0,({children:e,content:n,ref:i,open:l,...f})=>{let[m,h]=(0,r.useState)(!1),y=(0,o.f)({minWidth:(0,a.f)("lg")});return(0,t.jsxs)(s,{open:l??m,delayDuration:y?void 0:0,onOpenChange:h,children:[(0,t.jsx)(d,{asChild:!0,onClick:e=>{y||(e.preventDefault(),e.stopPropagation(),h(!0))},children:e}),(0,t.jsx)(c,{children:(0,t.jsxs)(p,{ref:i,...f,children:[n,(0,t.jsx)(u,{})]})})]})},"Y",0,p,"n",0,c,"g",0,l,"D",0,s,"y",0,d])},376827,e=>{"use strict";var t=e.i(250131);let r=new Map([["btc_300","btc-updown-5m"],["btc_900","btc-updown-15m"],["btc_3600","btc-updown-1h"],["btc_86400","btc-updown-1d"],["eth_300","eth-updown-5m"],["eth_900","eth-updown-15m"],["eth_3600","eth-updown-1h"],["eth_86400","eth-updown-1d"],["bnb_300","bnb-updown-5m"],["bnb_900","bnb-updown-15m"],["bnb_3600","bnb-updown-1h"],["bnb_86400","bnb-updown-1d"],["spy_900","spy-updown-15m"],["qqq_900","qqq-updown-15m"],["amzn_900","amzn-updown-15m"],["avgo_900","avgo-updown-15m"],["googl_900","googl-updown-15m"],["meta_900","meta-updown-15m"],["msft_900","msft-updown-15m"],["mu_900","mu-updown-15m"],["nvda_900","nvda-updown-15m"],["tsm_900","tsm-updown-15m"]]);new Map(Array.from(r,([e,t])=>[t,e])),Array.from(r.values());let n=({symbol:e,intervalSeconds:t})=>`${e.toLowerCase()}_${t}`,o=new Set([300,900]);e.s(["c",0,(e,t)=>{if(0===t.length)return e;let r=new Set(t.map(({series:e})=>n(e))),o=new Set(t.flatMap(({currentRound:e})=>e?[e.id]:[]));return e.filter(({id:e,titleTranslationKey:t})=>!o.has(e)&&!r.has(t?.toLowerCase()??""))},"w",0,e=>{let t;if(!o.has(e.intervalSeconds))return;let i=(t=n(e))?r.get(t):void 0;return i?`/market/${i}`:void 0},"Y",0,e=>{let t=e.flatMap(({currentRound:e,nextRoundStartsAt:t})=>[Date.parse(e?.endsAt??""),Date.parse(t??"")]).filter(e=>!Number.isNaN(e));return t.length>0?Math.min(...t)+1e3:void 0},"E",0,n,"F",0,({now:e,hasCurrentRound:t,nextRoundStartsAt:r,intervalSeconds:n})=>{if(t)return{kind:"live"};let o=Date.parse(r??"");return Number.isNaN(o)?{kind:"noRound"}:o-e<=1e3*n?{kind:"startingSoon",startsAt:o}:{kind:"closed",opensAt:o}},"O",0,e=>(0,t.v)(e.marketVariant)&&e.titleTranslationKey?.split("_")[1]==="300"])}]);