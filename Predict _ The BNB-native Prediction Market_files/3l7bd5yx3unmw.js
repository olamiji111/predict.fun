(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,897881,824942,e=>{"use strict";var t=e.i(644616),a=e.i(730507),s=e.i(352455),r=e.i(225719),i=e.i(519441);let n=[{key:"nba",name:"NBA",iconUrl:"/images/match-weekend/leagues/nba.png"},{key:"epl",name:"Premier League",iconUrl:"/images/match-weekend/leagues/epl.png"},{key:"laliga",name:"La Liga",iconUrl:"/images/match-weekend/leagues/laliga.png"},{key:"seriea",name:"Serie A",iconUrl:"/images/match-weekend/leagues/seriea.png"},{key:"bundesliga",name:"Bundesliga",iconUrl:"/images/match-weekend/leagues/bundesliga.png"},{key:"ligue1",name:"Ligue 1",iconUrl:"/images/match-weekend/leagues/ligue1.png"}],l=e=>{let t=new Set(n.map(e=>i.z.constants.leagueTagIds[e.key])),a=e.findIndex(e=>t.has(e.id)),s=-1===a?e.length-1:a,r=e.find((e,t)=>t>0&&t!==s);return{league:e[s],sport:r}},d=e=>{let t=n.map(e=>({id:i.z.constants.leagueTagIds[e.key],name:e.name,iconUrl:e.iconUrl})),a=new Set(t.map(e=>e.id));return[...t,...[...e].filter(([e])=>!a.has(e)).map(([e,t])=>({id:e,name:t,iconUrl:null}))]};e.s(["h",0,l,"L",0,d],824942);let o=e=>{if(null==e)return null;let t=Number(e);return Number.isFinite(t)?t:null},u=(e,a)=>{if(null==e)return null;try{return Number((0,t.f)(BigInt(e),a))}catch{return o(e)}},c=e=>e.phases.find(t=>t.phaseId===e.currentPhaseId)??e.phases.toSorted((e,t)=>new Date(t.startsAt).getTime()-new Date(e.startsAt).getTime())[0]??null,m=(e,t=Date.now())=>e.phases.filter(e=>new Date(e.startsAt).getTime()<=t).toSorted((e,t)=>new Date(t.startsAt).getTime()-new Date(e.startsAt).getTime()).map(t=>({id:t.phaseId,name:t.name,startsAt:t.startsAt,endsAt:t.endsAt,isCurrent:t.phaseId===e.currentPhaseId,isSettled:"COMPLETED"===t.snapshotStatus,claimOpensAt:t.claimOpensAt,usdtTiers:p(h(t,"TOKEN"))})),h=(e,t)=>e?.rewards.find(e=>e.rewardType===t)??null,p=e=>(e?.tiers??[]).map(t=>({rankFrom:t.rankFrom,rankTo:t.rankTo,amountPerRank:u(t.amountPerRank,e?.decimals??18)??0})).toSorted((e,t)=>e.rankFrom-t.rankFrom),g=e=>e?u(e.totalAmount,e.decimals):null,y=(e,t)=>{let a=e?.filter(e=>e.rewardType===t)??[];return 0===a.length?null:a.reduce((e,t)=>e+(u(t.amount,t.decimals)??0),0)},S={UPCOMING:"upcoming",LIVE:"live",COMPLETED:"completed",UNKNOWN:"upcoming"},f=e=>e[0],k=e=>({participants:e?.users??0,lockedTickets:e?.locks??0}),w=e=>{if(null==e)return null;try{return BigInt(e)}catch{return null}},I=(e,t)=>{let{held:a,net:s}=e,r=a<s?a:s,i=u(r.toString(),t.shareDecimals)??0,n=w(t.minShares);return null==n||n<=0n||r>=n?{meetsMinimum:!0,shortfall:0,countableShares:i}:{meetsMinimum:!1,shortfall:Math.ceil(u((n-r).toString(),t.shareDecimals)??0),countableShares:i}},E=({match:e,question:t})=>{let a,s=t.locked;if(!s)return null;let r=t.options.find(e=>e.id===s.optionId),i=((e,t)=>{let a=w(e.heldSharesAtEnd)??w(e.heldSharesAtStart);if(null===a)return null;let s=w(e.netPurchasedShares)??w(t?.netPurchasedShares)??a;return{held:a,net:s}})(s,r),n=i?I(i,t):null,l={lockedShares:n?.countableShares??null,meetsMinimum:n?.meetsMinimum??!0},d=I({held:w(r?.heldShares)??0n,net:w(r?.netPurchasedShares)??0n},t),o="COMPLETED"===e.status||null!==s.won?{...l,shortfallShares:0}:{lockedShares:d.countableShares,meetsMinimum:d.meetsMinimum,shortfallShares:d.shortfall};return{matchId:e.rootCategoryId,outcomeId:s.optionId,questionId:t.id,...o,resolvedHolding:l,kickoffPriceCents:null==(a=u(s.startPrice,18))?null:Math.round(100*a),points:s.activityPointsAwarded,pointsPotential:r?.activityPointsPotential??null,settlement:!0===s.won?"won":!1===s.won?"lost":"pending",isLocked:!0,failureReason:null}},v=(e,t)=>{let a=e.rewards??e.estimatedRewards;return{rank:e.rank,address:e.address,username:e.username?.trim()||(0,s.c)(e.address),points:e.activityPoints,estimatedUsdt:y(a,"TOKEN"),estimatedPredictPoints:y(a,"PREDICT_POINTS"),isCurrentUser:!!t&&e.address.toLowerCase()===t?.toLowerCase()}};e.s(["s",0,({legs:e,failedMatchIds:t,violations:a=[],fallbackReason:s,failureReasonsByMatchId:r,filledByMatchId:i})=>e.flatMap((e,n)=>{if(!t.includes(e.matchId))return[];let l=a.find(e=>e.inputIndex===n);return[{matchId:e.matchId,outcomeId:e.outcomeId,questionId:e.questionId,lockedShares:i?.get(e.matchId)??null,kickoffPriceCents:null,points:null,pointsPotential:null,settlement:"pending",isLocked:!1,meetsMinimum:!0,shortfallShares:0,resolvedHolding:null,failureReason:l?.message??r?.get(e.matchId)??s}]}),"L",0,({info:e,phase:t,matches:s,questionsByMatch:i,categories:n})=>{let c=Object.fromEntries(n.map(e=>[e.id,e])),p=e=>e.categorySlug?c[e.categorySlug]:void 0,y=Object.fromEntries(s.flatMap(e=>{let t=p(e);return t?[[e.rootCategoryId,t]]:[]})),w=s.map(e=>(({match:e,question:t,category:s})=>{let{league:i,sport:n}=l((s?.tags?.edges??[]).map(({node:e})=>e)),d=i?.name??e.title,u=i?.id??(d.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"")||d),c=n?.name??null,m=t?.options??[],h=(0,a.d)(e.title),p=new Map(e.teams.map(e=>[e.name,e])),[g,y]=(h??[m[0]?.label,m[m.length-1]?.label]).map(e=>void 0===e?void 0:p.get(e)),f=s?(0,a.d)(s.title):null,w=new Map((s?.markets?.edges??[]).map(({node:e})=>[e.id,e.title])),I=new Set((s?.markets?.edges??[]).filter(({node:e})=>"RESOLVED"===e.status).map(({node:e})=>e.id)),E=new Map((s?.markets?.edges??[]).flatMap(({node:e})=>(e.outcomes?.edges??[]).map(({node:t})=>[`${e.id}:${t.index}`,t.name]))),v=1===new Set(m.map(e=>e.marketId)).size;return{id:e.rootCategoryId,activityMatchId:e.id,questionId:t?.id??null,leagueId:u,tournamentName:d,sportName:c,homeTeam:{id:`${e.id}-home`,name:f?.[0]??g?.name??h?.[0]??m[0]?.label??e.title,logoUrl:g?.logoUrl??null},awayTeam:{id:`${e.id}-away`,name:f?.[1]??y?.name??h?.[1]??m[m.length-1]?.label??e.title,logoUrl:y?.logoUrl??null},startsAt:e.startsAt,status:S[e.status]??"upcoming",categoryId:e.rootCategoryId,categorySlug:e.categorySlug,volumeUsd:s?.statistics?.volumeTotalUsd??null,stats:k(e.stats),outcomes:m.map((e,t)=>{var a;let s,i=(a=m.length,(0,r.E)(e.label)?"draw":0===t?"home":t===a-1?"away":"draw"),n=(v?E.get(`${e.marketId}:${e.indexSet}`):w.get(e.marketId))??e.label;return{id:e.id,kind:i,label:n,shortLabel:("home"===i?g:"away"===i?y:void 0)?.shortName??n,pointsPotential:e.activityPointsPotential,marketId:e.marketId,isResolved:I.has(e.marketId),marketOutcomeId:e.marketOutcomeId,indexSet:e.indexSet,priceCents:null==(s=o(e.price))?null:Math.round(100*s)}})}})({match:e,question:f(i.get(e.id)??[]),category:p(e)})).toSorted((e,t)=>new Date(e.startsAt).getTime()-new Date(t.startsAt).getTime()),I=s.map(e=>f(i.get(e.id)??[])).find(Boolean),E=u(I?.minShares,I?.shareDecimals??18)??10,v=w.map(e=>e.startsAt).toSorted()[0],A=new Map;for(let e of w)A.set(e.leagueId,e.tournamentName);return{config:{activityId:t?`${e.code}:${t.phaseCode}`:e.code,name:t?.name??e.name,status:((e,t)=>{if(t?.snapshotStatus==="COMPLETED")return"COMPLETED";let a=Date.now();return new Date(e.startsAt).getTime()>a?"UPCOMING":e.endsAt&&new Date(e.endsAt).getTime()<=a?"COMPLETED":"ACTIVE"})(e,t),phaseId:t?.phaseId??null,isPhaseSettled:t?.snapshotStatus==="COMPLETED",requiresClaim:e.requiresClaim,allowUnlock:e.allowUnlock,picksRequired:e.maxLocks??5,sharesPerPick:E,prizePoolUsdt:g(h(t,"TOKEN")),totalPredictPoints:g(h(t,"PREDICT_POINTS")),slateOpensAt:t?.startsAt??e.startsAt,picksCloseAt:t?.lockClosesAt??v??t?.endsAt??e.endsAt??e.startsAt,settlesAt:t?.endsAt??null},phases:m(e),leagues:d(A),matches:w,categoriesById:y}},"N",0,e=>{let t=c(e);return{picksCloseAt:t?.lockClosesAt??t?.endsAt??e.endsAt??e.startsAt,settlesAt:t?.endsAt??null}},"a",0,({locks:e,standing:t})=>{let a=e.map(E).filter(e=>null!==e);return{status:a.length>0?"enrolled":"none",picks:a,totalPoints:a.length>0?t?.activityPoints??0:null,rank:t?.rank??null}},"l",0,({entries:e,standing:t,phase:a,viewerAddress:s})=>{let r=e.map(e=>v(e,s)),i=Math.max(0,...(a?.rewards??[]).flatMap(e=>e.tiers.map(e=>e.rankTo))),n=r.find(e=>e.isCurrentUser)??(t&&null!=t.rank?{...v(t,t.address),isCurrentUser:!0}:null);return{totalParticipants:e.length,paidRanks:i,isFinal:a?.snapshotStatus==="COMPLETED"||e.some(e=>null!==e.rewards),entries:r,myStanding:n}},"F",0,e=>{let t=c(e);return t?{opensAt:t.startsAt,closesAt:t.lockClosesAt??t.endsAt}:null},"e",0,({phase:e,standing:t,rewards:a,requiresClaim:s})=>{let r={phase:e,rank:t.rank};if(!e.isSettled)return{...r,usdt:null,predictPoints:null,state:t.lockedQuestionCount>0?"in-progress":"no-entry"};if(0===t.lockedQuestionCount)return{...r,rank:null,usdt:null,predictPoints:null,state:"not-participated"};let i=y(a,"TOKEN"),n=y(a,"PREDICT_POINTS"),l=a.find(e=>"TOKEN"===e.rewardType),d=0===a.length?"unpaid":l?"CLAIMABLE"===l.status?"claimable":"CLAIMED"===l.status||"CREDITED"===l.status?"claimed":s?"claim-locked":"awarded":"awarded";return{...r,usdt:i,predictPoints:n,state:d}},"O",0,m,"u",0,e=>{let t=new Map;for(let a of e)for(let e of a.options){let s=u(e.heldShares,a.shareDecimals),r=u(e.netPurchasedShares,a.shareDecimals);(null!=s||null!=r)&&t.set(e.id,{heldShares:s??0,netPurchasedShares:r??0})}return t},"f",0,k,"m",0,c],897881)},59827,649444,e=>{"use strict";var t=e.i(266027),a=e.i(433759),s=e.i(897881),r=e.i(497808),i=e.i(309707),n=e.i(914930),l=e.i(198464);let d=`
  rewardType
  tokenSymbol
  decimals
  amount
`,o=`
  id
  phaseId
  title
  rootCategoryId
  categorySlug
  startsAt
  endsAt
  status
  ${i.Y}
`,u=`
  id
  matchId
  title
  activityPoints
  minShares
  shareDecimals
  options {
    id
    label
    marketId
    marketOutcomeId
    indexSet
    price
    activityPointsPotential
    heldShares
    netPurchasedShares
  }
  locked {
    optionId
    lockedAt
    startPrice
    heldSharesAtStart
    heldSharesAtEnd
    netPurchasedShares
    heldAtStart
    heldAtEnd
    purchased
    won
    qualified
    activityPointsAwarded
  }
`,c=`
  query GetMatchWeekendInfo($code: String!) {
    activity(activityCode: $code) {
      info {
        code
        name
        startsAt
        endsAt
        requiresClaim
        allowUnlock
        leaderboardRequiresFinalize
        maxLocks
        currentPhaseId
        phases {
          phaseId
          phaseCode
          name
          startsAt
          endsAt
          claimOpensAt
          lockClosesAt
          snapshotStatus
          ${i.R}
        }
      }
    }
  }
`,m=`
  query GetMatchWeekendMatches(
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
            ${o}
            # Asked for here and not in MATCH_FIELDS: only the slate shows
            # these, and myLocks would pay for one aggregate per locked match.
            stats {
              users
              locks
            }
          }
        }
        ${i._}
      }
    }
  }
`,h=`
  query GetMatchWeekendPhaseStats($code: String!, $phaseId: Int!) {
    activity(activityCode: $code) {
      stats(phaseId: $phaseId) {
        users
        locks
      }
    }
  }
`,p=`
  query GetMyMatchWeekendLocks($code: String!, $phaseId: Int!) {
    activity(activityCode: $code) {
      myLocks(phaseId: $phaseId) {
        match {
          ${o}
        }
        question {
          ${u}
        }
      }
    }
  }
`,g=`
  query GetMyMatchWeekendStanding($code: String!, $phaseId: Int!) {
    activity(activityCode: $code) {
      myStanding(phaseId: $phaseId) {
        walletId
        address
        username
        activityPoints
        lockedQuestionCount
        pendingQuestionCount
        rank
        estimatedRewards {
          ${d}
        }
        rewards {
          ${d}
        }
      }
    }
  }
`,y=`
  query GetMatchWeekendLeaderboard(
    $code: String!
    $phaseId: Int!
    $first: Int!
    $after: String
  ) {
    activity(activityCode: $code) {
      leaderboard(phaseId: $phaseId, first: $first, after: $after) {
        edges {
          cursor
          node {
            walletId
            address
            username
            activityPoints
            rank
            estimatedRewards {
              ${d}
            }
            rewards {
              ${d}
            }
          }
        }
        ${i._}
      }
    }
  }
`,S=`
  query GetMyMatchWeekendRewards($code: String!, $phaseId: Int!) {
    activity(activityCode: $code) {
      myRewards(phaseId: $phaseId) {
        rewards {
          ${d}
          status
        }
      }
    }
  }
`,f=`
  query GetMatchWeekendOpenOrders($marketIds: [ID!], $first: Int!) {
    orders(
      filter: { marketIds: $marketIds, status: OPEN }
      pagination: { first: $first }
    ) {
      edges {
        node {
          id
          amount
          amountFilled
          quoteType
          market {
            id
          }
          outcome {
            id
          }
        }
      }
    }
  }
`,k=`
  query GetMatchWeekendOrderFill($orderId: ID!) {
    order(id: $orderId) {
      id
      amount
      amountFilled
      status
    }
  }
`,w=`
  mutation LockMatchWeekendAll($code: String!, $input: ActivityLockAllInput!) {
    lockAll(activityCode: $code, input: $input) {
      locks {
        locked
        question {
          ${u}
        }
      }
    }
  }
`,I=`
  mutation UnlockMatchWeekend($code: String!, $input: ActivityUnlockInput!) {
    unlock(activityCode: $code, input: $input) {
      removed
      question {
        ${u}
      }
    }
  }
`,E=`
  mutation ClaimMatchWeekendReward($code: String!, $input: ActivityClaimInput!) {
    claimReward(activityCode: $code, input: $input) {
      claimed
      rewards {
        ${d}
        status
      }
    }
  }
`,v="matchweekend",A=async e=>(await (0,n.T)({query:c,params:{code:v},signal:e})).activity.info,T=async(e,t)=>(await (0,n.T)({query:m,params:{code:v,...e},signal:t})).activity.matches,$=async(e,t)=>(await (0,n.T)({query:h,params:{code:v,phaseId:e},signal:t})).activity.stats,C=async(e,t,a)=>new Map((await Promise.all((0,r.default)(e,n.$).map(async e=>{let s=e.map((e,t)=>`$matchId${t}: ID!`).join(", "),r=e.map((e,t)=>`
            q${t}: questions(matchId: $matchId${t}) {
              ${u}
            }`).join(""),l=`
        query GetMatchWeekendQuestionsForMatches($code: String!, ${s}) {
          activity(activityCode: $code) {${r}
          }
        }
      `,d=await (0,n.T)({query:l,params:Object.fromEntries([["code",v],...e.map((e,t)=>[`matchId${t}`,e])]),requestHeaders:(0,i.F)(t),signal:a});return e.flatMap((e,t)=>{let a=d.activity[`q${t}`];return a?[[e,a]]:[]})}))).flat()),P=async(e,t,a)=>(await (0,n.T)({query:p,params:{code:v,phaseId:e},requestHeaders:(0,i.F)(t),signal:a})).activity.myLocks,M=async(e,t,a)=>(await (0,n.T)({query:g,params:{code:v,phaseId:e},requestHeaders:(0,i.F)(t),signal:a})).activity.myStanding,L=async(e,t)=>(await (0,n.T)({query:y,params:{code:v,...e},signal:t})).activity.leaderboard,D=async(e,t,a)=>(await (0,n.T)({query:S,params:{code:v,phaseId:e},requestHeaders:(0,i.F)(t),signal:a})).activity.myRewards,O=async(e,t,a)=>(await (0,n.T)({query:f,params:{marketIds:e,first:50},requestHeaders:(0,i.F)(t),signal:a})).orders.edges.map(e=>e.node),R=async(e,t,a)=>(await (0,n.T)({query:k,params:{orderId:e},requestHeaders:(0,i.F)(t),signal:a})).order,_=async(e,t)=>(await (0,n.T)({query:w,params:{code:v,input:e},requestHeaders:(0,i.F)(t)})).lockAll,q=async(e,t)=>(await (0,n.T)({query:I,params:{code:v,input:e},requestHeaders:(0,i.F)(t)})).unlock,V=async(e,t)=>(await (0,n.T)({query:E,params:{code:v,input:{phaseId:e}},requestHeaders:(0,i.F)(t)})).claimReward;e.s(["h",0,V,"i",0,A,"z",0,L,"P",0,T,"q",0,O,"C",0,R,"n",0,$,"M",0,C,"x",0,P,"r",0,D,"v",0,M,"o",0,e=>{if(!(e instanceof l.a))return;let t=e.clientError.response?.errors?.[0];if(t?.extensions?.code!=="ActivityLockRejectedError")return;let a=t.extensions?.violations;return Array.isArray(a)?a:[]},"s",0,_,"t",0,q],649444);let F={all:["match-weekend"],info:()=>[...F.all,"info"],activity:()=>[...F.all,"activity"],entry:e=>[...F.all,"entry",e??"authenticated"],leaderboard:(e,t)=>[...F.all,"leaderboard",e??"public",...null==t?[]:[t]],positions:(e,t)=>[...F.all,"positions",e??"authenticated",...t?[[...t].sort().join(",")]:[]],phaseStats:e=>[...F.all,"phase-stats",...null==e?[]:[e]],phaseRewards:(e,t)=>[...F.all,"phase-rewards",e??"authenticated",...null==t?[]:[t]]},b={queryKey:F.info(),queryFn:({signal:e})=>A(e),retry:!1,staleTime:3e5};e.s(["L",0,b,"p",0,F,"M",0,()=>{let{data:e}=(0,t.useQuery)({...b,select:s.F}),r=(0,a.f)(e?.opensAt??""),i=(0,a.f)(e?.closesAt??"");return!!e&&r&&!i},"o",0,()=>{let{data:e}=(0,t.useQuery)(b);return e?(0,s.N)(e):void 0}],59827)},433759,e=>{"use strict";var t=e.i(271645);e.s(["f",0,e=>{let a=new Date(e).getTime(),[s,r]=(0,t.useState)(()=>Date.now()>=a);return(0,t.useEffect)(()=>{let e=()=>r(Date.now()>=a);if(e(),Date.now()>=a)return;let t=window.setTimeout(e,Math.min(a-Date.now(),0x7fffffff));return()=>window.clearTimeout(t)},[a]),s}])},300592,e=>{"use strict";var t=e.i(843476);e.s(["f",0,({forwardedRef:e,...a})=>(0,t.jsx)("svg",{ref:e,width:"32",height:"32",viewBox:"0 0 32 32",fill:"none",xmlns:"http://www.w3.org/2000/svg",...a,children:(0,t.jsx)("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M26 4.03003H22V2.03003H20V4.03003H12V2.03003H10V4.03003H6C4.89543 4.03003 4 4.92546 4 6.03003V26.03C4 27.1346 4.89543 28.03 6 28.03H26C27.1046 28.03 28 27.1346 28 26.03V6.03003C28 4.92546 27.1046 4.03003 26 4.03003ZM26 26.03H6V12.03H26V26.03ZM26 10.03H6V6.03003H10V8.03003H12V6.03003H20V8.03003H22V6.03003H26V10.03Z",fill:"currentColor"})})])},22272,e=>{"use strict";var t=e.i(843476);e.s(["f",0,({forwardedRef:e,...a})=>(0,t.jsx)("svg",{ref:e,width:"32",height:"32",viewBox:"0 0 32 32",fill:"none",xmlns:"http://www.w3.org/2000/svg",...a,children:(0,t.jsx)("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M10 16L20 6L21.4 7.4L12.8 16L21.4 24.6L20 26L10 16Z",fill:"currentColor"})})])},730507,e=>{"use strict";var t=e.i(225719);let a=e=>{let t=e.replace(/^[^:：]*[:：]/,"").replace(/\((?:BO|MD)\d+\)/,"").trim(),a=t.lastIndexOf(" - "),s=-1===a?"":t.slice(a+3).trim(),r=-1===a?t:t.slice(0,a).trim();return{sanitizedTitle:t,league:s,titleWithoutLeague:r}},s=/\s+vs\.?\s+/i,r=/^(.+?)-([^-]+)-([^-]+)-\d{4}-\d{2}-\d{2}$/,i=new Set(["unl"]),n=e=>{let t=r.exec(e);if(!t)return null;let[,a,s,n]=t;return i.has(a)?[`${a}-${s}`,`${a}-${n}`]:null},l=e=>{if(!e)return!0;let t=e.split("/").pop();return!!t&&!t.includes("-")};e.s(["y",0,(e,a)=>{let s=n(e);if(!s)return[...a];let r=3===a.length?[a[0],a[2]]:2===a.length?[a[0],a[1]]:null;if(!r||r.some(({title:e})=>(0,t.E)(e)))return[...a];let i=a.map(({imageUrl:e})=>e).find(e=>!!e);if(!i)return[...a];let{origin:d}=new URL(i),o=new Map([[r[0],`${d}/${s[0]}`],[r[1],`${d}/${s[1]}`]]);return a.map(e=>{let t=o.get(e);return t&&l(e.imageUrl)?{...e,imageUrl:t}:e})},"x",0,a,"H",0,n,"d",0,e=>{let{titleWithoutLeague:t}=a(e),r=t.split(s).map(e=>e.trim());return 2===r.length&&r[0]&&r[1]?r:null},"c",0,l])},802902,e=>{"use strict";var t=e.i(843476),a=e.i(271645),s=e.i(616395),r=e.i(532330),i=e.i(131065);let n=["OPEN","RESOLVED","ALL"],l=["ANY_TIME","THIS_WEEK","THIS_MONTH","THIS_QUARTER","THIS_YEAR"],d=["MOST_POPULAR","VOLUME_24H_DESC","VOLUME_24H_ASC","VOLUME_7D_DESC","VOLUME_7D_ASC","VOLUME_ALL_DESC","VOLUME_ALL_ASC","STARTS_AT_DESC","PP_REWARDS_DESC","PP_REWARDS_ASC","CHANCE_24H_CHANGE_DESC","CHANCE_24H_CHANGE_ASC","SPREAD_DESC","SPREAD_ASC"],o=(e,t)=>e.length===t.length&&e.every(e=>t.includes(e)),u=["SET_FILTERS","SET_STATUS"],c=e=>r.m.persist?.onFinishHydration(e)??(()=>{}),m=()=>r.m.persist?.hasHydrated()??!1,h=(e,t)=>{switch(t.type){case"SET_CATEGORY_MAP":return{...e,categoryMap:t.payload};case"TOGGLE_FILTER_OPEN":return{...e,isFiltersOpen:!e.isFiltersOpen};case"ADD_TAG":return{...e,filters:{...e.filters,selectedTags:{...e.filters.selectedTags,[t.payload.id]:t.payload}}};case"SET_TAG":return{...e,filters:{...e.filters,selectedTags:{[t.payload.id]:t.payload}}};case"SET_FILTERS":return{...e,categoryMap:{...e.categoryMap,...t.payload.selectedTags},filters:{...e.filters,...t.payload}};case"SET_STATUS":return{...e,filters:{...e.filters,...(0,i.v)(e.filters,t.payload,e.timeView)}};case"RESET":return{...e,filters:e.defaultFilters};case"RESTORE_SAVED":return{...e,hasRestoredSavedFilters:!0,filters:Object.keys(t.payload).length>0?((e,t,a)=>{let s,r,o,u={...e};s=t.closingDate,l.includes(s)&&(u.closingDate=t.closingDate),a.verticalSlug&&(r=t.sort,d.includes(r))&&(u.sort=t.sort),(0,i.Q)(a.verticalSlug)&&Array.isArray(t.hiddenVerticals)&&(u.hiddenVerticals=i.Z.filter(e=>t.hiddenVerticals?.includes(e)));let c="RESOLVED"===t.status&&!0===u.isLive;if(o=t.status,n.includes(o)&&!c){let e="ALL"===t.status?void 0:t.status;Object.assign(u,(0,i.v)(u,e,a.timeView))}return u})(e.filters,t.payload,{verticalSlug:e.verticalSlug,timeView:e.timeView}):e.filters};case"SET_MOBILE_FILTER_OPEN":return{...e,isMobileFilterOpen:!0};case"SET_MOBILE_FILTER_CLOSE":return{...e,isMobileFilterOpen:!1};case"SET_PRESET":switch(t.payload){case"TRENDING":return{...e,filters:{...e.filters,sort:"MOST_POPULAR",selectedStatus:"OPEN",activePreset:"TRENDING",isLive:void 0,isBookmarked:void 0}};case"LIVE":return{...e,filters:{...e.filters,sort:"MOST_POPULAR",selectedStatus:"OPEN",activePreset:"LIVE",isLive:!0,isBookmarked:void 0}};case"NEW":return{...e,filters:{...e.filters,selectedStatus:"OPEN",activePreset:"NEW",isLive:void 0,isBookmarked:void 0,closingDate:"ANY_TIME"}};case"ENDED":return{...e,filters:{...e.filters,selectedStatus:"RESOLVED",activePreset:"ENDED",isLive:void 0,isBookmarked:void 0}};case"FAVORITES":return{...e,filters:{...e.filters,selectedStatus:"OPEN",activePreset:"FAVORITES",isLive:void 0,isBookmarked:!0}}}}},p=(0,a.createContext)(null);e.s(["y",0,({categoryMap:e,slugMap:n,shareableSlugMap:l,slug:g,initialSelectedTags:y,initialPreset:S,sort:f,timeView:k,variantView:w,resolvedVariantView:I=w,children:E})=>{let[v,A]=(0,a.useReducer)(h,void 0,()=>{let t=(0,i.m)(y,{sort:f,initialPreset:S,timeView:k,variantView:I,verticalSlug:g});return{categoryMap:e,initialSelectedTags:y??{},initialPreset:S,verticalSlug:g,timeView:k,resolvedVariantView:I,isFiltersOpen:!1,isMobileFilterOpen:!1,defaultFilters:t,filters:t,hasRestoredSavedFilters:!1}});(0,a.useSyncExternalStore)(c,m,()=>!1)&&!v.hasRestoredSavedFilters&&A({type:"RESTORE_SAVED",payload:r.m.getState().savedFeedFilters});let T=0===Object.keys(e).length,{data:$}=(0,s.R)(void 0,void 0,{enabled:T,retry:!1}),C=T?$:void 0,P=(0,a.useMemo)(()=>{let e,t,a=C?.slugMap??n,s=!!l&&Object.keys(l).length>0;return{...v,categoryMap:C?{...C.categoryMap,...v.categoryMap}:v.categoryMap,slug:g,timeView:k,variantView:w,resolvedVariantView:I,hasNonDefaultFilters:(e=v.filters,t=v.defaultFilters,e.selectedStatus!==t.selectedStatus||e.closingDate!==t.closingDate||e.sort!==t.sort||e.activePreset!==t.activePreset||(0,i.Q)(g)&&!o(e.hiddenVerticals,t.hiddenVerticals)),slugMap:a,shareableSlugMap:s?l:a,dispatch:e=>{A(e);let{savedFeedFilters:t,setSavedFeedFilters:a}=r.m.getState();if("RESET"===e.type)return void a((0,i.Q)(g)||!t.hiddenVerticals?{}:{hiddenVerticals:t.hiddenVerticals});if(!u.includes(e.type))return;let{filters:s}=h(v,e);a(((e,t,a,s,r)=>{let n={...e},l=a.selectedStatus??"ALL";if(l!==(t.selectedStatus??"ALL")&&(l===(s.selectedStatus??"ALL")?delete n.status:n.status=l),a.closingDate!==t.closingDate&&(a.closingDate===s.closingDate?delete n.closingDate:n.closingDate=a.closingDate),r&&a.sort!==t.sort)if(a.sort===s.sort)delete n.sort;else{let e;e=a.sort,d.includes(e)&&(n.sort=a.sort)}let u=!o(a.hiddenVerticals,t.hiddenVerticals);return(0,i.Q)(r)&&u&&(0===a.hiddenVerticals.length?delete n.hiddenVerticals:n.hiddenVerticals=a.hiddenVerticals),n})(t,v.filters,s,v.defaultFilters,g))}}},[v,C,g,k,w,I,n,l]);return(0,t.jsx)(p.Provider,{value:P,children:E})},"e",0,()=>{let e=(0,a.useContext)(p);if(!e)throw Error("useCategoryTagsContext must be used within CategoryTagsProvider");return e}],802902)},153755,e=>{"use strict";e.i(936209),e.i(1146),e.i(360004);let t=(e,t)=>t&&t!==e?`/markets/${e}/${t}`:`/markets/${e}`,a=[["/match-weekend","sports"]],s=e=>a.find(([t])=>e===t||e?.startsWith(`${t}/`))?.[1];e.s(["M",0,(e,t,a)=>{let r=(e=>{if(!e)return;let[,t,a,...s]=e.split("/");if("markets"===t&&a&&!(s.length>2||s.includes("")))return a})(e)??s(e);if(r){var i,n,l;let e;return i=r,n=t,l=a,(e=Object.entries(l).find(([,e])=>e===i)?.[0])&&n[e]?e:void 0}},"W",0,t,"T",0,(e,a,s)=>{let r=t(e,a);return s?`${r}/${s}`:r},"y",0,(e,t)=>{let a=e,s=0;for(;a.parent?.id&&s<3;){let e=t[a.parent.id];if(!e)break;a=e,s+=1}return a.id},"a",0,(e,t)=>e.edges.some(({node:e})=>e.id===t),"h",0,e=>void 0!==s(e)])},640183,e=>{"use strict";let t="/match-weekend",a="/match-weekend/leaderboard",s=[{key:"picks",href:t},{key:"leaderboard",href:a},{key:"howItWorks",href:"/match-weekend/how-it-works"}];e.s(["g",0,t,"w",0,a,"Y",0,s,"q",0,(e,a)=>a===t?e===a:e.startsWith(a)])}]);