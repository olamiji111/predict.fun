(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,525647,e=>{"use strict";var t=e.i(843476),r=e.i(225913),a=e.i(551360);let s=(0,r.f)("mx-auto px-4",{variants:{variant:{stretch:"px-0 md:px-0",vStack:"flex flex-col gap-8"},layout:{default:"max-w-screen-xl",large:"max-w-screen-2xl md:px-8",wide:"max-w-screen-3xl md:px-6",full:"w-full md:px-10"}},compoundVariants:[{variant:"stretch",layout:["default","wide","full","large"],className:"md:px-0"}],defaultVariants:{layout:"default"}});e.s(["f",0,({layout:e,variant:r,className:i,...n})=>(0,t.jsx)("div",{className:(0,a.f)(s({variant:r,layout:e}),i),...n})])},395157,e=>{"use strict";var t=e.i(843476),r=e.i(271645);e.s(["f",0,({src:e,poster:a,label:s,className:i})=>{let[n,o]=(0,r.useState)(null);return(0,r.useEffect)(()=>{if(!n)return;let e=new IntersectionObserver(([e])=>{e?.isIntersecting?n.play().catch(()=>{}):n.pause()});return e.observe(n),()=>e.disconnect()},[n]),(0,t.jsx)("video",{ref:o,src:e,poster:a,"aria-label":s,muted:!0,loop:!0,playsInline:!0,preload:"none",className:i})}])},179402,e=>{"use strict";var t=e.i(843476),r=e.i(334715),a=e.i(948148),s=e.i(32915),i=e.i(949940),n=e.i(469586),o=e.i(924408),l=e.i(551360),d=e.i(954779),c=e.i(19486);e.s(["f",0,({category:e,isResolved:u,livePeriodLabel:m,isResolving:p,className:h})=>{let y=(0,a.r)("EsportsCard"),x=(0,a.r)("Global"),f=(0,r.useLocale)(),C=(0,s.f)(),g=(0,i.useRenderNow)(),{marketVariant:v,startsAt:b,endsAt:w,listingState:j}=e,{isLiveToday:I,isLive:T,isEnded:S,shouldShowLive:M,isPostponed:k}=(0,c.Y)({marketVariant:v,startsAt:b,endsAt:w,isResolved:u,timeZone:C,listingState:j,now:g});return k?(0,t.jsx)("p",{className:(0,l.f)("token-detail bg-ui-01 min-w-0 shrink-0 truncate rounded-lg px-1 py-0.5",h),children:x("postponed")}):p&&!u?(0,t.jsx)("p",{className:(0,l.f)("token-detail bg-ui-01 min-w-0 shrink-0 truncate rounded-lg px-1 py-0.5",h),children:y("resolving")}):S?(0,t.jsx)("p",{className:(0,l.f)("token-detail bg-ui-01 min-w-0 shrink-0 truncate rounded-lg px-1 py-0.5",h),children:w?(0,d.n)(w,f,C):y("ended")}):T?M?(0,t.jsxs)(o.E,{gap:1,children:[(0,t.jsx)(n.f,{colorClassName:"bg-error",className:"size-3.5"}),(0,t.jsx)("p",{className:"token-detail text-error font-semibold",children:m??y("live")})]}):null:(0,t.jsx)("p",{className:(0,l.f)("token-detail bg-ui-01 min-w-0 truncate rounded-lg px-1 py-0.5",h),children:I?(0,d.C)(b,"time",f,C):(0,d.n)(b,f,C)})}])},85463,313469,e=>{"use strict";var t=e.i(843476),r=e.i(271645),a=e.i(519441),s=e.i(900595),i=e.i(924408),n=e.i(730507),o=e.i(644298),l=e.i(551360),d=e.i(816701),c=e.i(877732);let u=({market:e,title:r,outcomeIndex:a,imageUrl:n,badgeSrc:u,hasRealtimeQuotes:m=!0,score:p,record:h})=>{let{id:y,chancePercentage:x,decimalPrecision:f}=e,{asks:C,bids:g,lastOrderSettled:v}=(0,o.useRealtimeMarketQuote)(y,{enabled:m})??{},b=(0,d.s)(v,C,g,f)??x,w=a===s.f.YES?b:b?100-b:void 0;return(0,t.jsxs)(i.E,{gap:2,className:"relative h-8 w-full rounded-[10px] p-1",children:[(0,t.jsx)("div",{className:(0,l.f)("rounded-mini bg-expanded-black-alpha absolute inset-y-0 left-0 transition-(--transition-size) duration-500"),style:{width:`${w??0}%`}}),void 0!==p&&(0,t.jsx)("span",{className:"rounded-mini border-border-01 bg-ui-card token-detail relative flex h-7 min-w-7 shrink-0 items-center justify-center border px-1 font-bold tabular-nums",children:p}),(0,t.jsx)("div",{className:"rounded-mini border-border-01 relative h-7 w-7 shrink-0 overflow-hidden border",children:(0,t.jsx)(c.f,{src:u??n,fallbackSrc:u?n??void 0:void 0,alt:"",sizes:"56px"})}),(0,t.jsxs)(i.E,{gap:1,className:"min-w-0 flex-1",children:[(0,t.jsx)("p",{className:"token-detail min-w-0 truncate font-semibold",children:r}),!!h&&(0,t.jsx)("span",{className:"token-detail text-03 shrink-0 tabular-nums",children:h})]})]})};e.s(["f",0,({isSingularMarket:e,markets:o,marketsWithoutDraw:l,isResolved:d,categoryTitle:c,onClickOutcome:m,hasRealtimeQuotes:p,teamScores:h,teamRecords:y})=>{let x=(0,n.d)(c),f=o[0]?.category.id,C=(0,r.useMemo)(()=>{let e=f?(0,n.H)(f):null;return e?.map(e=>`https://${a.z.constants.staticDomain}/${e}`)},[f]);return(0,t.jsx)(i.Q,{gap:2,className:"min-w-0 flex-1",children:e?o[0].outcomes.edges.map(({node:e},r)=>{let a=o[0];return(0,t.jsx)(u,{market:a,title:x?.[r]??e.name,outcomeIndex:e.index,imageUrl:e.imageUrl??a.imageUrl,badgeSrc:C?.[r],hasRealtimeQuotes:p,score:h?.[r],record:y?.[r],onClick:()=>{d||m?.({outcome:e,marketId:a.id,categoryId:a.category.id})}},e.id)}):l.slice(0,2).map((e,r)=>{let a=e.outcomes.edges.find(({node:e})=>e.index===s.f.YES)?.node;return(0,t.jsx)(u,{market:e,title:x?.[r]??e.title,outcomeIndex:s.f.YES,imageUrl:e.imageUrl,badgeSrc:C?.[r],hasRealtimeQuotes:p,score:h?.[r],record:y?.[r],onClick:()=>{a&&!d&&m?.({outcome:a,marketId:e.id,categoryId:e.category.id})}},e.id)})})}],85463);var m=e.i(948148),p=e.i(244291);let h=({forwardedRef:e,...r})=>(0,t.jsxs)("svg",{ref:e,width:"14",height:"13",viewBox:"0 0 14 13",fill:"none",xmlns:"http://www.w3.org/2000/svg",...r,children:[(0,t.jsx)("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M9.84375 1.3125H12.6875V10.9375H9.84375V1.3125ZM4.375 8.3125V10.9375H1.3125V8.3125H4.375Z",fill:"currentColor",fillOpacity:"0.15"}),(0,t.jsx)("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M8.53125 3.5V0H14V12.25H0V7H4.375V3.5H8.53125ZM9.84375 1.3125H12.6875V10.9375H9.84375V1.3125ZM8.53125 4.8125H5.6875V10.9375H8.53125V4.8125ZM4.375 8.3125V10.9375H1.3125V8.3125H4.375Z",fill:"currentColor"})]});var y=e.i(352455);e.s(["f",0,({volumeTotalUsd:e,className:r})=>{let a=(0,m.r)("EsportsCard"),s=(0,m.r)("MarketCard"),n=(0,y.H)(e,{upperBoundary:100,maxDigitsAboveBoundary:+(e>999999),minimumFractionDigits:0,notation:e>99999?"compact":void 0});return(0,t.jsxs)(i.E,{gap:1,className:(0,l.f)("text-03 shrink-0",r),children:[(0,t.jsx)(p.f,{icon:h,size:3}),e<500?(0,t.jsx)("p",{className:"font-semibold",children:a("new")}):(0,t.jsx)("p",{children:s("vol",{volume:n})})]})}],313469)},309707,e=>{"use strict";let t=`
  rewards {
    rewardType
    tokenSymbol
    decimals
    totalAmount
    tiers {
      rankFrom
      rankTo
      amountPerRank
    }
  }
`,r=`
  teams {
    name
    shortName
    logoUrl
  }
`,a=`
  pageInfo {
    hasNextPage
    hasPreviousPage
    startCursor
    endCursor
  }
`,s=e=>{if(e?.aborted)throw new DOMException("Aborted","AbortError")},i=async({fetchPage:e,limit:t=1/0,signal:r})=>{let a,i=[];do{s(r);let t=await e(a);i.push(...t.edges.map(e=>e.node)),a=t.pageInfo.hasNextPage?t.pageInfo.endCursor??void 0:void 0}while(a&&i.length<t)return i};e.s(["_",0,a,"R",0,t,"Y",0,r,"F",0,e=>e?{Authorization:`Bearer ${e}`}:void 0,"j",0,i])},464702,34778,e=>{"use strict";var t=e.i(326295),r=e.i(954616),a=e.i(266027),s=e.i(912598),i=e.i(105602),n=e.i(546475),o=e.i(999752);let l=["CS2_USP_S_KILL_CONFIRMED","CS2_AWP_ASIIMOV","CS2_M4A1_S_PRINTSTREAM","CS2_AK47_FIRE_SERPENT","CS2_KARAMBIT_DOPPLER_PHASE4"];e.s(["F",0,l,"q",0,{CS2_USP_S_KILL_CONFIRMED:"USP-S | Kill Confirmed (FT)",CS2_AWP_ASIIMOV:"AWP | Asiimov (FT)",CS2_M4A1_S_PRINTSTREAM:"M4A1-S | Printstream (FT)",CS2_AK47_FIRE_SERPENT:"AK-47 | Fire Serpent (FT)",CS2_KARAMBIT_DOPPLER_PHASE4:"Karambit | Doppler (FN), Phase 4"}],34778);var d=e.i(582640);let c=e=>{let t=l.indexOf(e);return t<0?l.length:t},u={COMPLETED:"completed",LIVE:"live",UNKNOWN:"unknown",UPCOMING:"upcoming"},m=e=>{let t=Number(e);return Number.isFinite(t)?t:0},p=e=>e.phases.find(t=>t.phaseId===e.currentPhaseId)??e.phases[0]??null,h=e=>e?{name:e.name,shortName:e.shortName,logoUrl:e.logoUrl}:null,y=e=>({id:e.id,title:e.title,categorySlug:e.categorySlug,startsAt:e.startsAt,status:u[e.status]??"unknown",group:"COMPLETED"!==e.status?0===e.teams.length?"comingSoon":"open":e.revealEnabledAt?"settled":"settling",homeTeam:h(e.teams[0]),awayTeam:h(e.teams[1]),revealEnabledAt:e.revealEnabledAt,stage:e.round?{code:e.round.stage.code,name:e.round.stage.name}:null,round:e.round?{code:e.round.code,name:e.round.name}:null}),x=(e,t)=>e.displayOrder-t.displayOrder,f=(e,t)=>{let r=e?.rewards.find(e=>e.rewardType===t);return r?(0,d.V)(r.totalAmount,r.decimals):null},C=e=>{let t=p(e);return{usdt:f(t,"TOKEN"),points:f(t,"PREDICT_POINTS")}},g=e=>({joined:e.joined,joinedAt:e.joinedAt}),v=/^SPECIAL_\d+$/,b=new Set(["USDT","PREDICT_POINTS"]),w=(e,t=null)=>{if(t&&!b.has(t))return{kind:"item",item:t};if(!e)return null;switch(e.rewardType){case"TOKEN":return{kind:"token",symbol:e.tokenSymbol??"USDT",amount:(0,d.V)(e.amount,e.decimals)};case"PREDICT_POINTS":return{kind:"points",amount:m(e.amount)};default:return null}},j=(e,t)=>({boxTypeId:t,prizes:e.boxCounts.filter(e=>e.boxTypeId===t).flatMap(e=>{let t=w(e.rewardPerBox,e.prizeType);return Array.from({length:m(String(e.openedCount))},()=>t)})}),I=e=>({id:e.id,matchId:e.matchId,boxTypeId:e.boxTypeId,revealedAt:e.revealedAt,openedAt:e.openedAt,prize:w(e.reward,e.prizeType)}),T=e=>e.reduce((e,t)=>e+t.revealedCount,0),S=e=>({matchId:e.matchId,revealedAt:e.revealedAt,metrics:e.metrics?{preMatchVolumeUsd:m(e.metrics.preMatchVolumeUsd),inMatchVolumeUsd:m(e.metrics.inMatchVolumeUsd),preMatchTradeCount:m(String(e.metrics.preMatchTradeCount)),inMatchTradeCount:m(String(e.metrics.inMatchTradeCount))}:null,boxCounts:(e.boxCounts??[]).map(e=>({boxTypeId:e.boxTypeId,count:e.revealedCount}))}),M=e=>({matchId:e.id,hasParticipated:e.myParticipation?.hasParticipated??!1,allocatedBoxCount:e.myParticipation?.allocatedBoxCount??null,performance:e.myPerformance?S(e.myPerformance):null});var k=e.i(309707),A=e.i(914930);let N=`
  rewardType
  currencyId
  tokenSymbol
  decimals
  amount
`,$=`
  matchId
  phaseId
  revealedAt
  metrics {
    preMatchVolumeUsd
    inMatchVolumeUsd
    preMatchTradeCount
    inMatchTradeCount
  }
  boxCounts {
    boxTypeId
    revealedCount
  }
`,P=`
  query GetCs2MajorInfo($code: String!) {
    activity(activityCode: $code) {
      info {
        code
        name
        startsAt
        endsAt
        currentPhaseId
        joinedUsers
        stages {
          id
          code
          name
          displayOrder
          startsAt
          endsAt
          rounds {
            id
            code
            name
            displayOrder
          }
        }
        phases {
          phaseId
          phaseCode
          name
          startsAt
          endsAt
          snapshotStatus
          ${k.R}
        }
      }
    }
  }
`,_=`
  query GetCs2MajorMatches(
    $code: String!
    $phaseId: Int!
    $status: ActivityMatchStatus
    $first: Int!
    $after: String
  ) {
    activity(activityCode: $code) {
      matches(phaseId: $phaseId, status: $status, first: $first, after: $after) {
        edges {
          cursor
          node {
            id
            phaseId
            title
            rootCategoryId
            categorySlug
            startsAt
            endsAt
            status
            revealEnabledAt
            round {
              code
              name
              stage {
                code
                name
              }
            }
            ${k.Y}
          }
        }
        ${k._}
      }
    }
  }
`,q=`
  query GetMyCs2MajorMatches(
    $code: String!
    $phaseId: Int!
    $first: Int!
    $after: String
  ) {
    activity(activityCode: $code) {
      matches(phaseId: $phaseId, first: $first, after: $after) {
        edges {
          cursor
          node {
            id
            myParticipation {
              hasParticipated
              allocatedBoxCount
            }
            myPerformance {
              ${$}
            }
          }
        }
        ${k._}
      }
    }
  }
`,E=`
  query GetCs2MajorBoxTypes($code: String!) {
    activity(activityCode: $code) {
      boxTypes {
        id
        code
        name
        rarity
      }
    }
  }
`,R=`
  query GetMyCs2MajorRegistration($code: String!) {
    activity(activityCode: $code) {
      registration {
        joined
        joinedAt
      }
    }
  }
`,F=`
  query GetMyCs2MajorPerformance($code: String!, $matchId: ID!) {
    activity(activityCode: $code) {
      myPerformance(matchId: $matchId) {
        ${$}
      }
    }
  }
`,B=`
  query GetMyCs2MajorBoxSummary($code: String!) {
    activity(activityCode: $code) {
      myBoxSummary {
        phaseId
        canOpen
        boxCounts {
          boxTypeId
          revealedCount
          openedCount
          prizeType
          rewardPerBox {
            ${N}
          }
        }
      }
    }
  }
`,V=`
  query GetMyCs2MajorBoxes(
    $code: String!
    $matchId: ID
    $boxTypeId: ID
    $opened: Boolean
    $orderBy: ActivityBoxOrder
    $first: Int!
    $after: String
  ) {
    activity(activityCode: $code) {
      myBoxes(
        matchId: $matchId
        boxTypeId: $boxTypeId
        opened: $opened
        orderBy: $orderBy
        first: $first
        after: $after
      ) {
        edges {
          cursor
          node {
            id
            matchId
            boxTypeId
            status
            revealedAt
            openedAt
            reward {
              ${N}
            }
            prizeType
          }
        }
        ${k._}
      }
    }
  }
`,H=`
  query GetCs2MajorBoxLeaderboard(
    $code: String!
    $first: Int!
    $after: String
  ) {
    activity(activityCode: $code) {
      boxLeaderboard(first: $first, after: $after) {
        totalCount
        edges {
          cursor
          node {
            walletId
            address
            username
            rank
            sourceMatchCount
            boxCounts {
              boxTypeId
              revealedCount
            }
          }
        }
        ${k._}
      }
    }
  }
`,L=`
  query GetMyCs2MajorBoxStanding($code: String!) {
    activity(activityCode: $code) {
      myBoxStanding {
        phaseId
        rank
        sourceMatchCount
        boxCounts {
          boxTypeId
          revealedCount
        }
      }
    }
  }
`,O=`
  mutation JoinCs2Major($code: String!) {
    join(activityCode: $code) {
      joined
      joinedAt
    }
  }
`,K=`
  mutation RevealCs2MajorMatch($code: String!, $matchId: ID!) {
    revealMatch(activityCode: $code, matchId: $matchId) {
      ${$}
    }
  }
`,D=`
  mutation OpenCs2MajorBoxes($code: String!, $boxIds: [ID!]!) {
    openAllBoxes(activityCode: $code, boxIds: $boxIds) {
      boxCounts {
        boxTypeId
        openedCount
        prizeType
        rewardPerBox {
          ${N}
        }
      }
    }
  }
`,Q="cs2-major",U=async(e,t)=>(await (0,A.T)({query:P,params:{code:Q},signal:e,...t})).activity.info,z=async(e,t,r)=>(await (0,A.T)({query:_,params:{code:Q,...e},signal:t,...r})).activity.matches,Z=async(e,t,r,a)=>(await (0,A.T)({query:q,params:{code:Q,...e},requestHeaders:(0,k.F)(t),signal:r,...a})).activity.matches,G=async e=>(await (0,A.T)({query:E,params:{code:Q},signal:e})).activity.boxTypes,W=async(e,t,r)=>(await (0,A.T)({query:R,params:{code:Q},requestHeaders:(0,k.F)(e),signal:t,...r})).activity.registration,Y=async(e,t,r)=>(await (0,A.T)({query:F,params:{code:Q,matchId:e},requestHeaders:(0,k.F)(t),signal:r})).activity.myPerformance,J=async(e,t)=>(await (0,A.T)({query:B,params:{code:Q},requestHeaders:(0,k.F)(e),signal:t})).activity.myBoxSummary,X=async(e,t,r)=>(await (0,A.T)({query:V,params:{code:Q,...e},requestHeaders:(0,k.F)(t),signal:r})).activity.myBoxes,ee=async(e,t)=>(await (0,A.T)({query:H,params:{code:Q,...e},signal:t})).activity.boxLeaderboard,et=async(e,t)=>(await (0,A.T)({query:L,params:{code:Q},requestHeaders:(0,k.F)(e),signal:t})).activity.myBoxStanding,er=async e=>(await (0,A.T)({query:O,params:{code:Q},requestHeaders:(0,k.F)(e)})).join,ea=async(e,t)=>(await (0,A.T)({query:K,params:{code:Q,matchId:e},requestHeaders:(0,k.F)(t)})).revealMatch,es=async(e,t)=>(await (0,A.T)({query:D,params:{code:Q,boxIds:e},requestHeaders:(0,k.F)(t)})).openAllBoxes,ei=async({info:e,signal:t,requestPolicy:r})=>{let a=p(e);return(({info:e,matches:t})=>{let r=p(e);return{name:e.name,startsAt:e.startsAt,endsAt:e.endsAt,phaseId:r?.phaseId??null,prizePool:C(e),registrationCount:e.joinedUsers,stages:[...e.stages].sort(x).map(e=>({code:e.code,name:e.name,startsAt:e.startsAt,endsAt:e.endsAt,rounds:[...e.rounds].sort(x).map(({code:e,name:t})=>({code:e,name:t}))})),matches:t.map(y)}})({info:e,matches:a?await (0,k.j)({fetchPage:e=>z({phaseId:a.phaseId,first:100,after:e},t,r),signal:t}):[]})},en=async({info:e,authToken:t,signal:r,requestPolicy:a})=>{let s=p(e);return s?(await (0,k.j)({fetchPage:e=>Z({phaseId:s.phaseId,first:100,after:e},t,r,a),signal:r})).map(M):[]},eo=async e=>[...await G(e)].sort((e,t)=>e.rarity-t.rarity).map(({id:e,code:t,name:r,rarity:a})=>({id:e,code:t,name:v.test(t)?"Special":r,rarity:a})),el=async(e,t,r)=>g(await W(e,t,r)),ed=async e=>g(await er(e)),ec=async(e,t,r)=>S(await Y(e,t,r)),eu=async(e,t)=>{var r;let a;return a=(r=await J(e,t)).boxCounts.map(e=>({boxTypeId:e.boxTypeId,revealedCount:e.revealedCount,openedCount:e.openedCount,unopenedCount:Math.max(e.revealedCount-e.openedCount,0),prize:w(e.rewardPerBox,e.prizeType)})),{canOpen:r.canOpen,totalEarned:a.reduce((e,t)=>e+t.revealedCount,0),unopenedCount:a.reduce((e,t)=>e+t.unopenedCount,0),countsByType:a,prizes:(e=>{let t=new Map,r=new Map,a=0;for(let s of e){let e=w(s.rewardPerBox,s.prizeType);if(e&&!(s.openedCount<=0))if("item"===e.kind){let t=w(s.rewardPerBox),a=t?.kind==="token"?{symbol:t.symbol,amount:t.amount}:null,i=`${e.item}:${a?.amount??""}`,n=r.get(i);r.set(i,{item:e.item,quantity:(n?.quantity??0)+s.openedCount,worth:a})}else"points"===e.kind?a+=e.amount*s.openedCount:t.set(e.symbol,(t.get(e.symbol)??0)+e.amount*s.openedCount)}return{tokens:[...t].map(([e,t])=>({symbol:e,amount:t})),points:a,items:[...r.values()].sort((e,t)=>c(e.item)-c(t.item)||(t.worth?.amount??0)-(e.worth?.amount??0))}})(r.boxCounts)}},em=async(e,t={},r)=>(await (0,k.j)({fetchPage:a=>X({...t,first:100,after:a},e,r),signal:r})).map(I),ep=async(e,t)=>S(await ea(e,t)),eh=async({boxTypeId:e,boxIds:t},r)=>{let a=[];for(let s=0;s<t.length;s+=200){let i=t.slice(s,s+200),n=await es(i,r);a.push(...j(n,e).prizes)}return{boxTypeId:e,prizes:a}},ey=async({first:e,after:t,signal:r})=>{let a=await ee({first:e,after:t},r);return{entries:a.edges.map(e=>{let t;return{walletId:(t=e.node).walletId,rank:t.rank,address:t.address,username:t.username,revealedBoxCount:T(t.boxCounts),countsByType:Object.fromEntries(t.boxCounts.map(e=>[e.boxTypeId,e.revealedCount])),settledMatchCount:t.sourceMatchCount}}),nextCursor:a.pageInfo.hasNextPage?a.pageInfo.endCursor:null,totalCount:a.totalCount}},ex=async(e,t)=>{let r;return{rank:(r=await et(e,t)).rank,revealedBoxCount:T(r.boxCounts),settledMatchCount:r.sourceMatchCount}},ef={all:["cs2-major"],info:()=>[...ef.all,"info"],activity:()=>[...ef.all,"activity"],boxTypes:()=>[...ef.all,"box-types"],leaderboard:(e,t)=>[...ef.all,"leaderboard",e,t??"first"],viewer:e=>[...ef.all,"viewer",e??"authenticated"],registration:e=>[...ef.viewer(e),"registration"],matchStates:e=>[...ef.viewer(e),"match-states"],boxSummary:e=>[...ef.viewer(e),"box-summary"],boxes:e=>[...ef.viewer(e),"boxes"],boxStanding:e=>[...ef.viewer(e),"box-standing"],performance:(e,t)=>[...ef.viewer(e),"performance",...t?[t]:[]]},eC=()=>{let{authenticated:e}=(0,t.f)(),{activeAddress:r}=(0,o.useWalletAddress)(),a=(0,n.j)();return{activeAddress:r,authToken:a.data,isReady:e&&!!r&&!!a.data,authenticated:e}},eg={queryKey:ef.info(),queryFn:({signal:e})=>U(e,void 0),retry:!1,staleTime:3e5},ev=()=>{let e=(0,s.d)(),t=(0,i.useMarketPageQueryPolicy)("GetCs2MajorInfo",{maxAttempts:1});return()=>e.fetchQuery({...eg,queryFn:e=>t.execute(e,t=>U(e.signal,t)),...t.queryOptions})},eb=e=>{if(!e)throw Error("CS2 Major requires authentication");return e},ew=async e=>eb((await e()).data);e.s(["b",0,()=>{let e=ev(),t=(0,i.useMarketPageQueryPolicy)("GetCs2MajorMatches",{maxAttempts:1});return(0,a.useQuery)({queryKey:ef.activity(),queryFn:async r=>{let a=await e();return t.execute(r,e=>ei({info:a,signal:r.signal,requestPolicy:e}))},retry:!1,staleTime:6e4,refetchInterval:6e4})},"A",0,()=>(0,a.useQuery)({queryKey:ef.boxTypes(),queryFn:({signal:e})=>eo(e),retry:!1,staleTime:18e5}),"I",0,({pageSize:e,after:t})=>(0,a.useQuery)({queryKey:ef.leaderboard(e,t),queryFn:({signal:r})=>ey({first:e,after:t,signal:r}),retry:!1,staleTime:6e4,placeholderData:e=>e}),"v",0,()=>(0,a.useQuery)({...eg,select:C}),"P",0,()=>{let e=eC(),t=(0,i.useMarketPageQueryPolicy)("GetMyCs2MajorRegistration",{maxAttempts:1});return(0,a.useQuery)({queryKey:ef.registration(e.activeAddress),queryFn:r=>t.execute(r,t=>el(eb(e.authToken),r.signal,t)),enabled:e.isReady,retry:!1,staleTime:3e4})},"u",0,()=>{let e=(0,s.d)(),{activeAddress:t}=(0,o.useWalletAddress)(),{refetch:a}=(0,n.j)();return(0,r.f)({mutationFn:async()=>ed(await ew(a)),onSuccess:r=>{e.setQueryData(ef.registration(t),r),e.fetchQuery({...eg,staleTime:0}).then(t=>e.setQueryData(ef.activity(),e=>e&&{...e,registrationCount:t.joinedUsers}))}})},"w",0,()=>{let e=eC();return(0,a.useQuery)({queryKey:ef.boxStanding(e.activeAddress),queryFn:({signal:t})=>ex(eb(e.authToken),t),enabled:e.isReady,retry:!1,staleTime:3e4})},"$",0,()=>{let e=eC();return(0,a.useQuery)({queryKey:ef.boxSummary(e.activeAddress),queryFn:({signal:t})=>eu(eb(e.authToken),t),enabled:e.isReady,retry:!1,staleTime:3e4})},"x",0,()=>{let e=eC();return(0,a.useQuery)({queryKey:ef.boxes(e.activeAddress),queryFn:({signal:t})=>em(eb(e.authToken),{},t),enabled:e.isReady,retry:!1,staleTime:3e4})},"j",0,(e,{fetch:t=!0}={})=>{let r=eC();return(0,a.useQuery)({queryKey:ef.performance(r.activeAddress,e??void 0),queryFn:({signal:t})=>ec(e,eb(r.authToken),t),enabled:t&&r.isReady&&null!==e,retry:!1,staleTime:3e4})},"W",0,({enabled:e=!0}={})=>{let t=eC(),r=ev(),s=(0,i.useMarketPageQueryPolicy)("GetMyCs2MajorMatches",{maxAttempts:1});return(0,a.useQuery)({queryKey:ef.matchStates(t.activeAddress),queryFn:async e=>{let a=await r();return s.execute(e,r=>en({info:a,authToken:eb(t.authToken),signal:e.signal,requestPolicy:r}))},enabled:t.isReady&&e,retry:!1,staleTime:3e4,refetchInterval:6e4})},"h",0,()=>{let e=(0,s.d)(),{activeAddress:t}=(0,o.useWalletAddress)(),{refetch:a}=(0,n.j)();return(0,r.f)({mutationFn:async e=>eh(e,await ew(a)),onSettled:()=>Promise.all([e.invalidateQueries({queryKey:ef.boxes(t)}),e.invalidateQueries({queryKey:ef.boxSummary(t)})])})},"F",0,()=>{let e=(0,s.d)(),{activeAddress:t}=(0,o.useWalletAddress)(),{refetch:a}=(0,n.j)();return(0,r.f)({mutationFn:async e=>ep(e,await ew(a)),onSuccess:r=>e.setQueryData(ef.performance(t,r.matchId),r),onSettled:()=>{e.invalidateQueries({queryKey:ef.viewer(t)}),e.invalidateQueries({queryKey:[...ef.all,"leaderboard"]})}})}],464702)},419239,e=>{"use strict";var t=e.i(843476);e.s(["f",0,({forwardedRef:e,...r})=>(0,t.jsx)("svg",{ref:e,xmlns:"http://www.w3.org/2000/svg",width:"37",height:"22",viewBox:"0 0 37 22",fill:"none",...r,children:(0,t.jsx)("path",{d:"M37 10.8399C37 17.1518 33.6486 22 27.9287 22C23.907 22 21.0918 20.3077 18.4553 14.8191C16.2657 19.3929 13.2271 21.7713 8.9372 21.817C3.70894 21.8628 0 17.6549 0 11.0229C0 4.71102 3.61957 0 9.11594 0C12.4227 0 15.8635 1.60083 18.6341 7.36383C21.3152 1.82952 23.907 0.137214 28.0181 0.137214C33.3358 0.137214 37 4.48233 37 10.8399ZM3.03865 11.0229C3.03865 15.0936 5.0942 18.7526 9.07126 18.7526C12.3333 18.7526 14.7464 16.1455 16.9807 11.2058C14.8357 5.94595 12.6014 3.01871 9.16063 3.01871C5.27295 3.01871 3.03865 6.76923 3.03865 11.0229ZM27.8394 3.20166C24.3092 3.20166 22.4771 6.03742 20.1534 11.0229C22.2089 16.0998 24.3539 18.9356 27.75 18.9356C31.6824 18.9356 34.0507 15.2765 34.0507 11.0686C34.0507 6.72349 31.593 3.20166 27.8394 3.20166Z",fill:"currentColor"})})])},93736,e=>{"use strict";var t=e.i(843476);e.s(["f",0,({forwardedRef:e,...r})=>(0,t.jsxs)("svg",{ref:e,xmlns:"http://www.w3.org/2000/svg",width:"10",height:"14",viewBox:"0 0 10 14",fill:"none",...r,children:[(0,t.jsx)("path",{d:"M7.54224 5.00008C7.94777 5.00003 8.32058 4.99988 8.62381 5.04647C8.79436 5.07268 8.96425 5.11636 9.12491 5.19174C9.20525 5.22943 9.28338 5.27498 9.35807 5.33029C9.43279 5.38562 9.50414 5.45093 9.57109 5.52744C9.8282 5.82135 9.92088 6.17213 9.96172 6.51928C9.98104 6.68356 9.99047 6.86821 9.99529 7.07104C10.0001 7.27385 10.0002 7.49493 10.0002 7.73207V11.0183C10.0002 11.4926 10.0004 11.9025 9.96172 12.231C9.92088 12.5782 9.82819 12.929 9.57109 13.2229C9.30339 13.5288 8.96496 13.6514 8.62381 13.7038C8.3206 13.7504 7.94774 13.7503 7.54224 13.7502H2.45793C2.05244 13.7503 1.67957 13.7504 1.37637 13.7038C1.03521 13.6514 0.696783 13.5288 0.429086 13.2229C0.171978 12.929 0.0792926 12.5782 0.0384544 12.231C-0.000196416 11.9025 -2.28853e-05 11.4926 1.55294e-06 11.0183V7.73207C-2.28854e-05 7.25776 -0.000196859 6.84783 0.0384544 6.51928C0.0792937 6.17213 0.171974 5.82135 0.429086 5.52744C0.696783 5.2215 1.03521 5.0989 1.37637 5.04647C1.67957 4.99988 2.05244 5.00003 2.45793 5.00008H7.54224Z",fill:"currentColor"}),(0,t.jsx)("path",{d:"M5.00009 0C6.72601 0 8.12514 1.39913 8.12514 3.12505V4.38118C7.94229 4.37525 7.7464 4.37505 7.54224 4.37507H6.87512V3.12505C6.87512 2.0895 6.03564 1.25002 5.00009 1.25002C3.96453 1.25002 3.12505 2.0895 3.12505 3.12505V4.37507H2.45793C2.2538 4.37505 2.05786 4.37525 1.87503 4.38118V3.12505C1.87503 1.39913 3.27417 0 5.00009 0Z",fill:"currentColor"})]})])},507259,72219,147508,635754,e=>{"use strict";var t=e.i(843476),r=e.i(520133),a=e.i(948148),s=e.i(244291);let i=({forwardedRef:e,...r})=>(0,t.jsxs)("svg",{ref:e,xmlns:"http://www.w3.org/2000/svg",width:"20",height:"20",viewBox:"0 0 20 20",fill:"none",...r,children:[(0,t.jsx)("path",{d:"M7.5 2.5H3.33333C2.8731 2.5 2.5 2.8731 2.5 3.33333V7.5C2.5 7.96025 2.8731 8.33333 3.33333 8.33333H7.5C7.96025 8.33333 8.33333 7.96025 8.33333 7.5V3.33333C8.33333 2.8731 7.96025 2.5 7.5 2.5Z",stroke:"currentColor",strokeWidth:"1.66667",strokeLinejoin:"round"}),(0,t.jsx)("path",{d:"M7.5 11.6667H3.33333C2.8731 11.6667 2.5 12.0397 2.5 12.5V16.6667C2.5 17.1269 2.8731 17.5 3.33333 17.5H7.5C7.96025 17.5 8.33333 17.1269 8.33333 16.6667V12.5C8.33333 12.0397 7.96025 11.6667 7.5 11.6667Z",stroke:"currentColor",strokeWidth:"1.66667",strokeLinejoin:"round"}),(0,t.jsx)("path",{d:"M16.6666 2.5H12.5C12.0397 2.5 11.6666 2.8731 11.6666 3.33333V7.5C11.6666 7.96025 12.0397 8.33333 12.5 8.33333H16.6666C17.1269 8.33333 17.5 7.96025 17.5 7.5V3.33333C17.5 2.8731 17.1269 2.5 16.6666 2.5Z",stroke:"currentColor",strokeWidth:"1.66667",strokeLinejoin:"round"}),(0,t.jsx)("path",{d:"M16.6666 11.6667H12.5C12.0397 11.6667 11.6666 12.0397 11.6666 12.5V16.6667C11.6666 17.1269 12.0397 17.5 12.5 17.5H16.6666C17.1269 17.5 17.5 17.1269 17.5 16.6667V12.5C17.5 12.0397 17.1269 11.6667 16.6666 11.6667Z",stroke:"currentColor",strokeWidth:"1.66667",strokeLinejoin:"round"})]});e.s(["f",0,i],72219);var n=e.i(924408),o=e.i(551360);e.s(["f",0,({tagKey:e,isSelected:l,href:d,className:c})=>{let u=(0,a.r)("CategoriesLayout"),m=(0,o.f)("rounded-button w-full cursor-pointer p-3 transition duration-100",{"bg-interactive-02":l,"hover:bg-hover-interactive-02 active:bg-onclick-interactive-02":!l},c),p=(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(s.f,{icon:i,size:5,className:"text-03 shrink-0"}),(0,t.jsx)("p",{className:"token-detail truncate font-semibold",children:u("allTagName",{tagName:u(e)})})]});return d?(0,t.jsx)(r.L,{prefetch:!1,href:d,"aria-current":l?"page":void 0,className:(0,o.f)("flex items-center gap-2",m),children:p}):(0,t.jsx)(n.E,{gap:2,className:m,children:p})}],507259);var l=e.i(271645),d=e.i(522640),c=e.i(616395),u=e.i(4592),m=e.i(814605),p=e.i(433522),h=e.i(360004),y=e.i(802902);let x=({ref:e,tag:i,href:f,getChildHref:C,className:g,iconClassName:v,nameClassName:b,showChildren:w=!1})=>{let j=(0,a.r)("CategoriesLayout"),I=(0,l.useId)(),[T,S]=(0,l.useState)(null),{filters:M}=(0,y.e)(),k=Object.values(M.selectedTags)[0],{id:A,name:N,totalCount:$}=i,P=k?.id===i.id,{data:_}=(0,c.I)(i.id,{enabled:w&&null==i.children}),q=i.children??_?.children??[],E=P||q.some(e=>e.id===k?.id),R=T??E;if(0===$&&!h.D.includes(A))return null;let F=q.length>0&&q.some(e=>e.totalCount>0||h.D.includes(e.id)),B=w&&F,V=(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(p.E,{tagId:A,imageUrl:i.imageUrl,iconClassName:v,nameClassName:b,children:N}),$>0&&(0,t.jsxs)("p",{className:"token-detail text-03 shrink-0",children:["(",$,")"]})]});return(0,t.jsxs)(n.Q,{children:[(0,t.jsxs)(n.E,{ref:e,className:(0,o.f)("rounded-button relative w-full cursor-pointer justify-between p-3 transition duration-100",{"hover:bg-hover-interactive-02 active:bg-onclick-interactive-02":!P},g),children:[f?(0,t.jsx)(r.L,{prefetch:!1,href:f,"aria-current":P?"page":void 0,onClick:e=>{B&&(e.stopPropagation(),P&&S(!R))},className:"flex min-w-0 items-center gap-2 after:absolute after:inset-0",children:V}):(0,t.jsx)(n.E,{gap:2,className:"min-w-0",children:V}),B&&(0,t.jsx)(u.K,{onClick:e=>{e.stopPropagation(),S(!R)},"aria-label":j("subcategoriesToggle",{tagName:N}),"aria-expanded":R,"aria-controls":I,variant:"ghost",size:"xs",className:"relative size-5 rounded-sm p-0",children:(0,t.jsx)(s.f,{icon:m.f,className:(0,o.f)("text-03 shrink-0 transition-transform",{"rotate-180":R}),size:4,"aria-hidden":!0})})]}),B&&(0,t.jsx)(d.f,{isOpen:R,children:(0,t.jsx)(n.Q,{id:I,inert:!R,gap:1,className:"pl-5",children:q.map(e=>{let r=k?.id===e.id;return(0,t.jsx)(x,{tag:e,href:C?.(e),getChildHref:C,className:(0,o.f)({"bg-interactive-02":r}),nameClassName:"font-normal"},e.id)})})})]})};e.s(["f",0,x],147508),e.s(["f",0,({forwardedRef:e,...r})=>(0,t.jsx)("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",ref:e,...r,children:(0,t.jsx)("path",{d:"M5.58105 5.78223C4.76149 6.59707 4.11179 7.5667 3.66797 8.63379C3.22427 9.70069 2.99518 10.8445 2.99512 12C2.99512 13.1557 3.22421 14.3001 3.66797 15.3672C4.11179 16.4343 4.76149 17.4039 5.58105 18.2188L4.52344 19.2822C3.56373 18.328 2.80195 17.1929 2.28223 15.9434C1.76265 14.694 1.49518 13.3541 1.49512 12.001C1.49512 10.6475 1.76246 9.30634 2.28223 8.05664C2.80195 6.8072 3.56381 5.67287 4.52344 4.71875L5.58105 5.78223ZM19.5537 4.71875C20.5133 5.67287 21.2752 6.8072 21.7949 8.05664C22.3147 9.30634 22.582 10.6475 22.582 12.001C22.582 13.3541 22.3145 14.694 21.7949 15.9434C21.2752 17.1929 20.5134 18.328 19.5537 19.2822L18.4961 18.2188C19.3157 17.4039 19.9654 16.4343 20.4092 15.3672C20.8529 14.3001 21.082 13.1557 21.082 12C21.082 10.8445 20.8529 9.70069 20.4092 8.63379C19.9654 7.5667 19.3157 6.59707 18.4961 5.78223L19.5537 4.71875ZM8.33203 8.82129C8.06042 9.23901 7.84471 9.73854 7.69727 10.29C7.54984 10.8417 7.47366 11.4345 7.47363 12.0332C7.47363 12.6319 7.54987 13.2247 7.69727 13.7764C7.84473 14.3281 8.06031 14.8282 8.33203 15.2461L7.66895 16.3213C7.30637 15.7637 7.01809 15.0965 6.82129 14.3604C6.62451 13.6241 6.52344 12.8323 6.52344 12.0332C6.52347 11.2343 6.62458 10.4431 6.82129 9.70703C7.01807 8.97094 7.30642 8.3036 7.66895 7.74609L8.33203 8.82129ZM16.4082 7.74609C16.7708 8.30365 17.0591 8.97085 17.2559 9.70703C17.4526 10.4432 17.5547 11.2342 17.5547 12.0332C17.5547 12.8324 17.4527 13.624 17.2559 14.3604C17.059 15.0966 16.7708 15.7637 16.4082 16.3213L15.7451 15.2461C16.0169 14.8282 16.2334 14.3281 16.3809 13.7764C16.5282 13.2248 16.6045 12.6319 16.6045 12.0332C16.6045 11.4345 16.5283 10.8417 16.3809 10.29C16.2334 9.73839 16.0168 9.23909 15.7451 8.82129L16.4082 7.74609ZM12 9.75C13.2426 9.75 14.25 10.7574 14.25 12C14.25 13.2426 13.2426 14.25 12 14.25C10.7574 14.25 9.75 13.2426 9.75 12C9.75 10.7574 10.7574 9.75 12 9.75ZM12 11.25C11.5858 11.25 11.25 11.5858 11.25 12C11.25 12.4142 11.5858 12.75 12 12.75C12.4142 12.75 12.75 12.4142 12.75 12C12.75 11.5858 12.4142 11.25 12 11.25Z",fill:"currentColor"})})],635754)},311561,89089,592252,e=>{"use strict";var t=e.i(843476),r=e.i(520133),a=e.i(522640),s=e.i(721374),i=e.i(75608),n=e.i(924408),o=e.i(551360),l=e.i(507259),d=e.i(147508),c=e.i(948148),u=e.i(244291),m=e.i(635754),p=e.i(802902),h=e.i(239517);let y=({className:e})=>{let a=(0,c.r)("CategoriesLayout"),{timeView:s}=(0,p.e)(),{getTimeViewHref:i}=(0,h.f)(),l="live"===s,d=i("live"),y=(0,o.f)("rounded-button w-full shrink-0 cursor-pointer gap-2 p-3 transition duration-100",{"bg-interactive-02":l,"hover:bg-hover-interactive-02 active:bg-onclick-interactive-02":!l},e),x=(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(u.f,{icon:m.f,size:5,className:"text-error"}),(0,t.jsx)("p",{className:"token-detail font-semibold whitespace-nowrap",children:a("live")})]});return d?(0,t.jsx)(r.L,{prefetch:!1,href:d,"aria-current":l?"page":void 0,className:(0,o.f)("flex items-center",y),children:x}):(0,t.jsx)(n.E,{className:y,children:x})};var x=e.i(519441),f=e.i(616395);let C=({totalCount:e})=>e>0;var g=e.i(360004),v=e.i(271645);let b=e=>{let t=(0,v.useRef)(0);return e>=0&&(t.current=e),e>=0?e:t.current},w={hasViewSwitcher:!1,hasSecondaryGroup:!1,showChildRows:!0,desktopRowGroupClassName:"-my-2 flex flex-col py-2"},j={sports:{...w,hasViewSwitcher:!0},esports:{...w,hasViewSwitcher:!0},crypto:{...w,hasSecondaryGroup:!0,showChildRows:!1,desktopRowGroupClassName:"-my-3 flex flex-col py-3"},politics:w,finance:w,culture:w,economy:w},I=e=>j[e],T=e=>{let t,r=x.z.constants.categoryTagIds[e],{filters:a,timeView:s}=(0,p.e)(),{goToCategory:i}=(0,h.f)(),n=Object.values(a.selectedTags)[0],{data:o,isLoading:l}=(0,f.I)(r),d=((e,t=[])=>(e??[]).filter(({id:e})=>!t.includes(e)).filter(C))(o?.children,g.U[e]),c=(t=o?.children,g.B[e].map(e=>(t??[]).find(t=>t.id===e)).filter(e=>void 0!==e).filter(C)),u=d.findIndex(({id:e})=>e===n?.id),m=c.findIndex(({id:e})=>e===n?.id),y=!!n&&n.id!==r,v=u>=0,w=m>=0,j=b(u),I=b(m);return{verticalTagId:r,verticalTag:o,isLoadingTags:l,tags:d,secondaryTags:c,selectedTag:n,selectedTagIndex:u,selectedSecondaryTagIndex:m,timeView:s,hasSelectedSubTag:y,isShowingAll:!y&&!s,hasSelectedListedTag:v,hasSelectedListedSecondaryTag:w,switcherIndex:j,secondarySwitcherIndex:I,goToCategory:i,selectAll:()=>i()}};e.s(["F",0,I,"x",0,T],89089);var S=e.i(153755),M=e.i(395157),k=e.i(464702),A=e.i(795342),N=e.i(55858);let $=()=>{let e=(0,c.r)("HomeSidebar"),{data:a}=(0,k.v)(),s=(0,A.F)(a),i=s?e("cs2MajorBannerAlt",{amount:s}):e("cs2MajorBannerAltNoAmount");return(0,t.jsx)(r.L,{href:`${N.b}?ref=esports_sidebar`,className:"border-border-01 block overflow-hidden rounded-xl border transition-opacity hover:opacity-95",children:(0,t.jsx)(M.f,{src:"/images/cs2-major/promo/banner-480x240.mp4",poster:"/images/cs2-major/promo/banner-480x240.jpg",label:i,className:"block aspect-[2/1] w-full object-cover"})})};var P=e.i(59827),_=e.i(640183),q=e.i(904593);let E=e=>{let t=(0,q.f)(e??0,void 0!==e);if(t&&void 0!==e)return{days:t.years||t.months?Math.floor(Math.max(0,e-Date.now())/864e5):t.days??0,hours:t.hours??0,minutes:t.minutes??0,seconds:t.seconds??0}},R=e=>({days:F(e?.days),hours:F(e?.hours),minutes:F(e?.minutes),seconds:F(e?.seconds)}),F=e=>void 0===e?"--":String(e).padStart(2,"0"),B=e=>{let[t,r]=(0,v.useState)();if((0,v.useEffect)(()=>{r(Date.now());let e=window.setInterval(()=>r(Date.now()),1e3);return()=>window.clearInterval(e)},[]),e&&void 0!==t){let r=new Date(e.picksCloseAt).getTime();if(Number.isFinite(r)&&t<r)return{targetMs:r,stage:"locks"};let a=e.settlesAt?new Date(e.settlesAt).getTime():0/0;return Number.isFinite(a)&&t<a?{targetMs:a,stage:"activityEnd"}:null}};e.s(["W",0,R,"l",0,e=>void 0!==e&&0===e.days&&e.hours<2,"g",0,F,"k",0,E,"v",0,B],592252);let V=({className:e})=>{let a=(0,c.r)("MatchWeekendPromo"),s=B((0,P.o)()),i=E(s?.targetMs);return(0,t.jsxs)(r.L,{href:_.g,className:(0,o.f)("border-interactive-03 bg-ui-01 rounded-container h-[54px] border shadow-[inset_0_-2px_4px_0_var(--color-interactive-03)]","flex w-full flex-col items-center justify-center gap-1 px-1.5 py-1 transition-opacity hover:opacity-95",e),children:[(0,t.jsxs)("span",{className:"font-gear-wide text-01 text-[15px] leading-[14px] font-black tracking-[0.03em] whitespace-nowrap uppercase",children:[(0,t.jsx)("span",{className:"text-link-01",children:a("wordmarkLead")}),a("wordmarkTrail")]}),null!==s&&(0,t.jsx)("span",{className:"token-helper text-01 tabular-nums",children:a("countdown",R(i))})]})};e.s(["f",0,({vertical:e,className:c})=>{let{hasViewSwitcher:u,hasSecondaryGroup:m,showChildRows:p,desktopRowGroupClassName:x}=I(e),{isLoadingTags:f,tags:C,secondaryTags:g,hasSelectedSubTag:v,isShowingAll:b,hasSelectedListedTag:w,hasSelectedListedSecondaryTag:j,switcherIndex:M,secondarySwitcherIndex:k}=T(e),{getCategoryHref:A}=(0,h.f)(),N=(0,S.h)((0,r.x)()),P=(0,o.f)("hide-scrollbar max-h-[calc(100vh_-_var(--spacing-nav))] overflow-y-auto *:shrink-0",c),_=(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(s.f,{selectedIndex:M,className:(0,o.f)("before:bg-interactive-02",x,{"before:opacity-0":!w}),children:C.map(e=>(0,t.jsx)(d.f,{tag:e,iconClassName:"text-03",href:A(e),getChildHref:A,showChildren:p},e.id))}),(0,t.jsx)(a.f,{isOpen:!0,children:(0,t.jsx)("div",{children:f&&(0,t.jsx)(i.f,{})})})]});return u?(0,t.jsxs)(n.Q,{gap:2,className:P,children:["sports"===e&&(0,t.jsx)(V,{}),"esports"===e&&(0,t.jsx)($,{}),(0,t.jsxs)(n.Q,{children:[(0,t.jsx)(l.f,{tagKey:e,isSelected:b&&!N,href:A()}),(0,t.jsx)(y,{})]}),(0,t.jsx)("hr",{}),_]}):(0,t.jsxs)(n.Q,{gap:2,className:P,children:["sports"===e&&(0,t.jsx)(V,{}),"esports"===e&&(0,t.jsx)($,{}),(0,t.jsx)(l.f,{tagKey:e,isSelected:!v&&!N,href:A()}),_,m&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("hr",{}),(0,t.jsx)(s.f,{selectedIndex:k,className:(0,o.f)("before:bg-interactive-02",x,{"before:opacity-0":!j}),children:g.map(e=>(0,t.jsx)(d.f,{tag:e,iconClassName:"text-03",href:A(e)},e.id))})]})]})}],311561)},433522,e=>{"use strict";var t=e.i(843476),r=e.i(271645),a=e.i(244291),s=e.i(924408),i=e.i(551360),n=e.i(220133);let o=({tagId:e,imageUrl:s,className:o,fallback:l=null})=>{let[d,c]=(0,r.useState)(),u=(0,n.f)(e);return s&&s!==d?(0,t.jsx)("img",{src:s,alt:"",onError:()=>c(s),className:(0,i.f)("size-5 shrink-0 object-contain",o)}):u?(0,t.jsx)(a.f,{icon:u,size:5,className:o}):l};e.s(["E",0,({tagId:e,imageUrl:r,children:a,iconClassName:n,nameClassName:l,className:d,...c})=>(0,t.jsxs)(s.E,{gap:2,className:(0,i.f)("overflow-hidden",d),...c,children:[(0,t.jsx)(o,{tagId:e,imageUrl:r,className:n}),(0,t.jsx)("p",{className:(0,i.f)("token-detail text-01 truncate font-bold",l),children:a})]}),"p",0,o])},239517,e=>{"use strict";var t=e.i(271645),r=e.i(520133),a=e.i(802902),s=e.i(153755);e.s(["f",0,()=>{let e=(0,r.U)(),{slug:i,shareableSlugMap:n,filters:o,variantView:l}=(0,a.e)(),d=Object.values(o.selectedTags)[0],c=(0,t.useCallback)(e=>{if(!i)return;let t=e?n[e.id]:void 0;return(0,s.T)(i,t,"props"===l?"props":void 0)},[i,n,l]),u=(0,t.useCallback)(t=>{let r=c(t);r&&e.push(r)},[e,c]),m=(0,t.useCallback)(e=>{if(i)return(0,s.T)(i,e,void 0)},[i]),p=(0,t.useCallback)(t=>{let r=m(t);r&&e.push(r)},[e,m]);return{getCategoryHref:c,getTimeViewHref:m,goToCategory:u,goToTimeView:p,goToVariantView:(0,t.useCallback)(t=>{if(!i)return;let r=d?n[d.id]:void 0;e.push((0,s.T)(i,r,t))},[e,i,n,d])}}])},795342,e=>{"use strict";var t=e.i(352455);let r=/^SPECIAL_(\d+)$/,a=e=>`${(0,t.p)(e,0,0)} PP`,s={CS2_USP_S_KILL_CONFIRMED:"usp-s-kill-confirmed",CS2_AWP_ASIIMOV:"awp-asiimov",CS2_M4A1_S_PRINTSTREAM:"m4a1-s-printstream",CS2_AK47_FIRE_SERPENT:"ak-47-fire-serpent",CS2_KARAMBIT_DOPPLER_PHASE4:"karambit-doppler"};e.s(["K",0,a,"F",0,e=>{let r=[e?.usdt==null?null:(0,t.H)(e.usdt),e?.points?a(e.points):null].filter(e=>null!==e);return r.length>0?r.join(" + "):null},"p",0,e=>{let t=s[e];if(!t)return;let r=`/images/cs2-major/prizes/items/${t}`;return{src:`${r}.png`,srcSet:`${r}.png 1x, ${r}@2x.png 2x, ${r}@4x.png 4x`,large:`${r}@4x.png`}},"T",0,e=>{let t=r.exec(e.code);return Math.min(Math.max(t?5+Number(t[1]):e.rarity,1),10)},"Q",0,e=>new Map((e??[]).map(e=>[e.id,e]))])}]);