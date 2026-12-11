(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,980797,e=>{"use strict";var t=e.i(677241),r=e.i(24708),n=e.i(550516);e.s(["f",0,function(e,i){return(0,n.f)((0,t.f)(i?.in||e,e),(0,r.f)(i?.in||e))}])},751371,e=>{"use strict";var t=e.i(595727);e.s(["f",0,function(e,r,n){return(0,t.f)(e,-r,n)}])},219298,(e,t,r)=>{"use strict";var n,i="object"==typeof Reflect?Reflect:null,a=i&&"function"==typeof i.apply?i.apply:function(e,t,r){return Function.prototype.apply.call(e,t,r)};n=i&&"function"==typeof i.ownKeys?i.ownKeys:Object.getOwnPropertySymbols?function(e){return Object.getOwnPropertyNames(e).concat(Object.getOwnPropertySymbols(e))}:function(e){return Object.getOwnPropertyNames(e)};var s=Number.isNaN||function(e){return e!=e};function o(){o.init.call(this)}t.exports=o,t.exports.once=function(e,t){return new Promise(function(r,n){var i,a,s;function o(r){e.removeListener(t,l),n(r)}function l(){"function"==typeof e.removeListener&&e.removeListener("error",o),r([].slice.call(arguments))}m(e,t,l,{once:!0}),"error"!==t&&(i=e,a=o,s={once:!0},"function"==typeof i.on&&m(i,"error",a,s))})},o.EventEmitter=o,o.prototype._events=void 0,o.prototype._eventsCount=0,o.prototype._maxListeners=void 0;var l=10;function u(e){if("function"!=typeof e)throw TypeError('The "listener" argument must be of type Function. Received type '+typeof e)}function d(e){return void 0===e._maxListeners?o.defaultMaxListeners:e._maxListeners}function c(e,t,r,n){if(u(r),void 0===(a=e._events)?(a=e._events=Object.create(null),e._eventsCount=0):(void 0!==a.newListener&&(e.emit("newListener",t,r.listener?r.listener:r),a=e._events),s=a[t]),void 0===s)s=a[t]=r,++e._eventsCount;else if("function"==typeof s?s=a[t]=n?[r,s]:[s,r]:n?s.unshift(r):s.push(r),(i=d(e))>0&&s.length>i&&!s.warned){s.warned=!0;var i,a,s,o=Error("Possible EventEmitter memory leak detected. "+s.length+" "+String(t)+" listeners added. Use emitter.setMaxListeners() to increase limit");o.name="MaxListenersExceededWarning",o.emitter=e,o.type=t,o.count=s.length,console&&console.warn&&console.warn(o)}return e}function f(){if(!this.fired)return(this.target.removeListener(this.type,this.wrapFn),this.fired=!0,0==arguments.length)?this.listener.call(this.target):this.listener.apply(this.target,arguments)}function p(e,t,r){var n={fired:!1,wrapFn:void 0,target:e,type:t,listener:r},i=f.bind(n);return i.listener=r,n.wrapFn=i,i}function g(e,t,r){var n=e._events;if(void 0===n)return[];var i=n[t];return void 0===i?[]:"function"==typeof i?r?[i.listener||i]:[i]:r?function(e){for(var t=Array(e.length),r=0;r<t.length;++r)t[r]=e[r].listener||e[r];return t}(i):y(i,i.length)}function h(e){var t=this._events;if(void 0!==t){var r=t[e];if("function"==typeof r)return 1;if(void 0!==r)return r.length}return 0}function y(e,t){for(var r=Array(t),n=0;n<t;++n)r[n]=e[n];return r}function m(e,t,r,n){if("function"==typeof e.on)n.once?e.once(t,r):e.on(t,r);else if("function"==typeof e.addEventListener)e.addEventListener(t,function i(a){n.once&&e.removeEventListener(t,i),r(a)});else throw TypeError('The "emitter" argument must be of type EventEmitter. Received type '+typeof e)}Object.defineProperty(o,"defaultMaxListeners",{enumerable:!0,get:function(){return l},set:function(e){if("number"!=typeof e||e<0||s(e))throw RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received '+e+".");l=e}}),o.init=function(){(void 0===this._events||this._events===Object.getPrototypeOf(this)._events)&&(this._events=Object.create(null),this._eventsCount=0),this._maxListeners=this._maxListeners||void 0},o.prototype.setMaxListeners=function(e){if("number"!=typeof e||e<0||s(e))throw RangeError('The value of "n" is out of range. It must be a non-negative number. Received '+e+".");return this._maxListeners=e,this},o.prototype.getMaxListeners=function(){return d(this)},o.prototype.emit=function(e){for(var t=[],r=1;r<arguments.length;r++)t.push(arguments[r]);var n="error"===e,i=this._events;if(void 0!==i)n=n&&void 0===i.error;else if(!n)return!1;if(n){if(t.length>0&&(s=t[0]),s instanceof Error)throw s;var s,o=Error("Unhandled error."+(s?" ("+s.message+")":""));throw o.context=s,o}var l=i[e];if(void 0===l)return!1;if("function"==typeof l)a(l,this,t);else for(var u=l.length,d=y(l,u),r=0;r<u;++r)a(d[r],this,t);return!0},o.prototype.addListener=function(e,t){return c(this,e,t,!1)},o.prototype.on=o.prototype.addListener,o.prototype.prependListener=function(e,t){return c(this,e,t,!0)},o.prototype.once=function(e,t){return u(t),this.on(e,p(this,e,t)),this},o.prototype.prependOnceListener=function(e,t){return u(t),this.prependListener(e,p(this,e,t)),this},o.prototype.removeListener=function(e,t){var r,n,i,a,s;if(u(t),void 0===(n=this._events)||void 0===(r=n[e]))return this;if(r===t||r.listener===t)0==--this._eventsCount?this._events=Object.create(null):(delete n[e],n.removeListener&&this.emit("removeListener",e,r.listener||t));else if("function"!=typeof r){for(i=-1,a=r.length-1;a>=0;a--)if(r[a]===t||r[a].listener===t){s=r[a].listener,i=a;break}if(i<0)return this;0===i?r.shift():function(e,t){for(;t+1<e.length;t++)e[t]=e[t+1];e.pop()}(r,i),1===r.length&&(n[e]=r[0]),void 0!==n.removeListener&&this.emit("removeListener",e,s||t)}return this},o.prototype.off=o.prototype.removeListener,o.prototype.removeAllListeners=function(e){var t,r,n;if(void 0===(r=this._events))return this;if(void 0===r.removeListener)return 0==arguments.length?(this._events=Object.create(null),this._eventsCount=0):void 0!==r[e]&&(0==--this._eventsCount?this._events=Object.create(null):delete r[e]),this;if(0==arguments.length){var i,a=Object.keys(r);for(n=0;n<a.length;++n)"removeListener"!==(i=a[n])&&this.removeAllListeners(i);return this.removeAllListeners("removeListener"),this._events=Object.create(null),this._eventsCount=0,this}if("function"==typeof(t=r[e]))this.removeListener(e,t);else if(void 0!==t)for(n=t.length-1;n>=0;n--)this.removeListener(e,t[n]);return this},o.prototype.listeners=function(e){return g(this,e,!0)},o.prototype.rawListeners=function(e){return g(this,e,!1)},o.listenerCount=function(e,t){return"function"==typeof e.listenerCount?e.listenerCount(t):h.call(e,t)},o.prototype.listenerCount=h,o.prototype.eventNames=function(){return this._eventsCount>0?n(this._events):[]}},175696,e=>{"use strict";var t=e.i(861745),r=e.i(843476);e.s(["default",0,function({locale:e,...n}){if(!e)throw Error(void 0);return(0,r.jsx)(t.R,{locale:e,...n})}])},346944,e=>{"use strict";let{useRef:t}=e.i(271645).default;e.s(["f",0,function(e){let r=t();return t=>{let n=e(t);return!function(e,t){if(Object.is(e,t))return!0;if("object"!=typeof e||null===e||"object"!=typeof t||null===t)return!1;if(e instanceof Map&&t instanceof Map){if(e.size!==t.size)return!1;for(let[r,n]of e)if(!Object.is(n,t.get(r)))return!1;return!0}if(e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(let r of e)if(!t.has(r))return!1;return!0}let r=Object.keys(e);if(r.length!==Object.keys(t).length)return!1;for(let n of r)if(!Object.prototype.hasOwnProperty.call(t,n)||!Object.is(e[n],t[n]))return!1;return!0}(r.current,n)?r.current=n:r.current}}])},88664,e=>{"use strict";var t=e.i(271645);let r=new Map,n=(e,t)=>{let n=`${t?"from":"below"}-${e}`,i=r.get(n);if(!i){let a=getComputedStyle(document.documentElement).getPropertyValue(`--breakpoint-${e}`).trim(),s=t?`(min-width: ${a})`:`not all and (min-width: ${a})`;i=window.matchMedia(a?s:"all"),r.set(n,i)}return i};e.s(["f",0,({from:e,below:r,children:i})=>{let a=e??r,s=null!=e,o=(0,t.useCallback)(e=>{let t=n(a,s);return t.addEventListener("change",e),()=>t.removeEventListener("change",e)},[a,s]);return(0,t.useSyncExternalStore)(o,()=>n(a,s).matches,()=>!0)?i:null}])},539149,e=>{"use strict";var t=e.i(843476);let r="M37.3806 142.594C33.1236 142.248 31.7046 137.362 35.0361 135.227C36.6402 134.277 37.2325 132.982 37.2448 130.193C37.2942 122.321 37.2942 120.519 37.2819 113.72C37.2695 109.932 36.776 109.056 34.5919 106.909C32.593 104.923 33.247 101.937 35.9739 100.394C37.7137 99.407 39.2931 98.6667 41.1934 97.914C42.9949 97.1737 44.4385 97.2724 45.4503 97.951C46.7213 98.7531 48.0416 98.8641 49.6086 98.2595C50.9659 97.6919 52.3602 97.3711 53.8656 97.3711C60.7755 97.3711 67.9692 102.739 67.9692 113.387C67.9692 123.764 60.8989 130.218 51.842 130.218C51.2867 130.218 50.7685 130.119 50.349 130.02C48.3747 129.848 47.7578 130.354 47.7578 131.415V132.291C47.7578 133.636 47.9552 134.191 49.5839 134.931C53.2363 136.683 52.0394 142.211 47.474 142.594C44.3645 142.853 40.6011 142.853 37.3806 142.594ZM47.7578 117.533C47.7578 120.458 49.3989 122.234 52.1505 122.234C55.3957 122.234 56.8517 119.865 56.8517 114.905C56.8517 109.229 55.0378 106.206 51.842 106.206C49.3001 106.206 47.7578 108.143 47.7578 111.364V117.533Z";e.s(["f",0,({className:e})=>(0,t.jsxs)("svg",{xmlns:"http://www.w3.org/2000/svg",width:"100",height:"153",viewBox:"0 0 100 153",fill:"none","aria-hidden":"true",className:e,children:[(0,t.jsx)("path",{d:"M43.8462 10.4482H56.1538L100 142.756H0L43.8462 10.4482Z",fill:"#E5D7FF"}),(0,t.jsx)("ellipse",{cx:"50",cy:"142.756",rx:"50",ry:"10",fill:"#D2C1FF"}),(0,t.jsx)("circle",{cx:"48.0769",cy:"46.217",r:"1.92308",fill:"white"}),(0,t.jsx)("circle",{cx:"60.0001",cy:"68.9093",r:"2.30769",fill:"white"}),(0,t.jsx)("circle",{cx:"35.3847",cy:"86.6019",r:"1.53846",fill:"white"}),(0,t.jsx)("rect",{x:"36.1541",width:"27.6923",height:"10.7692",rx:"3.84615",fill:"#150F35"}),(0,t.jsx)("circle",{cx:"50",cy:"10.4478",r:"6.15385",fill:"white"}),(0,t.jsx)("path",{d:r,fill:"white"}),(0,t.jsx)("path",{d:r,fill:"url(#paint0_linear_303_22900)"}),(0,t.jsx)("path",{d:r,fill:"white",fillOpacity:"0.64"}),(0,t.jsx)("path",{d:r,fill:"white"}),(0,t.jsx)("defs",{children:(0,t.jsxs)("linearGradient",{id:"paint0_linear_303_22900",x1:"53.0454",y1:"144.843",x2:"57.6365",y2:"98.0317",gradientUnits:"userSpaceOnUse",children:[(0,t.jsx)("stop",{stopColor:"#6E57F9"}),(0,t.jsx)("stop",{offset:"1",stopColor:"#9989F8"})]})})]})])},760655,557295,e=>{"use strict";var t=e.i(843476),r=e.i(520133),n=e.i(244291),i=e.i(593817);e.s(["J",0,3e3,"c",0,({href:e,children:a})=>(0,t.jsxs)(r.L,{href:e,className:"flex items-center gap-1 underline-offset-2 hover:underline",children:[(0,t.jsx)("span",{className:"line-clamp-1",children:a}),(0,t.jsx)(n.f,{icon:i.f,size:4,className:"shrink-0"})]}),"P",0,e=>e.endsWith("n")?e.slice(0,-1):e],760655);var a=e.i(619273),s=e.i(374009),o=e.i(68014);let l=[2e3,5e3,1e4],u=async({question:e,categorySlug:t,getCategory:r,locale:n,timeZone:i})=>{if(!(0,o.q)(e))return e;try{let a=await r(t);return a?(0,o.b)({question:e,category:a,locale:n,timeZone:i}):e}catch(t){return console.error("Could not look up the round of a wallet event",t),e}};e.s(["W",0,(e=l)=>{let t=new Map,r=e=>{t.get(e)?.forEach(clearTimeout),t.delete(e)};return{schedule:(n,i)=>{r(n);let a=e.length-1;t.set(n,e.map((e,r)=>setTimeout(()=>{r===a&&t.delete(n),i()},e)))},cancelAll:()=>{for(let e of[...t.keys()])r(e)}}},"p",0,(e,{isPaused:t=()=>!1}={})=>{let r,n=new Map,i=0,s=3,o=Date.now(),l=()=>{let e=Date.now();if(3===s){o=e;return}let t=Math.floor((e-o)/2e3);0!==t&&(s=Math.min(3,s+t),o+=2e3*t)},u=()=>{clearTimeout(r),r=void 0},d=()=>{let t=[...n.values()];if(n.clear(),0===t.length)return;l(),s=Math.max(0,s-1);let r=i;e(t,e=>{r===i&&f(e)})},c=()=>{void 0!==r||0===n.size||t()||(l(),r=setTimeout(()=>{if(r=void 0,!t()){if(l(),0===s)return void c();d()}},s>0?300:Math.max(300,o+2e3-Date.now())))},f=e=>{for(let t of e)n.set((0,a.q)(t),t);c()};return{add:f,flush:()=>{u(),d()},cancel:()=>{u(),n.clear(),i+=1,s=3}}},"R",0,e=>(0,s.default)(e,500),"o",0,u,"K",0,(e,t,r)=>Promise.all([...new Map(t.map(e=>[(0,a.q)(e),e])).values()].map(t=>{let n=e.isFetching({queryKey:t})>0,i=e.invalidateQueries({queryKey:t},{cancelRefetch:!1});return n?i.then(()=>r([t])):i})).then(()=>void 0),"s",0,e=>e?.trim()||null],557295)},743328,e=>{"use strict";var t=e.i(843476),r=e.i(225913),n=e.i(244291),i=e.i(551360);let a=(0,r.f)("flex items-center justify-center rounded-full p-2",{variants:{variant:{gray:"bg-interactive-02 first:text-disabled",error:"bg-support-error-bg first:text-support-error",primary:"bg-link-01/20 first:text-link-01",warning:"bg-support-warning first:text-01"}}});e.s(["f",0,({icon:e,className:r,variant:s,size:o=4})=>(0,t.jsx)("div",{className:(0,i.f)(a({variant:s}),r),children:(0,t.jsx)(n.f,{icon:e,size:o})})])},994765,e=>{"use strict";var t=e.i(271645),r=e.i(741100),n=e.i(619273),i=e.i(621482),a=e.i(266027),s=e.i(912598),o=e.i(519441),l=e.i(105602),u=e.i(900595),d=e.i(546475),c=e.i(51523),f=e.i(203600),p=e.i(914930),g=e.i(149519),h=e.i(45694),y=e.i(999752);let m=e=>["account-positions",e].filter(Boolean),v=async({address:e,filter:t,sort:n,pagination:i,requestPolicy:a})=>{let s=(0,r.f)(`
    query GetAccountPositions(
      $address: Address!
      $filter: PositionFilterInput
      $pagination: ForwardPaginationInput
      $sort: PositionSort
    ) {
      account(address: $address) {
        positions(filter: $filter, pagination: $pagination, sort: $sort) {
          pageInfo {
            hasNextPage
            startCursor
            endCursor
          }
          edges {
            cursor
            node {
              ...Position
            }
          }
          totalCount
        }
      }
    }
  `),o=await (0,p.T)({query:s,params:{address:e,filter:t,pagination:i,sort:n},returnPartialData:!0,...a});return o.account?.positions},C={first:100},P=({address:e,filter:t,sort:r,pagination:n=C,scope:a,options:s})=>{let o=s?.refetchInterval,u=(0,l.useMarketPageQueryPolicy)("GetAccountPositions");return(0,i.useInfiniteQuery)({queryKey:[...m(e),t,r,n,...a?[a]:[]],...(0,g.$)({queryFn:n=>{let{pageParam:i}=n;return u.execute(n,n=>v({address:e,filter:t,sort:r,pagination:i,requestPolicy:n}))},getNextPageParam:e=>{if(e?.pageInfo.hasNextPage)return{first:n.first,after:e.pageInfo.endCursor}},initialPageParam:n}),...s,...u.queryOptions,refetchInterval:"function"==typeof o?e=>o(e.state.data?(0,f.f)((0,g.p)(e.state.data).pages):[]):o})},w=async({address:e,filter:t})=>{let n=(0,r.f)(`
    query GetAccountPositionsCount(
      $address: Address!
      $filter: PositionFilterInput
      $pagination: ForwardPaginationInput
    ) {
      account(address: $address) {
        positions(filter: $filter, pagination: $pagination) {
          totalCount
        }
      }
    }
  `),i=await (0,p.T)({query:n,params:{address:e,filter:t,pagination:{first:1}},returnPartialData:!0});return i.account?.positions.totalCount??0},b=(e,t)=>e.reduce((e,r)=>{if(r.market.id!==t)return e;let n=(0,h.K)(r);return"claimable"===n?e.hasClaimable=!0:"clearable"===n&&(e.hasClearable=!0),e},{hasClaimable:!1,hasClearable:!1}),O=async({address:e})=>{let t=(0,r.f)(`
    query GetAccountClaimablePositions($address: Address!) {
      account(address: $address) {
        claimablePositions {
          edges {
            cursor
            node {
              ...ClaimablePosition
            }
          }
        }
        clearablePositions {
          edges {
            cursor
            node {
              ...ClaimablePosition
            }
          }
        }
      }
    }
  `),n=await (0,p.T)({query:t,params:{address:e},returnPartialData:!0});return{claimablePositions:{edges:n.account?.claimablePositions?.edges??[]},clearablePositions:{edges:n.account?.clearablePositions?.edges??[]}}};e.s(["X",0,(e,t)=>[...m(e),{marketIds:[t]}],"h",0,m,"g",0,({options:e}={})=>{let{activeAddress:t}=(0,y.useWalletAddress)();return(0,a.useQuery)({queryKey:[...m(t),"claimable-account-positions"],queryFn:()=>O({address:t}),...e,enabled:e?.enabled!==!1&&!!t})},"v",0,P,"Y",0,({address:e,filter:t,options:r})=>(0,a.useQuery)({queryKey:[...m(e),"count",t],queryFn:()=>w({address:e,filter:t}),placeholderData:n.y,...r}),"r",0,e=>{let{activeAddress:t}=(0,y.useWalletAddress)(),{data:r}=(0,d.j)(),{data:n,isSuccess:i}=P({address:t,filter:{marketIds:e?[e]:void 0},scope:"resolved-position-kind",options:{enabled:!!t&&!!e&&!!r,refetchInterval:t=>!!b(t,e).hasClaimable&&o.z.constants.accountValueRefetchInterval}});return{...b((0,f.f)(n?.pages??[]),e),isSuccess:i}},"p",0,e=>{let{activeAddress:t}=(0,y.useWalletAddress)(),{data:r}=(0,d.j)(),{data:n,isSuccess:i}=P({address:t,filter:{marketIds:e?[e]:void 0},options:{enabled:!!t&&!!e&&!!r}}),a=(0,f.f)(n?.pages??[]).reduce((t,r)=>{if(r.market.id===e){let e=BigInt(r.shares),n=r.openSellOrdersShareCount?BigInt(r.openSellOrdersShareCount):0n;r.outcome.index===u.f.YES?(t.yesSharesCountWei+=e,t.yesOpenSellOrdersShareCountWei+=n):r.outcome.index===u.f.NO&&(t.noSharesCountWei+=e,t.noOpenSellOrdersShareCountWei+=n)}return t},{yesSharesCountWei:0n,noSharesCountWei:0n,yesOpenSellOrdersShareCountWei:0n,noOpenSellOrdersShareCountWei:0n});return{...a,sellAvailableYesSharesCountWei:a.yesSharesCountWei>a.yesOpenSellOrdersShareCountWei?a.yesSharesCountWei-a.yesOpenSellOrdersShareCountWei:0n,sellAvailableNoSharesCountWei:a.noSharesCountWei>a.noOpenSellOrdersShareCountWei?a.noSharesCountWei-a.noOpenSellOrdersShareCountWei:0n,isPositionsSuccess:i}},"z",0,()=>{let e=(0,s.d)(),{activeAddress:r}=(0,y.useWalletAddress)();return(0,t.useCallback)(()=>{(0,c.G)({callback:()=>{e.invalidateQueries({queryKey:m(r)})}})},[e,r])}])},13276,e=>{"use strict";var t=e.i(741100),r=e.i(619273),n=e.i(621482),i=e.i(266027),a=e.i(823838),s=e.i(519441),o=e.i(900595),l=e.i(546475),u=e.i(203600),d=e.i(914930),c=e.i(816701),f=e.i(999752),p=e.i(105602);let g=e=>["account-orders",e].filter(Boolean),h=async({marketId:e,pagination:r,filter:n,requestHeaders:i,requestPolicy:a})=>{let s=(0,t.f)(`
    query GetMarketOrders(
      $marketId: ID!
      $filter: OrderFilterInput
      $pagination: ForwardPaginationInput
    ) {
      market(id: $marketId) {
        orders(filter: $filter, pagination: $pagination) {
          totalCount
          pageInfo {
            hasNextPage
            startCursor
            endCursor
          }
          edges {
            node {
              ...AccountOrder
            }
          }
        }
      }
    }
  `),o=await (0,d.T)({query:s,params:{marketId:e,filter:n,pagination:r},requestHeaders:i,...a});return o.market?.orders},y=({marketId:e,filter:t,pagination:r,options:i})=>{let{activeAddress:a}=(0,f.useWalletAddress)(),{data:o}=(0,l.j)(),u=(0,p.useMarketPageQueryPolicy)("GetMarketOrders");return(0,n.useInfiniteQuery)({queryKey:[...g(a),e,t],queryFn:async r=>{let{pageParam:n}=r;if(a)return u.execute(r,r=>h({marketId:e,filter:t,pagination:n,requestHeaders:{Authorization:`Bearer ${o}`},requestPolicy:r}))},getNextPageParam:e=>{if(e?.pageInfo.hasNextPage)return{first:r?.first??s.z.constants.defaultPagination.first,after:e.pageInfo.endCursor}},initialPageParam:r??s.z.constants.defaultPagination,enabled:!!a&&!!o&&i?.enabled!==!1,refetchInterval:i?.refetchInterval,...u.queryOptions})},m=async({address:e,filter:r,pagination:n,requestHeaders:i,requestPolicy:s})=>{let o=(0,t.f)(`
    query GetAccountOrders(
      $address: Address!
      $filter: OrderFilterInput
      $pagination: ForwardPaginationInput
    ) {
      account(address: $address) {
        orders(filter: $filter, pagination: $pagination) {
          totalCount
          pageInfo {
            hasNextPage
            startCursor
            endCursor
          }
          edges {
            node {
              ...AccountOrder
            }
          }
        }
      }
    }
  `),l=await (0,d.T)({query:o,params:{address:(0,a.A)(e),filter:r,pagination:n},requestHeaders:i,returnPartialData:!0,...s});return l.account?.orders},v=({filter:e,pagination:t,options:r})=>{let{activeAddress:i}=(0,f.useWalletAddress)(),{data:a}=(0,l.j)(),o=(0,p.useMarketPageQueryPolicy)("GetAccountOrders");return(0,n.useInfiniteQuery)({queryKey:[...g(i),e],queryFn:async t=>{let{pageParam:r}=t;if(i)return o.execute(t,t=>m({address:i,filter:e,pagination:r,requestHeaders:{Authorization:`Bearer ${a}`},requestPolicy:t}))},getNextPageParam:e=>{if(e?.pageInfo.hasNextPage)return{first:t?.first??s.z.constants.defaultPagination.first,after:e.pageInfo.endCursor}},initialPageParam:t??s.z.constants.defaultPagination,enabled:!!i&&!!a&&r?.enabled!==!1,refetchInterval:r?.refetchInterval,placeholderData:r?.placeholderData,...o.queryOptions})},C=async({address:e,ids:r,requestHeaders:n,requestPolicy:i})=>{let a=(0,t.f)(`
    query GetAccountCancelOrdersData(
      $address: Address!
      $filter: OrderFilterInput
    ) {
      account(address: $address) {
        orders(filter: $filter) {
          edges {
            node {
              ...CancelOrderData
            }
          }
          totalCount
        }
      }
    }
  `),s=await (0,d.T)({query:a,params:{address:e,filter:{ids:r}},requestHeaders:n,...i});return s.account?.orders},P=async({address:e,categorySlug:r,requestHeaders:n})=>{let i,a=(0,t.f)(`
    query GetAccountCancelOrdersDataByCategory(
      $address: Address!
      $filter: OrderFilterInput
      $pagination: ForwardPaginationInput
    ) {
      account(address: $address) {
        orders(filter: $filter, pagination: $pagination) {
          pageInfo {
            hasNextPage
            endCursor
          }
          edges {
            node {
              ...CancelOrderData
            }
          }
        }
      }
    }
  `),s=[];do{let t=await (0,d.T)({query:a,params:{address:e,filter:{status:"OPEN",categorySlug:r},pagination:{first:100,after:i}},requestHeaders:n}),o=t.account?.orders;if(!o)break;s.push(...o.edges.map(e=>e.node)),i=o.pageInfo.hasNextPage?o.pageInfo.endCursor:void 0}while(i)return s},w=e=>[...g(e),"count"],b=async({address:e,filter:r,requestHeaders:n,requestPolicy:i})=>{let s=(0,t.f)(`
    query GetAccountOrdersCount(
      $address: Address!
      $filter: OrderFilterInput
      $pagination: ForwardPaginationInput
    ) {
      account(address: $address) {
        orders(filter: $filter, pagination: $pagination) {
          totalCount
        }
      }
    }
  `),o=await (0,d.T)({query:s,params:{address:(0,a.A)(e),filter:r,pagination:{first:1}},requestHeaders:n,...i});return o.account?.orders.totalCount??0},O=({filter:e,options:t})=>{let{activeAddress:n}=(0,f.useWalletAddress)(),{data:a}=(0,l.j)(),s=(0,p.useMarketPageQueryPolicy)("GetAccountOrdersCount");return(0,i.useQuery)({queryKey:[...w(n),e],queryFn:t=>n?s.execute(t,t=>b({address:n,filter:e,requestHeaders:{Authorization:`Bearer ${a}`},requestPolicy:t})):0,placeholderData:r.y,...t,enabled:t?.enabled!==!1&&!!n&&!!a,...s.queryOptions})};e.s(["W",0,C,"E",0,P,"X",0,w,"T",0,g,"D",0,v,"z",0,O,"A",0,({categorySlug:e,options:t})=>O({filter:{status:"OPEN",categorySlug:e},options:t}),"I",0,({marketId:e,outcome:t})=>{let r=v({filter:{status:"OPEN"}}),{openYesValue:n,openNoValue:i,openBuyOrdersValueForPosition:a}=(0,u.f)(r.data?.pages??[]).reduce((r,n)=>{if("BID"===n.quoteType){let i=(0,c.j)(BigInt(n.priceInCurrency)),a=BigInt(n.amount),s=BigInt(n.amountFilled),l=i*(0,c.j)(a-s);n.outcome.index===o.f.YES?r.openYesValue=r.openYesValue+l:n.outcome.index===o.f.NO&&(r.openNoValue=r.openNoValue+l),e&&t&&n.market.id===e&&n.outcome.name===t&&(r.openBuyOrdersValueForPosition=r.openBuyOrdersValueForPosition+l)}return r},{openYesValue:0,openNoValue:0,openBuyOrdersValueForPosition:0});return{openYesValue:n,openNoValue:i,openBuyOrdersValueForPosition:a,isLoading:r.isLoading}},"r",0,({marketId:e,outcome:t})=>{let r=y({marketId:e??"",filter:{status:"OPEN"},options:{enabled:!!e&&!!t}});return{openBuyOrdersValueForPosition:(0,u.f)(r.data?.pages??[]).reduce((e,r)=>{if("BID"!==r.quoteType||!t||r.outcome.name!==t)return e;let n=(0,c.j)(BigInt(r.priceInCurrency)),i=BigInt(r.amount)-BigInt(r.amountFilled);return e+n*(0,c.j)(i)},0),isLoading:r.isLoading}},"s",0,y])},73665,e=>{"use strict";var t=e.i(741100),r=e.i(266027),n=e.i(914930);let i=async({priceFeedId:e,resolution:r,toTimestamp:i,countback:a,priceFeedProvider:s})=>{let o=(0,t.f)(`
    query GetAssetOhlc(
      $priceFeedId: ID!
      $resolution: OhlcResolution!
      $toTimestamp: Int
      $countback: Int!
      $priceFeedProvider: PriceFeedProvider
    ) {
      assetOhlc(
        priceFeedId: $priceFeedId
        resolution: $resolution
        toTimestamp: $toTimestamp
        countback: $countback
        provider: $priceFeedProvider
      ) {
        priceFeedId
        resolution
        data {
          edges {
            cursor
            node {
              timestamp
              open
              high
              low
              close
            }
          }
          pageInfo {
            hasNextPage
            endCursor
          }
        }
      }
    }
  `);return(await (0,n.T)({query:o,params:{priceFeedId:e,resolution:r,toTimestamp:i,countback:a,priceFeedProvider:s}})).assetOhlc};e.s(["d",0,i,"C",0,({options:e,...t})=>(0,r.useQuery)({queryKey:["assetOhlc",t],queryFn:()=>i(t),...e})])},51818,e=>{"use strict";var t=e.i(191950),r=e.i(198464);let n=[0,1e3,2e3,4e3,8e3,15e3],i=new Map,a=new Map,s=(e=Date.now())=>{for(let[t,r]of i)r.expiresAt<=e&&i.delete(t);for(;i.size>100;){let e=i.keys().next().value;if(void 0===e)break;i.delete(e)}},o=(e,t)=>{let r=e.toLowerCase();s();let n=i.get(r);if(n)return t(n.order),()=>{};let o=a.get(r)??new Set;return o.add(t),a.set(r,o),()=>{o.delete(t),0===o.size&&a.delete(r)}};class l extends Error{orderHash;constructor(e,t){super("Order confirmation timed out",t),this.orderHash=e,this.name="OrderConfirmationUnknownError"}}let u=async(e,t)=>{let r,{fetchOrder:i}=t,a=t.wait??((e,t)=>new Promise(r=>{let n=globalThis.setTimeout(r,e);t?.addEventListener("abort",()=>{globalThis.clearTimeout(n),r()},{once:!0})})),s=t.random??Math.random,u=t.delaysMs??n,d=t.subscribeToOrder??o,c=new AbortController,f=()=>{},p=new Promise(t=>{f=d(e.orderHash,t)}),g=e=>Promise.race([e,p]);try{for(let t of u){let n=0===t?0:Math.floor(250*s()),o=await g(a(t+n,c.signal).then(()=>void 0));if(o)return o;try{let t=await g(i(e));if(t)return t}catch(e){r=e}}}finally{c.abort(),f()}throw new l(e.orderHash,{cause:r})};e.s(["T",0,l,"n",0,u,"V",0,e=>{if(e instanceof Error&&"OrderAlreadyExistsError"===e.message)return!0;let n=e instanceof r.a?e.clientError:e;if(n instanceof t.f){let e=n.response?.status;return"number"==typeof e&&e>=500&&e<600}return e instanceof TypeError},"e",0,e=>{let t=e.hash.toLowerCase(),r=Date.now();s(r),i.delete(t),i.set(t,{order:e,expiresAt:r+6e4}),s(r);let n=a.get(t);if(n)for(let r of(a.delete(t),n))r(e)}])},735587,e=>{"use strict";let t=e=>({isBinanceFeed:e?.priceFeedProvider==="BINANCE",priceFeedId:e?.priceFeedId??"",provider:e?.priceFeedProvider??"PYTH",symbol:e?.priceFeedSymbol?.replace("_","").toLowerCase()??""});e.s(["n",0,e=>{let{isBinanceFeed:r,priceFeedId:n,symbol:i}=t(e);return r?i:n},"b",0,t,"X",0,e=>"BINANCE"===e||"BINANCE_FUTURES"===e])},99849,e=>{"use strict";var t=e.i(271645);e.s(["f",0,({rootMargin:e="0px",root:r,threshold:n=1,onIntersect:i})=>{let a=(0,t.useRef)(null),[s,o]=(0,t.useState)(!1);return(0,t.useEffect)(()=>{let{current:t}=a;if(!t||null===r)return;let s=new IntersectionObserver(e=>{let t=e.some(e=>e.isIntersecting);o(t),t&&i?.()},{rootMargin:e,threshold:n,root:r});return s.observe(t),()=>{t&&s.unobserve(t)}},[e,n,r,i]),{observerRef:a,isIntersecting:s}}])},724669,e=>{"use strict";var t=e.i(271645),r=e.i(374009);e.s(["f",0,e=>{let n=(0,t.useRef)(e);n.current=e,(0,t.useEffect)(()=>{let e=(0,r.default)(()=>n.current(document.hidden),150);return document.addEventListener("visibilitychange",e),()=>{e.cancel(),document.removeEventListener("visibilitychange",e)}},[])}])},727775,e=>{"use strict";var t=e.i(271645),r=e.i(224283);e.s(["f",0,(e,n)=>{(0,t.useEffect)(()=>{let t=(0,r.default)(e,100);return(n??window).addEventListener("scroll",t),()=>{(n??window).removeEventListener("scroll",t)}},[e,n])}])},320883,e=>{"use strict";var t=e.i(843476);e.s(["f",0,({forwardedRef:e,...r})=>(0,t.jsx)("svg",{width:"32",height:"32",viewBox:"0 0 32 32",fill:"none",xmlns:"http://www.w3.org/2000/svg",ref:e,...r,children:(0,t.jsx)("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M12 10H6.78001C9.43614 5.91795 14.4603 4.06836 19.1292 5.4538C23.7982 6.83924 27.0003 11.1299 27 16H29C29.0056 10.5205 25.5749 5.62583 20.4222 3.76189C15.2695 1.89795 9.50123 3.46503 6.00001 7.68002V4.00002H4.00001V12H12V10ZM20 22H25.22C22.5639 26.0821 17.5397 27.9317 12.8708 26.5462C8.20184 25.1608 4.9997 20.8702 5.00001 16H3.00001C2.99437 21.4795 6.42512 26.3742 11.5778 28.2381C16.7305 30.1021 22.4988 28.535 26 24.32V28H28V20H20V22Z",fill:"currentColor"})})])},51523,e=>{"use strict";e.s(["W",0,function(e,t){let r,n=[];return(...i)=>(r&&clearTimeout(r),new Promise((a,s)=>{n.push({resolve:a,reject:s,args:i}),r=setTimeout(async()=>{let t=[...n];n.length=0;let r=t.length>0?t[t.length-1].args:i;try{let n=await e(...r);for(let e of t)e.resolve(n)}catch(e){for(let r of t)r.reject(e)}},t)}))},"G",0,({callback:e,totalIterations:t=8,initialTimeoutMs:r=250,backoffFactor:n=2,maxInterval:i=2e3})=>{let a=0,s=r,o=()=>{e(),(a+=1)<t&&(s*=n,setTimeout(o,i?Math.min(s,i):s))};return setTimeout(o,r)}])},780173,575341,e=>{"use strict";var t=e.i(741100),r=e.i(266027),n=e.i(885056),i=e.i(607518),a=e.i(914930),s=e.i(519441),o=e.i(250131);let{crypto:l}=s.z.constants.categoryTagIds,u=[...new Set([...o.H,...o.l])],d={status:"OPEN"},c={status:"OPEN",isLive:!0,marketVariants:u},f={status:"OPEN",marketVariants:u},p={status:"OPEN",tags:[l],marketVariants:["CRYPTO_UP_DOWN"]},g={status:"OPEN",marketVariants:o.F},h={status:"OPEN",marketVariants:o.F};e.s(["K",0,20,"P",0,d,"Q",0,10,"v",0,15,"W",0,9e4,"g",0,p,"w",0,c,"o",0,f,"B",0,h,"N",0,g],575341),n.f`
  fragment SidebarMarket on Market {
    id
    decimalPrecision
    title
    imageUrl
    chancePercentage
    marketType
    outcomes {
      edges {
        node {
          id
          name
          index
          imageUrl
        }
      }
    }
  }
`,n.f`
  fragment SidebarCategory on Category {
    id
    createdAt
    title
    titleTranslationKey
    imageUrl
    marketVariant
    status
    startsAt
    statistics {
      volume24hUsd
    }
    tags {
      edges {
        node {
          id
          name
        }
      }
    }
    markets(filter: $marketsFilter) {
      edges {
        node {
          ...SidebarMarket
        }
      }
    }
  }
`;let y=async()=>{let e=(0,t.f)(`
    query GetSidebarCategories(
      $liveFilter: CategoryFilterInput
      $upcomingFilter: CategoryFilterInput
      $newMarketsFilter: CategoryFilterInput
      $hotTopicsFilter: CategoryFilterInput
      $gamesPagination: ForwardPaginationInput
      $rankedPagination: ForwardPaginationInput
      $marketsFilter: CategoryMarketsFilterInput
    ) {
      gamesLive: categories(
        filter: $liveFilter
        sort: MOST_POPULAR
        pagination: $gamesPagination
      ) {
        edges {
          node {
            ...SidebarCategory
          }
        }
      }
      gamesUpcoming: categories(
        filter: $upcomingFilter
        sort: STARTS_AT_ASC
        pagination: $gamesPagination
      ) {
        edges {
          node {
            ...SidebarCategory
          }
        }
      }
      newMarkets: categories(
        filter: $newMarketsFilter
        sort: MOST_POPULAR
        pagination: $rankedPagination
      ) {
        edges {
          node {
            ...SidebarCategory
          }
        }
      }
      hotTopics: categories(
        filter: $hotTopicsFilter
        sort: VOLUME_24H_DESC
        pagination: $rankedPagination
      ) {
        edges {
          node {
            ...SidebarCategory
          }
        }
      }
    }
  `),r=await (0,a.T)({query:e,params:{liveFilter:c,upcomingFilter:f,newMarketsFilter:g,hotTopicsFilter:h,gamesPagination:{first:10},rankedPagination:{first:15},marketsFilter:d}}),n=e=>({...e,edges:e.edges.map(e=>({...e,node:(0,i.J)(e.node)}))});return{...r,gamesLive:n(r.gamesLive),gamesUpcoming:n(r.gamesUpcoming),newMarkets:n(r.newMarkets),hotTopics:n(r.hotTopics)}},m=async()=>{let e=(0,t.f)(`
    query GetSidebarCryptoCategories(
      $filter: CategoryFilterInput
      $pagination: ForwardPaginationInput
    ) {
      categories(filter: $filter, sort: MOST_POPULAR, pagination: $pagination) {
        edges {
          node {
            id
            titleTranslationKey
            ... on CryptoUpDownCategory {
              marketData {
                priceFeedId
                priceFeedSymbol
                priceFeedProvider
              }
            }
          }
        }
      }
    }
  `);return(await (0,a.T)({query:e,params:{filter:p,pagination:{first:20}}})).categories},v=["sidebar-categories"],C=["sidebar-crypto-categories"];e.s(["G",0,()=>(0,r.useQuery)({queryKey:v,queryFn:y,staleTime:9e4}),"z",0,()=>(0,r.useQuery)({queryKey:C,queryFn:m,staleTime:9e4})],780173)}]);