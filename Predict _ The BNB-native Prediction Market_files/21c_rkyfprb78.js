(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,175696,e=>{"use strict";var a=e.i(861745),t=e.i(843476);e.s(["default",0,function({locale:e,...n}){if(!e)throw Error(void 0);return(0,t.jsx)(a.R,{locale:e,...n})}])},79832,e=>{"use strict";e.s(["f",0,[{anonymous:!1,inputs:[{indexed:!0,internalType:"address",name:"account",type:"address"},{indexed:!0,internalType:"address",name:"operator",type:"address"},{indexed:!1,internalType:"bool",name:"approved",type:"bool"}],name:"ApprovalForAll",type:"event"},{anonymous:!1,inputs:[{indexed:!0,internalType:"address",name:"operator",type:"address"},{indexed:!0,internalType:"address",name:"from",type:"address"},{indexed:!0,internalType:"address",name:"to",type:"address"},{indexed:!1,internalType:"uint256[]",name:"ids",type:"uint256[]"},{indexed:!1,internalType:"uint256[]",name:"values",type:"uint256[]"}],name:"TransferBatch",type:"event"},{anonymous:!1,inputs:[{indexed:!0,internalType:"address",name:"operator",type:"address"},{indexed:!0,internalType:"address",name:"from",type:"address"},{indexed:!0,internalType:"address",name:"to",type:"address"},{indexed:!1,internalType:"uint256",name:"id",type:"uint256"},{indexed:!1,internalType:"uint256",name:"value",type:"uint256"}],name:"TransferSingle",type:"event"},{anonymous:!1,inputs:[{indexed:!1,internalType:"string",name:"value",type:"string"},{indexed:!0,internalType:"uint256",name:"id",type:"uint256"}],name:"URI",type:"event"},{inputs:[{internalType:"address",name:"account",type:"address"},{internalType:"uint256",name:"id",type:"uint256"}],name:"balanceOf",outputs:[{internalType:"uint256",name:"",type:"uint256"}],stateMutability:"view",type:"function"},{inputs:[{internalType:"address[]",name:"accounts",type:"address[]"},{internalType:"uint256[]",name:"ids",type:"uint256[]"}],name:"balanceOfBatch",outputs:[{internalType:"uint256[]",name:"",type:"uint256[]"}],stateMutability:"view",type:"function"},{inputs:[{internalType:"address",name:"account",type:"address"},{internalType:"address",name:"operator",type:"address"}],name:"isApprovedForAll",outputs:[{internalType:"bool",name:"",type:"bool"}],stateMutability:"view",type:"function"},{inputs:[{internalType:"address",name:"from",type:"address"},{internalType:"address",name:"to",type:"address"},{internalType:"uint256[]",name:"ids",type:"uint256[]"},{internalType:"uint256[]",name:"amounts",type:"uint256[]"},{internalType:"bytes",name:"data",type:"bytes"}],name:"safeBatchTransferFrom",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"address",name:"from",type:"address"},{internalType:"address",name:"to",type:"address"},{internalType:"uint256",name:"id",type:"uint256"},{internalType:"uint256",name:"amount",type:"uint256"},{internalType:"bytes",name:"data",type:"bytes"}],name:"safeTransferFrom",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"address",name:"operator",type:"address"},{internalType:"bool",name:"approved",type:"bool"}],name:"setApprovalForAll",outputs:[],stateMutability:"nonpayable",type:"function"}]])},760655,557295,e=>{"use strict";var a=e.i(843476),t=e.i(520133),n=e.i(244291),r=e.i(593817);e.s(["J",0,3e3,"c",0,({href:e,children:i})=>(0,a.jsxs)(t.L,{href:e,className:"flex items-center gap-1 underline-offset-2 hover:underline",children:[(0,a.jsx)("span",{className:"line-clamp-1",children:i}),(0,a.jsx)(n.f,{icon:r.f,size:4,className:"shrink-0"})]}),"P",0,e=>e.endsWith("n")?e.slice(0,-1):e],760655);var i=e.i(619273),o=e.i(374009),s=e.i(68014);let l=[2e3,5e3,1e4],d=async({question:e,categorySlug:a,getCategory:t,locale:n,timeZone:r})=>{if(!(0,s.q)(e))return e;try{let i=await t(a);return i?(0,s.b)({question:e,category:i,locale:n,timeZone:r}):e}catch(a){return console.error("Could not look up the round of a wallet event",a),e}};e.s(["W",0,(e=l)=>{let a=new Map,t=e=>{a.get(e)?.forEach(clearTimeout),a.delete(e)};return{schedule:(n,r)=>{t(n);let i=e.length-1;a.set(n,e.map((e,t)=>setTimeout(()=>{t===i&&a.delete(n),r()},e)))},cancelAll:()=>{for(let e of[...a.keys()])t(e)}}},"p",0,(e,{isPaused:a=()=>!1}={})=>{let t,n=new Map,r=0,o=3,s=Date.now(),l=()=>{let e=Date.now();if(3===o){s=e;return}let a=Math.floor((e-s)/2e3);0!==a&&(o=Math.min(3,o+a),s+=2e3*a)},d=()=>{clearTimeout(t),t=void 0},u=()=>{let a=[...n.values()];if(n.clear(),0===a.length)return;l(),o=Math.max(0,o-1);let t=r;e(a,e=>{t===r&&c(e)})},p=()=>{void 0!==t||0===n.size||a()||(l(),t=setTimeout(()=>{if(t=void 0,!a()){if(l(),0===o)return void p();u()}},o>0?300:Math.max(300,s+2e3-Date.now())))},c=e=>{for(let a of e)n.set((0,i.q)(a),a);p()};return{add:c,flush:()=>{d(),u()},cancel:()=>{d(),n.clear(),r+=1,o=3}}},"R",0,e=>(0,o.default)(e,500),"o",0,d,"K",0,(e,a,t)=>Promise.all([...new Map(a.map(e=>[(0,i.q)(e),e])).values()].map(a=>{let n=e.isFetching({queryKey:a})>0,r=e.invalidateQueries({queryKey:a},{cancelRefetch:!1});return n?r.then(()=>t([a])):r})).then(()=>void 0),"s",0,e=>e?.trim()||null],557295)},994765,e=>{"use strict";var a=e.i(271645),t=e.i(741100),n=e.i(619273),r=e.i(621482),i=e.i(266027),o=e.i(912598),s=e.i(519441),l=e.i(105602),d=e.i(900595),u=e.i(546475),p=e.i(51523),c=e.i(203600),f=e.i(914930),g=e.i(149519),y=e.i(45694),m=e.i(999752);let A=e=>["account-positions",e].filter(Boolean),v=async({address:e,filter:a,sort:n,pagination:r,requestPolicy:i})=>{let o=(0,t.f)(`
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
  `),s=await (0,f.T)({query:o,params:{address:e,filter:a,pagination:r,sort:n},returnPartialData:!0,...i});return s.account?.positions},h={first:100},C=({address:e,filter:a,sort:t,pagination:n=h,scope:i,options:o})=>{let s=o?.refetchInterval,d=(0,l.useMarketPageQueryPolicy)("GetAccountPositions");return(0,r.useInfiniteQuery)({queryKey:[...A(e),a,t,n,...i?[i]:[]],...(0,g.$)({queryFn:n=>{let{pageParam:r}=n;return d.execute(n,n=>v({address:e,filter:a,sort:t,pagination:r,requestPolicy:n}))},getNextPageParam:e=>{if(e?.pageInfo.hasNextPage)return{first:n.first,after:e.pageInfo.endCursor}},initialPageParam:n}),...o,...d.queryOptions,refetchInterval:"function"==typeof s?e=>s(e.state.data?(0,c.f)((0,g.p)(e.state.data).pages):[]):s})},b=async({address:e,filter:a})=>{let n=(0,t.f)(`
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
  `),r=await (0,f.T)({query:n,params:{address:e,filter:a,pagination:{first:1}},returnPartialData:!0});return r.account?.positions.totalCount??0},w=(e,a)=>e.reduce((e,t)=>{if(t.market.id!==a)return e;let n=(0,y.K)(t);return"claimable"===n?e.hasClaimable=!0:"clearable"===n&&(e.hasClearable=!0),e},{hasClaimable:!1,hasClearable:!1}),N=async({address:e})=>{let a=(0,t.f)(`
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
  `),n=await (0,f.T)({query:a,params:{address:e},returnPartialData:!0});return{claimablePositions:{edges:n.account?.claimablePositions?.edges??[]},clearablePositions:{edges:n.account?.clearablePositions?.edges??[]}}};e.s(["X",0,(e,a)=>[...A(e),{marketIds:[a]}],"h",0,A,"g",0,({options:e}={})=>{let{activeAddress:a}=(0,m.useWalletAddress)();return(0,i.useQuery)({queryKey:[...A(a),"claimable-account-positions"],queryFn:()=>N({address:a}),...e,enabled:e?.enabled!==!1&&!!a})},"v",0,C,"Y",0,({address:e,filter:a,options:t})=>(0,i.useQuery)({queryKey:[...A(e),"count",a],queryFn:()=>b({address:e,filter:a}),placeholderData:n.y,...t}),"r",0,e=>{let{activeAddress:a}=(0,m.useWalletAddress)(),{data:t}=(0,u.j)(),{data:n,isSuccess:r}=C({address:a,filter:{marketIds:e?[e]:void 0},scope:"resolved-position-kind",options:{enabled:!!a&&!!e&&!!t,refetchInterval:a=>!!w(a,e).hasClaimable&&s.z.constants.accountValueRefetchInterval}});return{...w((0,c.f)(n?.pages??[]),e),isSuccess:r}},"p",0,e=>{let{activeAddress:a}=(0,m.useWalletAddress)(),{data:t}=(0,u.j)(),{data:n,isSuccess:r}=C({address:a,filter:{marketIds:e?[e]:void 0},options:{enabled:!!a&&!!e&&!!t}}),i=(0,c.f)(n?.pages??[]).reduce((a,t)=>{if(t.market.id===e){let e=BigInt(t.shares),n=t.openSellOrdersShareCount?BigInt(t.openSellOrdersShareCount):0n;t.outcome.index===d.f.YES?(a.yesSharesCountWei+=e,a.yesOpenSellOrdersShareCountWei+=n):t.outcome.index===d.f.NO&&(a.noSharesCountWei+=e,a.noOpenSellOrdersShareCountWei+=n)}return a},{yesSharesCountWei:0n,noSharesCountWei:0n,yesOpenSellOrdersShareCountWei:0n,noOpenSellOrdersShareCountWei:0n});return{...i,sellAvailableYesSharesCountWei:i.yesSharesCountWei>i.yesOpenSellOrdersShareCountWei?i.yesSharesCountWei-i.yesOpenSellOrdersShareCountWei:0n,sellAvailableNoSharesCountWei:i.noSharesCountWei>i.noOpenSellOrdersShareCountWei?i.noSharesCountWei-i.noOpenSellOrdersShareCountWei:0n,isPositionsSuccess:r}},"z",0,()=>{let e=(0,o.d)(),{activeAddress:t}=(0,m.useWalletAddress)();return(0,a.useCallback)(()=>{(0,p.G)({callback:()=>{e.invalidateQueries({queryKey:A(t)})}})},[e,t])}])},13276,e=>{"use strict";var a=e.i(741100),t=e.i(619273),n=e.i(621482),r=e.i(266027),i=e.i(823838),o=e.i(519441),s=e.i(900595),l=e.i(546475),d=e.i(203600),u=e.i(914930),p=e.i(816701),c=e.i(999752),f=e.i(105602);let g=e=>["account-orders",e].filter(Boolean),y=async({marketId:e,pagination:t,filter:n,requestHeaders:r,requestPolicy:i})=>{let o=(0,a.f)(`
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
  `),s=await (0,u.T)({query:o,params:{marketId:e,filter:n,pagination:t},requestHeaders:r,...i});return s.market?.orders},m=({marketId:e,filter:a,pagination:t,options:r})=>{let{activeAddress:i}=(0,c.useWalletAddress)(),{data:s}=(0,l.j)(),d=(0,f.useMarketPageQueryPolicy)("GetMarketOrders");return(0,n.useInfiniteQuery)({queryKey:[...g(i),e,a],queryFn:async t=>{let{pageParam:n}=t;if(i)return d.execute(t,t=>y({marketId:e,filter:a,pagination:n,requestHeaders:{Authorization:`Bearer ${s}`},requestPolicy:t}))},getNextPageParam:e=>{if(e?.pageInfo.hasNextPage)return{first:t?.first??o.z.constants.defaultPagination.first,after:e.pageInfo.endCursor}},initialPageParam:t??o.z.constants.defaultPagination,enabled:!!i&&!!s&&r?.enabled!==!1,refetchInterval:r?.refetchInterval,...d.queryOptions})},A=async({address:e,filter:t,pagination:n,requestHeaders:r,requestPolicy:o})=>{let s=(0,a.f)(`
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
  `),l=await (0,u.T)({query:s,params:{address:(0,i.A)(e),filter:t,pagination:n},requestHeaders:r,returnPartialData:!0,...o});return l.account?.orders},v=({filter:e,pagination:a,options:t})=>{let{activeAddress:r}=(0,c.useWalletAddress)(),{data:i}=(0,l.j)(),s=(0,f.useMarketPageQueryPolicy)("GetAccountOrders");return(0,n.useInfiniteQuery)({queryKey:[...g(r),e],queryFn:async a=>{let{pageParam:t}=a;if(r)return s.execute(a,a=>A({address:r,filter:e,pagination:t,requestHeaders:{Authorization:`Bearer ${i}`},requestPolicy:a}))},getNextPageParam:e=>{if(e?.pageInfo.hasNextPage)return{first:a?.first??o.z.constants.defaultPagination.first,after:e.pageInfo.endCursor}},initialPageParam:a??o.z.constants.defaultPagination,enabled:!!r&&!!i&&t?.enabled!==!1,refetchInterval:t?.refetchInterval,placeholderData:t?.placeholderData,...s.queryOptions})},h=async({address:e,ids:t,requestHeaders:n,requestPolicy:r})=>{let i=(0,a.f)(`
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
  `),o=await (0,u.T)({query:i,params:{address:e,filter:{ids:t}},requestHeaders:n,...r});return o.account?.orders},C=async({address:e,categorySlug:t,requestHeaders:n})=>{let r,i=(0,a.f)(`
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
  `),o=[];do{let a=await (0,u.T)({query:i,params:{address:e,filter:{status:"OPEN",categorySlug:t},pagination:{first:100,after:r}},requestHeaders:n}),s=a.account?.orders;if(!s)break;o.push(...s.edges.map(e=>e.node)),r=s.pageInfo.hasNextPage?s.pageInfo.endCursor:void 0}while(r)return o},b=e=>[...g(e),"count"],w=async({address:e,filter:t,requestHeaders:n,requestPolicy:r})=>{let o=(0,a.f)(`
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
  `),s=await (0,u.T)({query:o,params:{address:(0,i.A)(e),filter:t,pagination:{first:1}},requestHeaders:n,...r});return s.account?.orders.totalCount??0},N=({filter:e,options:a})=>{let{activeAddress:n}=(0,c.useWalletAddress)(),{data:i}=(0,l.j)(),o=(0,f.useMarketPageQueryPolicy)("GetAccountOrdersCount");return(0,r.useQuery)({queryKey:[...b(n),e],queryFn:a=>n?o.execute(a,a=>w({address:n,filter:e,requestHeaders:{Authorization:`Bearer ${i}`},requestPolicy:a})):0,placeholderData:t.y,...a,enabled:a?.enabled!==!1&&!!n&&!!i,...o.queryOptions})};e.s(["W",0,h,"E",0,C,"X",0,b,"T",0,g,"D",0,v,"z",0,N,"A",0,({categorySlug:e,options:a})=>N({filter:{status:"OPEN",categorySlug:e},options:a}),"I",0,({marketId:e,outcome:a})=>{let t=v({filter:{status:"OPEN"}}),{openYesValue:n,openNoValue:r,openBuyOrdersValueForPosition:i}=(0,d.f)(t.data?.pages??[]).reduce((t,n)=>{if("BID"===n.quoteType){let r=(0,p.j)(BigInt(n.priceInCurrency)),i=BigInt(n.amount),o=BigInt(n.amountFilled),l=r*(0,p.j)(i-o);n.outcome.index===s.f.YES?t.openYesValue=t.openYesValue+l:n.outcome.index===s.f.NO&&(t.openNoValue=t.openNoValue+l),e&&a&&n.market.id===e&&n.outcome.name===a&&(t.openBuyOrdersValueForPosition=t.openBuyOrdersValueForPosition+l)}return t},{openYesValue:0,openNoValue:0,openBuyOrdersValueForPosition:0});return{openYesValue:n,openNoValue:r,openBuyOrdersValueForPosition:i,isLoading:t.isLoading}},"r",0,({marketId:e,outcome:a})=>{let t=m({marketId:e??"",filter:{status:"OPEN"},options:{enabled:!!e&&!!a}});return{openBuyOrdersValueForPosition:(0,d.f)(t.data?.pages??[]).reduce((e,t)=>{if("BID"!==t.quoteType||!a||t.outcome.name!==a)return e;let n=(0,p.j)(BigInt(t.priceInCurrency)),r=BigInt(t.amount)-BigInt(t.amountFilled);return e+n*(0,p.j)(r)},0),isLoading:t.isLoading}},"s",0,m])},826148,169528,e=>{"use strict";var a=e.i(271645),t=e.i(656679),n=e.i(752012),r=e.i(674768),i=e.i(519441),o=e.i(85625),s=e.i(908525),l=e.i(79832),d=e.i(700510),u=e.i(999752);let p=()=>{let{activeAddress:e}=(0,u.useWalletAddress)(),t=(0,d.f)({chainId:i.z.buildChain.id});return(0,a.useCallback)(async()=>{if(!e)throw Error("Account not found");if(!t)throw Error("No public client found");let{YIELD_BEARING_CTF_EXCHANGE:a,NON_YIELD_BEARING_CTF_EXCHANGE:r,YIELD_BEARING_CONDITIONAL_TOKENS:o,NON_YIELD_BEARING_CONDITIONAL_TOKENS:s,YIELD_BEARING_NEG_RISK_CONDITIONAL_TOKENS:d,YIELD_BEARING_NEG_RISK_CTF_EXCHANGE:u,NON_YIELD_BEARING_NEG_RISK_CTF_EXCHANGE:p,YIELD_BEARING_NEG_RISK_ADAPTER:c,NON_YIELD_BEARING_NEG_RISK_ADAPTER:f,USDT:g}=i.z.buildAddresses,[y,m,A,v,h,C,b,w,N,Y,P,I,T,S]=await Promise.all([t.readContract({address:o,abi:l.f,functionName:"isApprovedForAll",args:[e,a]}),t.readContract({address:s,abi:l.f,functionName:"isApprovedForAll",args:[e,r]}),t.readContract({address:d,abi:l.f,functionName:"isApprovedForAll",args:[e,u]}),t.readContract({address:s,abi:l.f,functionName:"isApprovedForAll",args:[e,p]}),t.readContract({address:d,abi:l.f,functionName:"isApprovedForAll",args:[e,c]}),t.readContract({address:s,abi:l.f,functionName:"isApprovedForAll",args:[e,f]}),t.readContract({address:g,abi:n.q,functionName:"allowance",args:[e,a]}),t.readContract({address:g,abi:n.q,functionName:"allowance",args:[e,r]}),t.readContract({address:g,abi:n.q,functionName:"allowance",args:[e,u]}),t.readContract({address:g,abi:n.q,functionName:"allowance",args:[e,p]}),t.readContract({address:g,abi:n.q,functionName:"allowance",args:[e,o]}),t.readContract({address:g,abi:n.q,functionName:"allowance",args:[e,s]}),t.readContract({address:g,abi:n.q,functionName:"allowance",args:[e,c]}),t.readContract({address:g,abi:n.q,functionName:"allowance",args:[e,f]})]),O=[y,b].every(Boolean),q=[m,w].every(Boolean);return{yieldBearingSingleOutcomeApproved:O,nonYieldBearingSingleOutcomeApproved:q,yieldBearingNegRiskApproved:[A,h,N].every(Boolean),nonYieldBearingNegRiskApproved:[v,C,Y].every(Boolean),singleYieldCtfApproved:y,singleNonYieldCtfApproved:m,negYieldCtfApproved:A,negNonYieldCtfApproved:v,negYieldAdapterApproved:h,negNonYieldAdapterApproved:C,singleYieldMarketAllowance:0n!==b,singleNonYieldMarketAllowance:0n!==w,negYieldMarketAllowance:0n!==N,negNonYieldMarketAllowance:0n!==Y,singleYieldSplitAllowance:0n!==P,singleNonYieldSplitAllowance:0n!==I,negYieldSplitAllowance:0n!==T,negNonYieldSplitAllowance:0n!==S}},[e,t])};e.s(["Z",0,({yieldBearingSingleOutcomeApproved:e,nonYieldBearingSingleOutcomeApproved:a,yieldBearingNegRiskApproved:t,nonYieldBearingNegRiskApproved:n},r)=>{let{isNegRisk:i,isYieldBearing:o}=r,s={needNegRiskApprovals:!1,needSingleOutcomeApprovals:!1};return i?s.needNegRiskApprovals=o?!t:!n:s.needSingleOutcomeApprovals=o?!e:!a,s},"l",0,p],169528);let{YIELD_BEARING_CTF_EXCHANGE:c,NON_YIELD_BEARING_CTF_EXCHANGE:f,YIELD_BEARING_CONDITIONAL_TOKENS:g,NON_YIELD_BEARING_CONDITIONAL_TOKENS:y,YIELD_BEARING_NEG_RISK_CONDITIONAL_TOKENS:m,YIELD_BEARING_NEG_RISK_CTF_EXCHANGE:A,NON_YIELD_BEARING_NEG_RISK_CTF_EXCHANGE:v,YIELD_BEARING_NEG_RISK_ADAPTER:h,NON_YIELD_BEARING_NEG_RISK_ADAPTER:C,USDT:b}=i.z.buildAddresses,w={singleYieldCtfApproved:{to:g,value:0n,data:(0,t.f)({abi:n.Y,functionName:"setApprovalForAll",args:[c,!0]})},singleNonYieldCtfApproved:{to:y,value:0n,data:(0,t.f)({abi:n.Y,functionName:"setApprovalForAll",args:[f,!0]})},negYieldCtfApproved:{to:m,value:0n,data:(0,t.f)({abi:n.Y,functionName:"setApprovalForAll",args:[A,!0]})},negNonYieldCtfApproved:{to:y,value:0n,data:(0,t.f)({abi:n.Y,functionName:"setApprovalForAll",args:[v,!0]})},negYieldAdapterApproved:{to:m,value:0n,data:(0,t.f)({abi:n.Y,functionName:"setApprovalForAll",args:[h,!0]})},negNonYieldAdapterApproved:{to:y,value:0n,data:(0,t.f)({abi:n.Y,functionName:"setApprovalForAll",args:[C,!0]})},singleYieldMarketAllowance:{to:b,value:0n,data:(0,t.f)({abi:n.q,functionName:"approve",args:[c,r._]})},singleNonYieldMarketAllowance:{to:b,value:0n,data:(0,t.f)({abi:n.q,functionName:"approve",args:[f,r._]})},negYieldMarketAllowance:{to:b,value:0n,data:(0,t.f)({abi:n.q,functionName:"approve",args:[A,r._]})},negNonYieldMarketAllowance:{to:b,value:0n,data:(0,t.f)({abi:n.q,functionName:"approve",args:[v,r._]})},singleYieldSplitAllowance:{to:b,value:0n,data:(0,t.f)({abi:n.q,functionName:"approve",args:[g,r._]})},singleNonYieldSplitAllowance:{to:b,value:0n,data:(0,t.f)({abi:n.q,functionName:"approve",args:[y,r._]})},negYieldSplitAllowance:{to:b,value:0n,data:(0,t.f)({abi:n.q,functionName:"approve",args:[h,r._]})},negNonYieldSplitAllowance:{to:b,value:0n,data:(0,t.f)({abi:n.q,functionName:"approve",args:[C,r._]})}};e.s(["G",0,w,"F",0,()=>{let{status:e,submit:t}=(0,o.f)(),n=p();return{status:e,sendPrerequisiteOps:(0,a.useCallback)(async({onSuccess:e,onError:a,approvalCoverage:r})=>{let i=[],{singleYieldCtfApproved:o,singleNonYieldCtfApproved:l,negYieldCtfApproved:d,negNonYieldCtfApproved:u,negYieldAdapterApproved:p,negNonYieldAdapterApproved:c,singleYieldMarketAllowance:f,singleNonYieldMarketAllowance:g,negYieldMarketAllowance:y,negNonYieldMarketAllowance:m,singleYieldSplitAllowance:A,singleNonYieldSplitAllowance:v,negYieldSplitAllowance:h,negNonYieldSplitAllowance:C}=await n(),b=r===s.v.ALL||r===s.v.YIELD_BEARING,N=r===s.v.ALL||r===s.v.NON_YIELD_BEARING;return b&&(o||i.push(w.singleYieldCtfApproved),d||i.push(w.negYieldCtfApproved),p||i.push(w.negYieldAdapterApproved),f||i.push(w.singleYieldMarketAllowance),y||i.push(w.negYieldMarketAllowance),A||i.push(w.singleYieldSplitAllowance),h||i.push(w.negYieldSplitAllowance)),N&&(l||i.push(w.singleNonYieldCtfApproved),u||i.push(w.negNonYieldCtfApproved),c||i.push(w.negNonYieldAdapterApproved),g||i.push(w.singleNonYieldMarketAllowance),m||i.push(w.negNonYieldMarketAllowance),v||i.push(w.singleNonYieldSplitAllowance),C||i.push(w.negNonYieldSplitAllowance)),t({ops:i,onError:a,onSuccess:e})},[t,n])}}],826148)},51818,e=>{"use strict";var a=e.i(191950),t=e.i(198464);let n=[0,1e3,2e3,4e3,8e3,15e3],r=new Map,i=new Map,o=(e=Date.now())=>{for(let[a,t]of r)t.expiresAt<=e&&r.delete(a);for(;r.size>100;){let e=r.keys().next().value;if(void 0===e)break;r.delete(e)}},s=(e,a)=>{let t=e.toLowerCase();o();let n=r.get(t);if(n)return a(n.order),()=>{};let s=i.get(t)??new Set;return s.add(a),i.set(t,s),()=>{s.delete(a),0===s.size&&i.delete(t)}};class l extends Error{orderHash;constructor(e,a){super("Order confirmation timed out",a),this.orderHash=e,this.name="OrderConfirmationUnknownError"}}let d=async(e,a)=>{let t,{fetchOrder:r}=a,i=a.wait??((e,a)=>new Promise(t=>{let n=globalThis.setTimeout(t,e);a?.addEventListener("abort",()=>{globalThis.clearTimeout(n),t()},{once:!0})})),o=a.random??Math.random,d=a.delaysMs??n,u=a.subscribeToOrder??s,p=new AbortController,c=()=>{},f=new Promise(a=>{c=u(e.orderHash,a)}),g=e=>Promise.race([e,f]);try{for(let a of d){let n=0===a?0:Math.floor(250*o()),s=await g(i(a+n,p.signal).then(()=>void 0));if(s)return s;try{let a=await g(r(e));if(a)return a}catch(e){t=e}}}finally{p.abort(),c()}throw new l(e.orderHash,{cause:t})};e.s(["T",0,l,"n",0,d,"V",0,e=>{if(e instanceof Error&&"OrderAlreadyExistsError"===e.message)return!0;let n=e instanceof t.a?e.clientError:e;if(n instanceof a.f){let e=n.response?.status;return"number"==typeof e&&e>=500&&e<600}return e instanceof TypeError},"e",0,e=>{let a=e.hash.toLowerCase(),t=Date.now();o(t),r.delete(a),r.set(a,{order:e,expiresAt:t+6e4}),o(t);let n=i.get(a);if(n)for(let t of(i.delete(a),n))t(e)}])},813563,e=>{"use strict";var a=e.i(806344),t=e.i(265880),n=e.i(908525);let r=["singleYieldCtfApproved","singleYieldMarketAllowance"],i=["singleNonYieldCtfApproved","singleNonYieldMarketAllowance"],o=["negYieldCtfApproved","negYieldAdapterApproved","negYieldMarketAllowance"],s=["negNonYieldCtfApproved","negNonYieldAdapterApproved","negNonYieldMarketAllowance"],l=[...r,...i],d=[...o,...s],u=()=>({singleYieldCtfApproved:"pending",singleNonYieldCtfApproved:"pending",negYieldCtfApproved:"pending",negNonYieldCtfApproved:"pending",negYieldAdapterApproved:"pending",negNonYieldAdapterApproved:"pending",singleYieldMarketAllowance:"pending",singleNonYieldMarketAllowance:"pending",negYieldMarketAllowance:"pending",negNonYieldMarketAllowance:"pending",singleYieldSplitAllowance:"pending",singleNonYieldSplitAllowance:"pending",negYieldSplitAllowance:"pending",negNonYieldSplitAllowance:"pending"}),p=(0,a.f)()((0,t.f)(e=>({open:!1,scope:"all",mode:"onboarding",approvalCoverage:n.v.ALL,approvalState:u(),approvalFlowStatus:"idle",setApprovalFlowStatus:a=>{e(e=>{e.approvalFlowStatus=a})},setApprovalDialog:a=>{e(e=>{e.open=a})},startApprovals:a=>{let{onSuccess:t,scope:r="all",approvalCoverage:i=n.v.ALL}=a||{};e(e=>{e.open=!0,e.onSuccess=t,e.scope=r,e.approvalCoverage=i,e.approvalState=u(),e.approvalFlowStatus="idle"})},setApprovalState:a=>{e(e=>{e.approvalState={...e.approvalState,...a}})},resetApprovals:()=>{e(e=>{e.approvalState=u(),e.approvalFlowStatus="idle",e.approvalCoverage=n.v.ALL})}})));e.s(["A",0,d,"C",0,s,"n",0,o,"t",0,l,"_",0,i,"j",0,r,"y",0,p])},908525,e=>{"use strict";let a={ALL:"all",YIELD_BEARING:"yield-bearing",NON_YIELD_BEARING:"non-yield-bearing"};e.s(["v",0,a,"J",0,e=>e?a.YIELD_BEARING:a.NON_YIELD_BEARING])},454955,e=>{"use strict";var a=e.i(843476);e.s(["f",0,({forwardedRef:e,...t})=>(0,a.jsx)("svg",{ref:e,width:"32",height:"32",viewBox:"0 0 32 32",fill:"none",xmlns:"http://www.w3.org/2000/svg",...t,children:(0,a.jsx)("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M20 2H12V4H20V2ZM4 6V8H6V28C6 29.1046 6.89543 30 8 30H24C25.1046 30 26 29.1046 26 28V8H28V6H4ZM8 28V8H24V28H8ZM12 12H14V24H12V12ZM20 12H18V24H20V12Z",fill:"currentColor"})})])},51523,e=>{"use strict";e.s(["W",0,function(e,a){let t,n=[];return(...r)=>(t&&clearTimeout(t),new Promise((i,o)=>{n.push({resolve:i,reject:o,args:r}),t=setTimeout(async()=>{let a=[...n];n.length=0;let t=a.length>0?a[a.length-1].args:r;try{let n=await e(...t);for(let e of a)e.resolve(n)}catch(e){for(let t of a)t.reject(e)}},a)}))},"G",0,({callback:e,totalIterations:a=8,initialTimeoutMs:t=250,backoffFactor:n=2,maxInterval:r=2e3})=>{let i=0,o=t,s=()=>{e(),(i+=1)<a&&(o*=n,setTimeout(s,r?Math.min(o,r):o))};return setTimeout(s,t)}])}]);