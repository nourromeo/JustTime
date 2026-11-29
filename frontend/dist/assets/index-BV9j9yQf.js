(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))s(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function a(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(u){if(u.ep)return;u.ep=!0;const f=a(u);fetch(u.href,f)}})();var Jh={exports:{}},Zo={};var qv;function AM(){if(qv)return Zo;qv=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.fragment");function a(s,u,f){var h=null;if(f!==void 0&&(h=""+f),u.key!==void 0&&(h=""+u.key),"key"in u){f={};for(var d in u)d!=="key"&&(f[d]=u[d])}else f=u;return u=f.ref,{$$typeof:o,type:s,key:h,ref:u!==void 0?u:null,props:f}}return Zo.Fragment=n,Zo.jsx=a,Zo.jsxs=a,Zo}var Yv;function RM(){return Yv||(Yv=1,Jh.exports=AM()),Jh.exports}var lt=RM(),$h={exports:{}},Ko={},td={exports:{}},ed={};var Wv;function CM(){return Wv||(Wv=1,(function(o){function n(q,it){var K=q.length;q.push(it);t:for(;0<K;){var vt=K-1>>>1,St=q[vt];if(0<u(St,it))q[vt]=it,q[K]=St,K=vt;else break t}}function a(q){return q.length===0?null:q[0]}function s(q){if(q.length===0)return null;var it=q[0],K=q.pop();if(K!==it){q[0]=K;t:for(var vt=0,St=q.length,Ot=St>>>1;vt<Ot;){var ne=2*(vt+1)-1,ye=q[ne],V=ne+1,ht=q[V];if(0>u(ye,K))V<St&&0>u(ht,ye)?(q[vt]=ht,q[V]=K,vt=V):(q[vt]=ye,q[ne]=K,vt=ne);else if(V<St&&0>u(ht,K))q[vt]=ht,q[V]=K,vt=V;else break t}}return it}function u(q,it){var K=q.sortIndex-it.sortIndex;return K!==0?K:q.id-it.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var _=[],m=[],x=1,p=null,S=3,M=!1,b=!1,R=!1,y=!1,v=typeof setTimeout=="function"?setTimeout:null,z=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function D(q){for(var it=a(m);it!==null;){if(it.callback===null)s(m);else if(it.startTime<=q)s(m),it.sortIndex=it.expirationTime,n(_,it);else break;it=a(m)}}function H(q){if(R=!1,D(q),!b)if(a(_)!==null)b=!0,I||(I=!0,Y());else{var it=a(m);it!==null&&at(H,it.startTime-q)}}var I=!1,L=-1,U=5,A=-1;function C(){return y?!0:!(o.unstable_now()-A<U)}function G(){if(y=!1,I){var q=o.unstable_now();A=q;var it=!0;try{t:{b=!1,R&&(R=!1,z(L),L=-1),M=!0;var K=S;try{e:{for(D(q),p=a(_);p!==null&&!(p.expirationTime>q&&C());){var vt=p.callback;if(typeof vt=="function"){p.callback=null,S=p.priorityLevel;var St=vt(p.expirationTime<=q);if(q=o.unstable_now(),typeof St=="function"){p.callback=St,D(q),it=!0;break e}p===a(_)&&s(_),D(q)}else s(_);p=a(_)}if(p!==null)it=!0;else{var Ot=a(m);Ot!==null&&at(H,Ot.startTime-q),it=!1}}break t}finally{p=null,S=K,M=!1}it=void 0}}finally{it?Y():I=!1}}}var Y;if(typeof O=="function")Y=function(){O(G)};else if(typeof MessageChannel<"u"){var F=new MessageChannel,st=F.port2;F.port1.onmessage=G,Y=function(){st.postMessage(null)}}else Y=function(){v(G,0)};function at(q,it){L=v(function(){q(o.unstable_now())},it)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):U=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(q){switch(S){case 1:case 2:case 3:var it=3;break;default:it=S}var K=S;S=it;try{return q()}finally{S=K}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(q,it){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var K=S;S=q;try{return it()}finally{S=K}},o.unstable_scheduleCallback=function(q,it,K){var vt=o.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?vt+K:vt):K=vt,q){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=K+St,q={id:x++,callback:it,priorityLevel:q,startTime:K,expirationTime:St,sortIndex:-1},K>vt?(q.sortIndex=K,n(m,q),a(_)===null&&q===a(m)&&(R?(z(L),L=-1):R=!0,at(H,K-vt))):(q.sortIndex=St,n(_,q),b||M||(b=!0,I||(I=!0,Y()))),q},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(q){var it=S;return function(){var K=S;S=it;try{return q.apply(this,arguments)}finally{S=K}}}})(ed)),ed}var jv;function wM(){return jv||(jv=1,td.exports=CM()),td.exports}var nd={exports:{}},le={};var Zv;function DM(){if(Zv)return le;Zv=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),_=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),M=Symbol.iterator;function b(V){return V===null||typeof V!="object"?null:(V=M&&V[M]||V["@@iterator"],typeof V=="function"?V:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,v={};function z(V,ht,tt){this.props=V,this.context=ht,this.refs=v,this.updater=tt||R}z.prototype.isReactComponent={},z.prototype.setState=function(V,ht){if(typeof V!="object"&&typeof V!="function"&&V!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,V,ht,"setState")},z.prototype.forceUpdate=function(V){this.updater.enqueueForceUpdate(this,V,"forceUpdate")};function O(){}O.prototype=z.prototype;function D(V,ht,tt){this.props=V,this.context=ht,this.refs=v,this.updater=tt||R}var H=D.prototype=new O;H.constructor=D,y(H,z.prototype),H.isPureReactComponent=!0;var I=Array.isArray;function L(){}var U={H:null,A:null,T:null,S:null},A=Object.prototype.hasOwnProperty;function C(V,ht,tt){var ot=tt.ref;return{$$typeof:o,type:V,key:ht,ref:ot!==void 0?ot:null,props:tt}}function G(V,ht){return C(V.type,ht,V.props)}function Y(V){return typeof V=="object"&&V!==null&&V.$$typeof===o}function F(V){var ht={"=":"=0",":":"=2"};return"$"+V.replace(/[=:]/g,function(tt){return ht[tt]})}var st=/\/+/g;function at(V,ht){return typeof V=="object"&&V!==null&&V.key!=null?F(""+V.key):ht.toString(36)}function q(V){switch(V.status){case"fulfilled":return V.value;case"rejected":throw V.reason;default:switch(typeof V.status=="string"?V.then(L,L):(V.status="pending",V.then(function(ht){V.status==="pending"&&(V.status="fulfilled",V.value=ht)},function(ht){V.status==="pending"&&(V.status="rejected",V.reason=ht)})),V.status){case"fulfilled":return V.value;case"rejected":throw V.reason}}throw V}function it(V,ht,tt,ot,Mt){var Nt=typeof V;(Nt==="undefined"||Nt==="boolean")&&(V=null);var Rt=!1;if(V===null)Rt=!0;else switch(Nt){case"bigint":case"string":case"number":Rt=!0;break;case"object":switch(V.$$typeof){case o:case n:Rt=!0;break;case x:return Rt=V._init,it(Rt(V._payload),ht,tt,ot,Mt)}}if(Rt)return Mt=Mt(V),Rt=ot===""?"."+at(V,0):ot,I(Mt)?(tt="",Rt!=null&&(tt=Rt.replace(st,"$&/")+"/"),it(Mt,ht,tt,"",function(B){return B})):Mt!=null&&(Y(Mt)&&(Mt=G(Mt,tt+(Mt.key==null||V&&V.key===Mt.key?"":(""+Mt.key).replace(st,"$&/")+"/")+Rt)),ht.push(Mt)),1;Rt=0;var Et=ot===""?".":ot+":";if(I(V))for(var Yt=0;Yt<V.length;Yt++)ot=V[Yt],Nt=Et+at(ot,Yt),Rt+=it(ot,ht,tt,Nt,Mt);else if(Yt=b(V),typeof Yt=="function")for(V=Yt.call(V),Yt=0;!(ot=V.next()).done;)ot=ot.value,Nt=Et+at(ot,Yt++),Rt+=it(ot,ht,tt,Nt,Mt);else if(Nt==="object"){if(typeof V.then=="function")return it(q(V),ht,tt,ot,Mt);throw ht=String(V),Error("Objects are not valid as a React child (found: "+(ht==="[object Object]"?"object with keys {"+Object.keys(V).join(", ")+"}":ht)+"). If you meant to render a collection of children, use an array instead.")}return Rt}function K(V,ht,tt){if(V==null)return V;var ot=[],Mt=0;return it(V,ot,"","",function(Nt){return ht.call(tt,Nt,Mt++)}),ot}function vt(V){if(V._status===-1){var ht=V._result,tt=ht();tt.then(function(ot){(V._status===0||V._status===-1)&&(V._status=1,V._result=ot,tt.status===void 0&&(tt.status="fulfilled",tt.value=ot))},function(ot){(V._status===0||V._status===-1)&&(V._status=2,V._result=ot,tt.status===void 0&&(tt.status="rejected",tt.reason=ot))}),V._status===-1&&(V._status=0,V._result=tt)}if(V._status===1)return V._result.default;throw V._result}var St=typeof reportError=="function"?reportError:function(V){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ht=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof V=="object"&&V!==null&&typeof V.message=="string"?String(V.message):String(V),error:V});if(!window.dispatchEvent(ht))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",V);return}console.error(V)};function Ot(V){var ht=U.T,tt={};tt.types=ht!==null?ht.types:null,U.T=tt;try{var ot=V(),Mt=U.S;Mt!==null&&Mt(tt,ot),typeof ot=="object"&&ot!==null&&typeof ot.then=="function"&&ot.then(L,St)}catch(Nt){St(Nt)}finally{ht!==null&&tt.types!==null&&(ht.types=tt.types),U.T=ht}}function ne(V){var ht=U.T;if(ht!==null){var tt=ht.types;tt===null?ht.types=[V]:tt.indexOf(V)===-1&&tt.push(V)}else Ot(ne.bind(null,V))}var ye={map:K,forEach:function(V,ht,tt){K(V,function(){ht.apply(this,arguments)},tt)},count:function(V){var ht=0;return K(V,function(){ht++}),ht},toArray:function(V){return K(V,function(ht){return ht})||[]},only:function(V){if(!Y(V))throw Error("React.Children.only expected to receive a single React element child.");return V}};return le.Activity=p,le.Children=ye,le.Component=z,le.Fragment=a,le.Profiler=u,le.PureComponent=D,le.StrictMode=s,le.Suspense=_,le.ViewTransition=S,le.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=U,le.__COMPILER_RUNTIME={__proto__:null,c:function(V){return U.H.useMemoCache(V)}},le.addTransitionType=ne,le.cache=function(V){return function(){return V.apply(null,arguments)}},le.cacheSignal=function(){return null},le.cloneElement=function(V,ht,tt){if(V==null)throw Error("The argument must be a React element, but you passed "+V+".");var ot=y({},V.props),Mt=V.key;if(ht!=null)for(Nt in ht.key!==void 0&&(Mt=""+ht.key),ht)!A.call(ht,Nt)||Nt==="key"||Nt==="__self"||Nt==="__source"||Nt==="ref"&&ht.ref===void 0||(ot[Nt]=ht[Nt]);var Nt=arguments.length-2;if(Nt===1)ot.children=tt;else if(1<Nt){for(var Rt=Array(Nt),Et=0;Et<Nt;Et++)Rt[Et]=arguments[Et+2];ot.children=Rt}return C(V.type,Mt,ot)},le.createContext=function(V){return V={$$typeof:h,_currentValue:V,_currentValue2:V,_threadCount:0,Provider:null,Consumer:null},V.Provider=V,V.Consumer={$$typeof:f,_context:V},V},le.createElement=function(V,ht,tt){var ot,Mt={},Nt=null;if(ht!=null)for(ot in ht.key!==void 0&&(Nt=""+ht.key),ht)A.call(ht,ot)&&ot!=="key"&&ot!=="__self"&&ot!=="__source"&&(Mt[ot]=ht[ot]);var Rt=arguments.length-2;if(Rt===1)Mt.children=tt;else if(1<Rt){for(var Et=Array(Rt),Yt=0;Yt<Rt;Yt++)Et[Yt]=arguments[Yt+2];Mt.children=Et}if(V&&V.defaultProps)for(ot in Rt=V.defaultProps,Rt)Mt[ot]===void 0&&(Mt[ot]=Rt[ot]);return C(V,Nt,Mt)},le.createRef=function(){return{current:null}},le.forwardRef=function(V){return{$$typeof:d,render:V}},le.isValidElement=Y,le.lazy=function(V){return{$$typeof:x,_payload:{_status:-1,_result:V},_init:vt}},le.memo=function(V,ht){return{$$typeof:m,type:V,compare:ht===void 0?null:ht}},le.startTransition=Ot,le.unstable_useCacheRefresh=function(){return U.H.useCacheRefresh()},le.use=function(V){return U.H.use(V)},le.useActionState=function(V,ht,tt){return U.H.useActionState(V,ht,tt)},le.useCallback=function(V,ht){return U.H.useCallback(V,ht)},le.useContext=function(V){return U.H.useContext(V)},le.useDebugValue=function(){},le.useDeferredValue=function(V,ht){return U.H.useDeferredValue(V,ht)},le.useEffect=function(V,ht){return U.H.useEffect(V,ht)},le.useEffectEvent=function(V){return U.H.useEffectEvent(V)},le.useId=function(){return U.H.useId()},le.useImperativeHandle=function(V,ht,tt){return U.H.useImperativeHandle(V,ht,tt)},le.useInsertionEffect=function(V,ht){return U.H.useInsertionEffect(V,ht)},le.useLayoutEffect=function(V,ht){return U.H.useLayoutEffect(V,ht)},le.useMemo=function(V,ht){return U.H.useMemo(V,ht)},le.useOptimistic=function(V,ht){return U.H.useOptimistic(V,ht)},le.useReducer=function(V,ht,tt){return U.H.useReducer(V,ht,tt)},le.useRef=function(V){return U.H.useRef(V)},le.useState=function(V){return U.H.useState(V)},le.useSyncExternalStore=function(V,ht,tt){return U.H.useSyncExternalStore(V,ht,tt)},le.useTransition=function(){return U.H.useTransition()},le.version="19.3.1",le}var Kv;function Cp(){return Kv||(Kv=1,nd.exports=DM()),nd.exports}var id={exports:{}},Cn={};var Qv;function UM(){if(Qv)return Cn;Qv=1;var o=Cp();function n(x){var p="https://react.dev/errors/"+x;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)p+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+x+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var s={d:{f:a,r:function(){throw Error(n(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(x,p,S){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:M==null?null:M===h?h:""+M,children:x,containerInfo:p,implementation:S}}var _=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(x,p){if(x==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Cn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Cn.browser=function(x){return{$$typeof:f,_reason:x}},Cn.createPortal=function(x,p){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(n(299));return d(x,p,null,S)},Cn.flushSync=function(x){var p=_.T,S=s.p;try{if(_.T=null,s.p=2,x)return x()}finally{_.T=p,s.p=S,s.d.f()}},Cn.preconnect=function(x,p){typeof x=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(x,p))},Cn.prefetchDNS=function(x){typeof x=="string"&&s.d.D(x)},Cn.preinit=function(x,p){if(typeof x=="string"&&p&&typeof p.as=="string"){var S=p.as,M=m(S,p.crossOrigin),b=typeof p.integrity=="string"?p.integrity:void 0,R=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;S==="style"?s.d.S(x,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:M,integrity:b,fetchPriority:R}):S==="script"&&s.d.X(x,{crossOrigin:M,integrity:b,fetchPriority:R,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Cn.preinitModule=function(x,p){if(typeof x=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var S=m(p.as,p.crossOrigin);s.d.M(x,{crossOrigin:S,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&s.d.M(x)},Cn.preload=function(x,p){if(typeof x=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var S=p.as,M=m(S,p.crossOrigin);s.d.L(x,S,{crossOrigin:M,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Cn.preloadModule=function(x,p){if(typeof x=="string")if(p){var S=m(p.as,p.crossOrigin);s.d.m(x,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:S,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else s.d.m(x)},Cn.requestFormReset=function(x){s.d.r(x)},Cn.unstable_batchedUpdates=function(x,p){return x(p)},Cn.useFormState=function(x,p,S){return _.H.useFormState(x,p,S)},Cn.useFormStatus=function(){return _.H.useHostTransitionStatus()},Cn.version="19.3.1",Cn}var Jv;function NM(){if(Jv)return id.exports;Jv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),id.exports=UM(),id.exports}var $v;function LM(){if($v)return Ko;$v=1;var o=wM(),n=Cp(),a=NM();function s(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)e+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var e=t,i=e;i&&!i.alternate;)e=i,(e.flags&4098)!==0&&(t=e.return),i=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function h(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function d(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function _(t){if(f(t)!==t)throw Error(s(188))}function m(t){var e=t.alternate;if(!e){if(e=f(t),e===null)throw Error(s(188));return e!==t?null:t}for(var i=t,r=e;;){var l=i.return;if(l===null)break;var c=l.alternate;if(c===null){if(r=l.return,r!==null){i=r;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===i)return _(l),t;if(c===r)return _(l),e;c=c.sibling}throw Error(s(188))}if(i.return!==r.return)i=l,r=c;else{for(var g=!1,E=l.child;E;){if(E===i){g=!0,i=l,r=c;break}if(E===r){g=!0,r=l,i=c;break}E=E.sibling}if(!g){for(E=c.child;E;){if(E===i){g=!0,i=c,r=l;break}if(E===r){g=!0,r=c,i=l;break}E=E.sibling}if(!g)throw Error(s(189))}}if(i.alternate!==r)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?t:e}function x(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=x(t),e!==null)return e;t=t.sibling}return null}function p(t,e,i,r,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&i(t,r,l,c)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&p(t.child,e,i,r,l,c))return!0;t=t.sibling}return!1}function S(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function b(t){var e=[null,null],i=S(t);return i===null||R(e,t,i.child,{foundSelf:!1}),e}function R(t,e,i,r){for(;i!==null;){if(i===e)r.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(r.foundSelf)return t[1]=i,!0;t[0]=i}else if((i.tag!==22||i.memoizedState===null)&&R(t,e,i.child,r))return!0;i=i.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var v=null,z=null;function O(t,e,i){return t===i?!0:t===e?(v=t,!0):!1}function D(t,e,i){return t===i?(z=t,!1):t===e?(z!==null&&(v=t),!0):!1}function H(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function I(t,e,i){for(var r=0,l=t;l;l=i(l))r++;l=0;for(var c=e;c;c=i(c))l++;for(;0<r-l;)t=i(t),r--;for(;0<l-r;)e=i(e),l--;for(;r--;){if(t===e||e!==null&&t===e.alternate)return t;t=i(t),e=i(e)}return null}var L=Object.assign,U=Symbol.for("react.element"),A=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),Y=Symbol.for("react.strict_mode"),F=Symbol.for("react.profiler"),st=Symbol.for("react.consumer"),at=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),it=Symbol.for("react.suspense"),K=Symbol.for("react.suspense_list"),vt=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),Ot=Symbol.for("react.activity"),ne=Symbol.for("react.legacy_hidden"),ye=Symbol.for("react.memo_cache_sentinel"),V=Symbol.for("react.view_transition"),ht=Symbol.for("react.recoverable"),tt=Symbol.iterator;function ot(t){return t===null||typeof t!="object"?null:(t=tt&&t[tt]||t["@@iterator"],typeof t=="function"?t:null)}var Mt=Symbol.for("react.client.reference");function Nt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Mt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case G:return"Fragment";case F:return"Profiler";case Y:return"StrictMode";case it:return"Suspense";case K:return"SuspenseList";case Ot:return"Activity";case V:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case at:return t.displayName||"Context";case st:return(t._context.displayName||"Context")+".Consumer";case q:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case vt:return e=t.displayName||null,e!==null?e:Nt(t.type)||"Memo";case St:e=t._payload,t=t._init;try{return Nt(t(e))}catch{}}return null}var Rt=Array.isArray,Et=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Yt=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,B={pending:!1,data:null,method:null,action:null},Ge=[],se=-1;function Qt(t){return{current:t}}function Lt(t){0>se||(t.current=Ge[se],Ge[se]=null,se--)}function ae(t,e){se++,Ge[se]=t.current,t.current=e}var Ht=Qt(null),oe=Qt(null),qe=Qt(null),We=Qt(null);function N(t,e){switch(ae(qe,e),ae(oe,t),ae(Ht,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?tv(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=tv(e),t=ev(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Lt(Ht),ae(Ht,t)}function T(){Lt(Ht),Lt(oe),Lt(qe)}function nt(t){var e=t.memoizedState;e!==null&&(Ds._currentValue=e.memoizedState,ae(We,t)),e=Ht.current;var i=ev(e,t.type);e!==i&&(ae(oe,t),ae(Ht,i))}function mt(t){oe.current===t&&(Lt(Ht),Lt(oe)),We.current===t&&(Lt(We),Ds._currentValue=B)}var xt,dt;function Xt(t){if(xt===void 0)try{throw Error()}catch(i){var e=i.stack.trim().match(/\n( *(at )?)/);xt=e&&e[1]||"",dt=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+xt+t+dt}var Ct=!1;function jt(t,e){if(!t||Ct)return"";Ct=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(e){var gt=function(){throw Error()};if(Object.defineProperty(gt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(gt,[])}catch(Ut){var W=Ut}Reflect.construct(t,[],gt)}else{try{gt.call()}catch(Ut){W=Ut}gt=!1;try{var et=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),gt=!0,new t}finally{gt&&(et!==void 0?Object.defineProperty(t.prototype,"props",et):delete t.prototype.props)}}}else{try{throw Error()}catch(Ut){W=Ut}(gt=t())&&typeof gt.catch=="function"&&gt.catch(function(){})}}catch(Ut){if(Ut&&W&&typeof Ut.stack=="string")return[Ut.stack,W.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),g=c[0],E=c[1];if(g&&E){var P=g.split(`
`),Z=E.split(`
`);for(l=r=0;r<P.length&&!P[r].includes("DetermineComponentFrameRoot");)r++;for(;l<Z.length&&!Z[l].includes("DetermineComponentFrameRoot");)l++;if(r===P.length||l===Z.length)for(r=P.length-1,l=Z.length-1;1<=r&&0<=l&&P[r]!==Z[l];)l--;for(;1<=r&&0<=l;r--,l--)if(P[r]!==Z[l]){if(r!==1||l!==1)do if(r--,l--,0>l||P[r]!==Z[l]){var rt=`
`+P[r].replace(" at new "," at ");return t.displayName&&rt.includes("<anonymous>")&&(rt=rt.replace("<anonymous>",t.displayName)),rt}while(1<=r&&0<=l);break}}}finally{Ct=!1,Error.prepareStackTrace=i}return(i=t?t.displayName||t.name:"")?Xt(i):""}function Kt(t,e){switch(t.tag){case 26:case 27:case 5:return Xt(t.type);case 16:return Xt("Lazy");case 13:return t.child!==e&&e!==null?Xt("Suspense Fallback"):Xt("Suspense");case 19:return Xt("SuspenseList");case 0:case 15:return jt(t.type,!1);case 11:return jt(t.type.render,!1);case 1:return jt(t.type,!0);case 31:return Xt("Activity");case 30:return Xt("ViewTransition");default:return""}}function bt(t){try{var e="",i=null;do e+=Kt(t,i),i=t,t=t.return;while(t);return e}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Pt=Object.prototype.hasOwnProperty,ie=o.unstable_scheduleCallback,Zt=o.unstable_cancelCallback,zt=o.unstable_shouldYield,ce=o.unstable_requestPaint,k=o.unstable_now,At=o.unstable_getCurrentPriorityLevel,Dt=o.unstable_ImmediatePriority,Vt=o.unstable_UserBlockingPriority,yt=o.unstable_NormalPriority,_t=o.unstable_LowPriority,Wt=o.unstable_IdlePriority,ue=o.log,Ve=o.unstable_setDisableYieldValue,Me=null,$e=null;function pn(t){if(typeof ue=="function"&&Ve(t),$e&&typeof $e.setStrictMode=="function")try{$e.setStrictMode(Me,t)}catch{}}var Dn=Math.clz32?Math.clz32:vl,Ki=Math.log,ao=Math.LN2;function vl(t){return t>>>=0,t===0?32:31-(Ki(t)/ao|0)|0}var lr=256,Qi=262144,ur=4194304;function oi(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function cr(t,e,i){var r=t.pendingLanes;if(r===0)return 0;var l=0,c=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var E=r&134217727;return E!==0?(r=E&~c,r!==0?l=oi(r):(g&=E,g!==0?l=oi(g):i||(i=E&~t,i!==0&&(l=oi(i))))):(E=r&~c,E!==0?l=oi(E):g!==0?l=oi(g):i||(i=r&~t,i!==0&&(l=oi(i)))),l===0?0:e!==0&&e!==l&&(e&c)===0&&(c=l&-l,i=e&-e,c>=i||c===32&&(i&4194048)!==0)?e:l}function Ea(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function xl(t,e){(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var r=31-Dn(i),l=1<<r;e|=t[r],i&=~l}return e}function bc(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Sl(){var t=ur;return ur<<=1,(ur&62914560)===0&&(ur=4194304),t}function ro(t){for(var e=[],i=0;31>i;i++)e.push(t);return e}function fr(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Ac(t,e,i,r,l,c){var g=t.pendingLanes;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=i,t.entangledLanes&=i,t.errorRecoveryDisabledLanes&=i,t.shellSuspendCounter=0;var E=t.entanglements,P=t.expirationTimes,Z=t.hiddenUpdates;for(i=g&~i;0<i;){var rt=31-Dn(i),gt=1<<rt;E[rt]=0,P[rt]=-1;var W=Z[rt];if(W!==null)for(Z[rt]=null,rt=0;rt<W.length;rt++){var et=W[rt];et!==null&&(et.lane&=-536870913)}i&=~gt}r!==0&&w(t,r,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(g&~e))}function w(t,e,i){t.pendingLanes|=e,t.suspendedLanes&=~e;var r=31-Dn(e);t.entangledLanes|=e,t.entanglements[r]=t.entanglements[r]|1073741824|i&261930}function Q(t,e){var i=t.entangledLanes|=e;for(t=t.entanglements;i;){var r=31-Dn(i),l=1<<r;l&e|t[r]&e&&(t[r]|=e),i&=~l}}function ct(t,e){var i=e&-e;return i=(i&42)!==0?1:ft(i),(i&(t.suspendedLanes|e))!==0?0:i}function ft(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function J(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Tt(){var t=Yt.p;return t!==0?t:(t=window.event,t===void 0?32:Bv(t.type))}function It(t,e){var i=Yt.p;try{return Yt.p=t,e()}finally{Yt.p=i}}var Ft=Math.random().toString(36).slice(2),wt="__reactFiber$"+Ft,kt="__reactProps$"+Ft,ee="__reactContainer$"+Ft,$t="__reactEvents$"+Ft,_e="__reactListeners$"+Ft,Pe="__reactHandles$"+Ft,Qe="__reactResources$"+Ft,Ne="__reactMarker$"+Ft,Re="__reactLoad$"+Ft;function te(t){delete t[wt],delete t[kt],delete t[_e],delete t[Pe]}function Le(t){var e;if(e=t[wt])return e;for(var i=t.parentNode;i;){if(e=i[ee]||i[wt]){if(i=e.alternate,e.child!==null||i!==null&&i.child!==null)for(t=vv(t);t!==null;){if(i=t[wt])return i;t=vv(t)}return e}t=i,i=t.parentNode}return null}function me(t){if(t=t[wt]||t[ee]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function mn(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(s(33))}function Kn(t){var e=t[Qe];return e||(e=t[Qe]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Ce(t){t[Ne]=!0}function Ta(t){t[Re]=void 0}var je=new Set,Pn={};function ln(t,e){en(t,e),en(t+"Capture",e)}function en(t,e){for(Pn[t]=e,t=0;t<e.length;t++)je.add(e[t])}var Un=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Wr={},Li={};function qx(t){return Pt.call(Li,t)?!0:Pt.call(Wr,t)?!1:Un.test(t)?Li[t]=!0:(Wr[t]=!0,!1)}var we=!1;function Hp(){var t=we;return we=!1,t}function yl(t,e,i){if(qx(e))if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var r=e.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,i)}}function Ml(t,e,i){if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,i)}}function Ji(t,e,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttributeNS(e,i,r)}}function Qn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Gp(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Yx(t,e,i){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,c=r.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(g){i=""+g,c.call(this,g)}}),Object.defineProperty(t,e,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(g){i=""+g},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Rc(t){if(!t._valueTracker){var e=Gp(t)?"checked":"value";t._valueTracker=Yx(t,e,""+t[e])}}function Vp(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var i=e.getValue(),r="";return t&&(r=Gp(t)?t.checked?"true":"false":t.value),t=r,t!==i?(e.setValue(t),!0):!1}var Wx=/[\n"\\]/g;function li(t){return t.replace(Wx,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Cc(t,e,i,r,l,c,g,E){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),e!=null?g==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Qn(e)):t.value!==""+Qn(e)&&(t.value=""+Qn(e)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),e!=null?g==="number"&&t.value==e?wc(t,Qn(t.value)):wc(t,Qn(e)):i!=null?wc(t,Qn(i)):r!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+Qn(E):t.removeAttribute("name")}function Xp(t,e,i,r,l,c,g,E){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),e!=null||i!=null){if(!(c!=="submit"&&c!=="reset"||e!=null)){Rc(t);return}i=i!=null?""+Qn(i):"",e=e!=null?""+Qn(e):i,E||e===t.value||(t.value=e),t.defaultValue=e}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=E?t.checked:!!r,t.defaultChecked=!!r,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),Rc(t)}function wc(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function jr(t,e,i,r){if(t=t.options,e){e={};for(var l=0;l<i.length;l++)e["$"+i[l]]=!0;for(i=0;i<t.length;i++)l=e.hasOwnProperty("$"+t[i].value),t[i].selected!==l&&(t[i].selected=l),l&&r&&(t[i].defaultSelected=!0)}else{for(i=""+Qn(i),e=null,l=0;l<t.length;l++){if(t[l].value===i){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function kp(t,e,i){if(e!=null&&(e=""+Qn(e),e!==t.value&&(t.value=e),i==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=i!=null?""+Qn(i):""}function qp(t,e,i,r){if(e==null){if(r!=null){if(i!=null)throw Error(s(92));if(Rt(r)){if(1<r.length)throw Error(s(93));r=r[0]}i=r}i==null&&(i=""),e=i}i=Qn(e),t.defaultValue=i,r=t.textContent,r===i&&r!==""&&r!==null&&(t.value=r),Rc(t)}function Zr(t,e){if(e){var i=t.firstChild;if(i&&i===t.lastChild&&i.nodeType===3){i.nodeValue=e;return}}t.textContent=e}var jx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Yp(t,e,i){var r=e.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?r?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":r?t.setProperty(e,i):typeof i!="number"||i===0||jx.has(e)?e==="float"?t.cssFloat=i:t[e]=(""+i).trim():t[e]=i+"px"}function Wp(t,e,i){if(e!=null&&typeof e!="object")throw Error(s(62));if(t=t.style,i!=null){for(var r in i)!i.hasOwnProperty(r)||e!=null&&e.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",we=!0);for(var l in e)r=e[l],e.hasOwnProperty(l)&&i[l]!==r&&(Yp(t,l,r),we=!0)}else for(var c in e)e.hasOwnProperty(c)&&Yp(t,c,e[c])}function Dc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Zx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Kx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function El(t){return Kx.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Oi(){}var Uc=null;function Nc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Kr=null,Qr=null;function jp(t){var e=me(t);if(e&&(t=e.stateNode)){var i=t[kt]||null;t:switch(t=e.stateNode,e.type){case"input":if(Cc(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),e=i.name,i.type==="radio"&&e!=null){for(i=t;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+li(""+e)+'"][type="radio"]'),e=0;e<i.length;e++){var r=i[e];if(r!==t&&r.form===t.form){var l=r[kt]||null;if(!l)throw Error(s(90));Cc(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<i.length;e++)r=i[e],r.form===t.form&&Vp(r)}break t;case"textarea":kp(t,i.value,i.defaultValue);break t;case"select":e=i.value,e!=null&&jr(t,!!i.multiple,e,!1)}}}var Lc=!1;function Zp(t,e,i){if(Lc)return t(e,i);Lc=!0;try{var r=t(e);return r}finally{if(Lc=!1,(Kr!==null||Qr!==null)&&(Eu(),Kr&&(e=Kr,t=Qr,Qr=Kr=null,jp(e),t)))for(e=0;e<t.length;e++)jp(t[e])}}function so(t,e){var i=t.stateNode;if(i===null)return null;var r=i[kt]||null;if(r===null)return null;i=r[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(i&&typeof i!="function")throw Error(s(231,e,typeof i));return i}var $i=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Oc=!1;if($i)try{var oo={};Object.defineProperty(oo,"passive",{get:function(){Oc=!0}}),window.addEventListener("test",oo,oo),window.removeEventListener("test",oo,oo)}catch{Oc=!1}var ba=null,Pc=null,Tl=null;function Kp(){if(Tl)return Tl;var t,e=Pc,i=e.length,r,l="value"in ba?ba.value:ba.textContent,c=l.length;for(t=0;t<i&&e[t]===l[t];t++);var g=i-t;for(r=1;r<=g&&e[i-r]===l[c-r];r++);return Tl=l.slice(t,1<r?1-r:void 0)}function bl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Al(){return!0}function Qp(){return!1}function zn(t){function e(i,r,l,c,g){this._reactName=i,this._targetInst=l,this.type=r,this.nativeEvent=c,this.target=g,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(i=t[E],this[E]=i?i(c):c[E]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Al:Qp,this.isPropagationStopped=Qp,this}return L(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=Al)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=Al)},persist:function(){},isPersistent:Al}),e}var Aa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Rl=zn(Aa),lo=L({},Aa,{view:0,detail:0}),Qx=zn(lo),zc,Ic,uo,Cl=L({},lo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==uo&&(uo&&t.type==="mousemove"?(zc=t.screenX-uo.screenX,Ic=t.screenY-uo.screenY):Ic=zc=0,uo=t),zc)},movementY:function(t){return"movementY"in t?t.movementY:Ic}}),Jp=zn(Cl),Jx=L({},Cl,{dataTransfer:0}),$x=zn(Jx),tS=L({},lo,{relatedTarget:0}),Bc=zn(tS),eS=L({},Aa,{animationName:0,elapsedTime:0,pseudoElement:0}),nS=zn(eS),iS=L({},Aa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),aS=zn(iS),rS=L({},Aa,{data:0}),$p=zn(rS),sS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},oS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},lS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function uS(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=lS[t])?!!e[t]:!1}function Fc(){return uS}var cS=L({},lo,{key:function(t){if(t.key){var e=sS[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=bl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?oS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Fc,charCode:function(t){return t.type==="keypress"?bl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?bl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),fS=zn(cS),hS=L({},Cl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),tm=zn(hS),dS=L({},Aa,{submitter:0}),pS=zn(dS),mS=L({},lo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Fc}),gS=zn(mS),_S=L({},Aa,{propertyName:0,elapsedTime:0,pseudoElement:0}),vS=zn(_S),xS=L({},Cl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),SS=zn(xS),yS=L({},Aa,{newState:0,oldState:0,source:0}),MS=zn(yS),ES=[9,13,27,32],Hc=$i&&"CompositionEvent"in window,co=null;$i&&"documentMode"in document&&(co=document.documentMode);var TS=$i&&"TextEvent"in window&&!co,em=$i&&(!Hc||co&&8<co&&11>=co),nm=" ",im=!1;function am(t,e){switch(t){case"keyup":return ES.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function rm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Jr=!1;function bS(t,e){switch(t){case"compositionend":return rm(e);case"keypress":return e.which!==32?null:(im=!0,nm);case"textInput":return t=e.data,t===nm&&im?null:t;default:return null}}function AS(t,e){if(Jr)return t==="compositionend"||!Hc&&am(t,e)?(t=Kp(),Tl=Pc=ba=null,Jr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return em&&e.locale!=="ko"?null:e.data;default:return null}}var RS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function sm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!RS[t.type]:e==="textarea"}function om(t,e,i,r){Kr?Qr?Qr.push(r):Qr=[r]:Kr=r,e=wu(e,"onChange"),0<e.length&&(i=new Rl("onChange","change",null,i,r),t.push({event:i,listeners:e}))}var fo=null,ho=null;function CS(t){j_(t,0)}function wl(t){var e=mn(t);if(Vp(e))return t}function lm(t,e){if(t==="change")return e}var um=!1;if($i){var Gc;if($i){var Vc="oninput"in document;if(!Vc){var cm=document.createElement("div");cm.setAttribute("oninput","return;"),Vc=typeof cm.oninput=="function"}Gc=Vc}else Gc=!1;um=Gc&&(!document.documentMode||9<document.documentMode)}function fm(){fo&&(fo.detachEvent("onpropertychange",hm),ho=fo=null)}function hm(t){if(t.propertyName==="value"&&wl(ho)){var e=[];om(e,ho,t,Nc(t)),Zp(CS,e)}}function wS(t,e,i){t==="focusin"?(fm(),fo=e,ho=i,fo.attachEvent("onpropertychange",hm)):t==="focusout"&&fm()}function DS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return wl(ho)}function US(t,e){if(t==="click")return wl(e)}function NS(t,e){if(t==="input"||t==="change")return wl(e)}function LS(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Jn=typeof Object.is=="function"?Object.is:LS;function po(t,e){if(Jn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var i=Object.keys(t),r=Object.keys(e);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var l=i[r];if(!Pt.call(e,l)||!Jn(t[l],e[l]))return!1}return!0}function Xc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function dm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function pm(t,e){var i=dm(t);t=0;for(var r;i;){if(i.nodeType===3){if(r=t+i.textContent.length,t<=e&&r>=e)return{node:i,offset:e-t};t=r}t:{for(;i;){if(i.nextSibling){i=i.nextSibling;break t}i=i.parentNode}i=void 0}i=dm(i)}}function mm(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?mm(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function gm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Xc(t.document);e instanceof t.HTMLIFrameElement;){try{var i=typeof e.contentWindow.location.href=="string"}catch{i=!1}if(i)t=e.contentWindow;else break;e=Xc(t.document)}return e}function kc(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var OS=$i&&"documentMode"in document&&11>=document.documentMode,$r=null,qc=null,mo=null,Yc=!1;function _m(t,e,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;Yc||$r==null||$r!==Xc(r)||(r=$r,"selectionStart"in r&&kc(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),mo&&po(mo,r)||(mo=r,r=wu(qc,"onSelect"),0<r.length&&(e=new Rl("onSelect","select",null,e,i),t.push({event:e,listeners:r}),e.target=$r)))}function hr(t,e){var i={};return i[t.toLowerCase()]=e.toLowerCase(),i["Webkit"+t]="webkit"+e,i["Moz"+t]="moz"+e,i}var ts={animationend:hr("Animation","AnimationEnd"),animationiteration:hr("Animation","AnimationIteration"),animationstart:hr("Animation","AnimationStart"),transitionrun:hr("Transition","TransitionRun"),transitionstart:hr("Transition","TransitionStart"),transitioncancel:hr("Transition","TransitionCancel"),transitionend:hr("Transition","TransitionEnd")},Wc={},vm={};$i&&(vm=document.createElement("div").style,"AnimationEvent"in window||(delete ts.animationend.animation,delete ts.animationiteration.animation,delete ts.animationstart.animation),"TransitionEvent"in window||delete ts.transitionend.transition);function dr(t){if(Wc[t])return Wc[t];if(!ts[t])return t;var e=ts[t],i;for(i in e)if(e.hasOwnProperty(i)&&i in vm)return Wc[t]=e[i];return t}var xm=dr("animationend"),Sm=dr("animationiteration"),ym=dr("animationstart"),PS=dr("transitionrun"),zS=dr("transitionstart"),IS=dr("transitioncancel"),Mm=dr("transitionend"),Em=new Map,jc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");jc.push("scrollEnd");function yi(t,e){Em.set(t,e),ln(e,[t])}var BS=0;function ta(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=bi.identifierPrefix;var i=BS++;return t="_"+t+"t_"+i.toString(32)+"_",e.autoName=t}function Tm(t){if(t==null||typeof t=="string")return t;var e=null,i=Ss;if(i!==null)for(var r=0;r<i.length;r++){var l=t[i[r]];if(l!=null){if(l==="none")return"none";e=e==null?l:e+(" "+l)}}return e??t.default}function ea(t,e){return t=Tm(t),e=Tm(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Dl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ui=[],es=0,Zc=0;function Ul(){for(var t=es,e=Zc=es=0;e<t;){var i=ui[e];ui[e++]=null;var r=ui[e];ui[e++]=null;var l=ui[e];ui[e++]=null;var c=ui[e];if(ui[e++]=null,r!==null&&l!==null){var g=r.pending;g===null?l.next=l:(l.next=g.next,g.next=l),r.pending=l}c!==0&&bm(i,l,c)}}function Nl(t,e,i,r){ui[es++]=t,ui[es++]=e,ui[es++]=i,ui[es++]=r,Zc|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Kc(t,e,i,r){return Nl(t,e,i,r),Ll(t)}function pr(t,e){return Nl(t,null,null,e),Ll(t)}function bm(t,e,i){t.lanes|=i;var r=t.alternate;r!==null&&(r.lanes|=i);for(var l=!1,c=t.return;c!==null;)c.childLanes|=i,r=c.alternate,r!==null&&(r.childLanes|=i),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&e!==null&&(l=31-Dn(i),t=c.hiddenUpdates,r=t[l],r===null?t[l]=[e]:r.push(e),e.lane=i|536870912),c):null}function Ll(t){if(50<Io)throw Io=0,Mu=null,Error(s(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var ns={};function FS(t,e,i,r){this.tag=t,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Vn(t,e,i,r){return new FS(t,e,i,r)}function Qc(t){return t=t.prototype,!(!t||!t.isReactComponent)}function na(t,e){var i=t.alternate;return i===null?(i=Vn(t.tag,e,t.key,t.mode),i.elementType=t.elementType,i.type=t.type,i.stateNode=t.stateNode,i.alternate=t,t.alternate=i):(i.pendingProps=e,i.type=t.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=t.flags&1206910976,i.childLanes=t.childLanes,i.lanes=t.lanes,i.child=t.child,i.memoizedProps=t.memoizedProps,i.memoizedState=t.memoizedState,i.updateQueue=t.updateQueue,e=t.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},i.sibling=t.sibling,i.index=t.index,i.ref=t.ref,i.refCleanup=t.refCleanup,i}function Am(t,e){t.flags&=1206910978;var i=t.alternate;return i===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=i.childLanes,t.lanes=i.lanes,t.child=i.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=i.memoizedProps,t.memoizedState=i.memoizedState,t.updateQueue=i.updateQueue,t.type=i.type,e=i.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Ol(t,e,i,r,l,c){var g=0;if(r=t,typeof r=="function")Qc(r)&&(g=1);else if(typeof r=="string")g=dM(t,i,Ht.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Ot:return t=Vn(31,i,e,l),t.elementType=Ot,t.lanes=c,t;case G:return mr(i.children,l,c,e);case Y:g=8,l|=24;break;case F:return t=Vn(12,i,e,l|2),t.elementType=F,t.lanes=c,t;case it:return t=Vn(13,i,e,l),t.elementType=it,t.lanes=c,t;case K:return t=Vn(19,i,e,l),t.elementType=K,t.lanes=c,t;case ne:case V:return t=l|32,t=Vn(30,i,e,t),t.elementType=V,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case at:g=10;break t;case st:g=9;break t;case q:g=11;break t;case vt:g=14;break t;case St:g=16,r=null;break t}g=29,i=Error(s(130,t===null?"null":typeof t,"")),r=null}return e=Vn(g,i,e,l),e.elementType=t,e.type=r,e.lanes=c,e}function mr(t,e,i,r){return t=Vn(7,t,r,e),t.lanes=i,t}function Jc(t,e,i){return t=Vn(6,t,null,e),t.lanes=i,t}function Rm(t){var e=Vn(18,null,null,0);return e.stateNode=t,e}function $c(t,e,i){return e=Vn(4,t.children!==null?t.children:[],t.key,e),e.lanes=i,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var Cm=new WeakMap;function ci(t,e){if(typeof t=="object"&&t!==null){var i=Cm.get(t);return i!==void 0?i:(e={value:t,source:e,stack:bt(e)},Cm.set(t,e),e)}return{value:t,source:e,stack:bt(e)}}var is=[],as=0,Pl=null,go=0,fi=[],hi=0,Ra=null,Pi=1,zi="";function ia(t,e){is[as++]=go,is[as++]=Pl,Pl=t,go=e}function wm(t,e,i){fi[hi++]=Pi,fi[hi++]=zi,fi[hi++]=Ra,Ra=t;var r=Pi;t=zi;var l=32-Dn(r)-1;r&=~(1<<l),i+=1;var c=32-Dn(e)+l;if(30<c){var g=l-l%5;c=(r&(1<<g)-1).toString(32),r>>=g,l-=g,Pi=1<<32-Dn(e)+l|i<<l|r,zi=c+t}else Pi=1<<c|i<<l|r,zi=t}function zl(t){t.return!==null&&(ia(t,1),wm(t,1,0))}function tf(t){for(;t===Pl;)Pl=is[--as],is[as]=null,go=is[--as],is[as]=null;for(;t===Ra;)Ra=fi[--hi],fi[hi]=null,zi=fi[--hi],fi[hi]=null,Pi=fi[--hi],fi[hi]=null}function Dm(t,e){fi[hi++]=Pi,fi[hi++]=zi,fi[hi++]=Ra,Pi=e.id,zi=e.overflow,Ra=t}var xn=null,Ze=null,ge=!1,Ca=null,di=!1,ef=Error(s(519));function wa(t){var e=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw _o(ci(e,t)),ef}function Um(t){var e=t.stateNode,i=t.type,r=t.memoizedProps;switch(e[wt]=t,e[kt]=r,i){case"dialog":Se("cancel",e),Se("close",e);break;case"iframe":case"object":case"embed":Se("load",e);break;case"video":case"audio":for(i=0;i<Fo.length;i++)Se(Fo[i],e);break;case"source":Se("error",e);break;case"img":case"image":case"link":Se("error",e),Se("load",e);break;case"details":Se("toggle",e);break;case"input":Se("invalid",e),Xp(e,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Se("invalid",e);break;case"textarea":Se("invalid",e),qp(e,r.value,r.defaultValue,r.children)}i=r.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||e.textContent===""+i||r.suppressHydrationWarning===!0||J_(e.textContent,i)?(r.popover!=null&&(Se("beforetoggle",e),Se("toggle",e)),r.onScroll!=null&&Se("scroll",e),r.onScrollEnd!=null&&Se("scrollend",e),r.onClick!=null&&(e.onclick=Oi),e=!0):e=!1,e||wa(t,!0)}function Il(t){for(xn=t.return;xn;)switch(xn.tag){case 5:case 31:case 13:di=!1;return;case 27:case 3:di=!0;return;default:xn=xn.return}}function rs(t){if(t!==xn)return!1;if(!ge)return Il(t),ge=!0,!1;var e=t.tag,i;if((i=e!==3&&e!==27)&&((i=e===5)&&(i=t.type,i=!(i!=="form"&&i!=="button")||Nh(t.type,t.memoizedProps)),i=!i),i&&Ze&&wa(t),Il(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ze=_v(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ze=_v(t)}else e===27?(e=Ze,qa(t.type)?(t=Gh,Gh=null,Ze=t):Ze=e):Ze=xn?mi(t.stateNode.nextSibling):null;return!0}function gr(){Ze=xn=null,ge=!1}function nf(){var t=Ca;return t!==null&&(qn===null?qn=t:qn.push.apply(qn,t),Ca=null),t}function _o(t){Ca===null?Ca=[t]:Ca.push(t)}var af=Qt(null),_r=null,aa=null;function Da(t,e,i){ae(af,e._currentValue),e._currentValue=i}function ra(t){t._currentValue=af.current,Lt(af)}function Bl(t,e,i){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===i)break;t=t.return}}function rf(t,e,i,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var g=l.child;c=c.firstContext;t:for(;c!==null;){var E=c;c=l;for(var P=0;P<e.length;P++)if(E.context===e[P]){c.lanes|=i,E=c.alternate,E!==null&&(E.lanes|=i),Bl(c.return,i,t),r||(g=null);break t}c=E.next}}else if(l.tag===18){if(g=l.return,g===null)throw Error(s(341));g.lanes|=i,c=g.alternate,c!==null&&(c.lanes|=i),Bl(g,i,t),g=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,g=l.alternate,g!==null&&(g.lanes|=i),Bl(l.return,i,t),g=l.child,g=g!==null?g.sibling:null):g=l.child;if(g!==null)g.return=l;else for(g=l;g!==null;){if(g===t){g=null;break}if(l=g.sibling,l!==null){l.return=g.return,g=l;break}g=g.return}l=g}}function vr(t,e,i,r){t=null;for(var l=e,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var g=l.alternate;if(g===null)throw Error(s(387));if(g=g.memoizedProps,g!==null){var E=l.type;Jn(l.pendingProps.value,g.value)||(t!==null?t.push(E):t=[E])}}else if(l===We.current){if(g=l.alternate,g===null)throw Error(s(387));g.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Ds):t=[Ds])}l=l.return}return t!==null&&rf(e,t,i,r),e.flags|=262144,t!==null}function Fl(t){for(t=t.firstContext;t!==null;){if(!Jn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function xr(t){_r=t,aa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function En(t){return Nm(_r,t)}function Hl(t,e){return _r===null&&xr(t),Nm(t,e)}function Nm(t,e){var i=e._currentValue;if(e={context:e,memoizedValue:i,next:null},aa===null){if(t===null)throw Error(s(308));aa=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else aa=aa.next=e;return i}var HS=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(i,r){t.push(r)}};this.abort=function(){e.aborted=!0,t.forEach(function(i){return i()})}},GS=o.unstable_scheduleCallback,VS=o.unstable_NormalPriority,un={$$typeof:at,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function sf(){return{controller:new HS,data:new Map,refCount:0}}function vo(t){t.refCount--,t.refCount===0&&GS(VS,function(){t.controller.abort()})}function Lm(t,e){if((t.pendingLanes&4194048)!==0){var i=t.transitionTypes;for(i===null&&(i=t.transitionTypes=[]),t=0;t<e.length;t++){var r=e[t];i.indexOf(r)===-1&&i.push(r)}}}var xo=null;function XS(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var So=null,of=0,Sr=0,ss=null;function kS(t,e){if(So===null){var i=So=[];of=0,Sr=Eh(),ss={status:"pending",value:void 0,then:function(r){i.push(r)}}}return of++,e.then(Om,Om),e}function Om(){if(--of===0&&(xo=null,So!==null)){ss!==null&&(ss.status="fulfilled");var t=So;So=null,Sr=0,ss=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function qS(t,e){var i=[],r={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return t.then(function(){r.status="fulfilled",r.value=e;for(var l=0;l<i.length;l++)(0,i[l])(e)},function(l){for(r.status="rejected",r.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),r}var Pm=Et.S;Et.S=function(t,e){if(R_=k(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&kS(t,e),xo!==null)for(var i=Ts;i!==null;)Lm(i,xo),i=i.next;if(i=t.types,i!==null){for(var r=Ts;r!==null;)Lm(r,i),r=r.next;if(Sr!==0){r=xo,r===null&&(r=xo=[]);for(var l=0;l<i.length;l++){var c=i[l];r.indexOf(c)===-1&&r.push(c)}}}Pm!==null&&Pm(t,e)};var yr=Qt(null);function lf(){var t=yr.current;return t!==null?t:Ye.pooledCache}function Gl(t,e){e===null?ae(yr,yr.current):ae(yr,e.pool)}function zm(){var t=lf();return t===null?null:{parent:un._currentValue,pool:t}}var os=Error(s(460)),uf=Error(s(474)),Vl=Error(s(542)),Xl={then:function(){}};function Im(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Bm(t,e,i){switch(i=t[i],i===void 0?t.push(e):i!==e&&(e.then(Oi,Oi),e=i),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Hm(t),t===void 0&&!("reason"in e)?Error(s(600)):t;default:if(typeof e.status=="string")e.then(Oi,Oi);else{if(t=Ye,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=e,t.status="pending",t.then(function(r){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=r}},function(r){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=r}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Hm(t),t}throw Er=e,os}}function Mr(t){try{var e=t._init;return e(t._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(Er=i,os):i}}var Er=null;function Fm(){if(Er===null)throw Error(s(459));var t=Er;return Er=null,t}function Hm(t){if(t===os||t===Vl)throw Error(s(483))}var ls=null,yo=0;function kl(t){var e=yo;return yo+=1,ls===null&&(ls=[]),Bm(ls,t,e)}function Ua(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function ql(t,e){throw e.$$typeof===U?Error(s(525)):(t=Object.prototype.toString.call(e),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Gm(t){function e(j,X){if(t){var $=j.deletions;$===null?(j.deletions=[X],j.flags|=16):$.push(X)}}function i(j,X){if(!t)return null;for(;X!==null;)e(j,X),X=X.sibling;return null}function r(j){for(var X=new Map;j!==null;)j.key===null?X.set(j.index,j):X.set(j.key,j),j=j.sibling;return X}function l(j,X){return j=na(j,X),j.index=0,j.sibling=null,j}function c(j,X,$){return j.index=$,t?($=j.alternate,$!==null?($=$.index,$<X?(j.flags|=2,X):$):(j.flags|=134217730,X)):(j.flags|=1048576,X)}function g(j){return t&&j.alternate===null&&(j.flags|=134217730),j}function E(j,X,$,pt){return X===null||X.tag!==6?(X=Jc($,j.mode,pt),X.return=j,X):(X=l(X,$),X.return=j,X)}function P(j,X,$,pt){var Gt=$.type;return Gt===G?(j=rt(j,X,$.props.children,pt,$.key),Ua(j,$),j):X!==null&&(X.elementType===Gt||typeof Gt=="object"&&Gt!==null&&Gt.$$typeof===St&&Mr(Gt)===X.type)?(X=l(X,$.props),Ua(X,$),X.return=j,X):(X=Ol($.type,$.key,$.props,null,j.mode,pt),Ua(X,$),X.return=j,X)}function Z(j,X,$,pt){return X===null||X.tag!==4||X.stateNode.containerInfo!==$.containerInfo||X.stateNode.implementation!==$.implementation?(X=$c($,j.mode,pt),X.return=j,X):(X=l(X,$.children||[]),X.return=j,X)}function rt(j,X,$,pt,Gt){return X===null||X.tag!==7?(X=mr($,j.mode,pt,Gt),X.return=j,X):(X=l(X,$),X.return=j,X)}function gt(j,X,$){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=Jc(""+X,j.mode,$),X.return=j,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case A:return $=Ol(X.type,X.key,X.props,null,j.mode,$),Ua($,X),$.return=j,$;case C:return X=$c(X,j.mode,$),X.return=j,X;case St:return X=Mr(X),gt(j,X,$)}if(Rt(X)||ot(X))return X=mr(X,j.mode,$,null),X.return=j,X;if(typeof X.then=="function")return gt(j,kl(X),$);if(X.$$typeof===at)return gt(j,Hl(j,X),$);ql(j,X)}return null}function W(j,X,$,pt){var Gt=X!==null?X.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return Gt!==null?null:E(j,X,""+$,pt);if(typeof $=="object"&&$!==null){switch($.$$typeof){case A:return $.key===Gt?P(j,X,$,pt):null;case C:return $.key===Gt?Z(j,X,$,pt):null;case St:return $=Mr($),W(j,X,$,pt)}if(Rt($)||ot($))return Gt!==null?null:rt(j,X,$,pt,null);if(typeof $.then=="function")return W(j,X,kl($),pt);if($.$$typeof===at)return W(j,X,Hl(j,$),pt);ql(j,$)}return null}function et(j,X,$,pt,Gt){if(typeof pt=="string"&&pt!==""||typeof pt=="number"||typeof pt=="bigint")return j=j.get($)||null,E(X,j,""+pt,Gt);if(typeof pt=="object"&&pt!==null){switch(pt.$$typeof){case A:return j=j.get(pt.key===null?$:pt.key)||null,P(X,j,pt,Gt);case C:return j=j.get(pt.key===null?$:pt.key)||null,Z(X,j,pt,Gt);case St:return pt=Mr(pt),et(j,X,$,pt,Gt)}if(Rt(pt)||ot(pt))return j=j.get($)||null,rt(X,j,pt,Gt,null);if(typeof pt.then=="function")return et(j,X,$,kl(pt),Gt);if(pt.$$typeof===at)return et(j,X,$,Hl(X,pt),Gt);ql(X,pt)}return null}function Ut(j,X,$,pt){for(var Gt=null,Te=null,Jt=X,re=X=0,hn=null;Jt!==null&&re<$.length;re++){Jt.index>re?(hn=Jt,Jt=null):hn=Jt.sibling;var Ae=W(j,Jt,$[re],pt);if(Ae===null){Jt===null&&(Jt=hn);break}t&&Jt&&Ae.alternate===null&&e(j,Jt),X=c(Ae,X,re),Te===null?Gt=Ae:Te.sibling=Ae,Te=Ae,Jt=hn}if(re===$.length)return i(j,Jt),ge&&ia(j,re),Gt;if(Jt===null){for(;re<$.length;re++)Jt=gt(j,$[re],pt),Jt!==null&&(X=c(Jt,X,re),Te===null?Gt=Jt:Te.sibling=Jt,Te=Jt);return ge&&ia(j,re),Gt}for(Jt=r(Jt);re<$.length;re++)hn=et(Jt,j,re,$[re],pt),hn!==null&&(t&&(Ae=hn.alternate,Ae!==null&&Jt.delete(Ae.key===null?re:Ae.key)),X=c(hn,X,re),Te===null?Gt=hn:Te.sibling=hn,Te=hn);return t&&Jt.forEach(function(Ka){return e(j,Ka)}),ge&&ia(j,re),Gt}function qt(j,X,$,pt){if($==null)throw Error(s(151));for(var Gt=null,Te=null,Jt=X,re=X=0,hn=null,Ae=$.next();Jt!==null&&!Ae.done;re++,Ae=$.next()){Jt.index>re?(hn=Jt,Jt=null):hn=Jt.sibling;var Ka=W(j,Jt,Ae.value,pt);if(Ka===null){Jt===null&&(Jt=hn);break}t&&Jt&&Ka.alternate===null&&e(j,Jt),X=c(Ka,X,re),Te===null?Gt=Ka:Te.sibling=Ka,Te=Ka,Jt=hn}if(Ae.done)return i(j,Jt),ge&&ia(j,re),Gt;if(Jt===null){for(;!Ae.done;re++,Ae=$.next())Ae=gt(j,Ae.value,pt),Ae!==null&&(X=c(Ae,X,re),Te===null?Gt=Ae:Te.sibling=Ae,Te=Ae);return ge&&ia(j,re),Gt}for(Jt=r(Jt);!Ae.done;re++,Ae=$.next())Ae=et(Jt,j,re,Ae.value,pt),Ae!==null&&(t&&(hn=Ae.alternate,hn!==null&&Jt.delete(hn.key===null?re:hn.key)),X=c(Ae,X,re),Te===null?Gt=Ae:Te.sibling=Ae,Te=Ae);return t&&Jt.forEach(function(bM){return e(j,bM)}),ge&&ia(j,re),Gt}function he(j,X,$,pt){if(typeof $=="object"&&$!==null&&$.type===G&&$.key===null&&$.props.ref===void 0&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case A:t:{for(var Gt=$.key;X!==null;){if(X.key===Gt){if(Gt=$.type,Gt===G){if(X.tag===7){i(j,X.sibling),pt=l(X,$.props.children),Ua(pt,$),pt.return=j,j=pt;break t}}else if(X.elementType===Gt||typeof Gt=="object"&&Gt!==null&&Gt.$$typeof===St&&Mr(Gt)===X.type){i(j,X.sibling),pt=l(X,$.props),Ua(pt,$),pt.return=j,j=pt;break t}i(j,X);break}else e(j,X);X=X.sibling}$.type===G?(pt=mr($.props.children,j.mode,pt,$.key),Ua(pt,$),pt.return=j,j=pt):(pt=Ol($.type,$.key,$.props,null,j.mode,pt),Ua(pt,$),pt.return=j,j=pt)}return g(j);case C:t:{for(Gt=$.key;X!==null;){if(X.key===Gt)if(X.tag===4&&X.stateNode.containerInfo===$.containerInfo&&X.stateNode.implementation===$.implementation){i(j,X.sibling),pt=l(X,$.children||[]),pt.return=j,j=pt;break t}else{i(j,X);break}else e(j,X);X=X.sibling}pt=$c($,j.mode,pt),pt.return=j,j=pt}return g(j);case St:return $=Mr($),he(j,X,$,pt)}if(Rt($))return Ut(j,X,$,pt);if(ot($)){if(Gt=ot($),typeof Gt!="function")throw Error(s(150));return $=Gt.call($),qt(j,X,$,pt)}if(typeof $.then=="function")return he(j,X,kl($),pt);if($.$$typeof===at)return he(j,X,Hl(j,$),pt);ql(j,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,X!==null&&X.tag===6?(i(j,X.sibling),pt=l(X,$),pt.return=j,j=pt):(i(j,X),pt=Jc($,j.mode,pt),pt.return=j,j=pt),g(j)):i(j,X)}return function(j,X,$,pt){try{yo=0;var Gt=he(j,X,$,pt);return ls=null,Gt}catch(Jt){if(Jt===os||Jt===Vl)throw Jt;var Te=Vn(29,Jt,null,j.mode);return Te.lanes=pt,Te.return=j,Te}}}var Tr=Gm(!0),Vm=Gm(!1),Na=!1;function cf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ff(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function La(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Oa(t,e,i){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Oe&2)!==0){var l=r.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),r.pending=e,e=Ll(t),bm(t,null,i),e}return Nl(t,r,e,i),Ll(t)}function Mo(t,e,i){if(e=e.updateQueue,e!==null&&(e=e.shared,(i&4194048)!==0)){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,Q(t,i)}}function hf(t,e){var i=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var l=null,c=null;if(i=i.firstBaseUpdate,i!==null){do{var g={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};c===null?l=c=g:c=c.next=g,i=i.next}while(i!==null);c===null?l=c=e:c=c.next=e}else l=c=e;i={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=i;return}t=i.lastBaseUpdate,t===null?i.firstBaseUpdate=e:t.next=e,i.lastBaseUpdate=e}var df=!1;function Eo(){if(df){var t=ss;if(t!==null)throw t}}function To(t,e,i,r){df=!1;var l=t.updateQueue;Na=!1;var c=l.firstBaseUpdate,g=l.lastBaseUpdate,E=l.shared.pending;if(E!==null){l.shared.pending=null;var P=E,Z=P.next;P.next=null,g===null?c=Z:g.next=Z,g=P;var rt=t.alternate;rt!==null&&(rt=rt.updateQueue,E=rt.lastBaseUpdate,E!==g&&(E===null?rt.firstBaseUpdate=Z:E.next=Z,rt.lastBaseUpdate=P))}if(c!==null){var gt=l.baseState;g=0,rt=Z=P=null,E=c;do{var W=E.lane&-536870913,et=W!==E.lane;if(et?(Ee&W)===W:(r&W)===W){W!==0&&W===Sr&&(df=!0),rt!==null&&(rt=rt.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Ut=t,qt=E;W=e;var he=i;switch(qt.tag){case 1:if(Ut=qt.payload,typeof Ut=="function"){gt=Ut.call(he,gt,W);break t}gt=Ut;break t;case 3:Ut.flags=Ut.flags&-65537|128;case 0:if(Ut=qt.payload,W=typeof Ut=="function"?Ut.call(he,gt,W):Ut,W==null)break t;gt=L({},gt,W);break t;case 2:Na=!0}}W=E.callback,W!==null&&(t.flags|=64,et&&(t.flags|=8192),et=l.callbacks,et===null?l.callbacks=[W]:et.push(W))}else et={lane:W,tag:E.tag,payload:E.payload,callback:E.callback,next:null},rt===null?(Z=rt=et,P=gt):rt=rt.next=et,g|=W;if(E=E.next,E===null){if(E=l.shared.pending,E===null)break;et=E,E=et.next,et.next=null,l.lastBaseUpdate=et,l.shared.pending=null}}while(!0);rt===null&&(P=gt),l.baseState=P,l.firstBaseUpdate=Z,l.lastBaseUpdate=rt,c===null&&(l.shared.lanes=0),Ga|=g,t.lanes=g,t.memoizedState=gt}}function Xm(t,e){if(typeof t!="function")throw Error(s(191,t));t.call(e)}function km(t,e){var i=t.callbacks;if(i!==null)for(t.callbacks=null,t=0;t<i.length;t++)Xm(i[t],e)}var Pa=Qt(null),Yl=Qt(0);function qm(t,e){t=ca,ae(Yl,t),ae(Pa,e),ca=t|e.baseLanes}function pf(){ae(Yl,ca),ae(Pa,Pa.current)}function mf(){ca=Yl.current,Lt(Pa),Lt(Yl)}var Tn=Qt(null),Nn=null;function za(t){var e=t.alternate;ae(bn,bn.current&1),ae(Tn,t),Nn===null&&(e===null||Pa.current!==null||e.memoizedState!==null)&&(Nn=t)}function gf(t){ae(bn,bn.current),ae(Tn,t),Nn===null&&(Nn=t)}function Ym(t){t.tag===22?(ae(bn,bn.current),ae(Tn,t),Nn===null&&(Nn=t)):Ia()}function Ia(){ae(bn,bn.current),ae(Tn,Tn.current)}function $n(t){Lt(Tn),Nn===t&&(Nn=null),Lt(bn)}var bn=Qt(0);function bo(t,e){ae(Tn,Tn.current),ae(bn,e)}function _f(t){Lt(bn),Lt(Tn),Nn===t&&(Nn=null)}function Wl(t){for(var e=t;e!==null;){if(e.tag===13){var i=e.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||Fh(i)||Hh(i)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var sa=0,fe=null,Xe=null,cn=null,jl=!1,us=!1,br=!1,Zl=0,Ao=0,cs=null,YS=0;function nn(){throw Error(s(321))}function vf(t,e){if(e===null)return!1;for(var i=0;i<e.length&&i<t.length;i++)if(!Jn(t[i],e[i]))return!1;return!0}function xf(t,e,i,r,l,c){return sa=c,fe=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Et.H=t===null||t.memoizedState===null?wg:Dg,br=!1,c=i(r,l),br=!1,us&&(c=jm(e,i,r,l)),Wm(t),c}function Wm(t){Et.H=nu;var e=Xe!==null&&Xe.next!==null;if(sa=0,cn=Xe=fe=null,jl=!1,Ao=0,cs=null,e)throw Error(s(300));t===null||fn||(t=t.dependencies,t!==null&&Fl(t)&&(fn=!0))}function jm(t,e,i,r){fe=t;var l=0;do{if(us&&(cs=null),Ao=0,us=!1,25<=l)throw Error(s(301));if(l+=1,cn=Xe=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Et.H=ty,c=e(i,r)}while(us);return c}function WS(){var t=Et.H,e=t.useState()[0];return e=typeof e.then=="function"?Ro(e):e,t=t.useState()[0],(Xe!==null?Xe.memoizedState:null)!==t&&(fe.flags|=1024),e}function Sf(){var t=Zl!==0;return Zl=0,t}function yf(t,e,i){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i}function Mf(t){if(jl){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}jl=!1}sa=0,cn=Xe=fe=null,us=!1,Ao=Zl=0,cs=null}function In(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?fe.memoizedState=cn=t:cn=cn.next=t,cn}function rn(){if(Xe===null){var t=fe.alternate;t=t!==null?t.memoizedState:null}else t=Xe.next;var e=cn===null?fe.memoizedState:cn.next;if(e!==null)cn=e,Xe=t;else{if(t===null)throw fe.alternate===null?Error(s(467)):Error(s(310));Xe=t,t={memoizedState:Xe.memoizedState,baseState:Xe.baseState,baseQueue:Xe.baseQueue,queue:Xe.queue,next:null},cn===null?fe.memoizedState=cn=t:cn=cn.next=t}return cn}function Kl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ro(t){var e=Ao;return Ao+=1,cs===null&&(cs=[]),t=Bm(cs,t,e),e=fe,(cn===null?e.memoizedState:cn.next)===null&&(e=e.alternate,Et.H=e===null||e.memoizedState===null?wg:Dg),t}function Ql(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Ro(t);if(t.$$typeof===ht)return;if(t.$$typeof===at)return En(t)}throw Error(s(438,String(t)))}function Ef(t){var e=null,i=fe.updateQueue;if(i!==null&&(e=i.memoCache),e==null){var r=fe.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(e={data:r.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),i===null&&(i=Kl(),fe.updateQueue=i),i.memoCache=e,i=e.data[e.index],i===void 0)for(i=e.data[e.index]=Array(t),r=0;r<t;r++)i[r]=ye;return e.index++,i}function oa(t,e){return typeof e=="function"?e(t):e}function Jl(t){var e=rn();return Tf(e,Xe,t)}function Tf(t,e,i){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=i;var l=t.baseQueue,c=r.pending;if(c!==null){if(l!==null){var g=l.next;l.next=c.next,c.next=g}e.baseQueue=l=c,r.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{e=l.next;var E=g=null,P=null,Z=e,rt=!1;do{var gt=Z.lane&-536870913;if(gt!==Z.lane?(Ee&gt)===gt:(sa&gt)===gt){var W=Z.revertLane;if(W===0)P!==null&&(P=P.next={lane:0,revertLane:0,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null}),gt===Sr&&(rt=!0);else if((sa&W)===W){Z=Z.next,W===Sr&&(rt=!0);continue}else gt={lane:0,revertLane:Z.revertLane,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},P===null?(E=P=gt,g=c):P=P.next=gt,fe.lanes|=W,Ga|=W;gt=Z.action,br&&i(c,gt),c=Z.hasEagerState?Z.eagerState:i(c,gt)}else W={lane:gt,revertLane:Z.revertLane,gesture:Z.gesture,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},P===null?(E=P=W,g=c):P=P.next=W,fe.lanes|=gt,Ga|=gt;Z=Z.next}while(Z!==null&&Z!==e);if(P===null?g=c:P.next=E,!Jn(c,t.memoizedState)&&(fn=!0,rt&&(i=ss,i!==null)))throw i;t.memoizedState=c,t.baseState=g,t.baseQueue=P,r.lastRenderedState=c}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function bf(t){var e=rn(),i=e.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=t;var r=i.dispatch,l=i.pending,c=e.memoizedState;if(l!==null){i.pending=null;var g=l=l.next;do c=t(c,g.action),g=g.next;while(g!==l);Jn(c,e.memoizedState)||(fn=!0),e.memoizedState=c,e.baseQueue===null&&(e.baseState=c),i.lastRenderedState=c}return[c,r]}function Zm(t,e,i){var r=fe,l=rn(),c=ge;if(c){if(i===void 0)throw Error(s(407));i=i()}else i=e();var g=!Jn((Xe||l).memoizedState,i);if(g&&(l.memoizedState=i,fn=!0),l=l.queue,Cf(Jm.bind(null,r,l,t),[t]),t=l.getSnapshot!==e||g||cn!==null&&(cn.memoizedState.tag&1)!==0,fs(t?9:8,{destroy:void 0},Qm.bind(null,r,l,i,e),null),t){if(r.flags|=2048,Ye===null)throw Error(s(349));c||(sa&127)!==0||Km(r,e,i)}return i}function Km(t,e,i){t.flags|=16384,t={getSnapshot:e,value:i},e=fe.updateQueue,e===null?(e=Kl(),fe.updateQueue=e,e.stores=[t]):(i=e.stores,i===null?e.stores=[t]:i.push(t))}function Qm(t,e,i,r){e.value=i,e.getSnapshot=r,$m(e)&&tg(t)}function Jm(t,e,i){return i(function(){$m(e)&&tg(t)})}function $m(t){var e=t.getSnapshot;t=t.value;try{var i=e();return!Jn(t,i)}catch{return!0}}function tg(t){var e=pr(t,2);e!==null&&Yn(e,t,2)}function Af(t){var e=In();if(typeof t=="function"){var i=t;if(t=i(),br){pn(!0);try{i()}finally{pn(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:t},e}function eg(t,e,i,r){return t.baseState=i,Tf(t,Xe,typeof r=="function"?r:oa)}function jS(t,e,i,r,l){if(eu(t))throw Error(s(485));if(t=e.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){c.listeners.push(g)}};Et.T!==null?i(!0):c.isTransition=!1,r(c),i=e.pending,i===null?(c.next=e.pending=c,ng(e,c)):(c.next=i.next,e.pending=i.next=c)}}function ng(t,e){var i=e.action,r=e.payload,l=t.state;if(e.isTransition){var c=Et.T,g={};g.types=c!==null?c.types:null,Et.T=g;try{var E=i(l,r),P=Et.S;P!==null&&P(g,E),ig(t,e,E)}catch(Z){Rf(t,e,Z)}finally{c!==null&&g.types!==null&&(c.types=g.types),Et.T=c}}else try{c=i(l,r),ig(t,e,c)}catch(Z){Rf(t,e,Z)}}function ig(t,e,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(r){ag(t,e,r)},function(r){return Rf(t,e,r)}):ag(t,e,i)}function ag(t,e,i){e.status="fulfilled",e.value=i,rg(e),t.state=i,e=t.pending,e!==null&&(i=e.next,i===e?t.pending=null:(i=i.next,e.next=i,ng(t,i)))}function Rf(t,e,i){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do e.status="rejected",e.reason=i,rg(e),e=e.next;while(e!==r)}t.action=null}function rg(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function sg(t,e){return e}function og(t,e){if(ge){var i=Ye.formState;if(i!==null){t:{var r=fe;if(ge){if(Ze){e:{for(var l=Ze,c=di;l.nodeType!==8;){if(!c){l=null;break e}if(l=mi(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){Ze=mi(l.nextSibling),r=l.data==="F!";break t}}wa(r)}r=!1}r&&(e=i[0])}}return i=In(),i.memoizedState=i.baseState=e,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:sg,lastRenderedState:e},i.queue=r,i=Ag.bind(null,fe,r),r.dispatch=i,r=Af(!1),c=Lf.bind(null,fe,!1,r.queue),r=In(),l={state:e,dispatch:null,action:t,pending:null},r.queue=l,i=jS.bind(null,fe,l,c,i),l.dispatch=i,r.memoizedState=t,[e,i,!1]}function lg(t){var e=rn();return ug(e,Xe,t)}function ug(t,e,i){if(e=Tf(t,e,sg)[0],t=Jl(oa)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var r=Ro(e)}catch(g){throw g===os?Vl:g}else r=e;e=rn();var l=e.queue,c=l.dispatch;return i!==e.memoizedState&&(fe.flags|=2048,fs(9,{destroy:void 0},ZS.bind(null,l,i),null)),[r,c,t]}function ZS(t,e){t.action=e}function cg(t){var e=rn(),i=Xe;if(i!==null)return ug(e,i,t);rn(),e=e.memoizedState,i=rn();var r=i.queue.dispatch;return i.memoizedState=t,[e,r,!1]}function fs(t,e,i,r){return t={tag:t,create:i,deps:r,inst:e,next:null},e=fe.updateQueue,e===null&&(e=Kl(),fe.updateQueue=e),i=e.lastEffect,i===null?e.lastEffect=t.next=t:(r=i.next,i.next=t,t.next=r,e.lastEffect=t),t}function fg(){return rn().memoizedState}function $l(t,e,i,r){var l=In();fe.flags|=t,l.memoizedState=fs(1|e,{destroy:void 0},i,r===void 0?null:r)}function tu(t,e,i,r){var l=rn();r=r===void 0?null:r;var c=l.memoizedState.inst;Xe!==null&&r!==null&&vf(r,Xe.memoizedState.deps)?l.memoizedState=fs(e,c,i,r):(fe.flags|=t,l.memoizedState=fs(1|e,c,i,r))}function hg(t,e){$l(8390656,8,t,e)}function Cf(t,e){tu(2048,8,t,e)}function KS(t){fe.flags|=4;var e=fe.updateQueue;if(e===null)e=Kl(),fe.updateQueue=e,e.events=[t];else{var i=e.events;i===null?e.events=[t]:i.push(t)}}function dg(t){var e=rn().memoizedState;return KS({ref:e,nextImpl:t}),function(){if((Oe&2)!==0)throw Error(s(440));return e.impl.apply(void 0,arguments)}}function pg(t,e){return tu(4,2,t,e)}function mg(t,e){return tu(4,4,t,e)}function gg(t,e){if(typeof e=="function"){t=t();var i=e(t);return function(){typeof i=="function"?i():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function _g(t,e,i){i=i!=null?i.concat([t]):null,tu(4,4,gg.bind(null,e,t),i)}function wf(){}function vg(t,e){var i=rn();e=e===void 0?null:e;var r=i.memoizedState;return e!==null&&vf(e,r[1])?r[0]:(i.memoizedState=[t,e],t)}function xg(t,e){var i=rn();e=e===void 0?null:e;var r=i.memoizedState;if(e!==null&&vf(e,r[1]))return r[0];if(r=t(),br){pn(!0);try{t()}finally{pn(!1)}}return i.memoizedState=[r,e],r}function Df(t,e,i){return i===void 0||(sa&1073741824)!==0&&(Ee&261930)===0?t.memoizedState=e:(t.memoizedState=i,t=w_(),fe.lanes|=t,Ga|=t,i)}function Sg(t,e,i,r){return Jn(i,e)?i:Pa.current!==null?(t=Df(t,i,r),Jn(t,e)||(fn=!0),t):(sa&106)===0||(sa&1073741824)!==0&&(Ee&261930)===0?(fn=!0,t.memoizedState=i):(t=w_(),fe.lanes|=t,Ga|=t,e)}function yg(t,e,i,r,l){var c=Yt.p;Yt.p=c!==0&&8>c?c:8;var g=Et.T,E={};E.types=g!==null?g.types:null,Et.T=E,Lf(t,!1,e,i);try{var P=l(),Z=Et.S;if(Z!==null&&Z(E,P),P!==null&&typeof P=="object"&&typeof P.then=="function"){var rt=qS(P,r);Co(t,e,rt,ii(t))}else Co(t,e,r,ii(t))}catch(gt){Co(t,e,{then:function(){},status:"rejected",reason:gt},ii())}finally{Yt.p=c,g!==null&&E.types!==null&&(g.types=E.types),Et.T=g}}function QS(){}function Uf(t,e,i,r){if(t.tag!==5)throw Error(s(476));var l=Mg(t).queue;yg(t,l,e,B,i===null?QS:function(){return Eg(t),i(r)})}function Mg(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:B,baseState:B,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:B},next:null};var i={};return e.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:i},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Eg(t){var e=Mg(t);e.next===null&&(e=t.alternate.memoizedState),Co(t,e.next.queue,{},ii())}function Nf(){return En(Ds)}function Tg(){return rn().memoizedState}function bg(){return rn().memoizedState}function JS(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var i=ii();t=La(i);var r=Oa(e,t,i);r!==null&&(Yn(r,e,i),Mo(r,e,i)),e={cache:sf()},t.payload=e;return}e=e.return}}function $S(t,e,i){var r=ii();i={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},eu(t)?Rg(e,i):(i=Kc(t,e,i,r),i!==null&&(Yn(i,t,r),Cg(i,e,r)))}function Ag(t,e,i){var r=ii();Co(t,e,i,r)}function Co(t,e,i,r){var l={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(eu(t))Rg(e,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=e.lastRenderedReducer,c!==null))try{var g=e.lastRenderedState,E=c(g,i);if(l.hasEagerState=!0,l.eagerState=E,Jn(E,g))return Nl(t,e,l,0),Ye===null&&Ul(),!1}catch{}if(i=Kc(t,e,l,r),i!==null)return Yn(i,t,r),Cg(i,e,r),!0}return!1}function Lf(t,e,i,r){if(r={lane:2,revertLane:Eh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},eu(t)){if(e)throw Error(s(479))}else e=Kc(t,i,r,2),e!==null&&Yn(e,t,2)}function eu(t){var e=t.alternate;return t===fe||e!==null&&e===fe}function Rg(t,e){us=jl=!0;var i=t.pending;i===null?e.next=e:(e.next=i.next,i.next=e),t.pending=e}function Cg(t,e,i){if((i&4194048)!==0){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,Q(t,i)}}var nu={readContext:En,use:Ql,useCallback:nn,useContext:nn,useEffect:nn,useImperativeHandle:nn,useLayoutEffect:nn,useInsertionEffect:nn,useMemo:nn,useReducer:nn,useRef:nn,useState:nn,useDebugValue:nn,useDeferredValue:nn,useTransition:nn,useSyncExternalStore:nn,useId:nn,useHostTransitionStatus:nn,useFormState:nn,useActionState:nn,useOptimistic:nn,useMemoCache:nn,useCacheRefresh:nn,useEffectEvent:nn},wg={readContext:En,use:Ql,useCallback:function(t,e){return In().memoizedState=[t,e===void 0?null:e],t},useContext:En,useEffect:hg,useImperativeHandle:function(t,e,i){i=i!=null?i.concat([t]):null,$l(4194308,4,gg.bind(null,e,t),i)},useLayoutEffect:function(t,e){return $l(4194308,4,t,e)},useInsertionEffect:function(t,e){$l(4,2,t,e)},useMemo:function(t,e){var i=In();e=e===void 0?null:e;var r=t();if(br){pn(!0);try{t()}finally{pn(!1)}}return i.memoizedState=[r,e],r},useReducer:function(t,e,i){var r=In();if(i!==void 0){var l=i(e);if(br){pn(!0);try{i(e)}finally{pn(!1)}}}else l=e;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=$S.bind(null,fe,t),[r.memoizedState,t]},useRef:function(t){var e=In();return t={current:t},e.memoizedState=t},useState:function(t){t=Af(t);var e=t.queue,i=Ag.bind(null,fe,e);return e.dispatch=i,[t.memoizedState,i]},useDebugValue:wf,useDeferredValue:function(t,e){var i=In();return Df(i,t,e)},useTransition:function(){var t=Af(!1);return t=yg.bind(null,fe,t.queue,!0,!1),In().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,i){var r=fe,l=In();if(ge){if(i===void 0)throw Error(s(407));i=i()}else{if(i=e(),Ye===null)throw Error(s(349));(Ee&127)!==0||Km(r,e,i)}l.memoizedState=i;var c={value:i,getSnapshot:e};return l.queue=c,hg(Jm.bind(null,r,c,t),[t]),r.flags|=2048,fs(9,{destroy:void 0},Qm.bind(null,r,c,i,e),null),i},useId:function(){var t=In(),e=Ye.identifierPrefix;if(ge){var i=zi,r=Pi;i=(r&~(1<<32-Dn(r)-1)).toString(32)+i,e="_"+e+"R_"+i,i=Zl++,0<i&&(e+="H"+i.toString(32)),e+="_"}else i=YS++,e="_"+e+"r_"+i.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Nf,useFormState:og,useActionState:og,useOptimistic:function(t){var e=In();e.memoizedState=e.baseState=t;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=i,e=Lf.bind(null,fe,!0,i),i.dispatch=e,[t,e]},useMemoCache:Ef,useCacheRefresh:function(){return In().memoizedState=JS.bind(null,fe)},useEffectEvent:function(t){var e=In(),i={impl:t};return e.memoizedState=i,function(){if((Oe&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}},Dg={readContext:En,use:Ql,useCallback:vg,useContext:En,useEffect:Cf,useImperativeHandle:_g,useInsertionEffect:pg,useLayoutEffect:mg,useMemo:xg,useReducer:Jl,useRef:fg,useState:function(){return Jl(oa)},useDebugValue:wf,useDeferredValue:function(t,e){var i=rn();return Sg(i,Xe.memoizedState,t,e)},useTransition:function(){var t=Jl(oa)[0],e=rn().memoizedState;return[typeof t=="boolean"?t:Ro(t),e]},useSyncExternalStore:Zm,useId:Tg,useHostTransitionStatus:Nf,useFormState:lg,useActionState:lg,useOptimistic:function(t,e){var i=rn();return eg(i,Xe,t,e)},useMemoCache:Ef,useCacheRefresh:bg,useEffectEvent:dg},ty={readContext:En,use:Ql,useCallback:vg,useContext:En,useEffect:Cf,useImperativeHandle:_g,useInsertionEffect:pg,useLayoutEffect:mg,useMemo:xg,useReducer:bf,useRef:fg,useState:function(){return bf(oa)},useDebugValue:wf,useDeferredValue:function(t,e){var i=rn();return Xe===null?Df(i,t,e):Sg(i,Xe.memoizedState,t,e)},useTransition:function(){var t=bf(oa)[0],e=rn().memoizedState;return[typeof t=="boolean"?t:Ro(t),e]},useSyncExternalStore:Zm,useId:Tg,useHostTransitionStatus:Nf,useFormState:cg,useActionState:cg,useOptimistic:function(t,e){var i=rn();return Xe!==null?eg(i,Xe,t,e):(i.baseState=t,[t,i.queue.dispatch])},useMemoCache:Ef,useCacheRefresh:bg,useEffectEvent:dg};function Of(t,e,i,r){e=t.memoizedState,i=i(r,e),i=i==null?e:L({},e,i),t.memoizedState=i,t.lanes===0&&(t.updateQueue.baseState=i)}var Pf={enqueueSetState:function(t,e,i){t=t._reactInternals;var r=ii(),l=La(r);l.payload=e,i!=null&&(l.callback=i),e=Oa(t,l,r),e!==null&&(Yn(e,t,r),Mo(e,t,r))},enqueueReplaceState:function(t,e,i){t=t._reactInternals;var r=ii(),l=La(r);l.tag=1,l.payload=e,i!=null&&(l.callback=i),e=Oa(t,l,r),e!==null&&(Yn(e,t,r),Mo(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var i=ii(),r=La(i);r.tag=2,e!=null&&(r.callback=e),e=Oa(t,r,i),e!==null&&(Yn(e,t,i),Mo(e,t,i))}};function Ug(t,e,i,r,l,c,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,g):e.prototype&&e.prototype.isPureReactComponent?!po(i,r)||!po(l,c):!0}function Ng(t,e,i,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(i,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(i,r),e.state!==t&&Pf.enqueueReplaceState(e,e.state,null)}function Ar(t,e){var i=e;if("ref"in e){i={};for(var r in e)r!=="ref"&&(i[r]=e[r])}if(t=t.defaultProps){i===e&&(i=L({},i));for(var l in t)i[l]===void 0&&(i[l]=t[l])}return i}function Lg(t){Dl(t)}function Og(t){console.error(t)}function Pg(t){Dl(t)}function iu(t,e){try{var i=t.onUncaughtError;i(e.value,{componentStack:e.stack})}catch(r){setTimeout(function(){throw r})}}function zg(t,e,i){try{var r=t.onCaughtError;r(i.value,{componentStack:i.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function zf(t,e,i){return i=La(i),i.tag=3,i.payload={element:null},i.callback=function(){iu(t,e)},i}function Ig(t){return t=La(t),t.tag=3,t}function Bg(t,e,i,r){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var c=r.value;t.payload=function(){return l(c)},t.callback=function(){zg(e,i,r)}}var g=i.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){zg(e,i,r),typeof l!="function"&&(Va===null?Va=new Set([this]):Va.add(this));var E=r.stack;this.componentDidCatch(r.value,{componentStack:E!==null?E:""})})}function ey(t,e,i,r,l){if(i.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(e=i.alternate,e!==null&&vr(e,i,l,!0),i=Tn.current,i!==null){switch(i.tag){case 31:case 13:case 19:return Nn===null?Tu():i.alternate===null&&an===0&&(an=3),i.flags&=-257,i.flags|=65536,i.lanes=l,r===Xl?i.flags|=16384:(e=i.updateQueue,e===null?i.updateQueue=new Set([r]):e.add(r),Sh(t,r,l)),!1;case 22:return i.flags|=65536,r===Xl?i.flags|=16384:(e=i.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=e):(i=e.retryQueue,i===null?e.retryQueue=new Set([r]):i.add(r)),Sh(t,r,l)),!1}throw Error(s(435,i.tag))}return Sh(t,r,l),Tu(),!1}if(ge)return e=Tn.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,r!==ef&&(t=Error(s(422),{cause:r}),_o(ci(t,i)))):(r!==ef&&(e=Error(s(423),{cause:r}),_o(ci(e,i))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=ci(r,i),l=zf(t.stateNode,r,l),hf(t,l),an!==4&&(an=2)),!1;var c=Error(s(520),{cause:r});if(c=ci(c,i),zo===null?zo=[c]:zo.push(c),an!==4&&(an=2),e===null)return!0;r=ci(r,i),i=e;do{switch(i.tag){case 3:return i.flags|=65536,t=l&-l,i.lanes|=t,t=zf(i.stateNode,r,t),hf(i,t),!1;case 1:if(e=i.type,c=i.stateNode,(i.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(Va===null||!Va.has(c))))return i.flags|=65536,l&=-l,i.lanes|=l,l=Ig(l),Bg(l,t,i,r),hf(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var If=Error(s(461)),fn=!1;function gn(t,e,i,r){e.child=t===null?Vm(e,null,i,r):Tr(e,t.child,i,r)}function Fg(t,e,i,r,l){i=i.render;var c=e.ref;if("ref"in r){var g={};for(var E in r)E!=="ref"&&(g[E]=r[E])}else g=r;return xr(e),r=xf(t,e,i,g,c,l),E=Sf(),t!==null&&!fn?(yf(t,e,l),la(t,e,l)):(ge&&E&&zl(e),e.flags|=1,gn(t,e,r,l),e.child)}function Hg(t,e,i,r,l){if(t===null){var c=i.type;return typeof c=="function"&&!Qc(c)&&c.defaultProps===void 0&&i.compare===null?(e.tag=15,e.type=c,Gg(t,e,c,r,l)):(t=Ol(i.type,null,r,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t)}if(c=t.child,!qf(t,l)){var g=c.memoizedProps;if(i=i.compare,i=i!==null?i:po,i(g,r)&&t.ref===e.ref)return la(t,e,l)}return e.flags|=1,t=na(c,r),t.ref=e.ref,t.return=e,e.child=t}function Gg(t,e,i,r,l){if(t!==null){var c=t.memoizedProps;if(po(c,r)&&t.ref===e.ref)if(fn=!1,e.pendingProps=r=c,qf(t,l))(t.flags&131072)!==0&&(fn=!0);else return e.lanes=t.lanes,la(t,e,l)}return Bf(t,e,i,r,l)}function Vg(t,e,i,r){var l=r.children,c=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((e.flags&128)!==0){if(c=c!==null?c.baseLanes|i:i,t!==null){for(r=e.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~c}else r=0,e.child=null;return Xg(t,e,c,i,r)}if((i&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Gl(e,c!==null?c.cachePool:null),c!==null?qm(e,c):pf(),Ym(e);else return r=e.lanes=536870912,Xg(t,e,c!==null?c.baseLanes|i:i,i,r)}else c!==null?(Gl(e,c.cachePool),qm(e,c),Ia(),e.memoizedState=null):(t!==null&&Gl(e,null),pf(),Ia());return gn(t,e,l,i),e.child}function wo(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Xg(t,e,i,r,l){var c=lf();return c=c===null?null:{parent:un._currentValue,pool:c},e.memoizedState={baseLanes:i,cachePool:c},t!==null&&Gl(e,null),pf(),Ym(e),t!==null&&vr(t,e,r,!0),e.childLanes=l,null}function au(t,e){return e=ru({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function kg(t,e,i){return Tr(e,t.child,null,i),t=au(e,e.pendingProps),t.flags|=2,$n(e),e.memoizedState=null,t}function ny(t,e,i){var r=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(ge){if(r.mode==="hidden")return t=au(e,r),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},wo(null,t);if(gf(e),(t=Ze)?(t=gv(t,di),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ra!==null?{id:Pi,overflow:zi}:null,retryLane:536870912,hydrationErrors:null},i=Rm(t),i.return=e,e.child=i,xn=e,Ze=null)):t=null,t===null)throw wa(e);return e.lanes=536870912,null}return au(e,r)}var c=t.memoizedState;if(c!==null){var g=c.dehydrated;if(gf(e),l)if(e.flags&256)e.flags&=-257,e=kg(t,e,i);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(s(558));else if(fn||vr(t,e,i,!1),l=(i&t.childLanes)!==0,fn||l){if(Pa.current===null){if(r=Ye,r!==null&&(g=ct(r,i),g!==0&&g!==c.retryLane))throw c.retryLane=g,pr(t,g),Yn(r,t,g),If;Tu()}e=kg(t,e,i)}else t=c.treeContext,Ze=mi(g.nextSibling),xn=e,ge=!0,Ca=null,di=!1,t!==null&&Dm(e,t),e=au(e,r),e.flags|=134221824;return e}return t=na(t.child,{mode:r.mode,children:r.children}),t.ref=e.ref,e.child=t,t.return=e,t}function hs(t,e){var i=e.ref;if(i===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(s(284));(t===null||t.ref!==i)&&(e.flags|=4194816)}}function Bf(t,e,i,r,l){return xr(e),i=xf(t,e,i,r,void 0,l),r=Sf(),t!==null&&!fn?(yf(t,e,l),la(t,e,l)):(ge&&r&&zl(e),e.flags|=1,gn(t,e,i,l),e.child)}function qg(t,e,i,r,l,c){return xr(e),e.updateQueue=null,i=jm(e,r,i,l),Wm(t),r=Sf(),t!==null&&!fn?(yf(t,e,c),la(t,e,c)):(ge&&r&&zl(e),e.flags|=1,gn(t,e,i,c),e.child)}function Yg(t,e,i,r,l){if(xr(e),e.stateNode===null){var c=ns,g=i.contextType;typeof g=="object"&&g!==null&&(c=En(g)),c=new i(r,c),e.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Pf,e.stateNode=c,c._reactInternals=e,c=e.stateNode,c.props=r,c.state=e.memoizedState,c.refs={},cf(e),g=i.contextType,c.context=typeof g=="object"&&g!==null?En(g):ns,c.state=e.memoizedState,g=i.getDerivedStateFromProps,typeof g=="function"&&(Of(e,i,g,r),c.state=e.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(g=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),g!==c.state&&Pf.enqueueReplaceState(c,c.state,null),To(e,r,c,l),Eo(),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!0}else if(t===null){c=e.stateNode;var E=e.memoizedProps,P=Ar(i,E);c.props=P;var Z=c.context,rt=i.contextType;g=ns,typeof rt=="object"&&rt!==null&&(g=En(rt));var gt=i.getDerivedStateFromProps;rt=typeof gt=="function"||typeof c.getSnapshotBeforeUpdate=="function",E=e.pendingProps!==E,rt||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(E||Z!==g)&&Ng(e,c,r,g),Na=!1;var W=e.memoizedState;c.state=W,To(e,r,c,l),Eo(),Z=e.memoizedState,E||W!==Z||Na?(typeof gt=="function"&&(Of(e,i,gt,r),Z=e.memoizedState),(P=Na||Ug(e,i,P,r,W,Z,g))?(rt||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(e.flags|=4194308)):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=Z),c.props=r,c.state=Z,c.context=g,r=P):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{c=e.stateNode,ff(t,e),g=e.memoizedProps,rt=Ar(i,g),c.props=rt,gt=e.pendingProps,W=c.context,Z=i.contextType,P=ns,typeof Z=="object"&&Z!==null&&(P=En(Z)),E=i.getDerivedStateFromProps,(Z=typeof E=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(g!==gt||W!==P)&&Ng(e,c,r,P),Na=!1,W=e.memoizedState,c.state=W,To(e,r,c,l),Eo();var et=e.memoizedState;g!==gt||W!==et||Na||t!==null&&t.dependencies!==null&&Fl(t.dependencies)?(typeof E=="function"&&(Of(e,i,E,r),et=e.memoizedState),(rt=Na||Ug(e,i,rt,r,W,et,P)||t!==null&&t.dependencies!==null&&Fl(t.dependencies))?(Z||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,et,P),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,et,P)),typeof c.componentDidUpdate=="function"&&(e.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=et),c.props=r,c.state=et,c.context=P,r=rt):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(e.flags|=1024),r=!1)}return c=r,hs(t,e),r=(e.flags&128)!==0,c||r?(c=e.stateNode,i=r&&typeof i.getDerivedStateFromError!="function"?null:c.render(),e.flags|=1,t!==null&&r?(e.child=Tr(e,t.child,null,l),e.child=Tr(e,null,i,l)):gn(t,e,i,l),e.memoizedState=c.state,t=e.child):t=la(t,e,l),t}function Wg(t,e,i,r){return gr(),e.flags|=256,gn(t,e,i,r),e.child}var Ff={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Hf(t){return{baseLanes:t,cachePool:zm()}}function Gf(t,e,i){return t=t!==null?t.childLanes&~i:0,e&&(t|=ni),t}function jg(t,e,i){var r=e.pendingProps,l=!1,c=(e.flags&128)!==0,g;if((g=c)||(g=t!==null&&t.memoizedState===null?!1:(bn.current&2)!==0),g&&(l=!0,e.flags&=-129),g=(e.flags&32)!==0,e.flags&=-33,t===null){if(ge){if(l?za(e):Ia(),(t=Ze)?(t=gv(t,di),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ra!==null?{id:Pi,overflow:zi}:null,retryLane:536870912,hydrationErrors:null},i=Rm(t),i.return=e,e.child=i,xn=e,Ze=null)):t=null,t===null)throw wa(e);return Hh(t)?e.lanes=32:e.lanes=536870912,null}return c=r.children,r=r.fallback,l?(Ia(),l=e.mode,c=ru({mode:"hidden",children:c},l),r=mr(r,l,i,null),c.return=e,r.return=e,c.sibling=r,e.child=c,r=e.child,r.memoizedState=Hf(i),r.childLanes=Gf(t,g,i),e.memoizedState=Ff,wo(null,r)):(za(e),Vf(e,c))}var E=t.memoizedState;if(E!==null){var P=E.dehydrated;if(P!==null)return iy(t,e,c,g,r,P,E,i)}return l?(Ia(),l=r.fallback,c=e.mode,E=t.child,P=E.sibling,r=na(E,{mode:"hidden",children:r.children}),r.subtreeFlags=E.subtreeFlags&1206910976,P!==null?l=na(P,l):(l=mr(l,c,i,null),l.flags|=2),l.return=e,r.return=e,r.sibling=l,e.child=r,wo(null,r),r=e.child,l=t.child.memoizedState,l===null?l=Hf(i):(c=l.cachePool,c!==null?(E=un._currentValue,c=c.parent!==E?{parent:E,pool:E}:c):c=zm(),l={baseLanes:l.baseLanes|i,cachePool:c}),r.memoizedState=l,r.childLanes=Gf(t,g,i),e.memoizedState=Ff,wo(t.child,r)):(za(e),i=t.child,t=i.sibling,i=na(i,{mode:"visible",children:r.children}),i.return=e,i.sibling=null,t!==null&&(g=e.deletions,g===null?(e.deletions=[t],e.flags|=16):g.push(t)),e.child=i,e.memoizedState=null,i)}function Vf(t,e){return e=ru({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function ru(t,e){return t=Vn(22,t,null,e),t.lanes=0,t}function su(t,e,i){return Tr(e,t.child,null,i),t=Vf(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function iy(t,e,i,r,l,c,g,E){if(i)return e.flags&256?(za(e),e.flags&=-257,su(t,e,E)):e.memoizedState!==null?(Ia(),e.child=t.child,e.flags|=128,null):(Ia(),c=l.fallback,g=e.mode,l=ru({mode:"visible",children:l.children},g),c=mr(c,g,E,null),c.flags|=2,l.return=e,c.return=e,l.sibling=c,e.child=l,Tr(e,t.child,null,E),l=e.child,l.memoizedState=Hf(E),l.childLanes=Gf(t,r,E),e.memoizedState=Ff,wo(null,l));if(za(e),Hh(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var P=r.dgst;return r=P,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,_o({value:l,source:null,stack:null})),su(t,e,E)}if(fn||vr(t,e,E,!1),r=(E&t.childLanes)!==0,fn||r){if(Pa.current!==null)return su(t,e,E);if(r=Ye,r!==null&&(l=ct(r,E),l!==0&&l!==g.retryLane))throw g.retryLane=l,pr(t,l),Yn(r,t,l),If;return Fh(c)||Tu(),su(t,e,E)}return Fh(c)?(e.flags|=192,e.child=t.child,null):(t=g.treeContext,Ze=mi(c.nextSibling),xn=e,ge=!0,Ca=null,di=!1,t!==null&&Dm(e,t),e=Vf(e,l.children),e.flags|=134221824,e)}function Zg(t,e,i){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),Bl(t.return,e,i)}function Kg(t){for(var e=null;t!==null;){var i=t.alternate;i!==null&&Wl(i)===null&&(e=t),t=t.sibling}return e}function ou(t,e,i,r,l,c){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:l,treeForkCount:c}:(g.isBackwards=e,g.rendering=null,g.renderingStartTime=0,g.last=r,g.tail=i,g.tailMode=l,g.treeForkCount=c)}function Xf(t){var e=t.child;for(t.child=null;e!==null;){var i=e.sibling;e.sibling=t.child,t.child=e,e=i}}function kf(t,e,i){var r=e.pendingProps,l=r.revealOrder,c=r.tail;r=r.children;var g=bn.current;if(e.flags&128)return bo(e,g),null;var E=(g&2)!==0;if(E?(g=g&1|2,e.flags|=128):g&=1,bo(e,g),l==="backwards"&&t!==null?(Xf(t),gn(t,e,r,i),Xf(t)):gn(t,e,r,i),r=ge?go:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Zg(t,i,e);else if(t.tag===19)Zg(t,i,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":i=Kg(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null,Xf(e)),ou(e,!0,l,null,c,r);break;case"unstable_legacy-backwards":for(i=null,l=e.child,e.child=null;l!==null;){if(t=l.alternate,t!==null&&Wl(t)===null){e.child=l;break}t=l.sibling,l.sibling=i,i=l,l=t}ou(e,!0,i,null,c,r);break;case"together":ou(e,!1,null,null,void 0,r);break;case"independent":e.memoizedState=null;break;default:i=Kg(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null),ou(e,!1,l,i,c,r)}return e.child}function Qg(t,e,i){var r=e.pendingProps;return Da(e,e.type,r.value),gn(t,e,r.children,i),e.child}function la(t,e,i){if(t!==null&&(e.dependencies=t.dependencies),Ga|=e.lanes,(i&e.childLanes)===0)if(t!==null){if(vr(t,e,i,!1),(i&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(s(153));if(e.child!==null){for(t=e.child,i=na(t,t.pendingProps),e.child=i,i.return=e;t.sibling!==null;)t=t.sibling,i=i.sibling=na(t,t.pendingProps),i.return=e;i.sibling=null}return e.child}function qf(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Fl(t)))}function ay(t,e,i){switch(e.tag){case 3:N(e,e.stateNode.containerInfo),Da(e,un,t.memoizedState.cache),gr();break;case 27:case 5:nt(e);break;case 4:N(e,e.stateNode.containerInfo);break;case 10:Da(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,gf(e),null;break;case 13:var r=e.memoizedState;if(r!==null){if(r.dehydrated!==null)return za(e),e.flags|=128,null;r=vr(t,e,i,!1);var l=e.child.childLanes;return r||(i&l)!==0?jg(t,e,i):(za(e),t=la(t,e,i),t!==null?t.sibling:null)}za(e);break;case 19:if(e.flags&128)return kf(t,e,i);if(l=(t.flags&128)!==0,r=(i&e.childLanes)!==0,r||(vr(t,e,i,!1),r=(i&e.childLanes)!==0),l){if(r)return kf(t,e,i);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),bo(e,bn.current),r)break;return null;case 22:return e.lanes=0,Vg(t,e,i,e.pendingProps);case 24:Da(e,un,t.memoizedState.cache)}return la(t,e,i)}function Jg(t,e,i){if(t!==null)if(t.memoizedProps!==e.pendingProps)fn=!0;else{if(!qf(t,i)&&(e.flags&128)===0)return fn=!1,ay(t,e,i);fn=(t.flags&131072)!==0}else fn=!1,ge&&(e.flags&1048576)!==0&&wm(e,go,e.index);switch(e.lanes=0,e.tag){case 16:t:{var r=e.pendingProps;if(t=Mr(e.elementType),e.type=t,typeof t=="function")Qc(t)?(r=Ar(t,r),e.tag=1,e=Yg(null,e,t,r,i)):(e.tag=0,e=Bf(null,e,t,r,i));else{if(t!=null){var l=t.$$typeof;if(l===q){e.tag=11,e=Fg(null,e,t,r,i);break t}else if(l===vt){e.tag=14,e=Hg(null,e,t,r,i);break t}else if(l===at){e.tag=10,e.type=t,e=Qg(null,e,i);break t}}throw e=Nt(t)||t,Error(s(306,e,""))}}return e;case 0:return Bf(t,e,e.type,e.pendingProps,i);case 1:return r=e.type,l=Ar(r,e.pendingProps),Yg(t,e,r,l,i);case 3:t:{if(N(e,e.stateNode.containerInfo),t===null)throw Error(s(387));r=e.pendingProps;var c=e.memoizedState;l=c.element,ff(t,e),To(e,r,null,i);var g=e.memoizedState;if(r=g.cache,Da(e,un,r),r!==c.cache&&rf(e,[un],i,!0),Eo(),r=g.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:g.cache},e.updateQueue.baseState=c,e.memoizedState=c,e.flags&256){e=Wg(t,e,r,i);break t}else if(r!==l){l=ci(Error(s(424)),e),_o(l),e=Wg(t,e,r,i);break t}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Ze=mi(t.firstChild),xn=e,ge=!0,Ca=null,di=!0,i=Vm(e,null,r,i),e.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling;else{if(gr(),r===l){e=la(t,e,i);break t}gn(t,e,r,i)}e=e.child}return e;case 26:return hs(t,e),t===null?(i=Ev(e.type,null,e.pendingProps,null))?e.memoizedState=i:ge||(e.stateNode=nv(e.type,e.pendingProps,qe.current,e)):e.memoizedState=Ev(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return nt(e),t===null&&ge&&(r=e.stateNode=xv(e.type,e.pendingProps,qe.current),xn=e,di=!0,l=Ze,qa(e.type)?(Gh=l,Ze=mi(r.firstChild)):Ze=l),gn(t,e,e.pendingProps.children,i),hs(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&ge&&((l=r=Ze)&&(r=Jy(r,e.type,e.pendingProps,di),r!==null?(e.stateNode=r,xn=e,Ze=mi(r.firstChild),di=!1,l=!0):l=!1),l||wa(e)),nt(e),l=e.type,c=e.pendingProps,g=t!==null?t.memoizedProps:null,r=c.children,Nh(l,c)?r=null:g!==null&&Nh(l,g)&&(e.flags|=32),e.memoizedState!==null&&(l=xf(t,e,WS,null,null,i),Ds._currentValue=l),hs(t,e),gn(t,e,r,i),e.child;case 6:return t===null&&ge&&((t=i=Ze)&&(i=$y(i,e.pendingProps,di),i!==null?(e.stateNode=i,xn=e,Ze=null,t=!0):t=!1),t||wa(e)),null;case 13:return jg(t,e,i);case 4:return N(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=Tr(e,null,r,i):gn(t,e,r,i),e.child;case 11:return Fg(t,e,e.type,e.pendingProps,i);case 7:return r=e.pendingProps,hs(t,e),gn(t,e,r,i),e.child;case 8:return gn(t,e,e.pendingProps.children,i),e.child;case 12:return gn(t,e,e.pendingProps.children,i),e.child;case 10:return Qg(t,e,i);case 9:return l=e.type._context,r=e.pendingProps.children,xr(e),l=En(l),r=r(l),e.flags|=1,gn(t,e,r,i),e.child;case 14:return Hg(t,e,e.type,e.pendingProps,i);case 15:return Gg(t,e,e.type,e.pendingProps,i);case 19:return kf(t,e,i);case 31:return ny(t,e,i);case 22:return Vg(t,e,i,e.pendingProps);case 24:return xr(e),r=En(un),t===null?(l=lf(),l===null&&(l=Ye,c=sf(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=i),l=c),e.memoizedState={parent:r,cache:l},cf(e),Da(e,un,l)):((t.lanes&i)!==0&&(ff(t,e),To(e,null,null,i),Eo()),l=t.memoizedState,c=e.memoizedState,l.parent!==r?(l={parent:r,cache:r},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),Da(e,un,r)):(r=c.cache,Da(e,un,r),r!==l.cache&&rf(e,[un],i,!0))),gn(t,e,e.pendingProps.children,i),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=e.pendingProps,r.name!=null&&r.name!=="auto"?e.flags|=t===null?18882560:18874368:ge&&zl(e),t!==null&&t.memoizedProps.name!==r.name?e.flags|=4194816:hs(t,e),gn(t,e,r.children,i),e.child;case 29:throw e.pendingProps}throw Error(s(156,e.tag))}function ua(t){t.flags|=4}function Yf(t,e,i,r,l){var c;if((c=(t.mode&32)!==0)&&(c=i===null?Rv(e,r):Rv(e,r)&&(r.src!==i.src||r.srcSet!==i.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(L_())t.flags|=8192;else throw Er=Xl,uf}else t.flags&=-16777217}function $g(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Cv(e))if(L_())t.flags|=8192;else throw Er=Xl,uf}function lu(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?Sl():536870912,t.lanes|=e,_s|=e)}function Do(t,e){if(!ge)switch(t.tailMode){case"visible":break;case"collapsed":for(var i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(e=t.tail,i=null;e!==null;)e.alternate!==null&&(i=e),e=e.sibling;i===null?t.tail=null:i.sibling=null}}function Ke(t){var e=t.alternate!==null&&t.alternate.child===t.child,i=0,r=0;if(e)for(var l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=i,e}function ry(t,e,i){var r=e.pendingProps;switch(tf(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ke(e),null;case 1:return Ke(e),null;case 3:return i=e.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),e.memoizedState.cache!==r&&(e.flags|=2048),ra(un),T(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(rs(e)?ua(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,nf())),Ke(e),null;case 26:var l=e.type,c=e.memoizedState;return t===null?(ua(e),c!==null?(Ke(e),$g(e,c)):(Ke(e),Yf(e,l,null,r,i))):c?c!==t.memoizedState?(ua(e),Ke(e),$g(e,c)):(Ke(e),e.flags&=-16777217):(t=t.memoizedProps,t!==r&&ua(e),Ke(e),Yf(e,l,t,r,i)),null;case 27:if(mt(e),i=qe.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&ua(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return Ke(e),e.subtreeFlags&=-33554433,null}t=Ht.current,rs(e)?Um(e):(t=xv(l,r,i),e.stateNode=t,ua(e))}return Ke(e),e.subtreeFlags&=-33554433,null;case 5:if(mt(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&ua(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return Ke(e),e.subtreeFlags&=-33554433,null}if(c=Ht.current,rs(e))Um(e);else{var g=Go(qe.current);switch(c){case 1:c=g.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=g.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=g.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?g.createElement("select",{is:r.is}):g.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?g.createElement(l,{is:r.is}):g.createElement(l)}}c[wt]=e,c[kt]=r;t:for(g=e.child;g!==null;){if(g.tag===5||g.tag===6)c.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===e)break t;for(;g.sibling===null;){if(g.return===null||g.return===e)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}e.stateNode=c;t:switch(Rn(c,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&ua(e)}}return Ke(e),e.subtreeFlags&=-33554433,Yf(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,i),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==r&&ua(e);else{if(typeof r!="string"&&e.stateNode===null)throw Error(s(166));if(t=qe.current,rs(e)){if(t=e.stateNode,i=e.memoizedProps,r=null,l=xn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[wt]=e,t=!!(t.nodeValue===i||r!==null&&r.suppressHydrationWarning===!0||J_(t.nodeValue,i)),t||wa(e,!0)}else t=Go(t).createTextNode(r),t[wt]=e,e.stateNode=t}return Ke(e),null;case 31:if(i=e.memoizedState,t===null||t.memoizedState!==null){if(r=rs(e),i!==null){if(t===null){if(!r)throw Error(s(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[wt]=e}else gr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ke(e),t=!1}else i=nf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),t=!0;if(!t)return e.flags&256?($n(e),e):($n(e),null);if((e.flags&128)!==0)throw Error(s(558))}return Ke(e),null;case 13:if(r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=rs(e),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[wt]=e}else gr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ke(e),l=!1}else l=nf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?($n(e),e):($n(e),null)}return $n(e),(e.flags&128)!==0?(e.lanes=i,e):(i=r!==null,t=t!==null&&t.memoizedState!==null,i&&(r=e.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048)),i!==t&&i&&(e.child.flags|=8192),lu(e,e.updateQueue),Ke(e),null);case 4:return T(),t===null&&Rh(e.stateNode.containerInfo),e.flags|=67108864,Ke(e),null;case 10:return ra(e.type),Ke(e),null;case 19:if(_f(e),r=e.memoizedState,r===null)return Ke(e),null;if(l=(e.flags&128)!==0,c=r.rendering,c===null)if(l)Do(r,!1);else{if(an!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(c=Wl(t),c!==null){for(e.flags|=128,Do(r,!1),t=c.updateQueue,e.updateQueue=t,lu(e,t),e.subtreeFlags=0,t=i,i=e.child;i!==null;)Am(i,t),i=i.sibling;return bo(e,bn.current&1|2),ge&&ia(e,r.treeForkCount),e.child}t=t.sibling}r.tail!==null&&k()>Su&&(e.flags|=128,l=!0,Do(r,!1),e.lanes=4194304)}else{if(!l)if(t=Wl(c),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,lu(e,t),Do(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!ge)return Ke(e),null}else 2*k()-r.renderingStartTime>Su&&i!==536870912&&(e.flags|=128,l=!0,Do(r,!1),e.lanes=4194304);r.isBackwards?(c.sibling=e.child,e.child=c):(t=r.last,t!==null?t.sibling=c:e.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(i=t;i!==null;){if(i.alternate!==null){i=!1;break t}i=i.sibling}i=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=k(),t.sibling=null,c=bn.current,c=l?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!i||ge?bo(e,c):(i=c,ae(Tn,e),ae(bn,i),Nn===null&&(Nn=e)),ge&&ia(e,r.treeForkCount),t}return Ke(e),null;case 22:case 23:return $n(e),mf(),r=e.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(e.flags|=8192):r&&(e.flags|=8192),r?(i&536870912)!==0&&(e.flags&128)===0&&(Ke(e),e.subtreeFlags&6&&(e.flags|=8192)):Ke(e),i=e.updateQueue,i!==null&&lu(e,i.retryQueue),i=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),r=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),r!==i&&(e.flags|=2048),t!==null&&Lt(yr),null;case 24:return i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),ra(un),Ke(e),null;case 25:return null;case 30:return e.flags|=33554432,Ke(e),null}throw Error(s(156,e.tag))}function sy(t,e){switch(tf(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ra(un),T(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return mt(e),null;case 31:if(e.memoizedState!==null){if($n(e),e.alternate===null)throw Error(s(340));gr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if($n(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(s(340));gr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return _f(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return T(),null;case 10:return ra(e.type),null;case 22:case 23:return $n(e),mf(),t!==null&&Lt(yr),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return ra(un),null;case 25:return null;default:return null}}function t_(t,e){switch(tf(e),e.tag){case 3:ra(un),T();break;case 26:case 27:case 5:mt(e);break;case 4:T();break;case 31:e.memoizedState!==null&&$n(e);break;case 13:$n(e);break;case 19:_f(e);break;case 10:ra(e.type);break;case 22:case 23:$n(e),mf(),t!==null&&Lt(yr);break;case 24:ra(un)}}function Uo(t,e){try{var i=e.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var l=r.next;i=l;do{if((i.tag&t)===t){r=void 0;var c=i.create,g=i.inst;r=c(),g.destroy=r}i=i.next}while(i!==l)}}catch(E){Be(e,e.return,E)}}function Ba(t,e,i){try{var r=e.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var c=l.next;r=c;do{if((r.tag&t)===t){var g=r.inst,E=g.destroy;if(E!==void 0){g.destroy=void 0,l=e;var P=i,Z=E;try{Z()}catch(rt){Be(l,P,rt)}}}r=r.next}while(r!==c)}}catch(rt){Be(e,e.return,rt)}}function e_(t){var e=t.updateQueue;if(e!==null){var i=t.stateNode;try{km(e,i)}catch(r){Be(t,t.return,r)}}}function n_(t,e,i){i.props=Ar(t.type,t.memoizedProps),i.state=t.memoizedState;try{i.componentWillUnmount()}catch(r){Be(t,e,r)}}function Ii(t,e){try{var i=t.ref;if(i!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,c=ta(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=uv(c)),r=l.ref;break;case 7:if(t.stateNode===null){var g=new ai(t);p(t.child,!1,Ky,g,void 0,void 0),t.stateNode=g}r=t.stateNode;break;default:r=t.stateNode}typeof i=="function"?t.refCleanup=i(r):i.current=r}}catch(E){Be(t,e,E)}}function An(t,e){var i=t.ref,r=t.refCleanup;if(i!==null)if(typeof r=="function")try{r()}catch(l){Be(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){Be(t,e,l)}else i.current=null}function uu(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var i=0;i<e.length;i++)mv(t.stateNode,e[i])}function i_(t){for(var e=t.return;e!==null&&(jf(e)&&mv(t.stateNode,e.stateNode),!Wf(e));)e=e.return}function No(t){for(var e=t.return;e!==null&&(jf(e)&&Qy(t.stateNode,e.stateNode),!Wf(e));)e=e.return}function Wf(t){return t.tag===5||t.tag===3||t.tag===27}function jf(t){return t&&t.tag===7&&t.stateNode!==null}function Zf(t){var e=t.type,i=t.memoizedProps,r=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":i.autoFocus&&r.focus();break t;case"img":i.src?r.src=i.src:i.srcSet&&(r.srcset=i.srcSet)}}catch(l){Be(t,t.return,l)}}function Kf(t,e,i){try{var r=t.stateNode;Ny(r,t.type,i,e),r[kt]=e}catch(l){Be(t,t.return,l)}}function a_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&qa(t.type)||t.tag===4}function Qf(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||a_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&qa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Jf(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,e):(e=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,e.appendChild(l),i=i._reactRootContainer,i!=null||e.onclick!==null||(e.onclick=Oi)),uu(t,r),we=!0;else if(l!==4&&(l===27&&(uu(t,r),r=null,qa(t.type)&&(i=t.stateNode,e=null)),t=t.child,t!==null))for(Jf(t,e,i,r),t=t.sibling;t!==null;)Jf(t,e,i,r),t=t.sibling}function cu(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?i.insertBefore(l,e):i.appendChild(l),uu(t,r),we=!0;else if(l!==4&&(l===27&&(uu(t,r),r=null,qa(t.type)&&(i=t.stateNode)),t=t.child,t!==null))for(cu(t,e,i,r),t=t.sibling;t!==null;)cu(t,e,i,r),t=t.sibling}function r_(t){var e=t.stateNode,i=t.memoizedProps;try{for(var r=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);Rn(e,r,i),e[wt]=t,e[kt]=i}catch(c){Be(t,t.return,c)}}var fu=!1,ti=null;function s_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(fu=!0)}var Bi=null;function o_(){var t=Bi;return Bi=null,t}var Xn=0;function ds(t,e,i,r,l){return Xn=0,l_(t.child,e,i,r,l)}function l_(t,e,i,r,l){for(var c=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(r!==null){var E=Ph(g);r.push(E),E.view&&(c=!0)}else c||Ph(g).view&&(c=!0);fu=!0,ov(g,Xn===0?e:e+"_"+Xn,i),Xn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||l_(t.child,e,i,r,l)&&(c=!0));t=t.sibling}return c}function Fi(t,e){for(;t!==null;)t.tag===5?lv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||Fi(t.child,e)),t=t.sibling}function hu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(hu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(s(544));var i=e.name;e=ea(e.default,e.share),e!=="none"&&(ds(t,i,e,null,!1)||Fi(t.child,!1))}t=t.sibling}}function $f(t,e){if(t.tag===30){var i=t.stateNode,r=t.memoizedProps,l=ta(r,i),c=ea(r.default,i.paired?r.share:r.enter);c!=="none"?ds(t,l,c,null,!1)?(hu(t),i.paired||e||ys(t,r.onEnter)):Fi(t.child,!1):hu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)$f(t,e),t=t.sibling;else hu(t)}function th(t){if(ti!==null&&ti.size!==0){var e=ti;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.memoizedProps,r=i.name;if(r!=null&&r!=="auto"){var l=e.get(r);if(l!==void 0){var c=ea(i.default,i.share);if(c!=="none"&&(ds(t,r,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,ys(t,i.onShare)):Fi(t.child,!1)),e.delete(r),e.size===0)break}}}th(t)}t=t.sibling}}}function eh(t){if(t.tag===30){var e=t.memoizedProps,i=ta(e,t.stateNode),r=ti!==null?ti.get(i):void 0,l=ea(e.default,r!==void 0?e.share:e.exit);l!=="none"&&(ds(t,i,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,ti.delete(i),ys(t,e.onShare)):ys(t,e.onExit):Fi(t.child,!1)),ti!==null&&th(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)eh(t),t=t.sibling;else ti!==null&&th(t)}function u_(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,i=ta(e,t.stateNode);e=ea(e.default,e.update),t.flags&=-5,e!=="none"&&ds(t,i,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&u_(t);t=t.sibling}}function nh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,Fi(t.child,!1))}nh(t)}t=t.sibling}}function du(t){if(t.tag===30)t.stateNode.paired=null,Fi(t.child,!1),nh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)du(t),t=t.sibling;else nh(t)}function c_(t){for(t=t.child;t!==null;)t.tag===30?Fi(t.child,!1):(t.subtreeFlags&33554432)!==0&&c_(t),t=t.sibling}function ih(t,e,i,r,l,c,g){for(var E=!1;e!==null;){if(e.tag===5){var P=e.stateNode;if(c!==null&&Xn<c.length){var Z=c[Xn],rt=Ph(P);(Z.view||rt.view)&&(E=!0);var gt;if(gt=(t.flags&4)===0)if(rt.clip)gt=!0;else{gt=Z.rect;var W=rt.rect;gt=gt.y!==W.y||gt.x!==W.x||gt.height!==W.height||gt.width!==W.width}gt&&(t.flags|=4),rt.abs?rt=!Z.abs:(Z=Z.rect,rt=rt.rect,rt=Z.height!==rt.height||Z.width!==rt.width),rt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&ov(P,Xn===0?i:i+"_"+Xn,l),E&&(t.flags&4)!==0||(Bi===null&&(Bi=[]),Bi.push(P,Xn===0?r:r+"_"+Xn,e.memoizedProps)),Xn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&g?t.flags|=e.flags&32:ih(t,e.child,i,r,l,c,g)&&(E=!0));e=e.sibling}return E}function f_(t,e){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=t.stateNode,l=ta(i,r),c=ea(i.default,i.update),g;g=t.memoizedState,t.memoizedState=null,r=t;var E=t.child;Xn=0,l=ih(r,E,l,l,c,g,!1),(t.flags&4)!==0&&l&&ys(t,i.onUpdate)}else(t.subtreeFlags&33554432)!==0&&f_(t);t=t.sibling}}var Sn=!1,ze=!1,Hi=!1,ah=!1,h_=typeof WeakSet=="function"?WeakSet:Set,yn=null,Gi=!1,Lo=!1,pu=!1,rh=!1;function oy(t,e,i){if(t=t.containerInfo,Dh=Us,t=gm(t),kc(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var c=l.anchorOffset,g=l.focusNode;l=l.focusOffset;try{r.nodeType,g.nodeType}catch{r=null;break t}var E=0,P=-1,Z=-1,rt=0,gt=0,W=t,et=null;e:for(;;){for(var Ut;W!==r||c!==0&&W.nodeType!==3||(P=E+c),W!==g||l!==0&&W.nodeType!==3||(Z=E+l),W.nodeType===3&&(E+=W.nodeValue.length),(Ut=W.firstChild)!==null;)et=W,W=Ut;for(;;){if(W===t)break e;if(et===r&&++rt===c&&(P=E),et===g&&++gt===l&&(Z=E),(Ut=W.nextSibling)!==null)break;W=et,et=W.parentNode}W=Ut}r=P===-1||Z===-1?null:{start:P,end:Z}}else r=null}r=r||{start:0,end:0}}else r=null;for(Uh={focusedElem:t,selectionRange:r},Us=!1,i=(i&335544064)===i,yn=e,e=i?9270:1024;yn!==null;){if(t=yn,i&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)i&&eh(r[c]);if(t.alternate===null&&(t.flags&2)!==0)i&&s_(t),mu(i);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&i&&eh(r),mu(i);continue}else if(r!==null&&r.memoizedState!==null){i&&s_(t),mu(i);continue}}r=t.child,(t.subtreeFlags&e)!==0&&r!==null?(r.return=t,yn=r):(i&&u_(t),mu(i))}}ti=null}function mu(t){for(;yn!==null;){var e=yn,i=t,r=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){i=void 0,l=r.memoizedProps,r=r.memoizedState;var c=e.stateNode;try{var g=Ar(e.type,l);i=c.getSnapshotBeforeUpdate(g,r),c.__reactInternalSnapshotBeforeUpdate=i}catch(E){Be(e,e.return,E)}}break;case 3:if((l&1024)!==0){if(r=e.stateNode.containerInfo,i=r.nodeType,i===9)Bh(r);else if(i===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Bh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&r!==null&&(i=ta(r.memoizedProps,r.stateNode),l=e.memoizedProps,l=ea(l.default,l.update),l!=="none"&&ds(r,i,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=e.sibling,r!==null){r.return=e.return,yn=r;break}yn=e.return}}function d_(t,e,i){var r=i.flags;switch(i.tag){case 0:case 11:case 15:Vi(t,i),r&4&&Uo(5,i);break;case 1:if(Vi(t,i),r&4)if(t=i.stateNode,e===null)try{t.componentDidMount()}catch(g){Be(i,i.return,g)}else{var l=Ar(i.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(g){Be(i,i.return,g)}}r&64&&e_(i),r&512&&Ii(i,i.return);break;case 3:if(Vi(t,i),r&64&&(t=i.updateQueue,t!==null)){if(e=null,i.child!==null)switch(i.child.tag){case 27:case 5:e=i.child.stateNode;break;case 1:e=i.child.stateNode}try{km(t,e)}catch(g){Be(i,i.return,g)}}break;case 27:e===null&&r&4&&r_(i);case 26:case 5:Vi(t,i),e===null&&r&4&&Zf(i),r&512&&Ii(i,i.return);break;case 12:Vi(t,i);break;case 31:Vi(t,i),r&4&&__(t,i);break;case 13:Vi(t,i),r&4&&v_(t,i),r&64&&(t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(i=xy.bind(null,i),tM(t,i))));break;case 22:if(r=i.memoizedState!==null||Sn,!r){var c=e!==null&&e.memoizedState!==null||ze;e=Sn,l=ze,Sn=r,(ze=c)&&!l?(r=2,(i.subtreeFlags&8772)!==0&&(r|=1),Ti(t,i,r)):Vi(t,i),Sn=e,ze=l}break;case 30:Vi(t,i),r&512&&Ii(i,i.return);break;case 7:r&512&&Ii(i,i.return);default:Vi(t,i)}}function sh(t,e){for(t=t.child;t!==null;)p_(t,e),t=t.sibling}function p_(t,e){switch(t.tag){case 5:case 26:try{var i=t.stateNode;if(e){var r=i.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,g=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(P){Be(t,t.return,P)}oh(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,we=!0}catch(P){Be(t,t.return,P)}break;case 18:try{var E=t.stateNode;e?sv(E,!0):sv(t.stateNode,!1)}catch(P){Be(t,t.return,P)}break;case 22:case 23:t.memoizedState===null&&sh(t,e);break;default:sh(t,e)}}function oh(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var i=t,r=e;switch(i.tag){case 4:p_(i,r);break t;case 22:i.memoizedState===null&&oh(i,r);break t;default:oh(i,r)}}t=t.sibling}}function m_(t){var e=t.alternate;e!==null&&(t.alternate=null,m_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&te(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Je=null,kn=!1;function Mi(t,e,i){for(i=i.child;i!==null;)g_(t,e,i),i=i.sibling}function g_(t,e,i){if($e&&typeof $e.onCommitFiberUnmount=="function")try{$e.onCommitFiberUnmount(Me,i)}catch{}switch(i.tag){case 26:ze||An(i,e),Mi(t,e,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!ze&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:ze||An(i,e),No(i);var r=Je,l=kn;qa(i.type)&&(Je=i.stateNode,kn=!1),Mi(t,e,i),Sv(i.stateNode,i.type,i.memoizedProps),Je=r,kn=l;break;case 5:ze||An(i,e),No(i);case 6:if(i.tag===6&&No(i),r=Je,l=kn,Je=null,Mi(t,e,i),Je=r,kn=l,Je!==null)if(kn)try{(Je.nodeType===9?Je.body:Je.nodeName==="HTML"?Je.ownerDocument.body:Je).removeChild(i.stateNode),we=!0}catch(c){Be(i,e,c)}else try{Je.removeChild(i.stateNode),we=!0}catch(c){Be(i,e,c)}break;case 18:Je!==null&&(kn?(t=Je,rv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,i.stateNode),Ns(t)):rv(Je,i.stateNode));break;case 4:r=Je,l=kn,Je=i.stateNode.containerInfo,kn=!0,Mi(t,e,i),Je=r,kn=l;break;case 0:case 11:case 14:case 15:Ba(2,i,e),ze||Ba(4,i,e),Mi(t,e,i);break;case 1:ze||(An(i,e),r=i.stateNode,typeof r.componentWillUnmount=="function"&&n_(i,e,r)),Mi(t,e,i);break;case 21:Mi(t,e,i);break;case 22:ze=(r=ze)||i.memoizedState!==null,Mi(t,e,i),ze=r;break;case 30:An(i,e),Mi(t,e,i);break;case 7:ze||An(i,e),Mi(t,e,i);break;default:Mi(t,e,i)}}function __(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ns(t)}catch(i){Be(e,e.return,i)}}}function v_(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ns(t)}catch(i){Be(e,e.return,i)}}function ly(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new h_),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new h_),e;default:throw Error(s(435,t.tag))}}function gu(t,e){var i=ly(t);e.forEach(function(r){if(!i.has(r)){i.add(r);var l=Sy.bind(null,t,r);r.then(l,l)}})}function Bn(t,e,i){var r=e.deletions;if(r!==null)for(var l=0;l<r.length;l++){var c=r[l],g=t,E=e,P=E;t:for(;P!==null;){switch(P.tag){case 27:if(qa(P.type)){Je=P.stateNode,kn=!1;break t}break;case 5:Je=P.stateNode,kn=!1;break t;case 3:case 4:Je=P.stateNode.containerInfo,kn=!0;break t}P=P.return}if(Je===null)throw Error(s(160));g_(g,E,c),Je=null,kn=!1,g=c.alternate,g!==null&&(g.return=null),c.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)x_(e,t,i),e=e.sibling}var Ei=null;function x_(t,e,i){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var g=r[c];g.ref.impl=g.nextImpl}Bn(e,t,i),Fn(t),l&4&&(Ba(3,t,t.return),Uo(3,t),Ba(5,t,t.return));break;case 1:Bn(e,t,i),Fn(t),l&512&&(ze||r===null||An(r,r.return)),l&64&&Sn&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(i=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=i===null?e:i.concat(e))));break;case 26:if(c=Ei,Bn(e,t,i),Fn(t),l&512&&(ze||r===null||An(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,i=t.memoizedState,r===null)if(i===null)if(t.stateNode===null)if(Sn)t.stateNode=nv(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,i=t.memoizedProps,l=c.ownerDocument||c;e:switch(e){case"title":r=l.getElementsByTagName("title")[0],(!r||r[Ne]||r[wt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(e),l.head.insertBefore(r,l.querySelector("head > title"))),Rn(r,e,i),r[wt]=t,Ce(r),e=r;break t;case"link":if(c=Av("link","href",l).get(e+(i.href||""))){for(g=0;g<c.length;g++)if(r=c[g],r.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&r.getAttribute("rel")===(i.rel==null?null:i.rel)&&r.getAttribute("title")===(i.title==null?null:i.title)&&r.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){c.splice(g,1);break e}}r=l.createElement(e),Rn(r,e,i),l.head.appendChild(r);break;case"meta":if(c=Av("meta","content",l).get(e+(i.content||""))){for(g=0;g<c.length;g++)if(r=c[g],r.getAttribute("content")===(i.content==null?null:""+i.content)&&r.getAttribute("name")===(i.name==null?null:i.name)&&r.getAttribute("property")===(i.property==null?null:i.property)&&r.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&r.getAttribute("charset")===(i.charSet==null?null:i.charSet)){c.splice(g,1);break e}}r=l.createElement(e),Rn(r,e,i),l.head.appendChild(r);break;default:throw Error(s(468,e))}r[wt]=t,Ce(r),e=r}t.stateNode=e}else Sn||qh(c,t.type,t.stateNode);else t.stateNode=bv(c,i,t.memoizedProps);else l!==i?(l===null?(e=r.stateNode,e===null||ze||e.parentNode.removeChild(e)):l.count--,i===null?Sn||qh(c,t.type,t.stateNode):bv(c,i,t.memoizedProps)):i===null&&t.stateNode!==null&&Kf(t,t.memoizedProps,r.memoizedProps);break;case 27:Bn(e,t,i),Fn(t),l&512&&(ze||r===null||An(r,r.return)),r!==null&&l&4&&Kf(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=Hi,Hi=!1,Bn(e,t,i),Hi=c,Fn(t),l&512&&(ze||r===null||An(r,r.return)),t.flags&32){e=t.stateNode;try{Zr(e,""),we=!0}catch(rt){Be(t,t.return,rt)}}l&4&&t.stateNode!=null&&(e=t.memoizedProps,Kf(t,e,r!==null?r.memoizedProps:e)),l&1024&&(ah=!0);break;case 6:if(Bn(e,t,i),Fn(t),l&4){if(t.stateNode===null)throw Error(s(162));e=t.memoizedProps,i=t.stateNode;try{i.nodeValue=e,we=!0}catch(rt){Be(t,t.return,rt)}}break;case 3:if(we=!1,Uu=null,c=Ei,Ei=Vo(e.containerInfo),Bn(e,t,i),Ei=c,Fn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Ns(e.containerInfo)}catch(rt){Be(t,t.return,rt)}ah&&(ah=!1,S_(t)),we=!1;break;case 4:l=Hi,Hi=Sn,r=Hp(),c=Ei,Ei=Vo(t.stateNode.containerInfo),Bn(e,t,i),Fn(t),Ei=c,we&&Lo&&(pu=!0),we=r,Hi=l;break;case 12:Bn(e,t,i),Fn(t);break;case 31:Bn(e,t,i),Fn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,gu(t,e)));break;case 13:Bn(e,t,i),Fn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(xu=k()),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,gu(t,e)));break;case 22:c=t.memoizedState!==null,g=r!==null&&r.memoizedState!==null;var E=Sn,P=ze,Z=Hi;Sn=E||c,Hi=Z||c,ze=P||g,Bn(e,t,i),ze=P,Hi=Z,Sn=E,Fn(t),l&8192&&(e=t.stateNode,e._visibility=c?e._visibility&-2:e._visibility|1,!c||r===null||g||Sn||ze||(e=g||ze,i=Sn,r=ze,Sn=c||Sn,ze=e,Fa(t,2),Sn=i,ze=r),!c&&Hi||sh(t,c)),l&4&&(e=t.updateQueue,e!==null&&(i=e.retryQueue,i!==null&&(e.retryQueue=null,gu(t,i))));break;case 19:Bn(e,t,i),Fn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,gu(t,e)));break;case 30:l&512&&(ze||r===null||An(r,r.return)),l=Hp(),c=Lo,g=(i&335544064)===i,E=t.memoizedProps,Lo=g&&ea(E.default,E.update)!=="none",Bn(e,t,i),Fn(t),g&&r!==null&&we&&(t.flags|=4),Lo=c,we=l;break;case 21:break;case 7:l&512&&(ze||r===null||An(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Bn(e,t,i),Fn(t)}}function Fn(t){var e=t.flags;if(e&2){try{for(var i,r=t.return;r!==null;){if(a_(r)){i=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(jf(l)){var c=l.stateNode;r===null?r=[c]:r.push(c)}if(Wf(l))break;l=l.return}var g=r;if(i==null)throw Error(s(160));switch(i.tag){case 27:var E=i.stateNode,P=Qf(t);cu(t,P,E,g);break;case 5:var Z=i.stateNode;i.flags&32&&(Zr(Z,""),i.flags&=-33);var rt=Qf(t);cu(t,rt,Z,g);break;case 3:case 4:var gt=i.stateNode.containerInfo,W=Qf(t);Jf(t,W,gt,g);break;default:throw Error(s(161))}}catch(et){Be(t,t.return,et)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function S_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;S_(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,Us=!0,e.reset(),Us=!1),t=t.sibling}}function ps(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)y_(e,t),e=e.sibling;else f_(e)}function y_(t,e){var i=t.alternate;if(i===null)$f(t,!1);else switch(t.tag){case 3:if(rh=Gi=!1,o_(),ps(e,t),!Gi&&!pu){if(t=Bi,t!==null)for(var r=0;r<t.length;r+=3){i=t[r];var l=t[r+1];lv(i,t[r+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),rh=!0}Bi=null;break;case 5:ps(e,t);break;case 4:r=Gi,Gi=!1,ps(e,t),Gi&&(pu=!0),Gi=r;break;case 22:t.memoizedState===null&&(i.memoizedState!==null?$f(t,!1):ps(e,t));break;case 30:r=Gi,l=o_(),Gi=!1,ps(e,t),Gi&&(t.flags|=4);var c=t.memoizedProps,g=t.stateNode;e=ta(c,g),g=ta(i.memoizedProps,g);var E=ea(c.default,c.update);E==="none"?e=!1:(c=i.memoizedState,i.memoizedState=null,i=t.child,Xn=0,e=ih(t,i,e,g,E,c,!0),Xn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(ys(t,t.memoizedProps.onUpdate),Bi=l):l!==null&&(l.push.apply(l,Bi),Bi=l),Gi=(t.flags&32)!==0?!0:r;break;default:ps(e,t)}}function Vi(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)d_(t,e.alternate,e),e=e.sibling}function Fa(t,e){for(t=t.child;t!==null;){var i=t,r=e;switch(i.tag){case 0:case 11:case 14:case 15:Ba(4,i,i.return),Fa(i,r);break;case 1:An(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&n_(i,i.return,l),Fa(i,r);break;case 27:(r&2)!==0&&Sv(i.stateNode,i.type,i.memoizedProps);case 5:An(i,i.return),i.tag!==5&&i.tag!==27||No(i),Fa(i,r);break;case 6:No(i);break;case 26:An(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||ze||l.parentNode.removeChild(l),Fa(i,r);break;case 22:i.memoizedState===null&&Fa(i,r);break;case 30:An(i,i.return),Fa(i,r);break;case 7:An(i,i.return);default:Fa(i,r)}t=t.sibling}}function Ti(t,e,i){for(i=(e.subtreeFlags&8772)!==0?i:i&-2,e=e.child;e!==null;){var r=e.alternate,l=t,c=e,g=c.flags,E=(i&1)!==0;switch(c.tag){case 0:case 11:case 15:Ti(l,c,i),Uo(4,c);break;case 1:if(Ti(l,c,i),r=c,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(rt){Be(r,r.return,rt)}if(r=c,l=r.updateQueue,l!==null){var P=r.stateNode;try{var Z=l.shared.hiddenCallbacks;if(Z!==null)for(l.shared.hiddenCallbacks=null,l=0;l<Z.length;l++)Xm(Z[l],P)}catch(rt){Be(r,r.return,rt)}}E&&g&64&&e_(c),Ii(c,c.return);break;case 27:(i&2)!==0&&r_(c);case 5:c.tag!==5&&c.tag!==27||i_(c),Ti(l,c,i),E&&r===null&&g&4&&Zf(c),Ii(c,c.return);break;case 6:i_(c);break;case 26:P=c.stateNode,c.memoizedState!==null||P===null||Sn||qh(Vo(P.ownerDocument),c.type,P),Ti(l,c,i),E&&r===null&&g&4&&Zf(c),Ii(c,c.return);break;case 12:Ti(l,c,i);break;case 31:Ti(l,c,i),E&&g&4&&__(l,c);break;case 13:Ti(l,c,i),E&&g&4&&v_(l,c);break;case 22:c.memoizedState===null&&Ti(l,c,i),Ii(c,c.return);break;case 30:Ti(l,c,i),Ii(c,c.return);break;case 7:Ii(c,c.return);default:Ti(l,c,i)}e=e.sibling}}function lh(t,e){var i=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==i&&(t!=null&&t.refCount++,i!=null&&vo(i))}function uh(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&vo(t))}function pi(t,e,i,r){var l=(i&335544064)===i;if(e.subtreeFlags&(l?10262:10256))for(e=e.child;e!==null;)M_(t,e,i,r),e=e.sibling;else l&&c_(e)}function M_(t,e,i,r){var l=(i&335544064)===i;l&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&du(e);var c=e.flags;switch(e.tag){case 0:case 11:case 15:pi(t,e,i,r),c&2048&&Uo(9,e);break;case 1:pi(t,e,i,r);break;case 3:pi(t,e,i,r),l&&rh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,e.alternate!==null&&(c=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==c&&(e.refCount++,c!=null&&vo(c)));break;case 12:if(c&2048){pi(t,e,i,r),c=e.stateNode;try{var g=e.memoizedProps,E=g.id,P=g.onPostCommit;typeof P=="function"&&P(E,e.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(Z){Be(e,e.return,Z)}}else pi(t,e,i,r);break;case 31:pi(t,e,i,r);break;case 13:pi(t,e,i,r);break;case 23:break;case 22:g=e.stateNode,E=e.alternate,e.memoizedState!==null?(l&&E!==null&&E.memoizedState===null&&du(E),g._visibility&2?pi(t,e,i,r):Oo(t,e)):(l&&E!==null&&E.memoizedState!==null&&du(e),g._visibility&2?pi(t,e,i,r):(g._visibility|=2,ms(t,e,i,r,(e.subtreeFlags&10256)!==0||!1))),c&2048&&lh(E,e);break;case 24:pi(t,e,i,r),c&2048&&uh(e.alternate,e);break;case 30:l&&(c=e.alternate,c!==null&&(Fi(c.child,!0),Fi(e.child,!0))),pi(t,e,i,r);break;default:pi(t,e,i,r)}}function ms(t,e,i,r,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var c=t,g=e,E=i,P=r,Z=g.flags;switch(g.tag){case 0:case 11:case 15:ms(c,g,E,P,l),Uo(8,g);break;case 23:break;case 22:var rt=g.stateNode;g.memoizedState!==null?rt._visibility&2?ms(c,g,E,P,l):Oo(c,g):(rt._visibility|=2,ms(c,g,E,P,l)),l&&Z&2048&&lh(g.alternate,g);break;case 24:ms(c,g,E,P,l),l&&Z&2048&&uh(g.alternate,g);break;default:ms(c,g,E,P,l)}e=e.sibling}}function Oo(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var i=t,r=e,l=r.flags;switch(r.tag){case 22:Oo(i,r),l&2048&&lh(r.alternate,r);break;case 24:Oo(i,r),l&2048&&uh(r.alternate,r);break;default:Oo(i,r)}e=e.sibling}}var Rr=8192;function Cr(t,e,i){if(t.subtreeFlags&Rr)for(t=t.child;t!==null;)E_(t,e,i),t=t.sibling}function E_(t,e,i){switch(t.tag){case 26:Cr(t,e,i),t.flags&Rr&&(t.memoizedState!==null?pM(i,Ei,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&Dv(i,t)));break;case 5:Cr(t,e,i),t.flags&Rr&&(t=t.stateNode,(e&335544128)===e&&Dv(i,t));break;case 3:case 4:var r=Ei;Ei=Vo(t.stateNode.containerInfo),Cr(t,e,i),Ei=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Rr,Rr=16777216,Cr(t,e,i),Rr=r):Cr(t,e,i));break;case 30:if((t.flags&Rr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,ti===null&&(ti=new Map),ti.set(r,l)}Cr(t,e,i);break;default:Cr(t,e,i)}}function T_(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Po(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];yn=r,A_(r,t)}T_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)b_(t),t=t.sibling}function b_(t){switch(t.tag){case 0:case 11:case 15:Po(t),t.flags&2048&&Ba(9,t,t.return);break;case 3:Po(t);break;case 12:Po(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,_u(t)):Po(t);break;default:Po(t)}}function _u(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];yn=r,A_(r,t)}T_(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Ba(8,e,e.return),_u(e);break;case 22:i=e.stateNode,i._visibility&2&&(i._visibility&=-3,_u(e));break;default:_u(e)}t=t.sibling}}function A_(t,e){for(;yn!==null;){var i=yn;switch(i.tag){case 0:case 11:case 15:Ba(8,i,e);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var r=i.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:vo(i.memoizedState.cache)}if(r=i.child,r!==null)r.return=i,yn=r;else t:for(i=t;yn!==null;){r=yn;var l=r.sibling,c=r.return;if(m_(r),r===i){yn=null;break t}if(l!==null){l.return=c,yn=l;break t}yn=c}}}var uy={getCacheForType:function(t){var e=En(un),i=e.data.get(t);return i===void 0&&(i=t(),e.data.set(t,i)),i},cacheSignal:function(){return En(un).controller.signal}},cy=typeof WeakMap=="function"?WeakMap:Map,Oe=0,Ye=null,xe=null,Ee=0,Ie=0,ei=null,Ha=!1,gs=!1,ch=!1,ca=0,an=0,Ga=0,wr=0,vu=0,ni=0,_s=0,zo=null,qn=null,fh=!1,xu=0,R_=0,Su=1/0,yu=null,Va=null,tn=0,bi=null,Dr=null,Xi=0,hh=0,dh=null,C_=null,vs=null,xs=null,Ss=null,Io=0,Mu=null;function ii(){return(Oe&2)!==0&&Ee!==0?Ee&-Ee:Et.T!==null?Eh():Tt()}function w_(){if(ni===0)if((Ee&536870912)===0||ge){var t=Qi;Qi<<=1,(Qi&3932160)===0&&(Qi=262144),ni=t}else ni=536870912;return t=Tn.current,t!==null&&(t.flags|=32),ni}function ys(t,e){if(e!=null){var i=t.stateNode,r=i.ref;r===null&&(r=i.ref=uv(ta(t.memoizedProps,i))),xs===null&&(xs=[]),xs.push(e.bind(null,r))}}function Yn(t,e,i){(t===Ye&&(Ie===2||Ie===9)||t.cancelPendingCommit!==null)&&(Ms(t,0),Xa(t,Ee,ni,!1)),fr(t,i),((Oe&2)===0||t!==Ye)&&(t===Ye&&((Oe&2)===0&&(wr|=i),an===4&&Xa(t,Ee,ni,!1)),ki(t))}function D_(t,e,i){if((Oe&6)!==0)throw Error(s(327));var r=!i&&(e&127)===0&&(e&t.expiredLanes)===0||Ea(t,e),l=r?dy(t,e):mh(t,e,!0),c=r;do{if(l===0){gs&&!r&&Xa(t,e,0,!1);break}else{if(i=t.current.alternate,c&&!fy(i)){l=mh(t,e,!1),c=!1;continue}if(l===2){if(c=e,t.errorRecoveryDisabledLanes&c)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){e=g;t:{var E=t;l=zo;var P=E.current.memoizedState.isDehydrated;if(P&&(Ms(E,g).flags|=256),g=mh(E,g,!1),g!==2&&g!==6){if(ch&&!P){E.errorRecoveryDisabledLanes|=c,wr|=c,l=4;break t}c=qn,qn=l,c!==null&&(qn===null?qn=c:qn.push.apply(qn,c))}l=g}if(c=!1,l!==2)continue}}if(l===1){Ms(t,0),Xa(t,e,0,!0);break}t:{switch(r=t,c=l,c){case 0:case 1:throw Error(s(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:Xa(r,e,ni,!Ha);break t;case 2:qn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((e&62914560)===e&&(l=xu+300-k(),10<l)){if(Xa(r,e,ni,!Ha),cr(r,0,!0)!==0)break t;Xi=e,r.timeoutHandle=Oh(U_.bind(null,r,i,qn,yu,fh,e,ni,wr,_s,Ha,c,"Throttled",-0,0),l);break t}U_(r,i,qn,yu,fh,e,ni,wr,_s,Ha,c,null,-0,0)}}break}while(!0);ki(t)}function U_(t,e,i,r,l,c,g,E,P,Z,rt,gt,W,et){t.timeoutHandle=-1;var Ut=e.subtreeFlags,qt=(c&335544064)===c;if(gt=null,(qt||Ut&8192||(Ut&16785408)===16785408)&&(gt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Oi},ti=null,E_(e,c,gt),qt&&(Ut=gt,qt=t.containerInfo,qt=(qt.nodeType===9?qt:qt.ownerDocument).__reactViewTransition,qt!=null&&(Ut.count++,Ut.waitingForViewTransition=!0,Ut=qo.bind(Ut),qt.finished.then(Ut,Ut))),Ut=(c&62914560)===c?xu-k():(c&4194048)===c?R_-k():0,Ut=mM(gt,Ut),Ut!==null)){Xi=c,t.cancelPendingCommit=Ut(F_.bind(null,t,e,c,i,r,l,g,E,P,Z,rt,gt,null,W,et)),Xa(t,c,g,!Z);return}F_(t,e,c,i,r,l,g,E,P,Z,rt,gt)}function fy(t){for(var e=t;;){var i=e.tag;if((i===0||i===11||i===15)&&e.flags&16384&&(i=e.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var r=0;r<i.length;r++){var l=i[r],c=l.getSnapshot;l=l.value;try{if(!Jn(c(),l))return!1}catch{return!1}}if(i=e.child,e.subtreeFlags&16384&&i!==null)i.return=e,e=i;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Xa(t,e,i,r){e=xl(t,e),e&=~vu,e&=~wr,t.suspendedLanes|=e,t.pingedLanes&=~e,r&&(t.warmLanes|=e),r=t.expirationTimes;for(var l=e;0<l;){var c=31-Dn(l),g=1<<c;r[c]=-1,l&=~g}i!==0&&w(t,i,e)}function Eu(){return(Oe&6)===0?(Bo(0),!1):!0}function ph(){if(xe!==null){if(Ie===0)var t=xe.return;else t=xe,aa=_r=null,Mf(t),ls=null,yo=0,t=xe;for(;t!==null;)t_(t.alternate,t),t=t.return;xe=null}}function Ms(t,e){var i=t.timeoutHandle;return i!==-1&&(t.timeoutHandle=-1,Py(i)),i=t.cancelPendingCommit,i!==null&&(t.cancelPendingCommit=null,i()),Xi=0,ph(),Ye=t,xe=i=na(t.current,null),Ee=e,Ie=0,ei=null,Ha=!1,gs=Ea(t,e),ch=!1,_s=ni=vu=wr=Ga=an=0,qn=zo=null,fh=!1,ca=xl(t,e),Ul(),i}function N_(t,e){fe=null,Et.H=nu,e===os||e===Vl?(e=Fm(),Ie=3):e===uf?(e=Fm(),Ie=4):Ie=e===If?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,ei=e,xe===null&&(an=1,iu(t,ci(e,t.current)))}function L_(){var t=Tn.current;return t===null?!0:(Ee&4194048)===Ee?Nn===null:(Ee&62914560)===Ee||(Ee&536870912)!==0?t===Nn:!1}function O_(){var t=Et.H;return Et.H=nu,t===null?nu:t}function P_(){var t=Et.A;return Et.A=uy,t}function Tu(){an=4,Ha||(Ee&4194048)!==Ee&&Tn.current!==null||(gs=!0),(Ga&134217727)===0&&(wr&134217727)===0||Ye===null||Xa(Ye,Ee,ni,!1)}function mh(t,e,i){var r=Oe;Oe|=2;var l=O_(),c=P_();(Ye!==t||Ee!==e)&&(yu=null,Ms(t,e)),e=!1;var g=an;t:do try{if(Ie!==0&&xe!==null){var E=xe,P=ei;switch(Ie){case 8:ph(),g=6;break t;case 3:case 2:case 9:case 6:Tn.current===null&&(e=!0);var Z=Ie;if(Ie=0,ei=null,Es(t,E,P,Z),i&&gs){g=0;break t}break;default:Z=Ie,Ie=0,ei=null,Es(t,E,P,Z)}}hy(),g=an;break}catch(rt){N_(t,rt)}while(!0);return e&&t.shellSuspendCounter++,aa=_r=null,Oe=r,Et.H=l,Et.A=c,xe===null&&(Ye=null,Ee=0,Ul()),g}function hy(){for(;xe!==null;)z_(xe)}function dy(t,e){var i=Oe;Oe|=2;var r=O_(),l=P_();Ye!==t||Ee!==e?(yu=null,Su=k()+500,Ms(t,e)):gs=Ea(t,e);t:do try{if(Ie!==0&&xe!==null){e=xe;var c=ei;e:switch(Ie){case 1:Ie=0,ei=null,Es(t,e,c,1);break;case 2:case 9:if(Im(c)){Ie=0,ei=null,I_(e);break}e=function(){Ie!==2&&Ie!==9||Ye!==t||(Ie=7),ki(t)},c.then(e,e);break t;case 3:Ie=7;break t;case 4:Ie=5;break t;case 7:Im(c)?(Ie=0,ei=null,I_(e)):(Ie=0,ei=null,Es(t,e,c,7));break;case 5:var g=null;switch(xe.tag){case 26:g=xe.memoizedState;case 5:case 27:var E=xe;if(g?Cv(g):E.stateNode.complete){Ie=0,ei=null;var P=E.sibling;if(P!==null)xe=P;else{var Z=E.return;Z!==null?(xe=Z,bu(Z)):xe=null}break e}}Ie=0,ei=null,Es(t,e,c,5);break;case 6:Ie=0,ei=null,Es(t,e,c,6);break;case 8:ph(),an=6;break t;default:throw Error(s(462))}}py();break}catch(rt){N_(t,rt)}while(!0);return aa=_r=null,Et.H=r,Et.A=l,Oe=i,xe!==null?0:(Ye=null,Ee=0,Ul(),an)}function py(){for(;xe!==null&&!zt();)z_(xe)}function z_(t){var e=Jg(t.alternate,t,ca);t.memoizedProps=t.pendingProps,e===null?bu(t):xe=e}function I_(t){var e=t,i=e.alternate;switch(e.tag){case 15:case 0:e=qg(i,e,e.pendingProps,e.type,void 0,Ee);break;case 11:e=qg(i,e,e.pendingProps,e.type.render,e.ref,Ee);break;case 5:Mf(e);var r=e;r===xn&&(ge?(Il(r),r.tag===5&&r.stateNode!=null&&(Ze=r.stateNode)):(Il(r),ge=!0));default:t_(i,e),e=xe=Am(e,ca),e=Jg(i,e,ca)}t.memoizedProps=t.pendingProps,e===null?bu(t):xe=e}function Es(t,e,i,r){aa=_r=null,Mf(e),ls=null,yo=0;var l=e.return;try{if(ey(t,l,e,i,Ee)){an=1,iu(t,ci(i,t.current)),xe=null;return}}catch(c){if(l!==null)throw xe=l,c;an=1,iu(t,ci(i,t.current)),xe=null;return}e.flags&32768?(ge||r===1?t=!0:gs||(Ee&536870912)!==0?t=!1:(Ha=t=!0,(r===2||r===9||r===3||r===6)&&(r=Tn.current,r!==null&&r.tag===13&&(r.flags|=16384))),B_(e,t)):bu(e)}function bu(t){var e=t;do{if((e.flags&32768)!==0){B_(e,Ha);return}t=e.return;var i=ry(e.alternate,e,ca);if(i!==null){xe=i;return}if(e=e.sibling,e!==null){xe=e;return}xe=e=t}while(e!==null);an===0&&(an=5)}function B_(t,e){do{var i=sy(t.alternate,t);if(i!==null){i.flags&=32767,xe=i;return}if(i=t.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!e&&(t=t.sibling,t!==null)){xe=t;return}xe=t=i}while(t!==null);an=6,xe=null}function F_(t,e,i,r,l,c,g,E,P,Z,rt,gt){t.cancelPendingCommit=null;do Au();while(tn!==0);if((Oe&6)!==0)throw Error(s(327));if(e!==null){if(e===t.current)throw Error(s(177));t===Ye&&(xe=Ye=null,Ee=0),Dr=e,bi=t,Xi=i,dh=l,C_=r,my(t,e,i,g,E,P,gt)}}function my(t,e,i,r,l,c,g){var E=e.lanes|e.childLanes;if(hh=E,E|=Zc,Ac(t,i,E,r,l,c),xs=null,(i&335544064)===i?(Ss=XS(t),r=10262):(Ss=null,r=10256),(e.subtreeFlags&r)!==0||(e.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,yy(yt,function(){return xh(),null})):(t.callbackNode=null,t.callbackPriority=0),fu=!1,r=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||r){r=Et.T,Et.T=null,l=Yt.p,Yt.p=2,c=Oe,Oe|=4;try{oy(t,e,i)}finally{Oe=c,Yt.p=l,Et.T=r}}tn=1,fu?vs=Gy(g,t.containerInfo,Ss,gh,_h,_y,vh,xh,gy):(gh(),_h(),vh())}function gy(t){if(tn!==0){var e=bi.onRecoverableError;e(t,{componentStack:null})}}function _y(){tn===3&&(tn=0,y_(Dr,bi),tn=4)}function gh(){if(tn===1){tn=0;var t=bi,e=Dr,i=Xi,r=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||r){r=Et.T,Et.T=null;var l=Yt.p;Yt.p=2;var c=Oe;Oe|=4;try{Lo=pu=!1,x_(e,t,i),i=Uh;var g=gm(t.containerInfo),E=i.focusedElem,P=i.selectionRange;if(g!==E&&E&&E.ownerDocument&&mm(E.ownerDocument.documentElement,E)){if(P!==null&&kc(E)){var Z=P.start,rt=P.end;if(rt===void 0&&(rt=Z),"selectionStart"in E)E.selectionStart=Z,E.selectionEnd=Math.min(rt,E.value.length);else{var gt=E.ownerDocument||document,W=gt&&gt.defaultView||window;if(W.getSelection){var et=W.getSelection(),Ut=E.textContent.length,qt=Math.min(P.start,Ut),he=P.end===void 0?qt:Math.min(P.end,Ut);!et.extend&&qt>he&&(g=he,he=qt,qt=g);var j=pm(E,qt),X=pm(E,he);if(j&&X&&(et.rangeCount!==1||et.anchorNode!==j.node||et.anchorOffset!==j.offset||et.focusNode!==X.node||et.focusOffset!==X.offset)){var $=gt.createRange();$.setStart(j.node,j.offset),et.removeAllRanges(),qt>he?(et.addRange($),et.extend(X.node,X.offset)):($.setEnd(X.node,X.offset),et.addRange($))}}}}for(gt=[],et=E;et=et.parentNode;)et.nodeType===1&&gt.push({element:et,left:et.scrollLeft,top:et.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<gt.length;E++){var pt=gt[E];pt.element.scrollLeft=pt.left,pt.element.scrollTop=pt.top}}Us=!!Dh,Uh=Dh=null}finally{Oe=c,Yt.p=l,Et.T=r}}t.current=e,tn=2}}function _h(){if(tn===2){tn=0;var t=bi,e=Dr,i=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||i){i=Et.T,Et.T=null;var r=Yt.p;Yt.p=2;var l=Oe;Oe|=4;try{d_(t,e.alternate,e)}finally{Oe=l,Yt.p=r,Et.T=i}}tn=3}}function vh(){if(tn===4||tn===3){tn=0;var t=vs;vs=null,ce();var e=bi,i=Dr,r=Xi,l=C_,c=(r&335544064)===r?10262:10256;if((i.subtreeFlags&c)!==0||(i.flags&c)!==0?tn=5:(tn=0,Dr=bi=null,H_(e,e.pendingLanes)),c=e.pendingLanes,c===0&&(Va=null),J(r),i=i.stateNode,$e&&typeof $e.onCommitFiberRoot=="function")try{$e.onCommitFiberRoot(Me,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=Et.T,c=Yt.p,Yt.p=2,Et.T=null;try{for(var g=e.onRecoverableError,E=0;E<l.length;E++){var P=l[E];g(P.value,{componentStack:P.stack})}}finally{Et.T=i,Yt.p=c}}if(l=xs,g=Ss,Ss=null,l!==null&&(xs=null,g===null&&(g=[]),t!==null))for(P=0;P<l.length;P++)i=(0,l[P])(g),i!==void 0&&t.finished.finally(i);(Xi&3)!==0&&Au(),ki(e),c=e.pendingLanes,(r&261930)!==0&&(c&42)!==0?e===Mu?Io++:(Io=0,Mu=e):(Io=0,Mu=null),Bo(0)}}function H_(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,vo(e)))}function Au(){return vs!==null&&(vs.skipTransition(),vs=null),gh(),_h(),vh(),xh()}function xh(){if(tn!==5)return!1;var t=bi,e=hh;hh=0;var i=J(Xi),r=Et.T,l=Yt.p;try{Yt.p=32>i?32:i,Et.T=null,i=dh,dh=null;var c=bi,g=Xi;if(tn=0,Dr=bi=null,Xi=0,(Oe&6)!==0)throw Error(s(331));var E=Oe;if(Oe|=4,b_(c.current),M_(c,c.current,g,i),Oe=E,Bo(0,!1),$e&&typeof $e.onPostCommitFiberRoot=="function")try{$e.onPostCommitFiberRoot(Me,c)}catch{}return!0}finally{Yt.p=l,Et.T=r,H_(t,e)}}function G_(t,e,i){e=ci(i,e),e=zf(t.stateNode,e,2),t=Oa(t,e,2),t!==null&&(fr(t,2),ki(t))}function Be(t,e,i){if(t.tag===3)G_(t,t,i);else for(;e!==null;){if(e.tag===3){G_(e,t,i);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Va===null||!Va.has(r))){t=ci(i,t),i=Ig(2),r=Oa(e,i,2),r!==null&&(Bg(i,r,e,t),fr(r,2),ki(r));break}}e=e.return}}function Sh(t,e,i){var r=t.pingCache;if(r===null){r=t.pingCache=new cy;var l=new Set;r.set(e,l)}else l=r.get(e),l===void 0&&(l=new Set,r.set(e,l));l.has(i)||(ch=!0,l.add(i),t=vy.bind(null,t,e,i),e.then(t,t))}function vy(t,e,i){var r=t.pingCache;r!==null&&r.delete(e),t.pingedLanes|=t.suspendedLanes&i,t.warmLanes&=~i,Ye===t&&(Ee&i)===i&&((an===4||an===3&&(Ee&62914560)===Ee&&300>k()-xu)&&(Oe&2)===0?Ms(t,0):vu|=i,_s===Ee&&(_s=0)),ki(t)}function V_(t,e){e===0&&(e=Sl()),t=pr(t,e),t!==null&&(fr(t,e),ki(t))}function xy(t){var e=t.memoizedState,i=0;e!==null&&(i=e.retryLane),V_(t,i)}function Sy(t,e){var i=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(i=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(e),V_(t,i)}function yy(t,e){return ie(t,e)}var Ts=null,bs=null,yh=!1,Ru=!1,Mh=!1,ka=0;function ki(t){t!==bs&&t.next===null&&(bs===null?Ts=bs=t:bs=bs.next=t),Ru=!0,yh||(yh=!0,Ey())}function Bo(t,e){if(!Mh&&Ru){Mh=!0;do for(var i=!1,r=Ts;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var c=0;else{var g=r.suspendedLanes,E=r.pingedLanes;c=(1<<31-Dn(42|t)+1)-1,c&=l&~(g&~E),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(i=!0,Y_(r,c))}else c=Ee,c=cr(r,r===Ye?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||Ea(r,c)||(i=!0,Y_(r,c));r=r.next}while(i);Mh=!1}}function My(){X_()}function X_(){Ru=yh=!1;var t=0;ka!==0&&Oy()&&(t=ka);for(var e=k(),i=null,r=Ts;r!==null;){var l=r.next,c=k_(r,e);c===0?(r.next=null,i===null?Ts=l:i.next=l,l===null&&(bs=i)):(i=r,(t!==0||(c&3)!==0)&&(Ru=!0)),r=l}tn!==0&&tn!==5||Bo(t),ka!==0&&(ka=0)}function k_(t,e){for(var i=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var g=31-Dn(c),E=1<<g,P=l[g];P===-1?((E&i)===0||(E&r)!==0)&&(l[g]=bc(E,e)):P<=e&&(t.expiredLanes|=E),c&=~E}if(e=Ye,i=Ee,i=cr(t,t===e?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,i===0||t===e&&(Ie===2||Ie===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Zt(r),t.callbackNode=null,t.callbackPriority=0;if((i&3)===0||Ea(t,i)){if(e=i&-i,e===t.callbackPriority)return e;switch(r!==null&&Zt(r),J(i)){case 2:case 8:i=Vt;break;case 32:i=yt;break;case 268435456:i=Wt;break;default:i=yt}return r=q_.bind(null,t),i=ie(i,r),t.callbackPriority=e,t.callbackNode=i,e}return r!==null&&r!==null&&Zt(r),t.callbackPriority=2,t.callbackNode=null,2}function q_(t,e){if(tn!==0&&tn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var i=t.callbackNode;if(Au()&&t.callbackNode!==i)return null;var r=Ee;return r=cr(t,t===Ye?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(D_(t,r,e),k_(t,k()),t.callbackNode!=null&&t.callbackNode===i?q_.bind(null,t):null)}function Y_(t,e){if(Au())return null;D_(t,e,!0)}function Ey(){zy(function(){(Oe&6)!==0?ie(Dt,My):X_()})}function Eh(){if(ka===0){var t=Sr;t===0&&(t=lr,lr<<=1,(lr&261888)===0&&(lr=256)),ka=t}return ka}function W_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:El(t)}function Ty(t,e,i,r,l){if(e==="submit"&&i&&i.stateNode===l){var c=W_((l[kt]||null).action),g=r.submitter;g&&(e=(e=g[kt]||null)?W_(e.formAction):g.getAttribute("formAction"),e!==null&&(c=e,g=null));var E=new Rl("action","action",null,r,l);t.push({event:E,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ka!==0){var P=new FormData(l,g);Uf(i,{pending:!0,data:P,method:l.method,action:c},null,P)}}else typeof c=="function"&&(E.preventDefault(),P=new FormData(l,g),Uf(i,{pending:!0,data:P,method:l.method,action:c},c,P))},currentTarget:l}]})}}for(var Th=0;Th<jc.length;Th++){var bh=jc[Th],by=bh.toLowerCase(),Ay=bh[0].toUpperCase()+bh.slice(1);yi(by,"on"+Ay)}yi(xm,"onAnimationEnd"),yi(Sm,"onAnimationIteration"),yi(ym,"onAnimationStart"),yi("dblclick","onDoubleClick"),yi("focusin","onFocus"),yi("focusout","onBlur"),yi(PS,"onTransitionRun"),yi(zS,"onTransitionStart"),yi(IS,"onTransitionCancel"),yi(Mm,"onTransitionEnd"),en("onMouseEnter",["mouseout","mouseover"]),en("onMouseLeave",["mouseout","mouseover"]),en("onPointerEnter",["pointerout","pointerover"]),en("onPointerLeave",["pointerout","pointerover"]),ln("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ln("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ln("onBeforeInput",["compositionend","keypress","textInput","paste"]),ln("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Fo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ry=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Fo));function j_(t,e){e=(e&4)!==0;for(var i=0;i<t.length;i++){var r=t[i],l=r.event;r=r.listeners;t:{var c=void 0;if(e)for(var g=r.length-1;0<=g;g--){var E=r[g],P=E.instance,Z=E.currentTarget;if(E=E.listener,P!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=Z;try{c(l)}catch(rt){Dl(rt)}l.currentTarget=null,c=P}else for(g=0;g<r.length;g++){if(E=r[g],P=E.instance,Z=E.currentTarget,E=E.listener,P!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=Z;try{c(l)}catch(rt){Dl(rt)}l.currentTarget=null,c=P}}}}function Se(t,e){var i=e[$t];i===void 0&&(i=e[$t]=new Set);var r=t+"__bubble";i.has(r)||(Z_(e,t,2,!1),i.add(r))}function Ah(t,e,i){var r=0;e&&(r|=4),Z_(i,t,r,e)}var Cu="_reactListening"+Math.random().toString(36).slice(2);function Rh(t){if(!t[Cu]){t[Cu]=!0,je.forEach(function(i){i!=="selectionchange"&&(Ry.has(i)||Ah(i,!1,t),Ah(i,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Cu]||(e[Cu]=!0,Ah("selectionchange",!1,e))}}function Z_(t,e,i,r){switch(Bv(e)){case 2:var l=xM;break;case 8:l=SM;break;default:l=Wh}i=l.bind(null,e,i,t),l=void 0,!Oc||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(e,i,{capture:!0,passive:l}):t.addEventListener(e,i,!0):l!==void 0?t.addEventListener(e,i,{passive:l}):t.addEventListener(e,i,!1)}function Ch(t,e,i,r,l){var c=r;if((e&1)===0&&(e&2)===0&&r!==null)t:for(;;){if(r===null)return;var g=r.tag;if(g===3||g===4){var E=r.stateNode.containerInfo;if(E===l)break;if(g===4)for(g=r.return;g!==null;){var P=g.tag;if((P===3||P===4)&&g.stateNode.containerInfo===l)return;g=g.return}for(;E!==null;){if(g=Le(E),g===null)return;if(P=g.tag,P===5||P===6||P===26||P===27){r=c=g;continue t}E=E.parentNode}}r=r.return}Zp(function(){var Z=c,rt=Nc(i),gt=[];t:{var W=Em.get(t);if(W!==void 0){var et=Rl,Ut=t;switch(t){case"keypress":if(bl(i)===0)break t;case"keydown":case"keyup":et=fS;break;case"focusin":Ut="focus",et=Bc;break;case"focusout":Ut="blur",et=Bc;break;case"beforeblur":case"afterblur":et=Bc;break;case"click":if(i.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":et=Jp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":et=$x;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":et=gS;break;case xm:case Sm:case ym:et=nS;break;case Mm:et=vS;break;case"scroll":case"scrollend":et=Qx;break;case"wheel":et=SS;break;case"copy":case"cut":case"paste":et=aS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":et=tm;break;case"submit":et=pS;break;case"toggle":case"beforetoggle":et=MS}var qt=(e&4)!==0,he=!qt&&(t==="scroll"||t==="scrollend"),j=qt?W!==null?W+"Capture":null:W;qt=[];for(var X=Z,$;X!==null;){var pt=X;if($=pt.stateNode,pt=pt.tag,pt!==5&&pt!==26&&pt!==27||$===null||j===null||(pt=so(X,j),pt!=null&&qt.push(Ho(X,pt,$))),he)break;X=X.return}0<qt.length&&(W=new et(W,Ut,null,i,rt),gt.push({event:W,listeners:qt}))}}if((e&7)===0){t:{if(et=t==="mouseover"||t==="pointerover",W=t==="mouseout"||t==="pointerout",et&&i!==Uc&&(Ut=i.relatedTarget||i.fromElement)&&(Le(Ut)||Ut[ee]))break t;(W||et)&&(Ut=rt.window===rt?rt:(et=rt.ownerDocument)?et.defaultView||et.parentWindow:window,W?(et=i.relatedTarget||i.toElement,W=Z,et=et?Le(et):null,et!==null&&(he=f(et),qt=et.tag,et!==he||qt!==5&&qt!==27&&qt!==6)&&(et=null)):(W=null,et=Z),W!==et&&(qt=Jp,pt="onMouseLeave",j="onMouseEnter",X="mouse",(t==="pointerout"||t==="pointerover")&&(qt=tm,pt="onPointerLeave",j="onPointerEnter",X="pointer"),he=W==null?Ut:mn(W),$=et==null?Ut:mn(et),Ut=new qt(pt,X+"leave",W,i,rt),Ut.target=he,Ut.relatedTarget=$,pt=null,Le(rt)===Z&&(qt=new qt(j,X+"enter",et,i,rt),qt.target=$,qt.relatedTarget=he,pt=qt),he=pt,qt=W&&et?I(W,et,Cy):null,W!==null&&K_(gt,Ut,W,qt,!1),et!==null&&he!==null&&K_(gt,he,et,qt,!0)))}t:{if(W=Z?mn(Z):window,et=W.nodeName&&W.nodeName.toLowerCase(),et==="select"||et==="input"&&W.type==="file")var Gt=lm;else if(sm(W))if(um)Gt=NS;else{Gt=DS;var Te=wS}else et=W.nodeName,!et||et.toLowerCase()!=="input"||W.type!=="checkbox"&&W.type!=="radio"?Z&&Dc(Z.elementType)&&(Gt=lm):Gt=US;if(Gt&&(Gt=Gt(t,Z))){om(gt,Gt,i,rt);break t}Te&&Te(t,W,Z)}switch(Te=Z?mn(Z):window,t){case"focusin":(sm(Te)||Te.contentEditable==="true")&&($r=Te,qc=Z,mo=null);break;case"focusout":mo=qc=$r=null;break;case"mousedown":Yc=!0;break;case"contextmenu":case"mouseup":case"dragend":Yc=!1,_m(gt,i,rt);break;case"selectionchange":if(OS)break;case"keydown":case"keyup":_m(gt,i,rt)}var Jt;if(Hc)t:{switch(t){case"compositionstart":var re="onCompositionStart";break t;case"compositionend":re="onCompositionEnd";break t;case"compositionupdate":re="onCompositionUpdate";break t}re=void 0}else Jr?am(t,i)&&(re="onCompositionEnd"):t==="keydown"&&i.keyCode===229&&(re="onCompositionStart");re&&(em&&i.locale!=="ko"&&(Jr||re!=="onCompositionStart"?re==="onCompositionEnd"&&Jr&&(Jt=Kp()):(ba=rt,Pc="value"in ba?ba.value:ba.textContent,Jr=!0)),Te=wu(Z,re),0<Te.length&&(re=new $p(re,t,null,i,rt),gt.push({event:re,listeners:Te}),Jt?re.data=Jt:(Jt=rm(i),Jt!==null&&(re.data=Jt)))),(Jt=TS?bS(t,i):AS(t,i))&&(re=wu(Z,"onBeforeInput"),0<re.length&&(Te=new $p("onBeforeInput","beforeinput",null,i,rt),gt.push({event:Te,listeners:re}),Te.data=Jt)),Ty(gt,t,Z,i,rt)}j_(gt,e)})}function Ho(t,e,i){return{instance:t,listener:e,currentTarget:i}}function wu(t,e){for(var i=e+"Capture",r=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=so(t,i),l!=null&&r.unshift(Ho(t,l,c)),l=so(t,e),l!=null&&r.push(Ho(t,l,c))),t.tag===3)return r;t=t.return}return[]}function Cy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function K_(t,e,i,r,l){for(var c=e._reactName,g=[];i!==null&&i!==r;){var E=i,P=E.alternate,Z=E.stateNode;if(E=E.tag,P!==null&&P===r)break;E!==5&&E!==26&&E!==27||Z===null||(P=Z,l?(Z=so(i,c),Z!=null&&g.unshift(Ho(i,Z,P))):l||(Z=so(i,c),Z!=null&&g.push(Ho(i,Z,P)))),i=i.return}g.length!==0&&t.push({event:e,listeners:g})}var wy=/\r\n?/g,Dy=/\u0000|\uFFFD/g;function Q_(t){return(typeof t=="string"?t:""+t).replace(wy,`
`).replace(Dy,"")}function J_(t,e){return e=Q_(e),Q_(t)===e}function Fe(t,e,i,r,l,c){switch(i){case"children":if(typeof r=="string")e==="body"||e==="textarea"&&r===""||Zr(t,r);else if(typeof r=="number"||typeof r=="bigint")e!=="body"&&Zr(t,""+r);else return;break;case"className":Ml(t,"class",r);break;case"tabIndex":Ml(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Ml(t,i,r);break;case"style":Wp(t,r,c);return;case"data":if(e!=="object"){Ml(t,"data",r);break}case"src":case"href":if(r===""&&(e!=="a"||i!=="href")){t.removeAttribute(i);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=El(r),t.setAttribute(i,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(i==="formAction"?(e!=="input"&&Fe(t,e,"name",l.name,l,null),Fe(t,e,"formEncType",l.formEncType,l,null),Fe(t,e,"formMethod",l.formMethod,l,null),Fe(t,e,"formTarget",l.formTarget,l,null)):(Fe(t,e,"encType",l.encType,l,null),Fe(t,e,"method",l.method,l,null),Fe(t,e,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=El(r),t.setAttribute(i,r);break;case"onClick":r!=null&&(t.onclick=Oi);return;case"onScroll":r!=null&&Se("scroll",t);return;case"onScrollEnd":r!=null&&Se("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));c?.__html!==i&&(t.innerHTML=i)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}i=El(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,""):t.removeAttribute(i);break;case"capture":case"download":r===!0?t.setAttribute(i,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(i,r):t.removeAttribute(i);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(i):t.setAttribute(i,r);break;case"popover":Se("beforetoggle",t),Se("toggle",t),yl(t,"popover",r);break;case"xlinkActuate":Ji(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":Ji(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":Ji(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":Ji(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":Ji(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":Ji(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":Ji(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":Ji(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":Ji(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":yl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=Zx.get(i)||i,yl(t,i,r);else return}we=!0}function wh(t,e,i,r,l,c){switch(i){case"style":Wp(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));c?.__html!==i&&(t.innerHTML=i)}}break;case"children":if(typeof r=="string")Zr(t,r);else if(typeof r=="number"||typeof r=="bigint")Zr(t,""+r);else return;break;case"onScroll":r!=null&&Se("scroll",t);return;case"onScrollEnd":r!=null&&Se("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Oi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Pn.hasOwnProperty(i))t:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),c=i.slice(2,l?i.length-7:void 0),e=t[kt]||null,e=e!=null?e[i]:null,typeof e=="function"&&t.removeEventListener(c,e,l),typeof r=="function")){typeof e!="function"&&e!==null&&(i in t?t[i]=null:t.hasAttribute(i)&&t.removeAttribute(i)),t.addEventListener(c,r,l);break t}we=!0,i in t?t[i]=r:r===!0?t.setAttribute(i,""):yl(t,i,r)}return}we=!0}function Rn(t,e,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Se("error",t),Se("load",t);var r=!1,l=!1,c;for(c in i)if(i.hasOwnProperty(c)){var g=i[c];if(g!=null)switch(c){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Fe(t,e,c,g,i,null)}}l&&Fe(t,e,"srcSet",i.srcSet,i,null),r&&Fe(t,e,"src",i.src,i,null);return;case"input":Se("invalid",t);var E=c=g=l=null,P=null,Z=null;for(r in i)if(i.hasOwnProperty(r)){var rt=i[r];if(rt!=null)switch(r){case"name":l=rt;break;case"type":g=rt;break;case"checked":P=rt;break;case"defaultChecked":Z=rt;break;case"value":c=rt;break;case"defaultValue":E=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(s(137,e));break;default:Fe(t,e,r,rt,i,null)}}Xp(t,c,E,P,Z,g,l,!1);return;case"select":Se("invalid",t),r=g=c=null;for(l in i)if(i.hasOwnProperty(l)&&(E=i[l],E!=null))switch(l){case"value":c=E;break;case"defaultValue":g=E;break;case"multiple":r=E;default:Fe(t,e,l,E,i,null)}e=c,i=g,t.multiple=!!r,e!=null?jr(t,!!r,e,!1):i!=null&&jr(t,!!r,i,!0);return;case"textarea":Se("invalid",t),c=l=r=null;for(g in i)if(i.hasOwnProperty(g)&&(E=i[g],E!=null))switch(g){case"value":r=E;break;case"defaultValue":l=E;break;case"children":c=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:Fe(t,e,g,E,i,null)}qp(t,r,l,c);return;case"option":for(P in i)i.hasOwnProperty(P)&&(r=i[P],r!=null)&&(P==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":Fe(t,e,P,r,i,null));return;case"dialog":Se("beforetoggle",t),Se("toggle",t),Se("cancel",t),Se("close",t);break;case"iframe":case"object":Se("load",t);break;case"video":case"audio":for(r=0;r<Fo.length;r++)Se(Fo[r],t);break;case"image":Se("error",t),Se("load",t);break;case"details":Se("toggle",t);break;case"embed":case"source":case"link":Se("error",t),Se("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Z in i)if(i.hasOwnProperty(Z)&&(r=i[Z],r!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Fe(t,e,Z,r,i,null)}return;default:if(Dc(e)){for(rt in i)i.hasOwnProperty(rt)&&(r=i[rt],r!==void 0&&wh(t,e,rt,r,i,void 0));return}}for(E in i)i.hasOwnProperty(E)&&(r=i[E],r!=null&&Fe(t,e,E,r,i,null))}var Uy={};function Ny(t,e,i,r){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,g=null,E=null,P=null,Z=null,rt=null;for(et in i){var gt=i[et];if(i.hasOwnProperty(et)&&gt!=null)switch(et){case"checked":break;case"value":break;case"defaultValue":P=gt;default:r.hasOwnProperty(et)||Fe(t,e,et,null,r,gt)}}for(var W in r){var et=r[W];if(gt=i[W],r.hasOwnProperty(W)&&(et!=null||gt!=null))switch(W){case"type":et!==gt&&(we=!0),c=et;break;case"name":et!==gt&&(we=!0),l=et;break;case"checked":et!==gt&&(we=!0),Z=et;break;case"defaultChecked":et!==gt&&(we=!0),rt=et;break;case"value":et!==gt&&(we=!0),g=et;break;case"defaultValue":et!==gt&&(we=!0),E=et;break;case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(s(137,e));break;default:et!==gt&&Fe(t,e,W,et,r,gt)}}Cc(t,g,E,P,Z,rt,c,l);return;case"select":et=g=E=W=null;for(c in i)if(P=i[c],i.hasOwnProperty(c)&&P!=null)switch(c){case"value":break;case"multiple":et=P;default:r.hasOwnProperty(c)||Fe(t,e,c,null,r,P)}for(l in r)if(c=r[l],P=i[l],r.hasOwnProperty(l)&&(c!=null||P!=null))switch(l){case"value":c!==P&&(we=!0),W=c;break;case"defaultValue":c!==P&&(we=!0),E=c;break;case"multiple":c!==P&&(we=!0),g=c;default:c!==P&&Fe(t,e,l,c,r,P)}e=E,i=g,r=et,W!=null?jr(t,!!i,W,!1):!!r!=!!i&&(e!=null?jr(t,!!i,e,!0):jr(t,!!i,i?[]:"",!1));return;case"textarea":et=W=null;for(E in i)if(l=i[E],i.hasOwnProperty(E)&&l!=null&&!r.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Fe(t,e,E,null,r,l)}for(g in r)if(l=r[g],c=i[g],r.hasOwnProperty(g)&&(l!=null||c!=null))switch(g){case"value":l!==c&&(we=!0),W=l;break;case"defaultValue":l!==c&&(we=!0),et=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==c&&Fe(t,e,g,l,r,c)}kp(t,W,et);return;case"option":for(var Ut in i)W=i[Ut],i.hasOwnProperty(Ut)&&W!=null&&!r.hasOwnProperty(Ut)&&(Ut==="selected"?t.selected=!1:Fe(t,e,Ut,null,r,W));for(P in r)W=r[P],et=i[P],r.hasOwnProperty(P)&&W!==et&&(W!=null||et!=null)&&(P==="selected"?(W!==et&&(we=!0),t.selected=W&&typeof W!="function"&&typeof W!="symbol"):Fe(t,e,P,W,r,et));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var qt in i)W=i[qt],i.hasOwnProperty(qt)&&W!=null&&!r.hasOwnProperty(qt)&&Fe(t,e,qt,null,r,W);for(Z in r)if(W=r[Z],et=i[Z],r.hasOwnProperty(Z)&&W!==et&&(W!=null||et!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(s(137,e));break;default:Fe(t,e,Z,W,r,et)}return;default:if(Dc(e)){for(var he in i)W=i[he],i.hasOwnProperty(he)&&W!==void 0&&!r.hasOwnProperty(he)&&wh(t,e,he,void 0,r,W);for(rt in r)W=r[rt],et=i[rt],!r.hasOwnProperty(rt)||W===et||W===void 0&&et===void 0||wh(t,e,rt,W,r,et);return}}for(var j in i)W=i[j],i.hasOwnProperty(j)&&W!=null&&!r.hasOwnProperty(j)&&Fe(t,e,j,null,r,W);for(gt in r)W=r[gt],et=i[gt],!r.hasOwnProperty(gt)||W===et||W==null&&et==null||Fe(t,e,gt,W,r,et)}function $_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Ly(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,i=performance.getEntriesByType("resource"),r=0;r<i.length;r++){var l=i[r],c=l.transferSize,g=l.initiatorType,E=l.duration;if(c&&E&&$_(g)){for(g=0,E=l.responseEnd,r+=1;r<i.length;r++){var P=i[r],Z=P.startTime;if(Z>E)break;var rt=P.transferSize,gt=P.initiatorType;rt&&$_(gt)&&(P=P.responseEnd,g+=rt*(P<E?1:(E-Z)/(P-Z)))}if(--r,e+=8*(c+g)/(l.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Dh=null,Uh=null;function Go(t){return t.nodeType===9?t:t.ownerDocument}function tv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function ev(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function nv(t,e,i,r){return i=Go(i).createElement(t),i[wt]=r,i[kt]=e,Rn(i,t,e),Ce(i),i}function Nh(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Lh=null;function Oy(){var t=window.event;return t&&t.type==="popstate"?t===Lh?!1:(Lh=t,!0):(Lh=null,!1)}var Oh=typeof setTimeout=="function"?setTimeout:void 0,Py=typeof clearTimeout=="function"?clearTimeout:void 0,iv=typeof Promise=="function"?Promise:void 0,av=typeof requestAnimationFrame=="function"?requestAnimationFrame:Oh,zy=typeof queueMicrotask=="function"?queueMicrotask:typeof iv<"u"?function(t){return iv.resolve(null).then(t).catch(Iy)}:Oh;function Iy(t){setTimeout(function(){throw t})}function qa(t){return t==="head"}function rv(t,e){var i=e,r=0;do{var l=i.nextSibling;if(t.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(r===0){t.removeChild(l),Ns(e);return}r--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")r++;else if(i==="html")Vh(t.ownerDocument.documentElement);else if(i==="head"){i=t.ownerDocument.head,Vh(i);for(var c=i.firstChild;c;){var g=c.nextSibling,E=c.nodeName;c[Ne]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&c.rel.toLowerCase()==="stylesheet"||i.removeChild(c),c=g}}else i==="body"&&Vh(t.ownerDocument.body);i=l}while(i);Ns(e)}function sv(t,e){var i=t;t=0;do{var r=i.nextSibling;if(i.nodeType===1?e?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(e?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),r&&r.nodeType===8)if(i=r.data,i==="/$"){if(t===0)break;t--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||t++;i=r}while(i)}function ov(t,e,i){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,i!=null&&(t.style.viewTransitionClass=i),i=getComputedStyle(t),i.display==="inline"){if(e=t.getClientRects(),e.length===1)var r=1;else for(var l=r=0;l<e.length;l++){var c=e[l];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+i.paddingTop,t.marginBottom="-"+i.paddingBottom)}}function lv(t,e){t=t.style,e=e.style;var i=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(i=e.display,t.display=i==null||typeof i=="boolean"?"":i,i=e.margin,i!=null?t.margin=i:(i=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=i==null||typeof i=="boolean"?"":i,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function By(t,e,i){return i=i.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=i.innerHeight&&t.left<=i.innerWidth}}function Ph(t){var e=t.getBoundingClientRect(),i=getComputedStyle(t);return By(e,i,t)}function Fy(t){return t.documentElement.clientHeight}function Hy(t){this.addEventListener("load",t),this.addEventListener("error",t)}function Gy(t,e,i,r,l,c,g,E,P){var Z=e.nodeType===9?e:e.ownerDocument;try{var rt=Z.startViewTransition({update:function(){var W=Z.defaultView,et=W.navigation&&W.navigation.transition,Ut=Z.fonts.status;r();var qt=[];if(Ut==="loaded"&&(Fy(Z),Z.fonts.status==="loading"&&qt.push(Z.fonts.ready)),Ut=qt.length,t!==null)for(var he=t.suspenseyImages,j=0,X=0;X<he.length;X++){var $=he[X];if(!$.complete){var pt=$.getBoundingClientRect();if(0<pt.bottom&&0<pt.right&&pt.top<W.innerHeight&&pt.left<W.innerWidth){if(j+=wv($),j>Nu){qt.length=Ut;break}$=new Promise(Hy.bind($)),qt.push($)}}}if(0<qt.length)return W=Promise.race([Promise.all(qt),new Promise(function(Gt){return setTimeout(Gt,500)})]).then(l,l),(et?Promise.allSettled([et.finished,W]):W).then(c,c);if(l(),et)return et.finished.then(c,c);c()},types:i});Z.__reactViewTransition=rt;var gt=[];return rt.ready.then(function(){for(var W=Z.documentElement.getAnimations({subtree:!0}),et=0;et<W.length;et++){var Ut=W[et],qt=Ut.effect,he=qt.pseudoElement;if(he!=null&&he.startsWith("::view-transition")){gt.push(Ut),Ut=qt.getKeyframes();for(var j=he=void 0,X=!0,$=0;$<Ut.length;$++){var pt=Ut[$],Gt=pt.width;if(he===void 0)he=Gt;else if(he!==Gt){X=!1;break}if(Gt=pt.height,j===void 0)j=Gt;else if(j!==Gt){X=!1;break}delete pt.width,delete pt.height,pt.transform==="none"&&delete pt.transform}X&&he!==void 0&&j!==void 0&&(qt.setKeyframes(Ut),X=getComputedStyle(qt.target,qt.pseudoElement),X.width!==he||X.height!==j)&&(X=Ut[0],X.width=he,X.height=j,X=Ut[Ut.length-1],X.width=he,X.height=j,qt.setKeyframes(Ut))}}g()},function(W){Z.__reactViewTransition===rt&&(Z.__reactViewTransition=null);try{typeof W=="object"&&W!==null&&W.name==="InvalidStateError"&&(W.message==="View transition was skipped because document visibility state is hidden."||W.message==="Skipping view transition because document visibility state has become hidden."||W.message==="Skipping view transition because viewport size changed."||W.message==="Transition was aborted because of invalid state")&&(W=null),W!==null&&P(W)}finally{r(),l(),g()}}),rt.finished.finally(function(){for(var W=0;W<gt.length;W++)gt[W].cancel();Z.__reactViewTransition===rt&&(Z.__reactViewTransition=null),E()}),rt}catch{return r(),l(),g(),null}}function Ur(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Ur.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:L({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)},Ur.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,i=t.getAnimations({subtree:!0}),r=[],l=0;l<i.length;l++){var c=i[l].effect;c!==null&&c.target===t&&c.pseudoElement===e&&r.push(i[l])}return r},Ur.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function uv(t){return{name:t,group:new Ur("group",t),imagePair:new Ur("image-pair",t),old:new Ur("old",t),new:new Ur("new",t)}}function ai(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ai.prototype.addEventListener=function(t,e,i){var r=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(r=i.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(fv(c,t,e,i)===-1){var g=this,E=e;i!=null&&typeof i!="boolean"&&i.once===!0&&(E=function(P){g.removeEventListener(t,e,i),typeof e=="function"?e.call(this,P):e.handleEvent(P)}),r!==null&&(l=g.removeEventListener.bind(g,t,e,i),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=As(i),c.push({type:t,listener:e,optionsOrUseCapture:i,attachedListener:E,cleanup:l}),p(this._fragmentFiber.child,!1,Vy,t,E,r)}this._eventListeners=c}};function Vy(t,e,i,r){return y(t).addEventListener(e,i,r),!1}ai.prototype.removeEventListener=function(t,e,i){var r=this._eventListeners;if(r!==null&&(e=fv(r,t,e,i),e!==-1)){var l=r[e];i=l.attachedListener;var c=l.cleanup;l=As(l.optionsOrUseCapture),p(this._fragmentFiber.child,!1,Xy,t,i,l),r.splice(e,1),c!==null&&c()}};function Xy(t,e,i,r){return y(t).removeEventListener(e,i,r),!1}function As(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function cv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function fv(t,e,i,r){if(t.length===0)return-1;r=cv(r);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===e&&c.listener===i&&cv(c.optionsOrUseCapture)===r)return l}return-1}ai.prototype.dispatchEvent=function(t){var e=S(this._fragmentFiber);if(e===null)return!0;e=y(e);var i=this._eventListeners;if(i!==null&&0<i.length||!t.bubbles){var r=e.nodeType===9?e.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var c=i[l];r.addEventListener(c.type,c.attachedListener,As(c.optionsOrUseCapture))}if(e.appendChild(r),t=r.dispatchEvent(t),i)for(l=0;l<i.length;l++)c=i[l],r.removeEventListener(c.type,c.attachedListener,As(c.optionsOrUseCapture));return e.removeChild(r),t}return e.dispatchEvent(t)},ai.prototype.focus=function(t){p(this._fragmentFiber.child,!0,hv,t,void 0,void 0)};function hv(t,e){return t.tag===6?!1:(t=y(t),eM(t,e))}ai.prototype.focusLast=function(t){var e=[];p(this._fragmentFiber.child,!0,zh,e,void 0,void 0);for(var i=e.length-1;0<=i&&!hv(e[i],t);i--);};function zh(t,e){return e.push(t),!1}ai.prototype.blur=function(){var t=S(this._fragmentFiber);t!==null&&(t=y(t),t=Go(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,ky,t,void 0,void 0))};function ky(t,e){return t.tag===6?!1:(t=y(t),t===e||t.contains(e)?(e.blur(),!0):!1)}ai.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,qy,t,void 0,void 0)};function qy(t,e){return t.tag===6||(t=y(t),e.observe(t)),!1}ai.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),p(this._fragmentFiber.child,!1,Yy,t,void 0,void 0);for(var i=e=0;i<Ai.length;i++){var r=Ai[i];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Ai[e++]=r}Ai.length=e}};function Yy(t,e){return t.tag===6||(t=y(t),e.unobserve(t)),!1}var Ai=[],Ih=!1;function Wy(t,e,i){Ai.push({fragmentInstance:t,observer:e,instance:i}),Ih||(Ih=!0,nM(function(){Ih=!1;var r=Ai;Ai=[];for(var l=0;l<r.length;l++){var c=r[l];c.observer.unobserve(c.instance)}}))}ai.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,jy,t,void 0,void 0),t};function jy(t,e){if(t.tag===6){t=t.stateNode;var i=t.ownerDocument.createRange();i.selectNodeContents(t),e.push.apply(e,i.getClientRects())}else t=y(t),e.push.apply(e,t.getClientRects());return!1}ai.prototype.getRootNode=function(t){var e=S(this._fragmentFiber);return e===null?this:y(e).getRootNode(t)},ai.prototype.compareDocumentPosition=function(t){var e=S(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];p(this._fragmentFiber.child,!1,zh,i,void 0,void 0);var r=y(e);if(i.length===0){if(i=r,M(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(i=e)}e=this._fragmentFiber;var l=r=i.compareDocumentPosition(t);return i===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=b(e)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=y(i).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=y(i[0]),l=y(i[i.length-1]);var c=M(this._fragmentFiber)?e.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=e.compareDocumentPosition(t),E=l.compareDocumentPosition(t),P=g&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=r&&c&&g&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,e=r&&e===t||c&&l===t||P||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&e===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Zy(e,this._fragmentFiber,i[0],i[i.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Zy(t,e,i,r,l){var c=Le(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===e||c.alternate===e)){i=!0;break t}c=c.return}i=!1}return i}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=e,e=S(e);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==e&&c.alternate!==e)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!c)&&!(e=c===i)&&(e=I(i,c,H),e===null?e=!1:(p(e,!0,O,c,i),c=v,v=null,e=c!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!c)&&!(e=c===r)&&(e=I(r,c,H),e===null?e=!1:(p(e,!0,D,c,r),c=v,z=v=null,e=c!==null)),e):!1}function dv(t,e){var i=t.ownerDocument.createRange();i.selectNodeContents(t),t=i.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ai.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var e=[];p(this._fragmentFiber.child,!1,zh,e,void 0,void 0);var i=t!==!1;if(e.length===0){var r=b(this._fragmentFiber);if(r=i?r[1]||r[0]||S(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=y(r),dv(t,i);return}if(r=y(r),r.nodeType!==9){if(r.nodeType===11){i="host"in r?r.host:null,i!==null&&i.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=i?e.length-1:0;r!==(i?-1:e.length);){var l=e[r];l.tag===6?(l=y(l),dv(l,i)):y(l).scrollIntoView(t),r+=i?-1:1}};function Ky(t,e){return t=y(t),pv(t,e),!1}function pv(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function mv(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.addEventListener(l.type,l.attachedListener,As(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){for(var g=0,E=0;E<Ai.length;E++){var P=Ai[E];(P.fragmentInstance!==e||P.observer!==c||P.instance!==t)&&(Ai[g++]=P)}Ai.length=g,c.observe(t)}),pv(t,e))}function Qy(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.removeEventListener(l.type,l.attachedListener,As(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){typeof c.rootMargin=="string"?Wy(e,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function Bh(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var i=e;switch(e=e.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":Bh(i),te(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}t.removeChild(i)}}function Jy(t,e,i,r){for(;t.nodeType===1;){var l=i;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Ne])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=mi(t.nextSibling),t===null)break}return null}function $y(t,e,i){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=mi(t.nextSibling),t===null))return null;return t}function gv(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=mi(t.nextSibling),t===null))return null;return t}function Fh(t){return t.data==="$?"||t.data==="$~"}function Hh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function tM(t,e){var i=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||i.readyState!=="loading")e();else{var r=function(){e(),i.removeEventListener("DOMContentLoaded",r)};i.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function mi(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Gh=null;function _v(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="/$"||i==="/&"){if(e===0)return mi(t.nextSibling);e--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||e++}t=t.nextSibling}return null}function vv(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(e===0)return t;e--}else i!=="/$"&&i!=="/&"||e++}t=t.previousSibling}return null}function eM(t,e){function i(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",i,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",i,!0)}return r}function nM(t){av(function(){av(function(e){return t(e)})})}function xv(t,e,i){switch(e=Go(i),t){case"html":if(t=e.documentElement,!t)throw Error(s(452));return t;case"head":if(t=e.head,!t)throw Error(s(453));return t;case"body":if(t=e.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Sv(t,e,i){for(var r in i){var l=i[r];i.hasOwnProperty(r)&&l!=null&&Fe(t,e,r,null,Uy,l)}i.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Oi&&(t.onclick=null),te(t)}function Vh(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);te(t)}var gi=new Map,yv=new Set;function Vo(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var fa=Yt.d;Yt.d={f:iM,r:aM,D:rM,C:sM,L:oM,m:lM,X:cM,S:uM,M:fM};function iM(){var t=fa.f(),e=Eu();return t||e}function aM(t){var e=me(t);e!==null&&e.tag===5&&e.type==="form"?Eg(e):fa.r(t)}var Rs=typeof document>"u"?null:document;function Mv(t,e,i){var r=Rs;if(r&&typeof e=="string"&&e){var l=li(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),yv.has(l)||(yv.add(l),t={rel:t,crossOrigin:i,href:e},r.querySelector(l)===null&&(e=r.createElement("link"),Rn(e,"link",t),Ce(e),r.head.appendChild(e)))}}function rM(t){fa.D(t),Mv("dns-prefetch",t,null)}function sM(t,e){fa.C(t,e),Mv("preconnect",t,e)}function oM(t,e,i){fa.L(t,e,i);var r=Rs;if(r&&t&&e){var l='link[rel="preload"][as="'+li(e)+'"]';e==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+li(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+li(i.imageSizes)+'"]')):l+='[href="'+li(t)+'"]';var c=l;switch(e){case"style":c=Cs(t);break;case"script":c=ws(t)}if(!(gi.has(c)||(t=L({rel:"preload",href:e==="image"&&i&&i.imageSrcSet?void 0:t,as:e},i),gi.set(c,t),r.querySelector(l)!==null||e==="style"&&r.querySelector(Xo(c))||e==="script"&&r.querySelector(ko(c))))){var g=r.createElement("link");Rn(g,"link",t),e==="style"&&(g[Re]=!0,g.onload=g.onerror=function(){Ta(g)}),Ce(g),r.head.appendChild(g)}}}function lM(t,e){fa.m(t,e);var i=Rs;if(i&&t){var r=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+li(r)+'"][href="'+li(t)+'"]',c=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=ws(t)}if(!gi.has(c)&&(t=L({rel:"modulepreload",href:t},e),gi.set(c,t),i.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(ko(c)))return}r=i.createElement("link"),Rn(r,"link",t),Ce(r),i.head.appendChild(r)}}}function uM(t,e,i){fa.S(t,e,i);var r=Rs;if(r&&t){var l=Kn(r).hoistableStyles,c=Cs(t);e=e||"default";var g=l.get(c);if(!g){var E={loading:0,preload:null};if(g=r.querySelector(Xo(c)))E.loading=5;else{t=L({rel:"stylesheet",href:t,"data-precedence":e},i),(i=gi.get(c))&&Xh(t,i);var P=g=r.createElement("link");Ce(P),Rn(P,"link",t),P._p=new Promise(function(Z,rt){P.onload=Z,P.onerror=rt}),P.addEventListener("load",function(){E.loading|=1}),P.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Du(g,e,r)}g={type:"stylesheet",instance:g,count:1,state:E},l.set(c,g)}}}function cM(t,e){fa.X(t,e);var i=Rs;if(i&&t){var r=Kn(i).hoistableScripts,l=ws(t),c=r.get(l);c||(c=i.querySelector(ko(l)),c||(t=L({src:t,async:!0},e),(e=gi.get(l))&&kh(t,e),c=i.createElement("script"),Ce(c),Rn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function fM(t,e){fa.M(t,e);var i=Rs;if(i&&t){var r=Kn(i).hoistableScripts,l=ws(t),c=r.get(l);c||(c=i.querySelector(ko(l)),c||(t=L({src:t,async:!0,type:"module"},e),(e=gi.get(l))&&kh(t,e),c=i.createElement("script"),Ce(c),Rn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function Ev(t,e,i,r){var l=(l=qe.current)?Vo(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=Cs(i.href),e=Kn(l).hoistableStyles,r=e.get(i),r||(r={type:"style",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){t=Cs(i.href);var c=Kn(l).hoistableStyles,g=c.get(t);if(g||(l=l.ownerDocument||l,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,g),(c=l.querySelector(Xo(t)))?c._p||(g.instance=c,g.state.loading=5):(c=gi.get(t),c||(c={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},gi.set(t,c)),hM(l,t,c,g.state))),e&&r===null)throw Error(s(528,""));return g}if(e&&r!==null)throw Error(s(529,""));return null;case"script":return e=i.async,i=i.src,typeof i=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(i=ws(i),e=Kn(l).hoistableScripts,r=e.get(i),r||(r={type:"script",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Cs(t){return'href="'+li(t)+'"'}function Xo(t){return'link[rel="stylesheet"]['+t+"]"}function Tv(t){return L({},t,{"data-precedence":t.precedence,precedence:null})}function hM(t,e,i,r){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[Re]!==!0){r.loading=1;return}}else e=t.createElement("link"),e[Re]=!0,e.onload=e.onerror=Ta.bind(null,e),Rn(e,"link",i),Ce(e),t.head.appendChild(e);r.preload=e,e.addEventListener("load",function(){return r.loading|=1}),e.addEventListener("error",function(){return r.loading|=2})}function ws(t){return'[src="'+li(t)+'"]'}function ko(t){return"script[async]"+t}function bv(t,e,i){if(e.count++,e.instance===null)switch(e.type){case"style":var r=t.querySelector('style[data-href~="'+li(i.href)+'"]');if(r)return e.instance=r,Ce(r),r;var l=L({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ce(r),Rn(r,"style",l),Du(r,i.precedence,t),e.instance=r;case"stylesheet":l=Cs(i.href);var c=t.querySelector(Xo(l));if(c)return e.state.loading|=4,e.instance=c,Ce(c),c;r=Tv(i),(l=gi.get(l))&&Xh(r,l),c=(t.ownerDocument||t).createElement("link"),Ce(c);var g=c;return g._p=new Promise(function(E,P){g.onload=E,g.onerror=P}),Rn(c,"link",r),e.state.loading|=4,Du(c,i.precedence,t),e.instance=c;case"script":return c=ws(i.src),(l=t.querySelector(ko(c)))?(e.instance=l,Ce(l),l):(r=i,(l=gi.get(c))&&(r=L({},i),kh(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),Ce(l),Rn(l,"link",r),t.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(s(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(r=e.instance,e.state.loading|=4,Du(r,i.precedence,t));return e.instance}function Du(t,e,i){for(var r=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,c=l,g=0;g<r.length;g++){var E=r[g];if(E.dataset.precedence===e)c=E;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(e=i.nodeType===9?i.head:i,e.insertBefore(t,e.firstChild))}function Xh(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function kh(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Uu=null;function Av(t,e,i){if(Uu===null){var r=new Map,l=Uu=new Map;l.set(i,r)}else l=Uu,r=l.get(i),r||(r=new Map,l.set(i,r));if(r.has(t))return r;for(r.set(t,null),i=i.getElementsByTagName(t),l=0;l<i.length;l++){var c=i[l];if(!(c[Ne]||c[wt]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var g=c.getAttribute(e)||"";g=t+g;var E=r.get(g);E?E.push(c):r.set(g,[c])}}return r}function qh(t,e,i){t=t.ownerDocument||t,t.head.insertBefore(i,e==="title"?t.querySelector("head > title"):null)}function dM(t,e,i){if(i===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Rv(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function Cv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function wv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Dv(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=wv(e),t.suspenseyImages.push(e)),t=gM.bind(t),e.decode().then(t,t))}function pM(t,e,i,r){if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=Cs(r.href),c=e.querySelector(Xo(l));if(c){e=c._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=qo.bind(t),e.then(t,t)),i.state.loading|=4,i.instance=c,Ce(c);return}c=e.ownerDocument||e,r=Tv(r),(l=gi.get(l))&&Xh(r,l),c=c.createElement("link"),Ce(c);var g=c;g._p=new Promise(function(E,P){g.onload=E,g.onerror=P}),Rn(c,"link",r),i.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(i,e),(e=i.state.preload)&&(i.state.loading&3)===0&&(t.count++,i=qo.bind(t),e.addEventListener("load",i),e.addEventListener("error",i))}}var Nu=0;function mM(t,e){return t.stylesheets&&t.count===0&&Ou(t,t.stylesheets),0<t.count||0<t.imgCount?function(i){var r=setTimeout(function(){if(t.stylesheets&&Ou(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+e);0<t.imgBytes&&Nu===0&&(Nu=62500*Ly());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Ou(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Nu?50:800)+e);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function Uv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Ou(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function qo(){this.count--,Uv(this)}function gM(){this.imgCount--,Uv(this)}var Lu=null;function Ou(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Lu=new Map,e.forEach(_M,t),Lu=null,qo.call(t))}function _M(t,e){if(!(e.state.loading&4)){var i=Lu.get(t);if(i)var r=i.get(null);else{i=new Map,Lu.set(t,i);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var g=l[c];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(i.set(g.dataset.precedence,g),r=g)}r&&i.set(null,r)}l=e.instance,g=l.getAttribute("data-precedence"),c=i.get(g)||r,c===r&&i.set(null,l),i.set(g,l),this.count++,r=qo.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var Ds={$$typeof:at,Provider:null,Consumer:null,_currentValue:B,_currentValue2:B,_threadCount:0};function vM(t,e,i,r,l,c,g,E,P){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ro(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ro(0),this.hiddenUpdates=ro(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=P,this.transitionTypes=null,this.incompleteTransitions=new Map}function Nv(t,e,i,r,l,c,g,E,P,Z,rt,gt){return t=new vM(t,e,i,g,P,Z,rt,gt,E),e=1,c===!0&&(e|=24),c=Vn(3,null,null,e),t.current=c,c.stateNode=t,e=sf(),e.refCount++,t.pooledCache=e,e.refCount++,c.memoizedState={element:r,isDehydrated:i,cache:e},cf(c),t}function Lv(t){return t?(t=ns,t):ns}function Ov(t,e,i,r,l,c){l=Lv(l),r.context===null?r.context=l:r.pendingContext=l,r=La(e),r.payload={element:i},c=c===void 0?null:c,c!==null&&(r.callback=c),i=Oa(t,r,e),i!==null&&(Yn(i,t,e),Mo(i,t,e))}function Pv(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var i=t.retryLane;t.retryLane=i!==0&&i<e?i:e}}function Yh(t,e){Pv(t,e),(t=t.alternate)&&Pv(t,e)}function zv(t){if(t.tag===13||t.tag===31){var e=pr(t,67108864);e!==null&&Yn(e,t,67108864),Yh(t,67108864)}}function Iv(t){if(t.tag===13||t.tag===31){var e=ii();e=ft(e);var i=pr(t,e);i!==null&&Yn(i,t,e),Yh(t,e)}}var Us=!0;function xM(t,e,i,r){var l=Et.T;Et.T=null;var c=Yt.p;try{Yt.p=2,Wh(t,e,i,r)}finally{Yt.p=c,Et.T=l}}function SM(t,e,i,r){var l=Et.T;Et.T=null;var c=Yt.p;try{Yt.p=8,Wh(t,e,i,r)}finally{Yt.p=c,Et.T=l}}function Wh(t,e,i,r){if(Us){var l=jh(r);if(l===null)Ch(t,e,r,Pu,i),Fv(t,r);else if(MM(l,t,e,i,r))r.stopPropagation();else if(Fv(t,r),e&4&&-1<yM.indexOf(t)){for(;l!==null;){var c=me(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var g=oi(c.pendingLanes);if(g!==0){var E=c;for(E.pendingLanes|=2,E.entangledLanes|=2;g;){var P=1<<31-Dn(g);E.entanglements[1]|=P,g&=~P}ki(c),(Oe&6)===0&&(Su=k()+500,Bo(0))}}break;case 31:case 13:E=pr(c,2),E!==null&&Yn(E,c,2),Eu(),Yh(c,2)}if(c=jh(r),c===null&&Ch(t,e,r,Pu,i),c===l)break;l=c}l!==null&&r.stopPropagation()}else Ch(t,e,r,null,i)}}function jh(t){return t=Nc(t),Zh(t)}var Pu=null;function Zh(t){if(Pu=null,t=Le(t),t!==null){var e=f(t);if(e===null)t=null;else{var i=e.tag;if(i===13){if(t=h(e),t!==null)return t;t=null}else if(i===31){if(t=d(e),t!==null)return t;t=null}else if(i===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Pu=t,null}function Bv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(At()){case Dt:return 2;case Vt:return 8;case yt:case _t:return 32;case Wt:return 268435456;default:return 32}default:return 32}}var Kh=!1,Ya=null,Wa=null,ja=null,Yo=new Map,Wo=new Map,Za=[],yM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Fv(t,e){switch(t){case"focusin":case"focusout":Ya=null;break;case"dragenter":case"dragleave":Wa=null;break;case"mouseover":case"mouseout":ja=null;break;case"pointerover":case"pointerout":Yo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Wo.delete(e.pointerId)}}function jo(t,e,i,r,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:e,domEventName:i,eventSystemFlags:r,nativeEvent:c,targetContainers:[l]},e!==null&&(e=me(e),e!==null&&zv(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t)}function MM(t,e,i,r,l){switch(e){case"focusin":return Ya=jo(Ya,t,e,i,r,l),!0;case"dragenter":return Wa=jo(Wa,t,e,i,r,l),!0;case"mouseover":return ja=jo(ja,t,e,i,r,l),!0;case"pointerover":var c=l.pointerId;return Yo.set(c,jo(Yo.get(c)||null,t,e,i,r,l)),!0;case"gotpointercapture":return c=l.pointerId,Wo.set(c,jo(Wo.get(c)||null,t,e,i,r,l)),!0}return!1}function Hv(t){var e=Le(t.target);if(e!==null){var i=f(e);if(i!==null){if(e=i.tag,e===13){if(e=h(i),e!==null){t.blockedOn=e,It(t.priority,function(){Iv(i)});return}}else if(e===31){if(e=d(i),e!==null){t.blockedOn=e,It(t.priority,function(){Iv(i)});return}}else if(e===3&&i.stateNode.current.memoizedState.isDehydrated){t.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}t.blockedOn=null}function zu(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var i=jh(t.nativeEvent);if(i===null){i=t.nativeEvent;var r=new i.constructor(i.type,i);Uc=r,i.target.dispatchEvent(r),Uc=null}else return e=me(i),e!==null&&zv(e),t.blockedOn=i,!1;e.shift()}return!0}function Gv(t,e,i){zu(t)&&i.delete(e)}function EM(){Kh=!1,Ya!==null&&zu(Ya)&&(Ya=null),Wa!==null&&zu(Wa)&&(Wa=null),ja!==null&&zu(ja)&&(ja=null),Yo.forEach(Gv),Wo.forEach(Gv)}function Iu(t,e){t.blockedOn===e&&(t.blockedOn=null,Kh||(Kh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,EM)))}var Bu=null;function Vv(t){Bu!==t&&(Bu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Bu===t&&(Bu=null);for(var e=0;e<t.length;e+=3){var i=t[e],r=t[e+1],l=t[e+2];if(typeof r!="function"){if(Zh(r||i)===null)continue;break}var c=me(i);c!==null&&(t.splice(e,3),e-=3,Uf(c,{pending:!0,data:l,method:i.method,action:r},r,l))}}))}function Ns(t){function e(P){return Iu(P,t)}Ya!==null&&Iu(Ya,t),Wa!==null&&Iu(Wa,t),ja!==null&&Iu(ja,t),Yo.forEach(e),Wo.forEach(e);for(var i=0;i<Za.length;i++){var r=Za[i];r.blockedOn===t&&(r.blockedOn=null)}for(;0<Za.length&&(i=Za[0],i.blockedOn===null);)Hv(i),i.blockedOn===null&&Za.shift();if(i=(t.ownerDocument||t).$$reactFormReplay,i!=null)for(r=0;r<i.length;r+=3){var l=i[r],c=i[r+1],g=l[kt]||null;if(typeof c=="function")g||Vv(i);else if(g){var E=null;if(c&&c.hasAttribute("formAction")){if(l=c,g=c[kt]||null)E=g.formAction;else if(Zh(l)!==null)continue}else E=g.action;typeof E=="function"?i[r+1]=E:(i.splice(r,3),r-=3),Vv(i)}}}function Xv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(g){return l=g})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),r||setTimeout(i,20)}function i(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(i,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function Qh(t){this._internalRoot=t}Fu.prototype.render=Qh.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(s(409));var i=e.current,r=ii();Ov(i,r,t,e,null,null)},Fu.prototype.unmount=Qh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Ov(t.current,2,null,t,null,null),Eu(),e[ee]=null}};function Fu(t){this._internalRoot=t}Fu.prototype.unstable_scheduleHydration=function(t){if(t){var e=Tt();t={blockedOn:null,target:t,priority:e};for(var i=0;i<Za.length&&e!==0&&e<Za[i].priority;i++);Za.splice(i,0,t),i===0&&Hv(t)}};var kv=n.version;if(kv!=="19.3.1")throw Error(s(527,kv,"19.3.1"));Yt.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(e),t=t!==null?x(t):null,t=t===null?null:t.stateNode,t};var TM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Et,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Hu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Hu.isDisabled&&Hu.supportsFiber)try{Me=Hu.inject(TM),$e=Hu}catch{}}return Ko.createRoot=function(t,e){if(!u(t))throw Error(s(299));var i=!1,r="",l=Lg,c=Og,g=Pg;return e!=null&&(e.unstable_strictMode===!0&&(i=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(c=e.onCaughtError),e.onRecoverableError!==void 0&&(g=e.onRecoverableError)),e=Nv(t,1,!1,null,null,i,r,null,l,c,g,Xv),t[ee]=e.current,Rh(t),new Qh(e)},Ko.hydrateRoot=function(t,e,i){if(!u(t))throw Error(s(299));var r=!1,l="",c=Lg,g=Og,E=Pg,P=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(c=i.onUncaughtError),i.onCaughtError!==void 0&&(g=i.onCaughtError),i.onRecoverableError!==void 0&&(E=i.onRecoverableError),i.formState!==void 0&&(P=i.formState)),e=Nv(t,1,!0,e,i??null,r,l,P,c,g,E,Xv),e.context=Lv(null),i=e.current,r=ii(),r=ft(r),l=La(r),l.callback=null,Oa(i,l,r),i=r,e.current.lanes=i,fr(e,i),ki(e),t[ee]=e.current,Rh(t),new Fu(e)},Ko.version="19.3.1",Ko}var t0;function OM(){if(t0)return $h.exports;t0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),$h.exports=LM(),$h.exports}var PM=OM(),ve=Cp();const cx=[["classic","Classic"],["modern-glow","Modern Glow"],["roman","Roman"],["slim","Slim"],["skeuomorphic","Skeuomorphic"],["aurora","Aurora"],["premium","Premium"],["futuristic","Futuristic"]];function zM(o){return cx.some(([n])=>n===o)}const e0=new Map;function IM({now:o,zone:n,silent:a}){const s=new Intl.DateTimeFormat("en-US",{timeZone:n,month:"2-digit",day:"2-digit"}).formatToParts(o),u=s.find(I=>I.type==="day").value,f=s.find(I=>I.type==="month").value,h=f+"/"+u,[d,_]=ve.useState({key:"",events:[]}),[m,x]=ve.useState(0),[p,S]=ve.useState(!1),[M,b]=ve.useState(0);ve.useEffect(()=>{const I=new AbortController;x(0),S(!1);const L=e0.get(h);if(L){_({key:h,events:L});return}_({key:h,events:[]});async function U(){try{const A=await fetch("/history/"+f+"-"+u+".json",{signal:I.signal});if(!A.ok)throw Error();const C=await A.json();if(!Array.isArray(C.events))throw Error();const Y=C.events.filter(F=>Number.isFinite(F.year)&&typeof(F.title||F.text)=="string"&&(F.title||F.text).length>0).slice(0,10);if(!Y.length)throw Error();if(I.signal.aborted)return;e0.set(h,Y),_({key:h,events:Y})}catch{I.signal.aborted||S(!0)}}return U(),()=>I.abort()},[h,M]);const R=d.key===h?d.events:[],y=R.length;ve.useEffect(()=>{if(y<2)return;let I,L=Math.floor(Date.now()/6e4);const U=()=>{const A=Math.floor(Date.now()/6e4),C=A-L;L=A,C>0&&x(G=>(G+C)%y),window.clearTimeout(I),I=window.setTimeout(U,6e4-Date.now()%6e4)};return I=window.setTimeout(U,6e4-Date.now()%6e4),document.addEventListener("visibilitychange",U),()=>{window.clearTimeout(I),document.removeEventListener("visibilitychange",U)}},[h,y]);const v=R[m%Math.max(1,y)],z=v?.pages?.find(I=>I.thumbnail)||v?.pages?.[0],[O,D]=ve.useState(""),H=v?.imageUrl||z?.thumbnail?.source;return lt.jsxs("section",{className:"journey","aria-label":"On this day",children:[lt.jsxs("div",{className:"journey-heading",children:[lt.jsx("div",{className:"journey-kicker",children:"ON THIS DAY"}),lt.jsxs("div",{className:"journey-controls"+(a?" journey-controls-hidden":""),children:[lt.jsx("button",{"aria-label":"Previous event",disabled:y<2,onClick:()=>x(I=>(I+y-1)%y),children:"‹"}),lt.jsxs("span",{children:[String(y?m%y+1:0).padStart(2,"0")," /"," ",String(y).padStart(2,"0")]}),lt.jsx("button",{"aria-label":"Next event",disabled:y<2,onClick:()=>x(I=>(I+1)%y),children:"›"})]})]}),v?lt.jsxs("article",{className:"journey-event"+(H&&H!==O?"":" journey-event-text-only"),children:[H&&H!==O&&lt.jsx("img",{src:H,alt:"",onError:()=>D(H)}),lt.jsxs("div",{className:"journey-copy",children:[lt.jsx("div",{className:"journey-year",children:v.year<0?Math.abs(v.year)+" BC":v.year}),v.category&&lt.jsxs("div",{className:"journey-category",children:[v.category.replace(/[-_]/g," "),v.region&&v.region!=="Global"?" · "+v.region:""]}),v.text&&v.title&&v.text!==v.title?lt.jsxs(lt.Fragment,{children:[lt.jsx("h2",{children:v.title}),lt.jsx("p",{children:v.text})]}):lt.jsx("p",{children:v.title||v.text}),lt.jsxs("div",{className:"journey-attribution",children:[(v.sourceUrl||z?.content_urls?.desktop?.page)&&lt.jsxs("a",{className:"journey-source",href:v.sourceUrl||z?.content_urls?.desktop?.page,target:"_blank",rel:"noreferrer",children:["Source · ",v.sourceName||"Original article"]}),lt.jsxs("details",{className:"journey-license",children:[lt.jsx("summary",{children:"Licence"}),lt.jsx("p",{children:v.license||"Attribution at source"})]})]})]})]},h+"-"+m):lt.jsx("div",{className:"journey-empty",children:p?lt.jsxs(lt.Fragment,{children:[lt.jsx("p",{children:"Historical events are unavailable."}),lt.jsx("button",{onClick:()=>b(I=>I+1),children:"Try again"})]}):lt.jsx("p",{children:"Discovering the past…"})})]})}function n0({zone:o,face:n,pulseEnabled:a=!1,design:s="classic",now:u}){const f=ve.useRef(null),h=ve.useRef(null),d=ve.useRef(null);ve.useEffect(()=>{const L=new Intl.DateTimeFormat("en-GB",{timeZone:o,hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"}),U=matchMedia("(prefers-reduced-motion: reduce)").matches;let A=null,C=-1/0;return(()=>{const Y=u??new Date,F=Object.fromEntries(L.formatToParts(Y).map(Ot=>[Ot.type,Ot.value])),st=Number(F.hour)*60+Number(F.minute);A!==null&&st!==A&&Number(F.second)<=1&&a&&!U&&!document.hidden&&(C=performance.now(),Number(F.minute)===0&&d.current?.animate([{transform:"scale(0.03)",opacity:.85},{transform:"scale(9)",opacity:0}],{duration:5e3,easing:"ease-out"})),A=st;const at=(performance.now()-C)/4e3,q=at*120,it=h.current;if(it)for(let Ot=0;Ot<it.children.length;Ot++){const ne=q-Ot,ye=at>=0&&at<1.35&&ne>=0&&ne<42?Math.pow(1-ne/42,1.7):0;it.children[Ot].setAttribute("opacity",String(ye))}const K=Number(F.second)+(U?0:Y.getMilliseconds()/1e3),vt=Number(F.minute)+K/60;[(Number(F.hour)%12+vt/60)*30,vt*6,K*6].forEach((Ot,ne)=>f.current?.children[ne]?.setAttribute("transform","rotate("+Ot+" 160 160)"))})(),()=>{}},[o,a,u]);const _=s==="garden",m=s==="constellation",x=s==="slim",p=s==="glass",S=s==="premium",M=s==="aurora",b=s==="skeuomorphic",R=s==="classic-gold"||s==="roman"||s==="elegant",y=s==="futuristic",v=s==="modern-glow",z=s==="minimal",O=s==="classic",D=x?"#F3AECF":M?"#F1FFAD":p||S?"#e7edf5":_?"#ffd3c4":m?"#ffe3a2":M?"#b8eaff":R?"#f4ce88":y?"#c78aff":v?"#cceeff":z?"#ffffff":"currentColor",H=x?"#F3AECF":M?"#A3E635":b?"#ef5555":_?"#f5a1b5":M?"#b98aff":y?"#62dfff":v?"#56caff":R?"#e7a74f":"#dcac78",I=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];return lt.jsxs("svg",{className:"clock",viewBox:"0 0 320 320",role:"img","aria-label":"Analog clock",style:{overflow:"visible"},children:[lt.jsxs("defs",{children:[lt.jsxs("linearGradient",{id:"clock-metal",x2:"1",y2:"1",children:[lt.jsx("stop",{stopColor:"#ffffff"}),lt.jsx("stop",{offset:".25",stopColor:"#727b88"}),lt.jsx("stop",{offset:".55",stopColor:"#f5f7fa"}),lt.jsx("stop",{offset:"1",stopColor:"#8b929e"})]}),lt.jsxs("linearGradient",{id:"clock-gold",x2:"1",y2:"1",children:[lt.jsx("stop",{stopColor:"#fff0b8"}),lt.jsx("stop",{offset:".45",stopColor:"#a96b25"}),lt.jsx("stop",{offset:".7",stopColor:"#ffe2a0"}),lt.jsx("stop",{offset:"1",stopColor:"#bd853c"})]}),lt.jsxs("linearGradient",{id:"clock-aurora",x2:"1",y2:"1",children:[lt.jsx("stop",{stopColor:"#A3E635"}),lt.jsx("stop",{offset:".5",stopColor:"#D0F76A"}),lt.jsx("stop",{offset:"1",stopColor:"#F1FFAD"})]})]}),lt.jsxs("g",{"aria-hidden":"true",pointerEvents:"none",visibility:a?"visible":"hidden",children:[lt.jsx("defs",{children:lt.jsxs("radialGradient",{id:"minute-sun",children:[lt.jsx("stop",{offset:"0",stopColor:"#fff4c9",stopOpacity:".95"}),lt.jsx("stop",{offset:".18",stopColor:"#ffd078",stopOpacity:".8"}),lt.jsx("stop",{offset:".48",stopColor:"#ffb347",stopOpacity:".25"}),lt.jsx("stop",{offset:"1",stopColor:"#ffb347",stopOpacity:"0"})]})}),lt.jsx("g",{ref:h,children:Array.from({length:120},(L,U)=>{const A=U*Math.PI/60;return lt.jsx("ellipse",{cx:160+145*Math.sin(A),cy:160-145*Math.cos(A),rx:"7",ry:"25",transform:"rotate("+U*3+" "+(160+145*Math.sin(A))+" "+(160-145*Math.cos(A))+")",fill:"url(#minute-sun)",opacity:"0"},U)})}),lt.jsx("circle",{ref:d,cx:"160",cy:"160",r:"145",fill:"none",stroke:D,strokeWidth:O?2:z?1.3:R?3:2,opacity:"0",style:{transformOrigin:"160px 160px",filter:"drop-shadow(0 0 8px currentColor)"}})]}),lt.jsx("circle",{cx:"160",cy:"160",r:"145",stroke:S||p?"url(#clock-metal)":s==="roman"||s==="elegant"?"url(#clock-gold)":M?"url(#clock-aurora)":D,strokeDasharray:x?"96 17":void 0,strokeOpacity:O?.15:z?.5:.95,strokeWidth:O||z?1:s==="roman"?6:S||s==="elegant"?7:p?5:x||M?3:2,fill:"none",style:{filter:y||v||M||p?"drop-shadow(0 0 5px "+H+")":void 0}}),(s==="roman"||s==="elegant"||y)&&lt.jsx("circle",{cx:"160",cy:"160",r:s==="elegant"?88:139,stroke:D,strokeOpacity:".45",fill:"none"}),_&&[0,1,2,3,4,5,6,7,8].map(L=>{const U=L<5?-.85+L*.16:2.5+(L-5)*.19;return lt.jsxs("g",{transform:"translate("+(160+143*Math.sin(U))+" "+(160-143*Math.cos(U))+") rotate("+U*180/Math.PI+")",children:[lt.jsx("ellipse",{cx:"-8",cy:"7",rx:"9",ry:"3",fill:"#8ca66d",transform:"rotate(-35)"}),Array.from({length:5},(A,C)=>lt.jsx("ellipse",{cy:"-5",rx:"3.8",ry:"6",fill:L%2?"#f7b6c4":"#ffe1cf",transform:"rotate("+C*72+")"},C)),lt.jsx("circle",{r:"2.5",fill:"#dca35d"})]},L)}),m&&lt.jsxs("g",{stroke:"#eac88a",fill:"none",strokeOpacity:".55",children:[lt.jsx("path",{d:"M47 100L77 62 110 78 145 38M218 58L252 85 275 128M58 226L90 260 125 280M214 265L253 232 275 191"}),[[47,100],[77,62],[110,78],[145,38],[218,58],[252,85],[275,128],[58,226],[90,260],[125,280],[214,265],[253,232],[275,191]].map(([L,U],A)=>lt.jsx("path",{d:"M"+(L-4)+" "+U+"h8 M"+L+" "+(U-4)+"v8",strokeWidth:"1.5"},A))]}),Array.from({length:60},(L,U)=>{const A=U*Math.PI/30,C=U%5===0?O?135:R||y?128:134:141;return lt.jsx("line",{x1:160+C*Math.sin(A),y1:160-C*Math.cos(A),x2:160+145*Math.sin(A),y2:160-145*Math.cos(A),stroke:y&&U%10===0?H:D,strokeOpacity:U%5===0?.8:y||s==="classic-gold"?0:.25,strokeWidth:U%5===0?O?1.5:R||y?3:2:.6},U)}),Array.from({length:12},(L,U)=>{const A=U*Math.PI/6;return n!=="minimal"&&(n==="full"||U%3===0)?lt.jsx("text",{x:160+118*Math.sin(A),y:160-118*Math.cos(A),textAnchor:"middle",dominantBaseline:"central",fill:D,fontFamily:s==="roman"?"Cinzel, Trajan Pro, Times New Roman, serif":v||y||z||b?"system-ui":"Georgia",fontWeight:s==="roman"?700:400,fontSize:s==="roman"?22:s==="elegant"?24:18,children:s==="roman"?I[U]:b?(U||12)*5:U||12},U):null}),lt.jsxs("g",{ref:f,children:[lt.jsx("line",{x1:"160",y1:"172",x2:"160",y2:"90",stroke:D,strokeWidth:O?4:z?2:R?5:3,strokeLinecap:"round"}),lt.jsx("line",{x1:"160",y1:"174",x2:"160",y2:"43",stroke:D,strokeWidth:S||s==="elegant"?3:2,strokeLinecap:"round"}),lt.jsx("line",{x1:"160",y1:"186",x2:"160",y2:"27",stroke:H,strokeWidth:"1.2"})]}),lt.jsx("circle",{cx:"160",cy:"160",r:O?4:5,fill:O?"#e1c4a0":H})]})}const wp="180",BM=0,i0=1,FM=2,fx=1,HM=2,_a=3,or=0,jn=1,va=2,ar=0,js=1,rl=2,a0=3,r0=4,GM=5,Gr=100,VM=101,XM=102,kM=103,qM=104,YM=200,WM=201,jM=202,ZM=203,Id=204,Bd=205,KM=206,QM=207,JM=208,$M=209,tE=210,eE=211,nE=212,iE=213,aE=214,Fd=0,Hd=1,Gd=2,Ks=3,Vd=4,Xd=5,kd=6,qd=7,hx=0,rE=1,sE=2,rr=0,oE=1,lE=2,uE=3,cE=4,fE=5,hE=6,dE=7,dx=300,Qs=301,Js=302,Yd=303,Wd=304,Ec=306,jd=1e3,Xr=1001,Zd=1002,Ni=1003,pE=1004,Gu=1005,Yi=1006,ad=1007,kr=1008,ya=1009,px=1010,mx=1011,sl=1012,Dp=1013,qr=1014,xa=1015,fl=1016,Up=1017,Np=1018,ol=1020,gx=35902,_x=35899,vx=1021,xx=1022,Ui=1023,ll=1026,ul=1027,Sx=1028,Lp=1029,yx=1030,Op=1031,Pp=1033,dc=33776,pc=33777,mc=33778,gc=33779,Kd=35840,Qd=35841,Jd=35842,$d=35843,tp=36196,ep=37492,np=37496,ip=37808,ap=37809,rp=37810,sp=37811,op=37812,lp=37813,up=37814,cp=37815,fp=37816,hp=37817,dp=37818,pp=37819,mp=37820,gp=37821,_p=36492,vp=36494,xp=36495,Sp=36283,yp=36284,Mp=36285,Ep=36286,mE=3200,gE=3201,_E=0,vE=1,ir="",vi="srgb",$s="srgb-linear",vc="linear",ke="srgb",Ls=7680,s0=519,xE=512,SE=513,yE=514,Mx=515,ME=516,EE=517,TE=518,bE=519,o0=35044,l0="300 es",Wi=2e3,xc=2001;class eo{addEventListener(n,a){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[n]===void 0&&(s[n]=[]),s[n].indexOf(a)===-1&&s[n].push(a)}hasEventListener(n,a){const s=this._listeners;return s===void 0?!1:s[n]!==void 0&&s[n].indexOf(a)!==-1}removeEventListener(n,a){const s=this._listeners;if(s===void 0)return;const u=s[n];if(u!==void 0){const f=u.indexOf(a);f!==-1&&u.splice(f,1)}}dispatchEvent(n){const a=this._listeners;if(a===void 0)return;const s=a[n.type];if(s!==void 0){n.target=this;const u=s.slice(0);for(let f=0,h=u.length;f<h;f++)u[f].call(this,n);n.target=null}}}const Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rd=Math.PI/180,Tp=180/Math.PI;function hl(){const o=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Ln[o&255]+Ln[o>>8&255]+Ln[o>>16&255]+Ln[o>>24&255]+"-"+Ln[n&255]+Ln[n>>8&255]+"-"+Ln[n>>16&15|64]+Ln[n>>24&255]+"-"+Ln[a&63|128]+Ln[a>>8&255]+"-"+Ln[a>>16&255]+Ln[a>>24&255]+Ln[s&255]+Ln[s>>8&255]+Ln[s>>16&255]+Ln[s>>24&255]).toLowerCase()}function be(o,n,a){return Math.max(n,Math.min(a,o))}function AE(o,n){return(o%n+n)%n}function sd(o,n,a){return(1-a)*o+a*n}function Qo(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Wn(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class He{constructor(n=0,a=0){He.prototype.isVector2=!0,this.x=n,this.y=a}get width(){return this.x}set width(n){this.x=n}get height(){return this.y}set height(n){this.y=n}set(n,a){return this.x=n,this.y=a,this}setScalar(n){return this.x=n,this.y=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y)}copy(n){return this.x=n.x,this.y=n.y,this}add(n){return this.x+=n.x,this.y+=n.y,this}addScalar(n){return this.x+=n,this.y+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this}subScalar(n){return this.x-=n,this.y-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this}multiply(n){return this.x*=n.x,this.y*=n.y,this}multiplyScalar(n){return this.x*=n,this.y*=n,this}divide(n){return this.x/=n.x,this.y/=n.y,this}divideScalar(n){return this.multiplyScalar(1/n)}applyMatrix3(n){const a=this.x,s=this.y,u=n.elements;return this.x=u[0]*a+u[3]*s+u[6],this.y=u[1]*a+u[4]*s+u[7],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this}clamp(n,a){return this.x=be(this.x,n.x,a.x),this.y=be(this.y,n.y,a.y),this}clampScalar(n,a){return this.x=be(this.x,n,a),this.y=be(this.y,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(be(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(n){return this.x*n.x+this.y*n.y}cross(n){return this.x*n.y-this.y*n.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(be(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y;return a*a+s*s}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this}equals(n){return n.x===this.x&&n.y===this.y}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this}rotateAround(n,a){const s=Math.cos(a),u=Math.sin(a),f=this.x-n.x,h=this.y-n.y;return this.x=f*s-h*u+n.x,this.y=f*u+h*s+n.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class dl{constructor(n=0,a=0,s=0,u=1){this.isQuaternion=!0,this._x=n,this._y=a,this._z=s,this._w=u}static slerpFlat(n,a,s,u,f,h,d){let _=s[u+0],m=s[u+1],x=s[u+2],p=s[u+3];const S=f[h+0],M=f[h+1],b=f[h+2],R=f[h+3];if(d===0){n[a+0]=_,n[a+1]=m,n[a+2]=x,n[a+3]=p;return}if(d===1){n[a+0]=S,n[a+1]=M,n[a+2]=b,n[a+3]=R;return}if(p!==R||_!==S||m!==M||x!==b){let y=1-d;const v=_*S+m*M+x*b+p*R,z=v>=0?1:-1,O=1-v*v;if(O>Number.EPSILON){const H=Math.sqrt(O),I=Math.atan2(H,v*z);y=Math.sin(y*I)/H,d=Math.sin(d*I)/H}const D=d*z;if(_=_*y+S*D,m=m*y+M*D,x=x*y+b*D,p=p*y+R*D,y===1-d){const H=1/Math.sqrt(_*_+m*m+x*x+p*p);_*=H,m*=H,x*=H,p*=H}}n[a]=_,n[a+1]=m,n[a+2]=x,n[a+3]=p}static multiplyQuaternionsFlat(n,a,s,u,f,h){const d=s[u],_=s[u+1],m=s[u+2],x=s[u+3],p=f[h],S=f[h+1],M=f[h+2],b=f[h+3];return n[a]=d*b+x*p+_*M-m*S,n[a+1]=_*b+x*S+m*p-d*M,n[a+2]=m*b+x*M+d*S-_*p,n[a+3]=x*b-d*p-_*S-m*M,n}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get w(){return this._w}set w(n){this._w=n,this._onChangeCallback()}set(n,a,s,u){return this._x=n,this._y=a,this._z=s,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(n){return this._x=n.x,this._y=n.y,this._z=n.z,this._w=n.w,this._onChangeCallback(),this}setFromEuler(n,a=!0){const s=n._x,u=n._y,f=n._z,h=n._order,d=Math.cos,_=Math.sin,m=d(s/2),x=d(u/2),p=d(f/2),S=_(s/2),M=_(u/2),b=_(f/2);switch(h){case"XYZ":this._x=S*x*p+m*M*b,this._y=m*M*p-S*x*b,this._z=m*x*b+S*M*p,this._w=m*x*p-S*M*b;break;case"YXZ":this._x=S*x*p+m*M*b,this._y=m*M*p-S*x*b,this._z=m*x*b-S*M*p,this._w=m*x*p+S*M*b;break;case"ZXY":this._x=S*x*p-m*M*b,this._y=m*M*p+S*x*b,this._z=m*x*b+S*M*p,this._w=m*x*p-S*M*b;break;case"ZYX":this._x=S*x*p-m*M*b,this._y=m*M*p+S*x*b,this._z=m*x*b-S*M*p,this._w=m*x*p+S*M*b;break;case"YZX":this._x=S*x*p+m*M*b,this._y=m*M*p+S*x*b,this._z=m*x*b-S*M*p,this._w=m*x*p-S*M*b;break;case"XZY":this._x=S*x*p-m*M*b,this._y=m*M*p-S*x*b,this._z=m*x*b+S*M*p,this._w=m*x*p+S*M*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(n,a){const s=a/2,u=Math.sin(s);return this._x=n.x*u,this._y=n.y*u,this._z=n.z*u,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(n){const a=n.elements,s=a[0],u=a[4],f=a[8],h=a[1],d=a[5],_=a[9],m=a[2],x=a[6],p=a[10],S=s+d+p;if(S>0){const M=.5/Math.sqrt(S+1);this._w=.25/M,this._x=(x-_)*M,this._y=(f-m)*M,this._z=(h-u)*M}else if(s>d&&s>p){const M=2*Math.sqrt(1+s-d-p);this._w=(x-_)/M,this._x=.25*M,this._y=(u+h)/M,this._z=(f+m)/M}else if(d>p){const M=2*Math.sqrt(1+d-s-p);this._w=(f-m)/M,this._x=(u+h)/M,this._y=.25*M,this._z=(_+x)/M}else{const M=2*Math.sqrt(1+p-s-d);this._w=(h-u)/M,this._x=(f+m)/M,this._y=(_+x)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(n,a){let s=n.dot(a)+1;return s<1e-8?(s=0,Math.abs(n.x)>Math.abs(n.z)?(this._x=-n.y,this._y=n.x,this._z=0,this._w=s):(this._x=0,this._y=-n.z,this._z=n.y,this._w=s)):(this._x=n.y*a.z-n.z*a.y,this._y=n.z*a.x-n.x*a.z,this._z=n.x*a.y-n.y*a.x,this._w=s),this.normalize()}angleTo(n){return 2*Math.acos(Math.abs(be(this.dot(n),-1,1)))}rotateTowards(n,a){const s=this.angleTo(n);if(s===0)return this;const u=Math.min(1,a/s);return this.slerp(n,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(n){return this._x*n._x+this._y*n._y+this._z*n._z+this._w*n._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let n=this.length();return n===0?(this._x=0,this._y=0,this._z=0,this._w=1):(n=1/n,this._x=this._x*n,this._y=this._y*n,this._z=this._z*n,this._w=this._w*n),this._onChangeCallback(),this}multiply(n){return this.multiplyQuaternions(this,n)}premultiply(n){return this.multiplyQuaternions(n,this)}multiplyQuaternions(n,a){const s=n._x,u=n._y,f=n._z,h=n._w,d=a._x,_=a._y,m=a._z,x=a._w;return this._x=s*x+h*d+u*m-f*_,this._y=u*x+h*_+f*d-s*m,this._z=f*x+h*m+s*_-u*d,this._w=h*x-s*d-u*_-f*m,this._onChangeCallback(),this}slerp(n,a){if(a===0)return this;if(a===1)return this.copy(n);const s=this._x,u=this._y,f=this._z,h=this._w;let d=h*n._w+s*n._x+u*n._y+f*n._z;if(d<0?(this._w=-n._w,this._x=-n._x,this._y=-n._y,this._z=-n._z,d=-d):this.copy(n),d>=1)return this._w=h,this._x=s,this._y=u,this._z=f,this;const _=1-d*d;if(_<=Number.EPSILON){const M=1-a;return this._w=M*h+a*this._w,this._x=M*s+a*this._x,this._y=M*u+a*this._y,this._z=M*f+a*this._z,this.normalize(),this}const m=Math.sqrt(_),x=Math.atan2(m,d),p=Math.sin((1-a)*x)/m,S=Math.sin(a*x)/m;return this._w=h*p+this._w*S,this._x=s*p+this._x*S,this._y=u*p+this._y*S,this._z=f*p+this._z*S,this._onChangeCallback(),this}slerpQuaternions(n,a,s){return this.copy(n).slerp(a,s)}random(){const n=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),s=Math.random(),u=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(u*Math.sin(n),u*Math.cos(n),f*Math.sin(a),f*Math.cos(a))}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._w===this._w}fromArray(n,a=0){return this._x=n[a],this._y=n[a+1],this._z=n[a+2],this._w=n[a+3],this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._w,n}fromBufferAttribute(n,a){return this._x=n.getX(a),this._y=n.getY(a),this._z=n.getZ(a),this._w=n.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ut{constructor(n=0,a=0,s=0){ut.prototype.isVector3=!0,this.x=n,this.y=a,this.z=s}set(n,a,s){return s===void 0&&(s=this.z),this.x=n,this.y=a,this.z=s,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this}multiplyVectors(n,a){return this.x=n.x*a.x,this.y=n.y*a.y,this.z=n.z*a.z,this}applyEuler(n){return this.applyQuaternion(u0.setFromEuler(n))}applyAxisAngle(n,a){return this.applyQuaternion(u0.setFromAxisAngle(n,a))}applyMatrix3(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[3]*s+f[6]*u,this.y=f[1]*a+f[4]*s+f[7]*u,this.z=f[2]*a+f[5]*s+f[8]*u,this}applyNormalMatrix(n){return this.applyMatrix3(n).normalize()}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=n.elements,h=1/(f[3]*a+f[7]*s+f[11]*u+f[15]);return this.x=(f[0]*a+f[4]*s+f[8]*u+f[12])*h,this.y=(f[1]*a+f[5]*s+f[9]*u+f[13])*h,this.z=(f[2]*a+f[6]*s+f[10]*u+f[14])*h,this}applyQuaternion(n){const a=this.x,s=this.y,u=this.z,f=n.x,h=n.y,d=n.z,_=n.w,m=2*(h*u-d*s),x=2*(d*a-f*u),p=2*(f*s-h*a);return this.x=a+_*m+h*p-d*x,this.y=s+_*x+d*m-f*p,this.z=u+_*p+f*x-h*m,this}project(n){return this.applyMatrix4(n.matrixWorldInverse).applyMatrix4(n.projectionMatrix)}unproject(n){return this.applyMatrix4(n.projectionMatrixInverse).applyMatrix4(n.matrixWorld)}transformDirection(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[4]*s+f[8]*u,this.y=f[1]*a+f[5]*s+f[9]*u,this.z=f[2]*a+f[6]*s+f[10]*u,this.normalize()}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this}divideScalar(n){return this.multiplyScalar(1/n)}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this}clamp(n,a){return this.x=be(this.x,n.x,a.x),this.y=be(this.y,n.y,a.y),this.z=be(this.z,n.z,a.z),this}clampScalar(n,a){return this.x=be(this.x,n,a),this.y=be(this.y,n,a),this.z=be(this.z,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(be(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this}cross(n){return this.crossVectors(this,n)}crossVectors(n,a){const s=n.x,u=n.y,f=n.z,h=a.x,d=a.y,_=a.z;return this.x=u*_-f*d,this.y=f*h-s*_,this.z=s*d-u*h,this}projectOnVector(n){const a=n.lengthSq();if(a===0)return this.set(0,0,0);const s=n.dot(this)/a;return this.copy(n).multiplyScalar(s)}projectOnPlane(n){return od.copy(this).projectOnVector(n),this.sub(od)}reflect(n){return this.sub(od.copy(n).multiplyScalar(2*this.dot(n)))}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(be(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y,u=this.z-n.z;return a*a+s*s+u*u}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)+Math.abs(this.z-n.z)}setFromSpherical(n){return this.setFromSphericalCoords(n.radius,n.phi,n.theta)}setFromSphericalCoords(n,a,s){const u=Math.sin(a)*n;return this.x=u*Math.sin(s),this.y=Math.cos(a)*n,this.z=u*Math.cos(s),this}setFromCylindrical(n){return this.setFromCylindricalCoords(n.radius,n.theta,n.y)}setFromCylindricalCoords(n,a,s){return this.x=n*Math.sin(a),this.y=s,this.z=n*Math.cos(a),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(n){const a=this.setFromMatrixColumn(n,0).length(),s=this.setFromMatrixColumn(n,1).length(),u=this.setFromMatrixColumn(n,2).length();return this.x=a,this.y=s,this.z=u,this}setFromMatrixColumn(n,a){return this.fromArray(n.elements,a*4)}setFromMatrix3Column(n,a){return this.fromArray(n.elements,a*3)}setFromEuler(n){return this.x=n._x,this.y=n._y,this.z=n._z,this}setFromColor(n){return this.x=n.r,this.y=n.g,this.z=n.b,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const n=Math.random()*Math.PI*2,a=Math.random()*2-1,s=Math.sqrt(1-a*a);return this.x=s*Math.cos(n),this.y=a,this.z=s*Math.sin(n),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const od=new ut,u0=new dl;class de{constructor(n,a,s,u,f,h,d,_,m){de.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,h,d,_,m)}set(n,a,s,u,f,h,d,_,m){const x=this.elements;return x[0]=n,x[1]=u,x[2]=d,x[3]=a,x[4]=f,x[5]=_,x[6]=s,x[7]=h,x[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],this}extractBasis(n,a,s){return n.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(n){const a=n.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,h=s[0],d=s[3],_=s[6],m=s[1],x=s[4],p=s[7],S=s[2],M=s[5],b=s[8],R=u[0],y=u[3],v=u[6],z=u[1],O=u[4],D=u[7],H=u[2],I=u[5],L=u[8];return f[0]=h*R+d*z+_*H,f[3]=h*y+d*O+_*I,f[6]=h*v+d*D+_*L,f[1]=m*R+x*z+p*H,f[4]=m*y+x*O+p*I,f[7]=m*v+x*D+p*L,f[2]=S*R+M*z+b*H,f[5]=S*y+M*O+b*I,f[8]=S*v+M*D+b*L,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[3]*=n,a[6]*=n,a[1]*=n,a[4]*=n,a[7]*=n,a[2]*=n,a[5]*=n,a[8]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],h=n[4],d=n[5],_=n[6],m=n[7],x=n[8];return a*h*x-a*d*m-s*f*x+s*d*_+u*f*m-u*h*_}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],h=n[4],d=n[5],_=n[6],m=n[7],x=n[8],p=x*h-d*m,S=d*_-x*f,M=m*f-h*_,b=a*p+s*S+u*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/b;return n[0]=p*R,n[1]=(u*m-x*s)*R,n[2]=(d*s-u*h)*R,n[3]=S*R,n[4]=(x*a-u*_)*R,n[5]=(u*f-d*a)*R,n[6]=M*R,n[7]=(s*_-m*a)*R,n[8]=(h*a-s*f)*R,this}transpose(){let n;const a=this.elements;return n=a[1],a[1]=a[3],a[3]=n,n=a[2],a[2]=a[6],a[6]=n,n=a[5],a[5]=a[7],a[7]=n,this}getNormalMatrix(n){return this.setFromMatrix4(n).invert().transpose()}transposeIntoArray(n){const a=this.elements;return n[0]=a[0],n[1]=a[3],n[2]=a[6],n[3]=a[1],n[4]=a[4],n[5]=a[7],n[6]=a[2],n[7]=a[5],n[8]=a[8],this}setUvTransform(n,a,s,u,f,h,d){const _=Math.cos(f),m=Math.sin(f);return this.set(s*_,s*m,-s*(_*h+m*d)+h+n,-u*m,u*_,-u*(-m*h+_*d)+d+a,0,0,1),this}scale(n,a){return this.premultiply(ld.makeScale(n,a)),this}rotate(n){return this.premultiply(ld.makeRotation(-n)),this}translate(n,a){return this.premultiply(ld.makeTranslation(n,a)),this}makeTranslation(n,a){return n.isVector2?this.set(1,0,n.x,0,1,n.y,0,0,1):this.set(1,0,n,0,1,a,0,0,1),this}makeRotation(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,s,a,0,0,0,1),this}makeScale(n,a){return this.set(n,0,0,0,a,0,0,0,1),this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<9;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<9;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n}clone(){return new this.constructor().fromArray(this.elements)}}const ld=new de;function Ex(o){for(let n=o.length-1;n>=0;--n)if(o[n]>=65535)return!0;return!1}function Sc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function RE(){const o=Sc("canvas");return o.style.display="block",o}const c0={};function cl(o){o in c0||(c0[o]=!0,console.warn(o))}function CE(o,n,a){return new Promise(function(s,u){function f(){switch(o.clientWaitSync(n,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:s()}}setTimeout(f,a)})}const f0=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),h0=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wE(){const o={enabled:!0,workingColorSpace:$s,spaces:{},convert:function(u,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===ke&&(u.r=Sa(u.r),u.g=Sa(u.g),u.b=Sa(u.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===ke&&(u.r=Zs(u.r),u.g=Zs(u.g),u.b=Zs(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===ir?vc:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,h){return u.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(u,f){return cl("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(u,f)},toWorkingColorSpace:function(u,f){return cl("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(u,f)}},n=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[$s]:{primaries:n,whitePoint:s,transfer:vc,toXYZ:f0,fromXYZ:h0,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:vi},outputColorSpaceConfig:{drawingBufferColorSpace:vi}},[vi]:{primaries:n,whitePoint:s,transfer:ke,toXYZ:f0,fromXYZ:h0,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:vi}}}),o}const De=wE();function Sa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Zs(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Os;class DE{static getDataURL(n,a="image/png"){if(/^data:/i.test(n.src)||typeof HTMLCanvasElement>"u")return n.src;let s;if(n instanceof HTMLCanvasElement)s=n;else{Os===void 0&&(Os=Sc("canvas")),Os.width=n.width,Os.height=n.height;const u=Os.getContext("2d");n instanceof ImageData?u.putImageData(n,0,0):u.drawImage(n,0,0,n.width,n.height),s=Os}return s.toDataURL(a)}static sRGBToLinear(n){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){const a=Sc("canvas");a.width=n.width,a.height=n.height;const s=a.getContext("2d");s.drawImage(n,0,0,n.width,n.height);const u=s.getImageData(0,0,n.width,n.height),f=u.data;for(let h=0;h<f.length;h++)f[h]=Sa(f[h]/255)*255;return s.putImageData(u,0,0),a}else if(n.data){const a=n.data.slice(0);for(let s=0;s<a.length;s++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[s]=Math.floor(Sa(a[s]/255)*255):a[s]=Sa(a[s]);return{data:a,width:n.width,height:n.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),n}}let UE=0;class zp{constructor(n=null){this.isSource=!0,Object.defineProperty(this,"id",{value:UE++}),this.uuid=hl(),this.data=n,this.dataReady=!0,this.version=0}getSize(n){const a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?n.set(a.videoWidth,a.videoHeight,0):a instanceof VideoFrame?n.set(a.displayHeight,a.displayWidth,0):a!==null?n.set(a.width,a.height,a.depth||0):n.set(0,0,0),n}set needsUpdate(n){n===!0&&this.version++}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.images[this.uuid]!==void 0)return n.images[this.uuid];const s={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let h=0,d=u.length;h<d;h++)u[h].isDataTexture?f.push(ud(u[h].image)):f.push(ud(u[h]))}else f=ud(u);s.url=f}return a||(n.images[this.uuid]=s),s}}function ud(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?DE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let NE=0;const cd=new ut;class Zn extends eo{constructor(n=Zn.DEFAULT_IMAGE,a=Zn.DEFAULT_MAPPING,s=Xr,u=Xr,f=Yi,h=kr,d=Ui,_=ya,m=Zn.DEFAULT_ANISOTROPY,x=ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:NE++}),this.uuid=hl(),this.name="",this.source=new zp(n),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=s,this.wrapT=u,this.magFilter=f,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=_,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(n&&n.depth&&n.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(cd).x}get height(){return this.source.getSize(cd).y}get depth(){return this.source.getSize(cd).z}get image(){return this.source.data}set image(n=null){this.source.data=n}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(n){return this.name=n.name,this.source=n.source,this.mipmaps=n.mipmaps.slice(0),this.mapping=n.mapping,this.channel=n.channel,this.wrapS=n.wrapS,this.wrapT=n.wrapT,this.magFilter=n.magFilter,this.minFilter=n.minFilter,this.anisotropy=n.anisotropy,this.format=n.format,this.internalFormat=n.internalFormat,this.type=n.type,this.offset.copy(n.offset),this.repeat.copy(n.repeat),this.center.copy(n.center),this.rotation=n.rotation,this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrix.copy(n.matrix),this.generateMipmaps=n.generateMipmaps,this.premultiplyAlpha=n.premultiplyAlpha,this.flipY=n.flipY,this.unpackAlignment=n.unpackAlignment,this.colorSpace=n.colorSpace,this.renderTarget=n.renderTarget,this.isRenderTargetTexture=n.isRenderTargetTexture,this.isArrayTexture=n.isArrayTexture,this.userData=JSON.parse(JSON.stringify(n.userData)),this.needsUpdate=!0,this}setValues(n){for(const a in n){const s=n[a];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Texture.setValues(): property '${a}' does not exist.`);continue}u&&s&&u.isVector2&&s.isVector2||u&&s&&u.isVector3&&s.isVector3||u&&s&&u.isMatrix3&&s.isMatrix3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.textures[this.uuid]!==void 0)return n.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(n).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),a||(n.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(n){if(this.mapping!==dx)return n;if(n.applyMatrix3(this.matrix),n.x<0||n.x>1)switch(this.wrapS){case jd:n.x=n.x-Math.floor(n.x);break;case Xr:n.x=n.x<0?0:1;break;case Zd:Math.abs(Math.floor(n.x)%2)===1?n.x=Math.ceil(n.x)-n.x:n.x=n.x-Math.floor(n.x);break}if(n.y<0||n.y>1)switch(this.wrapT){case jd:n.y=n.y-Math.floor(n.y);break;case Xr:n.y=n.y<0?0:1;break;case Zd:Math.abs(Math.floor(n.y)%2)===1?n.y=Math.ceil(n.y)-n.y:n.y=n.y-Math.floor(n.y);break}return this.flipY&&(n.y=1-n.y),n}set needsUpdate(n){n===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(n){n===!0&&this.pmremVersion++}}Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=dx;Zn.DEFAULT_ANISOTROPY=1;class sn{constructor(n=0,a=0,s=0,u=1){sn.prototype.isVector4=!0,this.x=n,this.y=a,this.z=s,this.w=u}get width(){return this.z}set width(n){this.z=n}get height(){return this.w}set height(n){this.w=n}set(n,a,s,u){return this.x=n,this.y=a,this.z=s,this.w=u,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this.w=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setW(n){return this.w=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this.w=n.w!==void 0?n.w:1,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this.w+=n.w,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this.w+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this.w=n.w+a.w,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this.w+=n.w*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this.w-=n.w,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this.w-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this.w=n.w-a.w,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this.w*=n.w,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this.w*=n,this}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=this.w,h=n.elements;return this.x=h[0]*a+h[4]*s+h[8]*u+h[12]*f,this.y=h[1]*a+h[5]*s+h[9]*u+h[13]*f,this.z=h[2]*a+h[6]*s+h[10]*u+h[14]*f,this.w=h[3]*a+h[7]*s+h[11]*u+h[15]*f,this}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this.w/=n.w,this}divideScalar(n){return this.multiplyScalar(1/n)}setAxisAngleFromQuaternion(n){this.w=2*Math.acos(n.w);const a=Math.sqrt(1-n.w*n.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=n.x/a,this.y=n.y/a,this.z=n.z/a),this}setAxisAngleFromRotationMatrix(n){let a,s,u,f;const _=n.elements,m=_[0],x=_[4],p=_[8],S=_[1],M=_[5],b=_[9],R=_[2],y=_[6],v=_[10];if(Math.abs(x-S)<.01&&Math.abs(p-R)<.01&&Math.abs(b-y)<.01){if(Math.abs(x+S)<.1&&Math.abs(p+R)<.1&&Math.abs(b+y)<.1&&Math.abs(m+M+v-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const O=(m+1)/2,D=(M+1)/2,H=(v+1)/2,I=(x+S)/4,L=(p+R)/4,U=(b+y)/4;return O>D&&O>H?O<.01?(s=0,u=.707106781,f=.707106781):(s=Math.sqrt(O),u=I/s,f=L/s):D>H?D<.01?(s=.707106781,u=0,f=.707106781):(u=Math.sqrt(D),s=I/u,f=U/u):H<.01?(s=.707106781,u=.707106781,f=0):(f=Math.sqrt(H),s=L/f,u=U/f),this.set(s,u,f,a),this}let z=Math.sqrt((y-b)*(y-b)+(p-R)*(p-R)+(S-x)*(S-x));return Math.abs(z)<.001&&(z=1),this.x=(y-b)/z,this.y=(p-R)/z,this.z=(S-x)/z,this.w=Math.acos((m+M+v-1)/2),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this.w=Math.min(this.w,n.w),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this.w=Math.max(this.w,n.w),this}clamp(n,a){return this.x=be(this.x,n.x,a.x),this.y=be(this.y,n.y,a.y),this.z=be(this.z,n.z,a.z),this.w=be(this.w,n.w,a.w),this}clampScalar(n,a){return this.x=be(this.x,n,a),this.y=be(this.y,n,a),this.z=be(this.z,n,a),this.w=be(this.w,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(be(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z+this.w*n.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this.w+=(n.w-this.w)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this.w=n.w+(a.w-n.w)*s,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z&&n.w===this.w}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this.w=n[a+3],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n[a+3]=this.w,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this.w=n.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class LE extends eo{constructor(n=1,a=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=n,this.height=a,this.depth=s.depth,this.scissor=new sn(0,0,n,a),this.scissorTest=!1,this.viewport=new sn(0,0,n,a);const u={width:n,height:a,depth:s.depth},f=new Zn(u);this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(n={}){const a={minFilter:Yi,generateMipmaps:!1,flipY:!1,internalFormat:null};n.mapping!==void 0&&(a.mapping=n.mapping),n.wrapS!==void 0&&(a.wrapS=n.wrapS),n.wrapT!==void 0&&(a.wrapT=n.wrapT),n.wrapR!==void 0&&(a.wrapR=n.wrapR),n.magFilter!==void 0&&(a.magFilter=n.magFilter),n.minFilter!==void 0&&(a.minFilter=n.minFilter),n.format!==void 0&&(a.format=n.format),n.type!==void 0&&(a.type=n.type),n.anisotropy!==void 0&&(a.anisotropy=n.anisotropy),n.colorSpace!==void 0&&(a.colorSpace=n.colorSpace),n.flipY!==void 0&&(a.flipY=n.flipY),n.generateMipmaps!==void 0&&(a.generateMipmaps=n.generateMipmaps),n.internalFormat!==void 0&&(a.internalFormat=n.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(a)}get texture(){return this.textures[0]}set texture(n){this.textures[0]=n}set depthTexture(n){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),n!==null&&(n.renderTarget=this),this._depthTexture=n}get depthTexture(){return this._depthTexture}setSize(n,a,s=1){if(this.width!==n||this.height!==a||this.depth!==s){this.width=n,this.height=a,this.depth=s;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=n,this.textures[u].image.height=a,this.textures[u].image.depth=s,this.textures[u].isArrayTexture=this.textures[u].image.depth>1;this.dispose()}this.viewport.set(0,0,n,a),this.scissor.set(0,0,n,a)}clone(){return new this.constructor().copy(this)}copy(n){this.width=n.width,this.height=n.height,this.depth=n.depth,this.scissor.copy(n.scissor),this.scissorTest=n.scissorTest,this.viewport.copy(n.viewport),this.textures.length=0;for(let a=0,s=n.textures.length;a<s;a++){this.textures[a]=n.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;const u=Object.assign({},n.textures[a].image);this.textures[a].source=new zp(u)}return this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,n.depthTexture!==null&&(this.depthTexture=n.depthTexture.clone()),this.samples=n.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yr extends LE{constructor(n=1,a=1,s={}){super(n,a,s),this.isWebGLRenderTarget=!0}}class Tx extends Zn{constructor(n=null,a=1,s=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=Ni,this.minFilter=Ni,this.wrapR=Xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(n){this.layerUpdates.add(n)}clearLayerUpdates(){this.layerUpdates.clear()}}class OE extends Zn{constructor(n=null,a=1,s=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=Ni,this.minFilter=Ni,this.wrapR=Xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pl{constructor(n=new ut(1/0,1/0,1/0),a=new ut(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=n,this.max=a}set(n,a){return this.min.copy(n),this.max.copy(a),this}setFromArray(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a+=3)this.expandByPoint(Ri.fromArray(n,a));return this}setFromBufferAttribute(n){this.makeEmpty();for(let a=0,s=n.count;a<s;a++)this.expandByPoint(Ri.fromBufferAttribute(n,a));return this}setFromPoints(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a++)this.expandByPoint(n[a]);return this}setFromCenterAndSize(n,a){const s=Ri.copy(a).multiplyScalar(.5);return this.min.copy(n).sub(s),this.max.copy(n).add(s),this}setFromObject(n,a=!1){return this.makeEmpty(),this.expandByObject(n,a)}clone(){return new this.constructor().copy(this)}copy(n){return this.min.copy(n.min),this.max.copy(n.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(n){return this.isEmpty()?n.set(0,0,0):n.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(n){return this.isEmpty()?n.set(0,0,0):n.subVectors(this.max,this.min)}expandByPoint(n){return this.min.min(n),this.max.max(n),this}expandByVector(n){return this.min.sub(n),this.max.add(n),this}expandByScalar(n){return this.min.addScalar(-n),this.max.addScalar(n),this}expandByObject(n,a=!1){n.updateWorldMatrix(!1,!1);const s=n.geometry;if(s!==void 0){const f=s.getAttribute("position");if(a===!0&&f!==void 0&&n.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)n.isMesh===!0?n.getVertexPosition(h,Ri):Ri.fromBufferAttribute(f,h),Ri.applyMatrix4(n.matrixWorld),this.expandByPoint(Ri);else n.boundingBox!==void 0?(n.boundingBox===null&&n.computeBoundingBox(),Vu.copy(n.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Vu.copy(s.boundingBox)),Vu.applyMatrix4(n.matrixWorld),this.union(Vu)}const u=n.children;for(let f=0,h=u.length;f<h;f++)this.expandByObject(u[f],a);return this}containsPoint(n){return n.x>=this.min.x&&n.x<=this.max.x&&n.y>=this.min.y&&n.y<=this.max.y&&n.z>=this.min.z&&n.z<=this.max.z}containsBox(n){return this.min.x<=n.min.x&&n.max.x<=this.max.x&&this.min.y<=n.min.y&&n.max.y<=this.max.y&&this.min.z<=n.min.z&&n.max.z<=this.max.z}getParameter(n,a){return a.set((n.x-this.min.x)/(this.max.x-this.min.x),(n.y-this.min.y)/(this.max.y-this.min.y),(n.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(n){return n.max.x>=this.min.x&&n.min.x<=this.max.x&&n.max.y>=this.min.y&&n.min.y<=this.max.y&&n.max.z>=this.min.z&&n.min.z<=this.max.z}intersectsSphere(n){return this.clampPoint(n.center,Ri),Ri.distanceToSquared(n.center)<=n.radius*n.radius}intersectsPlane(n){let a,s;return n.normal.x>0?(a=n.normal.x*this.min.x,s=n.normal.x*this.max.x):(a=n.normal.x*this.max.x,s=n.normal.x*this.min.x),n.normal.y>0?(a+=n.normal.y*this.min.y,s+=n.normal.y*this.max.y):(a+=n.normal.y*this.max.y,s+=n.normal.y*this.min.y),n.normal.z>0?(a+=n.normal.z*this.min.z,s+=n.normal.z*this.max.z):(a+=n.normal.z*this.max.z,s+=n.normal.z*this.min.z),a<=-n.constant&&s>=-n.constant}intersectsTriangle(n){if(this.isEmpty())return!1;this.getCenter(Jo),Xu.subVectors(this.max,Jo),Ps.subVectors(n.a,Jo),zs.subVectors(n.b,Jo),Is.subVectors(n.c,Jo),Qa.subVectors(zs,Ps),Ja.subVectors(Is,zs),Nr.subVectors(Ps,Is);let a=[0,-Qa.z,Qa.y,0,-Ja.z,Ja.y,0,-Nr.z,Nr.y,Qa.z,0,-Qa.x,Ja.z,0,-Ja.x,Nr.z,0,-Nr.x,-Qa.y,Qa.x,0,-Ja.y,Ja.x,0,-Nr.y,Nr.x,0];return!fd(a,Ps,zs,Is,Xu)||(a=[1,0,0,0,1,0,0,0,1],!fd(a,Ps,zs,Is,Xu))?!1:(ku.crossVectors(Qa,Ja),a=[ku.x,ku.y,ku.z],fd(a,Ps,zs,Is,Xu))}clampPoint(n,a){return a.copy(n).clamp(this.min,this.max)}distanceToPoint(n){return this.clampPoint(n,Ri).distanceTo(n)}getBoundingSphere(n){return this.isEmpty()?n.makeEmpty():(this.getCenter(n.center),n.radius=this.getSize(Ri).length()*.5),n}intersect(n){return this.min.max(n.min),this.max.min(n.max),this.isEmpty()&&this.makeEmpty(),this}union(n){return this.min.min(n.min),this.max.max(n.max),this}applyMatrix4(n){return this.isEmpty()?this:(ha[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(n),ha[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(n),ha[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(n),ha[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(n),ha[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(n),ha[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(n),ha[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(n),ha[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(n),this.setFromPoints(ha),this)}translate(n){return this.min.add(n),this.max.add(n),this}equals(n){return n.min.equals(this.min)&&n.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(n){return this.min.fromArray(n.min),this.max.fromArray(n.max),this}}const ha=[new ut,new ut,new ut,new ut,new ut,new ut,new ut,new ut],Ri=new ut,Vu=new pl,Ps=new ut,zs=new ut,Is=new ut,Qa=new ut,Ja=new ut,Nr=new ut,Jo=new ut,Xu=new ut,ku=new ut,Lr=new ut;function fd(o,n,a,s,u){for(let f=0,h=o.length-3;f<=h;f+=3){Lr.fromArray(o,f);const d=u.x*Math.abs(Lr.x)+u.y*Math.abs(Lr.y)+u.z*Math.abs(Lr.z),_=n.dot(Lr),m=a.dot(Lr),x=s.dot(Lr);if(Math.max(-Math.max(_,m,x),Math.min(_,m,x))>d)return!1}return!0}const PE=new pl,$o=new ut,hd=new ut;class ml{constructor(n=new ut,a=-1){this.isSphere=!0,this.center=n,this.radius=a}set(n,a){return this.center.copy(n),this.radius=a,this}setFromPoints(n,a){const s=this.center;a!==void 0?s.copy(a):PE.setFromPoints(n).getCenter(s);let u=0;for(let f=0,h=n.length;f<h;f++)u=Math.max(u,s.distanceToSquared(n[f]));return this.radius=Math.sqrt(u),this}copy(n){return this.center.copy(n.center),this.radius=n.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(n){return n.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(n){return n.distanceTo(this.center)-this.radius}intersectsSphere(n){const a=this.radius+n.radius;return n.center.distanceToSquared(this.center)<=a*a}intersectsBox(n){return n.intersectsSphere(this)}intersectsPlane(n){return Math.abs(n.distanceToPoint(this.center))<=this.radius}clampPoint(n,a){const s=this.center.distanceToSquared(n);return a.copy(n),s>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(n){return this.isEmpty()?(n.makeEmpty(),n):(n.set(this.center,this.center),n.expandByScalar(this.radius),n)}applyMatrix4(n){return this.center.applyMatrix4(n),this.radius=this.radius*n.getMaxScaleOnAxis(),this}translate(n){return this.center.add(n),this}expandByPoint(n){if(this.isEmpty())return this.center.copy(n),this.radius=0,this;$o.subVectors(n,this.center);const a=$o.lengthSq();if(a>this.radius*this.radius){const s=Math.sqrt(a),u=(s-this.radius)*.5;this.center.addScaledVector($o,u/s),this.radius+=u}return this}union(n){return n.isEmpty()?this:this.isEmpty()?(this.copy(n),this):(this.center.equals(n.center)===!0?this.radius=Math.max(this.radius,n.radius):(hd.subVectors(n.center,this.center).setLength(n.radius),this.expandByPoint($o.copy(n.center).add(hd)),this.expandByPoint($o.copy(n.center).sub(hd))),this)}equals(n){return n.center.equals(this.center)&&n.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(n){return this.radius=n.radius,this.center.fromArray(n.center),this}}const da=new ut,dd=new ut,qu=new ut,$a=new ut,pd=new ut,Yu=new ut,md=new ut;class Ip{constructor(n=new ut,a=new ut(0,0,-1)){this.origin=n,this.direction=a}set(n,a){return this.origin.copy(n),this.direction.copy(a),this}copy(n){return this.origin.copy(n.origin),this.direction.copy(n.direction),this}at(n,a){return a.copy(this.origin).addScaledVector(this.direction,n)}lookAt(n){return this.direction.copy(n).sub(this.origin).normalize(),this}recast(n){return this.origin.copy(this.at(n,da)),this}closestPointToPoint(n,a){a.subVectors(n,this.origin);const s=a.dot(this.direction);return s<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(n){return Math.sqrt(this.distanceSqToPoint(n))}distanceSqToPoint(n){const a=da.subVectors(n,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(n):(da.copy(this.origin).addScaledVector(this.direction,a),da.distanceToSquared(n))}distanceSqToSegment(n,a,s,u){dd.copy(n).add(a).multiplyScalar(.5),qu.copy(a).sub(n).normalize(),$a.copy(this.origin).sub(dd);const f=n.distanceTo(a)*.5,h=-this.direction.dot(qu),d=$a.dot(this.direction),_=-$a.dot(qu),m=$a.lengthSq(),x=Math.abs(1-h*h);let p,S,M,b;if(x>0)if(p=h*_-d,S=h*d-_,b=f*x,p>=0)if(S>=-b)if(S<=b){const R=1/x;p*=R,S*=R,M=p*(p+h*S+2*d)+S*(h*p+S+2*_)+m}else S=f,p=Math.max(0,-(h*S+d)),M=-p*p+S*(S+2*_)+m;else S=-f,p=Math.max(0,-(h*S+d)),M=-p*p+S*(S+2*_)+m;else S<=-b?(p=Math.max(0,-(-h*f+d)),S=p>0?-f:Math.min(Math.max(-f,-_),f),M=-p*p+S*(S+2*_)+m):S<=b?(p=0,S=Math.min(Math.max(-f,-_),f),M=S*(S+2*_)+m):(p=Math.max(0,-(h*f+d)),S=p>0?f:Math.min(Math.max(-f,-_),f),M=-p*p+S*(S+2*_)+m);else S=h>0?-f:f,p=Math.max(0,-(h*S+d)),M=-p*p+S*(S+2*_)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,p),u&&u.copy(dd).addScaledVector(qu,S),M}intersectSphere(n,a){da.subVectors(n.center,this.origin);const s=da.dot(this.direction),u=da.dot(da)-s*s,f=n.radius*n.radius;if(u>f)return null;const h=Math.sqrt(f-u),d=s-h,_=s+h;return _<0?null:d<0?this.at(_,a):this.at(d,a)}intersectsSphere(n){return n.radius<0?!1:this.distanceSqToPoint(n.center)<=n.radius*n.radius}distanceToPlane(n){const a=n.normal.dot(this.direction);if(a===0)return n.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(n.normal)+n.constant)/a;return s>=0?s:null}intersectPlane(n,a){const s=this.distanceToPlane(n);return s===null?null:this.at(s,a)}intersectsPlane(n){const a=n.distanceToPoint(this.origin);return a===0||n.normal.dot(this.direction)*a<0}intersectBox(n,a){let s,u,f,h,d,_;const m=1/this.direction.x,x=1/this.direction.y,p=1/this.direction.z,S=this.origin;return m>=0?(s=(n.min.x-S.x)*m,u=(n.max.x-S.x)*m):(s=(n.max.x-S.x)*m,u=(n.min.x-S.x)*m),x>=0?(f=(n.min.y-S.y)*x,h=(n.max.y-S.y)*x):(f=(n.max.y-S.y)*x,h=(n.min.y-S.y)*x),s>h||f>u||((f>s||isNaN(s))&&(s=f),(h<u||isNaN(u))&&(u=h),p>=0?(d=(n.min.z-S.z)*p,_=(n.max.z-S.z)*p):(d=(n.max.z-S.z)*p,_=(n.min.z-S.z)*p),s>_||d>u)||((d>s||s!==s)&&(s=d),(_<u||u!==u)&&(u=_),u<0)?null:this.at(s>=0?s:u,a)}intersectsBox(n){return this.intersectBox(n,da)!==null}intersectTriangle(n,a,s,u,f){pd.subVectors(a,n),Yu.subVectors(s,n),md.crossVectors(pd,Yu);let h=this.direction.dot(md),d;if(h>0){if(u)return null;d=1}else if(h<0)d=-1,h=-h;else return null;$a.subVectors(this.origin,n);const _=d*this.direction.dot(Yu.crossVectors($a,Yu));if(_<0)return null;const m=d*this.direction.dot(pd.cross($a));if(m<0||_+m>h)return null;const x=-d*$a.dot(md);return x<0?null:this.at(x/h,f)}applyMatrix4(n){return this.origin.applyMatrix4(n),this.direction.transformDirection(n),this}equals(n){return n.origin.equals(this.origin)&&n.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class on{constructor(n,a,s,u,f,h,d,_,m,x,p,S,M,b,R,y){on.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,h,d,_,m,x,p,S,M,b,R,y)}set(n,a,s,u,f,h,d,_,m,x,p,S,M,b,R,y){const v=this.elements;return v[0]=n,v[4]=a,v[8]=s,v[12]=u,v[1]=f,v[5]=h,v[9]=d,v[13]=_,v[2]=m,v[6]=x,v[10]=p,v[14]=S,v[3]=M,v[7]=b,v[11]=R,v[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new on().fromArray(this.elements)}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],a[9]=s[9],a[10]=s[10],a[11]=s[11],a[12]=s[12],a[13]=s[13],a[14]=s[14],a[15]=s[15],this}copyPosition(n){const a=this.elements,s=n.elements;return a[12]=s[12],a[13]=s[13],a[14]=s[14],this}setFromMatrix3(n){const a=n.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(n,a,s){return n.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(n,a,s){return this.set(n.x,a.x,s.x,0,n.y,a.y,s.y,0,n.z,a.z,s.z,0,0,0,0,1),this}extractRotation(n){const a=this.elements,s=n.elements,u=1/Bs.setFromMatrixColumn(n,0).length(),f=1/Bs.setFromMatrixColumn(n,1).length(),h=1/Bs.setFromMatrixColumn(n,2).length();return a[0]=s[0]*u,a[1]=s[1]*u,a[2]=s[2]*u,a[3]=0,a[4]=s[4]*f,a[5]=s[5]*f,a[6]=s[6]*f,a[7]=0,a[8]=s[8]*h,a[9]=s[9]*h,a[10]=s[10]*h,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(n){const a=this.elements,s=n.x,u=n.y,f=n.z,h=Math.cos(s),d=Math.sin(s),_=Math.cos(u),m=Math.sin(u),x=Math.cos(f),p=Math.sin(f);if(n.order==="XYZ"){const S=h*x,M=h*p,b=d*x,R=d*p;a[0]=_*x,a[4]=-_*p,a[8]=m,a[1]=M+b*m,a[5]=S-R*m,a[9]=-d*_,a[2]=R-S*m,a[6]=b+M*m,a[10]=h*_}else if(n.order==="YXZ"){const S=_*x,M=_*p,b=m*x,R=m*p;a[0]=S+R*d,a[4]=b*d-M,a[8]=h*m,a[1]=h*p,a[5]=h*x,a[9]=-d,a[2]=M*d-b,a[6]=R+S*d,a[10]=h*_}else if(n.order==="ZXY"){const S=_*x,M=_*p,b=m*x,R=m*p;a[0]=S-R*d,a[4]=-h*p,a[8]=b+M*d,a[1]=M+b*d,a[5]=h*x,a[9]=R-S*d,a[2]=-h*m,a[6]=d,a[10]=h*_}else if(n.order==="ZYX"){const S=h*x,M=h*p,b=d*x,R=d*p;a[0]=_*x,a[4]=b*m-M,a[8]=S*m+R,a[1]=_*p,a[5]=R*m+S,a[9]=M*m-b,a[2]=-m,a[6]=d*_,a[10]=h*_}else if(n.order==="YZX"){const S=h*_,M=h*m,b=d*_,R=d*m;a[0]=_*x,a[4]=R-S*p,a[8]=b*p+M,a[1]=p,a[5]=h*x,a[9]=-d*x,a[2]=-m*x,a[6]=M*p+b,a[10]=S-R*p}else if(n.order==="XZY"){const S=h*_,M=h*m,b=d*_,R=d*m;a[0]=_*x,a[4]=-p,a[8]=m*x,a[1]=S*p+R,a[5]=h*x,a[9]=M*p-b,a[2]=b*p-M,a[6]=d*x,a[10]=R*p+S}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(n){return this.compose(zE,n,IE)}lookAt(n,a,s){const u=this.elements;return ri.subVectors(n,a),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),tr.crossVectors(s,ri),tr.lengthSq()===0&&(Math.abs(s.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),tr.crossVectors(s,ri)),tr.normalize(),Wu.crossVectors(ri,tr),u[0]=tr.x,u[4]=Wu.x,u[8]=ri.x,u[1]=tr.y,u[5]=Wu.y,u[9]=ri.y,u[2]=tr.z,u[6]=Wu.z,u[10]=ri.z,this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,h=s[0],d=s[4],_=s[8],m=s[12],x=s[1],p=s[5],S=s[9],M=s[13],b=s[2],R=s[6],y=s[10],v=s[14],z=s[3],O=s[7],D=s[11],H=s[15],I=u[0],L=u[4],U=u[8],A=u[12],C=u[1],G=u[5],Y=u[9],F=u[13],st=u[2],at=u[6],q=u[10],it=u[14],K=u[3],vt=u[7],St=u[11],Ot=u[15];return f[0]=h*I+d*C+_*st+m*K,f[4]=h*L+d*G+_*at+m*vt,f[8]=h*U+d*Y+_*q+m*St,f[12]=h*A+d*F+_*it+m*Ot,f[1]=x*I+p*C+S*st+M*K,f[5]=x*L+p*G+S*at+M*vt,f[9]=x*U+p*Y+S*q+M*St,f[13]=x*A+p*F+S*it+M*Ot,f[2]=b*I+R*C+y*st+v*K,f[6]=b*L+R*G+y*at+v*vt,f[10]=b*U+R*Y+y*q+v*St,f[14]=b*A+R*F+y*it+v*Ot,f[3]=z*I+O*C+D*st+H*K,f[7]=z*L+O*G+D*at+H*vt,f[11]=z*U+O*Y+D*q+H*St,f[15]=z*A+O*F+D*it+H*Ot,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[4]*=n,a[8]*=n,a[12]*=n,a[1]*=n,a[5]*=n,a[9]*=n,a[13]*=n,a[2]*=n,a[6]*=n,a[10]*=n,a[14]*=n,a[3]*=n,a[7]*=n,a[11]*=n,a[15]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[4],u=n[8],f=n[12],h=n[1],d=n[5],_=n[9],m=n[13],x=n[2],p=n[6],S=n[10],M=n[14],b=n[3],R=n[7],y=n[11],v=n[15];return b*(+f*_*p-u*m*p-f*d*S+s*m*S+u*d*M-s*_*M)+R*(+a*_*M-a*m*S+f*h*S-u*h*M+u*m*x-f*_*x)+y*(+a*m*p-a*d*M-f*h*p+s*h*M+f*d*x-s*m*x)+v*(-u*d*x-a*_*p+a*d*S+u*h*p-s*h*S+s*_*x)}transpose(){const n=this.elements;let a;return a=n[1],n[1]=n[4],n[4]=a,a=n[2],n[2]=n[8],n[8]=a,a=n[6],n[6]=n[9],n[9]=a,a=n[3],n[3]=n[12],n[12]=a,a=n[7],n[7]=n[13],n[13]=a,a=n[11],n[11]=n[14],n[14]=a,this}setPosition(n,a,s){const u=this.elements;return n.isVector3?(u[12]=n.x,u[13]=n.y,u[14]=n.z):(u[12]=n,u[13]=a,u[14]=s),this}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],h=n[4],d=n[5],_=n[6],m=n[7],x=n[8],p=n[9],S=n[10],M=n[11],b=n[12],R=n[13],y=n[14],v=n[15],z=p*y*m-R*S*m+R*_*M-d*y*M-p*_*v+d*S*v,O=b*S*m-x*y*m-b*_*M+h*y*M+x*_*v-h*S*v,D=x*R*m-b*p*m+b*d*M-h*R*M-x*d*v+h*p*v,H=b*p*_-x*R*_-b*d*S+h*R*S+x*d*y-h*p*y,I=a*z+s*O+u*D+f*H;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/I;return n[0]=z*L,n[1]=(R*S*f-p*y*f-R*u*M+s*y*M+p*u*v-s*S*v)*L,n[2]=(d*y*f-R*_*f+R*u*m-s*y*m-d*u*v+s*_*v)*L,n[3]=(p*_*f-d*S*f-p*u*m+s*S*m+d*u*M-s*_*M)*L,n[4]=O*L,n[5]=(x*y*f-b*S*f+b*u*M-a*y*M-x*u*v+a*S*v)*L,n[6]=(b*_*f-h*y*f-b*u*m+a*y*m+h*u*v-a*_*v)*L,n[7]=(h*S*f-x*_*f+x*u*m-a*S*m-h*u*M+a*_*M)*L,n[8]=D*L,n[9]=(b*p*f-x*R*f-b*s*M+a*R*M+x*s*v-a*p*v)*L,n[10]=(h*R*f-b*d*f+b*s*m-a*R*m-h*s*v+a*d*v)*L,n[11]=(x*d*f-h*p*f-x*s*m+a*p*m+h*s*M-a*d*M)*L,n[12]=H*L,n[13]=(x*R*u-b*p*u+b*s*S-a*R*S-x*s*y+a*p*y)*L,n[14]=(b*d*u-h*R*u-b*s*_+a*R*_+h*s*y-a*d*y)*L,n[15]=(h*p*u-x*d*u+x*s*_-a*p*_-h*s*S+a*d*S)*L,this}scale(n){const a=this.elements,s=n.x,u=n.y,f=n.z;return a[0]*=s,a[4]*=u,a[8]*=f,a[1]*=s,a[5]*=u,a[9]*=f,a[2]*=s,a[6]*=u,a[10]*=f,a[3]*=s,a[7]*=u,a[11]*=f,this}getMaxScaleOnAxis(){const n=this.elements,a=n[0]*n[0]+n[1]*n[1]+n[2]*n[2],s=n[4]*n[4]+n[5]*n[5]+n[6]*n[6],u=n[8]*n[8]+n[9]*n[9]+n[10]*n[10];return Math.sqrt(Math.max(a,s,u))}makeTranslation(n,a,s){return n.isVector3?this.set(1,0,0,n.x,0,1,0,n.y,0,0,1,n.z,0,0,0,1):this.set(1,0,0,n,0,1,0,a,0,0,1,s,0,0,0,1),this}makeRotationX(n){const a=Math.cos(n),s=Math.sin(n);return this.set(1,0,0,0,0,a,-s,0,0,s,a,0,0,0,0,1),this}makeRotationY(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,0,s,0,0,1,0,0,-s,0,a,0,0,0,0,1),this}makeRotationZ(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,0,s,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(n,a){const s=Math.cos(a),u=Math.sin(a),f=1-s,h=n.x,d=n.y,_=n.z,m=f*h,x=f*d;return this.set(m*h+s,m*d-u*_,m*_+u*d,0,m*d+u*_,x*d+s,x*_-u*h,0,m*_-u*d,x*_+u*h,f*_*_+s,0,0,0,0,1),this}makeScale(n,a,s){return this.set(n,0,0,0,0,a,0,0,0,0,s,0,0,0,0,1),this}makeShear(n,a,s,u,f,h){return this.set(1,s,f,0,n,1,h,0,a,u,1,0,0,0,0,1),this}compose(n,a,s){const u=this.elements,f=a._x,h=a._y,d=a._z,_=a._w,m=f+f,x=h+h,p=d+d,S=f*m,M=f*x,b=f*p,R=h*x,y=h*p,v=d*p,z=_*m,O=_*x,D=_*p,H=s.x,I=s.y,L=s.z;return u[0]=(1-(R+v))*H,u[1]=(M+D)*H,u[2]=(b-O)*H,u[3]=0,u[4]=(M-D)*I,u[5]=(1-(S+v))*I,u[6]=(y+z)*I,u[7]=0,u[8]=(b+O)*L,u[9]=(y-z)*L,u[10]=(1-(S+R))*L,u[11]=0,u[12]=n.x,u[13]=n.y,u[14]=n.z,u[15]=1,this}decompose(n,a,s){const u=this.elements;let f=Bs.set(u[0],u[1],u[2]).length();const h=Bs.set(u[4],u[5],u[6]).length(),d=Bs.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),n.x=u[12],n.y=u[13],n.z=u[14],Ci.copy(this);const m=1/f,x=1/h,p=1/d;return Ci.elements[0]*=m,Ci.elements[1]*=m,Ci.elements[2]*=m,Ci.elements[4]*=x,Ci.elements[5]*=x,Ci.elements[6]*=x,Ci.elements[8]*=p,Ci.elements[9]*=p,Ci.elements[10]*=p,a.setFromRotationMatrix(Ci),s.x=f,s.y=h,s.z=d,this}makePerspective(n,a,s,u,f,h,d=Wi,_=!1){const m=this.elements,x=2*f/(a-n),p=2*f/(s-u),S=(a+n)/(a-n),M=(s+u)/(s-u);let b,R;if(_)b=f/(h-f),R=h*f/(h-f);else if(d===Wi)b=-(h+f)/(h-f),R=-2*h*f/(h-f);else if(d===xc)b=-h/(h-f),R=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=x,m[4]=0,m[8]=S,m[12]=0,m[1]=0,m[5]=p,m[9]=M,m[13]=0,m[2]=0,m[6]=0,m[10]=b,m[14]=R,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(n,a,s,u,f,h,d=Wi,_=!1){const m=this.elements,x=2/(a-n),p=2/(s-u),S=-(a+n)/(a-n),M=-(s+u)/(s-u);let b,R;if(_)b=1/(h-f),R=h/(h-f);else if(d===Wi)b=-2/(h-f),R=-(h+f)/(h-f);else if(d===xc)b=-1/(h-f),R=-f/(h-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=x,m[4]=0,m[8]=0,m[12]=S,m[1]=0,m[5]=p,m[9]=0,m[13]=M,m[2]=0,m[6]=0,m[10]=b,m[14]=R,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<16;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<16;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n[a+9]=s[9],n[a+10]=s[10],n[a+11]=s[11],n[a+12]=s[12],n[a+13]=s[13],n[a+14]=s[14],n[a+15]=s[15],n}}const Bs=new ut,Ci=new on,zE=new ut(0,0,0),IE=new ut(1,1,1),tr=new ut,Wu=new ut,ri=new ut,d0=new on,p0=new dl;class Ma{constructor(n=0,a=0,s=0,u=Ma.DEFAULT_ORDER){this.isEuler=!0,this._x=n,this._y=a,this._z=s,this._order=u}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get order(){return this._order}set order(n){this._order=n,this._onChangeCallback()}set(n,a,s,u=this._order){return this._x=n,this._y=a,this._z=s,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(n){return this._x=n._x,this._y=n._y,this._z=n._z,this._order=n._order,this._onChangeCallback(),this}setFromRotationMatrix(n,a=this._order,s=!0){const u=n.elements,f=u[0],h=u[4],d=u[8],_=u[1],m=u[5],x=u[9],p=u[2],S=u[6],M=u[10];switch(a){case"XYZ":this._y=Math.asin(be(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-x,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(S,m),this._z=0);break;case"YXZ":this._x=Math.asin(-be(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(_,m)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(be(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-p,M),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(_,f));break;case"ZYX":this._y=Math.asin(-be(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(S,M),this._z=Math.atan2(_,f)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(be(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(-x,m),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,m),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-x,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,s===!0&&this._onChangeCallback(),this}setFromQuaternion(n,a,s){return d0.makeRotationFromQuaternion(n),this.setFromRotationMatrix(d0,a,s)}setFromVector3(n,a=this._order){return this.set(n.x,n.y,n.z,a)}reorder(n){return p0.setFromEuler(this),this.setFromQuaternion(p0,n)}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._order===this._order}fromArray(n){return this._x=n[0],this._y=n[1],this._z=n[2],n[3]!==void 0&&(this._order=n[3]),this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._order,n}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ma.DEFAULT_ORDER="XYZ";class bx{constructor(){this.mask=1}set(n){this.mask=(1<<n|0)>>>0}enable(n){this.mask|=1<<n|0}enableAll(){this.mask=-1}toggle(n){this.mask^=1<<n|0}disable(n){this.mask&=~(1<<n|0)}disableAll(){this.mask=0}test(n){return(this.mask&n.mask)!==0}isEnabled(n){return(this.mask&(1<<n|0))!==0}}let BE=0;const m0=new ut,Fs=new dl,pa=new on,ju=new ut,tl=new ut,FE=new ut,HE=new dl,g0=new ut(1,0,0),_0=new ut(0,1,0),v0=new ut(0,0,1),x0={type:"added"},GE={type:"removed"},Hs={type:"childadded",child:null},gd={type:"childremoved",child:null};class Gn extends eo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:BE++}),this.uuid=hl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Gn.DEFAULT_UP.clone();const n=new ut,a=new Ma,s=new dl,u=new ut(1,1,1);function f(){s.setFromEuler(a,!1)}function h(){a.setFromQuaternion(s,void 0,!1)}a._onChange(f),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:n},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new on},normalMatrix:{value:new de}}),this.matrix=new on,this.matrixWorld=new on,this.matrixAutoUpdate=Gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(n){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(n),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(n){return this.quaternion.premultiply(n),this}setRotationFromAxisAngle(n,a){this.quaternion.setFromAxisAngle(n,a)}setRotationFromEuler(n){this.quaternion.setFromEuler(n,!0)}setRotationFromMatrix(n){this.quaternion.setFromRotationMatrix(n)}setRotationFromQuaternion(n){this.quaternion.copy(n)}rotateOnAxis(n,a){return Fs.setFromAxisAngle(n,a),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(n,a){return Fs.setFromAxisAngle(n,a),this.quaternion.premultiply(Fs),this}rotateX(n){return this.rotateOnAxis(g0,n)}rotateY(n){return this.rotateOnAxis(_0,n)}rotateZ(n){return this.rotateOnAxis(v0,n)}translateOnAxis(n,a){return m0.copy(n).applyQuaternion(this.quaternion),this.position.add(m0.multiplyScalar(a)),this}translateX(n){return this.translateOnAxis(g0,n)}translateY(n){return this.translateOnAxis(_0,n)}translateZ(n){return this.translateOnAxis(v0,n)}localToWorld(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(this.matrixWorld)}worldToLocal(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(pa.copy(this.matrixWorld).invert())}lookAt(n,a,s){n.isVector3?ju.copy(n):ju.set(n,a,s);const u=this.parent;this.updateWorldMatrix(!0,!1),tl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pa.lookAt(tl,ju,this.up):pa.lookAt(ju,tl,this.up),this.quaternion.setFromRotationMatrix(pa),u&&(pa.extractRotation(u.matrixWorld),Fs.setFromRotationMatrix(pa),this.quaternion.premultiply(Fs.invert()))}add(n){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return n===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",n),this):(n&&n.isObject3D?(n.removeFromParent(),n.parent=this,this.children.push(n),n.dispatchEvent(x0),Hs.child=n,this.dispatchEvent(Hs),Hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",n),this)}remove(n){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const a=this.children.indexOf(n);return a!==-1&&(n.parent=null,this.children.splice(a,1),n.dispatchEvent(GE),gd.child=n,this.dispatchEvent(gd),gd.child=null),this}removeFromParent(){const n=this.parent;return n!==null&&n.remove(this),this}clear(){return this.remove(...this.children)}attach(n){return this.updateWorldMatrix(!0,!1),pa.copy(this.matrixWorld).invert(),n.parent!==null&&(n.parent.updateWorldMatrix(!0,!1),pa.multiply(n.parent.matrixWorld)),n.applyMatrix4(pa),n.removeFromParent(),n.parent=this,this.children.push(n),n.updateWorldMatrix(!1,!0),n.dispatchEvent(x0),Hs.child=n,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(n){return this.getObjectByProperty("id",n)}getObjectByName(n){return this.getObjectByProperty("name",n)}getObjectByProperty(n,a){if(this[n]===a)return this;for(let s=0,u=this.children.length;s<u;s++){const h=this.children[s].getObjectByProperty(n,a);if(h!==void 0)return h}}getObjectsByProperty(n,a,s=[]){this[n]===a&&s.push(this);const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].getObjectsByProperty(n,a,s);return s}getWorldPosition(n){return this.updateWorldMatrix(!0,!1),n.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tl,n,FE),n}getWorldScale(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tl,HE,n),n}getWorldDirection(n){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return n.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(n){n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverse(n)}traverseVisible(n){if(this.visible===!1)return;n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverseVisible(n)}traverseAncestors(n){const a=this.parent;a!==null&&(n(a),a.traverseAncestors(n))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(n){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].updateMatrixWorld(n)}updateWorldMatrix(n,a){const s=this.parent;if(n===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(n){const a=n===void 0||typeof n=="string",s={};a&&(n={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(d=>({...d})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(n),u.indirectTexture=this._indirectTexture.toJSON(n),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(n)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(d,_){return d[_.uuid]===void 0&&(d[_.uuid]=_.toJSON(n)),_.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(n).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(n).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(n.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const _=d.shapes;if(Array.isArray(_))for(let m=0,x=_.length;m<x;m++){const p=_[m];f(n.shapes,p)}else f(n.shapes,_)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(n.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let _=0,m=this.material.length;_<m;_++)d.push(f(n.materials,this.material[_]));u.material=d}else u.material=f(n.materials,this.material);if(this.children.length>0){u.children=[];for(let d=0;d<this.children.length;d++)u.children.push(this.children[d].toJSON(n).object)}if(this.animations.length>0){u.animations=[];for(let d=0;d<this.animations.length;d++){const _=this.animations[d];u.animations.push(f(n.animations,_))}}if(a){const d=h(n.geometries),_=h(n.materials),m=h(n.textures),x=h(n.images),p=h(n.shapes),S=h(n.skeletons),M=h(n.animations),b=h(n.nodes);d.length>0&&(s.geometries=d),_.length>0&&(s.materials=_),m.length>0&&(s.textures=m),x.length>0&&(s.images=x),p.length>0&&(s.shapes=p),S.length>0&&(s.skeletons=S),M.length>0&&(s.animations=M),b.length>0&&(s.nodes=b)}return s.object=u,s;function h(d){const _=[];for(const m in d){const x=d[m];delete x.metadata,_.push(x)}return _}}clone(n){return new this.constructor().copy(this,n)}copy(n,a=!0){if(this.name=n.name,this.up.copy(n.up),this.position.copy(n.position),this.rotation.order=n.rotation.order,this.quaternion.copy(n.quaternion),this.scale.copy(n.scale),this.matrix.copy(n.matrix),this.matrixWorld.copy(n.matrixWorld),this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrixWorldAutoUpdate=n.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=n.matrixWorldNeedsUpdate,this.layers.mask=n.layers.mask,this.visible=n.visible,this.castShadow=n.castShadow,this.receiveShadow=n.receiveShadow,this.frustumCulled=n.frustumCulled,this.renderOrder=n.renderOrder,this.animations=n.animations.slice(),this.userData=JSON.parse(JSON.stringify(n.userData)),a===!0)for(let s=0;s<n.children.length;s++){const u=n.children[s];this.add(u.clone())}return this}}Gn.DEFAULT_UP=new ut(0,1,0);Gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wi=new ut,ma=new ut,_d=new ut,ga=new ut,Gs=new ut,Vs=new ut,S0=new ut,vd=new ut,xd=new ut,Sd=new ut,yd=new sn,Md=new sn,Ed=new sn;class Di{constructor(n=new ut,a=new ut,s=new ut){this.a=n,this.b=a,this.c=s}static getNormal(n,a,s,u){u.subVectors(s,a),wi.subVectors(n,a),u.cross(wi);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(n,a,s,u,f){wi.subVectors(u,a),ma.subVectors(s,a),_d.subVectors(n,a);const h=wi.dot(wi),d=wi.dot(ma),_=wi.dot(_d),m=ma.dot(ma),x=ma.dot(_d),p=h*m-d*d;if(p===0)return f.set(0,0,0),null;const S=1/p,M=(m*_-d*x)*S,b=(h*x-d*_)*S;return f.set(1-M-b,b,M)}static containsPoint(n,a,s,u){return this.getBarycoord(n,a,s,u,ga)===null?!1:ga.x>=0&&ga.y>=0&&ga.x+ga.y<=1}static getInterpolation(n,a,s,u,f,h,d,_){return this.getBarycoord(n,a,s,u,ga)===null?(_.x=0,_.y=0,"z"in _&&(_.z=0),"w"in _&&(_.w=0),null):(_.setScalar(0),_.addScaledVector(f,ga.x),_.addScaledVector(h,ga.y),_.addScaledVector(d,ga.z),_)}static getInterpolatedAttribute(n,a,s,u,f,h){return yd.setScalar(0),Md.setScalar(0),Ed.setScalar(0),yd.fromBufferAttribute(n,a),Md.fromBufferAttribute(n,s),Ed.fromBufferAttribute(n,u),h.setScalar(0),h.addScaledVector(yd,f.x),h.addScaledVector(Md,f.y),h.addScaledVector(Ed,f.z),h}static isFrontFacing(n,a,s,u){return wi.subVectors(s,a),ma.subVectors(n,a),wi.cross(ma).dot(u)<0}set(n,a,s){return this.a.copy(n),this.b.copy(a),this.c.copy(s),this}setFromPointsAndIndices(n,a,s,u){return this.a.copy(n[a]),this.b.copy(n[s]),this.c.copy(n[u]),this}setFromAttributeAndIndices(n,a,s,u){return this.a.fromBufferAttribute(n,a),this.b.fromBufferAttribute(n,s),this.c.fromBufferAttribute(n,u),this}clone(){return new this.constructor().copy(this)}copy(n){return this.a.copy(n.a),this.b.copy(n.b),this.c.copy(n.c),this}getArea(){return wi.subVectors(this.c,this.b),ma.subVectors(this.a,this.b),wi.cross(ma).length()*.5}getMidpoint(n){return n.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(n){return Di.getNormal(this.a,this.b,this.c,n)}getPlane(n){return n.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(n,a){return Di.getBarycoord(n,this.a,this.b,this.c,a)}getInterpolation(n,a,s,u,f){return Di.getInterpolation(n,this.a,this.b,this.c,a,s,u,f)}containsPoint(n){return Di.containsPoint(n,this.a,this.b,this.c)}isFrontFacing(n){return Di.isFrontFacing(this.a,this.b,this.c,n)}intersectsBox(n){return n.intersectsTriangle(this)}closestPointToPoint(n,a){const s=this.a,u=this.b,f=this.c;let h,d;Gs.subVectors(u,s),Vs.subVectors(f,s),vd.subVectors(n,s);const _=Gs.dot(vd),m=Vs.dot(vd);if(_<=0&&m<=0)return a.copy(s);xd.subVectors(n,u);const x=Gs.dot(xd),p=Vs.dot(xd);if(x>=0&&p<=x)return a.copy(u);const S=_*p-x*m;if(S<=0&&_>=0&&x<=0)return h=_/(_-x),a.copy(s).addScaledVector(Gs,h);Sd.subVectors(n,f);const M=Gs.dot(Sd),b=Vs.dot(Sd);if(b>=0&&M<=b)return a.copy(f);const R=M*m-_*b;if(R<=0&&m>=0&&b<=0)return d=m/(m-b),a.copy(s).addScaledVector(Vs,d);const y=x*b-M*p;if(y<=0&&p-x>=0&&M-b>=0)return S0.subVectors(f,u),d=(p-x)/(p-x+(M-b)),a.copy(u).addScaledVector(S0,d);const v=1/(y+R+S);return h=R*v,d=S*v,a.copy(s).addScaledVector(Gs,h).addScaledVector(Vs,d)}equals(n){return n.a.equals(this.a)&&n.b.equals(this.b)&&n.c.equals(this.c)}}const Ax={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},er={h:0,s:0,l:0},Zu={h:0,s:0,l:0};function Td(o,n,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(n-o)*6*a:a<1/2?n:a<2/3?o+(n-o)*6*(2/3-a):o}class Ue{constructor(n,a,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(n,a,s)}set(n,a,s){if(a===void 0&&s===void 0){const u=n;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(n,a,s);return this}setScalar(n){return this.r=n,this.g=n,this.b=n,this}setHex(n,a=vi){return n=Math.floor(n),this.r=(n>>16&255)/255,this.g=(n>>8&255)/255,this.b=(n&255)/255,De.colorSpaceToWorking(this,a),this}setRGB(n,a,s,u=De.workingColorSpace){return this.r=n,this.g=a,this.b=s,De.colorSpaceToWorking(this,u),this}setHSL(n,a,s,u=De.workingColorSpace){if(n=AE(n,1),a=be(a,0,1),s=be(s,0,1),a===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+a):s+a-s*a,h=2*s-f;this.r=Td(h,f,n+1/3),this.g=Td(h,f,n),this.b=Td(h,f,n-1/3)}return De.colorSpaceToWorking(this,u),this}setStyle(n,a=vi){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+n+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(n)){let f;const h=u[1],d=u[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+n)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(n)){const f=u[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(h===6)return this.setHex(parseInt(f,16),a);console.warn("THREE.Color: Invalid hex color "+n)}else if(n&&n.length>0)return this.setColorName(n,a);return this}setColorName(n,a=vi){const s=Ax[n.toLowerCase()];return s!==void 0?this.setHex(s,a):console.warn("THREE.Color: Unknown color "+n),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(n){return this.r=n.r,this.g=n.g,this.b=n.b,this}copySRGBToLinear(n){return this.r=Sa(n.r),this.g=Sa(n.g),this.b=Sa(n.b),this}copyLinearToSRGB(n){return this.r=Zs(n.r),this.g=Zs(n.g),this.b=Zs(n.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(n=vi){return De.workingToColorSpace(On.copy(this),n),Math.round(be(On.r*255,0,255))*65536+Math.round(be(On.g*255,0,255))*256+Math.round(be(On.b*255,0,255))}getHexString(n=vi){return("000000"+this.getHex(n).toString(16)).slice(-6)}getHSL(n,a=De.workingColorSpace){De.workingToColorSpace(On.copy(this),a);const s=On.r,u=On.g,f=On.b,h=Math.max(s,u,f),d=Math.min(s,u,f);let _,m;const x=(d+h)/2;if(d===h)_=0,m=0;else{const p=h-d;switch(m=x<=.5?p/(h+d):p/(2-h-d),h){case s:_=(u-f)/p+(u<f?6:0);break;case u:_=(f-s)/p+2;break;case f:_=(s-u)/p+4;break}_/=6}return n.h=_,n.s=m,n.l=x,n}getRGB(n,a=De.workingColorSpace){return De.workingToColorSpace(On.copy(this),a),n.r=On.r,n.g=On.g,n.b=On.b,n}getStyle(n=vi){De.workingToColorSpace(On.copy(this),n);const a=On.r,s=On.g,u=On.b;return n!==vi?`color(${n} ${a.toFixed(3)} ${s.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(s*255)},${Math.round(u*255)})`}offsetHSL(n,a,s){return this.getHSL(er),this.setHSL(er.h+n,er.s+a,er.l+s)}add(n){return this.r+=n.r,this.g+=n.g,this.b+=n.b,this}addColors(n,a){return this.r=n.r+a.r,this.g=n.g+a.g,this.b=n.b+a.b,this}addScalar(n){return this.r+=n,this.g+=n,this.b+=n,this}sub(n){return this.r=Math.max(0,this.r-n.r),this.g=Math.max(0,this.g-n.g),this.b=Math.max(0,this.b-n.b),this}multiply(n){return this.r*=n.r,this.g*=n.g,this.b*=n.b,this}multiplyScalar(n){return this.r*=n,this.g*=n,this.b*=n,this}lerp(n,a){return this.r+=(n.r-this.r)*a,this.g+=(n.g-this.g)*a,this.b+=(n.b-this.b)*a,this}lerpColors(n,a,s){return this.r=n.r+(a.r-n.r)*s,this.g=n.g+(a.g-n.g)*s,this.b=n.b+(a.b-n.b)*s,this}lerpHSL(n,a){this.getHSL(er),n.getHSL(Zu);const s=sd(er.h,Zu.h,a),u=sd(er.s,Zu.s,a),f=sd(er.l,Zu.l,a);return this.setHSL(s,u,f),this}setFromVector3(n){return this.r=n.x,this.g=n.y,this.b=n.z,this}applyMatrix3(n){const a=this.r,s=this.g,u=this.b,f=n.elements;return this.r=f[0]*a+f[3]*s+f[6]*u,this.g=f[1]*a+f[4]*s+f[7]*u,this.b=f[2]*a+f[5]*s+f[8]*u,this}equals(n){return n.r===this.r&&n.g===this.g&&n.b===this.b}fromArray(n,a=0){return this.r=n[a],this.g=n[a+1],this.b=n[a+2],this}toArray(n=[],a=0){return n[a]=this.r,n[a+1]=this.g,n[a+2]=this.b,n}fromBufferAttribute(n,a){return this.r=n.getX(a),this.g=n.getY(a),this.b=n.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new Ue;Ue.NAMES=Ax;let VE=0;class no extends eo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:VE++}),this.uuid=hl(),this.name="",this.type="Material",this.blending=js,this.side=or,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Id,this.blendDst=Bd,this.blendEquation=Gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=s0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(n){this._alphaTest>0!=n>0&&this.version++,this._alphaTest=n}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(n){if(n!==void 0)for(const a in n){const s=n[a];if(s===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(s):u&&u.isVector3&&s&&s.isVector3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";a&&(n={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(n).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(n).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(n).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(n).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(n).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(n).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(n).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(n).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(n).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(n).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(n).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(n).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(n).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(n).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(n).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(n).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(n).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(n).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(n).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(n).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(n).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(n).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(n).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(n).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(n).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(n).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==js&&(s.blending=this.blending),this.side!==or&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Id&&(s.blendSrc=this.blendSrc),this.blendDst!==Bd&&(s.blendDst=this.blendDst),this.blendEquation!==Gr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Ks&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==s0&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function u(f){const h=[];for(const d in f){const _=f[d];delete _.metadata,h.push(_)}return h}if(a){const f=u(n.textures),h=u(n.images);f.length>0&&(s.textures=f),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(n){this.name=n.name,this.blending=n.blending,this.side=n.side,this.vertexColors=n.vertexColors,this.opacity=n.opacity,this.transparent=n.transparent,this.blendSrc=n.blendSrc,this.blendDst=n.blendDst,this.blendEquation=n.blendEquation,this.blendSrcAlpha=n.blendSrcAlpha,this.blendDstAlpha=n.blendDstAlpha,this.blendEquationAlpha=n.blendEquationAlpha,this.blendColor.copy(n.blendColor),this.blendAlpha=n.blendAlpha,this.depthFunc=n.depthFunc,this.depthTest=n.depthTest,this.depthWrite=n.depthWrite,this.stencilWriteMask=n.stencilWriteMask,this.stencilFunc=n.stencilFunc,this.stencilRef=n.stencilRef,this.stencilFuncMask=n.stencilFuncMask,this.stencilFail=n.stencilFail,this.stencilZFail=n.stencilZFail,this.stencilZPass=n.stencilZPass,this.stencilWrite=n.stencilWrite;const a=n.clippingPlanes;let s=null;if(a!==null){const u=a.length;s=new Array(u);for(let f=0;f!==u;++f)s[f]=a[f].clone()}return this.clippingPlanes=s,this.clipIntersection=n.clipIntersection,this.clipShadows=n.clipShadows,this.shadowSide=n.shadowSide,this.colorWrite=n.colorWrite,this.precision=n.precision,this.polygonOffset=n.polygonOffset,this.polygonOffsetFactor=n.polygonOffsetFactor,this.polygonOffsetUnits=n.polygonOffsetUnits,this.dithering=n.dithering,this.alphaTest=n.alphaTest,this.alphaHash=n.alphaHash,this.alphaToCoverage=n.alphaToCoverage,this.premultipliedAlpha=n.premultipliedAlpha,this.forceSinglePass=n.forceSinglePass,this.visible=n.visible,this.toneMapped=n.toneMapped,this.userData=JSON.parse(JSON.stringify(n.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(n){n===!0&&this.version++}}class Rx extends no{constructor(n){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ma,this.combine=hx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.lightMap=n.lightMap,this.lightMapIntensity=n.lightMapIntensity,this.aoMap=n.aoMap,this.aoMapIntensity=n.aoMapIntensity,this.specularMap=n.specularMap,this.alphaMap=n.alphaMap,this.envMap=n.envMap,this.envMapRotation.copy(n.envMapRotation),this.combine=n.combine,this.reflectivity=n.reflectivity,this.refractionRatio=n.refractionRatio,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.wireframeLinecap=n.wireframeLinecap,this.wireframeLinejoin=n.wireframeLinejoin,this.fog=n.fog,this}}const dn=new ut,Ku=new He;let XE=0;class wn{constructor(n,a,s=!1){if(Array.isArray(n))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:XE++}),this.name="",this.array=n,this.itemSize=a,this.count=n!==void 0?n.length/a:0,this.normalized=s,this.usage=o0,this.updateRanges=[],this.gpuType=xa,this.version=0}onUploadCallback(){}set needsUpdate(n){n===!0&&this.version++}setUsage(n){return this.usage=n,this}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(n){return this.name=n.name,this.array=new n.array.constructor(n.array),this.itemSize=n.itemSize,this.count=n.count,this.normalized=n.normalized,this.usage=n.usage,this.gpuType=n.gpuType,this}copyAt(n,a,s){n*=this.itemSize,s*=a.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[n+u]=a.array[s+u];return this}copyArray(n){return this.array.set(n),this}applyMatrix3(n){if(this.itemSize===2)for(let a=0,s=this.count;a<s;a++)Ku.fromBufferAttribute(this,a),Ku.applyMatrix3(n),this.setXY(a,Ku.x,Ku.y);else if(this.itemSize===3)for(let a=0,s=this.count;a<s;a++)dn.fromBufferAttribute(this,a),dn.applyMatrix3(n),this.setXYZ(a,dn.x,dn.y,dn.z);return this}applyMatrix4(n){for(let a=0,s=this.count;a<s;a++)dn.fromBufferAttribute(this,a),dn.applyMatrix4(n),this.setXYZ(a,dn.x,dn.y,dn.z);return this}applyNormalMatrix(n){for(let a=0,s=this.count;a<s;a++)dn.fromBufferAttribute(this,a),dn.applyNormalMatrix(n),this.setXYZ(a,dn.x,dn.y,dn.z);return this}transformDirection(n){for(let a=0,s=this.count;a<s;a++)dn.fromBufferAttribute(this,a),dn.transformDirection(n),this.setXYZ(a,dn.x,dn.y,dn.z);return this}set(n,a=0){return this.array.set(n,a),this}getComponent(n,a){let s=this.array[n*this.itemSize+a];return this.normalized&&(s=Qo(s,this.array)),s}setComponent(n,a,s){return this.normalized&&(s=Wn(s,this.array)),this.array[n*this.itemSize+a]=s,this}getX(n){let a=this.array[n*this.itemSize];return this.normalized&&(a=Qo(a,this.array)),a}setX(n,a){return this.normalized&&(a=Wn(a,this.array)),this.array[n*this.itemSize]=a,this}getY(n){let a=this.array[n*this.itemSize+1];return this.normalized&&(a=Qo(a,this.array)),a}setY(n,a){return this.normalized&&(a=Wn(a,this.array)),this.array[n*this.itemSize+1]=a,this}getZ(n){let a=this.array[n*this.itemSize+2];return this.normalized&&(a=Qo(a,this.array)),a}setZ(n,a){return this.normalized&&(a=Wn(a,this.array)),this.array[n*this.itemSize+2]=a,this}getW(n){let a=this.array[n*this.itemSize+3];return this.normalized&&(a=Qo(a,this.array)),a}setW(n,a){return this.normalized&&(a=Wn(a,this.array)),this.array[n*this.itemSize+3]=a,this}setXY(n,a,s){return n*=this.itemSize,this.normalized&&(a=Wn(a,this.array),s=Wn(s,this.array)),this.array[n+0]=a,this.array[n+1]=s,this}setXYZ(n,a,s,u){return n*=this.itemSize,this.normalized&&(a=Wn(a,this.array),s=Wn(s,this.array),u=Wn(u,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this}setXYZW(n,a,s,u,f){return n*=this.itemSize,this.normalized&&(a=Wn(a,this.array),s=Wn(s,this.array),u=Wn(u,this.array),f=Wn(f,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this.array[n+3]=f,this}onUpload(n){return this.onUploadCallback=n,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const n={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(n.name=this.name),this.usage!==o0&&(n.usage=this.usage),n}}class Cx extends wn{constructor(n,a,s){super(new Uint16Array(n),a,s)}}class wx extends wn{constructor(n,a,s){super(new Uint32Array(n),a,s)}}class sr extends wn{constructor(n,a,s){super(new Float32Array(n),a,s)}}let kE=0;const _i=new on,bd=new Gn,Xs=new ut,si=new pl,el=new pl,Mn=new ut;class Si extends eo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kE++}),this.uuid=hl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(n){return Array.isArray(n)?this.index=new(Ex(n)?wx:Cx)(n,1):this.index=n,this}setIndirect(n){return this.indirect=n,this}getIndirect(){return this.indirect}getAttribute(n){return this.attributes[n]}setAttribute(n,a){return this.attributes[n]=a,this}deleteAttribute(n){return delete this.attributes[n],this}hasAttribute(n){return this.attributes[n]!==void 0}addGroup(n,a,s=0){this.groups.push({start:n,count:a,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(n,a){this.drawRange.start=n,this.drawRange.count=a}applyMatrix4(n){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(n),a.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new de().getNormalMatrix(n);s.applyNormalMatrix(f),s.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(n),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(n){return _i.makeRotationFromQuaternion(n),this.applyMatrix4(_i),this}rotateX(n){return _i.makeRotationX(n),this.applyMatrix4(_i),this}rotateY(n){return _i.makeRotationY(n),this.applyMatrix4(_i),this}rotateZ(n){return _i.makeRotationZ(n),this.applyMatrix4(_i),this}translate(n,a,s){return _i.makeTranslation(n,a,s),this.applyMatrix4(_i),this}scale(n,a,s){return _i.makeScale(n,a,s),this.applyMatrix4(_i),this}lookAt(n){return bd.lookAt(n),bd.updateMatrix(),this.applyMatrix4(bd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(n){const a=this.getAttribute("position");if(a===void 0){const s=[];for(let u=0,f=n.length;u<f;u++){const h=n[u];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new sr(s,3))}else{const s=Math.min(n.length,a.count);for(let u=0;u<s;u++){const f=n[u];a.setXYZ(u,f.x,f.y,f.z||0)}n.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pl);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ut(-1/0,-1/0,-1/0),new ut(1/0,1/0,1/0));return}if(n!==void 0){if(this.boundingBox.setFromBufferAttribute(n),a)for(let s=0,u=a.length;s<u;s++){const f=a[s];si.setFromBufferAttribute(f),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ml);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ut,1/0);return}if(n){const s=this.boundingSphere.center;if(si.setFromBufferAttribute(n),a)for(let f=0,h=a.length;f<h;f++){const d=a[f];el.setFromBufferAttribute(d),this.morphTargetsRelative?(Mn.addVectors(si.min,el.min),si.expandByPoint(Mn),Mn.addVectors(si.max,el.max),si.expandByPoint(Mn)):(si.expandByPoint(el.min),si.expandByPoint(el.max))}si.getCenter(s);let u=0;for(let f=0,h=n.count;f<h;f++)Mn.fromBufferAttribute(n,f),u=Math.max(u,s.distanceToSquared(Mn));if(a)for(let f=0,h=a.length;f<h;f++){const d=a[f],_=this.morphTargetsRelative;for(let m=0,x=d.count;m<x;m++)Mn.fromBufferAttribute(d,m),_&&(Xs.fromBufferAttribute(n,m),Mn.add(Xs)),u=Math.max(u,s.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const n=this.index,a=this.attributes;if(n===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=a.position,u=a.normal,f=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wn(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],_=[];for(let U=0;U<s.count;U++)d[U]=new ut,_[U]=new ut;const m=new ut,x=new ut,p=new ut,S=new He,M=new He,b=new He,R=new ut,y=new ut;function v(U,A,C){m.fromBufferAttribute(s,U),x.fromBufferAttribute(s,A),p.fromBufferAttribute(s,C),S.fromBufferAttribute(f,U),M.fromBufferAttribute(f,A),b.fromBufferAttribute(f,C),x.sub(m),p.sub(m),M.sub(S),b.sub(S);const G=1/(M.x*b.y-b.x*M.y);isFinite(G)&&(R.copy(x).multiplyScalar(b.y).addScaledVector(p,-M.y).multiplyScalar(G),y.copy(p).multiplyScalar(M.x).addScaledVector(x,-b.x).multiplyScalar(G),d[U].add(R),d[A].add(R),d[C].add(R),_[U].add(y),_[A].add(y),_[C].add(y))}let z=this.groups;z.length===0&&(z=[{start:0,count:n.count}]);for(let U=0,A=z.length;U<A;++U){const C=z[U],G=C.start,Y=C.count;for(let F=G,st=G+Y;F<st;F+=3)v(n.getX(F+0),n.getX(F+1),n.getX(F+2))}const O=new ut,D=new ut,H=new ut,I=new ut;function L(U){H.fromBufferAttribute(u,U),I.copy(H);const A=d[U];O.copy(A),O.sub(H.multiplyScalar(H.dot(A))).normalize(),D.crossVectors(I,A);const G=D.dot(_[U])<0?-1:1;h.setXYZW(U,O.x,O.y,O.z,G)}for(let U=0,A=z.length;U<A;++U){const C=z[U],G=C.start,Y=C.count;for(let F=G,st=G+Y;F<st;F+=3)L(n.getX(F+0)),L(n.getX(F+1)),L(n.getX(F+2))}}computeVertexNormals(){const n=this.index,a=this.getAttribute("position");if(a!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new wn(new Float32Array(a.count*3),3),this.setAttribute("normal",s);else for(let S=0,M=s.count;S<M;S++)s.setXYZ(S,0,0,0);const u=new ut,f=new ut,h=new ut,d=new ut,_=new ut,m=new ut,x=new ut,p=new ut;if(n)for(let S=0,M=n.count;S<M;S+=3){const b=n.getX(S+0),R=n.getX(S+1),y=n.getX(S+2);u.fromBufferAttribute(a,b),f.fromBufferAttribute(a,R),h.fromBufferAttribute(a,y),x.subVectors(h,f),p.subVectors(u,f),x.cross(p),d.fromBufferAttribute(s,b),_.fromBufferAttribute(s,R),m.fromBufferAttribute(s,y),d.add(x),_.add(x),m.add(x),s.setXYZ(b,d.x,d.y,d.z),s.setXYZ(R,_.x,_.y,_.z),s.setXYZ(y,m.x,m.y,m.z)}else for(let S=0,M=a.count;S<M;S+=3)u.fromBufferAttribute(a,S+0),f.fromBufferAttribute(a,S+1),h.fromBufferAttribute(a,S+2),x.subVectors(h,f),p.subVectors(u,f),x.cross(p),s.setXYZ(S+0,x.x,x.y,x.z),s.setXYZ(S+1,x.x,x.y,x.z),s.setXYZ(S+2,x.x,x.y,x.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const n=this.attributes.normal;for(let a=0,s=n.count;a<s;a++)Mn.fromBufferAttribute(n,a),Mn.normalize(),n.setXYZ(a,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function n(d,_){const m=d.array,x=d.itemSize,p=d.normalized,S=new m.constructor(_.length*x);let M=0,b=0;for(let R=0,y=_.length;R<y;R++){d.isInterleavedBufferAttribute?M=_[R]*d.data.stride+d.offset:M=_[R]*x;for(let v=0;v<x;v++)S[b++]=m[M++]}return new wn(S,x,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new Si,s=this.index.array,u=this.attributes;for(const d in u){const _=u[d],m=n(_,s);a.setAttribute(d,m)}const f=this.morphAttributes;for(const d in f){const _=[],m=f[d];for(let x=0,p=m.length;x<p;x++){const S=m[x],M=n(S,s);_.push(M)}a.morphAttributes[d]=_}a.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,_=h.length;d<_;d++){const m=h[d];a.addGroup(m.start,m.count,m.materialIndex)}return a}toJSON(){const n={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),Object.keys(this.userData).length>0&&(n.userData=this.userData),this.parameters!==void 0){const _=this.parameters;for(const m in _)_[m]!==void 0&&(n[m]=_[m]);return n}n.data={attributes:{}};const a=this.index;a!==null&&(n.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const s=this.attributes;for(const _ in s){const m=s[_];n.data.attributes[_]=m.toJSON(n.data)}const u={};let f=!1;for(const _ in this.morphAttributes){const m=this.morphAttributes[_],x=[];for(let p=0,S=m.length;p<S;p++){const M=m[p];x.push(M.toJSON(n.data))}x.length>0&&(u[_]=x,f=!0)}f&&(n.data.morphAttributes=u,n.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(n.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(n.data.boundingSphere=d.toJSON()),n}clone(){return new this.constructor().copy(this)}copy(n){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=n.name;const s=n.index;s!==null&&this.setIndex(s.clone());const u=n.attributes;for(const m in u){const x=u[m];this.setAttribute(m,x.clone(a))}const f=n.morphAttributes;for(const m in f){const x=[],p=f[m];for(let S=0,M=p.length;S<M;S++)x.push(p[S].clone(a));this.morphAttributes[m]=x}this.morphTargetsRelative=n.morphTargetsRelative;const h=n.groups;for(let m=0,x=h.length;m<x;m++){const p=h[m];this.addGroup(p.start,p.count,p.materialIndex)}const d=n.boundingBox;d!==null&&(this.boundingBox=d.clone());const _=n.boundingSphere;return _!==null&&(this.boundingSphere=_.clone()),this.drawRange.start=n.drawRange.start,this.drawRange.count=n.drawRange.count,this.userData=n.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const y0=new on,Or=new Ip,Qu=new ml,M0=new ut,Ju=new ut,$u=new ut,tc=new ut,Ad=new ut,ec=new ut,E0=new ut,nc=new ut;class ji extends Gn{constructor(n=new Si,a=new Rx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=n,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),n.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=n.morphTargetInfluences.slice()),n.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},n.morphTargetDictionary)),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const u=a[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(n,a){const s=this.geometry,u=s.attributes.position,f=s.morphAttributes.position,h=s.morphTargetsRelative;a.fromBufferAttribute(u,n);const d=this.morphTargetInfluences;if(f&&d){ec.set(0,0,0);for(let _=0,m=f.length;_<m;_++){const x=d[_],p=f[_];x!==0&&(Ad.fromBufferAttribute(p,n),h?ec.addScaledVector(Ad,x):ec.addScaledVector(Ad.sub(a),x))}a.add(ec)}return a}raycast(n,a){const s=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Qu.copy(s.boundingSphere),Qu.applyMatrix4(f),Or.copy(n.ray).recast(n.near),!(Qu.containsPoint(Or.origin)===!1&&(Or.intersectSphere(Qu,M0)===null||Or.origin.distanceToSquared(M0)>(n.far-n.near)**2))&&(y0.copy(f).invert(),Or.copy(n.ray).applyMatrix4(y0),!(s.boundingBox!==null&&Or.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(n,a,Or)))}_computeIntersections(n,a,s){let u;const f=this.geometry,h=this.material,d=f.index,_=f.attributes.position,m=f.attributes.uv,x=f.attributes.uv1,p=f.attributes.normal,S=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let b=0,R=S.length;b<R;b++){const y=S[b],v=h[y.materialIndex],z=Math.max(y.start,M.start),O=Math.min(d.count,Math.min(y.start+y.count,M.start+M.count));for(let D=z,H=O;D<H;D+=3){const I=d.getX(D),L=d.getX(D+1),U=d.getX(D+2);u=ic(this,v,n,s,m,x,p,I,L,U),u&&(u.faceIndex=Math.floor(D/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const b=Math.max(0,M.start),R=Math.min(d.count,M.start+M.count);for(let y=b,v=R;y<v;y+=3){const z=d.getX(y),O=d.getX(y+1),D=d.getX(y+2);u=ic(this,h,n,s,m,x,p,z,O,D),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}else if(_!==void 0)if(Array.isArray(h))for(let b=0,R=S.length;b<R;b++){const y=S[b],v=h[y.materialIndex],z=Math.max(y.start,M.start),O=Math.min(_.count,Math.min(y.start+y.count,M.start+M.count));for(let D=z,H=O;D<H;D+=3){const I=D,L=D+1,U=D+2;u=ic(this,v,n,s,m,x,p,I,L,U),u&&(u.faceIndex=Math.floor(D/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const b=Math.max(0,M.start),R=Math.min(_.count,M.start+M.count);for(let y=b,v=R;y<v;y+=3){const z=y,O=y+1,D=y+2;u=ic(this,h,n,s,m,x,p,z,O,D),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}}}function qE(o,n,a,s,u,f,h,d){let _;if(n.side===jn?_=s.intersectTriangle(h,f,u,!0,d):_=s.intersectTriangle(u,f,h,n.side===or,d),_===null)return null;nc.copy(d),nc.applyMatrix4(o.matrixWorld);const m=a.ray.origin.distanceTo(nc);return m<a.near||m>a.far?null:{distance:m,point:nc.clone(),object:o}}function ic(o,n,a,s,u,f,h,d,_,m){o.getVertexPosition(d,Ju),o.getVertexPosition(_,$u),o.getVertexPosition(m,tc);const x=qE(o,n,a,s,Ju,$u,tc,E0);if(x){const p=new ut;Di.getBarycoord(E0,Ju,$u,tc,p),u&&(x.uv=Di.getInterpolatedAttribute(u,d,_,m,p,new He)),f&&(x.uv1=Di.getInterpolatedAttribute(f,d,_,m,p,new He)),h&&(x.normal=Di.getInterpolatedAttribute(h,d,_,m,p,new ut),x.normal.dot(s.direction)>0&&x.normal.multiplyScalar(-1));const S={a:d,b:_,c:m,normal:new ut,materialIndex:0};Di.getNormal(Ju,$u,tc,S.normal),x.face=S,x.barycoord=p}return x}class gl extends Si{constructor(n=1,a=1,s=1,u=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:n,height:a,depth:s,widthSegments:u,heightSegments:f,depthSegments:h};const d=this;u=Math.floor(u),f=Math.floor(f),h=Math.floor(h);const _=[],m=[],x=[],p=[];let S=0,M=0;b("z","y","x",-1,-1,s,a,n,h,f,0),b("z","y","x",1,-1,s,a,-n,h,f,1),b("x","z","y",1,1,n,s,a,u,h,2),b("x","z","y",1,-1,n,s,-a,u,h,3),b("x","y","z",1,-1,n,a,s,u,f,4),b("x","y","z",-1,-1,n,a,-s,u,f,5),this.setIndex(_),this.setAttribute("position",new sr(m,3)),this.setAttribute("normal",new sr(x,3)),this.setAttribute("uv",new sr(p,2));function b(R,y,v,z,O,D,H,I,L,U,A){const C=D/L,G=H/U,Y=D/2,F=H/2,st=I/2,at=L+1,q=U+1;let it=0,K=0;const vt=new ut;for(let St=0;St<q;St++){const Ot=St*G-F;for(let ne=0;ne<at;ne++){const ye=ne*C-Y;vt[R]=ye*z,vt[y]=Ot*O,vt[v]=st,m.push(vt.x,vt.y,vt.z),vt[R]=0,vt[y]=0,vt[v]=I>0?1:-1,x.push(vt.x,vt.y,vt.z),p.push(ne/L),p.push(1-St/U),it+=1}}for(let St=0;St<U;St++)for(let Ot=0;Ot<L;Ot++){const ne=S+Ot+at*St,ye=S+Ot+at*(St+1),V=S+(Ot+1)+at*(St+1),ht=S+(Ot+1)+at*St;_.push(ne,ye,ht),_.push(ye,V,ht),K+=6}d.addGroup(M,K,A),M+=K,S+=it}}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new gl(n.width,n.height,n.depth,n.widthSegments,n.heightSegments,n.depthSegments)}}function to(o){const n={};for(const a in o){n[a]={};for(const s in o[a]){const u=o[a][s];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[a][s]=null):n[a][s]=u.clone():Array.isArray(u)?n[a][s]=u.slice():n[a][s]=u}}return n}function Hn(o){const n={};for(let a=0;a<o.length;a++){const s=to(o[a]);for(const u in s)n[u]=s[u]}return n}function YE(o){const n=[];for(let a=0;a<o.length;a++)n.push(o[a].clone());return n}function Dx(o){const n=o.getRenderTarget();return n===null?o.outputColorSpace:n.isXRRenderTarget===!0?n.texture.colorSpace:De.workingColorSpace}const WE={clone:to,merge:Hn};var jE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ZE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zi extends no{constructor(n){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jE,this.fragmentShader=ZE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,n!==void 0&&this.setValues(n)}copy(n){return super.copy(n),this.fragmentShader=n.fragmentShader,this.vertexShader=n.vertexShader,this.uniforms=to(n.uniforms),this.uniformsGroups=YE(n.uniformsGroups),this.defines=Object.assign({},n.defines),this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.fog=n.fog,this.lights=n.lights,this.clipping=n.clipping,this.extensions=Object.assign({},n.extensions),this.glslVersion=n.glslVersion,this}toJSON(n){const a=super.toJSON(n);a.glslVersion=this.glslVersion,a.uniforms={};for(const u in this.uniforms){const h=this.uniforms[u].value;h&&h.isTexture?a.uniforms[u]={type:"t",value:h.toJSON(n).uuid}:h&&h.isColor?a.uniforms[u]={type:"c",value:h.getHex()}:h&&h.isVector2?a.uniforms[u]={type:"v2",value:h.toArray()}:h&&h.isVector3?a.uniforms[u]={type:"v3",value:h.toArray()}:h&&h.isVector4?a.uniforms[u]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?a.uniforms[u]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?a.uniforms[u]={type:"m4",value:h.toArray()}:a.uniforms[u]={value:h}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const s={};for(const u in this.extensions)this.extensions[u]===!0&&(s[u]=!0);return Object.keys(s).length>0&&(a.extensions=s),a}}class Bp extends Gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new on,this.projectionMatrix=new on,this.projectionMatrixInverse=new on,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(n,a){return super.copy(n,a),this.matrixWorldInverse.copy(n.matrixWorldInverse),this.projectionMatrix.copy(n.projectionMatrix),this.projectionMatrixInverse.copy(n.projectionMatrixInverse),this.coordinateSystem=n.coordinateSystem,this}getWorldDirection(n){return super.getWorldDirection(n).negate()}updateMatrixWorld(n){super.updateMatrixWorld(n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(n,a){super.updateWorldMatrix(n,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const nr=new ut,T0=new He,b0=new He;class xi extends Bp{constructor(n=50,a=1,s=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=n,this.zoom=1,this.near=s,this.far=u,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.fov=n.fov,this.zoom=n.zoom,this.near=n.near,this.far=n.far,this.focus=n.focus,this.aspect=n.aspect,this.view=n.view===null?null:Object.assign({},n.view),this.filmGauge=n.filmGauge,this.filmOffset=n.filmOffset,this}setFocalLength(n){const a=.5*this.getFilmHeight()/n;this.fov=Tp*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const n=Math.tan(rd*.5*this.fov);return .5*this.getFilmHeight()/n}getEffectiveFOV(){return Tp*2*Math.atan(Math.tan(rd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(n,a,s){nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(nr.x,nr.y).multiplyScalar(-n/nr.z),nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(nr.x,nr.y).multiplyScalar(-n/nr.z)}getViewSize(n,a){return this.getViewBounds(n,T0,b0),a.subVectors(b0,T0)}setViewOffset(n,a,s,u,f,h){this.aspect=n/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=this.near;let a=n*Math.tan(rd*.5*this.fov)/this.zoom,s=2*a,u=this.aspect*s,f=-.5*u;const h=this.view;if(this.view!==null&&this.view.enabled){const _=h.fullWidth,m=h.fullHeight;f+=h.offsetX*u/_,a-=h.offsetY*s/m,u*=h.width/_,s*=h.height/m}const d=this.filmOffset;d!==0&&(f+=n*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,a,a-s,n,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const ks=-90,qs=1;class KE extends Gn{constructor(n,a,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new xi(ks,qs,n,a);u.layers=this.layers,this.add(u);const f=new xi(ks,qs,n,a);f.layers=this.layers,this.add(f);const h=new xi(ks,qs,n,a);h.layers=this.layers,this.add(h);const d=new xi(ks,qs,n,a);d.layers=this.layers,this.add(d);const _=new xi(ks,qs,n,a);_.layers=this.layers,this.add(_);const m=new xi(ks,qs,n,a);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const n=this.coordinateSystem,a=this.children.concat(),[s,u,f,h,d,_]=a;for(const m of a)this.remove(m);if(n===Wi)s.up.set(0,1,0),s.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),_.up.set(0,1,0),_.lookAt(0,0,-1);else if(n===xc)s.up.set(0,-1,0),s.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),_.up.set(0,-1,0),_.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+n);for(const m of a)this.add(m),m.updateMatrixWorld()}update(n,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:u}=this;this.coordinateSystem!==n.coordinateSystem&&(this.coordinateSystem=n.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,_,m,x]=this.children,p=n.getRenderTarget(),S=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),b=n.xr.enabled;n.xr.enabled=!1;const R=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,n.setRenderTarget(s,0,u),n.render(a,f),n.setRenderTarget(s,1,u),n.render(a,h),n.setRenderTarget(s,2,u),n.render(a,d),n.setRenderTarget(s,3,u),n.render(a,_),n.setRenderTarget(s,4,u),n.render(a,m),s.texture.generateMipmaps=R,n.setRenderTarget(s,5,u),n.render(a,x),n.setRenderTarget(p,S,M),n.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class Ux extends Zn{constructor(n=[],a=Qs,s,u,f,h,d,_,m,x){super(n,a,s,u,f,h,d,_,m,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(n){this.image=n}}class QE extends Yr{constructor(n=1,a={}){super(n,n,a),this.isWebGLCubeRenderTarget=!0;const s={width:n,height:n,depth:1},u=[s,s,s,s,s,s];this.texture=new Ux(u),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new gl(5,5,5),f=new Zi({name:"CubemapFromEquirect",uniforms:to(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:jn,blending:ar});f.uniforms.tEquirect.value=a;const h=new ji(u,f),d=a.minFilter;return a.minFilter===kr&&(a.minFilter=Yi),new KE(1,10,this).update(n,h),a.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(n,a=!0,s=!0,u=!0){const f=n.getRenderTarget();for(let h=0;h<6;h++)n.setRenderTarget(this,h),n.clear(a,s,u);n.setRenderTarget(f)}}class ac extends Gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const JE={type:"move"};class Rd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ac,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ac,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ut,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ut),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ac,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ut,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ut),this._grip}dispatchEvent(n){return this._targetRay!==null&&this._targetRay.dispatchEvent(n),this._grip!==null&&this._grip.dispatchEvent(n),this._hand!==null&&this._hand.dispatchEvent(n),this}connect(n){if(n&&n.hand){const a=this._hand;if(a)for(const s of n.hand.values())this._getHandJoint(a,s)}return this.dispatchEvent({type:"connected",data:n}),this}disconnect(n){return this.dispatchEvent({type:"disconnected",data:n}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(n,a,s){let u=null,f=null,h=null;const d=this._targetRay,_=this._grip,m=this._hand;if(n&&a.session.visibilityState!=="visible-blurred"){if(m&&n.hand){h=!0;for(const R of n.hand.values()){const y=a.getJointPose(R,s),v=this._getHandJoint(m,R);y!==null&&(v.matrix.fromArray(y.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=y.radius),v.visible=y!==null}const x=m.joints["index-finger-tip"],p=m.joints["thumb-tip"],S=x.position.distanceTo(p.position),M=.02,b=.005;m.inputState.pinching&&S>M+b?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:n.handedness,target:this})):!m.inputState.pinching&&S<=M-b&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:n.handedness,target:this}))}else _!==null&&n.gripSpace&&(f=a.getPose(n.gripSpace,s),f!==null&&(_.matrix.fromArray(f.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,f.linearVelocity?(_.hasLinearVelocity=!0,_.linearVelocity.copy(f.linearVelocity)):_.hasLinearVelocity=!1,f.angularVelocity?(_.hasAngularVelocity=!0,_.angularVelocity.copy(f.angularVelocity)):_.hasAngularVelocity=!1));d!==null&&(u=a.getPose(n.targetRaySpace,s),u===null&&f!==null&&(u=f),u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,u.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(u.linearVelocity)):d.hasLinearVelocity=!1,u.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(u.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(JE)))}return d!==null&&(d.visible=u!==null),_!==null&&(_.visible=f!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(n,a){if(n.joints[a.jointName]===void 0){const s=new ac;s.matrixAutoUpdate=!1,s.visible=!1,n.joints[a.jointName]=s,n.add(s)}return n.joints[a.jointName]}}class Nx extends Gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ma,this.environmentIntensity=1,this.environmentRotation=new Ma,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(n,a){return super.copy(n,a),n.background!==null&&(this.background=n.background.clone()),n.environment!==null&&(this.environment=n.environment.clone()),n.fog!==null&&(this.fog=n.fog.clone()),this.backgroundBlurriness=n.backgroundBlurriness,this.backgroundIntensity=n.backgroundIntensity,this.backgroundRotation.copy(n.backgroundRotation),this.environmentIntensity=n.environmentIntensity,this.environmentRotation.copy(n.environmentRotation),n.overrideMaterial!==null&&(this.overrideMaterial=n.overrideMaterial.clone()),this.matrixAutoUpdate=n.matrixAutoUpdate,this}toJSON(n){const a=super.toJSON(n);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}}const Cd=new ut,$E=new ut,tT=new de;class Fr{constructor(n=new ut(1,0,0),a=0){this.isPlane=!0,this.normal=n,this.constant=a}set(n,a){return this.normal.copy(n),this.constant=a,this}setComponents(n,a,s,u){return this.normal.set(n,a,s),this.constant=u,this}setFromNormalAndCoplanarPoint(n,a){return this.normal.copy(n),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(n,a,s){const u=Cd.subVectors(s,a).cross($E.subVectors(n,a)).normalize();return this.setFromNormalAndCoplanarPoint(u,n),this}copy(n){return this.normal.copy(n.normal),this.constant=n.constant,this}normalize(){const n=1/this.normal.length();return this.normal.multiplyScalar(n),this.constant*=n,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(n){return this.normal.dot(n)+this.constant}distanceToSphere(n){return this.distanceToPoint(n.center)-n.radius}projectPoint(n,a){return a.copy(n).addScaledVector(this.normal,-this.distanceToPoint(n))}intersectLine(n,a){const s=n.delta(Cd),u=this.normal.dot(s);if(u===0)return this.distanceToPoint(n.start)===0?a.copy(n.start):null;const f=-(n.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:a.copy(n.start).addScaledVector(s,f)}intersectsLine(n){const a=this.distanceToPoint(n.start),s=this.distanceToPoint(n.end);return a<0&&s>0||s<0&&a>0}intersectsBox(n){return n.intersectsPlane(this)}intersectsSphere(n){return n.intersectsPlane(this)}coplanarPoint(n){return n.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(n,a){const s=a||tT.getNormalMatrix(n),u=this.coplanarPoint(Cd).applyMatrix4(n),f=this.normal.applyMatrix3(s).normalize();return this.constant=-u.dot(f),this}translate(n){return this.constant-=n.dot(this.normal),this}equals(n){return n.normal.equals(this.normal)&&n.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Pr=new ml,eT=new He(.5,.5),rc=new ut;class Lx{constructor(n=new Fr,a=new Fr,s=new Fr,u=new Fr,f=new Fr,h=new Fr){this.planes=[n,a,s,u,f,h]}set(n,a,s,u,f,h){const d=this.planes;return d[0].copy(n),d[1].copy(a),d[2].copy(s),d[3].copy(u),d[4].copy(f),d[5].copy(h),this}copy(n){const a=this.planes;for(let s=0;s<6;s++)a[s].copy(n.planes[s]);return this}setFromProjectionMatrix(n,a=Wi,s=!1){const u=this.planes,f=n.elements,h=f[0],d=f[1],_=f[2],m=f[3],x=f[4],p=f[5],S=f[6],M=f[7],b=f[8],R=f[9],y=f[10],v=f[11],z=f[12],O=f[13],D=f[14],H=f[15];if(u[0].setComponents(m-h,M-x,v-b,H-z).normalize(),u[1].setComponents(m+h,M+x,v+b,H+z).normalize(),u[2].setComponents(m+d,M+p,v+R,H+O).normalize(),u[3].setComponents(m-d,M-p,v-R,H-O).normalize(),s)u[4].setComponents(_,S,y,D).normalize(),u[5].setComponents(m-_,M-S,v-y,H-D).normalize();else if(u[4].setComponents(m-_,M-S,v-y,H-D).normalize(),a===Wi)u[5].setComponents(m+_,M+S,v+y,H+D).normalize();else if(a===xc)u[5].setComponents(_,S,y,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(n){if(n.boundingSphere!==void 0)n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere).applyMatrix4(n.matrixWorld);else{const a=n.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Pr.copy(a.boundingSphere).applyMatrix4(n.matrixWorld)}return this.intersectsSphere(Pr)}intersectsSprite(n){Pr.center.set(0,0,0);const a=eT.distanceTo(n.center);return Pr.radius=.7071067811865476+a,Pr.applyMatrix4(n.matrixWorld),this.intersectsSphere(Pr)}intersectsSphere(n){const a=this.planes,s=n.center,u=-n.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(s)<u)return!1;return!0}intersectsBox(n){const a=this.planes;for(let s=0;s<6;s++){const u=a[s];if(rc.x=u.normal.x>0?n.max.x:n.min.x,rc.y=u.normal.y>0?n.max.y:n.min.y,rc.z=u.normal.z>0?n.max.z:n.min.z,u.distanceToPoint(rc)<0)return!1}return!0}containsPoint(n){const a=this.planes;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ox extends no{constructor(n){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.linewidth=n.linewidth,this.linecap=n.linecap,this.linejoin=n.linejoin,this.fog=n.fog,this}}const yc=new ut,Mc=new ut,A0=new on,nl=new Ip,sc=new ml,wd=new ut,R0=new ut;class nT extends Gn{constructor(n=new Si,a=new Ox){super(),this.isLine=!0,this.type="Line",this.geometry=n,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}computeLineDistances(){const n=this.geometry;if(n.index===null){const a=n.attributes.position,s=[0];for(let u=1,f=a.count;u<f;u++)yc.fromBufferAttribute(a,u-1),Mc.fromBufferAttribute(a,u),s[u]=s[u-1],s[u]+=yc.distanceTo(Mc);n.setAttribute("lineDistance",new sr(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(n,a){const s=this.geometry,u=this.matrixWorld,f=n.params.Line.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),sc.copy(s.boundingSphere),sc.applyMatrix4(u),sc.radius+=f,n.ray.intersectsSphere(sc)===!1)return;A0.copy(u).invert(),nl.copy(n.ray).applyMatrix4(A0);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),_=d*d,m=this.isLineSegments?2:1,x=s.index,S=s.attributes.position;if(x!==null){const M=Math.max(0,h.start),b=Math.min(x.count,h.start+h.count);for(let R=M,y=b-1;R<y;R+=m){const v=x.getX(R),z=x.getX(R+1),O=oc(this,n,nl,_,v,z,R);O&&a.push(O)}if(this.isLineLoop){const R=x.getX(b-1),y=x.getX(M),v=oc(this,n,nl,_,R,y,b-1);v&&a.push(v)}}else{const M=Math.max(0,h.start),b=Math.min(S.count,h.start+h.count);for(let R=M,y=b-1;R<y;R+=m){const v=oc(this,n,nl,_,R,R+1,R);v&&a.push(v)}if(this.isLineLoop){const R=oc(this,n,nl,_,b-1,M,b-1);R&&a.push(R)}}}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const u=a[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function oc(o,n,a,s,u,f,h){const d=o.geometry.attributes.position;if(yc.fromBufferAttribute(d,u),Mc.fromBufferAttribute(d,f),a.distanceSqToSegment(yc,Mc,wd,R0)>s)return;wd.applyMatrix4(o.matrixWorld);const m=n.ray.origin.distanceTo(wd);if(!(m<n.near||m>n.far))return{distance:m,point:R0.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}class Px extends no{constructor(n){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.alphaMap=n.alphaMap,this.size=n.size,this.sizeAttenuation=n.sizeAttenuation,this.fog=n.fog,this}}const C0=new on,bp=new Ip,lc=new ml,uc=new ut;class w0 extends Gn{constructor(n=new Si,a=new Px){super(),this.isPoints=!0,this.type="Points",this.geometry=n,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}raycast(n,a){const s=this.geometry,u=this.matrixWorld,f=n.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),lc.copy(s.boundingSphere),lc.applyMatrix4(u),lc.radius+=f,n.ray.intersectsSphere(lc)===!1)return;C0.copy(u).invert(),bp.copy(n.ray).applyMatrix4(C0);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),_=d*d,m=s.index,p=s.attributes.position;if(m!==null){const S=Math.max(0,h.start),M=Math.min(m.count,h.start+h.count);for(let b=S,R=M;b<R;b++){const y=m.getX(b);uc.fromBufferAttribute(p,y),D0(uc,y,_,u,n,a,this)}}else{const S=Math.max(0,h.start),M=Math.min(p.count,h.start+h.count);for(let b=S,R=M;b<R;b++)uc.fromBufferAttribute(p,b),D0(uc,b,_,u,n,a,this)}}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const u=a[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function D0(o,n,a,s,u,f,h){const d=bp.distanceSqToPoint(o);if(d<a){const _=new ut;bp.closestPointToPoint(o,_),_.applyMatrix4(s);const m=u.ray.origin.distanceTo(_);if(m<u.near||m>u.far)return;f.push({distance:m,distanceToRay:Math.sqrt(d),point:_,index:n,face:null,faceIndex:null,barycoord:null,object:h})}}class zx extends Zn{constructor(n,a,s=qr,u,f,h,d=Ni,_=Ni,m,x=ll,p=1){if(x!==ll&&x!==ul)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const S={width:n,height:a,depth:p};super(S,u,f,h,d,_,x,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(n){return super.copy(n),this.source=new zp(Object.assign({},n.image)),this.compareFunction=n.compareFunction,this}toJSON(n){const a=super.toJSON(n);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}class Ix extends Zn{constructor(n=null){super(),this.sourceTexture=n,this.isExternalTexture=!0}copy(n){return super.copy(n),this.sourceTexture=n.sourceTexture,this}}class _l extends Si{constructor(n=1,a=1,s=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:n,height:a,widthSegments:s,heightSegments:u};const f=n/2,h=a/2,d=Math.floor(s),_=Math.floor(u),m=d+1,x=_+1,p=n/d,S=a/_,M=[],b=[],R=[],y=[];for(let v=0;v<x;v++){const z=v*S-h;for(let O=0;O<m;O++){const D=O*p-f;b.push(D,-z,0),R.push(0,0,1),y.push(O/d),y.push(1-v/_)}}for(let v=0;v<_;v++)for(let z=0;z<d;z++){const O=z+m*v,D=z+m*(v+1),H=z+1+m*(v+1),I=z+1+m*v;M.push(O,D,I),M.push(D,H,I)}this.setIndex(M),this.setAttribute("position",new sr(b,3)),this.setAttribute("normal",new sr(R,3)),this.setAttribute("uv",new sr(y,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new _l(n.width,n.height,n.widthSegments,n.heightSegments)}}class iT extends no{constructor(n){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(n)}copy(n){return super.copy(n),this.depthPacking=n.depthPacking,this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this}}class aT extends no{constructor(n){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(n)}copy(n){return super.copy(n),this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this}}class rT extends Bp{constructor(n=-1,a=1,s=1,u=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=n,this.right=a,this.top=s,this.bottom=u,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.left=n.left,this.right=n.right,this.top=n.top,this.bottom=n.bottom,this.near=n.near,this.far=n.far,this.zoom=n.zoom,this.view=n.view===null?null:Object.assign({},n.view),this}setViewOffset(n,a,s,u,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=s-n,h=s+n,d=u+a,_=u-a;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=m*this.view.offsetX,h=f+m*this.view.width,d-=x*this.view.offsetY,_=d-x*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,_,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}class sT extends xi{constructor(n=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=n}}function U0(o,n,a,s){const u=oT(s);switch(a){case vx:return o*n;case Sx:return o*n/u.components*u.byteLength;case Lp:return o*n/u.components*u.byteLength;case yx:return o*n*2/u.components*u.byteLength;case Op:return o*n*2/u.components*u.byteLength;case xx:return o*n*3/u.components*u.byteLength;case Ui:return o*n*4/u.components*u.byteLength;case Pp:return o*n*4/u.components*u.byteLength;case dc:case pc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case mc:case gc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case Qd:case $d:return Math.max(o,16)*Math.max(n,8)/4;case Kd:case Jd:return Math.max(o,8)*Math.max(n,8)/2;case tp:case ep:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case np:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case ip:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case ap:return Math.floor((o+4)/5)*Math.floor((n+3)/4)*16;case rp:return Math.floor((o+4)/5)*Math.floor((n+4)/5)*16;case sp:return Math.floor((o+5)/6)*Math.floor((n+4)/5)*16;case op:return Math.floor((o+5)/6)*Math.floor((n+5)/6)*16;case lp:return Math.floor((o+7)/8)*Math.floor((n+4)/5)*16;case up:return Math.floor((o+7)/8)*Math.floor((n+5)/6)*16;case cp:return Math.floor((o+7)/8)*Math.floor((n+7)/8)*16;case fp:return Math.floor((o+9)/10)*Math.floor((n+4)/5)*16;case hp:return Math.floor((o+9)/10)*Math.floor((n+5)/6)*16;case dp:return Math.floor((o+9)/10)*Math.floor((n+7)/8)*16;case pp:return Math.floor((o+9)/10)*Math.floor((n+9)/10)*16;case mp:return Math.floor((o+11)/12)*Math.floor((n+9)/10)*16;case gp:return Math.floor((o+11)/12)*Math.floor((n+11)/12)*16;case _p:case vp:case xp:return Math.ceil(o/4)*Math.ceil(n/4)*16;case Sp:case yp:return Math.ceil(o/4)*Math.ceil(n/4)*8;case Mp:case Ep:return Math.ceil(o/4)*Math.ceil(n/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function oT(o){switch(o){case ya:case px:return{byteLength:1,components:1};case sl:case mx:case fl:return{byteLength:2,components:1};case Up:case Np:return{byteLength:2,components:4};case qr:case Dp:case xa:return{byteLength:4,components:1};case gx:case _x:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wp);function Bx(){let o=null,n=!1,a=null,s=null;function u(f,h){a(f,h),s=o.requestAnimationFrame(u)}return{start:function(){n!==!0&&a!==null&&(s=o.requestAnimationFrame(u),n=!0)},stop:function(){o.cancelAnimationFrame(s),n=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function lT(o){const n=new WeakMap;function a(d,_){const m=d.array,x=d.usage,p=m.byteLength,S=o.createBuffer();o.bindBuffer(_,S),o.bufferData(_,m,x),d.onUploadCallback();let M;if(m instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)M=o.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=o.SHORT;else if(m instanceof Uint32Array)M=o.UNSIGNED_INT;else if(m instanceof Int32Array)M=o.INT;else if(m instanceof Int8Array)M=o.BYTE;else if(m instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:S,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:p}}function s(d,_,m){const x=_.array,p=_.updateRanges;if(o.bindBuffer(m,d),p.length===0)o.bufferSubData(m,0,x);else{p.sort((M,b)=>M.start-b.start);let S=0;for(let M=1;M<p.length;M++){const b=p[S],R=p[M];R.start<=b.start+b.count+1?b.count=Math.max(b.count,R.start+R.count-b.start):(++S,p[S]=R)}p.length=S+1;for(let M=0,b=p.length;M<b;M++){const R=p[M];o.bufferSubData(m,R.start*x.BYTES_PER_ELEMENT,x,R.start,R.count)}_.clearUpdateRanges()}_.onUploadCallback()}function u(d){return d.isInterleavedBufferAttribute&&(d=d.data),n.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const _=n.get(d);_&&(o.deleteBuffer(_.buffer),n.delete(d))}function h(d,_){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const x=n.get(d);(!x||x.version<d.version)&&n.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=n.get(d);if(m===void 0)n.set(d,a(d,_));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,_),m.version=d.version}}return{get:u,remove:f,update:h}}var uT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cT=`#ifdef USE_ALPHAHASH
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
#endif`,fT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mT=`#ifdef USE_AOMAP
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
#endif`,gT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_T=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,vT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ST=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,MT=`#ifdef USE_IRIDESCENCE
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
#endif`,ET=`#ifdef USE_BUMPMAP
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
#endif`,TT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,AT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,RT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,CT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,DT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,UT=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,NT=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,LT=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,OT=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,PT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,IT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,BT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,FT="gl_FragColor = linearToOutputTexel( gl_FragColor );",HT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,GT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,VT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,XT=`#ifdef USE_ENVMAP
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
#endif`,kT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,YT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,WT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ZT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,KT=`#ifdef USE_GRADIENTMAP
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
}`,QT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,JT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$T=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t1=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,e1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,n1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,o1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,l1=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,u1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,c1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v1=`#if defined( USE_POINTS_UV )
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
#endif`,x1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T1=`#ifdef USE_MORPHTARGETS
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
#endif`,b1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,R1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,C1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,U1=`#ifdef USE_NORMALMAP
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
#endif`,N1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,B1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,q1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Y1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,W1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,j1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z1=`#ifdef USE_SKINNING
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
#endif`,K1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q1=`#ifdef USE_SKINNING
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
#endif`,J1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nb=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ib=`#ifdef USE_TRANSMISSION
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
#endif`,ab=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ob=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ub=`uniform sampler2D t2D;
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
}`,cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,db=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pb=`#include <common>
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
}`,mb=`#if DEPTH_PACKING == 3200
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
}`,gb=`#define DISTANCE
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
}`,_b=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,vb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sb=`uniform float scale;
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
}`,yb=`uniform vec3 diffuse;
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
}`,Mb=`#include <common>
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
}`,Eb=`uniform vec3 diffuse;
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
}`,Tb=`#define LAMBERT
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
}`,bb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ab=`#define MATCAP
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
}`,Rb=`#define MATCAP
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
}`,Cb=`#define NORMAL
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
}`,wb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Db=`#define PHONG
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
}`,Ub=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Nb=`#define STANDARD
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
}`,Lb=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Ob=`#define TOON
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
}`,Pb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,zb=`uniform float size;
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
}`,Ib=`uniform vec3 diffuse;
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
}`,Bb=`#include <common>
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
}`,Fb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Hb=`uniform float rotation;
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
}`,Gb=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:uT,alphahash_pars_fragment:cT,alphamap_fragment:fT,alphamap_pars_fragment:hT,alphatest_fragment:dT,alphatest_pars_fragment:pT,aomap_fragment:mT,aomap_pars_fragment:gT,batching_pars_vertex:_T,batching_vertex:vT,begin_vertex:xT,beginnormal_vertex:ST,bsdfs:yT,iridescence_fragment:MT,bumpmap_pars_fragment:ET,clipping_planes_fragment:TT,clipping_planes_pars_fragment:bT,clipping_planes_pars_vertex:AT,clipping_planes_vertex:RT,color_fragment:CT,color_pars_fragment:wT,color_pars_vertex:DT,color_vertex:UT,common:NT,cube_uv_reflection_fragment:LT,defaultnormal_vertex:OT,displacementmap_pars_vertex:PT,displacementmap_vertex:zT,emissivemap_fragment:IT,emissivemap_pars_fragment:BT,colorspace_fragment:FT,colorspace_pars_fragment:HT,envmap_fragment:GT,envmap_common_pars_fragment:VT,envmap_pars_fragment:XT,envmap_pars_vertex:kT,envmap_physical_pars_fragment:e1,envmap_vertex:qT,fog_vertex:YT,fog_pars_vertex:WT,fog_fragment:jT,fog_pars_fragment:ZT,gradientmap_pars_fragment:KT,lightmap_pars_fragment:QT,lights_lambert_fragment:JT,lights_lambert_pars_fragment:$T,lights_pars_begin:t1,lights_toon_fragment:n1,lights_toon_pars_fragment:i1,lights_phong_fragment:a1,lights_phong_pars_fragment:r1,lights_physical_fragment:s1,lights_physical_pars_fragment:o1,lights_fragment_begin:l1,lights_fragment_maps:u1,lights_fragment_end:c1,logdepthbuf_fragment:f1,logdepthbuf_pars_fragment:h1,logdepthbuf_pars_vertex:d1,logdepthbuf_vertex:p1,map_fragment:m1,map_pars_fragment:g1,map_particle_fragment:_1,map_particle_pars_fragment:v1,metalnessmap_fragment:x1,metalnessmap_pars_fragment:S1,morphinstance_vertex:y1,morphcolor_vertex:M1,morphnormal_vertex:E1,morphtarget_pars_vertex:T1,morphtarget_vertex:b1,normal_fragment_begin:A1,normal_fragment_maps:R1,normal_pars_fragment:C1,normal_pars_vertex:w1,normal_vertex:D1,normalmap_pars_fragment:U1,clearcoat_normal_fragment_begin:N1,clearcoat_normal_fragment_maps:L1,clearcoat_pars_fragment:O1,iridescence_pars_fragment:P1,opaque_fragment:z1,packing:I1,premultiplied_alpha_fragment:B1,project_vertex:F1,dithering_fragment:H1,dithering_pars_fragment:G1,roughnessmap_fragment:V1,roughnessmap_pars_fragment:X1,shadowmap_pars_fragment:k1,shadowmap_pars_vertex:q1,shadowmap_vertex:Y1,shadowmask_pars_fragment:W1,skinbase_vertex:j1,skinning_pars_vertex:Z1,skinning_vertex:K1,skinnormal_vertex:Q1,specularmap_fragment:J1,specularmap_pars_fragment:$1,tonemapping_fragment:tb,tonemapping_pars_fragment:eb,transmission_fragment:nb,transmission_pars_fragment:ib,uv_pars_fragment:ab,uv_pars_vertex:rb,uv_vertex:sb,worldpos_vertex:ob,background_vert:lb,background_frag:ub,backgroundCube_vert:cb,backgroundCube_frag:fb,cube_vert:hb,cube_frag:db,depth_vert:pb,depth_frag:mb,distanceRGBA_vert:gb,distanceRGBA_frag:_b,equirect_vert:vb,equirect_frag:xb,linedashed_vert:Sb,linedashed_frag:yb,meshbasic_vert:Mb,meshbasic_frag:Eb,meshlambert_vert:Tb,meshlambert_frag:bb,meshmatcap_vert:Ab,meshmatcap_frag:Rb,meshnormal_vert:Cb,meshnormal_frag:wb,meshphong_vert:Db,meshphong_frag:Ub,meshphysical_vert:Nb,meshphysical_frag:Lb,meshtoon_vert:Ob,meshtoon_frag:Pb,points_vert:zb,points_frag:Ib,shadow_vert:Bb,shadow_frag:Fb,sprite_vert:Hb,sprite_frag:Gb},Bt={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},qi={basic:{uniforms:Hn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Hn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Ue(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Hn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Hn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Hn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new Ue(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Hn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Hn([Bt.points,Bt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Hn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Hn([Bt.common,Bt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Hn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Hn([Bt.sprite,Bt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:Hn([Bt.common,Bt.displacementmap,{referencePosition:{value:new ut},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:Hn([Bt.lights,Bt.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};qi.physical={uniforms:Hn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};const cc={r:0,b:0,g:0},zr=new Ma,Vb=new on;function Xb(o,n,a,s,u,f,h){const d=new Ue(0);let _=f===!0?0:1,m,x,p=null,S=0,M=null;function b(O){let D=O.isScene===!0?O.background:null;return D&&D.isTexture&&(D=(O.backgroundBlurriness>0?a:n).get(D)),D}function R(O){let D=!1;const H=b(O);H===null?v(d,_):H&&H.isColor&&(v(H,1),D=!0);const I=o.xr.getEnvironmentBlendMode();I==="additive"?s.buffers.color.setClear(0,0,0,1,h):I==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||D)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(O,D){const H=b(D);H&&(H.isCubeTexture||H.mapping===Ec)?(x===void 0&&(x=new ji(new gl(1,1,1),new Zi({name:"BackgroundCubeMaterial",uniforms:to(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),x.geometry.deleteAttribute("normal"),x.geometry.deleteAttribute("uv"),x.onBeforeRender=function(I,L,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(x.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(x)),zr.copy(D.backgroundRotation),zr.x*=-1,zr.y*=-1,zr.z*=-1,H.isCubeTexture&&H.isRenderTargetTexture===!1&&(zr.y*=-1,zr.z*=-1),x.material.uniforms.envMap.value=H,x.material.uniforms.flipEnvMap.value=H.isCubeTexture&&H.isRenderTargetTexture===!1?-1:1,x.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,x.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,x.material.uniforms.backgroundRotation.value.setFromMatrix4(Vb.makeRotationFromEuler(zr)),x.material.toneMapped=De.getTransfer(H.colorSpace)!==ke,(p!==H||S!==H.version||M!==o.toneMapping)&&(x.material.needsUpdate=!0,p=H,S=H.version,M=o.toneMapping),x.layers.enableAll(),O.unshift(x,x.geometry,x.material,0,0,null)):H&&H.isTexture&&(m===void 0&&(m=new ji(new _l(2,2),new Zi({name:"BackgroundMaterial",uniforms:to(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:or,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(m)),m.material.uniforms.t2D.value=H,m.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,m.material.toneMapped=De.getTransfer(H.colorSpace)!==ke,H.matrixAutoUpdate===!0&&H.updateMatrix(),m.material.uniforms.uvTransform.value.copy(H.matrix),(p!==H||S!==H.version||M!==o.toneMapping)&&(m.material.needsUpdate=!0,p=H,S=H.version,M=o.toneMapping),m.layers.enableAll(),O.unshift(m,m.geometry,m.material,0,0,null))}function v(O,D){O.getRGB(cc,Dx(o)),s.buffers.color.setClear(cc.r,cc.g,cc.b,D,h)}function z(){x!==void 0&&(x.geometry.dispose(),x.material.dispose(),x=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(O,D=1){d.set(O),_=D,v(d,_)},getClearAlpha:function(){return _},setClearAlpha:function(O){_=O,v(d,_)},render:R,addToRenderList:y,dispose:z}}function kb(o,n){const a=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},u=S(null);let f=u,h=!1;function d(C,G,Y,F,st){let at=!1;const q=p(F,Y,G);f!==q&&(f=q,m(f.object)),at=M(C,F,Y,st),at&&b(C,F,Y,st),st!==null&&n.update(st,o.ELEMENT_ARRAY_BUFFER),(at||h)&&(h=!1,D(C,G,Y,F),st!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,n.get(st).buffer))}function _(){return o.createVertexArray()}function m(C){return o.bindVertexArray(C)}function x(C){return o.deleteVertexArray(C)}function p(C,G,Y){const F=Y.wireframe===!0;let st=s[C.id];st===void 0&&(st={},s[C.id]=st);let at=st[G.id];at===void 0&&(at={},st[G.id]=at);let q=at[F];return q===void 0&&(q=S(_()),at[F]=q),q}function S(C){const G=[],Y=[],F=[];for(let st=0;st<a;st++)G[st]=0,Y[st]=0,F[st]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:Y,attributeDivisors:F,object:C,attributes:{},index:null}}function M(C,G,Y,F){const st=f.attributes,at=G.attributes;let q=0;const it=Y.getAttributes();for(const K in it)if(it[K].location>=0){const St=st[K];let Ot=at[K];if(Ot===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(Ot=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(Ot=C.instanceColor)),St===void 0||St.attribute!==Ot||Ot&&St.data!==Ot.data)return!0;q++}return f.attributesNum!==q||f.index!==F}function b(C,G,Y,F){const st={},at=G.attributes;let q=0;const it=Y.getAttributes();for(const K in it)if(it[K].location>=0){let St=at[K];St===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(St=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(St=C.instanceColor));const Ot={};Ot.attribute=St,St&&St.data&&(Ot.data=St.data),st[K]=Ot,q++}f.attributes=st,f.attributesNum=q,f.index=F}function R(){const C=f.newAttributes;for(let G=0,Y=C.length;G<Y;G++)C[G]=0}function y(C){v(C,0)}function v(C,G){const Y=f.newAttributes,F=f.enabledAttributes,st=f.attributeDivisors;Y[C]=1,F[C]===0&&(o.enableVertexAttribArray(C),F[C]=1),st[C]!==G&&(o.vertexAttribDivisor(C,G),st[C]=G)}function z(){const C=f.newAttributes,G=f.enabledAttributes;for(let Y=0,F=G.length;Y<F;Y++)G[Y]!==C[Y]&&(o.disableVertexAttribArray(Y),G[Y]=0)}function O(C,G,Y,F,st,at,q){q===!0?o.vertexAttribIPointer(C,G,Y,st,at):o.vertexAttribPointer(C,G,Y,F,st,at)}function D(C,G,Y,F){R();const st=F.attributes,at=Y.getAttributes(),q=G.defaultAttributeValues;for(const it in at){const K=at[it];if(K.location>=0){let vt=st[it];if(vt===void 0&&(it==="instanceMatrix"&&C.instanceMatrix&&(vt=C.instanceMatrix),it==="instanceColor"&&C.instanceColor&&(vt=C.instanceColor)),vt!==void 0){const St=vt.normalized,Ot=vt.itemSize,ne=n.get(vt);if(ne===void 0)continue;const ye=ne.buffer,V=ne.type,ht=ne.bytesPerElement,tt=V===o.INT||V===o.UNSIGNED_INT||vt.gpuType===Dp;if(vt.isInterleavedBufferAttribute){const ot=vt.data,Mt=ot.stride,Nt=vt.offset;if(ot.isInstancedInterleavedBuffer){for(let Rt=0;Rt<K.locationSize;Rt++)v(K.location+Rt,ot.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Rt=0;Rt<K.locationSize;Rt++)y(K.location+Rt);o.bindBuffer(o.ARRAY_BUFFER,ye);for(let Rt=0;Rt<K.locationSize;Rt++)O(K.location+Rt,Ot/K.locationSize,V,St,Mt*ht,(Nt+Ot/K.locationSize*Rt)*ht,tt)}else{if(vt.isInstancedBufferAttribute){for(let ot=0;ot<K.locationSize;ot++)v(K.location+ot,vt.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let ot=0;ot<K.locationSize;ot++)y(K.location+ot);o.bindBuffer(o.ARRAY_BUFFER,ye);for(let ot=0;ot<K.locationSize;ot++)O(K.location+ot,Ot/K.locationSize,V,St,Ot*ht,Ot/K.locationSize*ot*ht,tt)}}else if(q!==void 0){const St=q[it];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(K.location,St);break;case 3:o.vertexAttrib3fv(K.location,St);break;case 4:o.vertexAttrib4fv(K.location,St);break;default:o.vertexAttrib1fv(K.location,St)}}}}z()}function H(){U();for(const C in s){const G=s[C];for(const Y in G){const F=G[Y];for(const st in F)x(F[st].object),delete F[st];delete G[Y]}delete s[C]}}function I(C){if(s[C.id]===void 0)return;const G=s[C.id];for(const Y in G){const F=G[Y];for(const st in F)x(F[st].object),delete F[st];delete G[Y]}delete s[C.id]}function L(C){for(const G in s){const Y=s[G];if(Y[C.id]===void 0)continue;const F=Y[C.id];for(const st in F)x(F[st].object),delete F[st];delete Y[C.id]}}function U(){A(),h=!0,f!==u&&(f=u,m(f.object))}function A(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:d,reset:U,resetDefaultState:A,dispose:H,releaseStatesOfGeometry:I,releaseStatesOfProgram:L,initAttributes:R,enableAttribute:y,disableUnusedAttributes:z}}function qb(o,n,a){let s;function u(m){s=m}function f(m,x){o.drawArrays(s,m,x),a.update(x,s,1)}function h(m,x,p){p!==0&&(o.drawArraysInstanced(s,m,x,p),a.update(x,s,p))}function d(m,x,p){if(p===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,x,0,p);let M=0;for(let b=0;b<p;b++)M+=x[b];a.update(M,s,1)}function _(m,x,p,S){if(p===0)return;const M=n.get("WEBGL_multi_draw");if(M===null)for(let b=0;b<m.length;b++)h(m[b],x[b],S[b]);else{M.multiDrawArraysInstancedWEBGL(s,m,0,x,0,S,0,p);let b=0;for(let R=0;R<p;R++)b+=x[R]*S[R];a.update(b,s,1)}}this.setMode=u,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=_}function Yb(o,n,a,s){let u;function f(){if(u!==void 0)return u;if(n.has("EXT_texture_filter_anisotropic")===!0){const L=n.get("EXT_texture_filter_anisotropic");u=o.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function h(L){return!(L!==Ui&&s.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(L){const U=L===fl&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(L!==ya&&s.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==xa&&!U)}function _(L){if(L==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=a.precision!==void 0?a.precision:"highp";const x=_(m);x!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",x,"instead."),m=x);const p=a.logarithmicDepthBuffer===!0,S=a.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),v=o.getParameter(o.MAX_VERTEX_ATTRIBS),z=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),O=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),H=b>0,I=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:_,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:p,reversedDepthBuffer:S,maxTextures:M,maxVertexTextures:b,maxTextureSize:R,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:z,maxVaryings:O,maxFragmentUniforms:D,vertexTextures:H,maxSamples:I}}function Wb(o){const n=this;let a=null,s=0,u=!1,f=!1;const h=new Fr,d=new de,_={value:null,needsUpdate:!1};this.uniform=_,this.numPlanes=0,this.numIntersection=0,this.init=function(p,S){const M=p.length!==0||S||s!==0||u;return u=S,s=p.length,M},this.beginShadows=function(){f=!0,x(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,S){a=x(p,S,0)},this.setState=function(p,S,M){const b=p.clippingPlanes,R=p.clipIntersection,y=p.clipShadows,v=o.get(p);if(!u||b===null||b.length===0||f&&!y)f?x(null):m();else{const z=f?0:s,O=z*4;let D=v.clippingState||null;_.value=D,D=x(b,S,O,M);for(let H=0;H!==O;++H)D[H]=a[H];v.clippingState=D,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=z}};function m(){_.value!==a&&(_.value=a,_.needsUpdate=s>0),n.numPlanes=s,n.numIntersection=0}function x(p,S,M,b){const R=p!==null?p.length:0;let y=null;if(R!==0){if(y=_.value,b!==!0||y===null){const v=M+R*4,z=S.matrixWorldInverse;d.getNormalMatrix(z),(y===null||y.length<v)&&(y=new Float32Array(v));for(let O=0,D=M;O!==R;++O,D+=4)h.copy(p[O]).applyMatrix4(z,d),h.normal.toArray(y,D),y[D+3]=h.constant}_.value=y,_.needsUpdate=!0}return n.numPlanes=R,n.numIntersection=0,y}}function jb(o){let n=new WeakMap;function a(h,d){return d===Yd?h.mapping=Qs:d===Wd&&(h.mapping=Js),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===Yd||d===Wd)if(n.has(h)){const _=n.get(h).texture;return a(_,h.mapping)}else{const _=h.image;if(_&&_.height>0){const m=new QE(_.height);return m.fromEquirectangularTexture(o,h),n.set(h,m),h.addEventListener("dispose",u),a(m.texture,h.mapping)}else return null}}return h}function u(h){const d=h.target;d.removeEventListener("dispose",u);const _=n.get(d);_!==void 0&&(n.delete(d),_.dispose())}function f(){n=new WeakMap}return{get:s,dispose:f}}const Ws=4,N0=[.125,.215,.35,.446,.526,.582],Vr=20,Dd=new rT,L0=new Ue;let Ud=null,Nd=0,Ld=0,Od=!1;const Hr=(1+Math.sqrt(5))/2,Ys=1/Hr,O0=[new ut(-Hr,Ys,0),new ut(Hr,Ys,0),new ut(-Ys,0,Hr),new ut(Ys,0,Hr),new ut(0,Hr,-Ys),new ut(0,Hr,Ys),new ut(-1,1,-1),new ut(1,1,-1),new ut(-1,1,1),new ut(1,1,1)],Zb=new ut;class P0{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,a=0,s=.1,u=100,f={}){const{size:h=256,position:d=Zb}=f;Ud=this._renderer.getRenderTarget(),Nd=this._renderer.getActiveCubeFace(),Ld=this._renderer.getActiveMipmapLevel(),Od=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const _=this._allocateTargets();return _.depthBuffer=!0,this._sceneToCubeUV(n,s,u,_,d),a>0&&this._blur(_,0,0,a),this._applyPMREM(_),this._cleanup(_),_}fromEquirectangular(n,a=null){return this._fromTexture(n,a)}fromCubemap(n,a=null){return this._fromTexture(n,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=B0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=I0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(Ud,Nd,Ld),this._renderer.xr.enabled=Od,n.scissorTest=!1,fc(n,0,0,n.width,n.height)}_fromTexture(n,a){n.mapping===Qs||n.mapping===Js?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Ud=this._renderer.getRenderTarget(),Nd=this._renderer.getActiveCubeFace(),Ld=this._renderer.getActiveMipmapLevel(),Od=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=a||this._allocateTargets();return this._textureToCubeUV(n,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,s={magFilter:Yi,minFilter:Yi,generateMipmaps:!1,type:fl,format:Ui,colorSpace:$s,depthBuffer:!1},u=z0(n,a,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=z0(n,a,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kb(f)),this._blurMaterial=Qb(f,n,a)}return u}_compileMaterial(n){const a=new ji(this._lodPlanes[0],n);this._renderer.compile(a,Dd)}_sceneToCubeUV(n,a,s,u,f){const _=new xi(90,1,a,s),m=[1,-1,1,1,1,1],x=[1,1,1,-1,-1,-1],p=this._renderer,S=p.autoClear,M=p.toneMapping;p.getClearColor(L0),p.toneMapping=rr,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(u),p.clearDepth(),p.setRenderTarget(null));const R=new Rx({name:"PMREM.Background",side:jn,depthWrite:!1,depthTest:!1}),y=new ji(new gl,R);let v=!1;const z=n.background;z?z.isColor&&(R.color.copy(z),n.background=null,v=!0):(R.color.copy(L0),v=!0);for(let O=0;O<6;O++){const D=O%3;D===0?(_.up.set(0,m[O],0),_.position.set(f.x,f.y,f.z),_.lookAt(f.x+x[O],f.y,f.z)):D===1?(_.up.set(0,0,m[O]),_.position.set(f.x,f.y,f.z),_.lookAt(f.x,f.y+x[O],f.z)):(_.up.set(0,m[O],0),_.position.set(f.x,f.y,f.z),_.lookAt(f.x,f.y,f.z+x[O]));const H=this._cubeSize;fc(u,D*H,O>2?H:0,H,H),p.setRenderTarget(u),v&&p.render(y,_),p.render(n,_)}y.geometry.dispose(),y.material.dispose(),p.toneMapping=M,p.autoClear=S,n.background=z}_textureToCubeUV(n,a){const s=this._renderer,u=n.mapping===Qs||n.mapping===Js;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=B0()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=I0());const f=u?this._cubemapMaterial:this._equirectMaterial,h=new ji(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=n;const _=this._cubeSize;fc(a,0,0,3*_,2*_),s.setRenderTarget(a),s.render(h,Dd)}_applyPMREM(n){const a=this._renderer,s=a.autoClear;a.autoClear=!1;const u=this._lodPlanes.length;for(let f=1;f<u;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=O0[(u-f-1)%O0.length];this._blur(n,f-1,f,h,d)}a.autoClear=s}_blur(n,a,s,u,f){const h=this._pingPongRenderTarget;this._halfBlur(n,h,a,s,u,"latitudinal",f),this._halfBlur(h,n,s,s,u,"longitudinal",f)}_halfBlur(n,a,s,u,f,h,d){const _=this._renderer,m=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const x=3,p=new ji(this._lodPlanes[u],m),S=m.uniforms,M=this._sizeLods[s]-1,b=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Vr-1),R=f/b,y=isFinite(f)?1+Math.floor(x*R):Vr;y>Vr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Vr}`);const v=[];let z=0;for(let L=0;L<Vr;++L){const U=L/R,A=Math.exp(-U*U/2);v.push(A),L===0?z+=A:L<y&&(z+=2*A)}for(let L=0;L<v.length;L++)v[L]=v[L]/z;S.envMap.value=n.texture,S.samples.value=y,S.weights.value=v,S.latitudinal.value=h==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:O}=this;S.dTheta.value=b,S.mipInt.value=O-s;const D=this._sizeLods[u],H=3*D*(u>O-Ws?u-O+Ws:0),I=4*(this._cubeSize-D);fc(a,H,I,3*D,2*D),_.setRenderTarget(a),_.render(p,Dd)}}function Kb(o){const n=[],a=[],s=[];let u=o;const f=o-Ws+1+N0.length;for(let h=0;h<f;h++){const d=Math.pow(2,u);a.push(d);let _=1/d;h>o-Ws?_=N0[h-o+Ws-1]:h===0&&(_=0),s.push(_);const m=1/(d-2),x=-m,p=1+m,S=[x,x,p,x,p,p,x,x,p,p,x,p],M=6,b=6,R=3,y=2,v=1,z=new Float32Array(R*b*M),O=new Float32Array(y*b*M),D=new Float32Array(v*b*M);for(let I=0;I<M;I++){const L=I%3*2/3-1,U=I>2?0:-1,A=[L,U,0,L+2/3,U,0,L+2/3,U+1,0,L,U,0,L+2/3,U+1,0,L,U+1,0];z.set(A,R*b*I),O.set(S,y*b*I);const C=[I,I,I,I,I,I];D.set(C,v*b*I)}const H=new Si;H.setAttribute("position",new wn(z,R)),H.setAttribute("uv",new wn(O,y)),H.setAttribute("faceIndex",new wn(D,v)),n.push(H),u>Ws&&u--}return{lodPlanes:n,sizeLods:a,sigmas:s}}function z0(o,n,a){const s=new Yr(o,n,a);return s.texture.mapping=Ec,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function fc(o,n,a,s,u){o.viewport.set(n,a,s,u),o.scissor.set(n,a,s,u)}function Qb(o,n,a){const s=new Float32Array(Vr),u=new ut(0,1,0);return new Zi({name:"SphericalGaussianBlur",defines:{n:Vr,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:Fp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ar,depthTest:!1,depthWrite:!1})}function I0(){return new Zi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ar,depthTest:!1,depthWrite:!1})}function B0(){return new Zi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ar,depthTest:!1,depthWrite:!1})}function Fp(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Jb(o){let n=new WeakMap,a=null;function s(d){if(d&&d.isTexture){const _=d.mapping,m=_===Yd||_===Wd,x=_===Qs||_===Js;if(m||x){let p=n.get(d);const S=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==S)return a===null&&(a=new P0(o)),p=m?a.fromEquirectangular(d,p):a.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),p.texture;if(p!==void 0)return p.texture;{const M=d.image;return m&&M&&M.height>0||x&&M&&u(M)?(a===null&&(a=new P0(o)),p=m?a.fromEquirectangular(d):a.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),d.addEventListener("dispose",f),p.texture):null}}}return d}function u(d){let _=0;const m=6;for(let x=0;x<m;x++)d[x]!==void 0&&_++;return _===m}function f(d){const _=d.target;_.removeEventListener("dispose",f);const m=n.get(_);m!==void 0&&(n.delete(_),m.dispose())}function h(){n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:h}}function $b(o){const n={};function a(s){if(n[s]!==void 0)return n[s];let u;switch(s){case"WEBGL_depth_texture":u=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":u=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":u=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":u=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:u=o.getExtension(s)}return n[s]=u,u}return{has:function(s){return a(s)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(s){const u=a(s);return u===null&&cl("THREE.WebGLRenderer: "+s+" extension not supported."),u}}}function tA(o,n,a,s){const u={},f=new WeakMap;function h(p){const S=p.target;S.index!==null&&n.remove(S.index);for(const b in S.attributes)n.remove(S.attributes[b]);S.removeEventListener("dispose",h),delete u[S.id];const M=f.get(S);M&&(n.remove(M),f.delete(S)),s.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,a.memory.geometries--}function d(p,S){return u[S.id]===!0||(S.addEventListener("dispose",h),u[S.id]=!0,a.memory.geometries++),S}function _(p){const S=p.attributes;for(const M in S)n.update(S[M],o.ARRAY_BUFFER)}function m(p){const S=[],M=p.index,b=p.attributes.position;let R=0;if(M!==null){const z=M.array;R=M.version;for(let O=0,D=z.length;O<D;O+=3){const H=z[O+0],I=z[O+1],L=z[O+2];S.push(H,I,I,L,L,H)}}else if(b!==void 0){const z=b.array;R=b.version;for(let O=0,D=z.length/3-1;O<D;O+=3){const H=O+0,I=O+1,L=O+2;S.push(H,I,I,L,L,H)}}else return;const y=new(Ex(S)?wx:Cx)(S,1);y.version=R;const v=f.get(p);v&&n.remove(v),f.set(p,y)}function x(p){const S=f.get(p);if(S){const M=p.index;M!==null&&S.version<M.version&&m(p)}else m(p);return f.get(p)}return{get:d,update:_,getWireframeAttribute:x}}function eA(o,n,a){let s;function u(S){s=S}let f,h;function d(S){f=S.type,h=S.bytesPerElement}function _(S,M){o.drawElements(s,M,f,S*h),a.update(M,s,1)}function m(S,M,b){b!==0&&(o.drawElementsInstanced(s,M,f,S*h,b),a.update(M,s,b))}function x(S,M,b){if(b===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,S,0,b);let y=0;for(let v=0;v<b;v++)y+=M[v];a.update(y,s,1)}function p(S,M,b,R){if(b===0)return;const y=n.get("WEBGL_multi_draw");if(y===null)for(let v=0;v<S.length;v++)m(S[v]/h,M[v],R[v]);else{y.multiDrawElementsInstancedWEBGL(s,M,0,f,S,0,R,0,b);let v=0;for(let z=0;z<b;z++)v+=M[z]*R[z];a.update(v,s,1)}}this.setMode=u,this.setIndex=d,this.render=_,this.renderInstances=m,this.renderMultiDraw=x,this.renderMultiDrawInstances=p}function nA(o){const n={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,h,d){switch(a.calls++,h){case o.TRIANGLES:a.triangles+=d*(f/3);break;case o.LINES:a.lines+=d*(f/2);break;case o.LINE_STRIP:a.lines+=d*(f-1);break;case o.LINE_LOOP:a.lines+=d*f;break;case o.POINTS:a.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function u(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:n,render:a,programs:null,autoReset:!0,reset:u,update:s}}function iA(o,n,a){const s=new WeakMap,u=new sn;function f(h,d,_){const m=h.morphTargetInfluences,x=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,p=x!==void 0?x.length:0;let S=s.get(d);if(S===void 0||S.count!==p){let C=function(){U.dispose(),s.delete(d),d.removeEventListener("dispose",C)};var M=C;S!==void 0&&S.texture.dispose();const b=d.morphAttributes.position!==void 0,R=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,v=d.morphAttributes.position||[],z=d.morphAttributes.normal||[],O=d.morphAttributes.color||[];let D=0;b===!0&&(D=1),R===!0&&(D=2),y===!0&&(D=3);let H=d.attributes.position.count*D,I=1;H>n.maxTextureSize&&(I=Math.ceil(H/n.maxTextureSize),H=n.maxTextureSize);const L=new Float32Array(H*I*4*p),U=new Tx(L,H,I,p);U.type=xa,U.needsUpdate=!0;const A=D*4;for(let G=0;G<p;G++){const Y=v[G],F=z[G],st=O[G],at=H*I*4*G;for(let q=0;q<Y.count;q++){const it=q*A;b===!0&&(u.fromBufferAttribute(Y,q),L[at+it+0]=u.x,L[at+it+1]=u.y,L[at+it+2]=u.z,L[at+it+3]=0),R===!0&&(u.fromBufferAttribute(F,q),L[at+it+4]=u.x,L[at+it+5]=u.y,L[at+it+6]=u.z,L[at+it+7]=0),y===!0&&(u.fromBufferAttribute(st,q),L[at+it+8]=u.x,L[at+it+9]=u.y,L[at+it+10]=u.z,L[at+it+11]=st.itemSize===4?u.w:1)}}S={count:p,texture:U,size:new He(H,I)},s.set(d,S),d.addEventListener("dispose",C)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)_.getUniforms().setValue(o,"morphTexture",h.morphTexture,a);else{let b=0;for(let y=0;y<m.length;y++)b+=m[y];const R=d.morphTargetsRelative?1:1-b;_.getUniforms().setValue(o,"morphTargetBaseInfluence",R),_.getUniforms().setValue(o,"morphTargetInfluences",m)}_.getUniforms().setValue(o,"morphTargetsTexture",S.texture,a),_.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:f}}function aA(o,n,a,s){let u=new WeakMap;function f(_){const m=s.render.frame,x=_.geometry,p=n.get(_,x);if(u.get(p)!==m&&(n.update(p),u.set(p,m)),_.isInstancedMesh&&(_.hasEventListener("dispose",d)===!1&&_.addEventListener("dispose",d),u.get(_)!==m&&(a.update(_.instanceMatrix,o.ARRAY_BUFFER),_.instanceColor!==null&&a.update(_.instanceColor,o.ARRAY_BUFFER),u.set(_,m))),_.isSkinnedMesh){const S=_.skeleton;u.get(S)!==m&&(S.update(),u.set(S,m))}return p}function h(){u=new WeakMap}function d(_){const m=_.target;m.removeEventListener("dispose",d),a.remove(m.instanceMatrix),m.instanceColor!==null&&a.remove(m.instanceColor)}return{update:f,dispose:h}}const Fx=new Zn,F0=new zx(1,1),Hx=new Tx,Gx=new OE,Vx=new Ux,H0=[],G0=[],V0=new Float32Array(16),X0=new Float32Array(9),k0=new Float32Array(4);function io(o,n,a){const s=o[0];if(s<=0||s>0)return o;const u=n*a;let f=H0[u];if(f===void 0&&(f=new Float32Array(u),H0[u]=f),n!==0){s.toArray(f,0);for(let h=1,d=0;h!==n;++h)d+=a,o[h].toArray(f,d)}return f}function _n(o,n){if(o.length!==n.length)return!1;for(let a=0,s=o.length;a<s;a++)if(o[a]!==n[a])return!1;return!0}function vn(o,n){for(let a=0,s=n.length;a<s;a++)o[a]=n[a]}function Tc(o,n){let a=G0[n];a===void 0&&(a=new Int32Array(n),G0[n]=a);for(let s=0;s!==n;++s)a[s]=o.allocateTextureUnit();return a}function rA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1f(this.addr,n),a[0]=n)}function sA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2f(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(_n(a,n))return;o.uniform2fv(this.addr,n),vn(a,n)}}function oA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3f(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else if(n.r!==void 0)(a[0]!==n.r||a[1]!==n.g||a[2]!==n.b)&&(o.uniform3f(this.addr,n.r,n.g,n.b),a[0]=n.r,a[1]=n.g,a[2]=n.b);else{if(_n(a,n))return;o.uniform3fv(this.addr,n),vn(a,n)}}function lA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4f(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(_n(a,n))return;o.uniform4fv(this.addr,n),vn(a,n)}}function uA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(_n(a,n))return;o.uniformMatrix2fv(this.addr,!1,n),vn(a,n)}else{if(_n(a,s))return;k0.set(s),o.uniformMatrix2fv(this.addr,!1,k0),vn(a,s)}}function cA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(_n(a,n))return;o.uniformMatrix3fv(this.addr,!1,n),vn(a,n)}else{if(_n(a,s))return;X0.set(s),o.uniformMatrix3fv(this.addr,!1,X0),vn(a,s)}}function fA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(_n(a,n))return;o.uniformMatrix4fv(this.addr,!1,n),vn(a,n)}else{if(_n(a,s))return;V0.set(s),o.uniformMatrix4fv(this.addr,!1,V0),vn(a,s)}}function hA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1i(this.addr,n),a[0]=n)}function dA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2i(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(_n(a,n))return;o.uniform2iv(this.addr,n),vn(a,n)}}function pA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3i(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(_n(a,n))return;o.uniform3iv(this.addr,n),vn(a,n)}}function mA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4i(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(_n(a,n))return;o.uniform4iv(this.addr,n),vn(a,n)}}function gA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1ui(this.addr,n),a[0]=n)}function _A(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2ui(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(_n(a,n))return;o.uniform2uiv(this.addr,n),vn(a,n)}}function vA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3ui(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(_n(a,n))return;o.uniform3uiv(this.addr,n),vn(a,n)}}function xA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4ui(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(_n(a,n))return;o.uniform4uiv(this.addr,n),vn(a,n)}}function SA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(F0.compareFunction=Mx,f=F0):f=Fx,a.setTexture2D(n||f,u)}function yA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture3D(n||Gx,u)}function MA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTextureCube(n||Vx,u)}function EA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture2DArray(n||Hx,u)}function TA(o){switch(o){case 5126:return rA;case 35664:return sA;case 35665:return oA;case 35666:return lA;case 35674:return uA;case 35675:return cA;case 35676:return fA;case 5124:case 35670:return hA;case 35667:case 35671:return dA;case 35668:case 35672:return pA;case 35669:case 35673:return mA;case 5125:return gA;case 36294:return _A;case 36295:return vA;case 36296:return xA;case 35678:case 36198:case 36298:case 36306:case 35682:return SA;case 35679:case 36299:case 36307:return yA;case 35680:case 36300:case 36308:case 36293:return MA;case 36289:case 36303:case 36311:case 36292:return EA}}function bA(o,n){o.uniform1fv(this.addr,n)}function AA(o,n){const a=io(n,this.size,2);o.uniform2fv(this.addr,a)}function RA(o,n){const a=io(n,this.size,3);o.uniform3fv(this.addr,a)}function CA(o,n){const a=io(n,this.size,4);o.uniform4fv(this.addr,a)}function wA(o,n){const a=io(n,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function DA(o,n){const a=io(n,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function UA(o,n){const a=io(n,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function NA(o,n){o.uniform1iv(this.addr,n)}function LA(o,n){o.uniform2iv(this.addr,n)}function OA(o,n){o.uniform3iv(this.addr,n)}function PA(o,n){o.uniform4iv(this.addr,n)}function zA(o,n){o.uniform1uiv(this.addr,n)}function IA(o,n){o.uniform2uiv(this.addr,n)}function BA(o,n){o.uniform3uiv(this.addr,n)}function FA(o,n){o.uniform4uiv(this.addr,n)}function HA(o,n,a){const s=this.cache,u=n.length,f=Tc(a,u);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let h=0;h!==u;++h)a.setTexture2D(n[h]||Fx,f[h])}function GA(o,n,a){const s=this.cache,u=n.length,f=Tc(a,u);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let h=0;h!==u;++h)a.setTexture3D(n[h]||Gx,f[h])}function VA(o,n,a){const s=this.cache,u=n.length,f=Tc(a,u);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let h=0;h!==u;++h)a.setTextureCube(n[h]||Vx,f[h])}function XA(o,n,a){const s=this.cache,u=n.length,f=Tc(a,u);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let h=0;h!==u;++h)a.setTexture2DArray(n[h]||Hx,f[h])}function kA(o){switch(o){case 5126:return bA;case 35664:return AA;case 35665:return RA;case 35666:return CA;case 35674:return wA;case 35675:return DA;case 35676:return UA;case 5124:case 35670:return NA;case 35667:case 35671:return LA;case 35668:case 35672:return OA;case 35669:case 35673:return PA;case 5125:return zA;case 36294:return IA;case 36295:return BA;case 36296:return FA;case 35678:case 36198:case 36298:case 36306:case 35682:return HA;case 35679:case 36299:case 36307:return GA;case 35680:case 36300:case 36308:case 36293:return VA;case 36289:case 36303:case 36311:case 36292:return XA}}class qA{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.setValue=TA(a.type)}}class YA{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=kA(a.type)}}class WA{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,a,s){const u=this.seq;for(let f=0,h=u.length;f!==h;++f){const d=u[f];d.setValue(n,a[d.id],s)}}}const Pd=/(\w+)(\])?(\[|\.)?/g;function q0(o,n){o.seq.push(n),o.map[n.id]=n}function jA(o,n,a){const s=o.name,u=s.length;for(Pd.lastIndex=0;;){const f=Pd.exec(s),h=Pd.lastIndex;let d=f[1];const _=f[2]==="]",m=f[3];if(_&&(d=d|0),m===void 0||m==="["&&h+2===u){q0(a,m===void 0?new qA(d,o,n):new YA(d,o,n));break}else{let p=a.map[d];p===void 0&&(p=new WA(d),q0(a,p)),a=p}}}class _c{constructor(n,a){this.seq=[],this.map={};const s=n.getProgramParameter(a,n.ACTIVE_UNIFORMS);for(let u=0;u<s;++u){const f=n.getActiveUniform(a,u),h=n.getUniformLocation(a,f.name);jA(f,h,this)}}setValue(n,a,s,u){const f=this.map[a];f!==void 0&&f.setValue(n,s,u)}setOptional(n,a,s){const u=a[s];u!==void 0&&this.setValue(n,s,u)}static upload(n,a,s,u){for(let f=0,h=a.length;f!==h;++f){const d=a[f],_=s[d.id];_.needsUpdate!==!1&&d.setValue(n,_.value,u)}}static seqWithValue(n,a){const s=[];for(let u=0,f=n.length;u!==f;++u){const h=n[u];h.id in a&&s.push(h)}return s}}function Y0(o,n,a){const s=o.createShader(n);return o.shaderSource(s,a),o.compileShader(s),s}const ZA=37297;let KA=0;function QA(o,n){const a=o.split(`
`),s=[],u=Math.max(n-6,0),f=Math.min(n+6,a.length);for(let h=u;h<f;h++){const d=h+1;s.push(`${d===n?">":" "} ${d}: ${a[h]}`)}return s.join(`
`)}const W0=new de;function JA(o){De._getMatrix(W0,De.workingColorSpace,o);const n=`mat3( ${W0.elements.map(a=>a.toFixed(4))} )`;switch(De.getTransfer(o)){case vc:return[n,"LinearTransferOETF"];case ke:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[n,"LinearTransferOETF"]}}function j0(o,n,a){const s=o.getShaderParameter(n,o.COMPILE_STATUS),f=(o.getShaderInfoLog(n)||"").trim();if(s&&f==="")return"";const h=/ERROR: 0:(\d+)/.exec(f);if(h){const d=parseInt(h[1]);return a.toUpperCase()+`

`+f+`

`+QA(o.getShaderSource(n),d)}else return f}function $A(o,n){const a=JA(n);return[`vec4 ${o}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function tR(o,n){let a;switch(n){case oE:a="Linear";break;case lE:a="Reinhard";break;case uE:a="Cineon";break;case cE:a="ACESFilmic";break;case hE:a="AgX";break;case dE:a="Neutral";break;case fE:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),a="Linear"}return"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const hc=new ut;function eR(){De.getLuminanceCoefficients(hc);const o=hc.x.toFixed(4),n=hc.y.toFixed(4),a=hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${n}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(al).join(`
`)}function iR(o){const n=[];for(const a in o){const s=o[a];s!==!1&&n.push("#define "+a+" "+s)}return n.join(`
`)}function aR(o,n){const a={},s=o.getProgramParameter(n,o.ACTIVE_ATTRIBUTES);for(let u=0;u<s;u++){const f=o.getActiveAttrib(n,u),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),a[h]={type:f.type,location:o.getAttribLocation(n,h),locationSize:d}}return a}function al(o){return o!==""}function Z0(o,n){const a=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function K0(o,n){return o.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const rR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ap(o){return o.replace(rR,oR)}const sR=new Map;function oR(o,n){let a=pe[n];if(a===void 0){const s=sR.get(n);if(s!==void 0)a=pe[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,s);else throw new Error("Can not resolve #include <"+n+">")}return Ap(a)}const lR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Q0(o){return o.replace(lR,uR)}function uR(o,n,a,s){let u="";for(let f=parseInt(n);f<parseInt(a);f++)u+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function J0(o){let n=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?n+=`
#define HIGH_PRECISION`:o.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function cR(o){let n="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===fx?n="SHADOWMAP_TYPE_PCF":o.shadowMapType===HM?n="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===_a&&(n="SHADOWMAP_TYPE_VSM"),n}function fR(o){let n="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Qs:case Js:n="ENVMAP_TYPE_CUBE";break;case Ec:n="ENVMAP_TYPE_CUBE_UV";break}return n}function hR(o){let n="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===Js&&(n="ENVMAP_MODE_REFRACTION"),n}function dR(o){let n="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case hx:n="ENVMAP_BLENDING_MULTIPLY";break;case rE:n="ENVMAP_BLENDING_MIX";break;case sE:n="ENVMAP_BLENDING_ADD";break}return n}function pR(o){const n=o.envMapCubeUVHeight;if(n===null)return null;const a=Math.log2(n)-2,s=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:s,maxMip:a}}function mR(o,n,a,s){const u=o.getContext(),f=a.defines;let h=a.vertexShader,d=a.fragmentShader;const _=cR(a),m=fR(a),x=hR(a),p=dR(a),S=pR(a),M=nR(a),b=iR(f),R=u.createProgram();let y,v,z=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(y=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b].filter(al).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b].filter(al).join(`
`),v.length>0&&(v+=`
`)):(y=[J0(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+x:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+_:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(al).join(`
`),v=[J0(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+m:"",a.envMap?"#define "+x:"",a.envMap?"#define "+p:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+_:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==rr?"#define TONE_MAPPING":"",a.toneMapping!==rr?pe.tonemapping_pars_fragment:"",a.toneMapping!==rr?tR("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,$A("linearToOutputTexel",a.outputColorSpace),eR(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(al).join(`
`)),h=Ap(h),h=Z0(h,a),h=K0(h,a),d=Ap(d),d=Z0(d,a),d=K0(d,a),h=Q0(h),d=Q0(d),a.isRawShaderMaterial!==!0&&(z=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",a.glslVersion===l0?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===l0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const O=z+y+h,D=z+v+d,H=Y0(u,u.VERTEX_SHADER,O),I=Y0(u,u.FRAGMENT_SHADER,D);u.attachShader(R,H),u.attachShader(R,I),a.index0AttributeName!==void 0?u.bindAttribLocation(R,0,a.index0AttributeName):a.morphTargets===!0&&u.bindAttribLocation(R,0,"position"),u.linkProgram(R);function L(G){if(o.debug.checkShaderErrors){const Y=u.getProgramInfoLog(R)||"",F=u.getShaderInfoLog(H)||"",st=u.getShaderInfoLog(I)||"",at=Y.trim(),q=F.trim(),it=st.trim();let K=!0,vt=!0;if(u.getProgramParameter(R,u.LINK_STATUS)===!1)if(K=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,R,H,I);else{const St=j0(u,H,"vertex"),Ot=j0(u,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(R,u.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+at+`
`+St+`
`+Ot)}else at!==""?console.warn("THREE.WebGLProgram: Program Info Log:",at):(q===""||it==="")&&(vt=!1);vt&&(G.diagnostics={runnable:K,programLog:at,vertexShader:{log:q,prefix:y},fragmentShader:{log:it,prefix:v}})}u.deleteShader(H),u.deleteShader(I),U=new _c(u,R),A=aR(u,R)}let U;this.getUniforms=function(){return U===void 0&&L(this),U};let A;this.getAttributes=function(){return A===void 0&&L(this),A};let C=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=u.getProgramParameter(R,ZA)),C},this.destroy=function(){s.releaseStatesOfProgram(this),u.deleteProgram(R),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=KA++,this.cacheKey=n,this.usedTimes=1,this.program=R,this.vertexShader=H,this.fragmentShader=I,this}let gR=0;class _R{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const a=n.vertexShader,s=n.fragmentShader,u=this._getShaderStage(a),f=this._getShaderStage(s),h=this._getShaderCacheForMaterial(n);return h.has(u)===!1&&(h.add(u),u.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(n){const a=this.materialCache.get(n);for(const s of a)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const a=this.materialCache;let s=a.get(n);return s===void 0&&(s=new Set,a.set(n,s)),s}_getShaderStage(n){const a=this.shaderCache;let s=a.get(n);return s===void 0&&(s=new vR(n),a.set(n,s)),s}}class vR{constructor(n){this.id=gR++,this.code=n,this.usedTimes=0}}function xR(o,n,a,s,u,f,h){const d=new bx,_=new _R,m=new Set,x=[],p=u.logarithmicDepthBuffer,S=u.vertexTextures;let M=u.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(A){return m.add(A),A===0?"uv":`uv${A}`}function y(A,C,G,Y,F){const st=Y.fog,at=F.geometry,q=A.isMeshStandardMaterial?Y.environment:null,it=(A.isMeshStandardMaterial?a:n).get(A.envMap||q),K=it&&it.mapping===Ec?it.image.height:null,vt=b[A.type];A.precision!==null&&(M=u.getMaxPrecision(A.precision),M!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",M,"instead."));const St=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Ot=St!==void 0?St.length:0;let ne=0;at.morphAttributes.position!==void 0&&(ne=1),at.morphAttributes.normal!==void 0&&(ne=2),at.morphAttributes.color!==void 0&&(ne=3);let ye,V,ht,tt;if(vt){const Me=qi[vt];ye=Me.vertexShader,V=Me.fragmentShader}else ye=A.vertexShader,V=A.fragmentShader,_.update(A),ht=_.getVertexShaderID(A),tt=_.getFragmentShaderID(A);const ot=o.getRenderTarget(),Mt=o.state.buffers.depth.getReversed(),Nt=F.isInstancedMesh===!0,Rt=F.isBatchedMesh===!0,Et=!!A.map,Yt=!!A.matcap,B=!!it,Ge=!!A.aoMap,se=!!A.lightMap,Qt=!!A.bumpMap,Lt=!!A.normalMap,ae=!!A.displacementMap,Ht=!!A.emissiveMap,oe=!!A.metalnessMap,qe=!!A.roughnessMap,We=A.anisotropy>0,N=A.clearcoat>0,T=A.dispersion>0,nt=A.iridescence>0,mt=A.sheen>0,xt=A.transmission>0,dt=We&&!!A.anisotropyMap,Xt=N&&!!A.clearcoatMap,Ct=N&&!!A.clearcoatNormalMap,jt=N&&!!A.clearcoatRoughnessMap,Kt=nt&&!!A.iridescenceMap,bt=nt&&!!A.iridescenceThicknessMap,Pt=mt&&!!A.sheenColorMap,ie=mt&&!!A.sheenRoughnessMap,Zt=!!A.specularMap,zt=!!A.specularColorMap,ce=!!A.specularIntensityMap,k=xt&&!!A.transmissionMap,At=xt&&!!A.thicknessMap,Dt=!!A.gradientMap,Vt=!!A.alphaMap,yt=A.alphaTest>0,_t=!!A.alphaHash,Wt=!!A.extensions;let ue=rr;A.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(ue=o.toneMapping);const Ve={shaderID:vt,shaderType:A.type,shaderName:A.name,vertexShader:ye,fragmentShader:V,defines:A.defines,customVertexShaderID:ht,customFragmentShaderID:tt,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:M,batching:Rt,batchingColor:Rt&&F._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&F.instanceColor!==null,instancingMorph:Nt&&F.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:ot===null?o.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:$s,alphaToCoverage:!!A.alphaToCoverage,map:Et,matcap:Yt,envMap:B,envMapMode:B&&it.mapping,envMapCubeUVHeight:K,aoMap:Ge,lightMap:se,bumpMap:Qt,normalMap:Lt,displacementMap:S&&ae,emissiveMap:Ht,normalMapObjectSpace:Lt&&A.normalMapType===vE,normalMapTangentSpace:Lt&&A.normalMapType===_E,metalnessMap:oe,roughnessMap:qe,anisotropy:We,anisotropyMap:dt,clearcoat:N,clearcoatMap:Xt,clearcoatNormalMap:Ct,clearcoatRoughnessMap:jt,dispersion:T,iridescence:nt,iridescenceMap:Kt,iridescenceThicknessMap:bt,sheen:mt,sheenColorMap:Pt,sheenRoughnessMap:ie,specularMap:Zt,specularColorMap:zt,specularIntensityMap:ce,transmission:xt,transmissionMap:k,thicknessMap:At,gradientMap:Dt,opaque:A.transparent===!1&&A.blending===js&&A.alphaToCoverage===!1,alphaMap:Vt,alphaTest:yt,alphaHash:_t,combine:A.combine,mapUv:Et&&R(A.map.channel),aoMapUv:Ge&&R(A.aoMap.channel),lightMapUv:se&&R(A.lightMap.channel),bumpMapUv:Qt&&R(A.bumpMap.channel),normalMapUv:Lt&&R(A.normalMap.channel),displacementMapUv:ae&&R(A.displacementMap.channel),emissiveMapUv:Ht&&R(A.emissiveMap.channel),metalnessMapUv:oe&&R(A.metalnessMap.channel),roughnessMapUv:qe&&R(A.roughnessMap.channel),anisotropyMapUv:dt&&R(A.anisotropyMap.channel),clearcoatMapUv:Xt&&R(A.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&R(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:jt&&R(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Kt&&R(A.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&R(A.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&R(A.sheenColorMap.channel),sheenRoughnessMapUv:ie&&R(A.sheenRoughnessMap.channel),specularMapUv:Zt&&R(A.specularMap.channel),specularColorMapUv:zt&&R(A.specularColorMap.channel),specularIntensityMapUv:ce&&R(A.specularIntensityMap.channel),transmissionMapUv:k&&R(A.transmissionMap.channel),thicknessMapUv:At&&R(A.thicknessMap.channel),alphaMapUv:Vt&&R(A.alphaMap.channel),vertexTangents:!!at.attributes.tangent&&(Lt||We),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!at.attributes.uv&&(Et||Vt),fog:!!st,useFog:A.fog===!0,fogExp2:!!st&&st.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Mt,skinning:F.isSkinnedMesh===!0,morphTargets:at.morphAttributes.position!==void 0,morphNormals:at.morphAttributes.normal!==void 0,morphColors:at.morphAttributes.color!==void 0,morphTargetsCount:Ot,morphTextureStride:ne,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:A.dithering,shadowMapEnabled:o.shadowMap.enabled&&G.length>0,shadowMapType:o.shadowMap.type,toneMapping:ue,decodeVideoTexture:Et&&A.map.isVideoTexture===!0&&De.getTransfer(A.map.colorSpace)===ke,decodeVideoTextureEmissive:Ht&&A.emissiveMap.isVideoTexture===!0&&De.getTransfer(A.emissiveMap.colorSpace)===ke,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===va,flipSided:A.side===jn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Wt&&A.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&A.extensions.multiDraw===!0||Rt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Ve.vertexUv1s=m.has(1),Ve.vertexUv2s=m.has(2),Ve.vertexUv3s=m.has(3),m.clear(),Ve}function v(A){const C=[];if(A.shaderID?C.push(A.shaderID):(C.push(A.customVertexShaderID),C.push(A.customFragmentShaderID)),A.defines!==void 0)for(const G in A.defines)C.push(G),C.push(A.defines[G]);return A.isRawShaderMaterial===!1&&(z(C,A),O(C,A),C.push(o.outputColorSpace)),C.push(A.customProgramCacheKey),C.join()}function z(A,C){A.push(C.precision),A.push(C.outputColorSpace),A.push(C.envMapMode),A.push(C.envMapCubeUVHeight),A.push(C.mapUv),A.push(C.alphaMapUv),A.push(C.lightMapUv),A.push(C.aoMapUv),A.push(C.bumpMapUv),A.push(C.normalMapUv),A.push(C.displacementMapUv),A.push(C.emissiveMapUv),A.push(C.metalnessMapUv),A.push(C.roughnessMapUv),A.push(C.anisotropyMapUv),A.push(C.clearcoatMapUv),A.push(C.clearcoatNormalMapUv),A.push(C.clearcoatRoughnessMapUv),A.push(C.iridescenceMapUv),A.push(C.iridescenceThicknessMapUv),A.push(C.sheenColorMapUv),A.push(C.sheenRoughnessMapUv),A.push(C.specularMapUv),A.push(C.specularColorMapUv),A.push(C.specularIntensityMapUv),A.push(C.transmissionMapUv),A.push(C.thicknessMapUv),A.push(C.combine),A.push(C.fogExp2),A.push(C.sizeAttenuation),A.push(C.morphTargetsCount),A.push(C.morphAttributeCount),A.push(C.numDirLights),A.push(C.numPointLights),A.push(C.numSpotLights),A.push(C.numSpotLightMaps),A.push(C.numHemiLights),A.push(C.numRectAreaLights),A.push(C.numDirLightShadows),A.push(C.numPointLightShadows),A.push(C.numSpotLightShadows),A.push(C.numSpotLightShadowsWithMaps),A.push(C.numLightProbes),A.push(C.shadowMapType),A.push(C.toneMapping),A.push(C.numClippingPlanes),A.push(C.numClipIntersection),A.push(C.depthPacking)}function O(A,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),C.gradientMap&&d.enable(22),A.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reversedDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),A.push(d.mask)}function D(A){const C=b[A.type];let G;if(C){const Y=qi[C];G=WE.clone(Y.uniforms)}else G=A.uniforms;return G}function H(A,C){let G;for(let Y=0,F=x.length;Y<F;Y++){const st=x[Y];if(st.cacheKey===C){G=st,++G.usedTimes;break}}return G===void 0&&(G=new mR(o,C,A,f),x.push(G)),G}function I(A){if(--A.usedTimes===0){const C=x.indexOf(A);x[C]=x[x.length-1],x.pop(),A.destroy()}}function L(A){_.remove(A)}function U(){_.dispose()}return{getParameters:y,getProgramCacheKey:v,getUniforms:D,acquireProgram:H,releaseProgram:I,releaseShaderCache:L,programs:x,dispose:U}}function SR(){let o=new WeakMap;function n(h){return o.has(h)}function a(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function u(h,d,_){o.get(h)[d]=_}function f(){o=new WeakMap}return{has:n,get:a,remove:s,update:u,dispose:f}}function yR(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.material.id!==n.material.id?o.material.id-n.material.id:o.z!==n.z?o.z-n.z:o.id-n.id}function $0(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.z!==n.z?n.z-o.z:o.id-n.id}function tx(){const o=[];let n=0;const a=[],s=[],u=[];function f(){n=0,a.length=0,s.length=0,u.length=0}function h(p,S,M,b,R,y){let v=o[n];return v===void 0?(v={id:p.id,object:p,geometry:S,material:M,groupOrder:b,renderOrder:p.renderOrder,z:R,group:y},o[n]=v):(v.id=p.id,v.object=p,v.geometry=S,v.material=M,v.groupOrder=b,v.renderOrder=p.renderOrder,v.z=R,v.group=y),n++,v}function d(p,S,M,b,R,y){const v=h(p,S,M,b,R,y);M.transmission>0?s.push(v):M.transparent===!0?u.push(v):a.push(v)}function _(p,S,M,b,R,y){const v=h(p,S,M,b,R,y);M.transmission>0?s.unshift(v):M.transparent===!0?u.unshift(v):a.unshift(v)}function m(p,S){a.length>1&&a.sort(p||yR),s.length>1&&s.sort(S||$0),u.length>1&&u.sort(S||$0)}function x(){for(let p=n,S=o.length;p<S;p++){const M=o[p];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:a,transmissive:s,transparent:u,init:f,push:d,unshift:_,finish:x,sort:m}}function MR(){let o=new WeakMap;function n(s,u){const f=o.get(s);let h;return f===void 0?(h=new tx,o.set(s,[h])):u>=f.length?(h=new tx,f.push(h)):h=f[u],h}function a(){o=new WeakMap}return{get:n,dispose:a}}function ER(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={direction:new ut,color:new Ue};break;case"SpotLight":a={position:new ut,direction:new ut,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new ut,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":a={direction:new ut,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":a={color:new Ue,position:new ut,halfWidth:new ut,halfHeight:new ut};break}return o[n.id]=a,a}}}function TR(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[n.id]=a,a}}}let bR=0;function AR(o,n){return(n.castShadow?2:0)-(o.castShadow?2:0)+(n.map?1:0)-(o.map?1:0)}function RR(o){const n=new ER,a=TR(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new ut);const u=new ut,f=new on,h=new on;function d(m){let x=0,p=0,S=0;for(let A=0;A<9;A++)s.probe[A].set(0,0,0);let M=0,b=0,R=0,y=0,v=0,z=0,O=0,D=0,H=0,I=0,L=0;m.sort(AR);for(let A=0,C=m.length;A<C;A++){const G=m[A],Y=G.color,F=G.intensity,st=G.distance,at=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)x+=Y.r*F,p+=Y.g*F,S+=Y.b*F;else if(G.isLightProbe){for(let q=0;q<9;q++)s.probe[q].addScaledVector(G.sh.coefficients[q],F);L++}else if(G.isDirectionalLight){const q=n.get(G);if(q.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const it=G.shadow,K=a.get(G);K.shadowIntensity=it.intensity,K.shadowBias=it.bias,K.shadowNormalBias=it.normalBias,K.shadowRadius=it.radius,K.shadowMapSize=it.mapSize,s.directionalShadow[M]=K,s.directionalShadowMap[M]=at,s.directionalShadowMatrix[M]=G.shadow.matrix,z++}s.directional[M]=q,M++}else if(G.isSpotLight){const q=n.get(G);q.position.setFromMatrixPosition(G.matrixWorld),q.color.copy(Y).multiplyScalar(F),q.distance=st,q.coneCos=Math.cos(G.angle),q.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),q.decay=G.decay,s.spot[R]=q;const it=G.shadow;if(G.map&&(s.spotLightMap[H]=G.map,H++,it.updateMatrices(G),G.castShadow&&I++),s.spotLightMatrix[R]=it.matrix,G.castShadow){const K=a.get(G);K.shadowIntensity=it.intensity,K.shadowBias=it.bias,K.shadowNormalBias=it.normalBias,K.shadowRadius=it.radius,K.shadowMapSize=it.mapSize,s.spotShadow[R]=K,s.spotShadowMap[R]=at,D++}R++}else if(G.isRectAreaLight){const q=n.get(G);q.color.copy(Y).multiplyScalar(F),q.halfWidth.set(G.width*.5,0,0),q.halfHeight.set(0,G.height*.5,0),s.rectArea[y]=q,y++}else if(G.isPointLight){const q=n.get(G);if(q.color.copy(G.color).multiplyScalar(G.intensity),q.distance=G.distance,q.decay=G.decay,G.castShadow){const it=G.shadow,K=a.get(G);K.shadowIntensity=it.intensity,K.shadowBias=it.bias,K.shadowNormalBias=it.normalBias,K.shadowRadius=it.radius,K.shadowMapSize=it.mapSize,K.shadowCameraNear=it.camera.near,K.shadowCameraFar=it.camera.far,s.pointShadow[b]=K,s.pointShadowMap[b]=at,s.pointShadowMatrix[b]=G.shadow.matrix,O++}s.point[b]=q,b++}else if(G.isHemisphereLight){const q=n.get(G);q.skyColor.copy(G.color).multiplyScalar(F),q.groundColor.copy(G.groundColor).multiplyScalar(F),s.hemi[v]=q,v++}}y>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Bt.LTC_FLOAT_1,s.rectAreaLTC2=Bt.LTC_FLOAT_2):(s.rectAreaLTC1=Bt.LTC_HALF_1,s.rectAreaLTC2=Bt.LTC_HALF_2)),s.ambient[0]=x,s.ambient[1]=p,s.ambient[2]=S;const U=s.hash;(U.directionalLength!==M||U.pointLength!==b||U.spotLength!==R||U.rectAreaLength!==y||U.hemiLength!==v||U.numDirectionalShadows!==z||U.numPointShadows!==O||U.numSpotShadows!==D||U.numSpotMaps!==H||U.numLightProbes!==L)&&(s.directional.length=M,s.spot.length=R,s.rectArea.length=y,s.point.length=b,s.hemi.length=v,s.directionalShadow.length=z,s.directionalShadowMap.length=z,s.pointShadow.length=O,s.pointShadowMap.length=O,s.spotShadow.length=D,s.spotShadowMap.length=D,s.directionalShadowMatrix.length=z,s.pointShadowMatrix.length=O,s.spotLightMatrix.length=D+H-I,s.spotLightMap.length=H,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=L,U.directionalLength=M,U.pointLength=b,U.spotLength=R,U.rectAreaLength=y,U.hemiLength=v,U.numDirectionalShadows=z,U.numPointShadows=O,U.numSpotShadows=D,U.numSpotMaps=H,U.numLightProbes=L,s.version=bR++)}function _(m,x){let p=0,S=0,M=0,b=0,R=0;const y=x.matrixWorldInverse;for(let v=0,z=m.length;v<z;v++){const O=m[v];if(O.isDirectionalLight){const D=s.directional[p];D.direction.setFromMatrixPosition(O.matrixWorld),u.setFromMatrixPosition(O.target.matrixWorld),D.direction.sub(u),D.direction.transformDirection(y),p++}else if(O.isSpotLight){const D=s.spot[M];D.position.setFromMatrixPosition(O.matrixWorld),D.position.applyMatrix4(y),D.direction.setFromMatrixPosition(O.matrixWorld),u.setFromMatrixPosition(O.target.matrixWorld),D.direction.sub(u),D.direction.transformDirection(y),M++}else if(O.isRectAreaLight){const D=s.rectArea[b];D.position.setFromMatrixPosition(O.matrixWorld),D.position.applyMatrix4(y),h.identity(),f.copy(O.matrixWorld),f.premultiply(y),h.extractRotation(f),D.halfWidth.set(O.width*.5,0,0),D.halfHeight.set(0,O.height*.5,0),D.halfWidth.applyMatrix4(h),D.halfHeight.applyMatrix4(h),b++}else if(O.isPointLight){const D=s.point[S];D.position.setFromMatrixPosition(O.matrixWorld),D.position.applyMatrix4(y),S++}else if(O.isHemisphereLight){const D=s.hemi[R];D.direction.setFromMatrixPosition(O.matrixWorld),D.direction.transformDirection(y),R++}}}return{setup:d,setupView:_,state:s}}function ex(o){const n=new RR(o),a=[],s=[];function u(x){m.camera=x,a.length=0,s.length=0}function f(x){a.push(x)}function h(x){s.push(x)}function d(){n.setup(a)}function _(x){n.setupView(a,x)}const m={lightsArray:a,shadowsArray:s,camera:null,lights:n,transmissionRenderTarget:{}};return{init:u,state:m,setupLights:d,setupLightsView:_,pushLight:f,pushShadow:h}}function CR(o){let n=new WeakMap;function a(u,f=0){const h=n.get(u);let d;return h===void 0?(d=new ex(o),n.set(u,[d])):f>=h.length?(d=new ex(o),h.push(d)):d=h[f],d}function s(){n=new WeakMap}return{get:a,dispose:s}}const wR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DR=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function UR(o,n,a){let s=new Lx;const u=new He,f=new He,h=new sn,d=new iT({depthPacking:gE}),_=new aT,m={},x=a.maxTextureSize,p={[or]:jn,[jn]:or,[va]:va},S=new Zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:wR,fragmentShader:DR}),M=S.clone();M.defines.HORIZONTAL_PASS=1;const b=new Si;b.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new ji(b,S),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fx;let v=this.type;this.render=function(I,L,U){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||I.length===0)return;const A=o.getRenderTarget(),C=o.getActiveCubeFace(),G=o.getActiveMipmapLevel(),Y=o.state;Y.setBlending(ar),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const F=v!==_a&&this.type===_a,st=v===_a&&this.type!==_a;for(let at=0,q=I.length;at<q;at++){const it=I[at],K=it.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;u.copy(K.mapSize);const vt=K.getFrameExtents();if(u.multiply(vt),f.copy(K.mapSize),(u.x>x||u.y>x)&&(u.x>x&&(f.x=Math.floor(x/vt.x),u.x=f.x*vt.x,K.mapSize.x=f.x),u.y>x&&(f.y=Math.floor(x/vt.y),u.y=f.y*vt.y,K.mapSize.y=f.y)),K.map===null||F===!0||st===!0){const Ot=this.type!==_a?{minFilter:Ni,magFilter:Ni}:{};K.map!==null&&K.map.dispose(),K.map=new Yr(u.x,u.y,Ot),K.map.texture.name=it.name+".shadowMap",K.camera.updateProjectionMatrix()}o.setRenderTarget(K.map),o.clear();const St=K.getViewportCount();for(let Ot=0;Ot<St;Ot++){const ne=K.getViewport(Ot);h.set(f.x*ne.x,f.y*ne.y,f.x*ne.z,f.y*ne.w),Y.viewport(h),K.updateMatrices(it,Ot),s=K.getFrustum(),D(L,U,K.camera,it,this.type)}K.isPointLightShadow!==!0&&this.type===_a&&z(K,U),K.needsUpdate=!1}v=this.type,y.needsUpdate=!1,o.setRenderTarget(A,C,G)};function z(I,L){const U=n.update(R);S.defines.VSM_SAMPLES!==I.blurSamples&&(S.defines.VSM_SAMPLES=I.blurSamples,M.defines.VSM_SAMPLES=I.blurSamples,S.needsUpdate=!0,M.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Yr(u.x,u.y)),S.uniforms.shadow_pass.value=I.map.texture,S.uniforms.resolution.value=I.mapSize,S.uniforms.radius.value=I.radius,o.setRenderTarget(I.mapPass),o.clear(),o.renderBufferDirect(L,null,U,S,R,null),M.uniforms.shadow_pass.value=I.mapPass.texture,M.uniforms.resolution.value=I.mapSize,M.uniforms.radius.value=I.radius,o.setRenderTarget(I.map),o.clear(),o.renderBufferDirect(L,null,U,M,R,null)}function O(I,L,U,A){let C=null;const G=U.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(G!==void 0)C=G;else if(C=U.isPointLight===!0?_:d,o.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const Y=C.uuid,F=L.uuid;let st=m[Y];st===void 0&&(st={},m[Y]=st);let at=st[F];at===void 0&&(at=C.clone(),st[F]=at,L.addEventListener("dispose",H)),C=at}if(C.visible=L.visible,C.wireframe=L.wireframe,A===_a?C.side=L.shadowSide!==null?L.shadowSide:L.side:C.side=L.shadowSide!==null?L.shadowSide:p[L.side],C.alphaMap=L.alphaMap,C.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,C.map=L.map,C.clipShadows=L.clipShadows,C.clippingPlanes=L.clippingPlanes,C.clipIntersection=L.clipIntersection,C.displacementMap=L.displacementMap,C.displacementScale=L.displacementScale,C.displacementBias=L.displacementBias,C.wireframeLinewidth=L.wireframeLinewidth,C.linewidth=L.linewidth,U.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const Y=o.properties.get(C);Y.light=U}return C}function D(I,L,U,A,C){if(I.visible===!1)return;if(I.layers.test(L.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&C===_a)&&(!I.frustumCulled||s.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,I.matrixWorld);const F=n.update(I),st=I.material;if(Array.isArray(st)){const at=F.groups;for(let q=0,it=at.length;q<it;q++){const K=at[q],vt=st[K.materialIndex];if(vt&&vt.visible){const St=O(I,vt,A,C);I.onBeforeShadow(o,I,L,U,F,St,K),o.renderBufferDirect(U,null,F,St,I,K),I.onAfterShadow(o,I,L,U,F,St,K)}}}else if(st.visible){const at=O(I,st,A,C);I.onBeforeShadow(o,I,L,U,F,at,null),o.renderBufferDirect(U,null,F,at,I,null),I.onAfterShadow(o,I,L,U,F,at,null)}}const Y=I.children;for(let F=0,st=Y.length;F<st;F++)D(Y[F],L,U,A,C)}function H(I){I.target.removeEventListener("dispose",H);for(const U in m){const A=m[U],C=I.target.uuid;C in A&&(A[C].dispose(),delete A[C])}}}const NR={[Fd]:Hd,[Gd]:kd,[Vd]:qd,[Ks]:Xd,[Hd]:Fd,[kd]:Gd,[qd]:Vd,[Xd]:Ks};function LR(o,n){function a(){let k=!1;const At=new sn;let Dt=null;const Vt=new sn(0,0,0,0);return{setMask:function(yt){Dt!==yt&&!k&&(o.colorMask(yt,yt,yt,yt),Dt=yt)},setLocked:function(yt){k=yt},setClear:function(yt,_t,Wt,ue,Ve){Ve===!0&&(yt*=ue,_t*=ue,Wt*=ue),At.set(yt,_t,Wt,ue),Vt.equals(At)===!1&&(o.clearColor(yt,_t,Wt,ue),Vt.copy(At))},reset:function(){k=!1,Dt=null,Vt.set(-1,0,0,0)}}}function s(){let k=!1,At=!1,Dt=null,Vt=null,yt=null;return{setReversed:function(_t){if(At!==_t){const Wt=n.get("EXT_clip_control");_t?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),At=_t;const ue=yt;yt=null,this.setClear(ue)}},getReversed:function(){return At},setTest:function(_t){_t?ot(o.DEPTH_TEST):Mt(o.DEPTH_TEST)},setMask:function(_t){Dt!==_t&&!k&&(o.depthMask(_t),Dt=_t)},setFunc:function(_t){if(At&&(_t=NR[_t]),Vt!==_t){switch(_t){case Fd:o.depthFunc(o.NEVER);break;case Hd:o.depthFunc(o.ALWAYS);break;case Gd:o.depthFunc(o.LESS);break;case Ks:o.depthFunc(o.LEQUAL);break;case Vd:o.depthFunc(o.EQUAL);break;case Xd:o.depthFunc(o.GEQUAL);break;case kd:o.depthFunc(o.GREATER);break;case qd:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Vt=_t}},setLocked:function(_t){k=_t},setClear:function(_t){yt!==_t&&(At&&(_t=1-_t),o.clearDepth(_t),yt=_t)},reset:function(){k=!1,Dt=null,Vt=null,yt=null,At=!1}}}function u(){let k=!1,At=null,Dt=null,Vt=null,yt=null,_t=null,Wt=null,ue=null,Ve=null;return{setTest:function(Me){k||(Me?ot(o.STENCIL_TEST):Mt(o.STENCIL_TEST))},setMask:function(Me){At!==Me&&!k&&(o.stencilMask(Me),At=Me)},setFunc:function(Me,$e,pn){(Dt!==Me||Vt!==$e||yt!==pn)&&(o.stencilFunc(Me,$e,pn),Dt=Me,Vt=$e,yt=pn)},setOp:function(Me,$e,pn){(_t!==Me||Wt!==$e||ue!==pn)&&(o.stencilOp(Me,$e,pn),_t=Me,Wt=$e,ue=pn)},setLocked:function(Me){k=Me},setClear:function(Me){Ve!==Me&&(o.clearStencil(Me),Ve=Me)},reset:function(){k=!1,At=null,Dt=null,Vt=null,yt=null,_t=null,Wt=null,ue=null,Ve=null}}}const f=new a,h=new s,d=new u,_=new WeakMap,m=new WeakMap;let x={},p={},S=new WeakMap,M=[],b=null,R=!1,y=null,v=null,z=null,O=null,D=null,H=null,I=null,L=new Ue(0,0,0),U=0,A=!1,C=null,G=null,Y=null,F=null,st=null;const at=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,it=0;const K=o.getParameter(o.VERSION);K.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(K)[1]),q=it>=1):K.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),q=it>=2);let vt=null,St={};const Ot=o.getParameter(o.SCISSOR_BOX),ne=o.getParameter(o.VIEWPORT),ye=new sn().fromArray(Ot),V=new sn().fromArray(ne);function ht(k,At,Dt,Vt){const yt=new Uint8Array(4),_t=o.createTexture();o.bindTexture(k,_t),o.texParameteri(k,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(k,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Wt=0;Wt<Dt;Wt++)k===o.TEXTURE_3D||k===o.TEXTURE_2D_ARRAY?o.texImage3D(At,0,o.RGBA,1,1,Vt,0,o.RGBA,o.UNSIGNED_BYTE,yt):o.texImage2D(At+Wt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,yt);return _t}const tt={};tt[o.TEXTURE_2D]=ht(o.TEXTURE_2D,o.TEXTURE_2D,1),tt[o.TEXTURE_CUBE_MAP]=ht(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[o.TEXTURE_2D_ARRAY]=ht(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),tt[o.TEXTURE_3D]=ht(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ot(o.DEPTH_TEST),h.setFunc(Ks),Qt(!1),Lt(i0),ot(o.CULL_FACE),Ge(ar);function ot(k){x[k]!==!0&&(o.enable(k),x[k]=!0)}function Mt(k){x[k]!==!1&&(o.disable(k),x[k]=!1)}function Nt(k,At){return p[k]!==At?(o.bindFramebuffer(k,At),p[k]=At,k===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=At),k===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=At),!0):!1}function Rt(k,At){let Dt=M,Vt=!1;if(k){Dt=S.get(At),Dt===void 0&&(Dt=[],S.set(At,Dt));const yt=k.textures;if(Dt.length!==yt.length||Dt[0]!==o.COLOR_ATTACHMENT0){for(let _t=0,Wt=yt.length;_t<Wt;_t++)Dt[_t]=o.COLOR_ATTACHMENT0+_t;Dt.length=yt.length,Vt=!0}}else Dt[0]!==o.BACK&&(Dt[0]=o.BACK,Vt=!0);Vt&&o.drawBuffers(Dt)}function Et(k){return b!==k?(o.useProgram(k),b=k,!0):!1}const Yt={[Gr]:o.FUNC_ADD,[VM]:o.FUNC_SUBTRACT,[XM]:o.FUNC_REVERSE_SUBTRACT};Yt[kM]=o.MIN,Yt[qM]=o.MAX;const B={[YM]:o.ZERO,[WM]:o.ONE,[jM]:o.SRC_COLOR,[Id]:o.SRC_ALPHA,[tE]:o.SRC_ALPHA_SATURATE,[JM]:o.DST_COLOR,[KM]:o.DST_ALPHA,[ZM]:o.ONE_MINUS_SRC_COLOR,[Bd]:o.ONE_MINUS_SRC_ALPHA,[$M]:o.ONE_MINUS_DST_COLOR,[QM]:o.ONE_MINUS_DST_ALPHA,[eE]:o.CONSTANT_COLOR,[nE]:o.ONE_MINUS_CONSTANT_COLOR,[iE]:o.CONSTANT_ALPHA,[aE]:o.ONE_MINUS_CONSTANT_ALPHA};function Ge(k,At,Dt,Vt,yt,_t,Wt,ue,Ve,Me){if(k===ar){R===!0&&(Mt(o.BLEND),R=!1);return}if(R===!1&&(ot(o.BLEND),R=!0),k!==GM){if(k!==y||Me!==A){if((v!==Gr||D!==Gr)&&(o.blendEquation(o.FUNC_ADD),v=Gr,D=Gr),Me)switch(k){case js:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case rl:o.blendFunc(o.ONE,o.ONE);break;case a0:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case r0:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case js:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case rl:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case a0:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case r0:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}z=null,O=null,H=null,I=null,L.set(0,0,0),U=0,y=k,A=Me}return}yt=yt||At,_t=_t||Dt,Wt=Wt||Vt,(At!==v||yt!==D)&&(o.blendEquationSeparate(Yt[At],Yt[yt]),v=At,D=yt),(Dt!==z||Vt!==O||_t!==H||Wt!==I)&&(o.blendFuncSeparate(B[Dt],B[Vt],B[_t],B[Wt]),z=Dt,O=Vt,H=_t,I=Wt),(ue.equals(L)===!1||Ve!==U)&&(o.blendColor(ue.r,ue.g,ue.b,Ve),L.copy(ue),U=Ve),y=k,A=!1}function se(k,At){k.side===va?Mt(o.CULL_FACE):ot(o.CULL_FACE);let Dt=k.side===jn;At&&(Dt=!Dt),Qt(Dt),k.blending===js&&k.transparent===!1?Ge(ar):Ge(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),h.setFunc(k.depthFunc),h.setTest(k.depthTest),h.setMask(k.depthWrite),f.setMask(k.colorWrite);const Vt=k.stencilWrite;d.setTest(Vt),Vt&&(d.setMask(k.stencilWriteMask),d.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),d.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ht(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ot(o.SAMPLE_ALPHA_TO_COVERAGE):Mt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(k){C!==k&&(k?o.frontFace(o.CW):o.frontFace(o.CCW),C=k)}function Lt(k){k!==BM?(ot(o.CULL_FACE),k!==G&&(k===i0?o.cullFace(o.BACK):k===FM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Mt(o.CULL_FACE),G=k}function ae(k){k!==Y&&(q&&o.lineWidth(k),Y=k)}function Ht(k,At,Dt){k?(ot(o.POLYGON_OFFSET_FILL),(F!==At||st!==Dt)&&(o.polygonOffset(At,Dt),F=At,st=Dt)):Mt(o.POLYGON_OFFSET_FILL)}function oe(k){k?ot(o.SCISSOR_TEST):Mt(o.SCISSOR_TEST)}function qe(k){k===void 0&&(k=o.TEXTURE0+at-1),vt!==k&&(o.activeTexture(k),vt=k)}function We(k,At,Dt){Dt===void 0&&(vt===null?Dt=o.TEXTURE0+at-1:Dt=vt);let Vt=St[Dt];Vt===void 0&&(Vt={type:void 0,texture:void 0},St[Dt]=Vt),(Vt.type!==k||Vt.texture!==At)&&(vt!==Dt&&(o.activeTexture(Dt),vt=Dt),o.bindTexture(k,At||tt[k]),Vt.type=k,Vt.texture=At)}function N(){const k=St[vt];k!==void 0&&k.type!==void 0&&(o.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function T(){try{o.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function nt(){try{o.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function mt(){try{o.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xt(){try{o.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{o.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Xt(){try{o.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ct(){try{o.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function jt(){try{o.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Kt(){try{o.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function bt(){try{o.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pt(k){ye.equals(k)===!1&&(o.scissor(k.x,k.y,k.z,k.w),ye.copy(k))}function ie(k){V.equals(k)===!1&&(o.viewport(k.x,k.y,k.z,k.w),V.copy(k))}function Zt(k,At){let Dt=m.get(At);Dt===void 0&&(Dt=new WeakMap,m.set(At,Dt));let Vt=Dt.get(k);Vt===void 0&&(Vt=o.getUniformBlockIndex(At,k.name),Dt.set(k,Vt))}function zt(k,At){const Vt=m.get(At).get(k);_.get(At)!==Vt&&(o.uniformBlockBinding(At,Vt,k.__bindingPointIndex),_.set(At,Vt))}function ce(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),x={},vt=null,St={},p={},S=new WeakMap,M=[],b=null,R=!1,y=null,v=null,z=null,O=null,D=null,H=null,I=null,L=new Ue(0,0,0),U=0,A=!1,C=null,G=null,Y=null,F=null,st=null,ye.set(0,0,o.canvas.width,o.canvas.height),V.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:ot,disable:Mt,bindFramebuffer:Nt,drawBuffers:Rt,useProgram:Et,setBlending:Ge,setMaterial:se,setFlipSided:Qt,setCullFace:Lt,setLineWidth:ae,setPolygonOffset:Ht,setScissorTest:oe,activeTexture:qe,bindTexture:We,unbindTexture:N,compressedTexImage2D:T,compressedTexImage3D:nt,texImage2D:Kt,texImage3D:bt,updateUBOMapping:Zt,uniformBlockBinding:zt,texStorage2D:Ct,texStorage3D:jt,texSubImage2D:mt,texSubImage3D:xt,compressedTexSubImage2D:dt,compressedTexSubImage3D:Xt,scissor:Pt,viewport:ie,reset:ce}}function OR(o,n,a,s,u,f,h){const d=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,_=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new He,x=new WeakMap;let p;const S=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(N,T){return M?new OffscreenCanvas(N,T):Sc("canvas")}function R(N,T,nt){let mt=1;const xt=We(N);if((xt.width>nt||xt.height>nt)&&(mt=nt/Math.max(xt.width,xt.height)),mt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const dt=Math.floor(mt*xt.width),Xt=Math.floor(mt*xt.height);p===void 0&&(p=b(dt,Xt));const Ct=T?b(dt,Xt):p;return Ct.width=dt,Ct.height=Xt,Ct.getContext("2d").drawImage(N,0,0,dt,Xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+dt+"x"+Xt+")."),Ct}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),N;return N}function y(N){return N.generateMipmaps}function v(N){o.generateMipmap(N)}function z(N){return N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?o.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(N,T,nt,mt,xt=!1){if(N!==null){if(o[N]!==void 0)return o[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let dt=T;if(T===o.RED&&(nt===o.FLOAT&&(dt=o.R32F),nt===o.HALF_FLOAT&&(dt=o.R16F),nt===o.UNSIGNED_BYTE&&(dt=o.R8)),T===o.RED_INTEGER&&(nt===o.UNSIGNED_BYTE&&(dt=o.R8UI),nt===o.UNSIGNED_SHORT&&(dt=o.R16UI),nt===o.UNSIGNED_INT&&(dt=o.R32UI),nt===o.BYTE&&(dt=o.R8I),nt===o.SHORT&&(dt=o.R16I),nt===o.INT&&(dt=o.R32I)),T===o.RG&&(nt===o.FLOAT&&(dt=o.RG32F),nt===o.HALF_FLOAT&&(dt=o.RG16F),nt===o.UNSIGNED_BYTE&&(dt=o.RG8)),T===o.RG_INTEGER&&(nt===o.UNSIGNED_BYTE&&(dt=o.RG8UI),nt===o.UNSIGNED_SHORT&&(dt=o.RG16UI),nt===o.UNSIGNED_INT&&(dt=o.RG32UI),nt===o.BYTE&&(dt=o.RG8I),nt===o.SHORT&&(dt=o.RG16I),nt===o.INT&&(dt=o.RG32I)),T===o.RGB_INTEGER&&(nt===o.UNSIGNED_BYTE&&(dt=o.RGB8UI),nt===o.UNSIGNED_SHORT&&(dt=o.RGB16UI),nt===o.UNSIGNED_INT&&(dt=o.RGB32UI),nt===o.BYTE&&(dt=o.RGB8I),nt===o.SHORT&&(dt=o.RGB16I),nt===o.INT&&(dt=o.RGB32I)),T===o.RGBA_INTEGER&&(nt===o.UNSIGNED_BYTE&&(dt=o.RGBA8UI),nt===o.UNSIGNED_SHORT&&(dt=o.RGBA16UI),nt===o.UNSIGNED_INT&&(dt=o.RGBA32UI),nt===o.BYTE&&(dt=o.RGBA8I),nt===o.SHORT&&(dt=o.RGBA16I),nt===o.INT&&(dt=o.RGBA32I)),T===o.RGB&&(nt===o.UNSIGNED_INT_5_9_9_9_REV&&(dt=o.RGB9_E5),nt===o.UNSIGNED_INT_10F_11F_11F_REV&&(dt=o.R11F_G11F_B10F)),T===o.RGBA){const Xt=xt?vc:De.getTransfer(mt);nt===o.FLOAT&&(dt=o.RGBA32F),nt===o.HALF_FLOAT&&(dt=o.RGBA16F),nt===o.UNSIGNED_BYTE&&(dt=Xt===ke?o.SRGB8_ALPHA8:o.RGBA8),nt===o.UNSIGNED_SHORT_4_4_4_4&&(dt=o.RGBA4),nt===o.UNSIGNED_SHORT_5_5_5_1&&(dt=o.RGB5_A1)}return(dt===o.R16F||dt===o.R32F||dt===o.RG16F||dt===o.RG32F||dt===o.RGBA16F||dt===o.RGBA32F)&&n.get("EXT_color_buffer_float"),dt}function D(N,T){let nt;return N?T===null||T===qr||T===ol?nt=o.DEPTH24_STENCIL8:T===xa?nt=o.DEPTH32F_STENCIL8:T===sl&&(nt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===qr||T===ol?nt=o.DEPTH_COMPONENT24:T===xa?nt=o.DEPTH_COMPONENT32F:T===sl&&(nt=o.DEPTH_COMPONENT16),nt}function H(N,T){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ni&&N.minFilter!==Yi?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function I(N){const T=N.target;T.removeEventListener("dispose",I),U(T),T.isVideoTexture&&x.delete(T)}function L(N){const T=N.target;T.removeEventListener("dispose",L),C(T)}function U(N){const T=s.get(N);if(T.__webglInit===void 0)return;const nt=N.source,mt=S.get(nt);if(mt){const xt=mt[T.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&A(N),Object.keys(mt).length===0&&S.delete(nt)}s.remove(N)}function A(N){const T=s.get(N);o.deleteTexture(T.__webglTexture);const nt=N.source,mt=S.get(nt);delete mt[T.__cacheKey],h.memory.textures--}function C(N){const T=s.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),s.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(T.__webglFramebuffer[mt]))for(let xt=0;xt<T.__webglFramebuffer[mt].length;xt++)o.deleteFramebuffer(T.__webglFramebuffer[mt][xt]);else o.deleteFramebuffer(T.__webglFramebuffer[mt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[mt])}else{if(Array.isArray(T.__webglFramebuffer))for(let mt=0;mt<T.__webglFramebuffer.length;mt++)o.deleteFramebuffer(T.__webglFramebuffer[mt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let mt=0;mt<T.__webglColorRenderbuffer.length;mt++)T.__webglColorRenderbuffer[mt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[mt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const nt=N.textures;for(let mt=0,xt=nt.length;mt<xt;mt++){const dt=s.get(nt[mt]);dt.__webglTexture&&(o.deleteTexture(dt.__webglTexture),h.memory.textures--),s.remove(nt[mt])}s.remove(N)}let G=0;function Y(){G=0}function F(){const N=G;return N>=u.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+u.maxTextures),G+=1,N}function st(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function at(N,T){const nt=s.get(N);if(N.isVideoTexture&&oe(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&nt.__version!==N.version){const mt=N.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(nt,N,T);return}}else N.isExternalTexture&&(nt.__webglTexture=N.sourceTexture?N.sourceTexture:null);a.bindTexture(o.TEXTURE_2D,nt.__webglTexture,o.TEXTURE0+T)}function q(N,T){const nt=s.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&nt.__version!==N.version){tt(nt,N,T);return}a.bindTexture(o.TEXTURE_2D_ARRAY,nt.__webglTexture,o.TEXTURE0+T)}function it(N,T){const nt=s.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&nt.__version!==N.version){tt(nt,N,T);return}a.bindTexture(o.TEXTURE_3D,nt.__webglTexture,o.TEXTURE0+T)}function K(N,T){const nt=s.get(N);if(N.version>0&&nt.__version!==N.version){ot(nt,N,T);return}a.bindTexture(o.TEXTURE_CUBE_MAP,nt.__webglTexture,o.TEXTURE0+T)}const vt={[jd]:o.REPEAT,[Xr]:o.CLAMP_TO_EDGE,[Zd]:o.MIRRORED_REPEAT},St={[Ni]:o.NEAREST,[pE]:o.NEAREST_MIPMAP_NEAREST,[Gu]:o.NEAREST_MIPMAP_LINEAR,[Yi]:o.LINEAR,[ad]:o.LINEAR_MIPMAP_NEAREST,[kr]:o.LINEAR_MIPMAP_LINEAR},Ot={[xE]:o.NEVER,[bE]:o.ALWAYS,[SE]:o.LESS,[Mx]:o.LEQUAL,[yE]:o.EQUAL,[TE]:o.GEQUAL,[ME]:o.GREATER,[EE]:o.NOTEQUAL};function ne(N,T){if(T.type===xa&&n.has("OES_texture_float_linear")===!1&&(T.magFilter===Yi||T.magFilter===ad||T.magFilter===Gu||T.magFilter===kr||T.minFilter===Yi||T.minFilter===ad||T.minFilter===Gu||T.minFilter===kr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(N,o.TEXTURE_WRAP_S,vt[T.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,vt[T.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,vt[T.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,St[T.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,St[T.minFilter]),T.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,Ot[T.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ni||T.minFilter!==Gu&&T.minFilter!==kr||T.type===xa&&n.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const nt=n.get("EXT_texture_filter_anisotropic");o.texParameterf(N,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,u.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function ye(N,T){let nt=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",I));const mt=T.source;let xt=S.get(mt);xt===void 0&&(xt={},S.set(mt,xt));const dt=st(T);if(dt!==N.__cacheKey){xt[dt]===void 0&&(xt[dt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,nt=!0),xt[dt].usedTimes++;const Xt=xt[N.__cacheKey];Xt!==void 0&&(xt[N.__cacheKey].usedTimes--,Xt.usedTimes===0&&A(T)),N.__cacheKey=dt,N.__webglTexture=xt[dt].texture}return nt}function V(N,T,nt){return Math.floor(Math.floor(N/nt)/T)}function ht(N,T,nt,mt){const dt=N.updateRanges;if(dt.length===0)a.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,nt,mt,T.data);else{dt.sort((bt,Pt)=>bt.start-Pt.start);let Xt=0;for(let bt=1;bt<dt.length;bt++){const Pt=dt[Xt],ie=dt[bt],Zt=Pt.start+Pt.count,zt=V(ie.start,T.width,4),ce=V(Pt.start,T.width,4);ie.start<=Zt+1&&zt===ce&&V(ie.start+ie.count-1,T.width,4)===zt?Pt.count=Math.max(Pt.count,ie.start+ie.count-Pt.start):(++Xt,dt[Xt]=ie)}dt.length=Xt+1;const Ct=o.getParameter(o.UNPACK_ROW_LENGTH),jt=o.getParameter(o.UNPACK_SKIP_PIXELS),Kt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let bt=0,Pt=dt.length;bt<Pt;bt++){const ie=dt[bt],Zt=Math.floor(ie.start/4),zt=Math.ceil(ie.count/4),ce=Zt%T.width,k=Math.floor(Zt/T.width),At=zt,Dt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,ce),o.pixelStorei(o.UNPACK_SKIP_ROWS,k),a.texSubImage2D(o.TEXTURE_2D,0,ce,k,At,Dt,nt,mt,T.data)}N.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Ct),o.pixelStorei(o.UNPACK_SKIP_PIXELS,jt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Kt)}}function tt(N,T,nt){let mt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(mt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(mt=o.TEXTURE_3D);const xt=ye(N,T),dt=T.source;a.bindTexture(mt,N.__webglTexture,o.TEXTURE0+nt);const Xt=s.get(dt);if(dt.version!==Xt.__version||xt===!0){a.activeTexture(o.TEXTURE0+nt);const Ct=De.getPrimaries(De.workingColorSpace),jt=T.colorSpace===ir?null:De.getPrimaries(T.colorSpace),Kt=T.colorSpace===ir||Ct===jt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let bt=R(T.image,!1,u.maxTextureSize);bt=qe(T,bt);const Pt=f.convert(T.format,T.colorSpace),ie=f.convert(T.type);let Zt=O(T.internalFormat,Pt,ie,T.colorSpace,T.isVideoTexture);ne(mt,T);let zt;const ce=T.mipmaps,k=T.isVideoTexture!==!0,At=Xt.__version===void 0||xt===!0,Dt=dt.dataReady,Vt=H(T,bt);if(T.isDepthTexture)Zt=D(T.format===ul,T.type),At&&(k?a.texStorage2D(o.TEXTURE_2D,1,Zt,bt.width,bt.height):a.texImage2D(o.TEXTURE_2D,0,Zt,bt.width,bt.height,0,Pt,ie,null));else if(T.isDataTexture)if(ce.length>0){k&&At&&a.texStorage2D(o.TEXTURE_2D,Vt,Zt,ce[0].width,ce[0].height);for(let yt=0,_t=ce.length;yt<_t;yt++)zt=ce[yt],k?Dt&&a.texSubImage2D(o.TEXTURE_2D,yt,0,0,zt.width,zt.height,Pt,ie,zt.data):a.texImage2D(o.TEXTURE_2D,yt,Zt,zt.width,zt.height,0,Pt,ie,zt.data);T.generateMipmaps=!1}else k?(At&&a.texStorage2D(o.TEXTURE_2D,Vt,Zt,bt.width,bt.height),Dt&&ht(T,bt,Pt,ie)):a.texImage2D(o.TEXTURE_2D,0,Zt,bt.width,bt.height,0,Pt,ie,bt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){k&&At&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Vt,Zt,ce[0].width,ce[0].height,bt.depth);for(let yt=0,_t=ce.length;yt<_t;yt++)if(zt=ce[yt],T.format!==Ui)if(Pt!==null)if(k){if(Dt)if(T.layerUpdates.size>0){const Wt=U0(zt.width,zt.height,T.format,T.type);for(const ue of T.layerUpdates){const Ve=zt.data.subarray(ue*Wt/zt.data.BYTES_PER_ELEMENT,(ue+1)*Wt/zt.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,yt,0,0,ue,zt.width,zt.height,1,Pt,Ve)}T.clearLayerUpdates()}else a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,yt,0,0,0,zt.width,zt.height,bt.depth,Pt,zt.data)}else a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,yt,Zt,zt.width,zt.height,bt.depth,0,zt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?Dt&&a.texSubImage3D(o.TEXTURE_2D_ARRAY,yt,0,0,0,zt.width,zt.height,bt.depth,Pt,ie,zt.data):a.texImage3D(o.TEXTURE_2D_ARRAY,yt,Zt,zt.width,zt.height,bt.depth,0,Pt,ie,zt.data)}else{k&&At&&a.texStorage2D(o.TEXTURE_2D,Vt,Zt,ce[0].width,ce[0].height);for(let yt=0,_t=ce.length;yt<_t;yt++)zt=ce[yt],T.format!==Ui?Pt!==null?k?Dt&&a.compressedTexSubImage2D(o.TEXTURE_2D,yt,0,0,zt.width,zt.height,Pt,zt.data):a.compressedTexImage2D(o.TEXTURE_2D,yt,Zt,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?Dt&&a.texSubImage2D(o.TEXTURE_2D,yt,0,0,zt.width,zt.height,Pt,ie,zt.data):a.texImage2D(o.TEXTURE_2D,yt,Zt,zt.width,zt.height,0,Pt,ie,zt.data)}else if(T.isDataArrayTexture)if(k){if(At&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Vt,Zt,bt.width,bt.height,bt.depth),Dt)if(T.layerUpdates.size>0){const yt=U0(bt.width,bt.height,T.format,T.type);for(const _t of T.layerUpdates){const Wt=bt.data.subarray(_t*yt/bt.data.BYTES_PER_ELEMENT,(_t+1)*yt/bt.data.BYTES_PER_ELEMENT);a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,_t,bt.width,bt.height,1,Pt,ie,Wt)}T.clearLayerUpdates()}else a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Pt,ie,bt.data)}else a.texImage3D(o.TEXTURE_2D_ARRAY,0,Zt,bt.width,bt.height,bt.depth,0,Pt,ie,bt.data);else if(T.isData3DTexture)k?(At&&a.texStorage3D(o.TEXTURE_3D,Vt,Zt,bt.width,bt.height,bt.depth),Dt&&a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Pt,ie,bt.data)):a.texImage3D(o.TEXTURE_3D,0,Zt,bt.width,bt.height,bt.depth,0,Pt,ie,bt.data);else if(T.isFramebufferTexture){if(At)if(k)a.texStorage2D(o.TEXTURE_2D,Vt,Zt,bt.width,bt.height);else{let yt=bt.width,_t=bt.height;for(let Wt=0;Wt<Vt;Wt++)a.texImage2D(o.TEXTURE_2D,Wt,Zt,yt,_t,0,Pt,ie,null),yt>>=1,_t>>=1}}else if(ce.length>0){if(k&&At){const yt=We(ce[0]);a.texStorage2D(o.TEXTURE_2D,Vt,Zt,yt.width,yt.height)}for(let yt=0,_t=ce.length;yt<_t;yt++)zt=ce[yt],k?Dt&&a.texSubImage2D(o.TEXTURE_2D,yt,0,0,Pt,ie,zt):a.texImage2D(o.TEXTURE_2D,yt,Zt,Pt,ie,zt);T.generateMipmaps=!1}else if(k){if(At){const yt=We(bt);a.texStorage2D(o.TEXTURE_2D,Vt,Zt,yt.width,yt.height)}Dt&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,Pt,ie,bt)}else a.texImage2D(o.TEXTURE_2D,0,Zt,Pt,ie,bt);y(T)&&v(mt),Xt.__version=dt.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function ot(N,T,nt){if(T.image.length!==6)return;const mt=ye(N,T),xt=T.source;a.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+nt);const dt=s.get(xt);if(xt.version!==dt.__version||mt===!0){a.activeTexture(o.TEXTURE0+nt);const Xt=De.getPrimaries(De.workingColorSpace),Ct=T.colorSpace===ir?null:De.getPrimaries(T.colorSpace),jt=T.colorSpace===ir||Xt===Ct?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);const Kt=T.isCompressedTexture||T.image[0].isCompressedTexture,bt=T.image[0]&&T.image[0].isDataTexture,Pt=[];for(let _t=0;_t<6;_t++)!Kt&&!bt?Pt[_t]=R(T.image[_t],!0,u.maxCubemapSize):Pt[_t]=bt?T.image[_t].image:T.image[_t],Pt[_t]=qe(T,Pt[_t]);const ie=Pt[0],Zt=f.convert(T.format,T.colorSpace),zt=f.convert(T.type),ce=O(T.internalFormat,Zt,zt,T.colorSpace),k=T.isVideoTexture!==!0,At=dt.__version===void 0||mt===!0,Dt=xt.dataReady;let Vt=H(T,ie);ne(o.TEXTURE_CUBE_MAP,T);let yt;if(Kt){k&&At&&a.texStorage2D(o.TEXTURE_CUBE_MAP,Vt,ce,ie.width,ie.height);for(let _t=0;_t<6;_t++){yt=Pt[_t].mipmaps;for(let Wt=0;Wt<yt.length;Wt++){const ue=yt[Wt];T.format!==Ui?Zt!==null?k?Dt&&a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Wt,0,0,ue.width,ue.height,Zt,ue.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Wt,ce,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?Dt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Wt,0,0,ue.width,ue.height,Zt,zt,ue.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Wt,ce,ue.width,ue.height,0,Zt,zt,ue.data)}}}else{if(yt=T.mipmaps,k&&At){yt.length>0&&Vt++;const _t=We(Pt[0]);a.texStorage2D(o.TEXTURE_CUBE_MAP,Vt,ce,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(bt){k?Dt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Pt[_t].width,Pt[_t].height,Zt,zt,Pt[_t].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ce,Pt[_t].width,Pt[_t].height,0,Zt,zt,Pt[_t].data);for(let Wt=0;Wt<yt.length;Wt++){const Ve=yt[Wt].image[_t].image;k?Dt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Wt+1,0,0,Ve.width,Ve.height,Zt,zt,Ve.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Wt+1,ce,Ve.width,Ve.height,0,Zt,zt,Ve.data)}}else{k?Dt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Zt,zt,Pt[_t]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ce,Zt,zt,Pt[_t]);for(let Wt=0;Wt<yt.length;Wt++){const ue=yt[Wt];k?Dt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Wt+1,0,0,Zt,zt,ue.image[_t]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Wt+1,ce,Zt,zt,ue.image[_t])}}}y(T)&&v(o.TEXTURE_CUBE_MAP),dt.__version=xt.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Mt(N,T,nt,mt,xt,dt){const Xt=f.convert(nt.format,nt.colorSpace),Ct=f.convert(nt.type),jt=O(nt.internalFormat,Xt,Ct,nt.colorSpace),Kt=s.get(T),bt=s.get(nt);if(bt.__renderTarget=T,!Kt.__hasExternalTextures){const Pt=Math.max(1,T.width>>dt),ie=Math.max(1,T.height>>dt);xt===o.TEXTURE_3D||xt===o.TEXTURE_2D_ARRAY?a.texImage3D(xt,dt,jt,Pt,ie,T.depth,0,Xt,Ct,null):a.texImage2D(xt,dt,jt,Pt,ie,0,Xt,Ct,null)}a.bindFramebuffer(o.FRAMEBUFFER,N),Ht(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,mt,xt,bt.__webglTexture,0,ae(T)):(xt===o.TEXTURE_2D||xt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,mt,xt,bt.__webglTexture,dt),a.bindFramebuffer(o.FRAMEBUFFER,null)}function Nt(N,T,nt){if(o.bindRenderbuffer(o.RENDERBUFFER,N),T.depthBuffer){const mt=T.depthTexture,xt=mt&&mt.isDepthTexture?mt.type:null,dt=D(T.stencilBuffer,xt),Xt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ct=ae(T);Ht(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ct,dt,T.width,T.height):nt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ct,dt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,dt,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Xt,o.RENDERBUFFER,N)}else{const mt=T.textures;for(let xt=0;xt<mt.length;xt++){const dt=mt[xt],Xt=f.convert(dt.format,dt.colorSpace),Ct=f.convert(dt.type),jt=O(dt.internalFormat,Xt,Ct,dt.colorSpace),Kt=ae(T);nt&&Ht(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Kt,jt,T.width,T.height):Ht(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Kt,jt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,jt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Rt(N,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(o.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const mt=s.get(T.depthTexture);mt.__renderTarget=T,(!mt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),at(T.depthTexture,0);const xt=mt.__webglTexture,dt=ae(T);if(T.depthTexture.format===ll)Ht(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,xt,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,xt,0);else if(T.depthTexture.format===ul)Ht(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,xt,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function Et(N){const T=s.get(N),nt=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const mt=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),mt){const xt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,mt.removeEventListener("dispose",xt)};mt.addEventListener("dispose",xt),T.__depthDisposeCallback=xt}T.__boundDepthTexture=mt}if(N.depthTexture&&!T.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");const mt=N.texture.mipmaps;mt&&mt.length>0?Rt(T.__webglFramebuffer[0],N):Rt(T.__webglFramebuffer,N)}else if(nt){T.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[mt]),T.__webglDepthbuffer[mt]===void 0)T.__webglDepthbuffer[mt]=o.createRenderbuffer(),Nt(T.__webglDepthbuffer[mt],N,!1);else{const xt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer[mt];o.bindRenderbuffer(o.RENDERBUFFER,dt),o.framebufferRenderbuffer(o.FRAMEBUFFER,xt,o.RENDERBUFFER,dt)}}else{const mt=N.texture.mipmaps;if(mt&&mt.length>0?a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),Nt(T.__webglDepthbuffer,N,!1);else{const xt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,dt),o.framebufferRenderbuffer(o.FRAMEBUFFER,xt,o.RENDERBUFFER,dt)}}a.bindFramebuffer(o.FRAMEBUFFER,null)}function Yt(N,T,nt){const mt=s.get(N);T!==void 0&&Mt(mt.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),nt!==void 0&&Et(N)}function B(N){const T=N.texture,nt=s.get(N),mt=s.get(T);N.addEventListener("dispose",L);const xt=N.textures,dt=N.isWebGLCubeRenderTarget===!0,Xt=xt.length>1;if(Xt||(mt.__webglTexture===void 0&&(mt.__webglTexture=o.createTexture()),mt.__version=T.version,h.memory.textures++),dt){nt.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(T.mipmaps&&T.mipmaps.length>0){nt.__webglFramebuffer[Ct]=[];for(let jt=0;jt<T.mipmaps.length;jt++)nt.__webglFramebuffer[Ct][jt]=o.createFramebuffer()}else nt.__webglFramebuffer[Ct]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){nt.__webglFramebuffer=[];for(let Ct=0;Ct<T.mipmaps.length;Ct++)nt.__webglFramebuffer[Ct]=o.createFramebuffer()}else nt.__webglFramebuffer=o.createFramebuffer();if(Xt)for(let Ct=0,jt=xt.length;Ct<jt;Ct++){const Kt=s.get(xt[Ct]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=o.createTexture(),h.memory.textures++)}if(N.samples>0&&Ht(N)===!1){nt.__webglMultisampledFramebuffer=o.createFramebuffer(),nt.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let Ct=0;Ct<xt.length;Ct++){const jt=xt[Ct];nt.__webglColorRenderbuffer[Ct]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,nt.__webglColorRenderbuffer[Ct]);const Kt=f.convert(jt.format,jt.colorSpace),bt=f.convert(jt.type),Pt=O(jt.internalFormat,Kt,bt,jt.colorSpace,N.isXRRenderTarget===!0),ie=ae(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,ie,Pt,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ct,o.RENDERBUFFER,nt.__webglColorRenderbuffer[Ct])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&(nt.__webglDepthRenderbuffer=o.createRenderbuffer(),Nt(nt.__webglDepthRenderbuffer,N,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(dt){a.bindTexture(o.TEXTURE_CUBE_MAP,mt.__webglTexture),ne(o.TEXTURE_CUBE_MAP,T);for(let Ct=0;Ct<6;Ct++)if(T.mipmaps&&T.mipmaps.length>0)for(let jt=0;jt<T.mipmaps.length;jt++)Mt(nt.__webglFramebuffer[Ct][jt],N,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,jt);else Mt(nt.__webglFramebuffer[Ct],N,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);y(T)&&v(o.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(Xt){for(let Ct=0,jt=xt.length;Ct<jt;Ct++){const Kt=xt[Ct],bt=s.get(Kt);let Pt=o.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Pt=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Pt,bt.__webglTexture),ne(Pt,Kt),Mt(nt.__webglFramebuffer,N,Kt,o.COLOR_ATTACHMENT0+Ct,Pt,0),y(Kt)&&v(Pt)}a.unbindTexture()}else{let Ct=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ct=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Ct,mt.__webglTexture),ne(Ct,T),T.mipmaps&&T.mipmaps.length>0)for(let jt=0;jt<T.mipmaps.length;jt++)Mt(nt.__webglFramebuffer[jt],N,T,o.COLOR_ATTACHMENT0,Ct,jt);else Mt(nt.__webglFramebuffer,N,T,o.COLOR_ATTACHMENT0,Ct,0);y(T)&&v(Ct),a.unbindTexture()}N.depthBuffer&&Et(N)}function Ge(N){const T=N.textures;for(let nt=0,mt=T.length;nt<mt;nt++){const xt=T[nt];if(y(xt)){const dt=z(N),Xt=s.get(xt).__webglTexture;a.bindTexture(dt,Xt),v(dt),a.unbindTexture()}}}const se=[],Qt=[];function Lt(N){if(N.samples>0){if(Ht(N)===!1){const T=N.textures,nt=N.width,mt=N.height;let xt=o.COLOR_BUFFER_BIT;const dt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Xt=s.get(N),Ct=T.length>1;if(Ct)for(let Kt=0;Kt<T.length;Kt++)a.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Kt,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Kt,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer);const jt=N.texture.mipmaps;jt&&jt.length>0?a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer[0]):a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let Kt=0;Kt<T.length;Kt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(xt|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(xt|=o.STENCIL_BUFFER_BIT)),Ct){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Xt.__webglColorRenderbuffer[Kt]);const bt=s.get(T[Kt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,bt,0)}o.blitFramebuffer(0,0,nt,mt,0,0,nt,mt,xt,o.NEAREST),_===!0&&(se.length=0,Qt.length=0,se.push(o.COLOR_ATTACHMENT0+Kt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(se.push(dt),Qt.push(dt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Qt)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,se))}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ct)for(let Kt=0;Kt<T.length;Kt++){a.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Kt,o.RENDERBUFFER,Xt.__webglColorRenderbuffer[Kt]);const bt=s.get(T[Kt]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Kt,o.TEXTURE_2D,bt,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&_){const T=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function ae(N){return Math.min(u.maxSamples,N.samples)}function Ht(N){const T=s.get(N);return N.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function oe(N){const T=h.render.frame;x.get(N)!==T&&(x.set(N,T),N.update())}function qe(N,T){const nt=N.colorSpace,mt=N.format,xt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||nt!==$s&&nt!==ir&&(De.getTransfer(nt)===ke?(mt!==Ui||xt!==ya)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),T}function We(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(m.width=N.naturalWidth||N.width,m.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(m.width=N.displayWidth,m.height=N.displayHeight):(m.width=N.width,m.height=N.height),m}this.allocateTextureUnit=F,this.resetTextureUnits=Y,this.setTexture2D=at,this.setTexture2DArray=q,this.setTexture3D=it,this.setTextureCube=K,this.rebindTextures=Yt,this.setupRenderTarget=B,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Ht}function PR(o,n){function a(s,u=ir){let f;const h=De.getTransfer(u);if(s===ya)return o.UNSIGNED_BYTE;if(s===Up)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Np)return o.UNSIGNED_SHORT_5_5_5_1;if(s===gx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===_x)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===px)return o.BYTE;if(s===mx)return o.SHORT;if(s===sl)return o.UNSIGNED_SHORT;if(s===Dp)return o.INT;if(s===qr)return o.UNSIGNED_INT;if(s===xa)return o.FLOAT;if(s===fl)return o.HALF_FLOAT;if(s===vx)return o.ALPHA;if(s===xx)return o.RGB;if(s===Ui)return o.RGBA;if(s===ll)return o.DEPTH_COMPONENT;if(s===ul)return o.DEPTH_STENCIL;if(s===Sx)return o.RED;if(s===Lp)return o.RED_INTEGER;if(s===yx)return o.RG;if(s===Op)return o.RG_INTEGER;if(s===Pp)return o.RGBA_INTEGER;if(s===dc||s===pc||s===mc||s===gc)if(h===ke)if(f=n.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===dc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===pc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===mc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===gc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=n.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===dc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===pc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===mc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===gc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Kd||s===Qd||s===Jd||s===$d)if(f=n.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===Kd)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Qd)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Jd)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===$d)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===tp||s===ep||s===np)if(f=n.get("WEBGL_compressed_texture_etc"),f!==null){if(s===tp||s===ep)return h===ke?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===np)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===ip||s===ap||s===rp||s===sp||s===op||s===lp||s===up||s===cp||s===fp||s===hp||s===dp||s===pp||s===mp||s===gp)if(f=n.get("WEBGL_compressed_texture_astc"),f!==null){if(s===ip)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===ap)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===rp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===sp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===op)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===lp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===up)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===cp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===fp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===hp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===dp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===pp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===mp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===gp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===_p||s===vp||s===xp)if(f=n.get("EXT_texture_compression_bptc"),f!==null){if(s===_p)return h===ke?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===vp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===xp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Sp||s===yp||s===Mp||s===Ep)if(f=n.get("EXT_texture_compression_rgtc"),f!==null){if(s===Sp)return f.COMPRESSED_RED_RGTC1_EXT;if(s===yp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Mp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Ep)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===ol?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:a}}const zR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,IR=`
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

}`;class BR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,a){if(this.texture===null){const s=new Ix(n.texture);(n.depthNear!==a.depthNear||n.depthFar!==a.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(n){if(this.texture!==null&&this.mesh===null){const a=n.cameras[0].viewport,s=new Zi({vertexShader:zR,fragmentShader:IR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new ji(new _l(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class FR extends eo{constructor(n,a){super();const s=this;let u=null,f=1,h=null,d="local-floor",_=1,m=null,x=null,p=null,S=null,M=null,b=null;const R=typeof XRWebGLBinding<"u",y=new BR,v={},z=a.getContextAttributes();let O=null,D=null;const H=[],I=[],L=new He;let U=null;const A=new xi;A.viewport=new sn;const C=new xi;C.viewport=new sn;const G=[A,C],Y=new sT;let F=null,st=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let ot=H[tt];return ot===void 0&&(ot=new Rd,H[tt]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(tt){let ot=H[tt];return ot===void 0&&(ot=new Rd,H[tt]=ot),ot.getGripSpace()},this.getHand=function(tt){let ot=H[tt];return ot===void 0&&(ot=new Rd,H[tt]=ot),ot.getHandSpace()};function at(tt){const ot=I.indexOf(tt.inputSource);if(ot===-1)return;const Mt=H[ot];Mt!==void 0&&(Mt.update(tt.inputSource,tt.frame,m||h),Mt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function q(){u.removeEventListener("select",at),u.removeEventListener("selectstart",at),u.removeEventListener("selectend",at),u.removeEventListener("squeeze",at),u.removeEventListener("squeezestart",at),u.removeEventListener("squeezeend",at),u.removeEventListener("end",q),u.removeEventListener("inputsourceschange",it);for(let tt=0;tt<H.length;tt++){const ot=I[tt];ot!==null&&(I[tt]=null,H[tt].disconnect(ot))}F=null,st=null,y.reset();for(const tt in v)delete v[tt];n.setRenderTarget(O),M=null,S=null,p=null,u=null,D=null,ht.stop(),s.isPresenting=!1,n.setPixelRatio(U),n.setSize(L.width,L.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){f=tt,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){d=tt,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(tt){m=tt},this.getBaseLayer=function(){return S!==null?S:M},this.getBinding=function(){return p===null&&R&&(p=new XRWebGLBinding(u,a)),p},this.getFrame=function(){return b},this.getSession=function(){return u},this.setSession=async function(tt){if(u=tt,u!==null){if(O=n.getRenderTarget(),u.addEventListener("select",at),u.addEventListener("selectstart",at),u.addEventListener("selectend",at),u.addEventListener("squeeze",at),u.addEventListener("squeezestart",at),u.addEventListener("squeezeend",at),u.addEventListener("end",q),u.addEventListener("inputsourceschange",it),z.xrCompatible!==!0&&await a.makeXRCompatible(),U=n.getPixelRatio(),n.getSize(L),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Nt=null,Rt=null;z.depth&&(Rt=z.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,Mt=z.stencil?ul:ll,Nt=z.stencil?ol:qr);const Et={colorFormat:a.RGBA8,depthFormat:Rt,scaleFactor:f};p=this.getBinding(),S=p.createProjectionLayer(Et),u.updateRenderState({layers:[S]}),n.setPixelRatio(1),n.setSize(S.textureWidth,S.textureHeight,!1),D=new Yr(S.textureWidth,S.textureHeight,{format:Ui,type:ya,depthTexture:new zx(S.textureWidth,S.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:z.stencil,colorSpace:n.outputColorSpace,samples:z.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}else{const Mt={antialias:z.antialias,alpha:!0,depth:z.depth,stencil:z.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(u,a,Mt),u.updateRenderState({baseLayer:M}),n.setPixelRatio(1),n.setSize(M.framebufferWidth,M.framebufferHeight,!1),D=new Yr(M.framebufferWidth,M.framebufferHeight,{format:Ui,type:ya,colorSpace:n.outputColorSpace,stencilBuffer:z.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(_),m=null,h=await u.requestReferenceSpace(d),ht.setContext(u),ht.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function it(tt){for(let ot=0;ot<tt.removed.length;ot++){const Mt=tt.removed[ot],Nt=I.indexOf(Mt);Nt>=0&&(I[Nt]=null,H[Nt].disconnect(Mt))}for(let ot=0;ot<tt.added.length;ot++){const Mt=tt.added[ot];let Nt=I.indexOf(Mt);if(Nt===-1){for(let Et=0;Et<H.length;Et++)if(Et>=I.length){I.push(Mt),Nt=Et;break}else if(I[Et]===null){I[Et]=Mt,Nt=Et;break}if(Nt===-1)break}const Rt=H[Nt];Rt&&Rt.connect(Mt)}}const K=new ut,vt=new ut;function St(tt,ot,Mt){K.setFromMatrixPosition(ot.matrixWorld),vt.setFromMatrixPosition(Mt.matrixWorld);const Nt=K.distanceTo(vt),Rt=ot.projectionMatrix.elements,Et=Mt.projectionMatrix.elements,Yt=Rt[14]/(Rt[10]-1),B=Rt[14]/(Rt[10]+1),Ge=(Rt[9]+1)/Rt[5],se=(Rt[9]-1)/Rt[5],Qt=(Rt[8]-1)/Rt[0],Lt=(Et[8]+1)/Et[0],ae=Yt*Qt,Ht=Yt*Lt,oe=Nt/(-Qt+Lt),qe=oe*-Qt;if(ot.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(qe),tt.translateZ(oe),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),Rt[10]===-1)tt.projectionMatrix.copy(ot.projectionMatrix),tt.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const We=Yt+oe,N=B+oe,T=ae-qe,nt=Ht+(Nt-qe),mt=Ge*B/N*We,xt=se*B/N*We;tt.projectionMatrix.makePerspective(T,nt,mt,xt,We,N),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function Ot(tt,ot){ot===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(ot.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(u===null)return;let ot=tt.near,Mt=tt.far;y.texture!==null&&(y.depthNear>0&&(ot=y.depthNear),y.depthFar>0&&(Mt=y.depthFar)),Y.near=C.near=A.near=ot,Y.far=C.far=A.far=Mt,(F!==Y.near||st!==Y.far)&&(u.updateRenderState({depthNear:Y.near,depthFar:Y.far}),F=Y.near,st=Y.far),Y.layers.mask=tt.layers.mask|6,A.layers.mask=Y.layers.mask&3,C.layers.mask=Y.layers.mask&5;const Nt=tt.parent,Rt=Y.cameras;Ot(Y,Nt);for(let Et=0;Et<Rt.length;Et++)Ot(Rt[Et],Nt);Rt.length===2?St(Y,A,C):Y.projectionMatrix.copy(A.projectionMatrix),ne(tt,Y,Nt)};function ne(tt,ot,Mt){Mt===null?tt.matrix.copy(ot.matrixWorld):(tt.matrix.copy(Mt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(ot.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(ot.projectionMatrix),tt.projectionMatrixInverse.copy(ot.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Tp*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(S===null&&M===null))return _},this.setFoveation=function(tt){_=tt,S!==null&&(S.fixedFoveation=tt),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=tt)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(Y)},this.getCameraTexture=function(tt){return v[tt]};let ye=null;function V(tt,ot){if(x=ot.getViewerPose(m||h),b=ot,x!==null){const Mt=x.views;M!==null&&(n.setRenderTargetFramebuffer(D,M.framebuffer),n.setRenderTarget(D));let Nt=!1;Mt.length!==Y.cameras.length&&(Y.cameras.length=0,Nt=!0);for(let B=0;B<Mt.length;B++){const Ge=Mt[B];let se=null;if(M!==null)se=M.getViewport(Ge);else{const Lt=p.getViewSubImage(S,Ge);se=Lt.viewport,B===0&&(n.setRenderTargetTextures(D,Lt.colorTexture,Lt.depthStencilTexture),n.setRenderTarget(D))}let Qt=G[B];Qt===void 0&&(Qt=new xi,Qt.layers.enable(B),Qt.viewport=new sn,G[B]=Qt),Qt.matrix.fromArray(Ge.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(Ge.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(se.x,se.y,se.width,se.height),B===0&&(Y.matrix.copy(Qt.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),Nt===!0&&Y.cameras.push(Qt)}const Rt=u.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&R){p=s.getBinding();const B=p.getDepthInformation(Mt[0]);B&&B.isValid&&B.texture&&y.init(B,u.renderState)}if(Rt&&Rt.includes("camera-access")&&R){n.state.unbindTexture(),p=s.getBinding();for(let B=0;B<Mt.length;B++){const Ge=Mt[B].camera;if(Ge){let se=v[Ge];se||(se=new Ix,v[Ge]=se);const Qt=p.getCameraImage(Ge);se.sourceTexture=Qt}}}}for(let Mt=0;Mt<H.length;Mt++){const Nt=I[Mt],Rt=H[Mt];Nt!==null&&Rt!==void 0&&Rt.update(Nt,ot,m||h)}ye&&ye(tt,ot),ot.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ot}),b=null}const ht=new Bx;ht.setAnimationLoop(V),this.setAnimationLoop=function(tt){ye=tt},this.dispose=function(){}}}const Ir=new Ma,HR=new on;function GR(o,n){function a(y,v){y.matrixAutoUpdate===!0&&y.updateMatrix(),v.value.copy(y.matrix)}function s(y,v){v.color.getRGB(y.fogColor.value,Dx(o)),v.isFog?(y.fogNear.value=v.near,y.fogFar.value=v.far):v.isFogExp2&&(y.fogDensity.value=v.density)}function u(y,v,z,O,D){v.isMeshBasicMaterial||v.isMeshLambertMaterial?f(y,v):v.isMeshToonMaterial?(f(y,v),p(y,v)):v.isMeshPhongMaterial?(f(y,v),x(y,v)):v.isMeshStandardMaterial?(f(y,v),S(y,v),v.isMeshPhysicalMaterial&&M(y,v,D)):v.isMeshMatcapMaterial?(f(y,v),b(y,v)):v.isMeshDepthMaterial?f(y,v):v.isMeshDistanceMaterial?(f(y,v),R(y,v)):v.isMeshNormalMaterial?f(y,v):v.isLineBasicMaterial?(h(y,v),v.isLineDashedMaterial&&d(y,v)):v.isPointsMaterial?_(y,v,z,O):v.isSpriteMaterial?m(y,v):v.isShadowMaterial?(y.color.value.copy(v.color),y.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function f(y,v){y.opacity.value=v.opacity,v.color&&y.diffuse.value.copy(v.color),v.emissive&&y.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(y.map.value=v.map,a(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,a(v.alphaMap,y.alphaMapTransform)),v.bumpMap&&(y.bumpMap.value=v.bumpMap,a(v.bumpMap,y.bumpMapTransform),y.bumpScale.value=v.bumpScale,v.side===jn&&(y.bumpScale.value*=-1)),v.normalMap&&(y.normalMap.value=v.normalMap,a(v.normalMap,y.normalMapTransform),y.normalScale.value.copy(v.normalScale),v.side===jn&&y.normalScale.value.negate()),v.displacementMap&&(y.displacementMap.value=v.displacementMap,a(v.displacementMap,y.displacementMapTransform),y.displacementScale.value=v.displacementScale,y.displacementBias.value=v.displacementBias),v.emissiveMap&&(y.emissiveMap.value=v.emissiveMap,a(v.emissiveMap,y.emissiveMapTransform)),v.specularMap&&(y.specularMap.value=v.specularMap,a(v.specularMap,y.specularMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);const z=n.get(v),O=z.envMap,D=z.envMapRotation;O&&(y.envMap.value=O,Ir.copy(D),Ir.x*=-1,Ir.y*=-1,Ir.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Ir.y*=-1,Ir.z*=-1),y.envMapRotation.value.setFromMatrix4(HR.makeRotationFromEuler(Ir)),y.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=v.reflectivity,y.ior.value=v.ior,y.refractionRatio.value=v.refractionRatio),v.lightMap&&(y.lightMap.value=v.lightMap,y.lightMapIntensity.value=v.lightMapIntensity,a(v.lightMap,y.lightMapTransform)),v.aoMap&&(y.aoMap.value=v.aoMap,y.aoMapIntensity.value=v.aoMapIntensity,a(v.aoMap,y.aoMapTransform))}function h(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,v.map&&(y.map.value=v.map,a(v.map,y.mapTransform))}function d(y,v){y.dashSize.value=v.dashSize,y.totalSize.value=v.dashSize+v.gapSize,y.scale.value=v.scale}function _(y,v,z,O){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.size.value=v.size*z,y.scale.value=O*.5,v.map&&(y.map.value=v.map,a(v.map,y.uvTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,a(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function m(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.rotation.value=v.rotation,v.map&&(y.map.value=v.map,a(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,a(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function x(y,v){y.specular.value.copy(v.specular),y.shininess.value=Math.max(v.shininess,1e-4)}function p(y,v){v.gradientMap&&(y.gradientMap.value=v.gradientMap)}function S(y,v){y.metalness.value=v.metalness,v.metalnessMap&&(y.metalnessMap.value=v.metalnessMap,a(v.metalnessMap,y.metalnessMapTransform)),y.roughness.value=v.roughness,v.roughnessMap&&(y.roughnessMap.value=v.roughnessMap,a(v.roughnessMap,y.roughnessMapTransform)),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)}function M(y,v,z){y.ior.value=v.ior,v.sheen>0&&(y.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),y.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(y.sheenColorMap.value=v.sheenColorMap,a(v.sheenColorMap,y.sheenColorMapTransform)),v.sheenRoughnessMap&&(y.sheenRoughnessMap.value=v.sheenRoughnessMap,a(v.sheenRoughnessMap,y.sheenRoughnessMapTransform))),v.clearcoat>0&&(y.clearcoat.value=v.clearcoat,y.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(y.clearcoatMap.value=v.clearcoatMap,a(v.clearcoatMap,y.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,a(v.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(y.clearcoatNormalMap.value=v.clearcoatNormalMap,a(v.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===jn&&y.clearcoatNormalScale.value.negate())),v.dispersion>0&&(y.dispersion.value=v.dispersion),v.iridescence>0&&(y.iridescence.value=v.iridescence,y.iridescenceIOR.value=v.iridescenceIOR,y.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(y.iridescenceMap.value=v.iridescenceMap,a(v.iridescenceMap,y.iridescenceMapTransform)),v.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=v.iridescenceThicknessMap,a(v.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),v.transmission>0&&(y.transmission.value=v.transmission,y.transmissionSamplerMap.value=z.texture,y.transmissionSamplerSize.value.set(z.width,z.height),v.transmissionMap&&(y.transmissionMap.value=v.transmissionMap,a(v.transmissionMap,y.transmissionMapTransform)),y.thickness.value=v.thickness,v.thicknessMap&&(y.thicknessMap.value=v.thicknessMap,a(v.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=v.attenuationDistance,y.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(y.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(y.anisotropyMap.value=v.anisotropyMap,a(v.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=v.specularIntensity,y.specularColor.value.copy(v.specularColor),v.specularColorMap&&(y.specularColorMap.value=v.specularColorMap,a(v.specularColorMap,y.specularColorMapTransform)),v.specularIntensityMap&&(y.specularIntensityMap.value=v.specularIntensityMap,a(v.specularIntensityMap,y.specularIntensityMapTransform))}function b(y,v){v.matcap&&(y.matcap.value=v.matcap)}function R(y,v){const z=n.get(v).light;y.referencePosition.value.setFromMatrixPosition(z.matrixWorld),y.nearDistance.value=z.shadow.camera.near,y.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:u}}function VR(o,n,a,s){let u={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function _(z,O){const D=O.program;s.uniformBlockBinding(z,D)}function m(z,O){let D=u[z.id];D===void 0&&(b(z),D=x(z),u[z.id]=D,z.addEventListener("dispose",y));const H=O.program;s.updateUBOMapping(z,H);const I=n.render.frame;f[z.id]!==I&&(S(z),f[z.id]=I)}function x(z){const O=p();z.__bindingPointIndex=O;const D=o.createBuffer(),H=z.__size,I=z.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,H,I),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,O,D),D}function p(){for(let z=0;z<d;z++)if(h.indexOf(z)===-1)return h.push(z),z;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(z){const O=u[z.id],D=z.uniforms,H=z.__cache;o.bindBuffer(o.UNIFORM_BUFFER,O);for(let I=0,L=D.length;I<L;I++){const U=Array.isArray(D[I])?D[I]:[D[I]];for(let A=0,C=U.length;A<C;A++){const G=U[A];if(M(G,I,A,H)===!0){const Y=G.__offset,F=Array.isArray(G.value)?G.value:[G.value];let st=0;for(let at=0;at<F.length;at++){const q=F[at],it=R(q);typeof q=="number"||typeof q=="boolean"?(G.__data[0]=q,o.bufferSubData(o.UNIFORM_BUFFER,Y+st,G.__data)):q.isMatrix3?(G.__data[0]=q.elements[0],G.__data[1]=q.elements[1],G.__data[2]=q.elements[2],G.__data[3]=0,G.__data[4]=q.elements[3],G.__data[5]=q.elements[4],G.__data[6]=q.elements[5],G.__data[7]=0,G.__data[8]=q.elements[6],G.__data[9]=q.elements[7],G.__data[10]=q.elements[8],G.__data[11]=0):(q.toArray(G.__data,st),st+=it.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,Y,G.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(z,O,D,H){const I=z.value,L=O+"_"+D;if(H[L]===void 0)return typeof I=="number"||typeof I=="boolean"?H[L]=I:H[L]=I.clone(),!0;{const U=H[L];if(typeof I=="number"||typeof I=="boolean"){if(U!==I)return H[L]=I,!0}else if(U.equals(I)===!1)return U.copy(I),!0}return!1}function b(z){const O=z.uniforms;let D=0;const H=16;for(let L=0,U=O.length;L<U;L++){const A=Array.isArray(O[L])?O[L]:[O[L]];for(let C=0,G=A.length;C<G;C++){const Y=A[C],F=Array.isArray(Y.value)?Y.value:[Y.value];for(let st=0,at=F.length;st<at;st++){const q=F[st],it=R(q),K=D%H,vt=K%it.boundary,St=K+vt;D+=vt,St!==0&&H-St<it.storage&&(D+=H-St),Y.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=D,D+=it.storage}}}const I=D%H;return I>0&&(D+=H-I),z.__size=D,z.__cache={},this}function R(z){const O={boundary:0,storage:0};return typeof z=="number"||typeof z=="boolean"?(O.boundary=4,O.storage=4):z.isVector2?(O.boundary=8,O.storage=8):z.isVector3||z.isColor?(O.boundary=16,O.storage=12):z.isVector4?(O.boundary=16,O.storage=16):z.isMatrix3?(O.boundary=48,O.storage=48):z.isMatrix4?(O.boundary=64,O.storage=64):z.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",z),O}function y(z){const O=z.target;O.removeEventListener("dispose",y);const D=h.indexOf(O.__bindingPointIndex);h.splice(D,1),o.deleteBuffer(u[O.id]),delete u[O.id],delete f[O.id]}function v(){for(const z in u)o.deleteBuffer(u[z]);h=[],u={},f={}}return{bind:_,update:m,dispose:v}}class Xx{constructor(n={}){const{canvas:a=RE(),context:s=null,depth:u=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:_=!0,preserveDrawingBuffer:m=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:S=!1}=n;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const b=new Uint32Array(4),R=new Int32Array(4);let y=null,v=null;const z=[],O=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let H=!1;this._outputColorSpace=vi;let I=0,L=0,U=null,A=-1,C=null;const G=new sn,Y=new sn;let F=null;const st=new Ue(0);let at=0,q=a.width,it=a.height,K=1,vt=null,St=null;const Ot=new sn(0,0,q,it),ne=new sn(0,0,q,it);let ye=!1;const V=new Lx;let ht=!1,tt=!1;const ot=new on,Mt=new ut,Nt=new sn,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Et=!1;function Yt(){return U===null?K:1}let B=s;function Ge(w,Q){return a.getContext(w,Q)}try{const w={alpha:!0,depth:u,stencil:f,antialias:d,premultipliedAlpha:_,preserveDrawingBuffer:m,powerPreference:x,failIfMajorPerformanceCaveat:p};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${wp}`),a.addEventListener("webglcontextlost",Dt,!1),a.addEventListener("webglcontextrestored",Vt,!1),a.addEventListener("webglcontextcreationerror",yt,!1),B===null){const Q="webgl2";if(B=Ge(Q,w),B===null)throw Ge(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let se,Qt,Lt,ae,Ht,oe,qe,We,N,T,nt,mt,xt,dt,Xt,Ct,jt,Kt,bt,Pt,ie,Zt,zt,ce;function k(){se=new $b(B),se.init(),Zt=new PR(B,se),Qt=new Yb(B,se,n,Zt),Lt=new LR(B,se),Qt.reversedDepthBuffer&&S&&Lt.buffers.depth.setReversed(!0),ae=new nA(B),Ht=new SR,oe=new OR(B,se,Lt,Ht,Qt,Zt,ae),qe=new jb(D),We=new Jb(D),N=new lT(B),zt=new kb(B,N),T=new tA(B,N,ae,zt),nt=new aA(B,T,N,ae),bt=new iA(B,Qt,oe),Ct=new Wb(Ht),mt=new xR(D,qe,We,se,Qt,zt,Ct),xt=new GR(D,Ht),dt=new MR,Xt=new CR(se),Kt=new Xb(D,qe,We,Lt,nt,M,_),jt=new UR(D,nt,Qt),ce=new VR(B,ae,Qt,Lt),Pt=new qb(B,se,ae),ie=new eA(B,se,ae),ae.programs=mt.programs,D.capabilities=Qt,D.extensions=se,D.properties=Ht,D.renderLists=dt,D.shadowMap=jt,D.state=Lt,D.info=ae}k();const At=new FR(D,B);this.xr=At,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const w=se.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=se.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(w){w!==void 0&&(K=w,this.setSize(q,it,!1))},this.getSize=function(w){return w.set(q,it)},this.setSize=function(w,Q,ct=!0){if(At.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,it=Q,a.width=Math.floor(w*K),a.height=Math.floor(Q*K),ct===!0&&(a.style.width=w+"px",a.style.height=Q+"px"),this.setViewport(0,0,w,Q)},this.getDrawingBufferSize=function(w){return w.set(q*K,it*K).floor()},this.setDrawingBufferSize=function(w,Q,ct){q=w,it=Q,K=ct,a.width=Math.floor(w*ct),a.height=Math.floor(Q*ct),this.setViewport(0,0,w,Q)},this.getCurrentViewport=function(w){return w.copy(G)},this.getViewport=function(w){return w.copy(Ot)},this.setViewport=function(w,Q,ct,ft){w.isVector4?Ot.set(w.x,w.y,w.z,w.w):Ot.set(w,Q,ct,ft),Lt.viewport(G.copy(Ot).multiplyScalar(K).round())},this.getScissor=function(w){return w.copy(ne)},this.setScissor=function(w,Q,ct,ft){w.isVector4?ne.set(w.x,w.y,w.z,w.w):ne.set(w,Q,ct,ft),Lt.scissor(Y.copy(ne).multiplyScalar(K).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(w){Lt.setScissorTest(ye=w)},this.setOpaqueSort=function(w){vt=w},this.setTransparentSort=function(w){St=w},this.getClearColor=function(w){return w.copy(Kt.getClearColor())},this.setClearColor=function(){Kt.setClearColor(...arguments)},this.getClearAlpha=function(){return Kt.getClearAlpha()},this.setClearAlpha=function(){Kt.setClearAlpha(...arguments)},this.clear=function(w=!0,Q=!0,ct=!0){let ft=0;if(w){let J=!1;if(U!==null){const Tt=U.texture.format;J=Tt===Pp||Tt===Op||Tt===Lp}if(J){const Tt=U.texture.type,It=Tt===ya||Tt===qr||Tt===sl||Tt===ol||Tt===Up||Tt===Np,Ft=Kt.getClearColor(),wt=Kt.getClearAlpha(),kt=Ft.r,ee=Ft.g,$t=Ft.b;It?(b[0]=kt,b[1]=ee,b[2]=$t,b[3]=wt,B.clearBufferuiv(B.COLOR,0,b)):(R[0]=kt,R[1]=ee,R[2]=$t,R[3]=wt,B.clearBufferiv(B.COLOR,0,R))}else ft|=B.COLOR_BUFFER_BIT}Q&&(ft|=B.DEPTH_BUFFER_BIT),ct&&(ft|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",Dt,!1),a.removeEventListener("webglcontextrestored",Vt,!1),a.removeEventListener("webglcontextcreationerror",yt,!1),Kt.dispose(),dt.dispose(),Xt.dispose(),Ht.dispose(),qe.dispose(),We.dispose(),nt.dispose(),zt.dispose(),ce.dispose(),mt.dispose(),At.dispose(),At.removeEventListener("sessionstart",pn),At.removeEventListener("sessionend",Dn),Ki.stop()};function Dt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function Vt(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;const w=ae.autoReset,Q=jt.enabled,ct=jt.autoUpdate,ft=jt.needsUpdate,J=jt.type;k(),ae.autoReset=w,jt.enabled=Q,jt.autoUpdate=ct,jt.needsUpdate=ft,jt.type=J}function yt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function _t(w){const Q=w.target;Q.removeEventListener("dispose",_t),Wt(Q)}function Wt(w){ue(w),Ht.remove(w)}function ue(w){const Q=Ht.get(w).programs;Q!==void 0&&(Q.forEach(function(ct){mt.releaseProgram(ct)}),w.isShaderMaterial&&mt.releaseShaderCache(w))}this.renderBufferDirect=function(w,Q,ct,ft,J,Tt){Q===null&&(Q=Rt);const It=J.isMesh&&J.matrixWorld.determinant()<0,Ft=xl(w,Q,ct,ft,J);Lt.setMaterial(ft,It);let wt=ct.index,kt=1;if(ft.wireframe===!0){if(wt=T.getWireframeAttribute(ct),wt===void 0)return;kt=2}const ee=ct.drawRange,$t=ct.attributes.position;let _e=ee.start*kt,Pe=(ee.start+ee.count)*kt;Tt!==null&&(_e=Math.max(_e,Tt.start*kt),Pe=Math.min(Pe,(Tt.start+Tt.count)*kt)),wt!==null?(_e=Math.max(_e,0),Pe=Math.min(Pe,wt.count)):$t!=null&&(_e=Math.max(_e,0),Pe=Math.min(Pe,$t.count));const Qe=Pe-_e;if(Qe<0||Qe===1/0)return;zt.setup(J,ft,Ft,ct,wt);let Ne,Re=Pt;if(wt!==null&&(Ne=N.get(wt),Re=ie,Re.setIndex(Ne)),J.isMesh)ft.wireframe===!0?(Lt.setLineWidth(ft.wireframeLinewidth*Yt()),Re.setMode(B.LINES)):Re.setMode(B.TRIANGLES);else if(J.isLine){let te=ft.linewidth;te===void 0&&(te=1),Lt.setLineWidth(te*Yt()),J.isLineSegments?Re.setMode(B.LINES):J.isLineLoop?Re.setMode(B.LINE_LOOP):Re.setMode(B.LINE_STRIP)}else J.isPoints?Re.setMode(B.POINTS):J.isSprite&&Re.setMode(B.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)cl("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Re.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))Re.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const te=J._multiDrawStarts,Le=J._multiDrawCounts,me=J._multiDrawCount,mn=wt?N.get(wt).bytesPerElement:1,Kn=Ht.get(ft).currentProgram.getUniforms();for(let Ce=0;Ce<me;Ce++)Kn.setValue(B,"_gl_DrawID",Ce),Re.render(te[Ce]/mn,Le[Ce])}else if(J.isInstancedMesh)Re.renderInstances(_e,Qe,J.count);else if(ct.isInstancedBufferGeometry){const te=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Le=Math.min(ct.instanceCount,te);Re.renderInstances(_e,Qe,Le)}else Re.render(_e,Qe)};function Ve(w,Q,ct){w.transparent===!0&&w.side===va&&w.forceSinglePass===!1?(w.side=jn,w.needsUpdate=!0,oi(w,Q,ct),w.side=or,w.needsUpdate=!0,oi(w,Q,ct),w.side=va):oi(w,Q,ct)}this.compile=function(w,Q,ct=null){ct===null&&(ct=w),v=Xt.get(ct),v.init(Q),O.push(v),ct.traverseVisible(function(J){J.isLight&&J.layers.test(Q.layers)&&(v.pushLight(J),J.castShadow&&v.pushShadow(J))}),w!==ct&&w.traverseVisible(function(J){J.isLight&&J.layers.test(Q.layers)&&(v.pushLight(J),J.castShadow&&v.pushShadow(J))}),v.setupLights();const ft=new Set;return w.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Tt=J.material;if(Tt)if(Array.isArray(Tt))for(let It=0;It<Tt.length;It++){const Ft=Tt[It];Ve(Ft,ct,J),ft.add(Ft)}else Ve(Tt,ct,J),ft.add(Tt)}),v=O.pop(),ft},this.compileAsync=function(w,Q,ct=null){const ft=this.compile(w,Q,ct);return new Promise(J=>{function Tt(){if(ft.forEach(function(It){Ht.get(It).currentProgram.isReady()&&ft.delete(It)}),ft.size===0){J(w);return}setTimeout(Tt,10)}se.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Me=null;function $e(w){Me&&Me(w)}function pn(){Ki.stop()}function Dn(){Ki.start()}const Ki=new Bx;Ki.setAnimationLoop($e),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(w){Me=w,At.setAnimationLoop(w),w===null?Ki.stop():Ki.start()},At.addEventListener("sessionstart",pn),At.addEventListener("sessionend",Dn),this.render=function(w,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(At.cameraAutoUpdate===!0&&At.updateCamera(Q),Q=At.getCamera()),w.isScene===!0&&w.onBeforeRender(D,w,Q,U),v=Xt.get(w,O.length),v.init(Q),O.push(v),ot.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),V.setFromProjectionMatrix(ot,Wi,Q.reversedDepth),tt=this.localClippingEnabled,ht=Ct.init(this.clippingPlanes,tt),y=dt.get(w,z.length),y.init(),z.push(y),At.enabled===!0&&At.isPresenting===!0){const Tt=D.xr.getDepthSensingMesh();Tt!==null&&ao(Tt,Q,-1/0,D.sortObjects)}ao(w,Q,0,D.sortObjects),y.finish(),D.sortObjects===!0&&y.sort(vt,St),Et=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,Et&&Kt.addToRenderList(y,w),this.info.render.frame++,ht===!0&&Ct.beginShadows();const ct=v.state.shadowsArray;jt.render(ct,w,Q),ht===!0&&Ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const ft=y.opaque,J=y.transmissive;if(v.setupLights(),Q.isArrayCamera){const Tt=Q.cameras;if(J.length>0)for(let It=0,Ft=Tt.length;It<Ft;It++){const wt=Tt[It];lr(ft,J,w,wt)}Et&&Kt.render(w);for(let It=0,Ft=Tt.length;It<Ft;It++){const wt=Tt[It];vl(y,w,wt,wt.viewport)}}else J.length>0&&lr(ft,J,w,Q),Et&&Kt.render(w),vl(y,w,Q);U!==null&&L===0&&(oe.updateMultisampleRenderTarget(U),oe.updateRenderTargetMipmap(U)),w.isScene===!0&&w.onAfterRender(D,w,Q),zt.resetDefaultState(),A=-1,C=null,O.pop(),O.length>0?(v=O[O.length-1],ht===!0&&Ct.setGlobalState(D.clippingPlanes,v.state.camera)):v=null,z.pop(),z.length>0?y=z[z.length-1]:y=null};function ao(w,Q,ct,ft){if(w.visible===!1)return;if(w.layers.test(Q.layers)){if(w.isGroup)ct=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(Q);else if(w.isLight)v.pushLight(w),w.castShadow&&v.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||V.intersectsSprite(w)){ft&&Nt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ot);const It=nt.update(w),Ft=w.material;Ft.visible&&y.push(w,It,Ft,ct,Nt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||V.intersectsObject(w))){const It=nt.update(w),Ft=w.material;if(ft&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Nt.copy(w.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Nt.copy(It.boundingSphere.center)),Nt.applyMatrix4(w.matrixWorld).applyMatrix4(ot)),Array.isArray(Ft)){const wt=It.groups;for(let kt=0,ee=wt.length;kt<ee;kt++){const $t=wt[kt],_e=Ft[$t.materialIndex];_e&&_e.visible&&y.push(w,It,_e,ct,Nt.z,$t)}}else Ft.visible&&y.push(w,It,Ft,ct,Nt.z,null)}}const Tt=w.children;for(let It=0,Ft=Tt.length;It<Ft;It++)ao(Tt[It],Q,ct,ft)}function vl(w,Q,ct,ft){const J=w.opaque,Tt=w.transmissive,It=w.transparent;v.setupLightsView(ct),ht===!0&&Ct.setGlobalState(D.clippingPlanes,ct),ft&&Lt.viewport(G.copy(ft)),J.length>0&&Qi(J,Q,ct),Tt.length>0&&Qi(Tt,Q,ct),It.length>0&&Qi(It,Q,ct),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function lr(w,Q,ct,ft){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[ft.id]===void 0&&(v.state.transmissionRenderTarget[ft.id]=new Yr(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?fl:ya,minFilter:kr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:De.workingColorSpace}));const Tt=v.state.transmissionRenderTarget[ft.id],It=ft.viewport||G;Tt.setSize(It.z*D.transmissionResolutionScale,It.w*D.transmissionResolutionScale);const Ft=D.getRenderTarget(),wt=D.getActiveCubeFace(),kt=D.getActiveMipmapLevel();D.setRenderTarget(Tt),D.getClearColor(st),at=D.getClearAlpha(),at<1&&D.setClearColor(16777215,.5),D.clear(),Et&&Kt.render(ct);const ee=D.toneMapping;D.toneMapping=rr;const $t=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),v.setupLightsView(ft),ht===!0&&Ct.setGlobalState(D.clippingPlanes,ft),Qi(w,ct,ft),oe.updateMultisampleRenderTarget(Tt),oe.updateRenderTargetMipmap(Tt),se.has("WEBGL_multisampled_render_to_texture")===!1){let _e=!1;for(let Pe=0,Qe=Q.length;Pe<Qe;Pe++){const Ne=Q[Pe],Re=Ne.object,te=Ne.geometry,Le=Ne.material,me=Ne.group;if(Le.side===va&&Re.layers.test(ft.layers)){const mn=Le.side;Le.side=jn,Le.needsUpdate=!0,ur(Re,ct,ft,te,Le,me),Le.side=mn,Le.needsUpdate=!0,_e=!0}}_e===!0&&(oe.updateMultisampleRenderTarget(Tt),oe.updateRenderTargetMipmap(Tt))}D.setRenderTarget(Ft,wt,kt),D.setClearColor(st,at),$t!==void 0&&(ft.viewport=$t),D.toneMapping=ee}function Qi(w,Q,ct){const ft=Q.isScene===!0?Q.overrideMaterial:null;for(let J=0,Tt=w.length;J<Tt;J++){const It=w[J],Ft=It.object,wt=It.geometry,kt=It.group;let ee=It.material;ee.allowOverride===!0&&ft!==null&&(ee=ft),Ft.layers.test(ct.layers)&&ur(Ft,Q,ct,wt,ee,kt)}}function ur(w,Q,ct,ft,J,Tt){w.onBeforeRender(D,Q,ct,ft,J,Tt),w.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),J.onBeforeRender(D,Q,ct,ft,w,Tt),J.transparent===!0&&J.side===va&&J.forceSinglePass===!1?(J.side=jn,J.needsUpdate=!0,D.renderBufferDirect(ct,Q,ft,J,w,Tt),J.side=or,J.needsUpdate=!0,D.renderBufferDirect(ct,Q,ft,J,w,Tt),J.side=va):D.renderBufferDirect(ct,Q,ft,J,w,Tt),w.onAfterRender(D,Q,ct,ft,J,Tt)}function oi(w,Q,ct){Q.isScene!==!0&&(Q=Rt);const ft=Ht.get(w),J=v.state.lights,Tt=v.state.shadowsArray,It=J.state.version,Ft=mt.getParameters(w,J.state,Tt,Q,ct),wt=mt.getProgramCacheKey(Ft);let kt=ft.programs;ft.environment=w.isMeshStandardMaterial?Q.environment:null,ft.fog=Q.fog,ft.envMap=(w.isMeshStandardMaterial?We:qe).get(w.envMap||ft.environment),ft.envMapRotation=ft.environment!==null&&w.envMap===null?Q.environmentRotation:w.envMapRotation,kt===void 0&&(w.addEventListener("dispose",_t),kt=new Map,ft.programs=kt);let ee=kt.get(wt);if(ee!==void 0){if(ft.currentProgram===ee&&ft.lightsStateVersion===It)return Ea(w,Ft),ee}else Ft.uniforms=mt.getUniforms(w),w.onBeforeCompile(Ft,D),ee=mt.acquireProgram(Ft,wt),kt.set(wt,ee),ft.uniforms=Ft.uniforms;const $t=ft.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&($t.clippingPlanes=Ct.uniform),Ea(w,Ft),ft.needsLights=Sl(w),ft.lightsStateVersion=It,ft.needsLights&&($t.ambientLightColor.value=J.state.ambient,$t.lightProbe.value=J.state.probe,$t.directionalLights.value=J.state.directional,$t.directionalLightShadows.value=J.state.directionalShadow,$t.spotLights.value=J.state.spot,$t.spotLightShadows.value=J.state.spotShadow,$t.rectAreaLights.value=J.state.rectArea,$t.ltc_1.value=J.state.rectAreaLTC1,$t.ltc_2.value=J.state.rectAreaLTC2,$t.pointLights.value=J.state.point,$t.pointLightShadows.value=J.state.pointShadow,$t.hemisphereLights.value=J.state.hemi,$t.directionalShadowMap.value=J.state.directionalShadowMap,$t.directionalShadowMatrix.value=J.state.directionalShadowMatrix,$t.spotShadowMap.value=J.state.spotShadowMap,$t.spotLightMatrix.value=J.state.spotLightMatrix,$t.spotLightMap.value=J.state.spotLightMap,$t.pointShadowMap.value=J.state.pointShadowMap,$t.pointShadowMatrix.value=J.state.pointShadowMatrix),ft.currentProgram=ee,ft.uniformsList=null,ee}function cr(w){if(w.uniformsList===null){const Q=w.currentProgram.getUniforms();w.uniformsList=_c.seqWithValue(Q.seq,w.uniforms)}return w.uniformsList}function Ea(w,Q){const ct=Ht.get(w);ct.outputColorSpace=Q.outputColorSpace,ct.batching=Q.batching,ct.batchingColor=Q.batchingColor,ct.instancing=Q.instancing,ct.instancingColor=Q.instancingColor,ct.instancingMorph=Q.instancingMorph,ct.skinning=Q.skinning,ct.morphTargets=Q.morphTargets,ct.morphNormals=Q.morphNormals,ct.morphColors=Q.morphColors,ct.morphTargetsCount=Q.morphTargetsCount,ct.numClippingPlanes=Q.numClippingPlanes,ct.numIntersection=Q.numClipIntersection,ct.vertexAlphas=Q.vertexAlphas,ct.vertexTangents=Q.vertexTangents,ct.toneMapping=Q.toneMapping}function xl(w,Q,ct,ft,J){Q.isScene!==!0&&(Q=Rt),oe.resetTextureUnits();const Tt=Q.fog,It=ft.isMeshStandardMaterial?Q.environment:null,Ft=U===null?D.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:$s,wt=(ft.isMeshStandardMaterial?We:qe).get(ft.envMap||It),kt=ft.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,ee=!!ct.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),$t=!!ct.morphAttributes.position,_e=!!ct.morphAttributes.normal,Pe=!!ct.morphAttributes.color;let Qe=rr;ft.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Qe=D.toneMapping);const Ne=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Re=Ne!==void 0?Ne.length:0,te=Ht.get(ft),Le=v.state.lights;if(ht===!0&&(tt===!0||w!==C)){const en=w===C&&ft.id===A;Ct.setState(ft,w,en)}let me=!1;ft.version===te.__version?(te.needsLights&&te.lightsStateVersion!==Le.state.version||te.outputColorSpace!==Ft||J.isBatchedMesh&&te.batching===!1||!J.isBatchedMesh&&te.batching===!0||J.isBatchedMesh&&te.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&te.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&te.instancing===!1||!J.isInstancedMesh&&te.instancing===!0||J.isSkinnedMesh&&te.skinning===!1||!J.isSkinnedMesh&&te.skinning===!0||J.isInstancedMesh&&te.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&te.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&te.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&te.instancingMorph===!1&&J.morphTexture!==null||te.envMap!==wt||ft.fog===!0&&te.fog!==Tt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==Ct.numPlanes||te.numIntersection!==Ct.numIntersection)||te.vertexAlphas!==kt||te.vertexTangents!==ee||te.morphTargets!==$t||te.morphNormals!==_e||te.morphColors!==Pe||te.toneMapping!==Qe||te.morphTargetsCount!==Re)&&(me=!0):(me=!0,te.__version=ft.version);let mn=te.currentProgram;me===!0&&(mn=oi(ft,Q,J));let Kn=!1,Ce=!1,Ta=!1;const je=mn.getUniforms(),Pn=te.uniforms;if(Lt.useProgram(mn.program)&&(Kn=!0,Ce=!0,Ta=!0),ft.id!==A&&(A=ft.id,Ce=!0),Kn||C!==w){Lt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),je.setValue(B,"projectionMatrix",w.projectionMatrix),je.setValue(B,"viewMatrix",w.matrixWorldInverse);const Un=je.map.cameraPosition;Un!==void 0&&Un.setValue(B,Mt.setFromMatrixPosition(w.matrixWorld)),Qt.logarithmicDepthBuffer&&je.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&je.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),C!==w&&(C=w,Ce=!0,Ta=!0)}if(J.isSkinnedMesh){je.setOptional(B,J,"bindMatrix"),je.setOptional(B,J,"bindMatrixInverse");const en=J.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),je.setValue(B,"boneTexture",en.boneTexture,oe))}J.isBatchedMesh&&(je.setOptional(B,J,"batchingTexture"),je.setValue(B,"batchingTexture",J._matricesTexture,oe),je.setOptional(B,J,"batchingIdTexture"),je.setValue(B,"batchingIdTexture",J._indirectTexture,oe),je.setOptional(B,J,"batchingColorTexture"),J._colorsTexture!==null&&je.setValue(B,"batchingColorTexture",J._colorsTexture,oe));const ln=ct.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&bt.update(J,ct,mn),(Ce||te.receiveShadow!==J.receiveShadow)&&(te.receiveShadow=J.receiveShadow,je.setValue(B,"receiveShadow",J.receiveShadow)),ft.isMeshGouraudMaterial&&ft.envMap!==null&&(Pn.envMap.value=wt,Pn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),ft.isMeshStandardMaterial&&ft.envMap===null&&Q.environment!==null&&(Pn.envMapIntensity.value=Q.environmentIntensity),Ce&&(je.setValue(B,"toneMappingExposure",D.toneMappingExposure),te.needsLights&&bc(Pn,Ta),Tt&&ft.fog===!0&&xt.refreshFogUniforms(Pn,Tt),xt.refreshMaterialUniforms(Pn,ft,K,it,v.state.transmissionRenderTarget[w.id]),_c.upload(B,cr(te),Pn,oe)),ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(_c.upload(B,cr(te),Pn,oe),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&je.setValue(B,"center",J.center),je.setValue(B,"modelViewMatrix",J.modelViewMatrix),je.setValue(B,"normalMatrix",J.normalMatrix),je.setValue(B,"modelMatrix",J.matrixWorld),ft.isShaderMaterial||ft.isRawShaderMaterial){const en=ft.uniformsGroups;for(let Un=0,Wr=en.length;Un<Wr;Un++){const Li=en[Un];ce.update(Li,mn),ce.bind(Li,mn)}}return mn}function bc(w,Q){w.ambientLightColor.needsUpdate=Q,w.lightProbe.needsUpdate=Q,w.directionalLights.needsUpdate=Q,w.directionalLightShadows.needsUpdate=Q,w.pointLights.needsUpdate=Q,w.pointLightShadows.needsUpdate=Q,w.spotLights.needsUpdate=Q,w.spotLightShadows.needsUpdate=Q,w.rectAreaLights.needsUpdate=Q,w.hemisphereLights.needsUpdate=Q}function Sl(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(w,Q,ct){const ft=Ht.get(w);ft.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ft.__autoAllocateDepthBuffer===!1&&(ft.__useRenderToTexture=!1),Ht.get(w.texture).__webglTexture=Q,Ht.get(w.depthTexture).__webglTexture=ft.__autoAllocateDepthBuffer?void 0:ct,ft.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,Q){const ct=Ht.get(w);ct.__webglFramebuffer=Q,ct.__useDefaultFramebuffer=Q===void 0};const ro=B.createFramebuffer();this.setRenderTarget=function(w,Q=0,ct=0){U=w,I=Q,L=ct;let ft=!0,J=null,Tt=!1,It=!1;if(w){const wt=Ht.get(w);if(wt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(B.FRAMEBUFFER,null),ft=!1;else if(wt.__webglFramebuffer===void 0)oe.setupRenderTarget(w);else if(wt.__hasExternalTextures)oe.rebindTextures(w,Ht.get(w.texture).__webglTexture,Ht.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const $t=w.depthTexture;if(wt.__boundDepthTexture!==$t){if($t!==null&&Ht.has($t)&&(w.width!==$t.image.width||w.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(w)}}const kt=w.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(It=!0);const ee=Ht.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ee[Q])?J=ee[Q][ct]:J=ee[Q],Tt=!0):w.samples>0&&oe.useMultisampledRTT(w)===!1?J=Ht.get(w).__webglMultisampledFramebuffer:Array.isArray(ee)?J=ee[ct]:J=ee,G.copy(w.viewport),Y.copy(w.scissor),F=w.scissorTest}else G.copy(Ot).multiplyScalar(K).floor(),Y.copy(ne).multiplyScalar(K).floor(),F=ye;if(ct!==0&&(J=ro),Lt.bindFramebuffer(B.FRAMEBUFFER,J)&&ft&&Lt.drawBuffers(w,J),Lt.viewport(G),Lt.scissor(Y),Lt.setScissorTest(F),Tt){const wt=Ht.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+Q,wt.__webglTexture,ct)}else if(It){const wt=Q;for(let kt=0;kt<w.textures.length;kt++){const ee=Ht.get(w.textures[kt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+kt,ee.__webglTexture,ct,wt)}}else if(w!==null&&ct!==0){const wt=Ht.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,wt.__webglTexture,ct)}A=-1},this.readRenderTargetPixels=function(w,Q,ct,ft,J,Tt,It,Ft=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Ht.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&It!==void 0&&(wt=wt[It]),wt){Lt.bindFramebuffer(B.FRAMEBUFFER,wt);try{const kt=w.textures[Ft],ee=kt.format,$t=kt.type;if(!Qt.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=w.width-ft&&ct>=0&&ct<=w.height-J&&(w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ft),B.readPixels(Q,ct,ft,J,Zt.convert(ee),Zt.convert($t),Tt))}finally{const kt=U!==null?Ht.get(U).__webglFramebuffer:null;Lt.bindFramebuffer(B.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(w,Q,ct,ft,J,Tt,It,Ft=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Ht.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&It!==void 0&&(wt=wt[It]),wt)if(Q>=0&&Q<=w.width-ft&&ct>=0&&ct<=w.height-J){Lt.bindFramebuffer(B.FRAMEBUFFER,wt);const kt=w.textures[Ft],ee=kt.format,$t=kt.type;if(!Qt.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const _e=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,_e),B.bufferData(B.PIXEL_PACK_BUFFER,Tt.byteLength,B.STREAM_READ),w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ft),B.readPixels(Q,ct,ft,J,Zt.convert(ee),Zt.convert($t),0);const Pe=U!==null?Ht.get(U).__webglFramebuffer:null;Lt.bindFramebuffer(B.FRAMEBUFFER,Pe);const Qe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await CE(B,Qe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,_e),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Tt),B.deleteBuffer(_e),B.deleteSync(Qe),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,Q=null,ct=0){const ft=Math.pow(2,-ct),J=Math.floor(w.image.width*ft),Tt=Math.floor(w.image.height*ft),It=Q!==null?Q.x:0,Ft=Q!==null?Q.y:0;oe.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,ct,0,0,It,Ft,J,Tt),Lt.unbindTexture()};const fr=B.createFramebuffer(),Ac=B.createFramebuffer();this.copyTextureToTexture=function(w,Q,ct=null,ft=null,J=0,Tt=null){Tt===null&&(J!==0?(cl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Tt=J,J=0):Tt=0);let It,Ft,wt,kt,ee,$t,_e,Pe,Qe;const Ne=w.isCompressedTexture?w.mipmaps[Tt]:w.image;if(ct!==null)It=ct.max.x-ct.min.x,Ft=ct.max.y-ct.min.y,wt=ct.isBox3?ct.max.z-ct.min.z:1,kt=ct.min.x,ee=ct.min.y,$t=ct.isBox3?ct.min.z:0;else{const ln=Math.pow(2,-J);It=Math.floor(Ne.width*ln),Ft=Math.floor(Ne.height*ln),w.isDataArrayTexture?wt=Ne.depth:w.isData3DTexture?wt=Math.floor(Ne.depth*ln):wt=1,kt=0,ee=0,$t=0}ft!==null?(_e=ft.x,Pe=ft.y,Qe=ft.z):(_e=0,Pe=0,Qe=0);const Re=Zt.convert(Q.format),te=Zt.convert(Q.type);let Le;Q.isData3DTexture?(oe.setTexture3D(Q,0),Le=B.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(oe.setTexture2DArray(Q,0),Le=B.TEXTURE_2D_ARRAY):(oe.setTexture2D(Q,0),Le=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,Q.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,Q.unpackAlignment);const me=B.getParameter(B.UNPACK_ROW_LENGTH),mn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Kn=B.getParameter(B.UNPACK_SKIP_PIXELS),Ce=B.getParameter(B.UNPACK_SKIP_ROWS),Ta=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ne.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ne.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,kt),B.pixelStorei(B.UNPACK_SKIP_ROWS,ee),B.pixelStorei(B.UNPACK_SKIP_IMAGES,$t);const je=w.isDataArrayTexture||w.isData3DTexture,Pn=Q.isDataArrayTexture||Q.isData3DTexture;if(w.isDepthTexture){const ln=Ht.get(w),en=Ht.get(Q),Un=Ht.get(ln.__renderTarget),Wr=Ht.get(en.__renderTarget);Lt.bindFramebuffer(B.READ_FRAMEBUFFER,Un.__webglFramebuffer),Lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Wr.__webglFramebuffer);for(let Li=0;Li<wt;Li++)je&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ht.get(w).__webglTexture,J,$t+Li),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ht.get(Q).__webglTexture,Tt,Qe+Li)),B.blitFramebuffer(kt,ee,It,Ft,_e,Pe,It,Ft,B.DEPTH_BUFFER_BIT,B.NEAREST);Lt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(J!==0||w.isRenderTargetTexture||Ht.has(w)){const ln=Ht.get(w),en=Ht.get(Q);Lt.bindFramebuffer(B.READ_FRAMEBUFFER,fr),Lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ac);for(let Un=0;Un<wt;Un++)je?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ln.__webglTexture,J,$t+Un):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ln.__webglTexture,J),Pn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,en.__webglTexture,Tt,Qe+Un):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,en.__webglTexture,Tt),J!==0?B.blitFramebuffer(kt,ee,It,Ft,_e,Pe,It,Ft,B.COLOR_BUFFER_BIT,B.NEAREST):Pn?B.copyTexSubImage3D(Le,Tt,_e,Pe,Qe+Un,kt,ee,It,Ft):B.copyTexSubImage2D(Le,Tt,_e,Pe,kt,ee,It,Ft);Lt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Pn?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Le,Tt,_e,Pe,Qe,It,Ft,wt,Re,te,Ne.data):Q.isCompressedArrayTexture?B.compressedTexSubImage3D(Le,Tt,_e,Pe,Qe,It,Ft,wt,Re,Ne.data):B.texSubImage3D(Le,Tt,_e,Pe,Qe,It,Ft,wt,Re,te,Ne):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Tt,_e,Pe,It,Ft,Re,te,Ne.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Tt,_e,Pe,Ne.width,Ne.height,Re,Ne.data):B.texSubImage2D(B.TEXTURE_2D,Tt,_e,Pe,It,Ft,Re,te,Ne);B.pixelStorei(B.UNPACK_ROW_LENGTH,me),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,mn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Kn),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ce),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ta),Tt===0&&Q.generateMipmaps&&B.generateMipmap(Le),Lt.unbindTexture()},this.initRenderTarget=function(w){Ht.get(w).__webglFramebuffer===void 0&&oe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?oe.setTextureCube(w,0):w.isData3DTexture?oe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?oe.setTexture2DArray(w,0):oe.setTexture2D(w,0),Lt.unbindTexture()},this.resetState=function(){I=0,L=0,U=null,Lt.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const a=this.getContext();a.drawingBufferColorSpace=De._getDrawingBufferColorSpace(n),a.unpackColorSpace=De._getUnpackColorSpace()}}function nx(){const o=ve.useRef(null);return ve.useEffect(()=>{const n=o.current,a=matchMedia("(prefers-reduced-motion: reduce)");let s;try{s=new Xx({alpha:!0,antialias:!0})}catch{return}const u=new Nx,f=new xi(60,1,.1,150),h=new Si,d=1800,_=new Float32Array(d*3),m=new Float32Array(d),x=new Float32Array(d),p=new Float32Array(d);for(let U=0;U<d;U++)_[U*3]=(Math.random()-.5)*150,_[U*3+1]=(Math.random()-.5)*100,_[U*3+2]=-5-Math.random()*95,m[U]=.7+Math.pow(Math.random(),5)*2.8,x[U]=Math.random()*6.283,p[U]=.25+Math.random()*.75;h.setAttribute("position",new wn(_,3)),h.setAttribute("aSize",new wn(m,1)),h.setAttribute("aPhase",new wn(x,1)),h.setAttribute("aBrightness",new wn(p,1));const S=new Zi({transparent:!0,depthWrite:!1,blending:rl,uniforms:{uTime:{value:0},uPixelRatio:{value:1},uViewportWidth:{value:1}},vertexShader:`
        attribute float aSize; attribute float aPhase; attribute float aBrightness;
        uniform float uTime; uniform float uPixelRatio; uniform float uViewportWidth;
        varying float vLight; varying float vPhase;
        void main() {
          vec4 p = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * p;
          // Continuous leftward drift in CSS pixels, with depth-dependent speed.
          float speed = mix(2.0, 1.0, clamp((-p.z - 5.0) / 95.0, 0.0, 1.0));
          float span = max(2.0 + 24.0 / uViewportWidth, 150.0 * projectionMatrix[0][0] / gl_Position.w);
          float x = gl_Position.x / gl_Position.w;
          x = mod(x + span * 0.5 - uTime * speed * 2.0 / uViewportWidth, span) - span * 0.5;
          gl_Position.x = x * gl_Position.w;
          gl_PointSize = clamp(aSize * (0.65 + 12.0 / max(5.0, -p.z)), 0.8, 6.0) * 1.5 * uPixelRatio;
          vLight = aBrightness * (0.86 + 0.14 * sin(uTime * (0.5 + aBrightness) + aPhase));
          vPhase = aPhase;
        }`,fragmentShader:`
        varying float vLight; varying float vPhase;
        void main() {
          float r = length(gl_PointCoord - vec2(0.5)) * 2.0;
          float core = exp(-r*r*9.0);
          float halo = exp(-r*r*3.0) * 0.22;
          float alpha = (core + halo) * (1.0 - smoothstep(0.7,1.0,r)) * vLight;
          vec3 color = mix(vec3(0.66,0.79,1.0), vec3(1.0,0.89,0.73), sin(vPhase)*0.5+0.5);
          gl_FragColor = vec4(color, alpha);
        }`});u.add(new w0(h,S));const M=(U,A)=>U+Math.random()*(A-U),b=Array.from({length:2},()=>{const U=new Si,A=new Float32Array(72),C=new Float32Array(72);U.setAttribute("position",new wn(A,3)),U.setAttribute("color",new wn(C,3));const G=new Ox({vertexColors:!0,transparent:!0,opacity:0,blending:rl,depthWrite:!1}),Y=new nT(U,G);Y.frustumCulled=!1,Y.visible=!1,u.add(Y);const F=new Px({size:.035,color:16777215,transparent:!0,opacity:0,depthWrite:!1,blending:rl}),st=new Si().setAttribute("position",new wn(new Float32Array(3),3)),at=new w0(st,F);return at.frustumCulled=!1,at.visible=!1,u.add(at),{geometry:U,trail:A,colors:C,material:G,line:Y,head:at,headGeometry:st,headMaterial:F,start:-100,duration:1,x:0,y:0,vx:0,vy:0,light:1,tail:.2}});function R(U,A){const C=Math.random(),G=C>=.98,Y=C>=.75,F=M(0,Math.PI*2),st=M(.65,1.8);U.start=A,U.duration=G?M(.85,1.5):M(.3,1.2),U.x=M(-.85,.85),U.y=M(-.8,.85),U.vx=Math.cos(F)*st,U.vy=Math.sin(F)*st,U.light=G?1:Y?M(.65,.95):M(.18,.48),U.tail=G?.45:Y?M(.18,.32):M(.08,.2);const at=Math.random(),q=new Ue(at<.12?13361151:at>.94?16769200:16777215);for(let it=0;it<24;it++){const K=Math.pow(1-it/23,2);U.colors.set([q.r*K,q.g*K,q.b*K],it*3)}U.geometry.attributes.color.needsUpdate=!0,U.headMaterial.color.copy(q),U.headMaterial.size=G?.075:Y?.045:.025}n.appendChild(s.domElement);const y=()=>{f.aspect=n.clientWidth/Math.max(1,n.clientHeight),f.updateProjectionMatrix();const U=Math.min(devicePixelRatio,2);s.setPixelRatio(U),S.uniforms.uPixelRatio.value=U,S.uniforms.uViewportWidth.value=Math.max(1,n.clientWidth),s.setSize(n.clientWidth,n.clientHeight),a.matches&&s.render(u,f)},v=new ResizeObserver(y);v.observe(n);let z=0,O=0,D=M(8,35);function H(){const U=new Date,A=(U.getUTCMonth()+1)*100+U.getUTCDate(),C=A>=810&&A<=814||A>=1212&&A<=1215||A>=103&&A<=105||A>=1116&&A<=1118||A>=1020&&A<=1022;return Math.max(4,-Math.log(Math.max(1e-6,1-Math.random()))*(C?20:45))}const I=U=>{const A=O?Math.min((U-O)/1e3,.05):0;O=U,a.matches||(z+=A),S.uniforms.uTime.value=z,!a.matches&&z>=D&&(R(b[0],z),Math.random()<.12&&R(b[1],z+M(.25,.9)),D=z+H());const C=18*Math.tan(Math.PI/6),G=C*f.aspect;for(const Y of b){const F=z-Y.start;if(Y.line.visible=Y.head.visible=!a.matches&&F>=0&&F<Y.duration,!Y.line.visible)continue;for(let q=0;q<24;q++){const it=Math.max(0,F-q/23*Y.tail);Y.trail.set([Y.x*G+it*Y.vx*C,Y.y*C+it*Y.vy*C,-18],q*3)}Y.geometry.attributes.position.needsUpdate=!0;const st=Math.min(1,F/.07)*Math.min(1,(Y.duration-F)/.18)*Y.light;Y.material.opacity=st,Y.headMaterial.opacity=st;const at=Y.headGeometry.attributes.position;at.setXYZ(0,Y.trail[0],Y.trail[1],-18),at.needsUpdate=!0}s.render(u,f)},L=()=>{if(O=0,s.setAnimationLoop(a.matches?null:I),a.matches){for(const U of b)U.line.visible=U.head.visible=!1;s.render(u,f)}};return y(),L(),a.addEventListener("change",L),()=>{a.removeEventListener("change",L),v.disconnect(),s.setAnimationLoop(null),h.dispose(),S.dispose();for(const U of b)U.geometry.dispose(),U.material.dispose(),U.headGeometry.dispose(),U.headMaterial.dispose();s.dispose(),s.domElement.remove()}},[]),lt.jsx("div",{className:"particles",ref:o,"aria-hidden":"true"})}const XR={"Europe/Stockholm":[59.3293,18.0686],"Asia/Tokyo":[35.6762,139.6503],"Asia/Riyadh":[21.3891,39.8579],"America/New_York":[40.7128,-74.006],"Europe/London":[51.5072,-.1276]},ix=new Map;function kR(o){return[71,73,75,77,85,86].includes(o)?"snow":o>=51?"rain":o===45||o===48?"fog":o>=2?"cloud":"clear"}function ax({zone:o,onCondition:n}){const[a,s]=ve.useState(null),u=ve.useRef(null);return ve.useEffect(()=>{s(null);const f=XR[o];if(!f)return;let h=!0;const d=new AbortController;async function _(){const x=ix.get(o);if(x&&Date.now()-x.time<9e5){h&&s(x.kind);return}try{const p=await fetch("https://api.open-meteo.com/v1/forecast?latitude="+f[0]+"&longitude="+f[1]+"&current=weather_code",{signal:d.signal});if(!p.ok)throw Error();const S=await p.json();if(!Number.isFinite(S.current?.weather_code))throw Error();const M=kR(S.current.weather_code);ix.set(o,{kind:M,time:Date.now()}),h&&s(M)}catch{h&&s(x&&Date.now()-x.time<36e5?x.kind:null)}}_();const m=setInterval(_,9e5);return()=>{h=!1,d.abort(),clearInterval(m)}},[o]),ve.useEffect(()=>{n(a===null||a==="clear")},[a,n]),ve.useEffect(()=>{const f=u.current;if(!f||!(a==="rain"||a==="snow"))return;const h=f.getContext("2d");if(!h)return;let d=0,_=0,m=0,x=0;const p=a==="snow",S=matchMedia("(prefers-reduced-motion: reduce)").matches,M=Array.from({length:p?95:140},()=>({x:Math.random(),y:Math.random(),v:.5+Math.random(),s:Math.random()}));function b(){const v=Math.min(devicePixelRatio,2);d=f.clientWidth,_=f.clientHeight,f.width=d*v,f.height=_*v,h.setTransform(v,0,0,v,0,0)}function R(v){const z=x?Math.min((v-x)/1e3,.05):0;x=v,h.clearRect(0,0,d,_);for(const O of M){S||(O.y=(O.y+z*O.v*(p?.035:.65))%1,O.x=(O.x+z*(p?.008:-.025)+1)%1);const D=O.x*d,H=O.y*_;h.beginPath(),p?(h.fillStyle="rgba(230,240,255,"+(.15+O.s*.4)+")",h.arc(D,H,1+O.s*2,0,Math.PI*2),h.fill()):(h.strokeStyle="rgba(180,210,240,"+(.08+O.s*.2)+")",h.lineWidth=.7,h.moveTo(D,H),h.lineTo(D-3,H+10+O.s*14),h.stroke())}S||(m=requestAnimationFrame(R))}b(),R(0);const y=new ResizeObserver(()=>{b(),S&&R(0)});return y.observe(f),()=>{cancelAnimationFrame(m),y.disconnect()}},[a]),a?lt.jsx("div",{className:"weather-layer weather-"+a,"aria-hidden":"true",children:(a==="rain"||a==="snow")&&lt.jsx("canvas",{ref:u})}):null}const qR=`
uniform float t;uniform vec2 res;uniform vec3 tint;uniform int mode;
varying vec2 v;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*noise(p);p=mat2(1.6,-1.2,1.2,1.6)*p;a*=.5;}return s;}
void main(){vec2 p=(v-.5)*vec2(res.x/res.y,1.);float time=t*.12;vec3 c=vec3(0.);float a=0.;
if(mode==0){for(int i=0;i<7;i++){float k=float(i);float y=p.y+.28*sin(p.x*3.+k*.48+time)+.09*sin(p.x*7.-time+k*.7)+.12*p.x-k*.075+.23;float band=exp(-abs(y)*18.);float fold=.35+.65*pow(.5+.5*sin(y*90.+p.x*4.+k),2.);c+=band*fold*mix(tint,vec3(1.,.84,.62),.22+k*.035)*.7;a+=band*.35;}}
else if(mode==1){for(int i=0;i<4;i++){float k=float(i);float ridge=.12+.12*sin(p.x*4.+time+k*.6)+.06*sin(p.x*10.-time+k)+k*.08;float d=p.y-ridge;float curtain=exp(-abs(d)*9.)*smoothstep(-.35,-.02,d);float rays=.3+.7*fb(vec2(p.x*55.+k*8.,p.y*2.+time));vec3 hue=mix(tint,vec3(.18,.85,.66),.48+.12*sin(k));c+=curtain*rays*hue*.85;a+=curtain*.5;}}
else{vec2 q=p*3.;vec2 warp=vec2(fb(q+time),fb(q+vec2(4.,2.)-time));float f=fb(q+warp*3.);float vein=pow(.5+.5*sin(f*24.+warp.x*4.),9.);float pool=smoothstep(.25,.75,f);c=mix(tint*.16,mix(tint,vec3(.12,.45,.65),.4),pool)*.65+vein*vec3(.8,.58,.29)*.55;a=.75;}
float vign=1.-.55*smoothstep(.25,1.2,length(p));gl_FragColor=vec4(clamp(c*vign,0.,1.),clamp(a*vign,0.,.85));}
`;function rx({scene:o}){const n=ve.useRef(null);return ve.useEffect(()=>{const a=n.current;if(!a)return;let s;try{s=new Xx({alpha:!0,antialias:!1,premultipliedAlpha:!1})}catch{return}s.setPixelRatio(Math.min(devicePixelRatio,1.5)),a.appendChild(s.domElement);const u=new Nx,f=new Bp,h={t:{value:0},res:{value:new He(1,1)},tint:{value:new Ue("#8066aa")},mode:{value:o==="silk"?0:o==="aurora"?1:2}},d=new Zi({uniforms:h,transparent:!0,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:qR}),_=new _l(2,2);u.add(new ji(_,d));const m=()=>{const y=Math.max(1,a.clientWidth),v=Math.max(1,a.clientHeight);s.setSize(y,v),h.res.value.set(y,v)};m();const x=new ResizeObserver(m);x.observe(a);const p=matchMedia("(prefers-reduced-motion: reduce)").matches;let S=0,M=0;const b=performance.now();function R(y){if(y-M>32||!M){M=y,h.t.value=p?0:(y-b)/1e3;const v=getComputedStyle(a).getPropertyValue("--glow").trim();v&&h.tint.value.setStyle(v),s.render(u,f)}S=requestAnimationFrame(R)}return S=requestAnimationFrame(R),()=>{cancelAnimationFrame(S),x.disconnect(),_.dispose(),d.dispose(),s.dispose(),s.domElement.remove()}},[o]),lt.jsx("div",{ref:n,className:"living-art","aria-hidden":"true"})}function YR(){const[o,n]=ve.useState(()=>new Date);return ve.useEffect(()=>{const a=()=>n(new Date);a();const s=window.setInterval(a,1e3);return()=>window.clearInterval(s)},[]),o}const kx=["auto","dusk","ocean","dawn","space","mono"],Rp=["silk","aurora","fluid"],sx=[...kx,...Rp],zd=["classic","full","minimal"],il=[["Local time",Intl.DateTimeFormat().resolvedOptions().timeZone],["Stockholm","Europe/Stockholm"],["Tokyo","Asia/Tokyo"],["Mecca","Asia/Riyadh"],["New York","America/New_York"],["London","Europe/London"]],ox=()=>{},lx="http://localhost:5080";function ux(o){try{return new Intl.DateTimeFormat("en",{timeZone:o}),!0}catch{return!1}}const Br=[{h:0,c:["#47346c","#1c193e","#0b0c1e","#e1d9f9"]},{h:4,c:["#47346c","#1c193e","#0b0c1e","#e1d9f9"]},{h:7,c:["#e8b18b","#986d88","#393b61","#fff1db"]},{h:11,c:["#315f78","#163445","#0a1a2a","#cbe3ec"]},{h:16,c:["#315f78","#163445","#0a1a2a","#cbe3ec"]},{h:19,c:["#92603d","#332a35","#0b111c","#e9dfcf"]},{h:23,c:["#47346c","#1c193e","#0b0c1e","#e1d9f9"]},{h:24,c:["#47346c","#1c193e","#0b0c1e","#e1d9f9"]}],WR={"Europe/Stockholm":[59.3293,18.0686],"Asia/Tokyo":[35.6762,139.6503],"Asia/Riyadh":[21.3891,39.8579],"America/New_York":[40.7128,-74.006],"Europe/London":[51.5072,-.1276]};function jR(o,n){const a=new Intl.DateTimeFormat("en-GB",{timeZone:n,hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}).formatToParts(o),s=S=>Number(a.find(M=>M.type===S)?.value||0);let u=s("hour")+s("minute")/60+s("second")/3600;const f=WR[n];if(f){const S=new Intl.DateTimeFormat("en-CA",{timeZone:n,year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(o),M=H=>Number(S.find(I=>I.type===H)?.value),R=(Date.UTC(M("year"),M("month")-1,M("day"))-Date.UTC(M("year"),0,1))/864e5+1,y=2*Math.PI/365*(R-1),v=229.18*(75e-6+.001868*Math.cos(y)-.032077*Math.sin(y)-.014615*Math.cos(2*y)-.040849*Math.sin(2*y)),z=.006918-.399912*Math.cos(y)+.070257*Math.sin(y)-.006758*Math.cos(2*y)+907e-6*Math.sin(2*y)-.002697*Math.cos(3*y)+.00148*Math.sin(3*y),O=f[0]*Math.PI/180,D=(Math.cos(90.833*Math.PI/180)-Math.sin(O)*Math.sin(z))/(Math.cos(O)*Math.cos(z));if(D>=-1&&D<=1){const H=720-4*f[1]-v,I=4*Math.acos(D)*180/Math.PI,L=o.getUTCHours()+o.getUTCMinutes()/60+o.getUTCSeconds()/3600,U=(u-L+36)%24-12,A=(H-I)/60+U,C=(H+I)/60+U,G=[0,Math.max(0,A-1.5),A,Math.min(A+2,(A+C)/2),Math.max(C-2,(A+C)/2),C,Math.min(24,C+1.5),24],Y=G.findIndex(F=>F>u);if(Y>0){const F=(u-G[Y-1])/(G[Y]-G[Y-1]);u=Br[Y-1].h+F*(Br[Y].h-Br[Y-1].h)}}}const h=Br.findIndex(S=>S.h>u),d=Br[Math.max(0,h-1)],_=Br[h<0?Br.length-1:h],m=d===_?0:(u-d.h)/(_.h-d.h),x=(S,M)=>"rgb("+[1,3,5].map(b=>Math.round(parseInt(S.slice(b,b+2),16)*(1-m)+parseInt(M.slice(b,b+2),16)*m)).join(",")+")",p=d.c.map((S,M)=>x(S,_.c[M]));return{"--glow":p[0],"--mid":p[1],"--dark":p[2],color:p[3]}}function ZR(){const o=new URLSearchParams(location.search),[n,a]=ve.useState(ux(o.get("zone")||"")?o.get("zone"):il[0][1]),[s,u]=ve.useState(sx.find(F=>F===o.get("scene"))||"auto"),[f,h]=ve.useState(zd.find(F=>F===o.get("face"))||"classic"),[d,_]=ve.useState(()=>{let F=o.get("clock");if(!F)try{F=localStorage.getItem("justtime.clock")}catch{}return zM(F)?F:"classic"}),m=o.get("mode")==="wallpaper",[x,p]=ve.useState(o.get("view")==="journey"?"journey":"clock"),[S,M]=ve.useState(!1),[b,R]=ve.useState(()=>o.has("stars")?o.get("stars")!=="0":!0),y=YR(),[v,z]=ve.useState(""),[O,D]=ve.useState(!1),[H,I]=ve.useState(()=>o.has("pulse")?o.get("pulse")==="1":(()=>{try{return localStorage.getItem("justtime.pulse")==="1"}catch{return!1}})());ve.useEffect(()=>{try{localStorage.setItem("justtime.clock",d)}catch{}},[d]),ve.useEffect(()=>{try{localStorage.setItem("justtime.pulse",H?"1":"0")}catch{}},[H]),ve.useEffect(()=>{let F;const st=()=>{D(!1),window.clearTimeout(F),F=window.setTimeout(()=>{!S&&!document.activeElement?.matches("button:focus-visible,select:focus-visible,a:focus-visible")&&D(!0)},5e3)},at=["pointermove","pointerdown","keydown","focusin","touchstart"];return at.forEach(q=>window.addEventListener(q,st)),st(),()=>{window.clearTimeout(F),at.forEach(q=>window.removeEventListener(q,st))}},[S]),ve.useEffect(()=>{const F=new URLSearchParams(location.search).get("design");F&&fetch(lx+"/api/designs/"+encodeURIComponent(F)).then(st=>{if(!st.ok)throw Error();return st.json()}).then(st=>{sx.includes(st.scene)&&u(st.scene),zd.includes(st.face)&&h(st.face),ux(st.zone)&&a(st.zone)}).catch(()=>z("Saved design unavailable."))},[]);const L=Rp.some(F=>F===s),U=s==="auto"||L?"auto":s,A=s==="auto"||L?jR(y,n):void 0;async function C(F=!1){try{const st=new URL(location.href);if(st.search="",F){const at=await fetch(lx+"/api/designs",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({scene:s,face:f,zone:n})});if(!at.ok)throw Error();st.searchParams.set("design",(await at.json()).id),st.searchParams.set("clock",d)}else for(const[at,q]of Object.entries({scene:s,face:f,zone:n,clock:d,pulse:H?"1":"0",stars:b?"1":"0"}))st.searchParams.set(at,q);await navigator.clipboard.writeText(st.href),z("Link copied.")}catch{z("Could not share. Check API or clipboard permissions.")}}function G(){const F=new URL(location.href);F.searchParams.delete("mode"),location.replace(F.href)}ve.useEffect(()=>{if(!m)return;const F=st=>{st.key==="Escape"&&G()};return window.addEventListener("keydown",F),()=>window.removeEventListener("keydown",F)},[m]);function Y(){const F=new URL(location.href);F.search="";for(const[st,at]of Object.entries({mode:"wallpaper",scene:s,face:f,zone:n,clock:d,pulse:H?"1":"0",stars:b?"1":"0"}))F.searchParams.set(st,at);window.open(F.href,"_blank","noopener,noreferrer")}return ve.useEffect(()=>{if(!S)return;const F=st=>{st.key==="Escape"&&M(!1)};return window.addEventListener("keydown",F),()=>window.removeEventListener("keydown",F)},[S]),m?lt.jsxs("main",{className:"stage "+U+(O?" silent":""),style:{...A,padding:0},children:[L&&lt.jsx(rx,{scene:s}),b&&lt.jsx(nx,{}),s==="auto"&&lt.jsx(ax,{zone:n,onCondition:ox}),lt.jsx("button",{type:"button",className:"wallpaper-exit","aria-label":"Exit wallpaper mode",onClick:G,style:{position:"absolute",top:16,left:16,zIndex:2,background:"transparent",border:0,color:"inherit",fontSize:26,fontWeight:300,lineHeight:1,padding:8},children:"×"}),lt.jsxs("section",{className:"center",children:[lt.jsx(n0,{zone:n,face:f,design:d,pulseEnabled:H,now:y}),lt.jsx("div",{className:"date",children:y.toLocaleDateString("en-GB",{timeZone:n,weekday:"long",day:"numeric",month:"long"})})]})]}):lt.jsxs("main",{className:"stage "+U+(x==="journey"?" journey-stage":"")+(O&&!S?" silent":""),style:A,children:[L&&lt.jsx(rx,{scene:s})," ",b&&lt.jsx(nx,{}),s==="auto"&&lt.jsx(ax,{zone:n,onCondition:ox}),lt.jsxs("header",{children:[lt.jsx("a",{href:location.pathname,className:"brand",children:"JUSTTIME"}),lt.jsxs("nav",{"aria-label":"Experiences",children:[lt.jsx("button",{"aria-pressed":x==="clock",onClick:()=>{p("clock"),M(!1)},children:"Clock"}),lt.jsx("button",{"aria-pressed":x==="journey",onClick:()=>{p("journey"),M(!1)},children:"Journey"}),lt.jsx("button",{className:"studio-toggle","aria-label":"Open Studio","aria-expanded":S,onClick:()=>M(!S),children:lt.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",children:[lt.jsx("path",{d:"M4 6h16M4 12h16M4 18h16"}),lt.jsx("circle",{cx:"8",cy:"6",r:"2",fill:"#171a27"}),lt.jsx("circle",{cx:"16",cy:"12",r:"2",fill:"#171a27"}),lt.jsx("circle",{cx:"10",cy:"18",r:"2",fill:"#171a27"})]})})]})]}),lt.jsxs("section",{className:"center",children:[lt.jsx("div",{className:"city",children:il.find(F=>F[1]===n&&F[0]!=="Local time")?.[0]||n.replaceAll("_"," ").split("/").pop()}),lt.jsx(n0,{zone:n,face:f,design:d,pulseEnabled:H,now:y}),lt.jsx("div",{className:"date",children:y.toLocaleDateString("en-GB",{timeZone:n,weekday:"long",day:"numeric",month:"long"})})]}),x==="journey"&&lt.jsx(IM,{now:y,zone:n,silent:O&&!S}),S&&lt.jsxs(lt.Fragment,{children:[lt.jsx("button",{className:"studio-backdrop","aria-label":"Close Studio",onClick:()=>M(!1)}),lt.jsxs("aside",{className:"studio-drawer","aria-label":"Studio",children:[lt.jsxs("div",{className:"studio-heading",children:[lt.jsxs("div",{children:[lt.jsx("h2",{children:"Studio"}),lt.jsx("p",{children:"Make time your own."})]}),lt.jsx("button",{"aria-label":"Close Studio",onClick:()=>M(!1),children:"×"})]}),lt.jsxs("section",{children:[lt.jsx("h3",{children:"Time & Location"}),lt.jsxs("label",{children:["City",lt.jsxs("select",{value:n,onChange:F=>a(F.target.value),children:[il.filter(([F,st])=>F!=="Local time"||!il.slice(1).some(at=>at[1]===st)).map(([F,st])=>lt.jsx("option",{value:st,children:F},F)),!il.some(F=>F[1]===n)&&lt.jsx("option",{value:n,children:n})]})]})]}),lt.jsxs("section",{children:[lt.jsx("h3",{children:"Appearance"}),lt.jsx("label",{children:"Clock Design"}),lt.jsx("div",{className:"studio-faces",children:cx.map(([F,st])=>lt.jsx("button",{"aria-pressed":d===F,onClick:()=>_(F),children:st},F))}),lt.jsx("label",{children:"Numbers"}),lt.jsx("div",{className:"studio-faces",children:zd.map(F=>lt.jsx("button",{"aria-pressed":f===F,onClick:()=>h(F),children:F},F))}),lt.jsx("label",{children:"Atmosphere"}),lt.jsx("div",{className:"scene-grid",children:kx.map(F=>lt.jsxs("button",{"aria-pressed":s===F,onClick:()=>u(F),children:[lt.jsx("span",{className:"scene-preview preview-"+F}),F]},F))}),lt.jsx("label",{children:"Living Art"}),lt.jsx("div",{className:"scene-grid",children:Rp.map(F=>lt.jsxs("button",{"aria-pressed":s===F,onClick:()=>u(F),children:[lt.jsx("span",{className:"scene-preview preview-"+F}),F]},F))})]}),lt.jsxs("section",{children:[lt.jsx("h3",{children:"Effects"}),lt.jsxs("label",{className:"studio-check",children:[lt.jsx("input",{type:"checkbox",checked:b,onChange:F=>R(F.target.checked)})," ","Moving stars"]}),lt.jsxs("label",{className:"studio-check",children:[lt.jsx("input",{type:"checkbox",checked:H,onChange:F=>I(F.target.checked)})," ","Time Pulse"]})]}),lt.jsxs("section",{children:[lt.jsx("h3",{children:"Display & Sharing"}),lt.jsx("button",{onClick:Y,children:"Wallpaper Mode"}),lt.jsx("button",{onClick:()=>C(),children:"Copy link"}),lt.jsx("button",{onClick:()=>C(!0),children:"Save & share"}),lt.jsx("div",{role:"status",children:v})]})]})]}),lt.jsx("footer",{children:"THE ART OF TIME"})]})}PM.createRoot(document.getElementById("root")).render(lt.jsx(ZR,{}));
