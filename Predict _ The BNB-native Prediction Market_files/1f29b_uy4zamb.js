(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,992571,e=>{"use strict";var t=e.i(619273);function a(e,{pages:t,pageParams:r}){let i=t.length-1;return t.length>0?e.getNextPageParam(t[i],t,r[i],r):void 0}function r(e,{pages:t,pageParams:a}){return t.length>0?e.getPreviousPageParam?.(t[0],t,a[0],a):void 0}e.s(["B",0,function(e,t){return!!t&&null!=a(e,t)},"u",0,function(e,t){return!!t&&!!e.getPreviousPageParam&&null!=r(e,t)},"T",0,function(e){return{onFetch:(i,n)=>{let o=i.options,s=i.fetchOptions?.meta?.fetchMore?.direction,d=i.state.data?.pages||[],g=i.state.data?.pageParams||[],l={pages:[],pageParams:[]},u=0,c=async()=>{let n=!1,c=(0,t.W)(i.options,i.fetchOptions),m=async(e,a,r)=>{let o;if(n)return Promise.reject();if(null==a&&e.pages.length)return Promise.resolve(e);let s=(o={client:i.client,queryKey:i.queryKey,pageParam:a,direction:r?"backward":"forward",meta:i.options.meta},(0,t.d)(o,()=>i.signal,()=>n=!0),o),d=await c(s),{maxPages:g}=i.options,l=r?t.R:t.E;return{pages:l(e.pages,d,g),pageParams:l(e.pageParams,a,g)}};if(s&&d.length){let e="backward"===s,t={pages:d,pageParams:g},i=(e?r:a)(o,t);l=await m(t,i,e)}else{let t=e??d.length;do{let e=0===u?g[0]??o.initialPageParam:a(o,l);if(u>0&&null==e)break;l=await m(l,e),u++}while(u<t)}return l};i.options.persister?i.fetchFn=()=>i.options.persister?.(c,{client:i.client,queryKey:i.queryKey,meta:i.options.meta,signal:i.signal},n):i.fetchFn=c}}}])},992427,(e,t,a)=>{t.exports=function(e,t,a,r){var i=-1,n=null==e?0:e.length;for(r&&n&&(a=e[++i]);++i<n;)a=t(a,e[i],i,e);return a}},540253,(e,t,a)=>{var r=/[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g;t.exports=function(e){return e.match(r)||[]}},231081,(e,t,a)=>{t.exports=function(e){return function(t){return null==e?void 0:e[t]}}},100432,(e,t,a)=>{t.exports=function(e,t){for(var a,r=-1,i=e.length;++r<i;){var n=t(e[r]);void 0!==n&&(a=void 0===a?n:a+n)}return a}},876168,(e,t,a)=>{var r=e.r(992427),i=e.r(573086),n=e.r(129548),o=RegExp("['’]","g");t.exports=function(e){return function(t){return r(n(i(t).replace(o,"")),e,"")}}},968252,(e,t,a)=>{t.exports=e.r(231081)({À:"A",Á:"A",Â:"A",Ã:"A",Ä:"A",Å:"A",à:"a",á:"a",â:"a",ã:"a",ä:"a",å:"a",Ç:"C",ç:"c",Ð:"D",ð:"d",È:"E",É:"E",Ê:"E",Ë:"E",è:"e",é:"e",ê:"e",ë:"e",Ì:"I",Í:"I",Î:"I",Ï:"I",ì:"i",í:"i",î:"i",ï:"i",Ñ:"N",ñ:"n",Ò:"O",Ó:"O",Ô:"O",Õ:"O",Ö:"O",Ø:"O",ò:"o",ó:"o",ô:"o",õ:"o",ö:"o",ø:"o",Ù:"U",Ú:"U",Û:"U",Ü:"U",ù:"u",ú:"u",û:"u",ü:"u",Ý:"Y",ý:"y",ÿ:"y",Æ:"Ae",æ:"ae",Þ:"Th",þ:"th",ß:"ss",Ā:"A",Ă:"A",Ą:"A",ā:"a",ă:"a",ą:"a",Ć:"C",Ĉ:"C",Ċ:"C",Č:"C",ć:"c",ĉ:"c",ċ:"c",č:"c",Ď:"D",Đ:"D",ď:"d",đ:"d",Ē:"E",Ĕ:"E",Ė:"E",Ę:"E",Ě:"E",ē:"e",ĕ:"e",ė:"e",ę:"e",ě:"e",Ĝ:"G",Ğ:"G",Ġ:"G",Ģ:"G",ĝ:"g",ğ:"g",ġ:"g",ģ:"g",Ĥ:"H",Ħ:"H",ĥ:"h",ħ:"h",Ĩ:"I",Ī:"I",Ĭ:"I",Į:"I",İ:"I",ĩ:"i",ī:"i",ĭ:"i",į:"i",ı:"i",Ĵ:"J",ĵ:"j",Ķ:"K",ķ:"k",ĸ:"k",Ĺ:"L",Ļ:"L",Ľ:"L",Ŀ:"L",Ł:"L",ĺ:"l",ļ:"l",ľ:"l",ŀ:"l",ł:"l",Ń:"N",Ņ:"N",Ň:"N",Ŋ:"N",ń:"n",ņ:"n",ň:"n",ŋ:"n",Ō:"O",Ŏ:"O",Ő:"O",ō:"o",ŏ:"o",ő:"o",Ŕ:"R",Ŗ:"R",Ř:"R",ŕ:"r",ŗ:"r",ř:"r",Ś:"S",Ŝ:"S",Ş:"S",Š:"S",ś:"s",ŝ:"s",ş:"s",š:"s",Ţ:"T",Ť:"T",Ŧ:"T",ţ:"t",ť:"t",ŧ:"t",Ũ:"U",Ū:"U",Ŭ:"U",Ů:"U",Ű:"U",Ų:"U",ũ:"u",ū:"u",ŭ:"u",ů:"u",ű:"u",ų:"u",Ŵ:"W",ŵ:"w",Ŷ:"Y",ŷ:"y",Ÿ:"Y",Ź:"Z",Ż:"Z",Ž:"Z",ź:"z",ż:"z",ž:"z",Ĳ:"IJ",ĳ:"ij",Œ:"Oe",œ:"oe",ŉ:"'n",ſ:"s"})},174828,(e,t,a)=>{var r=/[a-z][A-Z]|[A-Z]{2}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/;t.exports=function(e){return r.test(e)}},66397,(e,t,a)=>{var r=/^(?:0|[1-9]\d*)$/;t.exports=function(e,t){var a=typeof e;return!!(t=null==t?0x1fffffffffffff:t)&&("number"==a||"symbol"!=a&&r.test(e))&&e>-1&&e%1==0&&e<t}},170237,(e,t,a)=>{var r=e.r(25172),i=e.r(351095),n=e.r(66397),o=e.r(12447);t.exports=function(e,t,a){if(!o(a))return!1;var s=typeof t;return("number"==s?!!(i(a)&&n(t,a.length)):"string"==s&&t in a)&&r(a[t],e)}},81144,(e,t,a)=>{var r="\\ud800-\\udfff",i="\\u2700-\\u27bf",n="a-z\\xdf-\\xf6\\xf8-\\xff",o="A-Z\\xc0-\\xd6\\xd8-\\xde",s="\\xac\\xb1\\xd7\\xf7\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf\\u2000-\\u206f \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000",d="['’]",g="["+s+"]",l="["+n+"]",u="[^"+r+s+"\\d+"+i+n+o+"]",c="(?:\\ud83c[\\udde6-\\uddff]){2}",m="[\\ud800-\\udbff][\\udc00-\\udfff]",f="["+o+"]",y="(?:"+l+"|"+u+")",p="(?:"+f+"|"+u+")",h="(?:"+d+"(?:d|ll|m|re|s|t|ve))?",k="(?:"+d+"(?:D|LL|M|RE|S|T|VE))?",T="(?:[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]|\\ud83c[\\udffb-\\udfff])?",C="[\\ufe0e\\ufe0f]?",S="(?:\\u200d(?:"+["[^"+r+"]",c,m].join("|")+")"+C+T+")*",I="(?:"+["["+i+"]",c,m].join("|")+")"+(C+T+S),w=RegExp([f+"?"+l+"+"+h+"(?="+[g,f,"$"].join("|")+")",p+"+"+k+"(?="+[g,f+y,"$"].join("|")+")",f+"?"+y+"+"+h,f+"+"+k,"\\d*(?:1ST|2ND|3RD|(?![123])\\dTH)(?=\\b|[a-z_])|\\d*(?:1st|2nd|3rd|(?![123])\\dth)(?=\\b|[A-Z_])|\\d+",I].join("|"),"g");t.exports=function(e){return e.match(w)||[]}},497808,(e,t,a)=>{var r=e.r(795014),i=e.r(170237),n=e.r(304653),o=Math.ceil,s=Math.max;t.exports=function(e,t,a){t=(a?i(e,t,a):void 0===t)?1:s(n(t),0);var d=null==e?0:e.length;if(!d||t<1)return[];for(var g=0,l=0,u=Array(o(d/t));g<d;)u[l++]=r(e,g,g+=t);return u}},573086,(e,t,a)=>{var r=e.r(968252),i=e.r(702922),n=/[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g,o=RegExp("[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]","g");t.exports=function(e){return(e=i(e))&&e.replace(n,r).replace(o,"")}},25172,(e,t,a)=>{t.exports=function(e,t){return e===t||e!=e&&t!=t}},653336,(e,t,a)=>{t.exports=function(e){return e}},351095,(e,t,a)=>{var r=e.r(771223),i=e.r(98376);t.exports=function(e){return null!=e&&i(e.length)&&!r(e)}},771223,(e,t,a)=>{var r=e.r(377684),i=e.r(12447);t.exports=function(e){if(!i(e))return!1;var t=r(e);return"[object Function]"==t||"[object GeneratorFunction]"==t||"[object AsyncFunction]"==t||"[object Proxy]"==t}},98376,(e,t,a)=>{t.exports=function(e){return"number"==typeof e&&e>-1&&e%1==0&&e<=0x1fffffffffffff}},936209,(e,t,a)=>{t.exports=e.r(876168)(function(e,t,a){return e+(a?"-":"")+t.toLowerCase()})},442492,(e,t,a)=>{var r=e.r(100432),i=e.r(653336);t.exports=function(e){return e&&e.length?r(e,i):0}},129548,(e,t,a)=>{var r=e.r(540253),i=e.r(174828),n=e.r(702922),o=e.r(81144);t.exports=function(e,t,a){return(e=n(e),void 0===(t=a?void 0:t))?i(e)?o(e):r(e):e.match(t)||[]}},78658,607518,1146,e=>{"use strict";var t=e.i(741100),a=e.i(710176),r=e.i(502956),i=e.i(885056),n=e.i(497808),o=e.i(936209),s=e.i(22411),d=e.i(675107),g=e.i(442492),l=e.i(519441),u=e.i(900595),c=e.i(250131);let m=e=>(e.statistics?.volumeTotalUsd??0)+(0,g.default)((e.additionalCategories??[]).map(e=>e?.statistics?.volumeTotalUsd??0)),f=e=>null==e.parentId,y=e=>e.isNegRisk&&c.D.includes(e.marketVariant),p=new Set(["SPORTS_SPREADS","SPORTS_TOTALS"]),h=["nfl","nhl","mlb"],k=({marketVariant:e,tags:t})=>"SPORTS_NBA"===e?"nba":"SPORTS_TEAM_MATCH"===e?h.find(e=>t.edges.some(({node:t})=>t.id===l.z.constants.leagueTagIds[e])):void 0,T=e=>void 0!==k(e),C=(e,t)=>{let a=t.filter(e=>!!e.marketType&&p.has(e.marketType)),r=t.filter(e=>!a.includes(e));return!T(e)||r.some(e=>"SPORTS_MONEYLINE"!==e.marketType)?[]:a},S=e=>{let t=C(e,e.markets.edges.map(e=>e.node));return 0===t.length?e:{...e,markets:{...e.markets,edges:e.markets.edges.filter(e=>!t.includes(e.node))}}},I=e=>{var t;let a,r=0===(a=C(e,t=e.markets.edges.map(e=>e.node))).length?{category:e,markets:t}:{category:{...e,additionalCategories:[{id:e.id,slug:e.slug,title:e.title,marketVariant:e.marketVariant,statistics:null,markets:{edges:a.map(e=>({node:e,cursor:e.id}))}},...e.additionalCategories??[]]},markets:t.filter(e=>!a.includes(e))};if(r.category===e)return e;let i=new Set(r.markets.map(e=>e.id));return{...r.category,markets:{...e.markets,edges:e.markets.edges.filter(e=>i.has(e.node.id))},allMarkets:e.allMarkets&&{...e.allMarkets,edges:e.allMarkets.edges.filter(e=>i.has(e.node.id))}}},w=e=>{let t=e.filter(e=>null!=e.chancePercentage),a=t.filter(e=>"SPORTS_MONEYLINE"===e.marketType);return(a.length>0?a:t).reduce((e,t)=>!e||(e.chancePercentage??0)<(t.chancePercentage??0)?t:e,void 0)};e.s(["z",0,m,"i",0,k,"P",0,e=>{if(1===e.length){let[{chancePercentage:t,outcomes:a}]=e;if(null==t)return;let r=t>=50,i=a.edges.find(({node:e})=>e.index===(r?u.f.YES:u.f.NO))?.node;if(!i)return;return{name:i.name,chancePercentage:r?t:100-t}}let t=w(e);if(t?.chancePercentage!=null)return{name:t.title,chancePercentage:t.chancePercentage}},"n",0,T,"U",0,e=>(e.additionalCategories?.length??0)>0&&(e.marketVariant.startsWith("SPORTS_")||y(e)),"W",0,f,"_",0,y,"j",0,I,"u",0,w,"J",0,S],607518);var $=e.i(914930),P=e.i(730967),x=e.i(983496);let v=["live"],A=["games","props"];[...v,...A];let M=e=>A.includes(e),q=e=>v.includes(e)||M(e),E=e=>"esports"===e?c.l:c.H;e.s(["b",0,E,"E",0,(e,t,a)=>({...e?{isLive:!0}:{},...t?{marketVariants:"games"===t?E(a):c.m}:{}}),"m",0,q,"z",0,M],1146);let O=async(e,a,r)=>{let i=(0,t.f)(`
    query GetCategory($categoryId: ID!) {
      category(id: $categoryId) {
        ...Category
      }
    }
  `);return(await (0,$.T)({query:i,params:{categoryId:e},requestHeaders:a,...r})).category},F=async(e,a,r)=>{let i=(0,t.f)(`
    query GetCategoryBookmarkState($categoryId: ID!) {
      category(id: $categoryId) {
        id
        isBookmarkedByUser
      }
    }
  `);return(await (0,$.T)({query:i,params:{categoryId:e},requestHeaders:a,...r})).category},b=async(e,a,r)=>{let i=(0,t.f)(`
    query GetLatestCategorySlug($slug: String!) {
      latestCategorySlug(slug: $slug)
    }
  `);return(await (0,$.T)({query:i,params:{slug:e},requestHeaders:a,...r})).latestCategorySlug};i.f`
  fragment CategoryFeedCard on Category {
    createdAt
    id
    title
    imageUrl
    overrideImageUrl
    mobileImageUrl
    isNegRisk
    isYieldBearing
    slug
    parentId
    isBookmarkedByUser
    startsAt
    endsAt
    holdersCount
    comments {
      totalCount
    }
    marketVariant
    listingState
    # A match card's PP badge also sums the child categories behind it (exact
    # score, props...). The Sports layout reads them from the block below.
    additionalCategories @skip(if: $withAdditionalCategories) {
      id
      markets(pagination: { first: 50 }) {
        edges {
          node {
            id
            rewardTimings {
              startTime
              endTime
              hourlyRate
            }
          }
        }
      }
    }
    # Only the Sports feed layout reads this block; pass the flag from callers
    # that render SportsCard.
    additionalCategories @include(if: $withAdditionalCategories) {
      id
      slug
      title
      marketVariant
      parentId
      statistics {
        volumeTotalUsd
      }
      markets(pagination: { first: 50 }) {
        edges {
          node {
            id
            title
            marketType
            status
            isTradingEnabled
            decimalPrecision
            rewardTimings {
              startTime
              endTime
              hourlyRate
            }
            outcomes {
              edges {
                node {
                  id
                  name
                  index
                }
              }
            }
          }
          cursor
        }
      }
    }
    resolutionProvider
    statistics {
      volumeTotalUsd
      volume24hUsd
      volume7dUsd
      topWinUsd
    }
    titleTranslationKey
    markets(filter: $marketsFilter) {
      edges {
        node {
          ...Market
        }
      }
    }
    # Unfiltered count so cards can tell a true binary category from a
    # multi-market one whose siblings were filtered out (e.g. resolved).
    allMarkets: markets {
      edges {
        node {
          id
        }
      }
    }
    status
    tags {
      edges {
        node {
          name
          id
        }
      }
    }

    ... on CryptoUpDownCategory {
      # The exchange session this round sits inside, for markets that settle
      # against a venue with trading hours. Drives the card's market-hours
      # countdown — see useStockMarketHoursGate.
      tradingSession {
        opensAt
      }
      marketData {
        marketId
        priceFeedId
        priceFeedSymbol
        priceFeedProvider
        startPrice
        startPricePublishTime
        endPrice
        endPricePublishTime
      }
    }

    ... on TweetCountCategory {
      marketData {
        marketId
        maxCount
        minCount
        xAccountUsername
      }
    }

    # Each team's season record for the SportsCard rows, behind the same flag
    # as additionalCategories since only that card reads it.
    ... on SportsMatchCategory {
      sports @include(if: $withAdditionalCategories) {
        teams {
          id
          record {
            wins
            losses
            draws
            overtimeLosses
          }
        }
      }
    }
    ... on SportsTeamMatchCategory {
      sports @include(if: $withAdditionalCategories) {
        teams {
          id
          record {
            wins
            losses
            draws
            overtimeLosses
          }
        }
      }
    }
    ... on SportsNbaCategory {
      sports @include(if: $withAdditionalCategories) {
        teams {
          id
          record {
            wins
            losses
            draws
            overtimeLosses
          }
        }
      }
    }
    ... on SportsFifaWorldCupCategory {
      sports @include(if: $withAdditionalCategories) {
        teams {
          id
          record {
            wins
            losses
            draws
            overtimeLosses
          }
        }
      }
    }
    ... on SportsFifaFriendliesCategory {
      sports @include(if: $withAdditionalCategories) {
        teams {
          id
          record {
            wins
            losses
            draws
            overtimeLosses
          }
        }
      }
    }
  }
`;let U=async({query:e,filter:a,pagination:r,marketsFilter:i,requestHeaders:n})=>{let o=(0,t.f)(`
    query SearchCategories(
      $query: String!
      $filter: SearchFilterInput
      $pagination: ForwardPaginationInput
      $marketsFilter: CategoryMarketsFilterInput
      $withAdditionalCategories: Boolean = false
    ) {
      search(query: $query, filter: $filter, pagination: $pagination) {
        categories {
          edges {
            node {
              ...CategoryFeedCard
            }
          }
        }
      }
    }
  `),s=await (0,$.T)({query:o,params:{query:e,filter:a,pagination:r,marketsFilter:i},requestHeaders:n});return{...s.search.categories,edges:s.search.categories.edges.map(e=>({...e,node:I(e.node)}))}};i.f`
  fragment ScheduleCard on Category {
    id
    slug
    title
    startsAt
    endsAt
    marketVariant
    tags {
      edges {
        node {
          id
          name
        }
      }
    }
    markets {
      edges {
        node {
          id
          title
          imageUrl
          chancePercentage
          # Which market heads the match: SPORTS_MONEYLINE is the fixture
          # itself, everything else a leg of it (a map, a total).
          marketType
          outcomes {
            edges {
              node {
                id
                name
                index
                imageUrl
                chancePercentage
              }
            }
          }
        }
      }
    }
    # The live score, on every sports category type that carries one. Home and
    # away names come with it so a score can be pinned to the right row rather
    # than to whichever team the title happens to name first. Each type has its
    # own market-data type, so the selection cannot be shared as one fragment.
    ... on SportsMatchCategory {
      marketData {
        homeName
        awayName
        finalScore {
          homeScore
          awayScore
        }
      }
    }
    ... on SportsTeamMatchCategory {
      marketData {
        homeName
        awayName
        finalScore {
          homeScore
          awayScore
        }
      }
    }
    ... on SportsNbaCategory {
      marketData {
        homeName
        awayName
        finalScore {
          homeScore
          awayScore
        }
      }
    }
    ... on SportsFifaWorldCupCategory {
      marketData {
        homeName
        awayName
        finalScore {
          homeScore
          awayScore
        }
      }
    }
    ... on SportsFifaFriendliesCategory {
      marketData {
        homeName
        awayName
        finalScore {
          homeScore
          awayScore
        }
      }
    }
    # Esports names its sides team1/team2 and carries the running series score
    # on the same object rather than under a nested finalScore.
    ... on EsportsCs2Category {
      marketData {
        team1Name
        team1Score
        team2Name
        team2Score
      }
    }
    ... on EsportsDota2Category {
      marketData {
        team1Name
        team1Score
        team2Name
        team2Score
      }
    }
    ... on EsportsLolCategory {
      marketData {
        team1Name
        team1Score
        team2Name
        team2Score
      }
    }
  }
`;let N=async({filter:e,pagination:a,requestHeaders:r})=>{let i=(0,t.f)(`
    query GetScheduleCategories(
      $filter: CategoryFilterInput
      $pagination: ForwardPaginationInput
    ) {
      categories(
        filter: $filter
        sort: STARTS_AT_ASC
        pagination: $pagination
      ) {
        edges {
          node {
            ...ScheduleCard
          }
        }
      }
    }
  `);return(await (0,$.T)({query:i,params:{filter:e,pagination:a},requestHeaders:r})).categories},D=async({filter:e,sort:a,pagination:r,marketsFilter:i,withAdditionalCategories:n,requestHeaders:o,requestPolicy:s})=>{let d=(0,t.f)(`
    query GetCategories(
      $filter: CategoryFilterInput
      $sort: CategorySortInput
      $pagination: ForwardPaginationInput
      $marketsFilter: CategoryMarketsFilterInput
      $withAdditionalCategories: Boolean = false
    ) {
      categories(filter: $filter, sort: $sort, pagination: $pagination) {
        totalCount
        pageInfo {
          hasNextPage
          startCursor
          endCursor
        }
        edges {
          node {
            ...CategoryFeedCard
          }
        }
      }
    }
  `),g=await (0,$.T)({query:d,params:{filter:e,sort:a,pagination:r,marketsFilter:i,withAdditionalCategories:n},requestHeaders:o,...s});return{...g.categories,edges:g.categories.edges.map(e=>({...e,node:I(e.node)}))}},R=async()=>{let e,a=(0,t.f)(`
    query GetLiveEventCategories(
      $marketVariants: [MarketVariant!]
      $after: String
    ) {
      categories(
        filter: { isLive: true, status: OPEN, marketVariants: $marketVariants }
        pagination: { first: 100, after: $after }
      ) {
        pageInfo {
          hasNextPage
          endCursor
        }
        edges {
          node {
            id
            parentId
          }
        }
      }
    }
  `),r=0;do{let{categories:t}=await (0,$.T)({query:a,params:{marketVariants:c.w,after:e}});r+=t.edges.filter(({node:e})=>f(e)).length,e=t.pageInfo.hasNextPage?t.pageInfo.endCursor??void 0:void 0}while(e)return r},_=new Set,L=async(e,a,r,i)=>{let n=(0,t.f)(`
    query GetCategoryTags(
      $includeHidden: Boolean
      $pagination: ForwardPaginationInput
    ) {
      categoryTags(includeHidden: $includeHidden, pagination: $pagination) {
        edges {
          node {
            parent {
              id
            }
            id
            name
            hasOpenCategories
          }
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  `),s=async t=>{let r=await (0,x.g)(r=>(0,$.T)({query:n,params:{...e,pagination:a??{first:100}},requestHeaders:t,...r}),i),o=r.categoryTags.edges.map(e=>e.node);if(a)return o;let{hasNextPage:s,endCursor:d}=r.categoryTags.pageInfo;for(;s&&d;){let a=await (0,x.g)(a=>(0,$.T)({query:n,params:{...e,pagination:{first:100,after:d}},requestHeaders:t,...a}),i);o.push(...a.categoryTags.edges.map(e=>e.node)),{hasNextPage:s,endCursor:d}=a.categoryTags.pageInfo}return o},d=r??await (0,P.d)(),g={[P.w]:(0,P.A)("en")},[l,u]=await Promise.all([s(g),"en"===d?null:s({[P.w]:(0,P.A)(d)}).catch(e=>(console.warn("[fetchCategoryTags] localized fetch failed, using English names",e),null))]),c=new Map((u??[]).map(e=>[e.id,e.name])),m=l.map(e=>({...e,name:c.get(e.id)??e.name})),f=l.reduce((e,t)=>(e[t.id]=(0,o.default)(t.name.toLowerCase()),e),{}),y=Object.entries(f).filter(([,e])=>q(e)).map(([e,t])=>`${t} (#${e})`).join(", ");return y&&!_.has(y)&&(_.add(y),console.warn("[fetchCategoryTags] tag slugs collide with reserved view segments and are unreachable:",y)),{categories:m,categoryMap:m.reduce((e,t)=>(e[t.id]=t,e),{}),slugMap:f}},G=async()=>{let e=(0,t.f)(`
    query HotTopics {
      hotTopics {
        id
        name
        imageUrl
        parent {
          id
        }
      }
    }
  `);return(await (0,$.T)({query:e})).hotTopics},H=async e=>{let a=(0,t.f)(`
    query TrendingCategories($pagination: ForwardPaginationInput) {
      trendingCategories(pagination: $pagination) {
        edges {
          cursor
          node {
            participantCount
            category {
              id
              numericId
              title
              imageUrl
              marketVariant
              startsAt
              endsAt
              status
              listingState
            }
          }
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  `);return(await (0,$.T)({query:a,params:{pagination:e}})).trendingCategories},V=async e=>{let a=(0,t.f)(`
    query GetHeroMarkets {
      heroMarkets {
        ...Market
        category {
          ...Category
          markets {
            edges {
              node {
                id
                question
                title
                chancePercentage
                status
              }
            }
          }
        }
      }
    }
  `);return(await (0,$.T)({query:a,requestHeaders:e})).heroMarkets},j=async({tagId:e,requestPolicy:a})=>{let r=(0,t.f)(`
    query GetCategoryTag($tagId: ID!) {
      categoryTag(id: $tagId) {
        id
        name
        parent {
          id
        }
        children {
          id
          name
          children {
            id
            name
          }
        }
      }
    }
  `);return(await (0,$.T)({query:r,params:{tagId:e},...a})).categoryTag},B=async({tagId:e,filter:a})=>{let r=(0,t.f)(`
    query GetCategoryTagWithCounts($tagId: ID!, $filter: CategoryFilterInput) {
      categoryTag(id: $tagId) {
        id
        name
        imageUrl
        totalCount(filter: $filter)
        parent {
          id
        }
        children {
          id
          name
          imageUrl
          totalCount(filter: $filter)
          children {
            id
            name
            imageUrl
            totalCount(filter: $filter)
          }
        }
      }
    }
  `);return(await (0,$.T)({query:r,params:{tagId:e,filter:a}})).categoryTag},z=async({categoryId:e,filter:a,pagination:r,requestHeaders:i,requestPolicy:n})=>{let o=(0,t.f)(`
    query GetCategoryTimeseries(
      $categoryId: ID!
      $filter: TimeseriesFilterInput!
      $pagination: ForwardPaginationInput
    ) {
      category(id: $categoryId) {
        timeseries(filter: $filter, pagination: $pagination) {
          pageInfo {
            hasNextPage
            startCursor
            endCursor
          }
          edges {
            cursor
            node {
              ...Timeseries
            }
          }
        }
      }
    }
  `),s=await (0,$.T)({query:o,params:{categoryId:e,filter:a,pagination:r},requestHeaders:i,...n});return s.category?.timeseries},W=async({categoryId:e})=>{let a=(0,t.f)(`
    query GetCategoryStatistics($categoryId: ID!) {
      category(id: $categoryId) {
        statistics {
          volumeTotalUsd
        }
      }
    }
  `),r=await (0,$.T)({query:a,params:{categoryId:e}});return r.category?.statistics||null},K=async({categoryId:e,requestPolicy:a})=>{let r=(0,t.f)(`
    query GetCategoryTotalVolume($categoryId: ID!) {
      category(id: $categoryId) {
        statistics {
          volumeTotalUsd
        }
        additionalCategories {
          statistics {
            volumeTotalUsd
          }
        }
      }
    }
  `),i=await (0,$.T)({query:r,params:{categoryId:e},...a});return i.category?m(i.category):null},Z=async({marketId:e,requestPolicy:a})=>{let r=(0,t.f)(`
    query GetMarket($marketId: ID!) {
      market(id: $marketId) {
        ...Market
      }
    }
  `);return(await (0,$.T)({query:r,params:{marketId:e},...a})).market},Y=async({categoryId:e,pagination:a,locale:r,requestPolicy:i})=>{let n=(0,t.f)(`
    query GetMarketsMinimal(
      $categoryId: ID!
      $pagination: ForwardPaginationInput
    ) {
      category(id: $categoryId) {
        markets(pagination: $pagination) {
          pageInfo {
            hasNextPage
            endCursor
          }
          edges {
            node {
              ...MarketMinimal
            }
            cursor
          }
        }
      }
    }
  `),o=await (0,$.T)({query:n,params:{categoryId:e,pagination:a},requestHeaders:r?{[P.w]:(0,P.A)(r)}:void 0,...i});return o.category?.markets},J=async({categoryId:e,pagination:a,requestPolicy:r})=>{let i=(0,t.f)(`
    query GetPositionMarkets(
      $categoryId: ID!
      $pagination: ForwardPaginationInput
    ) {
      category(id: $categoryId) {
        markets(pagination: $pagination) {
          edges {
            node {
              ...MarketPosition
            }
            cursor
          }
        }
      }
    }
  `),n=await (0,$.T)({query:i,params:{categoryId:e,pagination:a},...r});return n.category?.markets.edges},Q=async({marketId:e})=>{let a=(0,t.f)(`
    query GetMarketStatistics($marketId: ID!) {
      market(id: $marketId) {
        statistics {
          volumeTotalUsd
          totalLiquidityUsd
        }
      }
    }
  `),r=await (0,$.T)({query:a,params:{marketId:e}});return r.market?.statistics},X=async({categoryId:e,pagination:a,requestHeaders:r,requestPolicy:i})=>{let n=(0,t.f)(`
    query GetMarketsForCategory(
      $categoryId: ID!
      $pagination: ForwardPaginationInput
    ) {
      category(id: $categoryId) {
        ...Category
        parentId
        markets(pagination: $pagination) {
          pageInfo {
            hasNextPage
            endCursor
          }
          edges {
            node {
              ...Market
            }
            cursor
          }
        }
        additionalCategories {
          id
          slug
          title
          marketVariant
          parentId
          statistics {
            volumeTotalUsd
          }
          markets(pagination: { first: 50 }) {
            edges {
              node {
                id
                title
                marketType
                status
                isTradingEnabled
                decimalPrecision
                chancePercentage
                marketType
                statistics {
                  volumeTotalUsd
                }
                rewardTimings {
                  startTime
                  endTime
                  hourlyRate
                }
                resolution {
                  id
                  name
                  index
                  status
                }
                outcomes {
                  edges {
                    node {
                      id
                      name
                      index
                      status
                    }
                  }
                }
              }
              cursor
            }
          }
        }
      }
    }
  `),o=await (0,$.T)({query:n,params:{categoryId:e,pagination:a},requestHeaders:r,...i});if(o.category)return{category:o.category,markets:o.category.markets.edges,marketsPageInfo:o.category.markets.pageInfo}},ee=async({categoryIds:e,pagination:t,requestHeaders:i,signal:o})=>new Map((await Promise.all((0,n.default)(e,6).map(async e=>{let n=e.map((e,t)=>`$id${t}: ID!`).concat("$pagination: ForwardPaginationInput").join(", "),s=e.map((e,t)=>`
            c${t}: category(id: $id${t}) {
              ...Category
              parentId
              markets(pagination: $pagination) {
                edges {
                  node {
                    ...Market
                  }
                }
              }
            }`).join(""),d=`
        query GetMarketsForCategories(${n}) {${s}
        }
        ${(0,r.f)(a.vZ)}
        ${(0,r.f)(a.rf)}
      `,g=Object.fromEntries([...e.map((e,t)=>[`id${t}`,e]),["pagination",t]]),l=await (0,$.T)({query:d,params:g,requestHeaders:i,signal:o});return e.flatMap((e,t)=>{let a=l[`c${t}`];return a?[[e,a]]:[]})}))).flat()),et=async({marketId:e,...a})=>{let r=(0,t.f)(`
    query GetMarketStatus($marketId: ID!) {
      market(id: $marketId) {
        ...MarketStatus
      }
    }
  `);return(await (0,$.T)({query:r,params:{marketId:e},...a})).market},ea=async({marketId:e,filter:a,pagination:r,requestPolicy:i})=>{let n=(0,t.f)(`
    query GetMarketHolders(
      $marketId: ID!
      $filter: OutcomeFilterInput
      $pagination: ForwardPaginationInput
    ) {
      market(id: $marketId) {
        outcomes(filter: $filter) {
          edges {
            node {
              ...MarketHolderOutcome
            }
          }
        }
      }
    }
  `),o=await (0,$.T)({query:n,params:{marketId:e,pagination:r,filter:a},...i});return o.market?.outcomes.edges},er=async({marketId:e,requestPolicy:a})=>{let r=(0,t.f)(`
    query GetMarketHoldersCount($marketId: ID!) {
      market(id: $marketId) {
        outcomes {
          edges {
            node {
              id
              positions {
                totalCount
              }
            }
          }
        }
      }
    }
  `),i=await (0,$.T)({query:r,params:{marketId:e},...a});return i.market?.outcomes.edges.reduce((e,{node:t})=>e+t.positions.totalCount,0)??0},ei=async({categoryId:e,pagination:a={first:3},requestPolicy:r})=>{let i=(0,t.f)(`
    query GetSimilarCategories(
      $categoryId: ID!
      $pagination: ForwardPaginationInput
    ) {
      category(id: $categoryId) {
        similarCategories(pagination: $pagination) {
          edges {
            node {
              ...SimilarCategory
            }
          }
        }
      }
    }
  `),n=await (0,$.T)({query:i,params:{categoryId:e,pagination:a},...r});return n.category?.similarCategories?.edges.map(e=>S(e.node))??[]},en=async({fifteenMinuteTagId:e,dailyTagId:a,first:r,requestPolicy:i})=>{let n=(0,t.f)(`
    query GetStockRelatedMarkets(
      $fifteenMinuteFilter: CategoryFilterInput
      $dailyFilter: CategoryFilterInput
      $pagination: ForwardPaginationInput
    ) {
      fifteenMinute: categories(
        filter: $fifteenMinuteFilter
        sort: VOLUME_24H_DESC
        pagination: $pagination
      ) {
        edges {
          node {
            ...SimilarCategory
          }
        }
      }
      daily: categories(
        filter: $dailyFilter
        sort: VOLUME_24H_DESC
        pagination: $pagination
      ) {
        edges {
          node {
            ...SimilarCategory
          }
        }
      }
    }
  `),o=await (0,$.T)({query:n,params:{fifteenMinuteFilter:{tags:[e],status:"OPEN"},dailyFilter:{tags:[a],status:"OPEN",endsAfter:Date.now()},pagination:{first:r}},...i});return{fifteenMinute:o.fifteenMinute.edges.map(e=>e.node),daily:o.daily.edges.map(e=>e.node)}},eo=async(e,a)=>{let r=(0,t.f)(`
    query GetCategoryOnChainId($categoryId: ID!) {
      category(id: $categoryId) {
        onChainId
      }
    }
  `),i=await (0,$.T)({query:r,params:{categoryId:e},...a});return i.category?.onChainId?(0,s.g)((0,d.g)(BigInt(i.category.onChainId)),{dir:"left",size:32}):void 0};e.s(["C",0,["hotTopics"],"e",0,["trendingCategories"],"T",0,D,"H",0,ee,"_",0,O,"q",0,F,"N",0,eo,"a",0,W,"f",0,j,"I",0,B,"h",0,L,"b",0,z,"z",0,K,"c",0,X,"r",0,V,"J",0,G,"X",0,b,"d",0,R,"o",0,Z,"L",0,ea,"Y",0,er,"y",0,Q,"v",0,et,"V",0,Y,"M",0,J,"Z",0,N,"K",0,U,"R",0,ei,"x",0,en,"O",0,H,"B",0,(e,t,a,r,i="anon")=>["categories","infinite",e?{bookmarked:e.bookmarked??null,endsAfter:e.endsAfter??null,endsBefore:e.endsBefore??null,startsAfter:e.startsAfter??null,status:e.status??null,tag:e.tag??null,tags:e.tags??null,teamKey:e.teamKey??null,isLive:e.isLive??null,isStackEligible:e.isStackEligible??null,includeUpcomingStockUpDownMarkets:e.includeUpcomingStockUpDownMarkets??!1,marketVariants:e.marketVariants??[],excludeTags:e.excludeTags??[],excludeMarketVariants:e.excludeMarketVariants??[]}:null,t??"MOST_POPULAR",a,r??!1,i],"E",0,e=>["hero-markets",e]],78658)},250131,e=>{"use strict";let t=["ESPORTS_LOL","ESPORTS_CS2","ESPORTS_DOTA2"],a=e=>"SPORTS_TEAM_MATCH"===e||t.includes(e),r=["SPORTS_MATCH","SPORTS_TEAM_MATCH","SPORTS_NBA","SPORTS_FIFA_WORLD_CUP","SPORTS_FIFA_FRIENDLIES"],i=["SPORTS_MATCH","SPORTS_TEAM_MATCH",...t],n=["DEFAULT",...r,...t,"TWEET_COUNT"],o=["CRYPTO_UP_DOWN","UP_DOWN"],s=[...n,...o],d=e=>o.includes(e);e.s(["l",0,i,"D",0,t,"w",0,s,"F",0,n,"m",0,["DEFAULT"],"H",0,r,"K",0,o,"u",0,e=>"SPORTS_MATCH"===e||a(e),"E",0,({marketVariant:e,isCategoryLive:t,isChartingMainCategory:r})=>r&&!t&&!a(e)&&!d(e)&&"TWEET_COUNT"!==e,"Q",0,e=>!!e&&(e.marketVariant.startsWith("SPORTS_")||e.marketVariant.startsWith("ESPORTS_"))&&"LEGACY"===e.protocol&&"THREE_PO"===e.resolutionProvider,"k",0,a,"v",0,d])}]);