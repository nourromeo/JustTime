(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))s(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function a(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(u){if(u.ep)return;u.ep=!0;const f=a(u);fetch(u.href,f)}})();var qh={exports:{}},Wo={};var zv;function iM(){if(zv)return Wo;zv=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.fragment");function a(s,u,f){var h=null;if(f!==void 0&&(h=""+f),u.key!==void 0&&(h=""+u.key),"key"in u){f={};for(var d in u)d!=="key"&&(f[d]=u[d])}else f=u;return u=f.ref,{$$typeof:o,type:s,key:h,ref:u!==void 0?u:null,props:f}}return Wo.Fragment=n,Wo.jsx=a,Wo.jsxs=a,Wo}var Pv;function aM(){return Pv||(Pv=1,qh.exports=iM()),qh.exports}var re=aM(),kh={exports:{}},jo={},Yh={exports:{}},Wh={};var Iv;function rM(){return Iv||(Iv=1,(function(o){function n(W,at){var Z=W.length;W.push(at);t:for(;0<Z;){var _t=Z-1>>>1,St=W[_t];if(0<u(St,at))W[_t]=at,W[Z]=St,Z=_t;else break t}}function a(W){return W.length===0?null:W[0]}function s(W){if(W.length===0)return null;var at=W[0],Z=W.pop();if(Z!==at){W[0]=Z;t:for(var _t=0,St=W.length,Ht=St>>>1;_t<Ht;){var se=2*(_t+1)-1,Te=W[se],z=se+1,ct=W[z];if(0>u(Te,Z))z<St&&0>u(ct,Te)?(W[_t]=ct,W[z]=Z,_t=z):(W[_t]=Te,W[se]=Z,_t=se);else if(z<St&&0>u(ct,Z))W[_t]=ct,W[z]=Z,_t=z;else break t}}return at}function u(W,at){var Z=W.sortIndex-at.sortIndex;return Z!==0?Z:W.id-at.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var _=[],g=[],v=1,m=null,x=3,M=!1,A=!1,C=!1,y=!1,S=typeof setTimeout=="function"?setTimeout:null,B=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function R(W){for(var at=a(g);at!==null;){if(at.callback===null)s(g);else if(at.startTime<=W)s(g),at.sortIndex=at.expirationTime,n(_,at);else break;at=a(g)}}function F(W){if(C=!1,R(W),!A)if(a(_)!==null)A=!0,I||(I=!0,it());else{var at=a(g);at!==null&&lt(F,at.startTime-W)}}var I=!1,O=-1,k=5,D=-1;function w(){return y?!0:!(o.unstable_now()-D<k)}function V(){if(y=!1,I){var W=o.unstable_now();D=W;var at=!0;try{t:{A=!1,C&&(C=!1,B(O),O=-1),M=!0;var Z=x;try{e:{for(R(W),m=a(_);m!==null&&!(m.expirationTime>W&&w());){var _t=m.callback;if(typeof _t=="function"){m.callback=null,x=m.priorityLevel;var St=_t(m.expirationTime<=W);if(W=o.unstable_now(),typeof St=="function"){m.callback=St,R(W),at=!0;break e}m===a(_)&&s(_),R(W)}else s(_);m=a(_)}if(m!==null)at=!0;else{var Ht=a(g);Ht!==null&&lt(F,Ht.startTime-W),at=!1}}break t}finally{m=null,x=Z,M=!1}at=void 0}}finally{at?it():I=!1}}}var it;if(typeof P=="function")it=function(){P(V)};else if(typeof MessageChannel<"u"){var ut=new MessageChannel,gt=ut.port2;ut.port1.onmessage=V,it=function(){gt.postMessage(null)}}else it=function(){S(V,0)};function lt(W,at){O=S(function(){W(o.unstable_now())},at)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(W){W.callback=null},o.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):k=0<W?Math.floor(1e3/W):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(W){switch(x){case 1:case 2:case 3:var at=3;break;default:at=x}var Z=x;x=at;try{return W()}finally{x=Z}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(W,at){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var Z=x;x=W;try{return at()}finally{x=Z}},o.unstable_scheduleCallback=function(W,at,Z){var _t=o.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?_t+Z:_t):Z=_t,W){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=Z+St,W={id:v++,callback:at,priorityLevel:W,startTime:Z,expirationTime:St,sortIndex:-1},Z>_t?(W.sortIndex=Z,n(g,W),a(_)===null&&W===a(g)&&(C?(B(O),O=-1):C=!0,lt(F,Z-_t))):(W.sortIndex=St,n(_,W),A||M||(A=!0,I||(I=!0,it()))),W},o.unstable_shouldYield=w,o.unstable_wrapCallback=function(W){var at=x;return function(){var Z=x;x=at;try{return W.apply(this,arguments)}finally{x=Z}}}})(Wh)),Wh}var Bv;function sM(){return Bv||(Bv=1,Yh.exports=rM()),Yh.exports}var jh={exports:{}},le={};var Fv;function oM(){if(Fv)return le;Fv=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),_=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),M=Symbol.iterator;function A(z){return z===null||typeof z!="object"?null:(z=M&&z[M]||z["@@iterator"],typeof z=="function"?z:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,S={};function B(z,ct,J){this.props=z,this.context=ct,this.refs=S,this.updater=J||C}B.prototype.isReactComponent={},B.prototype.setState=function(z,ct){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,ct,"setState")},B.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function P(){}P.prototype=B.prototype;function R(z,ct,J){this.props=z,this.context=ct,this.refs=S,this.updater=J||C}var F=R.prototype=new P;F.constructor=R,y(F,B.prototype),F.isPureReactComponent=!0;var I=Array.isArray;function O(){}var k={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function w(z,ct,J){var nt=J.ref;return{$$typeof:o,type:z,key:ct,ref:nt!==void 0?nt:null,props:J}}function V(z,ct){return w(z.type,ct,z.props)}function it(z){return typeof z=="object"&&z!==null&&z.$$typeof===o}function ut(z){var ct={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(J){return ct[J]})}var gt=/\/+/g;function lt(z,ct){return typeof z=="object"&&z!==null&&z.key!=null?ut(""+z.key):ct.toString(36)}function W(z){switch(z.status){case"fulfilled":return z.value;case"rejected":throw z.reason;default:switch(typeof z.status=="string"?z.then(O,O):(z.status="pending",z.then(function(ct){z.status==="pending"&&(z.status="fulfilled",z.value=ct)},function(ct){z.status==="pending"&&(z.status="rejected",z.reason=ct)})),z.status){case"fulfilled":return z.value;case"rejected":throw z.reason}}throw z}function at(z,ct,J,nt,yt){var Ut=typeof z;(Ut==="undefined"||Ut==="boolean")&&(z=null);var bt=!1;if(z===null)bt=!0;else switch(Ut){case"bigint":case"string":case"number":bt=!0;break;case"object":switch(z.$$typeof){case o:case n:bt=!0;break;case v:return bt=z._init,at(bt(z._payload),ct,J,nt,yt)}}if(bt)return yt=yt(z),bt=nt===""?"."+lt(z,0):nt,I(yt)?(J="",bt!=null&&(J=bt.replace(gt,"$&/")+"/"),at(yt,ct,J,"",function(L){return L})):yt!=null&&(it(yt)&&(yt=V(yt,J+(yt.key==null||z&&z.key===yt.key?"":(""+yt.key).replace(gt,"$&/")+"/")+bt)),ct.push(yt)),1;bt=0;var Mt=nt===""?".":nt+":";if(I(z))for(var kt=0;kt<z.length;kt++)nt=z[kt],Ut=Mt+lt(nt,kt),bt+=at(nt,ct,J,Ut,yt);else if(kt=A(z),typeof kt=="function")for(z=kt.call(z),kt=0;!(nt=z.next()).done;)nt=nt.value,Ut=Mt+lt(nt,kt++),bt+=at(nt,ct,J,Ut,yt);else if(Ut==="object"){if(typeof z.then=="function")return at(W(z),ct,J,nt,yt);throw ct=String(z),Error("Objects are not valid as a React child (found: "+(ct==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":ct)+"). If you meant to render a collection of children, use an array instead.")}return bt}function Z(z,ct,J){if(z==null)return z;var nt=[],yt=0;return at(z,nt,"","",function(Ut){return ct.call(J,Ut,yt++)}),nt}function _t(z){if(z._status===-1){var ct=z._result,J=ct();J.then(function(nt){(z._status===0||z._status===-1)&&(z._status=1,z._result=nt,J.status===void 0&&(J.status="fulfilled",J.value=nt))},function(nt){(z._status===0||z._status===-1)&&(z._status=2,z._result=nt,J.status===void 0&&(J.status="rejected",J.reason=nt))}),z._status===-1&&(z._status=0,z._result=J)}if(z._status===1)return z._result.default;throw z._result}var St=typeof reportError=="function"?reportError:function(z){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ct=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof z=="object"&&z!==null&&typeof z.message=="string"?String(z.message):String(z),error:z});if(!window.dispatchEvent(ct))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",z);return}console.error(z)};function Ht(z){var ct=k.T,J={};J.types=ct!==null?ct.types:null,k.T=J;try{var nt=z(),yt=k.S;yt!==null&&yt(J,nt),typeof nt=="object"&&nt!==null&&typeof nt.then=="function"&&nt.then(O,St)}catch(Ut){St(Ut)}finally{ct!==null&&J.types!==null&&(ct.types=J.types),k.T=ct}}function se(z){var ct=k.T;if(ct!==null){var J=ct.types;J===null?ct.types=[z]:J.indexOf(z)===-1&&J.push(z)}else Ht(se.bind(null,z))}var Te={map:Z,forEach:function(z,ct,J){Z(z,function(){ct.apply(this,arguments)},J)},count:function(z){var ct=0;return Z(z,function(){ct++}),ct},toArray:function(z){return Z(z,function(ct){return ct})||[]},only:function(z){if(!it(z))throw Error("React.Children.only expected to receive a single React element child.");return z}};return le.Activity=m,le.Children=Te,le.Component=B,le.Fragment=a,le.Profiler=u,le.PureComponent=R,le.StrictMode=s,le.Suspense=_,le.ViewTransition=x,le.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=k,le.__COMPILER_RUNTIME={__proto__:null,c:function(z){return k.H.useMemoCache(z)}},le.addTransitionType=se,le.cache=function(z){return function(){return z.apply(null,arguments)}},le.cacheSignal=function(){return null},le.cloneElement=function(z,ct,J){if(z==null)throw Error("The argument must be a React element, but you passed "+z+".");var nt=y({},z.props),yt=z.key;if(ct!=null)for(Ut in ct.key!==void 0&&(yt=""+ct.key),ct)!D.call(ct,Ut)||Ut==="key"||Ut==="__self"||Ut==="__source"||Ut==="ref"&&ct.ref===void 0||(nt[Ut]=ct[Ut]);var Ut=arguments.length-2;if(Ut===1)nt.children=J;else if(1<Ut){for(var bt=Array(Ut),Mt=0;Mt<Ut;Mt++)bt[Mt]=arguments[Mt+2];nt.children=bt}return w(z.type,yt,nt)},le.createContext=function(z){return z={$$typeof:h,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null},z.Provider=z,z.Consumer={$$typeof:f,_context:z},z},le.createElement=function(z,ct,J){var nt,yt={},Ut=null;if(ct!=null)for(nt in ct.key!==void 0&&(Ut=""+ct.key),ct)D.call(ct,nt)&&nt!=="key"&&nt!=="__self"&&nt!=="__source"&&(yt[nt]=ct[nt]);var bt=arguments.length-2;if(bt===1)yt.children=J;else if(1<bt){for(var Mt=Array(bt),kt=0;kt<bt;kt++)Mt[kt]=arguments[kt+2];yt.children=Mt}if(z&&z.defaultProps)for(nt in bt=z.defaultProps,bt)yt[nt]===void 0&&(yt[nt]=bt[nt]);return w(z,Ut,yt)},le.createRef=function(){return{current:null}},le.forwardRef=function(z){return{$$typeof:d,render:z}},le.isValidElement=it,le.lazy=function(z){return{$$typeof:v,_payload:{_status:-1,_result:z},_init:_t}},le.memo=function(z,ct){return{$$typeof:g,type:z,compare:ct===void 0?null:ct}},le.startTransition=Ht,le.unstable_useCacheRefresh=function(){return k.H.useCacheRefresh()},le.use=function(z){return k.H.use(z)},le.useActionState=function(z,ct,J){return k.H.useActionState(z,ct,J)},le.useCallback=function(z,ct){return k.H.useCallback(z,ct)},le.useContext=function(z){return k.H.useContext(z)},le.useDebugValue=function(){},le.useDeferredValue=function(z,ct){return k.H.useDeferredValue(z,ct)},le.useEffect=function(z,ct){return k.H.useEffect(z,ct)},le.useEffectEvent=function(z){return k.H.useEffectEvent(z)},le.useId=function(){return k.H.useId()},le.useImperativeHandle=function(z,ct,J){return k.H.useImperativeHandle(z,ct,J)},le.useInsertionEffect=function(z,ct){return k.H.useInsertionEffect(z,ct)},le.useLayoutEffect=function(z,ct){return k.H.useLayoutEffect(z,ct)},le.useMemo=function(z,ct){return k.H.useMemo(z,ct)},le.useOptimistic=function(z,ct){return k.H.useOptimistic(z,ct)},le.useReducer=function(z,ct,J){return k.H.useReducer(z,ct,J)},le.useRef=function(z){return k.H.useRef(z)},le.useState=function(z){return k.H.useState(z)},le.useSyncExternalStore=function(z,ct,J){return k.H.useSyncExternalStore(z,ct,J)},le.useTransition=function(){return k.H.useTransition()},le.version="19.3.1",le}var Hv;function xp(){return Hv||(Hv=1,jh.exports=oM()),jh.exports}var Zh={exports:{}},Rn={};var Gv;function lM(){if(Gv)return Rn;Gv=1;var o=xp();function n(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)m+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var s={d:{f:a,r:function(){throw Error(n(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,m,x){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:M==null?null:M===h?h:""+M,children:v,containerInfo:m,implementation:x}}var _=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Rn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Rn.browser=function(v){return{$$typeof:f,_reason:v}},Rn.createPortal=function(v,m){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(n(299));return d(v,m,null,x)},Rn.flushSync=function(v){var m=_.T,x=s.p;try{if(_.T=null,s.p=2,v)return v()}finally{_.T=m,s.p=x,s.d.f()}},Rn.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(v,m))},Rn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},Rn.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var x=m.as,M=g(x,m.crossOrigin),A=typeof m.integrity=="string"?m.integrity:void 0,C=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;x==="style"?s.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:M,integrity:A,fetchPriority:C}):x==="script"&&s.d.X(v,{crossOrigin:M,integrity:A,fetchPriority:C,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Rn.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var x=g(m.as,m.crossOrigin);s.d.M(v,{crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(v)},Rn.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var x=m.as,M=g(x,m.crossOrigin);s.d.L(v,x,{crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Rn.preloadModule=function(v,m){if(typeof v=="string")if(m){var x=g(m.as,m.crossOrigin);s.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(v)},Rn.requestFormReset=function(v){s.d.r(v)},Rn.unstable_batchedUpdates=function(v,m){return v(m)},Rn.useFormState=function(v,m,x){return _.H.useFormState(v,m,x)},Rn.useFormStatus=function(){return _.H.useHostTransitionStatus()},Rn.version="19.3.1",Rn}var Vv;function uM(){if(Vv)return Zh.exports;Vv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),Zh.exports=lM(),Zh.exports}var Xv;function cM(){if(Xv)return jo;Xv=1;var o=sM(),n=xp(),a=uM();function s(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)e+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var e=t,i=e;i&&!i.alternate;)e=i,(e.flags&4098)!==0&&(t=e.return),i=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function h(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function d(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function _(t){if(f(t)!==t)throw Error(s(188))}function g(t){var e=t.alternate;if(!e){if(e=f(t),e===null)throw Error(s(188));return e!==t?null:t}for(var i=t,r=e;;){var l=i.return;if(l===null)break;var c=l.alternate;if(c===null){if(r=l.return,r!==null){i=r;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===i)return _(l),t;if(c===r)return _(l),e;c=c.sibling}throw Error(s(188))}if(i.return!==r.return)i=l,r=c;else{for(var p=!1,E=l.child;E;){if(E===i){p=!0,i=l,r=c;break}if(E===r){p=!0,r=l,i=c;break}E=E.sibling}if(!p){for(E=c.child;E;){if(E===i){p=!0,i=c,r=l;break}if(E===r){p=!0,r=c,i=l;break}E=E.sibling}if(!p)throw Error(s(189))}}if(i.alternate!==r)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?t:e}function v(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=v(t),e!==null)return e;t=t.sibling}return null}function m(t,e,i,r,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&i(t,r,l,c)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&m(t.child,e,i,r,l,c))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function A(t){var e=[null,null],i=x(t);return i===null||C(e,t,i.child,{foundSelf:!1}),e}function C(t,e,i,r){for(;i!==null;){if(i===e)r.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(r.foundSelf)return t[1]=i,!0;t[0]=i}else if((i.tag!==22||i.memoizedState===null)&&C(t,e,i.child,r))return!0;i=i.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,B=null;function P(t,e,i){return t===i?!0:t===e?(S=t,!0):!1}function R(t,e,i){return t===i?(B=t,!1):t===e?(B!==null&&(S=t),!0):!1}function F(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function I(t,e,i){for(var r=0,l=t;l;l=i(l))r++;l=0;for(var c=e;c;c=i(c))l++;for(;0<r-l;)t=i(t),r--;for(;0<l-r;)e=i(e),l--;for(;r--;){if(t===e||e!==null&&t===e.alternate)return t;t=i(t),e=i(e)}return null}var O=Object.assign,k=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),w=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),it=Symbol.for("react.strict_mode"),ut=Symbol.for("react.profiler"),gt=Symbol.for("react.consumer"),lt=Symbol.for("react.context"),W=Symbol.for("react.forward_ref"),at=Symbol.for("react.suspense"),Z=Symbol.for("react.suspense_list"),_t=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),Ht=Symbol.for("react.activity"),se=Symbol.for("react.legacy_hidden"),Te=Symbol.for("react.memo_cache_sentinel"),z=Symbol.for("react.view_transition"),ct=Symbol.for("react.recoverable"),J=Symbol.iterator;function nt(t){return t===null||typeof t!="object"?null:(t=J&&t[J]||t["@@iterator"],typeof t=="function"?t:null)}var yt=Symbol.for("react.client.reference");function Ut(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===yt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case V:return"Fragment";case ut:return"Profiler";case it:return"StrictMode";case at:return"Suspense";case Z:return"SuspenseList";case Ht:return"Activity";case z:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case w:return"Portal";case lt:return t.displayName||"Context";case gt:return(t._context.displayName||"Context")+".Consumer";case W:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case _t:return e=t.displayName||null,e!==null?e:Ut(t.type)||"Memo";case St:e=t._payload,t=t._init;try{return Ut(t(e))}catch{}}return null}var bt=Array.isArray,Mt=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,kt=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,L={pending:!1,data:null,method:null,action:null},Fe=[],ae=-1;function Kt(t){return{current:t}}function Nt(t){0>ae||(t.current=Fe[ae],Fe[ae]=null,ae--)}function ne(t,e){ae++,Fe[ae]=t.current,t.current=e}var Bt=Kt(null),oe=Kt(null),qe=Kt(null),Ye=Kt(null);function U(t,e){switch(ne(qe,e),ne(oe,t),ne(Bt,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?q_(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=q_(e),t=k_(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Nt(Bt),ne(Bt,t)}function T(){Nt(Bt),Nt(oe),Nt(qe)}function tt(t){var e=t.memoizedState;e!==null&&(ws._currentValue=e.memoizedState,ne(Ye,t)),e=Bt.current;var i=k_(e,t.type);e!==i&&(ne(oe,t),ne(Bt,i))}function dt(t){oe.current===t&&(Nt(Bt),Nt(oe)),Ye.current===t&&(Nt(Ye),ws._currentValue=L)}var vt,ft;function Vt(t){if(vt===void 0)try{throw Error()}catch(i){var e=i.stack.trim().match(/\n( *(at )?)/);vt=e&&e[1]||"",ft=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+vt+t+ft}var Rt=!1;function Wt(t,e){if(!t||Rt)return"";Rt=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(e){var pt=function(){throw Error()};if(Object.defineProperty(pt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(pt,[])}catch(Dt){var X=Dt}Reflect.construct(t,[],pt)}else{try{pt.call()}catch(Dt){X=Dt}pt=!1;try{var $=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),pt=!0,new t}finally{pt&&($!==void 0?Object.defineProperty(t.prototype,"props",$):delete t.prototype.props)}}}else{try{throw Error()}catch(Dt){X=Dt}(pt=t())&&typeof pt.catch=="function"&&pt.catch(function(){})}}catch(Dt){if(Dt&&X&&typeof Dt.stack=="string")return[Dt.stack,X.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),p=c[0],E=c[1];if(p&&E){var N=p.split(`
`),Y=E.split(`
`);for(l=r=0;r<N.length&&!N[r].includes("DetermineComponentFrameRoot");)r++;for(;l<Y.length&&!Y[l].includes("DetermineComponentFrameRoot");)l++;if(r===N.length||l===Y.length)for(r=N.length-1,l=Y.length-1;1<=r&&0<=l&&N[r]!==Y[l];)l--;for(;1<=r&&0<=l;r--,l--)if(N[r]!==Y[l]){if(r!==1||l!==1)do if(r--,l--,0>l||N[r]!==Y[l]){var et=`
`+N[r].replace(" at new "," at ");return t.displayName&&et.includes("<anonymous>")&&(et=et.replace("<anonymous>",t.displayName)),et}while(1<=r&&0<=l);break}}}finally{Rt=!1,Error.prepareStackTrace=i}return(i=t?t.displayName||t.name:"")?Vt(i):""}function Zt(t,e){switch(t.tag){case 26:case 27:case 5:return Vt(t.type);case 16:return Vt("Lazy");case 13:return t.child!==e&&e!==null?Vt("Suspense Fallback"):Vt("Suspense");case 19:return Vt("SuspenseList");case 0:case 15:return Wt(t.type,!1);case 11:return Wt(t.type.render,!1);case 1:return Wt(t.type,!0);case 31:return Vt("Activity");case 30:return Vt("ViewTransition");default:return""}}function Tt(t){try{var e="",i=null;do e+=Zt(t,i),i=t,t=t.return;while(t);return e}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Lt=Object.prototype.hasOwnProperty,ee=o.unstable_scheduleCallback,jt=o.unstable_cancelCallback,Ot=o.unstable_shouldYield,ce=o.unstable_requestPaint,G=o.unstable_now,At=o.unstable_getCurrentPriorityLevel,wt=o.unstable_ImmediatePriority,Gt=o.unstable_UserBlockingPriority,xt=o.unstable_NormalPriority,mt=o.unstable_LowPriority,Yt=o.unstable_IdlePriority,ue=o.log,He=o.unstable_setDisableYieldValue,xe=null,Je=null;function dn(t){if(typeof ue=="function"&&He(t),Je&&typeof Je.setStrictMode=="function")try{Je.setStrictMode(xe,t)}catch{}}var Cn=Math.clz32?Math.clz32:hl,Wi=Math.log,no=Math.LN2;function hl(t){return t>>>=0,t===0?32:31-(Wi(t)/no|0)|0}var or=256,ji=262144,lr=4194304;function si(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ur(t,e,i){var r=t.pendingLanes;if(r===0)return 0;var l=0,c=t.suspendedLanes,p=t.pingedLanes;t=t.warmLanes;var E=r&134217727;return E!==0?(r=E&~c,r!==0?l=si(r):(p&=E,p!==0?l=si(p):i||(i=E&~t,i!==0&&(l=si(i))))):(E=r&~c,E!==0?l=si(E):p!==0?l=si(p):i||(i=r&~t,i!==0&&(l=si(i)))),l===0?0:e!==0&&e!==l&&(e&c)===0&&(c=l&-l,i=e&-e,c>=i||c===32&&(i&4194048)!==0)?e:l}function Ma(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function dl(t,e){(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var r=31-Cn(i),l=1<<r;e|=t[r],i&=~l}return e}function _c(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function pl(){var t=lr;return lr<<=1,(lr&62914560)===0&&(lr=4194304),t}function io(t){for(var e=[],i=0;31>i;i++)e.push(t);return e}function cr(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function vc(t,e,i,r,l,c){var p=t.pendingLanes;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=i,t.entangledLanes&=i,t.errorRecoveryDisabledLanes&=i,t.shellSuspendCounter=0;var E=t.entanglements,N=t.expirationTimes,Y=t.hiddenUpdates;for(i=p&~i;0<i;){var et=31-Cn(i),pt=1<<et;E[et]=0,N[et]=-1;var X=Y[et];if(X!==null)for(Y[et]=null,et=0;et<X.length;et++){var $=X[et];$!==null&&($.lane&=-536870913)}i&=~pt}r!==0&&b(t,r,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(p&~e))}function b(t,e,i){t.pendingLanes|=e,t.suspendedLanes&=~e;var r=31-Cn(e);t.entangledLanes|=e,t.entanglements[r]=t.entanglements[r]|1073741824|i&261930}function j(t,e){var i=t.entangledLanes|=e;for(t=t.entanglements;i;){var r=31-Cn(i),l=1<<r;l&e|t[r]&e&&(t[r]|=e),i&=~l}}function rt(t,e){var i=e&-e;return i=(i&42)!==0?1:st(i),(i&(t.suspendedLanes|e))!==0?0:i}function st(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function K(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Et(){var t=kt.p;return t!==0?t:(t=window.event,t===void 0?32:Cv(t.type))}function zt(t,e){var i=kt.p;try{return kt.p=t,e()}finally{kt.p=i}}var It=Math.random().toString(36).slice(2),Ct="__reactFiber$"+It,Xt="__reactProps$"+It,te="__reactContainer$"+It,Jt="__reactEvents$"+It,_e="__reactListeners$"+It,Le="__reactHandles$"+It,Ke="__reactResources$"+It,De="__reactMarker$"+It,be="__reactLoad$"+It;function $t(t){delete t[Ct],delete t[Xt],delete t[_e],delete t[Le]}function Ue(t){var e;if(e=t[Ct])return e;for(var i=t.parentNode;i;){if(e=i[te]||i[Ct]){if(i=e.alternate,e.child!==null||i!==null&&i.child!==null)for(t=lv(t);t!==null;){if(i=t[Ct])return i;t=lv(t)}return e}t=i,i=t.parentNode}return null}function me(t){if(t=t[Ct]||t[te]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function pn(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(s(33))}function Zn(t){var e=t[Ke];return e||(e=t[Ke]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Re(t){t[De]=!0}function Ea(t){t[be]=void 0}var We=new Set,Ln={};function sn(t,e){tn(t,e),tn(t+"Capture",e)}function tn(t,e){for(Ln[t]=e,t=0;t<e.length;t++)We.add(e[t])}var wn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Yr={},Ni={};function MS(t){return Lt.call(Ni,t)?!0:Lt.call(Yr,t)?!1:wn.test(t)?Ni[t]=!0:(Yr[t]=!0,!1)}var Ce=!1;function Dp(){var t=Ce;return Ce=!1,t}function ml(t,e,i){if(MS(e))if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var r=e.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,i)}}function gl(t,e,i){if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,i)}}function Zi(t,e,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttributeNS(e,i,r)}}function Kn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Up(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function ES(t,e,i){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,c=r.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(p){i=""+p,c.call(this,p)}}),Object.defineProperty(t,e,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(p){i=""+p},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Sc(t){if(!t._valueTracker){var e=Up(t)?"checked":"value";t._valueTracker=ES(t,e,""+t[e])}}function Np(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var i=e.getValue(),r="";return t&&(r=Up(t)?t.checked?"true":"false":t.value),t=r,t!==i?(e.setValue(t),!0):!1}var TS=/[\n"\\]/g;function oi(t){return t.replace(TS,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function xc(t,e,i,r,l,c,p,E){t.name="",p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"?t.type=p:t.removeAttribute("type"),e!=null?p==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Kn(e)):t.value!==""+Kn(e)&&(t.value=""+Kn(e)):p!=="submit"&&p!=="reset"||t.removeAttribute("value"),e!=null?p==="number"&&t.value==e?yc(t,Kn(t.value)):yc(t,Kn(e)):i!=null?yc(t,Kn(i)):r!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+Kn(E):t.removeAttribute("name")}function Lp(t,e,i,r,l,c,p,E){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),e!=null||i!=null){if(!(c!=="submit"&&c!=="reset"||e!=null)){Sc(t);return}i=i!=null?""+Kn(i):"",e=e!=null?""+Kn(e):i,E||e===t.value||(t.value=e),t.defaultValue=e}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=E?t.checked:!!r,t.defaultChecked=!!r,p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"&&(t.name=p),Sc(t)}function yc(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function Wr(t,e,i,r){if(t=t.options,e){e={};for(var l=0;l<i.length;l++)e["$"+i[l]]=!0;for(i=0;i<t.length;i++)l=e.hasOwnProperty("$"+t[i].value),t[i].selected!==l&&(t[i].selected=l),l&&r&&(t[i].defaultSelected=!0)}else{for(i=""+Kn(i),e=null,l=0;l<t.length;l++){if(t[l].value===i){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function Op(t,e,i){if(e!=null&&(e=""+Kn(e),e!==t.value&&(t.value=e),i==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=i!=null?""+Kn(i):""}function zp(t,e,i,r){if(e==null){if(r!=null){if(i!=null)throw Error(s(92));if(bt(r)){if(1<r.length)throw Error(s(93));r=r[0]}i=r}i==null&&(i=""),e=i}i=Kn(e),t.defaultValue=i,r=t.textContent,r===i&&r!==""&&r!==null&&(t.value=r),Sc(t)}function jr(t,e){if(e){var i=t.firstChild;if(i&&i===t.lastChild&&i.nodeType===3){i.nodeValue=e;return}}t.textContent=e}var AS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Pp(t,e,i){var r=e.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?r?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":r?t.setProperty(e,i):typeof i!="number"||i===0||AS.has(e)?e==="float"?t.cssFloat=i:t[e]=(""+i).trim():t[e]=i+"px"}function Ip(t,e,i){if(e!=null&&typeof e!="object")throw Error(s(62));if(t=t.style,i!=null){for(var r in i)!i.hasOwnProperty(r)||e!=null&&e.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Ce=!0);for(var l in e)r=e[l],e.hasOwnProperty(l)&&i[l]!==r&&(Pp(t,l,r),Ce=!0)}else for(var c in e)e.hasOwnProperty(c)&&Pp(t,c,e[c])}function Mc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var bS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),RS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function _l(t){return RS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Li(){}var Ec=null;function Tc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Zr=null,Kr=null;function Bp(t){var e=me(t);if(e&&(t=e.stateNode)){var i=t[Xt]||null;t:switch(t=e.stateNode,e.type){case"input":if(xc(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),e=i.name,i.type==="radio"&&e!=null){for(i=t;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+oi(""+e)+'"][type="radio"]'),e=0;e<i.length;e++){var r=i[e];if(r!==t&&r.form===t.form){var l=r[Xt]||null;if(!l)throw Error(s(90));xc(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<i.length;e++)r=i[e],r.form===t.form&&Np(r)}break t;case"textarea":Op(t,i.value,i.defaultValue);break t;case"select":e=i.value,e!=null&&Wr(t,!!i.multiple,e,!1)}}}var Ac=!1;function Fp(t,e,i){if(Ac)return t(e,i);Ac=!0;try{var r=t(e);return r}finally{if(Ac=!1,(Zr!==null||Kr!==null)&&(_u(),Zr&&(e=Zr,t=Kr,Kr=Zr=null,Bp(e),t)))for(e=0;e<t.length;e++)Bp(t[e])}}function ao(t,e){var i=t.stateNode;if(i===null)return null;var r=i[Xt]||null;if(r===null)return null;i=r[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(i&&typeof i!="function")throw Error(s(231,e,typeof i));return i}var Ki=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),bc=!1;if(Ki)try{var ro={};Object.defineProperty(ro,"passive",{get:function(){bc=!0}}),window.addEventListener("test",ro,ro),window.removeEventListener("test",ro,ro)}catch{bc=!1}var Ta=null,Rc=null,vl=null;function Hp(){if(vl)return vl;var t,e=Rc,i=e.length,r,l="value"in Ta?Ta.value:Ta.textContent,c=l.length;for(t=0;t<i&&e[t]===l[t];t++);var p=i-t;for(r=1;r<=p&&e[i-r]===l[c-r];r++);return vl=l.slice(t,1<r?1-r:void 0)}function Sl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function xl(){return!0}function Gp(){return!1}function On(t){function e(i,r,l,c,p){this._reactName=i,this._targetInst=l,this.type=r,this.nativeEvent=c,this.target=p,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(i=t[E],this[E]=i?i(c):c[E]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?xl:Gp,this.isPropagationStopped=Gp,this}return O(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=xl)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=xl)},persist:function(){},isPersistent:xl}),e}var Aa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},yl=On(Aa),so=O({},Aa,{view:0,detail:0}),CS=On(so),Cc,wc,oo,Ml=O({},so,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Uc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==oo&&(oo&&t.type==="mousemove"?(Cc=t.screenX-oo.screenX,wc=t.screenY-oo.screenY):wc=Cc=0,oo=t),Cc)},movementY:function(t){return"movementY"in t?t.movementY:wc}}),Vp=On(Ml),wS=O({},Ml,{dataTransfer:0}),DS=On(wS),US=O({},so,{relatedTarget:0}),Dc=On(US),NS=O({},Aa,{animationName:0,elapsedTime:0,pseudoElement:0}),LS=On(NS),OS=O({},Aa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),zS=On(OS),PS=O({},Aa,{data:0}),Xp=On(PS),IS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},BS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},FS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function HS(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=FS[t])?!!e[t]:!1}function Uc(){return HS}var GS=O({},so,{key:function(t){if(t.key){var e=IS[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Sl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?BS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Uc,charCode:function(t){return t.type==="keypress"?Sl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Sl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),VS=On(GS),XS=O({},Ml,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),qp=On(XS),qS=O({},Aa,{submitter:0}),kS=On(qS),YS=O({},so,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Uc}),WS=On(YS),jS=O({},Aa,{propertyName:0,elapsedTime:0,pseudoElement:0}),ZS=On(jS),KS=O({},Ml,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),QS=On(KS),JS=O({},Aa,{newState:0,oldState:0,source:0}),$S=On(JS),tx=[9,13,27,32],Nc=Ki&&"CompositionEvent"in window,lo=null;Ki&&"documentMode"in document&&(lo=document.documentMode);var ex=Ki&&"TextEvent"in window&&!lo,kp=Ki&&(!Nc||lo&&8<lo&&11>=lo),Yp=" ",Wp=!1;function jp(t,e){switch(t){case"keyup":return tx.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Zp(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Qr=!1;function nx(t,e){switch(t){case"compositionend":return Zp(e);case"keypress":return e.which!==32?null:(Wp=!0,Yp);case"textInput":return t=e.data,t===Yp&&Wp?null:t;default:return null}}function ix(t,e){if(Qr)return t==="compositionend"||!Nc&&jp(t,e)?(t=Hp(),vl=Rc=Ta=null,Qr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return kp&&e.locale!=="ko"?null:e.data;default:return null}}var ax={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Kp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!ax[t.type]:e==="textarea"}function Qp(t,e,i,r){Zr?Kr?Kr.push(r):Kr=[r]:Zr=r,e=Eu(e,"onChange"),0<e.length&&(i=new yl("onChange","change",null,i,r),t.push({event:i,listeners:e}))}var uo=null,co=null;function rx(t){B_(t,0)}function El(t){var e=pn(t);if(Np(e))return t}function Jp(t,e){if(t==="change")return e}var $p=!1;if(Ki){var Lc;if(Ki){var Oc="oninput"in document;if(!Oc){var tm=document.createElement("div");tm.setAttribute("oninput","return;"),Oc=typeof tm.oninput=="function"}Lc=Oc}else Lc=!1;$p=Lc&&(!document.documentMode||9<document.documentMode)}function em(){uo&&(uo.detachEvent("onpropertychange",nm),co=uo=null)}function nm(t){if(t.propertyName==="value"&&El(co)){var e=[];Qp(e,co,t,Tc(t)),Fp(rx,e)}}function sx(t,e,i){t==="focusin"?(em(),uo=e,co=i,uo.attachEvent("onpropertychange",nm)):t==="focusout"&&em()}function ox(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return El(co)}function lx(t,e){if(t==="click")return El(e)}function ux(t,e){if(t==="input"||t==="change")return El(e)}function cx(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Qn=typeof Object.is=="function"?Object.is:cx;function fo(t,e){if(Qn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var i=Object.keys(t),r=Object.keys(e);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var l=i[r];if(!Lt.call(e,l)||!Qn(t[l],e[l]))return!1}return!0}function zc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function im(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function am(t,e){var i=im(t);t=0;for(var r;i;){if(i.nodeType===3){if(r=t+i.textContent.length,t<=e&&r>=e)return{node:i,offset:e-t};t=r}t:{for(;i;){if(i.nextSibling){i=i.nextSibling;break t}i=i.parentNode}i=void 0}i=im(i)}}function rm(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?rm(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function sm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=zc(t.document);e instanceof t.HTMLIFrameElement;){try{var i=typeof e.contentWindow.location.href=="string"}catch{i=!1}if(i)t=e.contentWindow;else break;e=zc(t.document)}return e}function Pc(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var fx=Ki&&"documentMode"in document&&11>=document.documentMode,Jr=null,Ic=null,ho=null,Bc=!1;function om(t,e,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;Bc||Jr==null||Jr!==zc(r)||(r=Jr,"selectionStart"in r&&Pc(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ho&&fo(ho,r)||(ho=r,r=Eu(Ic,"onSelect"),0<r.length&&(e=new yl("onSelect","select",null,e,i),t.push({event:e,listeners:r}),e.target=Jr)))}function fr(t,e){var i={};return i[t.toLowerCase()]=e.toLowerCase(),i["Webkit"+t]="webkit"+e,i["Moz"+t]="moz"+e,i}var $r={animationend:fr("Animation","AnimationEnd"),animationiteration:fr("Animation","AnimationIteration"),animationstart:fr("Animation","AnimationStart"),transitionrun:fr("Transition","TransitionRun"),transitionstart:fr("Transition","TransitionStart"),transitioncancel:fr("Transition","TransitionCancel"),transitionend:fr("Transition","TransitionEnd")},Fc={},lm={};Ki&&(lm=document.createElement("div").style,"AnimationEvent"in window||(delete $r.animationend.animation,delete $r.animationiteration.animation,delete $r.animationstart.animation),"TransitionEvent"in window||delete $r.transitionend.transition);function hr(t){if(Fc[t])return Fc[t];if(!$r[t])return t;var e=$r[t],i;for(i in e)if(e.hasOwnProperty(i)&&i in lm)return Fc[t]=e[i];return t}var um=hr("animationend"),cm=hr("animationiteration"),fm=hr("animationstart"),hx=hr("transitionrun"),dx=hr("transitionstart"),px=hr("transitioncancel"),hm=hr("transitionend"),dm=new Map,Hc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Hc.push("scrollEnd");function Si(t,e){dm.set(t,e),sn(e,[t])}var mx=0;function Qi(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Ei.identifierPrefix;var i=mx++;return t="_"+t+"t_"+i.toString(32)+"_",e.autoName=t}function pm(t){if(t==null||typeof t=="string")return t;var e=null,i=Ss;if(i!==null)for(var r=0;r<i.length;r++){var l=t[i[r]];if(l!=null){if(l==="none")return"none";e=e==null?l:e+(" "+l)}}return e??t.default}function Ji(t,e){return t=pm(t),e=pm(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Tl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},li=[],ts=0,Gc=0;function Al(){for(var t=ts,e=Gc=ts=0;e<t;){var i=li[e];li[e++]=null;var r=li[e];li[e++]=null;var l=li[e];li[e++]=null;var c=li[e];if(li[e++]=null,r!==null&&l!==null){var p=r.pending;p===null?l.next=l:(l.next=p.next,p.next=l),r.pending=l}c!==0&&mm(i,l,c)}}function bl(t,e,i,r){li[ts++]=t,li[ts++]=e,li[ts++]=i,li[ts++]=r,Gc|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Vc(t,e,i,r){return bl(t,e,i,r),Rl(t)}function dr(t,e){return bl(t,null,null,e),Rl(t)}function mm(t,e,i){t.lanes|=i;var r=t.alternate;r!==null&&(r.lanes|=i);for(var l=!1,c=t.return;c!==null;)c.childLanes|=i,r=c.alternate,r!==null&&(r.childLanes|=i),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&e!==null&&(l=31-Cn(i),t=c.hiddenUpdates,r=t[l],r===null?t[l]=[e]:r.push(e),e.lane=i|536870912),c):null}function Rl(t){if(50<zo)throw zo=0,gu=null,Error(s(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var es={};function gx(t,e,i,r){this.tag=t,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Hn(t,e,i,r){return new gx(t,e,i,r)}function Xc(t){return t=t.prototype,!(!t||!t.isReactComponent)}function $i(t,e){var i=t.alternate;return i===null?(i=Hn(t.tag,e,t.key,t.mode),i.elementType=t.elementType,i.type=t.type,i.stateNode=t.stateNode,i.alternate=t,t.alternate=i):(i.pendingProps=e,i.type=t.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=t.flags&1206910976,i.childLanes=t.childLanes,i.lanes=t.lanes,i.child=t.child,i.memoizedProps=t.memoizedProps,i.memoizedState=t.memoizedState,i.updateQueue=t.updateQueue,e=t.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},i.sibling=t.sibling,i.index=t.index,i.ref=t.ref,i.refCleanup=t.refCleanup,i}function gm(t,e){t.flags&=1206910978;var i=t.alternate;return i===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=i.childLanes,t.lanes=i.lanes,t.child=i.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=i.memoizedProps,t.memoizedState=i.memoizedState,t.updateQueue=i.updateQueue,t.type=i.type,e=i.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Cl(t,e,i,r,l,c){var p=0;if(r=t,typeof r=="function")Xc(r)&&(p=1);else if(typeof r=="string")p=qy(t,i,Bt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Ht:return t=Hn(31,i,e,l),t.elementType=Ht,t.lanes=c,t;case V:return pr(i.children,l,c,e);case it:p=8,l|=24;break;case ut:return t=Hn(12,i,e,l|2),t.elementType=ut,t.lanes=c,t;case at:return t=Hn(13,i,e,l),t.elementType=at,t.lanes=c,t;case Z:return t=Hn(19,i,e,l),t.elementType=Z,t.lanes=c,t;case se:case z:return t=l|32,t=Hn(30,i,e,t),t.elementType=z,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case lt:p=10;break t;case gt:p=9;break t;case W:p=11;break t;case _t:p=14;break t;case St:p=16,r=null;break t}p=29,i=Error(s(130,t===null?"null":typeof t,"")),r=null}return e=Hn(p,i,e,l),e.elementType=t,e.type=r,e.lanes=c,e}function pr(t,e,i,r){return t=Hn(7,t,r,e),t.lanes=i,t}function qc(t,e,i){return t=Hn(6,t,null,e),t.lanes=i,t}function _m(t){var e=Hn(18,null,null,0);return e.stateNode=t,e}function kc(t,e,i){return e=Hn(4,t.children!==null?t.children:[],t.key,e),e.lanes=i,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var vm=new WeakMap;function ui(t,e){if(typeof t=="object"&&t!==null){var i=vm.get(t);return i!==void 0?i:(e={value:t,source:e,stack:Tt(e)},vm.set(t,e),e)}return{value:t,source:e,stack:Tt(e)}}var ns=[],is=0,wl=null,po=0,ci=[],fi=0,ba=null,Oi=1,zi="";function ta(t,e){ns[is++]=po,ns[is++]=wl,wl=t,po=e}function Sm(t,e,i){ci[fi++]=Oi,ci[fi++]=zi,ci[fi++]=ba,ba=t;var r=Oi;t=zi;var l=32-Cn(r)-1;r&=~(1<<l),i+=1;var c=32-Cn(e)+l;if(30<c){var p=l-l%5;c=(r&(1<<p)-1).toString(32),r>>=p,l-=p,Oi=1<<32-Cn(e)+l|i<<l|r,zi=c+t}else Oi=1<<c|i<<l|r,zi=t}function Dl(t){t.return!==null&&(ta(t,1),Sm(t,1,0))}function Yc(t){for(;t===wl;)wl=ns[--is],ns[is]=null,po=ns[--is],ns[is]=null;for(;t===ba;)ba=ci[--fi],ci[fi]=null,zi=ci[--fi],ci[fi]=null,Oi=ci[--fi],ci[fi]=null}function xm(t,e){ci[fi++]=Oi,ci[fi++]=zi,ci[fi++]=ba,Oi=e.id,zi=e.overflow,ba=t}var vn=null,je=null,ge=!1,Ra=null,hi=!1,Wc=Error(s(519));function Ca(t){var e=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw mo(ui(e,t)),Wc}function ym(t){var e=t.stateNode,i=t.type,r=t.memoizedProps;switch(e[Ct]=t,e[Xt]=r,i){case"dialog":Se("cancel",e),Se("close",e);break;case"iframe":case"object":case"embed":Se("load",e);break;case"video":case"audio":for(i=0;i<Io.length;i++)Se(Io[i],e);break;case"source":Se("error",e);break;case"img":case"image":case"link":Se("error",e),Se("load",e);break;case"details":Se("toggle",e);break;case"input":Se("invalid",e),Lp(e,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Se("invalid",e);break;case"textarea":Se("invalid",e),zp(e,r.value,r.defaultValue,r.children)}i=r.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||e.textContent===""+i||r.suppressHydrationWarning===!0||V_(e.textContent,i)?(r.popover!=null&&(Se("beforetoggle",e),Se("toggle",e)),r.onScroll!=null&&Se("scroll",e),r.onScrollEnd!=null&&Se("scrollend",e),r.onClick!=null&&(e.onclick=Li),e=!0):e=!1,e||Ca(t,!0)}function Ul(t){for(vn=t.return;vn;)switch(vn.tag){case 5:case 31:case 13:hi=!1;return;case 27:case 3:hi=!0;return;default:vn=vn.return}}function as(t){if(t!==vn)return!1;if(!ge)return Ul(t),ge=!0,!1;var e=t.tag,i;if((i=e!==3&&e!==27)&&((i=e===5)&&(i=t.type,i=!(i!=="form"&&i!=="button")||Th(t.type,t.memoizedProps)),i=!i),i&&je&&Ca(t),Ul(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));je=ov(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));je=ov(t)}else e===27?(e=je,qa(t.type)?(t=Lh,Lh=null,je=t):je=e):je=vn?pi(t.stateNode.nextSibling):null;return!0}function mr(){je=vn=null,ge=!1}function jc(){var t=Ra;return t!==null&&(Xn===null?Xn=t:Xn.push.apply(Xn,t),Ra=null),t}function mo(t){Ra===null?Ra=[t]:Ra.push(t)}var Zc=Kt(null),gr=null,ea=null;function wa(t,e,i){ne(Zc,e._currentValue),e._currentValue=i}function na(t){t._currentValue=Zc.current,Nt(Zc)}function Nl(t,e,i){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===i)break;t=t.return}}function Kc(t,e,i,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var p=l.child;c=c.firstContext;t:for(;c!==null;){var E=c;c=l;for(var N=0;N<e.length;N++)if(E.context===e[N]){c.lanes|=i,E=c.alternate,E!==null&&(E.lanes|=i),Nl(c.return,i,t),r||(p=null);break t}c=E.next}}else if(l.tag===18){if(p=l.return,p===null)throw Error(s(341));p.lanes|=i,c=p.alternate,c!==null&&(c.lanes|=i),Nl(p,i,t),p=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,p=l.alternate,p!==null&&(p.lanes|=i),Nl(l.return,i,t),p=l.child,p=p!==null?p.sibling:null):p=l.child;if(p!==null)p.return=l;else for(p=l;p!==null;){if(p===t){p=null;break}if(l=p.sibling,l!==null){l.return=p.return,p=l;break}p=p.return}l=p}}function _r(t,e,i,r){t=null;for(var l=e,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var p=l.alternate;if(p===null)throw Error(s(387));if(p=p.memoizedProps,p!==null){var E=l.type;Qn(l.pendingProps.value,p.value)||(t!==null?t.push(E):t=[E])}}else if(l===Ye.current){if(p=l.alternate,p===null)throw Error(s(387));p.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(ws):t=[ws])}l=l.return}return t!==null&&Kc(e,t,i,r),e.flags|=262144,t!==null}function Ll(t){for(t=t.firstContext;t!==null;){if(!Qn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function vr(t){gr=t,ea=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Mn(t){return Mm(gr,t)}function Ol(t,e){return gr===null&&vr(t),Mm(t,e)}function Mm(t,e){var i=e._currentValue;if(e={context:e,memoizedValue:i,next:null},ea===null){if(t===null)throw Error(s(308));ea=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else ea=ea.next=e;return i}var _x=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(i,r){t.push(r)}};this.abort=function(){e.aborted=!0,t.forEach(function(i){return i()})}},vx=o.unstable_scheduleCallback,Sx=o.unstable_NormalPriority,on={$$typeof:lt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Qc(){return{controller:new _x,data:new Map,refCount:0}}function go(t){t.refCount--,t.refCount===0&&vx(Sx,function(){t.controller.abort()})}function Em(t,e){if((t.pendingLanes&4194048)!==0){var i=t.transitionTypes;for(i===null&&(i=t.transitionTypes=[]),t=0;t<e.length;t++){var r=e[t];i.indexOf(r)===-1&&i.push(r)}}}var _o=null;function xx(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var vo=null,Jc=0,Sr=0,rs=null;function yx(t,e){if(vo===null){var i=vo=[];Jc=0,Sr=mh(),rs={status:"pending",value:void 0,then:function(r){i.push(r)}}}return Jc++,e.then(Tm,Tm),e}function Tm(){if(--Jc===0&&(_o=null,vo!==null)){rs!==null&&(rs.status="fulfilled");var t=vo;vo=null,Sr=0,rs=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function Mx(t,e){var i=[],r={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return t.then(function(){r.status="fulfilled",r.value=e;for(var l=0;l<i.length;l++)(0,i[l])(e)},function(l){for(r.status="rejected",r.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),r}var Am=Mt.S;Mt.S=function(t,e){if(__=G(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&yx(t,e),_o!==null)for(var i=Es;i!==null;)Em(i,_o),i=i.next;if(i=t.types,i!==null){for(var r=Es;r!==null;)Em(r,i),r=r.next;if(Sr!==0){r=_o,r===null&&(r=_o=[]);for(var l=0;l<i.length;l++){var c=i[l];r.indexOf(c)===-1&&r.push(c)}}}Am!==null&&Am(t,e)};var xr=Kt(null);function $c(){var t=xr.current;return t!==null?t:ke.pooledCache}function zl(t,e){e===null?ne(xr,xr.current):ne(xr,e.pool)}function bm(){var t=$c();return t===null?null:{parent:on._currentValue,pool:t}}var ss=Error(s(460)),tf=Error(s(474)),Pl=Error(s(542)),Il={then:function(){}};function Rm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Cm(t,e,i){switch(i=t[i],i===void 0?t.push(e):i!==e&&(e.then(Li,Li),e=i),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Dm(t),t===void 0&&!("reason"in e)?Error(s(600)):t;default:if(typeof e.status=="string")e.then(Li,Li);else{if(t=ke,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=e,t.status="pending",t.then(function(r){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=r}},function(r){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=r}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Dm(t),t}throw Mr=e,ss}}function yr(t){try{var e=t._init;return e(t._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(Mr=i,ss):i}}var Mr=null;function wm(){if(Mr===null)throw Error(s(459));var t=Mr;return Mr=null,t}function Dm(t){if(t===ss||t===Pl)throw Error(s(483))}var os=null,So=0;function Bl(t){var e=So;return So+=1,os===null&&(os=[]),Cm(os,t,e)}function Da(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Fl(t,e){throw e.$$typeof===k?Error(s(525)):(t=Object.prototype.toString.call(e),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Um(t){function e(q,H){if(t){var Q=q.deletions;Q===null?(q.deletions=[H],q.flags|=16):Q.push(H)}}function i(q,H){if(!t)return null;for(;H!==null;)e(q,H),H=H.sibling;return null}function r(q){for(var H=new Map;q!==null;)q.key===null?H.set(q.index,q):H.set(q.key,q),q=q.sibling;return H}function l(q,H){return q=$i(q,H),q.index=0,q.sibling=null,q}function c(q,H,Q){return q.index=Q,t?(Q=q.alternate,Q!==null?(Q=Q.index,Q<H?(q.flags|=2,H):Q):(q.flags|=134217730,H)):(q.flags|=1048576,H)}function p(q){return t&&q.alternate===null&&(q.flags|=134217730),q}function E(q,H,Q,ht){return H===null||H.tag!==6?(H=qc(Q,q.mode,ht),H.return=q,H):(H=l(H,Q),H.return=q,H)}function N(q,H,Q,ht){var Ft=Q.type;return Ft===V?(q=et(q,H,Q.props.children,ht,Q.key),Da(q,Q),q):H!==null&&(H.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===St&&yr(Ft)===H.type)?(H=l(H,Q.props),Da(H,Q),H.return=q,H):(H=Cl(Q.type,Q.key,Q.props,null,q.mode,ht),Da(H,Q),H.return=q,H)}function Y(q,H,Q,ht){return H===null||H.tag!==4||H.stateNode.containerInfo!==Q.containerInfo||H.stateNode.implementation!==Q.implementation?(H=kc(Q,q.mode,ht),H.return=q,H):(H=l(H,Q.children||[]),H.return=q,H)}function et(q,H,Q,ht,Ft){return H===null||H.tag!==7?(H=pr(Q,q.mode,ht,Ft),H.return=q,H):(H=l(H,Q),H.return=q,H)}function pt(q,H,Q){if(typeof H=="string"&&H!==""||typeof H=="number"||typeof H=="bigint")return H=qc(""+H,q.mode,Q),H.return=q,H;if(typeof H=="object"&&H!==null){switch(H.$$typeof){case D:return Q=Cl(H.type,H.key,H.props,null,q.mode,Q),Da(Q,H),Q.return=q,Q;case w:return H=kc(H,q.mode,Q),H.return=q,H;case St:return H=yr(H),pt(q,H,Q)}if(bt(H)||nt(H))return H=pr(H,q.mode,Q,null),H.return=q,H;if(typeof H.then=="function")return pt(q,Bl(H),Q);if(H.$$typeof===lt)return pt(q,Ol(q,H),Q);Fl(q,H)}return null}function X(q,H,Q,ht){var Ft=H!==null?H.key:null;if(typeof Q=="string"&&Q!==""||typeof Q=="number"||typeof Q=="bigint")return Ft!==null?null:E(q,H,""+Q,ht);if(typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case D:return Q.key===Ft?N(q,H,Q,ht):null;case w:return Q.key===Ft?Y(q,H,Q,ht):null;case St:return Q=yr(Q),X(q,H,Q,ht)}if(bt(Q)||nt(Q))return Ft!==null?null:et(q,H,Q,ht,null);if(typeof Q.then=="function")return X(q,H,Bl(Q),ht);if(Q.$$typeof===lt)return X(q,H,Ol(q,Q),ht);Fl(q,Q)}return null}function $(q,H,Q,ht,Ft){if(typeof ht=="string"&&ht!==""||typeof ht=="number"||typeof ht=="bigint")return q=q.get(Q)||null,E(H,q,""+ht,Ft);if(typeof ht=="object"&&ht!==null){switch(ht.$$typeof){case D:return q=q.get(ht.key===null?Q:ht.key)||null,N(H,q,ht,Ft);case w:return q=q.get(ht.key===null?Q:ht.key)||null,Y(H,q,ht,Ft);case St:return ht=yr(ht),$(q,H,Q,ht,Ft)}if(bt(ht)||nt(ht))return q=q.get(Q)||null,et(H,q,ht,Ft,null);if(typeof ht.then=="function")return $(q,H,Q,Bl(ht),Ft);if(ht.$$typeof===lt)return $(q,H,Q,Ol(H,ht),Ft);Fl(H,ht)}return null}function Dt(q,H,Q,ht){for(var Ft=null,Me=null,Qt=H,ie=H=0,cn=null;Qt!==null&&ie<Q.length;ie++){Qt.index>ie?(cn=Qt,Qt=null):cn=Qt.sibling;var Ae=X(q,Qt,Q[ie],ht);if(Ae===null){Qt===null&&(Qt=cn);break}t&&Qt&&Ae.alternate===null&&e(q,Qt),H=c(Ae,H,ie),Me===null?Ft=Ae:Me.sibling=Ae,Me=Ae,Qt=cn}if(ie===Q.length)return i(q,Qt),ge&&ta(q,ie),Ft;if(Qt===null){for(;ie<Q.length;ie++)Qt=pt(q,Q[ie],ht),Qt!==null&&(H=c(Qt,H,ie),Me===null?Ft=Qt:Me.sibling=Qt,Me=Qt);return ge&&ta(q,ie),Ft}for(Qt=r(Qt);ie<Q.length;ie++)cn=$(Qt,q,ie,Q[ie],ht),cn!==null&&(t&&(Ae=cn.alternate,Ae!==null&&Qt.delete(Ae.key===null?ie:Ae.key)),H=c(cn,H,ie),Me===null?Ft=cn:Me.sibling=cn,Me=cn);return t&&Qt.forEach(function(Za){return e(q,Za)}),ge&&ta(q,ie),Ft}function qt(q,H,Q,ht){if(Q==null)throw Error(s(151));for(var Ft=null,Me=null,Qt=H,ie=H=0,cn=null,Ae=Q.next();Qt!==null&&!Ae.done;ie++,Ae=Q.next()){Qt.index>ie?(cn=Qt,Qt=null):cn=Qt.sibling;var Za=X(q,Qt,Ae.value,ht);if(Za===null){Qt===null&&(Qt=cn);break}t&&Qt&&Za.alternate===null&&e(q,Qt),H=c(Za,H,ie),Me===null?Ft=Za:Me.sibling=Za,Me=Za,Qt=cn}if(Ae.done)return i(q,Qt),ge&&ta(q,ie),Ft;if(Qt===null){for(;!Ae.done;ie++,Ae=Q.next())Ae=pt(q,Ae.value,ht),Ae!==null&&(H=c(Ae,H,ie),Me===null?Ft=Ae:Me.sibling=Ae,Me=Ae);return ge&&ta(q,ie),Ft}for(Qt=r(Qt);!Ae.done;ie++,Ae=Q.next())Ae=$(Qt,q,ie,Ae.value,ht),Ae!==null&&(t&&(cn=Ae.alternate,cn!==null&&Qt.delete(cn.key===null?ie:cn.key)),H=c(Ae,H,ie),Me===null?Ft=Ae:Me.sibling=Ae,Me=Ae);return t&&Qt.forEach(function(nM){return e(q,nM)}),ge&&ta(q,ie),Ft}function he(q,H,Q,ht){if(typeof Q=="object"&&Q!==null&&Q.type===V&&Q.key===null&&Q.props.ref===void 0&&(Q=Q.props.children),typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case D:t:{for(var Ft=Q.key;H!==null;){if(H.key===Ft){if(Ft=Q.type,Ft===V){if(H.tag===7){i(q,H.sibling),ht=l(H,Q.props.children),Da(ht,Q),ht.return=q,q=ht;break t}}else if(H.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===St&&yr(Ft)===H.type){i(q,H.sibling),ht=l(H,Q.props),Da(ht,Q),ht.return=q,q=ht;break t}i(q,H);break}else e(q,H);H=H.sibling}Q.type===V?(ht=pr(Q.props.children,q.mode,ht,Q.key),Da(ht,Q),ht.return=q,q=ht):(ht=Cl(Q.type,Q.key,Q.props,null,q.mode,ht),Da(ht,Q),ht.return=q,q=ht)}return p(q);case w:t:{for(Ft=Q.key;H!==null;){if(H.key===Ft)if(H.tag===4&&H.stateNode.containerInfo===Q.containerInfo&&H.stateNode.implementation===Q.implementation){i(q,H.sibling),ht=l(H,Q.children||[]),ht.return=q,q=ht;break t}else{i(q,H);break}else e(q,H);H=H.sibling}ht=kc(Q,q.mode,ht),ht.return=q,q=ht}return p(q);case St:return Q=yr(Q),he(q,H,Q,ht)}if(bt(Q))return Dt(q,H,Q,ht);if(nt(Q)){if(Ft=nt(Q),typeof Ft!="function")throw Error(s(150));return Q=Ft.call(Q),qt(q,H,Q,ht)}if(typeof Q.then=="function")return he(q,H,Bl(Q),ht);if(Q.$$typeof===lt)return he(q,H,Ol(q,Q),ht);Fl(q,Q)}return typeof Q=="string"&&Q!==""||typeof Q=="number"||typeof Q=="bigint"?(Q=""+Q,H!==null&&H.tag===6?(i(q,H.sibling),ht=l(H,Q),ht.return=q,q=ht):(i(q,H),ht=qc(Q,q.mode,ht),ht.return=q,q=ht),p(q)):i(q,H)}return function(q,H,Q,ht){try{So=0;var Ft=he(q,H,Q,ht);return os=null,Ft}catch(Qt){if(Qt===ss||Qt===Pl)throw Qt;var Me=Hn(29,Qt,null,q.mode);return Me.lanes=ht,Me.return=q,Me}}}var Er=Um(!0),Nm=Um(!1),Ua=!1;function ef(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function nf(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Na(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function La(t,e,i){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ne&2)!==0){var l=r.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),r.pending=e,e=Rl(t),mm(t,null,i),e}return bl(t,r,e,i),Rl(t)}function xo(t,e,i){if(e=e.updateQueue,e!==null&&(e=e.shared,(i&4194048)!==0)){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,j(t,i)}}function af(t,e){var i=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var l=null,c=null;if(i=i.firstBaseUpdate,i!==null){do{var p={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};c===null?l=c=p:c=c.next=p,i=i.next}while(i!==null);c===null?l=c=e:c=c.next=e}else l=c=e;i={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=i;return}t=i.lastBaseUpdate,t===null?i.firstBaseUpdate=e:t.next=e,i.lastBaseUpdate=e}var rf=!1;function yo(){if(rf){var t=rs;if(t!==null)throw t}}function Mo(t,e,i,r){rf=!1;var l=t.updateQueue;Ua=!1;var c=l.firstBaseUpdate,p=l.lastBaseUpdate,E=l.shared.pending;if(E!==null){l.shared.pending=null;var N=E,Y=N.next;N.next=null,p===null?c=Y:p.next=Y,p=N;var et=t.alternate;et!==null&&(et=et.updateQueue,E=et.lastBaseUpdate,E!==p&&(E===null?et.firstBaseUpdate=Y:E.next=Y,et.lastBaseUpdate=N))}if(c!==null){var pt=l.baseState;p=0,et=Y=N=null,E=c;do{var X=E.lane&-536870913,$=X!==E.lane;if($?(ye&X)===X:(r&X)===X){X!==0&&X===Sr&&(rf=!0),et!==null&&(et=et.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Dt=t,qt=E;X=e;var he=i;switch(qt.tag){case 1:if(Dt=qt.payload,typeof Dt=="function"){pt=Dt.call(he,pt,X);break t}pt=Dt;break t;case 3:Dt.flags=Dt.flags&-65537|128;case 0:if(Dt=qt.payload,X=typeof Dt=="function"?Dt.call(he,pt,X):Dt,X==null)break t;pt=O({},pt,X);break t;case 2:Ua=!0}}X=E.callback,X!==null&&(t.flags|=64,$&&(t.flags|=8192),$=l.callbacks,$===null?l.callbacks=[X]:$.push(X))}else $={lane:X,tag:E.tag,payload:E.payload,callback:E.callback,next:null},et===null?(Y=et=$,N=pt):et=et.next=$,p|=X;if(E=E.next,E===null){if(E=l.shared.pending,E===null)break;$=E,E=$.next,$.next=null,l.lastBaseUpdate=$,l.shared.pending=null}}while(!0);et===null&&(N=pt),l.baseState=N,l.firstBaseUpdate=Y,l.lastBaseUpdate=et,c===null&&(l.shared.lanes=0),Ha|=p,t.lanes=p,t.memoizedState=pt}}function Lm(t,e){if(typeof t!="function")throw Error(s(191,t));t.call(e)}function Om(t,e){var i=t.callbacks;if(i!==null)for(t.callbacks=null,t=0;t<i.length;t++)Lm(i[t],e)}var Oa=Kt(null),Hl=Kt(0);function zm(t,e){t=oa,ne(Hl,t),ne(Oa,e),oa=t|e.baseLanes}function sf(){ne(Hl,oa),ne(Oa,Oa.current)}function of(){oa=Hl.current,Nt(Oa),Nt(Hl)}var En=Kt(null),Dn=null;function za(t){var e=t.alternate;ne(Tn,Tn.current&1),ne(En,t),Dn===null&&(e===null||Oa.current!==null||e.memoizedState!==null)&&(Dn=t)}function lf(t){ne(Tn,Tn.current),ne(En,t),Dn===null&&(Dn=t)}function Pm(t){t.tag===22?(ne(Tn,Tn.current),ne(En,t),Dn===null&&(Dn=t)):Pa()}function Pa(){ne(Tn,Tn.current),ne(En,En.current)}function Jn(t){Nt(En),Dn===t&&(Dn=null),Nt(Tn)}var Tn=Kt(0);function Eo(t,e){ne(En,En.current),ne(Tn,e)}function uf(t){Nt(Tn),Nt(En),Dn===t&&(Dn=null)}function Gl(t){for(var e=t;e!==null;){if(e.tag===13){var i=e.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||Uh(i)||Nh(i)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ia=0,fe=null,Ge=null,ln=null,Vl=!1,ls=!1,Tr=!1,Xl=0,To=0,us=null,Ex=0;function en(){throw Error(s(321))}function cf(t,e){if(e===null)return!1;for(var i=0;i<e.length&&i<t.length;i++)if(!Qn(t[i],e[i]))return!1;return!0}function ff(t,e,i,r,l,c){return ia=c,fe=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Mt.H=t===null||t.memoizedState===null?Sg:xg,Tr=!1,c=i(r,l),Tr=!1,ls&&(c=Bm(e,i,r,l)),Im(t),c}function Im(t){Mt.H=Kl;var e=Ge!==null&&Ge.next!==null;if(ia=0,ln=Ge=fe=null,Vl=!1,To=0,us=null,e)throw Error(s(300));t===null||un||(t=t.dependencies,t!==null&&Ll(t)&&(un=!0))}function Bm(t,e,i,r){fe=t;var l=0;do{if(ls&&(us=null),To=0,ls=!1,25<=l)throw Error(s(301));if(l+=1,ln=Ge=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Mt.H=Ux,c=e(i,r)}while(ls);return c}function Tx(){var t=Mt.H,e=t.useState()[0];return e=typeof e.then=="function"?Ao(e):e,t=t.useState()[0],(Ge!==null?Ge.memoizedState:null)!==t&&(fe.flags|=1024),e}function hf(){var t=Xl!==0;return Xl=0,t}function df(t,e,i){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i}function pf(t){if(Vl){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Vl=!1}ia=0,ln=Ge=fe=null,ls=!1,To=Xl=0,us=null}function zn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ln===null?fe.memoizedState=ln=t:ln=ln.next=t,ln}function an(){if(Ge===null){var t=fe.alternate;t=t!==null?t.memoizedState:null}else t=Ge.next;var e=ln===null?fe.memoizedState:ln.next;if(e!==null)ln=e,Ge=t;else{if(t===null)throw fe.alternate===null?Error(s(467)):Error(s(310));Ge=t,t={memoizedState:Ge.memoizedState,baseState:Ge.baseState,baseQueue:Ge.baseQueue,queue:Ge.queue,next:null},ln===null?fe.memoizedState=ln=t:ln=ln.next=t}return ln}function ql(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ao(t){var e=To;return To+=1,us===null&&(us=[]),t=Cm(us,t,e),e=fe,(ln===null?e.memoizedState:ln.next)===null&&(e=e.alternate,Mt.H=e===null||e.memoizedState===null?Sg:xg),t}function kl(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Ao(t);if(t.$$typeof===ct)return;if(t.$$typeof===lt)return Mn(t)}throw Error(s(438,String(t)))}function mf(t){var e=null,i=fe.updateQueue;if(i!==null&&(e=i.memoCache),e==null){var r=fe.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(e={data:r.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),i===null&&(i=ql(),fe.updateQueue=i),i.memoCache=e,i=e.data[e.index],i===void 0)for(i=e.data[e.index]=Array(t),r=0;r<t;r++)i[r]=Te;return e.index++,i}function aa(t,e){return typeof e=="function"?e(t):e}function Yl(t){var e=an();return gf(e,Ge,t)}function gf(t,e,i){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=i;var l=t.baseQueue,c=r.pending;if(c!==null){if(l!==null){var p=l.next;l.next=c.next,c.next=p}e.baseQueue=l=c,r.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{e=l.next;var E=p=null,N=null,Y=e,et=!1;do{var pt=Y.lane&-536870913;if(pt!==Y.lane?(ye&pt)===pt:(ia&pt)===pt){var X=Y.revertLane;if(X===0)N!==null&&(N=N.next={lane:0,revertLane:0,gesture:null,action:Y.action,hasEagerState:Y.hasEagerState,eagerState:Y.eagerState,next:null}),pt===Sr&&(et=!0);else if((ia&X)===X){Y=Y.next,X===Sr&&(et=!0);continue}else pt={lane:0,revertLane:Y.revertLane,gesture:null,action:Y.action,hasEagerState:Y.hasEagerState,eagerState:Y.eagerState,next:null},N===null?(E=N=pt,p=c):N=N.next=pt,fe.lanes|=X,Ha|=X;pt=Y.action,Tr&&i(c,pt),c=Y.hasEagerState?Y.eagerState:i(c,pt)}else X={lane:pt,revertLane:Y.revertLane,gesture:Y.gesture,action:Y.action,hasEagerState:Y.hasEagerState,eagerState:Y.eagerState,next:null},N===null?(E=N=X,p=c):N=N.next=X,fe.lanes|=pt,Ha|=pt;Y=Y.next}while(Y!==null&&Y!==e);if(N===null?p=c:N.next=E,!Qn(c,t.memoizedState)&&(un=!0,et&&(i=rs,i!==null)))throw i;t.memoizedState=c,t.baseState=p,t.baseQueue=N,r.lastRenderedState=c}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function _f(t){var e=an(),i=e.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=t;var r=i.dispatch,l=i.pending,c=e.memoizedState;if(l!==null){i.pending=null;var p=l=l.next;do c=t(c,p.action),p=p.next;while(p!==l);Qn(c,e.memoizedState)||(un=!0),e.memoizedState=c,e.baseQueue===null&&(e.baseState=c),i.lastRenderedState=c}return[c,r]}function Fm(t,e,i){var r=fe,l=an(),c=ge;if(c){if(i===void 0)throw Error(s(407));i=i()}else i=e();var p=!Qn((Ge||l).memoizedState,i);if(p&&(l.memoizedState=i,un=!0),l=l.queue,xf(Vm.bind(null,r,l,t),[t]),t=l.getSnapshot!==e||p||ln!==null&&(ln.memoizedState.tag&1)!==0,cs(t?9:8,{destroy:void 0},Gm.bind(null,r,l,i,e),null),t){if(r.flags|=2048,ke===null)throw Error(s(349));c||(ia&127)!==0||Hm(r,e,i)}return i}function Hm(t,e,i){t.flags|=16384,t={getSnapshot:e,value:i},e=fe.updateQueue,e===null?(e=ql(),fe.updateQueue=e,e.stores=[t]):(i=e.stores,i===null?e.stores=[t]:i.push(t))}function Gm(t,e,i,r){e.value=i,e.getSnapshot=r,Xm(e)&&qm(t)}function Vm(t,e,i){return i(function(){Xm(e)&&qm(t)})}function Xm(t){var e=t.getSnapshot;t=t.value;try{var i=e();return!Qn(t,i)}catch{return!0}}function qm(t){var e=dr(t,2);e!==null&&qn(e,t,2)}function vf(t){var e=zn();if(typeof t=="function"){var i=t;if(t=i(),Tr){dn(!0);try{i()}finally{dn(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:aa,lastRenderedState:t},e}function km(t,e,i,r){return t.baseState=i,gf(t,Ge,typeof r=="function"?r:aa)}function Ax(t,e,i,r,l){if(Zl(t))throw Error(s(485));if(t=e.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(p){c.listeners.push(p)}};Mt.T!==null?i(!0):c.isTransition=!1,r(c),i=e.pending,i===null?(c.next=e.pending=c,Ym(e,c)):(c.next=i.next,e.pending=i.next=c)}}function Ym(t,e){var i=e.action,r=e.payload,l=t.state;if(e.isTransition){var c=Mt.T,p={};p.types=c!==null?c.types:null,Mt.T=p;try{var E=i(l,r),N=Mt.S;N!==null&&N(p,E),Wm(t,e,E)}catch(Y){Sf(t,e,Y)}finally{c!==null&&p.types!==null&&(c.types=p.types),Mt.T=c}}else try{c=i(l,r),Wm(t,e,c)}catch(Y){Sf(t,e,Y)}}function Wm(t,e,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(r){jm(t,e,r)},function(r){return Sf(t,e,r)}):jm(t,e,i)}function jm(t,e,i){e.status="fulfilled",e.value=i,Zm(e),t.state=i,e=t.pending,e!==null&&(i=e.next,i===e?t.pending=null:(i=i.next,e.next=i,Ym(t,i)))}function Sf(t,e,i){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do e.status="rejected",e.reason=i,Zm(e),e=e.next;while(e!==r)}t.action=null}function Zm(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function Km(t,e){return e}function Qm(t,e){if(ge){var i=ke.formState;if(i!==null){t:{var r=fe;if(ge){if(je){e:{for(var l=je,c=hi;l.nodeType!==8;){if(!c){l=null;break e}if(l=pi(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){je=pi(l.nextSibling),r=l.data==="F!";break t}}Ca(r)}r=!1}r&&(e=i[0])}}return i=zn(),i.memoizedState=i.baseState=e,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Km,lastRenderedState:e},i.queue=r,i=gg.bind(null,fe,r),r.dispatch=i,r=vf(!1),c=Af.bind(null,fe,!1,r.queue),r=zn(),l={state:e,dispatch:null,action:t,pending:null},r.queue=l,i=Ax.bind(null,fe,l,c,i),l.dispatch=i,r.memoizedState=t,[e,i,!1]}function Jm(t){var e=an();return $m(e,Ge,t)}function $m(t,e,i){if(e=gf(t,e,Km)[0],t=Yl(aa)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var r=Ao(e)}catch(p){throw p===ss?Pl:p}else r=e;e=an();var l=e.queue,c=l.dispatch;return i!==e.memoizedState&&(fe.flags|=2048,cs(9,{destroy:void 0},bx.bind(null,l,i),null)),[r,c,t]}function bx(t,e){t.action=e}function tg(t){var e=an(),i=Ge;if(i!==null)return $m(e,i,t);an(),e=e.memoizedState,i=an();var r=i.queue.dispatch;return i.memoizedState=t,[e,r,!1]}function cs(t,e,i,r){return t={tag:t,create:i,deps:r,inst:e,next:null},e=fe.updateQueue,e===null&&(e=ql(),fe.updateQueue=e),i=e.lastEffect,i===null?e.lastEffect=t.next=t:(r=i.next,i.next=t,t.next=r,e.lastEffect=t),t}function eg(){return an().memoizedState}function Wl(t,e,i,r){var l=zn();fe.flags|=t,l.memoizedState=cs(1|e,{destroy:void 0},i,r===void 0?null:r)}function jl(t,e,i,r){var l=an();r=r===void 0?null:r;var c=l.memoizedState.inst;Ge!==null&&r!==null&&cf(r,Ge.memoizedState.deps)?l.memoizedState=cs(e,c,i,r):(fe.flags|=t,l.memoizedState=cs(1|e,c,i,r))}function ng(t,e){Wl(8390656,8,t,e)}function xf(t,e){jl(2048,8,t,e)}function Rx(t){fe.flags|=4;var e=fe.updateQueue;if(e===null)e=ql(),fe.updateQueue=e,e.events=[t];else{var i=e.events;i===null?e.events=[t]:i.push(t)}}function ig(t){var e=an().memoizedState;return Rx({ref:e,nextImpl:t}),function(){if((Ne&2)!==0)throw Error(s(440));return e.impl.apply(void 0,arguments)}}function ag(t,e){return jl(4,2,t,e)}function rg(t,e){return jl(4,4,t,e)}function sg(t,e){if(typeof e=="function"){t=t();var i=e(t);return function(){typeof i=="function"?i():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function og(t,e,i){i=i!=null?i.concat([t]):null,jl(4,4,sg.bind(null,e,t),i)}function yf(){}function lg(t,e){var i=an();e=e===void 0?null:e;var r=i.memoizedState;return e!==null&&cf(e,r[1])?r[0]:(i.memoizedState=[t,e],t)}function ug(t,e){var i=an();e=e===void 0?null:e;var r=i.memoizedState;if(e!==null&&cf(e,r[1]))return r[0];if(r=t(),Tr){dn(!0);try{t()}finally{dn(!1)}}return i.memoizedState=[r,e],r}function Mf(t,e,i){return i===void 0||(ia&1073741824)!==0&&(ye&261930)===0?t.memoizedState=e:(t.memoizedState=i,t=S_(),fe.lanes|=t,Ha|=t,i)}function cg(t,e,i,r){return Qn(i,e)?i:Oa.current!==null?(t=Mf(t,i,r),Qn(t,e)||(un=!0),t):(ia&106)===0||(ia&1073741824)!==0&&(ye&261930)===0?(un=!0,t.memoizedState=i):(t=S_(),fe.lanes|=t,Ha|=t,e)}function fg(t,e,i,r,l){var c=kt.p;kt.p=c!==0&&8>c?c:8;var p=Mt.T,E={};E.types=p!==null?p.types:null,Mt.T=E,Af(t,!1,e,i);try{var N=l(),Y=Mt.S;if(Y!==null&&Y(E,N),N!==null&&typeof N=="object"&&typeof N.then=="function"){var et=Mx(N,r);bo(t,e,et,ni(t))}else bo(t,e,r,ni(t))}catch(pt){bo(t,e,{then:function(){},status:"rejected",reason:pt},ni())}finally{kt.p=c,p!==null&&E.types!==null&&(p.types=E.types),Mt.T=p}}function Cx(){}function Ef(t,e,i,r){if(t.tag!==5)throw Error(s(476));var l=hg(t).queue;fg(t,l,e,L,i===null?Cx:function(){return dg(t),i(r)})}function hg(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:L,baseState:L,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:aa,lastRenderedState:L},next:null};var i={};return e.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:aa,lastRenderedState:i},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function dg(t){var e=hg(t);e.next===null&&(e=t.alternate.memoizedState),bo(t,e.next.queue,{},ni())}function Tf(){return Mn(ws)}function pg(){return an().memoizedState}function mg(){return an().memoizedState}function wx(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var i=ni();t=Na(i);var r=La(e,t,i);r!==null&&(qn(r,e,i),xo(r,e,i)),e={cache:Qc()},t.payload=e;return}e=e.return}}function Dx(t,e,i){var r=ni();i={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Zl(t)?_g(e,i):(i=Vc(t,e,i,r),i!==null&&(qn(i,t,r),vg(i,e,r)))}function gg(t,e,i){var r=ni();bo(t,e,i,r)}function bo(t,e,i,r){var l={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(Zl(t))_g(e,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=e.lastRenderedReducer,c!==null))try{var p=e.lastRenderedState,E=c(p,i);if(l.hasEagerState=!0,l.eagerState=E,Qn(E,p))return bl(t,e,l,0),ke===null&&Al(),!1}catch{}if(i=Vc(t,e,l,r),i!==null)return qn(i,t,r),vg(i,e,r),!0}return!1}function Af(t,e,i,r){if(r={lane:2,revertLane:mh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Zl(t)){if(e)throw Error(s(479))}else e=Vc(t,i,r,2),e!==null&&qn(e,t,2)}function Zl(t){var e=t.alternate;return t===fe||e!==null&&e===fe}function _g(t,e){ls=Vl=!0;var i=t.pending;i===null?e.next=e:(e.next=i.next,i.next=e),t.pending=e}function vg(t,e,i){if((i&4194048)!==0){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,j(t,i)}}var Kl={readContext:Mn,use:kl,useCallback:en,useContext:en,useEffect:en,useImperativeHandle:en,useLayoutEffect:en,useInsertionEffect:en,useMemo:en,useReducer:en,useRef:en,useState:en,useDebugValue:en,useDeferredValue:en,useTransition:en,useSyncExternalStore:en,useId:en,useHostTransitionStatus:en,useFormState:en,useActionState:en,useOptimistic:en,useMemoCache:en,useCacheRefresh:en,useEffectEvent:en},Sg={readContext:Mn,use:kl,useCallback:function(t,e){return zn().memoizedState=[t,e===void 0?null:e],t},useContext:Mn,useEffect:ng,useImperativeHandle:function(t,e,i){i=i!=null?i.concat([t]):null,Wl(4194308,4,sg.bind(null,e,t),i)},useLayoutEffect:function(t,e){return Wl(4194308,4,t,e)},useInsertionEffect:function(t,e){Wl(4,2,t,e)},useMemo:function(t,e){var i=zn();e=e===void 0?null:e;var r=t();if(Tr){dn(!0);try{t()}finally{dn(!1)}}return i.memoizedState=[r,e],r},useReducer:function(t,e,i){var r=zn();if(i!==void 0){var l=i(e);if(Tr){dn(!0);try{i(e)}finally{dn(!1)}}}else l=e;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=Dx.bind(null,fe,t),[r.memoizedState,t]},useRef:function(t){var e=zn();return t={current:t},e.memoizedState=t},useState:function(t){t=vf(t);var e=t.queue,i=gg.bind(null,fe,e);return e.dispatch=i,[t.memoizedState,i]},useDebugValue:yf,useDeferredValue:function(t,e){var i=zn();return Mf(i,t,e)},useTransition:function(){var t=vf(!1);return t=fg.bind(null,fe,t.queue,!0,!1),zn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,i){var r=fe,l=zn();if(ge){if(i===void 0)throw Error(s(407));i=i()}else{if(i=e(),ke===null)throw Error(s(349));(ye&127)!==0||Hm(r,e,i)}l.memoizedState=i;var c={value:i,getSnapshot:e};return l.queue=c,ng(Vm.bind(null,r,c,t),[t]),r.flags|=2048,cs(9,{destroy:void 0},Gm.bind(null,r,c,i,e),null),i},useId:function(){var t=zn(),e=ke.identifierPrefix;if(ge){var i=zi,r=Oi;i=(r&~(1<<32-Cn(r)-1)).toString(32)+i,e="_"+e+"R_"+i,i=Xl++,0<i&&(e+="H"+i.toString(32)),e+="_"}else i=Ex++,e="_"+e+"r_"+i.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Tf,useFormState:Qm,useActionState:Qm,useOptimistic:function(t){var e=zn();e.memoizedState=e.baseState=t;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=i,e=Af.bind(null,fe,!0,i),i.dispatch=e,[t,e]},useMemoCache:mf,useCacheRefresh:function(){return zn().memoizedState=wx.bind(null,fe)},useEffectEvent:function(t){var e=zn(),i={impl:t};return e.memoizedState=i,function(){if((Ne&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}},xg={readContext:Mn,use:kl,useCallback:lg,useContext:Mn,useEffect:xf,useImperativeHandle:og,useInsertionEffect:ag,useLayoutEffect:rg,useMemo:ug,useReducer:Yl,useRef:eg,useState:function(){return Yl(aa)},useDebugValue:yf,useDeferredValue:function(t,e){var i=an();return cg(i,Ge.memoizedState,t,e)},useTransition:function(){var t=Yl(aa)[0],e=an().memoizedState;return[typeof t=="boolean"?t:Ao(t),e]},useSyncExternalStore:Fm,useId:pg,useHostTransitionStatus:Tf,useFormState:Jm,useActionState:Jm,useOptimistic:function(t,e){var i=an();return km(i,Ge,t,e)},useMemoCache:mf,useCacheRefresh:mg,useEffectEvent:ig},Ux={readContext:Mn,use:kl,useCallback:lg,useContext:Mn,useEffect:xf,useImperativeHandle:og,useInsertionEffect:ag,useLayoutEffect:rg,useMemo:ug,useReducer:_f,useRef:eg,useState:function(){return _f(aa)},useDebugValue:yf,useDeferredValue:function(t,e){var i=an();return Ge===null?Mf(i,t,e):cg(i,Ge.memoizedState,t,e)},useTransition:function(){var t=_f(aa)[0],e=an().memoizedState;return[typeof t=="boolean"?t:Ao(t),e]},useSyncExternalStore:Fm,useId:pg,useHostTransitionStatus:Tf,useFormState:tg,useActionState:tg,useOptimistic:function(t,e){var i=an();return Ge!==null?km(i,Ge,t,e):(i.baseState=t,[t,i.queue.dispatch])},useMemoCache:mf,useCacheRefresh:mg,useEffectEvent:ig};function bf(t,e,i,r){e=t.memoizedState,i=i(r,e),i=i==null?e:O({},e,i),t.memoizedState=i,t.lanes===0&&(t.updateQueue.baseState=i)}var Rf={enqueueSetState:function(t,e,i){t=t._reactInternals;var r=ni(),l=Na(r);l.payload=e,i!=null&&(l.callback=i),e=La(t,l,r),e!==null&&(qn(e,t,r),xo(e,t,r))},enqueueReplaceState:function(t,e,i){t=t._reactInternals;var r=ni(),l=Na(r);l.tag=1,l.payload=e,i!=null&&(l.callback=i),e=La(t,l,r),e!==null&&(qn(e,t,r),xo(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var i=ni(),r=Na(i);r.tag=2,e!=null&&(r.callback=e),e=La(t,r,i),e!==null&&(qn(e,t,i),xo(e,t,i))}};function yg(t,e,i,r,l,c,p){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,p):e.prototype&&e.prototype.isPureReactComponent?!fo(i,r)||!fo(l,c):!0}function Mg(t,e,i,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(i,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(i,r),e.state!==t&&Rf.enqueueReplaceState(e,e.state,null)}function Ar(t,e){var i=e;if("ref"in e){i={};for(var r in e)r!=="ref"&&(i[r]=e[r])}if(t=t.defaultProps){i===e&&(i=O({},i));for(var l in t)i[l]===void 0&&(i[l]=t[l])}return i}function Eg(t){Tl(t)}function Tg(t){console.error(t)}function Ag(t){Tl(t)}function Ql(t,e){try{var i=t.onUncaughtError;i(e.value,{componentStack:e.stack})}catch(r){setTimeout(function(){throw r})}}function bg(t,e,i){try{var r=t.onCaughtError;r(i.value,{componentStack:i.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Cf(t,e,i){return i=Na(i),i.tag=3,i.payload={element:null},i.callback=function(){Ql(t,e)},i}function Rg(t){return t=Na(t),t.tag=3,t}function Cg(t,e,i,r){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var c=r.value;t.payload=function(){return l(c)},t.callback=function(){bg(e,i,r)}}var p=i.stateNode;p!==null&&typeof p.componentDidCatch=="function"&&(t.callback=function(){bg(e,i,r),typeof l!="function"&&(Ga===null?Ga=new Set([this]):Ga.add(this));var E=r.stack;this.componentDidCatch(r.value,{componentStack:E!==null?E:""})})}function Nx(t,e,i,r,l){if(i.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(e=i.alternate,e!==null&&_r(e,i,l,!0),i=En.current,i!==null){switch(i.tag){case 31:case 13:case 19:return Dn===null?vu():i.alternate===null&&nn===0&&(nn=3),i.flags&=-257,i.flags|=65536,i.lanes=l,r===Il?i.flags|=16384:(e=i.updateQueue,e===null?i.updateQueue=new Set([r]):e.add(r),hh(t,r,l)),!1;case 22:return i.flags|=65536,r===Il?i.flags|=16384:(e=i.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=e):(i=e.retryQueue,i===null?e.retryQueue=new Set([r]):i.add(r)),hh(t,r,l)),!1}throw Error(s(435,i.tag))}return hh(t,r,l),vu(),!1}if(ge)return e=En.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,r!==Wc&&(t=Error(s(422),{cause:r}),mo(ui(t,i)))):(r!==Wc&&(e=Error(s(423),{cause:r}),mo(ui(e,i))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=ui(r,i),l=Cf(t.stateNode,r,l),af(t,l),nn!==4&&(nn=2)),!1;var c=Error(s(520),{cause:r});if(c=ui(c,i),Oo===null?Oo=[c]:Oo.push(c),nn!==4&&(nn=2),e===null)return!0;r=ui(r,i),i=e;do{switch(i.tag){case 3:return i.flags|=65536,t=l&-l,i.lanes|=t,t=Cf(i.stateNode,r,t),af(i,t),!1;case 1:if(e=i.type,c=i.stateNode,(i.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(Ga===null||!Ga.has(c))))return i.flags|=65536,l&=-l,i.lanes|=l,l=Rg(l),Cg(l,t,i,r),af(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var wf=Error(s(461)),un=!1;function mn(t,e,i,r){e.child=t===null?Nm(e,null,i,r):Er(e,t.child,i,r)}function wg(t,e,i,r,l){i=i.render;var c=e.ref;if("ref"in r){var p={};for(var E in r)E!=="ref"&&(p[E]=r[E])}else p=r;return vr(e),r=ff(t,e,i,p,c,l),E=hf(),t!==null&&!un?(df(t,e,l),ra(t,e,l)):(ge&&E&&Dl(e),e.flags|=1,mn(t,e,r,l),e.child)}function Dg(t,e,i,r,l){if(t===null){var c=i.type;return typeof c=="function"&&!Xc(c)&&c.defaultProps===void 0&&i.compare===null?(e.tag=15,e.type=c,Ug(t,e,c,r,l)):(t=Cl(i.type,null,r,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t)}if(c=t.child,!If(t,l)){var p=c.memoizedProps;if(i=i.compare,i=i!==null?i:fo,i(p,r)&&t.ref===e.ref)return ra(t,e,l)}return e.flags|=1,t=$i(c,r),t.ref=e.ref,t.return=e,e.child=t}function Ug(t,e,i,r,l){if(t!==null){var c=t.memoizedProps;if(fo(c,r)&&t.ref===e.ref)if(un=!1,e.pendingProps=r=c,If(t,l))(t.flags&131072)!==0&&(un=!0);else return e.lanes=t.lanes,ra(t,e,l)}return Df(t,e,i,r,l)}function Ng(t,e,i,r){var l=r.children,c=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((e.flags&128)!==0){if(c=c!==null?c.baseLanes|i:i,t!==null){for(r=e.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~c}else r=0,e.child=null;return Lg(t,e,c,i,r)}if((i&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&zl(e,c!==null?c.cachePool:null),c!==null?zm(e,c):sf(),Pm(e);else return r=e.lanes=536870912,Lg(t,e,c!==null?c.baseLanes|i:i,i,r)}else c!==null?(zl(e,c.cachePool),zm(e,c),Pa(),e.memoizedState=null):(t!==null&&zl(e,null),sf(),Pa());return mn(t,e,l,i),e.child}function Ro(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Lg(t,e,i,r,l){var c=$c();return c=c===null?null:{parent:on._currentValue,pool:c},e.memoizedState={baseLanes:i,cachePool:c},t!==null&&zl(e,null),sf(),Pm(e),t!==null&&_r(t,e,r,!0),e.childLanes=l,null}function Jl(t,e){return e=$l({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Og(t,e,i){return Er(e,t.child,null,i),t=Jl(e,e.pendingProps),t.flags|=2,Jn(e),e.memoizedState=null,t}function Lx(t,e,i){var r=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(ge){if(r.mode==="hidden")return t=Jl(e,r),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Ro(null,t);if(lf(e),(t=je)?(t=sv(t,hi),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ba!==null?{id:Oi,overflow:zi}:null,retryLane:536870912,hydrationErrors:null},i=_m(t),i.return=e,e.child=i,vn=e,je=null)):t=null,t===null)throw Ca(e);return e.lanes=536870912,null}return Jl(e,r)}var c=t.memoizedState;if(c!==null){var p=c.dehydrated;if(lf(e),l)if(e.flags&256)e.flags&=-257,e=Og(t,e,i);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(s(558));else if(un||_r(t,e,i,!1),l=(i&t.childLanes)!==0,un||l){if(Oa.current===null){if(r=ke,r!==null&&(p=rt(r,i),p!==0&&p!==c.retryLane))throw c.retryLane=p,dr(t,p),qn(r,t,p),wf;vu()}e=Og(t,e,i)}else t=c.treeContext,je=pi(p.nextSibling),vn=e,ge=!0,Ra=null,hi=!1,t!==null&&xm(e,t),e=Jl(e,r),e.flags|=134221824;return e}return t=$i(t.child,{mode:r.mode,children:r.children}),t.ref=e.ref,e.child=t,t.return=e,t}function fs(t,e){var i=e.ref;if(i===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(s(284));(t===null||t.ref!==i)&&(e.flags|=4194816)}}function Df(t,e,i,r,l){return vr(e),i=ff(t,e,i,r,void 0,l),r=hf(),t!==null&&!un?(df(t,e,l),ra(t,e,l)):(ge&&r&&Dl(e),e.flags|=1,mn(t,e,i,l),e.child)}function zg(t,e,i,r,l,c){return vr(e),e.updateQueue=null,i=Bm(e,r,i,l),Im(t),r=hf(),t!==null&&!un?(df(t,e,c),ra(t,e,c)):(ge&&r&&Dl(e),e.flags|=1,mn(t,e,i,c),e.child)}function Pg(t,e,i,r,l){if(vr(e),e.stateNode===null){var c=es,p=i.contextType;typeof p=="object"&&p!==null&&(c=Mn(p)),c=new i(r,c),e.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Rf,e.stateNode=c,c._reactInternals=e,c=e.stateNode,c.props=r,c.state=e.memoizedState,c.refs={},ef(e),p=i.contextType,c.context=typeof p=="object"&&p!==null?Mn(p):es,c.state=e.memoizedState,p=i.getDerivedStateFromProps,typeof p=="function"&&(bf(e,i,p,r),c.state=e.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(p=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),p!==c.state&&Rf.enqueueReplaceState(c,c.state,null),Mo(e,r,c,l),yo(),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!0}else if(t===null){c=e.stateNode;var E=e.memoizedProps,N=Ar(i,E);c.props=N;var Y=c.context,et=i.contextType;p=es,typeof et=="object"&&et!==null&&(p=Mn(et));var pt=i.getDerivedStateFromProps;et=typeof pt=="function"||typeof c.getSnapshotBeforeUpdate=="function",E=e.pendingProps!==E,et||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(E||Y!==p)&&Mg(e,c,r,p),Ua=!1;var X=e.memoizedState;c.state=X,Mo(e,r,c,l),yo(),Y=e.memoizedState,E||X!==Y||Ua?(typeof pt=="function"&&(bf(e,i,pt,r),Y=e.memoizedState),(N=Ua||yg(e,i,N,r,X,Y,p))?(et||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(e.flags|=4194308)):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=Y),c.props=r,c.state=Y,c.context=p,r=N):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{c=e.stateNode,nf(t,e),p=e.memoizedProps,et=Ar(i,p),c.props=et,pt=e.pendingProps,X=c.context,Y=i.contextType,N=es,typeof Y=="object"&&Y!==null&&(N=Mn(Y)),E=i.getDerivedStateFromProps,(Y=typeof E=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(p!==pt||X!==N)&&Mg(e,c,r,N),Ua=!1,X=e.memoizedState,c.state=X,Mo(e,r,c,l),yo();var $=e.memoizedState;p!==pt||X!==$||Ua||t!==null&&t.dependencies!==null&&Ll(t.dependencies)?(typeof E=="function"&&(bf(e,i,E,r),$=e.memoizedState),(et=Ua||yg(e,i,et,r,X,$,N)||t!==null&&t.dependencies!==null&&Ll(t.dependencies))?(Y||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,$,N),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,$,N)),typeof c.componentDidUpdate=="function"&&(e.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof c.componentDidUpdate!="function"||p===t.memoizedProps&&X===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||p===t.memoizedProps&&X===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=$),c.props=r,c.state=$,c.context=N,r=et):(typeof c.componentDidUpdate!="function"||p===t.memoizedProps&&X===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||p===t.memoizedProps&&X===t.memoizedState||(e.flags|=1024),r=!1)}return c=r,fs(t,e),r=(e.flags&128)!==0,c||r?(c=e.stateNode,i=r&&typeof i.getDerivedStateFromError!="function"?null:c.render(),e.flags|=1,t!==null&&r?(e.child=Er(e,t.child,null,l),e.child=Er(e,null,i,l)):mn(t,e,i,l),e.memoizedState=c.state,t=e.child):t=ra(t,e,l),t}function Ig(t,e,i,r){return mr(),e.flags|=256,mn(t,e,i,r),e.child}var Uf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Nf(t){return{baseLanes:t,cachePool:bm()}}function Lf(t,e,i){return t=t!==null?t.childLanes&~i:0,e&&(t|=ei),t}function Bg(t,e,i){var r=e.pendingProps,l=!1,c=(e.flags&128)!==0,p;if((p=c)||(p=t!==null&&t.memoizedState===null?!1:(Tn.current&2)!==0),p&&(l=!0,e.flags&=-129),p=(e.flags&32)!==0,e.flags&=-33,t===null){if(ge){if(l?za(e):Pa(),(t=je)?(t=sv(t,hi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ba!==null?{id:Oi,overflow:zi}:null,retryLane:536870912,hydrationErrors:null},i=_m(t),i.return=e,e.child=i,vn=e,je=null)):t=null,t===null)throw Ca(e);return Nh(t)?e.lanes=32:e.lanes=536870912,null}return c=r.children,r=r.fallback,l?(Pa(),l=e.mode,c=$l({mode:"hidden",children:c},l),r=pr(r,l,i,null),c.return=e,r.return=e,c.sibling=r,e.child=c,r=e.child,r.memoizedState=Nf(i),r.childLanes=Lf(t,p,i),e.memoizedState=Uf,Ro(null,r)):(za(e),Of(e,c))}var E=t.memoizedState;if(E!==null){var N=E.dehydrated;if(N!==null)return Ox(t,e,c,p,r,N,E,i)}return l?(Pa(),l=r.fallback,c=e.mode,E=t.child,N=E.sibling,r=$i(E,{mode:"hidden",children:r.children}),r.subtreeFlags=E.subtreeFlags&1206910976,N!==null?l=$i(N,l):(l=pr(l,c,i,null),l.flags|=2),l.return=e,r.return=e,r.sibling=l,e.child=r,Ro(null,r),r=e.child,l=t.child.memoizedState,l===null?l=Nf(i):(c=l.cachePool,c!==null?(E=on._currentValue,c=c.parent!==E?{parent:E,pool:E}:c):c=bm(),l={baseLanes:l.baseLanes|i,cachePool:c}),r.memoizedState=l,r.childLanes=Lf(t,p,i),e.memoizedState=Uf,Ro(t.child,r)):(za(e),i=t.child,t=i.sibling,i=$i(i,{mode:"visible",children:r.children}),i.return=e,i.sibling=null,t!==null&&(p=e.deletions,p===null?(e.deletions=[t],e.flags|=16):p.push(t)),e.child=i,e.memoizedState=null,i)}function Of(t,e){return e=$l({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function $l(t,e){return t=Hn(22,t,null,e),t.lanes=0,t}function tu(t,e,i){return Er(e,t.child,null,i),t=Of(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Ox(t,e,i,r,l,c,p,E){if(i)return e.flags&256?(za(e),e.flags&=-257,tu(t,e,E)):e.memoizedState!==null?(Pa(),e.child=t.child,e.flags|=128,null):(Pa(),c=l.fallback,p=e.mode,l=$l({mode:"visible",children:l.children},p),c=pr(c,p,E,null),c.flags|=2,l.return=e,c.return=e,l.sibling=c,e.child=l,Er(e,t.child,null,E),l=e.child,l.memoizedState=Nf(E),l.childLanes=Lf(t,r,E),e.memoizedState=Uf,Ro(null,l));if(za(e),Nh(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var N=r.dgst;return r=N,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,mo({value:l,source:null,stack:null})),tu(t,e,E)}if(un||_r(t,e,E,!1),r=(E&t.childLanes)!==0,un||r){if(Oa.current!==null)return tu(t,e,E);if(r=ke,r!==null&&(l=rt(r,E),l!==0&&l!==p.retryLane))throw p.retryLane=l,dr(t,l),qn(r,t,l),wf;return Uh(c)||vu(),tu(t,e,E)}return Uh(c)?(e.flags|=192,e.child=t.child,null):(t=p.treeContext,je=pi(c.nextSibling),vn=e,ge=!0,Ra=null,hi=!1,t!==null&&xm(e,t),e=Of(e,l.children),e.flags|=134221824,e)}function Fg(t,e,i){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),Nl(t.return,e,i)}function Hg(t){for(var e=null;t!==null;){var i=t.alternate;i!==null&&Gl(i)===null&&(e=t),t=t.sibling}return e}function eu(t,e,i,r,l,c){var p=t.memoizedState;p===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:l,treeForkCount:c}:(p.isBackwards=e,p.rendering=null,p.renderingStartTime=0,p.last=r,p.tail=i,p.tailMode=l,p.treeForkCount=c)}function zf(t){var e=t.child;for(t.child=null;e!==null;){var i=e.sibling;e.sibling=t.child,t.child=e,e=i}}function Pf(t,e,i){var r=e.pendingProps,l=r.revealOrder,c=r.tail;r=r.children;var p=Tn.current;if(e.flags&128)return Eo(e,p),null;var E=(p&2)!==0;if(E?(p=p&1|2,e.flags|=128):p&=1,Eo(e,p),l==="backwards"&&t!==null?(zf(t),mn(t,e,r,i),zf(t)):mn(t,e,r,i),r=ge?po:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Fg(t,i,e);else if(t.tag===19)Fg(t,i,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":i=Hg(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null,zf(e)),eu(e,!0,l,null,c,r);break;case"unstable_legacy-backwards":for(i=null,l=e.child,e.child=null;l!==null;){if(t=l.alternate,t!==null&&Gl(t)===null){e.child=l;break}t=l.sibling,l.sibling=i,i=l,l=t}eu(e,!0,i,null,c,r);break;case"together":eu(e,!1,null,null,void 0,r);break;case"independent":e.memoizedState=null;break;default:i=Hg(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null),eu(e,!1,l,i,c,r)}return e.child}function Gg(t,e,i){var r=e.pendingProps;return wa(e,e.type,r.value),mn(t,e,r.children,i),e.child}function ra(t,e,i){if(t!==null&&(e.dependencies=t.dependencies),Ha|=e.lanes,(i&e.childLanes)===0)if(t!==null){if(_r(t,e,i,!1),(i&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(s(153));if(e.child!==null){for(t=e.child,i=$i(t,t.pendingProps),e.child=i,i.return=e;t.sibling!==null;)t=t.sibling,i=i.sibling=$i(t,t.pendingProps),i.return=e;i.sibling=null}return e.child}function If(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Ll(t)))}function zx(t,e,i){switch(e.tag){case 3:U(e,e.stateNode.containerInfo),wa(e,on,t.memoizedState.cache),mr();break;case 27:case 5:tt(e);break;case 4:U(e,e.stateNode.containerInfo);break;case 10:wa(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,lf(e),null;break;case 13:var r=e.memoizedState;if(r!==null){if(r.dehydrated!==null)return za(e),e.flags|=128,null;r=_r(t,e,i,!1);var l=e.child.childLanes;return r||(i&l)!==0?Bg(t,e,i):(za(e),t=ra(t,e,i),t!==null?t.sibling:null)}za(e);break;case 19:if(e.flags&128)return Pf(t,e,i);if(l=(t.flags&128)!==0,r=(i&e.childLanes)!==0,r||(_r(t,e,i,!1),r=(i&e.childLanes)!==0),l){if(r)return Pf(t,e,i);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Eo(e,Tn.current),r)break;return null;case 22:return e.lanes=0,Ng(t,e,i,e.pendingProps);case 24:wa(e,on,t.memoizedState.cache)}return ra(t,e,i)}function Vg(t,e,i){if(t!==null)if(t.memoizedProps!==e.pendingProps)un=!0;else{if(!If(t,i)&&(e.flags&128)===0)return un=!1,zx(t,e,i);un=(t.flags&131072)!==0}else un=!1,ge&&(e.flags&1048576)!==0&&Sm(e,po,e.index);switch(e.lanes=0,e.tag){case 16:t:{var r=e.pendingProps;if(t=yr(e.elementType),e.type=t,typeof t=="function")Xc(t)?(r=Ar(t,r),e.tag=1,e=Pg(null,e,t,r,i)):(e.tag=0,e=Df(null,e,t,r,i));else{if(t!=null){var l=t.$$typeof;if(l===W){e.tag=11,e=wg(null,e,t,r,i);break t}else if(l===_t){e.tag=14,e=Dg(null,e,t,r,i);break t}else if(l===lt){e.tag=10,e.type=t,e=Gg(null,e,i);break t}}throw e=Ut(t)||t,Error(s(306,e,""))}}return e;case 0:return Df(t,e,e.type,e.pendingProps,i);case 1:return r=e.type,l=Ar(r,e.pendingProps),Pg(t,e,r,l,i);case 3:t:{if(U(e,e.stateNode.containerInfo),t===null)throw Error(s(387));r=e.pendingProps;var c=e.memoizedState;l=c.element,nf(t,e),Mo(e,r,null,i);var p=e.memoizedState;if(r=p.cache,wa(e,on,r),r!==c.cache&&Kc(e,[on],i,!0),yo(),r=p.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:p.cache},e.updateQueue.baseState=c,e.memoizedState=c,e.flags&256){e=Ig(t,e,r,i);break t}else if(r!==l){l=ui(Error(s(424)),e),mo(l),e=Ig(t,e,r,i);break t}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,je=pi(t.firstChild),vn=e,ge=!0,Ra=null,hi=!0,i=Nm(e,null,r,i),e.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling;else{if(mr(),r===l){e=ra(t,e,i);break t}mn(t,e,r,i)}e=e.child}return e;case 26:return fs(t,e),t===null?(i=dv(e.type,null,e.pendingProps,null))?e.memoizedState=i:ge||(e.stateNode=Y_(e.type,e.pendingProps,qe.current,e)):e.memoizedState=dv(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return tt(e),t===null&&ge&&(r=e.stateNode=uv(e.type,e.pendingProps,qe.current),vn=e,hi=!0,l=je,qa(e.type)?(Lh=l,je=pi(r.firstChild)):je=l),mn(t,e,e.pendingProps.children,i),fs(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&ge&&((l=r=je)&&(r=wy(r,e.type,e.pendingProps,hi),r!==null?(e.stateNode=r,vn=e,je=pi(r.firstChild),hi=!1,l=!0):l=!1),l||Ca(e)),tt(e),l=e.type,c=e.pendingProps,p=t!==null?t.memoizedProps:null,r=c.children,Th(l,c)?r=null:p!==null&&Th(l,p)&&(e.flags|=32),e.memoizedState!==null&&(l=ff(t,e,Tx,null,null,i),ws._currentValue=l),fs(t,e),mn(t,e,r,i),e.child;case 6:return t===null&&ge&&((t=i=je)&&(i=Dy(i,e.pendingProps,hi),i!==null?(e.stateNode=i,vn=e,je=null,t=!0):t=!1),t||Ca(e)),null;case 13:return Bg(t,e,i);case 4:return U(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=Er(e,null,r,i):mn(t,e,r,i),e.child;case 11:return wg(t,e,e.type,e.pendingProps,i);case 7:return r=e.pendingProps,fs(t,e),mn(t,e,r,i),e.child;case 8:return mn(t,e,e.pendingProps.children,i),e.child;case 12:return mn(t,e,e.pendingProps.children,i),e.child;case 10:return Gg(t,e,i);case 9:return l=e.type._context,r=e.pendingProps.children,vr(e),l=Mn(l),r=r(l),e.flags|=1,mn(t,e,r,i),e.child;case 14:return Dg(t,e,e.type,e.pendingProps,i);case 15:return Ug(t,e,e.type,e.pendingProps,i);case 19:return Pf(t,e,i);case 31:return Lx(t,e,i);case 22:return Ng(t,e,i,e.pendingProps);case 24:return vr(e),r=Mn(on),t===null?(l=$c(),l===null&&(l=ke,c=Qc(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=i),l=c),e.memoizedState={parent:r,cache:l},ef(e),wa(e,on,l)):((t.lanes&i)!==0&&(nf(t,e),Mo(e,null,null,i),yo()),l=t.memoizedState,c=e.memoizedState,l.parent!==r?(l={parent:r,cache:r},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),wa(e,on,r)):(r=c.cache,wa(e,on,r),r!==l.cache&&Kc(e,[on],i,!0))),mn(t,e,e.pendingProps.children,i),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=e.pendingProps,r.name!=null&&r.name!=="auto"?e.flags|=t===null?18882560:18874368:ge&&Dl(e),t!==null&&t.memoizedProps.name!==r.name?e.flags|=4194816:fs(t,e),mn(t,e,r.children,i),e.child;case 29:throw e.pendingProps}throw Error(s(156,e.tag))}function sa(t){t.flags|=4}function Bf(t,e,i,r,l){var c;if((c=(t.mode&32)!==0)&&(c=i===null?_v(e,r):_v(e,r)&&(r.src!==i.src||r.srcSet!==i.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(E_())t.flags|=8192;else throw Mr=Il,tf}else t.flags&=-16777217}function Xg(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!vv(e))if(E_())t.flags|=8192;else throw Mr=Il,tf}function nu(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?pl():536870912,t.lanes|=e,gs|=e)}function Co(t,e){if(!ge)switch(t.tailMode){case"visible":break;case"collapsed":for(var i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(e=t.tail,i=null;e!==null;)e.alternate!==null&&(i=e),e=e.sibling;i===null?t.tail=null:i.sibling=null}}function Ze(t){var e=t.alternate!==null&&t.alternate.child===t.child,i=0,r=0;if(e)for(var l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=i,e}function Px(t,e,i){var r=e.pendingProps;switch(Yc(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ze(e),null;case 1:return Ze(e),null;case 3:return i=e.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),e.memoizedState.cache!==r&&(e.flags|=2048),na(on),T(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(as(e)?sa(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,jc())),Ze(e),null;case 26:var l=e.type,c=e.memoizedState;return t===null?(sa(e),c!==null?(Ze(e),Xg(e,c)):(Ze(e),Bf(e,l,null,r,i))):c?c!==t.memoizedState?(sa(e),Ze(e),Xg(e,c)):(Ze(e),e.flags&=-16777217):(t=t.memoizedProps,t!==r&&sa(e),Ze(e),Bf(e,l,t,r,i)),null;case 27:if(dt(e),i=qe.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&sa(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return Ze(e),e.subtreeFlags&=-33554433,null}t=Bt.current,as(e)?ym(e):(t=uv(l,r,i),e.stateNode=t,sa(e))}return Ze(e),e.subtreeFlags&=-33554433,null;case 5:if(dt(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&sa(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return Ze(e),e.subtreeFlags&=-33554433,null}if(c=Bt.current,as(e))ym(e);else{var p=Fo(qe.current);switch(c){case 1:c=p.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=p.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=p.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=p.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=p.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?p.createElement("select",{is:r.is}):p.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?p.createElement(l,{is:r.is}):p.createElement(l)}}c[Ct]=e,c[Xt]=r;t:for(p=e.child;p!==null;){if(p.tag===5||p.tag===6)c.appendChild(p.stateNode);else if(p.tag!==4&&p.tag!==27&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===e)break t;for(;p.sibling===null;){if(p.return===null||p.return===e)break t;p=p.return}p.sibling.return=p.return,p=p.sibling}e.stateNode=c;t:switch(bn(c,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&sa(e)}}return Ze(e),e.subtreeFlags&=-33554433,Bf(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,i),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==r&&sa(e);else{if(typeof r!="string"&&e.stateNode===null)throw Error(s(166));if(t=qe.current,as(e)){if(t=e.stateNode,i=e.memoizedProps,r=null,l=vn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[Ct]=e,t=!!(t.nodeValue===i||r!==null&&r.suppressHydrationWarning===!0||V_(t.nodeValue,i)),t||Ca(e,!0)}else t=Fo(t).createTextNode(r),t[Ct]=e,e.stateNode=t}return Ze(e),null;case 31:if(i=e.memoizedState,t===null||t.memoizedState!==null){if(r=as(e),i!==null){if(t===null){if(!r)throw Error(s(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Ct]=e}else mr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ze(e),t=!1}else i=jc(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),t=!0;if(!t)return e.flags&256?(Jn(e),e):(Jn(e),null);if((e.flags&128)!==0)throw Error(s(558))}return Ze(e),null;case 13:if(r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=as(e),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Ct]=e}else mr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ze(e),l=!1}else l=jc(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(Jn(e),e):(Jn(e),null)}return Jn(e),(e.flags&128)!==0?(e.lanes=i,e):(i=r!==null,t=t!==null&&t.memoizedState!==null,i&&(r=e.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048)),i!==t&&i&&(e.child.flags|=8192),nu(e,e.updateQueue),Ze(e),null);case 4:return T(),t===null&&Sh(e.stateNode.containerInfo),e.flags|=67108864,Ze(e),null;case 10:return na(e.type),Ze(e),null;case 19:if(uf(e),r=e.memoizedState,r===null)return Ze(e),null;if(l=(e.flags&128)!==0,c=r.rendering,c===null)if(l)Co(r,!1);else{if(nn!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(c=Gl(t),c!==null){for(e.flags|=128,Co(r,!1),t=c.updateQueue,e.updateQueue=t,nu(e,t),e.subtreeFlags=0,t=i,i=e.child;i!==null;)gm(i,t),i=i.sibling;return Eo(e,Tn.current&1|2),ge&&ta(e,r.treeForkCount),e.child}t=t.sibling}r.tail!==null&&G()>pu&&(e.flags|=128,l=!0,Co(r,!1),e.lanes=4194304)}else{if(!l)if(t=Gl(c),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,nu(e,t),Co(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!ge)return Ze(e),null}else 2*G()-r.renderingStartTime>pu&&i!==536870912&&(e.flags|=128,l=!0,Co(r,!1),e.lanes=4194304);r.isBackwards?(c.sibling=e.child,e.child=c):(t=r.last,t!==null?t.sibling=c:e.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(i=t;i!==null;){if(i.alternate!==null){i=!1;break t}i=i.sibling}i=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=G(),t.sibling=null,c=Tn.current,c=l?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!i||ge?Eo(e,c):(i=c,ne(En,e),ne(Tn,i),Dn===null&&(Dn=e)),ge&&ta(e,r.treeForkCount),t}return Ze(e),null;case 22:case 23:return Jn(e),of(),r=e.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(e.flags|=8192):r&&(e.flags|=8192),r?(i&536870912)!==0&&(e.flags&128)===0&&(Ze(e),e.subtreeFlags&6&&(e.flags|=8192)):Ze(e),i=e.updateQueue,i!==null&&nu(e,i.retryQueue),i=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),r=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),r!==i&&(e.flags|=2048),t!==null&&Nt(xr),null;case 24:return i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),na(on),Ze(e),null;case 25:return null;case 30:return e.flags|=33554432,Ze(e),null}throw Error(s(156,e.tag))}function Ix(t,e){switch(Yc(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return na(on),T(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return dt(e),null;case 31:if(e.memoizedState!==null){if(Jn(e),e.alternate===null)throw Error(s(340));mr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Jn(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(s(340));mr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return uf(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return T(),null;case 10:return na(e.type),null;case 22:case 23:return Jn(e),of(),t!==null&&Nt(xr),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return na(on),null;case 25:return null;default:return null}}function qg(t,e){switch(Yc(e),e.tag){case 3:na(on),T();break;case 26:case 27:case 5:dt(e);break;case 4:T();break;case 31:e.memoizedState!==null&&Jn(e);break;case 13:Jn(e);break;case 19:uf(e);break;case 10:na(e.type);break;case 22:case 23:Jn(e),of(),t!==null&&Nt(xr);break;case 24:na(on)}}function wo(t,e){try{var i=e.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var l=r.next;i=l;do{if((i.tag&t)===t){r=void 0;var c=i.create,p=i.inst;r=c(),p.destroy=r}i=i.next}while(i!==l)}}catch(E){Pe(e,e.return,E)}}function Ia(t,e,i){try{var r=e.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var c=l.next;r=c;do{if((r.tag&t)===t){var p=r.inst,E=p.destroy;if(E!==void 0){p.destroy=void 0,l=e;var N=i,Y=E;try{Y()}catch(et){Pe(l,N,et)}}}r=r.next}while(r!==c)}}catch(et){Pe(e,e.return,et)}}function kg(t){var e=t.updateQueue;if(e!==null){var i=t.stateNode;try{Om(e,i)}catch(r){Pe(t,t.return,r)}}}function Yg(t,e,i){i.props=Ar(t.type,t.memoizedProps),i.state=t.memoizedState;try{i.componentWillUnmount()}catch(r){Pe(t,e,r)}}function Pi(t,e){try{var i=t.ref;if(i!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,c=Qi(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=$_(c)),r=l.ref;break;case 7:if(t.stateNode===null){var p=new ii(t);m(t.child,!1,Ry,p,void 0,void 0),t.stateNode=p}r=t.stateNode;break;default:r=t.stateNode}typeof i=="function"?t.refCleanup=i(r):i.current=r}}catch(E){Pe(t,e,E)}}function An(t,e){var i=t.ref,r=t.refCleanup;if(i!==null)if(typeof r=="function")try{r()}catch(l){Pe(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){Pe(t,e,l)}else i.current=null}function iu(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var i=0;i<e.length;i++)rv(t.stateNode,e[i])}function Wg(t){for(var e=t.return;e!==null&&(Hf(e)&&rv(t.stateNode,e.stateNode),!Ff(e));)e=e.return}function Do(t){for(var e=t.return;e!==null&&(Hf(e)&&Cy(t.stateNode,e.stateNode),!Ff(e));)e=e.return}function Ff(t){return t.tag===5||t.tag===3||t.tag===27}function Hf(t){return t&&t.tag===7&&t.stateNode!==null}function Gf(t){var e=t.type,i=t.memoizedProps,r=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":i.autoFocus&&r.focus();break t;case"img":i.src?r.src=i.src:i.srcSet&&(r.srcset=i.srcSet)}}catch(l){Pe(t,t.return,l)}}function Vf(t,e,i){try{var r=t.stateNode;uy(r,t.type,i,e),r[Xt]=e}catch(l){Pe(t,t.return,l)}}function jg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&qa(t.type)||t.tag===4}function Xf(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||jg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&qa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function qf(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,e):(e=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,e.appendChild(l),i=i._reactRootContainer,i!=null||e.onclick!==null||(e.onclick=Li)),iu(t,r),Ce=!0;else if(l!==4&&(l===27&&(iu(t,r),r=null,qa(t.type)&&(i=t.stateNode,e=null)),t=t.child,t!==null))for(qf(t,e,i,r),t=t.sibling;t!==null;)qf(t,e,i,r),t=t.sibling}function au(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?i.insertBefore(l,e):i.appendChild(l),iu(t,r),Ce=!0;else if(l!==4&&(l===27&&(iu(t,r),r=null,qa(t.type)&&(i=t.stateNode)),t=t.child,t!==null))for(au(t,e,i,r),t=t.sibling;t!==null;)au(t,e,i,r),t=t.sibling}function Zg(t){var e=t.stateNode,i=t.memoizedProps;try{for(var r=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);bn(e,r,i),e[Ct]=t,e[Xt]=i}catch(c){Pe(t,t.return,c)}}var ru=!1,$n=null;function Kg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(ru=!0)}var Ii=null;function Qg(){var t=Ii;return Ii=null,t}var Gn=0;function hs(t,e,i,r,l){return Gn=0,Jg(t.child,e,i,r,l)}function Jg(t,e,i,r,l){for(var c=!1;t!==null;){if(t.tag===5){var p=t.stateNode;if(r!==null){var E=Rh(p);r.push(E),E.view&&(c=!0)}else c||Rh(p).view&&(c=!0);ru=!0,Q_(p,Gn===0?e:e+"_"+Gn,i),Gn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||Jg(t.child,e,i,r,l)&&(c=!0));t=t.sibling}return c}function Bi(t,e){for(;t!==null;)t.tag===5?J_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||Bi(t.child,e)),t=t.sibling}function su(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(su(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(s(544));var i=e.name;e=Ji(e.default,e.share),e!=="none"&&(hs(t,i,e,null,!1)||Bi(t.child,!1))}t=t.sibling}}function kf(t,e){if(t.tag===30){var i=t.stateNode,r=t.memoizedProps,l=Qi(r,i),c=Ji(r.default,i.paired?r.share:r.enter);c!=="none"?hs(t,l,c,null,!1)?(su(t),i.paired||e||xs(t,r.onEnter)):Bi(t.child,!1):su(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)kf(t,e),t=t.sibling;else su(t)}function Yf(t){if($n!==null&&$n.size!==0){var e=$n;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.memoizedProps,r=i.name;if(r!=null&&r!=="auto"){var l=e.get(r);if(l!==void 0){var c=Ji(i.default,i.share);if(c!=="none"&&(hs(t,r,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,xs(t,i.onShare)):Bi(t.child,!1)),e.delete(r),e.size===0)break}}}Yf(t)}t=t.sibling}}}function Wf(t){if(t.tag===30){var e=t.memoizedProps,i=Qi(e,t.stateNode),r=$n!==null?$n.get(i):void 0,l=Ji(e.default,r!==void 0?e.share:e.exit);l!=="none"&&(hs(t,i,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,$n.delete(i),xs(t,e.onShare)):xs(t,e.onExit):Bi(t.child,!1)),$n!==null&&Yf(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Wf(t),t=t.sibling;else $n!==null&&Yf(t)}function $g(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,i=Qi(e,t.stateNode);e=Ji(e.default,e.update),t.flags&=-5,e!=="none"&&hs(t,i,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&$g(t);t=t.sibling}}function jf(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,Bi(t.child,!1))}jf(t)}t=t.sibling}}function ou(t){if(t.tag===30)t.stateNode.paired=null,Bi(t.child,!1),jf(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ou(t),t=t.sibling;else jf(t)}function t_(t){for(t=t.child;t!==null;)t.tag===30?Bi(t.child,!1):(t.subtreeFlags&33554432)!==0&&t_(t),t=t.sibling}function Zf(t,e,i,r,l,c,p){for(var E=!1;e!==null;){if(e.tag===5){var N=e.stateNode;if(c!==null&&Gn<c.length){var Y=c[Gn],et=Rh(N);(Y.view||et.view)&&(E=!0);var pt;if(pt=(t.flags&4)===0)if(et.clip)pt=!0;else{pt=Y.rect;var X=et.rect;pt=pt.y!==X.y||pt.x!==X.x||pt.height!==X.height||pt.width!==X.width}pt&&(t.flags|=4),et.abs?et=!Y.abs:(Y=Y.rect,et=et.rect,et=Y.height!==et.height||Y.width!==et.width),et&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Q_(N,Gn===0?i:i+"_"+Gn,l),E&&(t.flags&4)!==0||(Ii===null&&(Ii=[]),Ii.push(N,Gn===0?r:r+"_"+Gn,e.memoizedProps)),Gn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&p?t.flags|=e.flags&32:Zf(t,e.child,i,r,l,c,p)&&(E=!0));e=e.sibling}return E}function e_(t,e){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=t.stateNode,l=Qi(i,r),c=Ji(i.default,i.update),p;p=t.memoizedState,t.memoizedState=null,r=t;var E=t.child;Gn=0,l=Zf(r,E,l,l,c,p,!1),(t.flags&4)!==0&&l&&xs(t,i.onUpdate)}else(t.subtreeFlags&33554432)!==0&&e_(t);t=t.sibling}}var Sn=!1,Oe=!1,Fi=!1,Kf=!1,n_=typeof WeakSet=="function"?WeakSet:Set,xn=null,Hi=!1,Uo=!1,lu=!1,Qf=!1;function Bx(t,e,i){if(t=t.containerInfo,Mh=Ds,t=sm(t),Pc(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var c=l.anchorOffset,p=l.focusNode;l=l.focusOffset;try{r.nodeType,p.nodeType}catch{r=null;break t}var E=0,N=-1,Y=-1,et=0,pt=0,X=t,$=null;e:for(;;){for(var Dt;X!==r||c!==0&&X.nodeType!==3||(N=E+c),X!==p||l!==0&&X.nodeType!==3||(Y=E+l),X.nodeType===3&&(E+=X.nodeValue.length),(Dt=X.firstChild)!==null;)$=X,X=Dt;for(;;){if(X===t)break e;if($===r&&++et===c&&(N=E),$===p&&++pt===l&&(Y=E),(Dt=X.nextSibling)!==null)break;X=$,$=X.parentNode}X=Dt}r=N===-1||Y===-1?null:{start:N,end:Y}}else r=null}r=r||{start:0,end:0}}else r=null;for(Eh={focusedElem:t,selectionRange:r},Ds=!1,i=(i&335544064)===i,xn=e,e=i?9270:1024;xn!==null;){if(t=xn,i&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)i&&Wf(r[c]);if(t.alternate===null&&(t.flags&2)!==0)i&&Kg(t),uu(i);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&i&&Wf(r),uu(i);continue}else if(r!==null&&r.memoizedState!==null){i&&Kg(t),uu(i);continue}}r=t.child,(t.subtreeFlags&e)!==0&&r!==null?(r.return=t,xn=r):(i&&$g(t),uu(i))}}$n=null}function uu(t){for(;xn!==null;){var e=xn,i=t,r=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){i=void 0,l=r.memoizedProps,r=r.memoizedState;var c=e.stateNode;try{var p=Ar(e.type,l);i=c.getSnapshotBeforeUpdate(p,r),c.__reactInternalSnapshotBeforeUpdate=i}catch(E){Pe(e,e.return,E)}}break;case 3:if((l&1024)!==0){if(r=e.stateNode.containerInfo,i=r.nodeType,i===9)Dh(r);else if(i===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Dh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&r!==null&&(i=Qi(r.memoizedProps,r.stateNode),l=e.memoizedProps,l=Ji(l.default,l.update),l!=="none"&&hs(r,i,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=e.sibling,r!==null){r.return=e.return,xn=r;break}xn=e.return}}function i_(t,e,i){var r=i.flags;switch(i.tag){case 0:case 11:case 15:Gi(t,i),r&4&&wo(5,i);break;case 1:if(Gi(t,i),r&4)if(t=i.stateNode,e===null)try{t.componentDidMount()}catch(p){Pe(i,i.return,p)}else{var l=Ar(i.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(p){Pe(i,i.return,p)}}r&64&&kg(i),r&512&&Pi(i,i.return);break;case 3:if(Gi(t,i),r&64&&(t=i.updateQueue,t!==null)){if(e=null,i.child!==null)switch(i.child.tag){case 27:case 5:e=i.child.stateNode;break;case 1:e=i.child.stateNode}try{Om(t,e)}catch(p){Pe(i,i.return,p)}}break;case 27:e===null&&r&4&&Zg(i);case 26:case 5:Gi(t,i),e===null&&r&4&&Gf(i),r&512&&Pi(i,i.return);break;case 12:Gi(t,i);break;case 31:Gi(t,i),r&4&&o_(t,i);break;case 13:Gi(t,i),r&4&&l_(t,i),r&64&&(t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(i=Kx.bind(null,i),Uy(t,i))));break;case 22:if(r=i.memoizedState!==null||Sn,!r){var c=e!==null&&e.memoizedState!==null||Oe;e=Sn,l=Oe,Sn=r,(Oe=c)&&!l?(r=2,(i.subtreeFlags&8772)!==0&&(r|=1),Mi(t,i,r)):Gi(t,i),Sn=e,Oe=l}break;case 30:Gi(t,i),r&512&&Pi(i,i.return);break;case 7:r&512&&Pi(i,i.return);default:Gi(t,i)}}function Jf(t,e){for(t=t.child;t!==null;)a_(t,e),t=t.sibling}function a_(t,e){switch(t.tag){case 5:case 26:try{var i=t.stateNode;if(e){var r=i.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,p=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=p==null||typeof p=="boolean"?"":(""+p).trim()}}catch(N){Pe(t,t.return,N)}$f(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,Ce=!0}catch(N){Pe(t,t.return,N)}break;case 18:try{var E=t.stateNode;e?K_(E,!0):K_(t.stateNode,!1)}catch(N){Pe(t,t.return,N)}break;case 22:case 23:t.memoizedState===null&&Jf(t,e);break;default:Jf(t,e)}}function $f(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var i=t,r=e;switch(i.tag){case 4:a_(i,r);break t;case 22:i.memoizedState===null&&$f(i,r);break t;default:$f(i,r)}}t=t.sibling}}function r_(t){var e=t.alternate;e!==null&&(t.alternate=null,r_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&$t(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Qe=null,Vn=!1;function xi(t,e,i){for(i=i.child;i!==null;)s_(t,e,i),i=i.sibling}function s_(t,e,i){if(Je&&typeof Je.onCommitFiberUnmount=="function")try{Je.onCommitFiberUnmount(xe,i)}catch{}switch(i.tag){case 26:Oe||An(i,e),xi(t,e,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!Oe&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:Oe||An(i,e),Do(i);var r=Qe,l=Vn;qa(i.type)&&(Qe=i.stateNode,Vn=!1),xi(t,e,i),cv(i.stateNode,i.type,i.memoizedProps),Qe=r,Vn=l;break;case 5:Oe||An(i,e),Do(i);case 6:if(i.tag===6&&Do(i),r=Qe,l=Vn,Qe=null,xi(t,e,i),Qe=r,Vn=l,Qe!==null)if(Vn)try{(Qe.nodeType===9?Qe.body:Qe.nodeName==="HTML"?Qe.ownerDocument.body:Qe).removeChild(i.stateNode),Ce=!0}catch(c){Pe(i,e,c)}else try{Qe.removeChild(i.stateNode),Ce=!0}catch(c){Pe(i,e,c)}break;case 18:Qe!==null&&(Vn?(t=Qe,Z_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,i.stateNode),Us(t)):Z_(Qe,i.stateNode));break;case 4:r=Qe,l=Vn,Qe=i.stateNode.containerInfo,Vn=!0,xi(t,e,i),Qe=r,Vn=l;break;case 0:case 11:case 14:case 15:Ia(2,i,e),Oe||Ia(4,i,e),xi(t,e,i);break;case 1:Oe||(An(i,e),r=i.stateNode,typeof r.componentWillUnmount=="function"&&Yg(i,e,r)),xi(t,e,i);break;case 21:xi(t,e,i);break;case 22:Oe=(r=Oe)||i.memoizedState!==null,xi(t,e,i),Oe=r;break;case 30:An(i,e),xi(t,e,i);break;case 7:Oe||An(i,e),xi(t,e,i);break;default:xi(t,e,i)}}function o_(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Us(t)}catch(i){Pe(e,e.return,i)}}}function l_(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Us(t)}catch(i){Pe(e,e.return,i)}}function Fx(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new n_),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new n_),e;default:throw Error(s(435,t.tag))}}function cu(t,e){var i=Fx(t);e.forEach(function(r){if(!i.has(r)){i.add(r);var l=Qx.bind(null,t,r);r.then(l,l)}})}function Pn(t,e,i){var r=e.deletions;if(r!==null)for(var l=0;l<r.length;l++){var c=r[l],p=t,E=e,N=E;t:for(;N!==null;){switch(N.tag){case 27:if(qa(N.type)){Qe=N.stateNode,Vn=!1;break t}break;case 5:Qe=N.stateNode,Vn=!1;break t;case 3:case 4:Qe=N.stateNode.containerInfo,Vn=!0;break t}N=N.return}if(Qe===null)throw Error(s(160));s_(p,E,c),Qe=null,Vn=!1,p=c.alternate,p!==null&&(p.return=null),c.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)u_(e,t,i),e=e.sibling}var yi=null;function u_(t,e,i){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var p=r[c];p.ref.impl=p.nextImpl}Pn(e,t,i),In(t),l&4&&(Ia(3,t,t.return),wo(3,t),Ia(5,t,t.return));break;case 1:Pn(e,t,i),In(t),l&512&&(Oe||r===null||An(r,r.return)),l&64&&Sn&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(i=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=i===null?e:i.concat(e))));break;case 26:if(c=yi,Pn(e,t,i),In(t),l&512&&(Oe||r===null||An(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,i=t.memoizedState,r===null)if(i===null)if(t.stateNode===null)if(Sn)t.stateNode=Y_(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,i=t.memoizedProps,l=c.ownerDocument||c;e:switch(e){case"title":r=l.getElementsByTagName("title")[0],(!r||r[De]||r[Ct]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(e),l.head.insertBefore(r,l.querySelector("head > title"))),bn(r,e,i),r[Ct]=t,Re(r),e=r;break t;case"link":if(c=gv("link","href",l).get(e+(i.href||""))){for(p=0;p<c.length;p++)if(r=c[p],r.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&r.getAttribute("rel")===(i.rel==null?null:i.rel)&&r.getAttribute("title")===(i.title==null?null:i.title)&&r.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){c.splice(p,1);break e}}r=l.createElement(e),bn(r,e,i),l.head.appendChild(r);break;case"meta":if(c=gv("meta","content",l).get(e+(i.content||""))){for(p=0;p<c.length;p++)if(r=c[p],r.getAttribute("content")===(i.content==null?null:""+i.content)&&r.getAttribute("name")===(i.name==null?null:i.name)&&r.getAttribute("property")===(i.property==null?null:i.property)&&r.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&r.getAttribute("charset")===(i.charSet==null?null:i.charSet)){c.splice(p,1);break e}}r=l.createElement(e),bn(r,e,i),l.head.appendChild(r);break;default:throw Error(s(468,e))}r[Ct]=t,Re(r),e=r}t.stateNode=e}else Sn||Ih(c,t.type,t.stateNode);else t.stateNode=mv(c,i,t.memoizedProps);else l!==i?(l===null?(e=r.stateNode,e===null||Oe||e.parentNode.removeChild(e)):l.count--,i===null?Sn||Ih(c,t.type,t.stateNode):mv(c,i,t.memoizedProps)):i===null&&t.stateNode!==null&&Vf(t,t.memoizedProps,r.memoizedProps);break;case 27:Pn(e,t,i),In(t),l&512&&(Oe||r===null||An(r,r.return)),r!==null&&l&4&&Vf(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=Fi,Fi=!1,Pn(e,t,i),Fi=c,In(t),l&512&&(Oe||r===null||An(r,r.return)),t.flags&32){e=t.stateNode;try{jr(e,""),Ce=!0}catch(et){Pe(t,t.return,et)}}l&4&&t.stateNode!=null&&(e=t.memoizedProps,Vf(t,e,r!==null?r.memoizedProps:e)),l&1024&&(Kf=!0);break;case 6:if(Pn(e,t,i),In(t),l&4){if(t.stateNode===null)throw Error(s(162));e=t.memoizedProps,i=t.stateNode;try{i.nodeValue=e,Ce=!0}catch(et){Pe(t,t.return,et)}}break;case 3:if(Ce=!1,Au=null,c=yi,yi=Ho(e.containerInfo),Pn(e,t,i),yi=c,In(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Us(e.containerInfo)}catch(et){Pe(t,t.return,et)}Kf&&(Kf=!1,c_(t)),Ce=!1;break;case 4:l=Fi,Fi=Sn,r=Dp(),c=yi,yi=Ho(t.stateNode.containerInfo),Pn(e,t,i),In(t),yi=c,Ce&&Uo&&(lu=!0),Ce=r,Fi=l;break;case 12:Pn(e,t,i),In(t);break;case 31:Pn(e,t,i),In(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,cu(t,e)));break;case 13:Pn(e,t,i),In(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(du=G()),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,cu(t,e)));break;case 22:c=t.memoizedState!==null,p=r!==null&&r.memoizedState!==null;var E=Sn,N=Oe,Y=Fi;Sn=E||c,Fi=Y||c,Oe=N||p,Pn(e,t,i),Oe=N,Fi=Y,Sn=E,In(t),l&8192&&(e=t.stateNode,e._visibility=c?e._visibility&-2:e._visibility|1,!c||r===null||p||Sn||Oe||(e=p||Oe,i=Sn,r=Oe,Sn=c||Sn,Oe=e,Ba(t,2),Sn=i,Oe=r),!c&&Fi||Jf(t,c)),l&4&&(e=t.updateQueue,e!==null&&(i=e.retryQueue,i!==null&&(e.retryQueue=null,cu(t,i))));break;case 19:Pn(e,t,i),In(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,cu(t,e)));break;case 30:l&512&&(Oe||r===null||An(r,r.return)),l=Dp(),c=Uo,p=(i&335544064)===i,E=t.memoizedProps,Uo=p&&Ji(E.default,E.update)!=="none",Pn(e,t,i),In(t),p&&r!==null&&Ce&&(t.flags|=4),Uo=c,Ce=l;break;case 21:break;case 7:l&512&&(Oe||r===null||An(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Pn(e,t,i),In(t)}}function In(t){var e=t.flags;if(e&2){try{for(var i,r=t.return;r!==null;){if(jg(r)){i=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(Hf(l)){var c=l.stateNode;r===null?r=[c]:r.push(c)}if(Ff(l))break;l=l.return}var p=r;if(i==null)throw Error(s(160));switch(i.tag){case 27:var E=i.stateNode,N=Xf(t);au(t,N,E,p);break;case 5:var Y=i.stateNode;i.flags&32&&(jr(Y,""),i.flags&=-33);var et=Xf(t);au(t,et,Y,p);break;case 3:case 4:var pt=i.stateNode.containerInfo,X=Xf(t);qf(t,X,pt,p);break;default:throw Error(s(161))}}catch($){Pe(t,t.return,$)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function c_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;c_(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,Ds=!0,e.reset(),Ds=!1),t=t.sibling}}function ds(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)f_(e,t),e=e.sibling;else e_(e)}function f_(t,e){var i=t.alternate;if(i===null)kf(t,!1);else switch(t.tag){case 3:if(Qf=Hi=!1,Qg(),ds(e,t),!Hi&&!lu){if(t=Ii,t!==null)for(var r=0;r<t.length;r+=3){i=t[r];var l=t[r+1];J_(i,t[r+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Qf=!0}Ii=null;break;case 5:ds(e,t);break;case 4:r=Hi,Hi=!1,ds(e,t),Hi&&(lu=!0),Hi=r;break;case 22:t.memoizedState===null&&(i.memoizedState!==null?kf(t,!1):ds(e,t));break;case 30:r=Hi,l=Qg(),Hi=!1,ds(e,t),Hi&&(t.flags|=4);var c=t.memoizedProps,p=t.stateNode;e=Qi(c,p),p=Qi(i.memoizedProps,p);var E=Ji(c.default,c.update);E==="none"?e=!1:(c=i.memoizedState,i.memoizedState=null,i=t.child,Gn=0,e=Zf(t,i,e,p,E,c,!0),Gn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(xs(t,t.memoizedProps.onUpdate),Ii=l):l!==null&&(l.push.apply(l,Ii),Ii=l),Hi=(t.flags&32)!==0?!0:r;break;default:ds(e,t)}}function Gi(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)i_(t,e.alternate,e),e=e.sibling}function Ba(t,e){for(t=t.child;t!==null;){var i=t,r=e;switch(i.tag){case 0:case 11:case 14:case 15:Ia(4,i,i.return),Ba(i,r);break;case 1:An(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&Yg(i,i.return,l),Ba(i,r);break;case 27:(r&2)!==0&&cv(i.stateNode,i.type,i.memoizedProps);case 5:An(i,i.return),i.tag!==5&&i.tag!==27||Do(i),Ba(i,r);break;case 6:Do(i);break;case 26:An(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||Oe||l.parentNode.removeChild(l),Ba(i,r);break;case 22:i.memoizedState===null&&Ba(i,r);break;case 30:An(i,i.return),Ba(i,r);break;case 7:An(i,i.return);default:Ba(i,r)}t=t.sibling}}function Mi(t,e,i){for(i=(e.subtreeFlags&8772)!==0?i:i&-2,e=e.child;e!==null;){var r=e.alternate,l=t,c=e,p=c.flags,E=(i&1)!==0;switch(c.tag){case 0:case 11:case 15:Mi(l,c,i),wo(4,c);break;case 1:if(Mi(l,c,i),r=c,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(et){Pe(r,r.return,et)}if(r=c,l=r.updateQueue,l!==null){var N=r.stateNode;try{var Y=l.shared.hiddenCallbacks;if(Y!==null)for(l.shared.hiddenCallbacks=null,l=0;l<Y.length;l++)Lm(Y[l],N)}catch(et){Pe(r,r.return,et)}}E&&p&64&&kg(c),Pi(c,c.return);break;case 27:(i&2)!==0&&Zg(c);case 5:c.tag!==5&&c.tag!==27||Wg(c),Mi(l,c,i),E&&r===null&&p&4&&Gf(c),Pi(c,c.return);break;case 6:Wg(c);break;case 26:N=c.stateNode,c.memoizedState!==null||N===null||Sn||Ih(Ho(N.ownerDocument),c.type,N),Mi(l,c,i),E&&r===null&&p&4&&Gf(c),Pi(c,c.return);break;case 12:Mi(l,c,i);break;case 31:Mi(l,c,i),E&&p&4&&o_(l,c);break;case 13:Mi(l,c,i),E&&p&4&&l_(l,c);break;case 22:c.memoizedState===null&&Mi(l,c,i),Pi(c,c.return);break;case 30:Mi(l,c,i),Pi(c,c.return);break;case 7:Pi(c,c.return);default:Mi(l,c,i)}e=e.sibling}}function th(t,e){var i=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==i&&(t!=null&&t.refCount++,i!=null&&go(i))}function eh(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&go(t))}function di(t,e,i,r){var l=(i&335544064)===i;if(e.subtreeFlags&(l?10262:10256))for(e=e.child;e!==null;)h_(t,e,i,r),e=e.sibling;else l&&t_(e)}function h_(t,e,i,r){var l=(i&335544064)===i;l&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&ou(e);var c=e.flags;switch(e.tag){case 0:case 11:case 15:di(t,e,i,r),c&2048&&wo(9,e);break;case 1:di(t,e,i,r);break;case 3:di(t,e,i,r),l&&Qf&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,e.alternate!==null&&(c=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==c&&(e.refCount++,c!=null&&go(c)));break;case 12:if(c&2048){di(t,e,i,r),c=e.stateNode;try{var p=e.memoizedProps,E=p.id,N=p.onPostCommit;typeof N=="function"&&N(E,e.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(Y){Pe(e,e.return,Y)}}else di(t,e,i,r);break;case 31:di(t,e,i,r);break;case 13:di(t,e,i,r);break;case 23:break;case 22:p=e.stateNode,E=e.alternate,e.memoizedState!==null?(l&&E!==null&&E.memoizedState===null&&ou(E),p._visibility&2?di(t,e,i,r):No(t,e)):(l&&E!==null&&E.memoizedState!==null&&ou(e),p._visibility&2?di(t,e,i,r):(p._visibility|=2,ps(t,e,i,r,(e.subtreeFlags&10256)!==0||!1))),c&2048&&th(E,e);break;case 24:di(t,e,i,r),c&2048&&eh(e.alternate,e);break;case 30:l&&(c=e.alternate,c!==null&&(Bi(c.child,!0),Bi(e.child,!0))),di(t,e,i,r);break;default:di(t,e,i,r)}}function ps(t,e,i,r,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var c=t,p=e,E=i,N=r,Y=p.flags;switch(p.tag){case 0:case 11:case 15:ps(c,p,E,N,l),wo(8,p);break;case 23:break;case 22:var et=p.stateNode;p.memoizedState!==null?et._visibility&2?ps(c,p,E,N,l):No(c,p):(et._visibility|=2,ps(c,p,E,N,l)),l&&Y&2048&&th(p.alternate,p);break;case 24:ps(c,p,E,N,l),l&&Y&2048&&eh(p.alternate,p);break;default:ps(c,p,E,N,l)}e=e.sibling}}function No(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var i=t,r=e,l=r.flags;switch(r.tag){case 22:No(i,r),l&2048&&th(r.alternate,r);break;case 24:No(i,r),l&2048&&eh(r.alternate,r);break;default:No(i,r)}e=e.sibling}}var br=8192;function Rr(t,e,i){if(t.subtreeFlags&br)for(t=t.child;t!==null;)d_(t,e,i),t=t.sibling}function d_(t,e,i){switch(t.tag){case 26:Rr(t,e,i),t.flags&br&&(t.memoizedState!==null?ky(i,yi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&xv(i,t)));break;case 5:Rr(t,e,i),t.flags&br&&(t=t.stateNode,(e&335544128)===e&&xv(i,t));break;case 3:case 4:var r=yi;yi=Ho(t.stateNode.containerInfo),Rr(t,e,i),yi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=br,br=16777216,Rr(t,e,i),br=r):Rr(t,e,i));break;case 30:if((t.flags&br)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,$n===null&&($n=new Map),$n.set(r,l)}Rr(t,e,i);break;default:Rr(t,e,i)}}function p_(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Lo(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];xn=r,g_(r,t)}p_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)m_(t),t=t.sibling}function m_(t){switch(t.tag){case 0:case 11:case 15:Lo(t),t.flags&2048&&Ia(9,t,t.return);break;case 3:Lo(t);break;case 12:Lo(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,fu(t)):Lo(t);break;default:Lo(t)}}function fu(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];xn=r,g_(r,t)}p_(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Ia(8,e,e.return),fu(e);break;case 22:i=e.stateNode,i._visibility&2&&(i._visibility&=-3,fu(e));break;default:fu(e)}t=t.sibling}}function g_(t,e){for(;xn!==null;){var i=xn;switch(i.tag){case 0:case 11:case 15:Ia(8,i,e);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var r=i.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:go(i.memoizedState.cache)}if(r=i.child,r!==null)r.return=i,xn=r;else t:for(i=t;xn!==null;){r=xn;var l=r.sibling,c=r.return;if(r_(r),r===i){xn=null;break t}if(l!==null){l.return=c,xn=l;break t}xn=c}}}var Hx={getCacheForType:function(t){var e=Mn(on),i=e.data.get(t);return i===void 0&&(i=t(),e.data.set(t,i)),i},cacheSignal:function(){return Mn(on).controller.signal}},Gx=typeof WeakMap=="function"?WeakMap:Map,Ne=0,ke=null,ve=null,ye=0,ze=0,ti=null,Fa=!1,ms=!1,nh=!1,oa=0,nn=0,Ha=0,Cr=0,hu=0,ei=0,gs=0,Oo=null,Xn=null,ih=!1,du=0,__=0,pu=1/0,mu=null,Ga=null,$e=0,Ei=null,wr=null,Vi=0,ah=0,rh=null,v_=null,_s=null,vs=null,Ss=null,zo=0,gu=null;function ni(){return(Ne&2)!==0&&ye!==0?ye&-ye:Mt.T!==null?mh():Et()}function S_(){if(ei===0)if((ye&536870912)===0||ge){var t=ji;ji<<=1,(ji&3932160)===0&&(ji=262144),ei=t}else ei=536870912;return t=En.current,t!==null&&(t.flags|=32),ei}function xs(t,e){if(e!=null){var i=t.stateNode,r=i.ref;r===null&&(r=i.ref=$_(Qi(t.memoizedProps,i))),vs===null&&(vs=[]),vs.push(e.bind(null,r))}}function qn(t,e,i){(t===ke&&(ze===2||ze===9)||t.cancelPendingCommit!==null)&&(ys(t,0),Va(t,ye,ei,!1)),cr(t,i),((Ne&2)===0||t!==ke)&&(t===ke&&((Ne&2)===0&&(Cr|=i),nn===4&&Va(t,ye,ei,!1)),Xi(t))}function x_(t,e,i){if((Ne&6)!==0)throw Error(s(327));var r=!i&&(e&127)===0&&(e&t.expiredLanes)===0||Ma(t,e),l=r?qx(t,e):oh(t,e,!0),c=r;do{if(l===0){ms&&!r&&Va(t,e,0,!1);break}else{if(i=t.current.alternate,c&&!Vx(i)){l=oh(t,e,!1),c=!1;continue}if(l===2){if(c=e,t.errorRecoveryDisabledLanes&c)var p=0;else p=t.pendingLanes&-536870913,p=p!==0?p:p&536870912?536870912:0;if(p!==0){e=p;t:{var E=t;l=Oo;var N=E.current.memoizedState.isDehydrated;if(N&&(ys(E,p).flags|=256),p=oh(E,p,!1),p!==2&&p!==6){if(nh&&!N){E.errorRecoveryDisabledLanes|=c,Cr|=c,l=4;break t}c=Xn,Xn=l,c!==null&&(Xn===null?Xn=c:Xn.push.apply(Xn,c))}l=p}if(c=!1,l!==2)continue}}if(l===1){ys(t,0),Va(t,e,0,!0);break}t:{switch(r=t,c=l,c){case 0:case 1:throw Error(s(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:Va(r,e,ei,!Fa);break t;case 2:Xn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((e&62914560)===e&&(l=du+300-G(),10<l)){if(Va(r,e,ei,!Fa),ur(r,0,!0)!==0)break t;Vi=e,r.timeoutHandle=bh(y_.bind(null,r,i,Xn,mu,ih,e,ei,Cr,gs,Fa,c,"Throttled",-0,0),l);break t}y_(r,i,Xn,mu,ih,e,ei,Cr,gs,Fa,c,null,-0,0)}}break}while(!0);Xi(t)}function y_(t,e,i,r,l,c,p,E,N,Y,et,pt,X,$){t.timeoutHandle=-1;var Dt=e.subtreeFlags,qt=(c&335544064)===c;if(pt=null,(qt||Dt&8192||(Dt&16785408)===16785408)&&(pt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Li},$n=null,d_(e,c,pt),qt&&(Dt=pt,qt=t.containerInfo,qt=(qt.nodeType===9?qt:qt.ownerDocument).__reactViewTransition,qt!=null&&(Dt.count++,Dt.waitingForViewTransition=!0,Dt=Xo.bind(Dt),qt.finished.then(Dt,Dt))),Dt=(c&62914560)===c?du-G():(c&4194048)===c?__-G():0,Dt=Yy(pt,Dt),Dt!==null)){Vi=c,t.cancelPendingCommit=Dt(w_.bind(null,t,e,c,i,r,l,p,E,N,Y,et,pt,null,X,$)),Va(t,c,p,!Y);return}w_(t,e,c,i,r,l,p,E,N,Y,et,pt)}function Vx(t){for(var e=t;;){var i=e.tag;if((i===0||i===11||i===15)&&e.flags&16384&&(i=e.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var r=0;r<i.length;r++){var l=i[r],c=l.getSnapshot;l=l.value;try{if(!Qn(c(),l))return!1}catch{return!1}}if(i=e.child,e.subtreeFlags&16384&&i!==null)i.return=e,e=i;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Va(t,e,i,r){e=dl(t,e),e&=~hu,e&=~Cr,t.suspendedLanes|=e,t.pingedLanes&=~e,r&&(t.warmLanes|=e),r=t.expirationTimes;for(var l=e;0<l;){var c=31-Cn(l),p=1<<c;r[c]=-1,l&=~p}i!==0&&b(t,i,e)}function _u(){return(Ne&6)===0?(Po(0),!1):!0}function sh(){if(ve!==null){if(ze===0)var t=ve.return;else t=ve,ea=gr=null,pf(t),os=null,So=0,t=ve;for(;t!==null;)qg(t.alternate,t),t=t.return;ve=null}}function ys(t,e){var i=t.timeoutHandle;return i!==-1&&(t.timeoutHandle=-1,hy(i)),i=t.cancelPendingCommit,i!==null&&(t.cancelPendingCommit=null,i()),Vi=0,sh(),ke=t,ve=i=$i(t.current,null),ye=e,ze=0,ti=null,Fa=!1,ms=Ma(t,e),nh=!1,gs=ei=hu=Cr=Ha=nn=0,Xn=Oo=null,ih=!1,oa=dl(t,e),Al(),i}function M_(t,e){fe=null,Mt.H=Kl,e===ss||e===Pl?(e=wm(),ze=3):e===tf?(e=wm(),ze=4):ze=e===wf?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,ti=e,ve===null&&(nn=1,Ql(t,ui(e,t.current)))}function E_(){var t=En.current;return t===null?!0:(ye&4194048)===ye?Dn===null:(ye&62914560)===ye||(ye&536870912)!==0?t===Dn:!1}function T_(){var t=Mt.H;return Mt.H=Kl,t===null?Kl:t}function A_(){var t=Mt.A;return Mt.A=Hx,t}function vu(){nn=4,Fa||(ye&4194048)!==ye&&En.current!==null||(ms=!0),(Ha&134217727)===0&&(Cr&134217727)===0||ke===null||Va(ke,ye,ei,!1)}function oh(t,e,i){var r=Ne;Ne|=2;var l=T_(),c=A_();(ke!==t||ye!==e)&&(mu=null,ys(t,e)),e=!1;var p=nn;t:do try{if(ze!==0&&ve!==null){var E=ve,N=ti;switch(ze){case 8:sh(),p=6;break t;case 3:case 2:case 9:case 6:En.current===null&&(e=!0);var Y=ze;if(ze=0,ti=null,Ms(t,E,N,Y),i&&ms){p=0;break t}break;default:Y=ze,ze=0,ti=null,Ms(t,E,N,Y)}}Xx(),p=nn;break}catch(et){M_(t,et)}while(!0);return e&&t.shellSuspendCounter++,ea=gr=null,Ne=r,Mt.H=l,Mt.A=c,ve===null&&(ke=null,ye=0,Al()),p}function Xx(){for(;ve!==null;)b_(ve)}function qx(t,e){var i=Ne;Ne|=2;var r=T_(),l=A_();ke!==t||ye!==e?(mu=null,pu=G()+500,ys(t,e)):ms=Ma(t,e);t:do try{if(ze!==0&&ve!==null){e=ve;var c=ti;e:switch(ze){case 1:ze=0,ti=null,Ms(t,e,c,1);break;case 2:case 9:if(Rm(c)){ze=0,ti=null,R_(e);break}e=function(){ze!==2&&ze!==9||ke!==t||(ze=7),Xi(t)},c.then(e,e);break t;case 3:ze=7;break t;case 4:ze=5;break t;case 7:Rm(c)?(ze=0,ti=null,R_(e)):(ze=0,ti=null,Ms(t,e,c,7));break;case 5:var p=null;switch(ve.tag){case 26:p=ve.memoizedState;case 5:case 27:var E=ve;if(p?vv(p):E.stateNode.complete){ze=0,ti=null;var N=E.sibling;if(N!==null)ve=N;else{var Y=E.return;Y!==null?(ve=Y,Su(Y)):ve=null}break e}}ze=0,ti=null,Ms(t,e,c,5);break;case 6:ze=0,ti=null,Ms(t,e,c,6);break;case 8:sh(),nn=6;break t;default:throw Error(s(462))}}kx();break}catch(et){M_(t,et)}while(!0);return ea=gr=null,Mt.H=r,Mt.A=l,Ne=i,ve!==null?0:(ke=null,ye=0,Al(),nn)}function kx(){for(;ve!==null&&!Ot();)b_(ve)}function b_(t){var e=Vg(t.alternate,t,oa);t.memoizedProps=t.pendingProps,e===null?Su(t):ve=e}function R_(t){var e=t,i=e.alternate;switch(e.tag){case 15:case 0:e=zg(i,e,e.pendingProps,e.type,void 0,ye);break;case 11:e=zg(i,e,e.pendingProps,e.type.render,e.ref,ye);break;case 5:pf(e);var r=e;r===vn&&(ge?(Ul(r),r.tag===5&&r.stateNode!=null&&(je=r.stateNode)):(Ul(r),ge=!0));default:qg(i,e),e=ve=gm(e,oa),e=Vg(i,e,oa)}t.memoizedProps=t.pendingProps,e===null?Su(t):ve=e}function Ms(t,e,i,r){ea=gr=null,pf(e),os=null,So=0;var l=e.return;try{if(Nx(t,l,e,i,ye)){nn=1,Ql(t,ui(i,t.current)),ve=null;return}}catch(c){if(l!==null)throw ve=l,c;nn=1,Ql(t,ui(i,t.current)),ve=null;return}e.flags&32768?(ge||r===1?t=!0:ms||(ye&536870912)!==0?t=!1:(Fa=t=!0,(r===2||r===9||r===3||r===6)&&(r=En.current,r!==null&&r.tag===13&&(r.flags|=16384))),C_(e,t)):Su(e)}function Su(t){var e=t;do{if((e.flags&32768)!==0){C_(e,Fa);return}t=e.return;var i=Px(e.alternate,e,oa);if(i!==null){ve=i;return}if(e=e.sibling,e!==null){ve=e;return}ve=e=t}while(e!==null);nn===0&&(nn=5)}function C_(t,e){do{var i=Ix(t.alternate,t);if(i!==null){i.flags&=32767,ve=i;return}if(i=t.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!e&&(t=t.sibling,t!==null)){ve=t;return}ve=t=i}while(t!==null);nn=6,ve=null}function w_(t,e,i,r,l,c,p,E,N,Y,et,pt){t.cancelPendingCommit=null;do xu();while($e!==0);if((Ne&6)!==0)throw Error(s(327));if(e!==null){if(e===t.current)throw Error(s(177));t===ke&&(ve=ke=null,ye=0),wr=e,Ei=t,Vi=i,rh=l,v_=r,Yx(t,e,i,p,E,N,pt)}}function Yx(t,e,i,r,l,c,p){var E=e.lanes|e.childLanes;if(ah=E,E|=Gc,vc(t,i,E,r,l,c),vs=null,(i&335544064)===i?(Ss=xx(t),r=10262):(Ss=null,r=10256),(e.subtreeFlags&r)!==0||(e.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,Jx(xt,function(){return fh(),null})):(t.callbackNode=null,t.callbackPriority=0),ru=!1,r=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||r){r=Mt.T,Mt.T=null,l=kt.p,kt.p=2,c=Ne,Ne|=4;try{Bx(t,e,i)}finally{Ne=c,kt.p=l,Mt.T=r}}$e=1,ru?_s=vy(p,t.containerInfo,Ss,lh,uh,jx,ch,fh,Wx):(lh(),uh(),ch())}function Wx(t){if($e!==0){var e=Ei.onRecoverableError;e(t,{componentStack:null})}}function jx(){$e===3&&($e=0,f_(wr,Ei),$e=4)}function lh(){if($e===1){$e=0;var t=Ei,e=wr,i=Vi,r=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||r){r=Mt.T,Mt.T=null;var l=kt.p;kt.p=2;var c=Ne;Ne|=4;try{Uo=lu=!1,u_(e,t,i),i=Eh;var p=sm(t.containerInfo),E=i.focusedElem,N=i.selectionRange;if(p!==E&&E&&E.ownerDocument&&rm(E.ownerDocument.documentElement,E)){if(N!==null&&Pc(E)){var Y=N.start,et=N.end;if(et===void 0&&(et=Y),"selectionStart"in E)E.selectionStart=Y,E.selectionEnd=Math.min(et,E.value.length);else{var pt=E.ownerDocument||document,X=pt&&pt.defaultView||window;if(X.getSelection){var $=X.getSelection(),Dt=E.textContent.length,qt=Math.min(N.start,Dt),he=N.end===void 0?qt:Math.min(N.end,Dt);!$.extend&&qt>he&&(p=he,he=qt,qt=p);var q=am(E,qt),H=am(E,he);if(q&&H&&($.rangeCount!==1||$.anchorNode!==q.node||$.anchorOffset!==q.offset||$.focusNode!==H.node||$.focusOffset!==H.offset)){var Q=pt.createRange();Q.setStart(q.node,q.offset),$.removeAllRanges(),qt>he?($.addRange(Q),$.extend(H.node,H.offset)):(Q.setEnd(H.node,H.offset),$.addRange(Q))}}}}for(pt=[],$=E;$=$.parentNode;)$.nodeType===1&&pt.push({element:$,left:$.scrollLeft,top:$.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<pt.length;E++){var ht=pt[E];ht.element.scrollLeft=ht.left,ht.element.scrollTop=ht.top}}Ds=!!Mh,Eh=Mh=null}finally{Ne=c,kt.p=l,Mt.T=r}}t.current=e,$e=2}}function uh(){if($e===2){$e=0;var t=Ei,e=wr,i=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||i){i=Mt.T,Mt.T=null;var r=kt.p;kt.p=2;var l=Ne;Ne|=4;try{i_(t,e.alternate,e)}finally{Ne=l,kt.p=r,Mt.T=i}}$e=3}}function ch(){if($e===4||$e===3){$e=0;var t=_s;_s=null,ce();var e=Ei,i=wr,r=Vi,l=v_,c=(r&335544064)===r?10262:10256;if((i.subtreeFlags&c)!==0||(i.flags&c)!==0?$e=5:($e=0,wr=Ei=null,D_(e,e.pendingLanes)),c=e.pendingLanes,c===0&&(Ga=null),K(r),i=i.stateNode,Je&&typeof Je.onCommitFiberRoot=="function")try{Je.onCommitFiberRoot(xe,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=Mt.T,c=kt.p,kt.p=2,Mt.T=null;try{for(var p=e.onRecoverableError,E=0;E<l.length;E++){var N=l[E];p(N.value,{componentStack:N.stack})}}finally{Mt.T=i,kt.p=c}}if(l=vs,p=Ss,Ss=null,l!==null&&(vs=null,p===null&&(p=[]),t!==null))for(N=0;N<l.length;N++)i=(0,l[N])(p),i!==void 0&&t.finished.finally(i);(Vi&3)!==0&&xu(),Xi(e),c=e.pendingLanes,(r&261930)!==0&&(c&42)!==0?e===gu?zo++:(zo=0,gu=e):(zo=0,gu=null),Po(0)}}function D_(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,go(e)))}function xu(){return _s!==null&&(_s.skipTransition(),_s=null),lh(),uh(),ch(),fh()}function fh(){if($e!==5)return!1;var t=Ei,e=ah;ah=0;var i=K(Vi),r=Mt.T,l=kt.p;try{kt.p=32>i?32:i,Mt.T=null,i=rh,rh=null;var c=Ei,p=Vi;if($e=0,wr=Ei=null,Vi=0,(Ne&6)!==0)throw Error(s(331));var E=Ne;if(Ne|=4,m_(c.current),h_(c,c.current,p,i),Ne=E,Po(0,!1),Je&&typeof Je.onPostCommitFiberRoot=="function")try{Je.onPostCommitFiberRoot(xe,c)}catch{}return!0}finally{kt.p=l,Mt.T=r,D_(t,e)}}function U_(t,e,i){e=ui(i,e),e=Cf(t.stateNode,e,2),t=La(t,e,2),t!==null&&(cr(t,2),Xi(t))}function Pe(t,e,i){if(t.tag===3)U_(t,t,i);else for(;e!==null;){if(e.tag===3){U_(e,t,i);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ga===null||!Ga.has(r))){t=ui(i,t),i=Rg(2),r=La(e,i,2),r!==null&&(Cg(i,r,e,t),cr(r,2),Xi(r));break}}e=e.return}}function hh(t,e,i){var r=t.pingCache;if(r===null){r=t.pingCache=new Gx;var l=new Set;r.set(e,l)}else l=r.get(e),l===void 0&&(l=new Set,r.set(e,l));l.has(i)||(nh=!0,l.add(i),t=Zx.bind(null,t,e,i),e.then(t,t))}function Zx(t,e,i){var r=t.pingCache;r!==null&&r.delete(e),t.pingedLanes|=t.suspendedLanes&i,t.warmLanes&=~i,ke===t&&(ye&i)===i&&((nn===4||nn===3&&(ye&62914560)===ye&&300>G()-du)&&(Ne&2)===0?ys(t,0):hu|=i,gs===ye&&(gs=0)),Xi(t)}function N_(t,e){e===0&&(e=pl()),t=dr(t,e),t!==null&&(cr(t,e),Xi(t))}function Kx(t){var e=t.memoizedState,i=0;e!==null&&(i=e.retryLane),N_(t,i)}function Qx(t,e){var i=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(i=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(e),N_(t,i)}function Jx(t,e){return ee(t,e)}var Es=null,Ts=null,dh=!1,yu=!1,ph=!1,Xa=0;function Xi(t){t!==Ts&&t.next===null&&(Ts===null?Es=Ts=t:Ts=Ts.next=t),yu=!0,dh||(dh=!0,ty())}function Po(t,e){if(!ph&&yu){ph=!0;do for(var i=!1,r=Es;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var c=0;else{var p=r.suspendedLanes,E=r.pingedLanes;c=(1<<31-Cn(42|t)+1)-1,c&=l&~(p&~E),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(i=!0,P_(r,c))}else c=ye,c=ur(r,r===ke?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||Ma(r,c)||(i=!0,P_(r,c));r=r.next}while(i);ph=!1}}function $x(){L_()}function L_(){yu=dh=!1;var t=0;Xa!==0&&fy()&&(t=Xa);for(var e=G(),i=null,r=Es;r!==null;){var l=r.next,c=O_(r,e);c===0?(r.next=null,i===null?Es=l:i.next=l,l===null&&(Ts=i)):(i=r,(t!==0||(c&3)!==0)&&(yu=!0)),r=l}$e!==0&&$e!==5||Po(t),Xa!==0&&(Xa=0)}function O_(t,e){for(var i=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var p=31-Cn(c),E=1<<p,N=l[p];N===-1?((E&i)===0||(E&r)!==0)&&(l[p]=_c(E,e)):N<=e&&(t.expiredLanes|=E),c&=~E}if(e=ke,i=ye,i=ur(t,t===e?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,i===0||t===e&&(ze===2||ze===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&jt(r),t.callbackNode=null,t.callbackPriority=0;if((i&3)===0||Ma(t,i)){if(e=i&-i,e===t.callbackPriority)return e;switch(r!==null&&jt(r),K(i)){case 2:case 8:i=Gt;break;case 32:i=xt;break;case 268435456:i=Yt;break;default:i=xt}return r=z_.bind(null,t),i=ee(i,r),t.callbackPriority=e,t.callbackNode=i,e}return r!==null&&r!==null&&jt(r),t.callbackPriority=2,t.callbackNode=null,2}function z_(t,e){if($e!==0&&$e!==5)return t.callbackNode=null,t.callbackPriority=0,null;var i=t.callbackNode;if(xu()&&t.callbackNode!==i)return null;var r=ye;return r=ur(t,t===ke?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(x_(t,r,e),O_(t,G()),t.callbackNode!=null&&t.callbackNode===i?z_.bind(null,t):null)}function P_(t,e){if(xu())return null;x_(t,e,!0)}function ty(){dy(function(){(Ne&6)!==0?ee(wt,$x):L_()})}function mh(){if(Xa===0){var t=Sr;t===0&&(t=or,or<<=1,(or&261888)===0&&(or=256)),Xa=t}return Xa}function I_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:_l(t)}function ey(t,e,i,r,l){if(e==="submit"&&i&&i.stateNode===l){var c=I_((l[Xt]||null).action),p=r.submitter;p&&(e=(e=p[Xt]||null)?I_(e.formAction):p.getAttribute("formAction"),e!==null&&(c=e,p=null));var E=new yl("action","action",null,r,l);t.push({event:E,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Xa!==0){var N=new FormData(l,p);Ef(i,{pending:!0,data:N,method:l.method,action:c},null,N)}}else typeof c=="function"&&(E.preventDefault(),N=new FormData(l,p),Ef(i,{pending:!0,data:N,method:l.method,action:c},c,N))},currentTarget:l}]})}}for(var gh=0;gh<Hc.length;gh++){var _h=Hc[gh],ny=_h.toLowerCase(),iy=_h[0].toUpperCase()+_h.slice(1);Si(ny,"on"+iy)}Si(um,"onAnimationEnd"),Si(cm,"onAnimationIteration"),Si(fm,"onAnimationStart"),Si("dblclick","onDoubleClick"),Si("focusin","onFocus"),Si("focusout","onBlur"),Si(hx,"onTransitionRun"),Si(dx,"onTransitionStart"),Si(px,"onTransitionCancel"),Si(hm,"onTransitionEnd"),tn("onMouseEnter",["mouseout","mouseover"]),tn("onMouseLeave",["mouseout","mouseover"]),tn("onPointerEnter",["pointerout","pointerover"]),tn("onPointerLeave",["pointerout","pointerover"]),sn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),sn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),sn("onBeforeInput",["compositionend","keypress","textInput","paste"]),sn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),sn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),sn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Io="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ay=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Io));function B_(t,e){e=(e&4)!==0;for(var i=0;i<t.length;i++){var r=t[i],l=r.event;r=r.listeners;t:{var c=void 0;if(e)for(var p=r.length-1;0<=p;p--){var E=r[p],N=E.instance,Y=E.currentTarget;if(E=E.listener,N!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=Y;try{c(l)}catch(et){Tl(et)}l.currentTarget=null,c=N}else for(p=0;p<r.length;p++){if(E=r[p],N=E.instance,Y=E.currentTarget,E=E.listener,N!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=Y;try{c(l)}catch(et){Tl(et)}l.currentTarget=null,c=N}}}}function Se(t,e){var i=e[Jt];i===void 0&&(i=e[Jt]=new Set);var r=t+"__bubble";i.has(r)||(F_(e,t,2,!1),i.add(r))}function vh(t,e,i){var r=0;e&&(r|=4),F_(i,t,r,e)}var Mu="_reactListening"+Math.random().toString(36).slice(2);function Sh(t){if(!t[Mu]){t[Mu]=!0,We.forEach(function(i){i!=="selectionchange"&&(ay.has(i)||vh(i,!1,t),vh(i,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Mu]||(e[Mu]=!0,vh("selectionchange",!1,e))}}function F_(t,e,i,r){switch(Cv(e)){case 2:var l=Ky;break;case 8:l=Qy;break;default:l=Fh}i=l.bind(null,e,i,t),l=void 0,!bc||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(e,i,{capture:!0,passive:l}):t.addEventListener(e,i,!0):l!==void 0?t.addEventListener(e,i,{passive:l}):t.addEventListener(e,i,!1)}function xh(t,e,i,r,l){var c=r;if((e&1)===0&&(e&2)===0&&r!==null)t:for(;;){if(r===null)return;var p=r.tag;if(p===3||p===4){var E=r.stateNode.containerInfo;if(E===l)break;if(p===4)for(p=r.return;p!==null;){var N=p.tag;if((N===3||N===4)&&p.stateNode.containerInfo===l)return;p=p.return}for(;E!==null;){if(p=Ue(E),p===null)return;if(N=p.tag,N===5||N===6||N===26||N===27){r=c=p;continue t}E=E.parentNode}}r=r.return}Fp(function(){var Y=c,et=Tc(i),pt=[];t:{var X=dm.get(t);if(X!==void 0){var $=yl,Dt=t;switch(t){case"keypress":if(Sl(i)===0)break t;case"keydown":case"keyup":$=VS;break;case"focusin":Dt="focus",$=Dc;break;case"focusout":Dt="blur",$=Dc;break;case"beforeblur":case"afterblur":$=Dc;break;case"click":if(i.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":$=Vp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":$=DS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":$=WS;break;case um:case cm:case fm:$=LS;break;case hm:$=ZS;break;case"scroll":case"scrollend":$=CS;break;case"wheel":$=QS;break;case"copy":case"cut":case"paste":$=zS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":$=qp;break;case"submit":$=kS;break;case"toggle":case"beforetoggle":$=$S}var qt=(e&4)!==0,he=!qt&&(t==="scroll"||t==="scrollend"),q=qt?X!==null?X+"Capture":null:X;qt=[];for(var H=Y,Q;H!==null;){var ht=H;if(Q=ht.stateNode,ht=ht.tag,ht!==5&&ht!==26&&ht!==27||Q===null||q===null||(ht=ao(H,q),ht!=null&&qt.push(Bo(H,ht,Q))),he)break;H=H.return}0<qt.length&&(X=new $(X,Dt,null,i,et),pt.push({event:X,listeners:qt}))}}if((e&7)===0){t:{if($=t==="mouseover"||t==="pointerover",X=t==="mouseout"||t==="pointerout",$&&i!==Ec&&(Dt=i.relatedTarget||i.fromElement)&&(Ue(Dt)||Dt[te]))break t;(X||$)&&(Dt=et.window===et?et:($=et.ownerDocument)?$.defaultView||$.parentWindow:window,X?($=i.relatedTarget||i.toElement,X=Y,$=$?Ue($):null,$!==null&&(he=f($),qt=$.tag,$!==he||qt!==5&&qt!==27&&qt!==6)&&($=null)):(X=null,$=Y),X!==$&&(qt=Vp,ht="onMouseLeave",q="onMouseEnter",H="mouse",(t==="pointerout"||t==="pointerover")&&(qt=qp,ht="onPointerLeave",q="onPointerEnter",H="pointer"),he=X==null?Dt:pn(X),Q=$==null?Dt:pn($),Dt=new qt(ht,H+"leave",X,i,et),Dt.target=he,Dt.relatedTarget=Q,ht=null,Ue(et)===Y&&(qt=new qt(q,H+"enter",$,i,et),qt.target=Q,qt.relatedTarget=he,ht=qt),he=ht,qt=X&&$?I(X,$,ry):null,X!==null&&H_(pt,Dt,X,qt,!1),$!==null&&he!==null&&H_(pt,he,$,qt,!0)))}t:{if(X=Y?pn(Y):window,$=X.nodeName&&X.nodeName.toLowerCase(),$==="select"||$==="input"&&X.type==="file")var Ft=Jp;else if(Kp(X))if($p)Ft=ux;else{Ft=ox;var Me=sx}else $=X.nodeName,!$||$.toLowerCase()!=="input"||X.type!=="checkbox"&&X.type!=="radio"?Y&&Mc(Y.elementType)&&(Ft=Jp):Ft=lx;if(Ft&&(Ft=Ft(t,Y))){Qp(pt,Ft,i,et);break t}Me&&Me(t,X,Y)}switch(Me=Y?pn(Y):window,t){case"focusin":(Kp(Me)||Me.contentEditable==="true")&&(Jr=Me,Ic=Y,ho=null);break;case"focusout":ho=Ic=Jr=null;break;case"mousedown":Bc=!0;break;case"contextmenu":case"mouseup":case"dragend":Bc=!1,om(pt,i,et);break;case"selectionchange":if(fx)break;case"keydown":case"keyup":om(pt,i,et)}var Qt;if(Nc)t:{switch(t){case"compositionstart":var ie="onCompositionStart";break t;case"compositionend":ie="onCompositionEnd";break t;case"compositionupdate":ie="onCompositionUpdate";break t}ie=void 0}else Qr?jp(t,i)&&(ie="onCompositionEnd"):t==="keydown"&&i.keyCode===229&&(ie="onCompositionStart");ie&&(kp&&i.locale!=="ko"&&(Qr||ie!=="onCompositionStart"?ie==="onCompositionEnd"&&Qr&&(Qt=Hp()):(Ta=et,Rc="value"in Ta?Ta.value:Ta.textContent,Qr=!0)),Me=Eu(Y,ie),0<Me.length&&(ie=new Xp(ie,t,null,i,et),pt.push({event:ie,listeners:Me}),Qt?ie.data=Qt:(Qt=Zp(i),Qt!==null&&(ie.data=Qt)))),(Qt=ex?nx(t,i):ix(t,i))&&(ie=Eu(Y,"onBeforeInput"),0<ie.length&&(Me=new Xp("onBeforeInput","beforeinput",null,i,et),pt.push({event:Me,listeners:ie}),Me.data=Qt)),ey(pt,t,Y,i,et)}B_(pt,e)})}function Bo(t,e,i){return{instance:t,listener:e,currentTarget:i}}function Eu(t,e){for(var i=e+"Capture",r=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=ao(t,i),l!=null&&r.unshift(Bo(t,l,c)),l=ao(t,e),l!=null&&r.push(Bo(t,l,c))),t.tag===3)return r;t=t.return}return[]}function ry(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function H_(t,e,i,r,l){for(var c=e._reactName,p=[];i!==null&&i!==r;){var E=i,N=E.alternate,Y=E.stateNode;if(E=E.tag,N!==null&&N===r)break;E!==5&&E!==26&&E!==27||Y===null||(N=Y,l?(Y=ao(i,c),Y!=null&&p.unshift(Bo(i,Y,N))):l||(Y=ao(i,c),Y!=null&&p.push(Bo(i,Y,N)))),i=i.return}p.length!==0&&t.push({event:e,listeners:p})}var sy=/\r\n?/g,oy=/\u0000|\uFFFD/g;function G_(t){return(typeof t=="string"?t:""+t).replace(sy,`
`).replace(oy,"")}function V_(t,e){return e=G_(e),G_(t)===e}function Ie(t,e,i,r,l,c){switch(i){case"children":if(typeof r=="string")e==="body"||e==="textarea"&&r===""||jr(t,r);else if(typeof r=="number"||typeof r=="bigint")e!=="body"&&jr(t,""+r);else return;break;case"className":gl(t,"class",r);break;case"tabIndex":gl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":gl(t,i,r);break;case"style":Ip(t,r,c);return;case"data":if(e!=="object"){gl(t,"data",r);break}case"src":case"href":if(r===""&&(e!=="a"||i!=="href")){t.removeAttribute(i);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=_l(r),t.setAttribute(i,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(i==="formAction"?(e!=="input"&&Ie(t,e,"name",l.name,l,null),Ie(t,e,"formEncType",l.formEncType,l,null),Ie(t,e,"formMethod",l.formMethod,l,null),Ie(t,e,"formTarget",l.formTarget,l,null)):(Ie(t,e,"encType",l.encType,l,null),Ie(t,e,"method",l.method,l,null),Ie(t,e,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=_l(r),t.setAttribute(i,r);break;case"onClick":r!=null&&(t.onclick=Li);return;case"onScroll":r!=null&&Se("scroll",t);return;case"onScrollEnd":r!=null&&Se("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));c?.__html!==i&&(t.innerHTML=i)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}i=_l(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,""):t.removeAttribute(i);break;case"capture":case"download":r===!0?t.setAttribute(i,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(i,r):t.removeAttribute(i);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(i):t.setAttribute(i,r);break;case"popover":Se("beforetoggle",t),Se("toggle",t),ml(t,"popover",r);break;case"xlinkActuate":Zi(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":Zi(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":Zi(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":Zi(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":Zi(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":Zi(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":Zi(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":Zi(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":Zi(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":ml(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=bS.get(i)||i,ml(t,i,r);else return}Ce=!0}function yh(t,e,i,r,l,c){switch(i){case"style":Ip(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));c?.__html!==i&&(t.innerHTML=i)}}break;case"children":if(typeof r=="string")jr(t,r);else if(typeof r=="number"||typeof r=="bigint")jr(t,""+r);else return;break;case"onScroll":r!=null&&Se("scroll",t);return;case"onScrollEnd":r!=null&&Se("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Li);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ln.hasOwnProperty(i))t:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),c=i.slice(2,l?i.length-7:void 0),e=t[Xt]||null,e=e!=null?e[i]:null,typeof e=="function"&&t.removeEventListener(c,e,l),typeof r=="function")){typeof e!="function"&&e!==null&&(i in t?t[i]=null:t.hasAttribute(i)&&t.removeAttribute(i)),t.addEventListener(c,r,l);break t}Ce=!0,i in t?t[i]=r:r===!0?t.setAttribute(i,""):ml(t,i,r)}return}Ce=!0}function bn(t,e,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Se("error",t),Se("load",t);var r=!1,l=!1,c;for(c in i)if(i.hasOwnProperty(c)){var p=i[c];if(p!=null)switch(c){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Ie(t,e,c,p,i,null)}}l&&Ie(t,e,"srcSet",i.srcSet,i,null),r&&Ie(t,e,"src",i.src,i,null);return;case"input":Se("invalid",t);var E=c=p=l=null,N=null,Y=null;for(r in i)if(i.hasOwnProperty(r)){var et=i[r];if(et!=null)switch(r){case"name":l=et;break;case"type":p=et;break;case"checked":N=et;break;case"defaultChecked":Y=et;break;case"value":c=et;break;case"defaultValue":E=et;break;case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(s(137,e));break;default:Ie(t,e,r,et,i,null)}}Lp(t,c,E,N,Y,p,l,!1);return;case"select":Se("invalid",t),r=p=c=null;for(l in i)if(i.hasOwnProperty(l)&&(E=i[l],E!=null))switch(l){case"value":c=E;break;case"defaultValue":p=E;break;case"multiple":r=E;default:Ie(t,e,l,E,i,null)}e=c,i=p,t.multiple=!!r,e!=null?Wr(t,!!r,e,!1):i!=null&&Wr(t,!!r,i,!0);return;case"textarea":Se("invalid",t),c=l=r=null;for(p in i)if(i.hasOwnProperty(p)&&(E=i[p],E!=null))switch(p){case"value":r=E;break;case"defaultValue":l=E;break;case"children":c=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:Ie(t,e,p,E,i,null)}zp(t,r,l,c);return;case"option":for(N in i)i.hasOwnProperty(N)&&(r=i[N],r!=null)&&(N==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":Ie(t,e,N,r,i,null));return;case"dialog":Se("beforetoggle",t),Se("toggle",t),Se("cancel",t),Se("close",t);break;case"iframe":case"object":Se("load",t);break;case"video":case"audio":for(r=0;r<Io.length;r++)Se(Io[r],t);break;case"image":Se("error",t),Se("load",t);break;case"details":Se("toggle",t);break;case"embed":case"source":case"link":Se("error",t),Se("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Y in i)if(i.hasOwnProperty(Y)&&(r=i[Y],r!=null))switch(Y){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Ie(t,e,Y,r,i,null)}return;default:if(Mc(e)){for(et in i)i.hasOwnProperty(et)&&(r=i[et],r!==void 0&&yh(t,e,et,r,i,void 0));return}}for(E in i)i.hasOwnProperty(E)&&(r=i[E],r!=null&&Ie(t,e,E,r,i,null))}var ly={};function uy(t,e,i,r){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,p=null,E=null,N=null,Y=null,et=null;for($ in i){var pt=i[$];if(i.hasOwnProperty($)&&pt!=null)switch($){case"checked":break;case"value":break;case"defaultValue":N=pt;default:r.hasOwnProperty($)||Ie(t,e,$,null,r,pt)}}for(var X in r){var $=r[X];if(pt=i[X],r.hasOwnProperty(X)&&($!=null||pt!=null))switch(X){case"type":$!==pt&&(Ce=!0),c=$;break;case"name":$!==pt&&(Ce=!0),l=$;break;case"checked":$!==pt&&(Ce=!0),Y=$;break;case"defaultChecked":$!==pt&&(Ce=!0),et=$;break;case"value":$!==pt&&(Ce=!0),p=$;break;case"defaultValue":$!==pt&&(Ce=!0),E=$;break;case"children":case"dangerouslySetInnerHTML":if($!=null)throw Error(s(137,e));break;default:$!==pt&&Ie(t,e,X,$,r,pt)}}xc(t,p,E,N,Y,et,c,l);return;case"select":$=p=E=X=null;for(c in i)if(N=i[c],i.hasOwnProperty(c)&&N!=null)switch(c){case"value":break;case"multiple":$=N;default:r.hasOwnProperty(c)||Ie(t,e,c,null,r,N)}for(l in r)if(c=r[l],N=i[l],r.hasOwnProperty(l)&&(c!=null||N!=null))switch(l){case"value":c!==N&&(Ce=!0),X=c;break;case"defaultValue":c!==N&&(Ce=!0),E=c;break;case"multiple":c!==N&&(Ce=!0),p=c;default:c!==N&&Ie(t,e,l,c,r,N)}e=E,i=p,r=$,X!=null?Wr(t,!!i,X,!1):!!r!=!!i&&(e!=null?Wr(t,!!i,e,!0):Wr(t,!!i,i?[]:"",!1));return;case"textarea":$=X=null;for(E in i)if(l=i[E],i.hasOwnProperty(E)&&l!=null&&!r.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Ie(t,e,E,null,r,l)}for(p in r)if(l=r[p],c=i[p],r.hasOwnProperty(p)&&(l!=null||c!=null))switch(p){case"value":l!==c&&(Ce=!0),X=l;break;case"defaultValue":l!==c&&(Ce=!0),$=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==c&&Ie(t,e,p,l,r,c)}Op(t,X,$);return;case"option":for(var Dt in i)X=i[Dt],i.hasOwnProperty(Dt)&&X!=null&&!r.hasOwnProperty(Dt)&&(Dt==="selected"?t.selected=!1:Ie(t,e,Dt,null,r,X));for(N in r)X=r[N],$=i[N],r.hasOwnProperty(N)&&X!==$&&(X!=null||$!=null)&&(N==="selected"?(X!==$&&(Ce=!0),t.selected=X&&typeof X!="function"&&typeof X!="symbol"):Ie(t,e,N,X,r,$));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var qt in i)X=i[qt],i.hasOwnProperty(qt)&&X!=null&&!r.hasOwnProperty(qt)&&Ie(t,e,qt,null,r,X);for(Y in r)if(X=r[Y],$=i[Y],r.hasOwnProperty(Y)&&X!==$&&(X!=null||$!=null))switch(Y){case"children":case"dangerouslySetInnerHTML":if(X!=null)throw Error(s(137,e));break;default:Ie(t,e,Y,X,r,$)}return;default:if(Mc(e)){for(var he in i)X=i[he],i.hasOwnProperty(he)&&X!==void 0&&!r.hasOwnProperty(he)&&yh(t,e,he,void 0,r,X);for(et in r)X=r[et],$=i[et],!r.hasOwnProperty(et)||X===$||X===void 0&&$===void 0||yh(t,e,et,X,r,$);return}}for(var q in i)X=i[q],i.hasOwnProperty(q)&&X!=null&&!r.hasOwnProperty(q)&&Ie(t,e,q,null,r,X);for(pt in r)X=r[pt],$=i[pt],!r.hasOwnProperty(pt)||X===$||X==null&&$==null||Ie(t,e,pt,X,r,$)}function X_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function cy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,i=performance.getEntriesByType("resource"),r=0;r<i.length;r++){var l=i[r],c=l.transferSize,p=l.initiatorType,E=l.duration;if(c&&E&&X_(p)){for(p=0,E=l.responseEnd,r+=1;r<i.length;r++){var N=i[r],Y=N.startTime;if(Y>E)break;var et=N.transferSize,pt=N.initiatorType;et&&X_(pt)&&(N=N.responseEnd,p+=et*(N<E?1:(E-Y)/(N-Y)))}if(--r,e+=8*(c+p)/(l.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Mh=null,Eh=null;function Fo(t){return t.nodeType===9?t:t.ownerDocument}function q_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function k_(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function Y_(t,e,i,r){return i=Fo(i).createElement(t),i[Ct]=r,i[Xt]=e,bn(i,t,e),Re(i),i}function Th(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Ah=null;function fy(){var t=window.event;return t&&t.type==="popstate"?t===Ah?!1:(Ah=t,!0):(Ah=null,!1)}var bh=typeof setTimeout=="function"?setTimeout:void 0,hy=typeof clearTimeout=="function"?clearTimeout:void 0,W_=typeof Promise=="function"?Promise:void 0,j_=typeof requestAnimationFrame=="function"?requestAnimationFrame:bh,dy=typeof queueMicrotask=="function"?queueMicrotask:typeof W_<"u"?function(t){return W_.resolve(null).then(t).catch(py)}:bh;function py(t){setTimeout(function(){throw t})}function qa(t){return t==="head"}function Z_(t,e){var i=e,r=0;do{var l=i.nextSibling;if(t.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(r===0){t.removeChild(l),Us(e);return}r--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")r++;else if(i==="html")Oh(t.ownerDocument.documentElement);else if(i==="head"){i=t.ownerDocument.head,Oh(i);for(var c=i.firstChild;c;){var p=c.nextSibling,E=c.nodeName;c[De]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&c.rel.toLowerCase()==="stylesheet"||i.removeChild(c),c=p}}else i==="body"&&Oh(t.ownerDocument.body);i=l}while(i);Us(e)}function K_(t,e){var i=t;t=0;do{var r=i.nextSibling;if(i.nodeType===1?e?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(e?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),r&&r.nodeType===8)if(i=r.data,i==="/$"){if(t===0)break;t--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||t++;i=r}while(i)}function Q_(t,e,i){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,i!=null&&(t.style.viewTransitionClass=i),i=getComputedStyle(t),i.display==="inline"){if(e=t.getClientRects(),e.length===1)var r=1;else for(var l=r=0;l<e.length;l++){var c=e[l];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+i.paddingTop,t.marginBottom="-"+i.paddingBottom)}}function J_(t,e){t=t.style,e=e.style;var i=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(i=e.display,t.display=i==null||typeof i=="boolean"?"":i,i=e.margin,i!=null?t.margin=i:(i=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=i==null||typeof i=="boolean"?"":i,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function my(t,e,i){return i=i.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=i.innerHeight&&t.left<=i.innerWidth}}function Rh(t){var e=t.getBoundingClientRect(),i=getComputedStyle(t);return my(e,i,t)}function gy(t){return t.documentElement.clientHeight}function _y(t){this.addEventListener("load",t),this.addEventListener("error",t)}function vy(t,e,i,r,l,c,p,E,N){var Y=e.nodeType===9?e:e.ownerDocument;try{var et=Y.startViewTransition({update:function(){var X=Y.defaultView,$=X.navigation&&X.navigation.transition,Dt=Y.fonts.status;r();var qt=[];if(Dt==="loaded"&&(gy(Y),Y.fonts.status==="loading"&&qt.push(Y.fonts.ready)),Dt=qt.length,t!==null)for(var he=t.suspenseyImages,q=0,H=0;H<he.length;H++){var Q=he[H];if(!Q.complete){var ht=Q.getBoundingClientRect();if(0<ht.bottom&&0<ht.right&&ht.top<X.innerHeight&&ht.left<X.innerWidth){if(q+=Sv(Q),q>bu){qt.length=Dt;break}Q=new Promise(_y.bind(Q)),qt.push(Q)}}}if(0<qt.length)return X=Promise.race([Promise.all(qt),new Promise(function(Ft){return setTimeout(Ft,500)})]).then(l,l),($?Promise.allSettled([$.finished,X]):X).then(c,c);if(l(),$)return $.finished.then(c,c);c()},types:i});Y.__reactViewTransition=et;var pt=[];return et.ready.then(function(){for(var X=Y.documentElement.getAnimations({subtree:!0}),$=0;$<X.length;$++){var Dt=X[$],qt=Dt.effect,he=qt.pseudoElement;if(he!=null&&he.startsWith("::view-transition")){pt.push(Dt),Dt=qt.getKeyframes();for(var q=he=void 0,H=!0,Q=0;Q<Dt.length;Q++){var ht=Dt[Q],Ft=ht.width;if(he===void 0)he=Ft;else if(he!==Ft){H=!1;break}if(Ft=ht.height,q===void 0)q=Ft;else if(q!==Ft){H=!1;break}delete ht.width,delete ht.height,ht.transform==="none"&&delete ht.transform}H&&he!==void 0&&q!==void 0&&(qt.setKeyframes(Dt),H=getComputedStyle(qt.target,qt.pseudoElement),H.width!==he||H.height!==q)&&(H=Dt[0],H.width=he,H.height=q,H=Dt[Dt.length-1],H.width=he,H.height=q,qt.setKeyframes(Dt))}}p()},function(X){Y.__reactViewTransition===et&&(Y.__reactViewTransition=null);try{typeof X=="object"&&X!==null&&X.name==="InvalidStateError"&&(X.message==="View transition was skipped because document visibility state is hidden."||X.message==="Skipping view transition because document visibility state has become hidden."||X.message==="Skipping view transition because viewport size changed."||X.message==="Transition was aborted because of invalid state")&&(X=null),X!==null&&N(X)}finally{r(),l(),p()}}),et.finished.finally(function(){for(var X=0;X<pt.length;X++)pt[X].cancel();Y.__reactViewTransition===et&&(Y.__reactViewTransition=null),E()}),et}catch{return r(),l(),p(),null}}function Dr(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Dr.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:O({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)},Dr.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,i=t.getAnimations({subtree:!0}),r=[],l=0;l<i.length;l++){var c=i[l].effect;c!==null&&c.target===t&&c.pseudoElement===e&&r.push(i[l])}return r},Dr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function $_(t){return{name:t,group:new Dr("group",t),imagePair:new Dr("image-pair",t),old:new Dr("old",t),new:new Dr("new",t)}}function ii(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ii.prototype.addEventListener=function(t,e,i){var r=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(r=i.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(ev(c,t,e,i)===-1){var p=this,E=e;i!=null&&typeof i!="boolean"&&i.once===!0&&(E=function(N){p.removeEventListener(t,e,i),typeof e=="function"?e.call(this,N):e.handleEvent(N)}),r!==null&&(l=p.removeEventListener.bind(p,t,e,i),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=As(i),c.push({type:t,listener:e,optionsOrUseCapture:i,attachedListener:E,cleanup:l}),m(this._fragmentFiber.child,!1,Sy,t,E,r)}this._eventListeners=c}};function Sy(t,e,i,r){return y(t).addEventListener(e,i,r),!1}ii.prototype.removeEventListener=function(t,e,i){var r=this._eventListeners;if(r!==null&&(e=ev(r,t,e,i),e!==-1)){var l=r[e];i=l.attachedListener;var c=l.cleanup;l=As(l.optionsOrUseCapture),m(this._fragmentFiber.child,!1,xy,t,i,l),r.splice(e,1),c!==null&&c()}};function xy(t,e,i,r){return y(t).removeEventListener(e,i,r),!1}function As(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function tv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function ev(t,e,i,r){if(t.length===0)return-1;r=tv(r);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===e&&c.listener===i&&tv(c.optionsOrUseCapture)===r)return l}return-1}ii.prototype.dispatchEvent=function(t){var e=x(this._fragmentFiber);if(e===null)return!0;e=y(e);var i=this._eventListeners;if(i!==null&&0<i.length||!t.bubbles){var r=e.nodeType===9?e.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var c=i[l];r.addEventListener(c.type,c.attachedListener,As(c.optionsOrUseCapture))}if(e.appendChild(r),t=r.dispatchEvent(t),i)for(l=0;l<i.length;l++)c=i[l],r.removeEventListener(c.type,c.attachedListener,As(c.optionsOrUseCapture));return e.removeChild(r),t}return e.dispatchEvent(t)},ii.prototype.focus=function(t){m(this._fragmentFiber.child,!0,nv,t,void 0,void 0)};function nv(t,e){return t.tag===6?!1:(t=y(t),Ny(t,e))}ii.prototype.focusLast=function(t){var e=[];m(this._fragmentFiber.child,!0,Ch,e,void 0,void 0);for(var i=e.length-1;0<=i&&!nv(e[i],t);i--);};function Ch(t,e){return e.push(t),!1}ii.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=y(t),t=Fo(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,yy,t,void 0,void 0))};function yy(t,e){return t.tag===6?!1:(t=y(t),t===e||t.contains(e)?(e.blur(),!0):!1)}ii.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,My,t,void 0,void 0)};function My(t,e){return t.tag===6||(t=y(t),e.observe(t)),!1}ii.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),m(this._fragmentFiber.child,!1,Ey,t,void 0,void 0);for(var i=e=0;i<Ti.length;i++){var r=Ti[i];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Ti[e++]=r}Ti.length=e}};function Ey(t,e){return t.tag===6||(t=y(t),e.unobserve(t)),!1}var Ti=[],wh=!1;function Ty(t,e,i){Ti.push({fragmentInstance:t,observer:e,instance:i}),wh||(wh=!0,Ly(function(){wh=!1;var r=Ti;Ti=[];for(var l=0;l<r.length;l++){var c=r[l];c.observer.unobserve(c.instance)}}))}ii.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,Ay,t,void 0,void 0),t};function Ay(t,e){if(t.tag===6){t=t.stateNode;var i=t.ownerDocument.createRange();i.selectNodeContents(t),e.push.apply(e,i.getClientRects())}else t=y(t),e.push.apply(e,t.getClientRects());return!1}ii.prototype.getRootNode=function(t){var e=x(this._fragmentFiber);return e===null?this:y(e).getRootNode(t)},ii.prototype.compareDocumentPosition=function(t){var e=x(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];m(this._fragmentFiber.child,!1,Ch,i,void 0,void 0);var r=y(e);if(i.length===0){if(i=r,M(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(i=e)}e=this._fragmentFiber;var l=r=i.compareDocumentPosition(t);return i===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=A(e)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=y(i).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=y(i[0]),l=y(i[i.length-1]);var c=M(this._fragmentFiber)?e.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var p=e.compareDocumentPosition(t),E=l.compareDocumentPosition(t),N=p&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=r&&c&&p&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,e=r&&e===t||c&&l===t||N||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&e===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:p,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||by(e,this._fragmentFiber,i[0],i[i.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function by(t,e,i,r,l){var c=Ue(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===e||c.alternate===e)){i=!0;break t}c=c.return}i=!1}return i}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=e,e=x(e);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==e&&c.alternate!==e)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!c)&&!(e=c===i)&&(e=I(i,c,F),e===null?e=!1:(m(e,!0,P,c,i),c=S,S=null,e=c!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!c)&&!(e=c===r)&&(e=I(r,c,F),e===null?e=!1:(m(e,!0,R,c,r),c=S,B=S=null,e=c!==null)),e):!1}function iv(t,e){var i=t.ownerDocument.createRange();i.selectNodeContents(t),t=i.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ii.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var e=[];m(this._fragmentFiber.child,!1,Ch,e,void 0,void 0);var i=t!==!1;if(e.length===0){var r=A(this._fragmentFiber);if(r=i?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=y(r),iv(t,i);return}if(r=y(r),r.nodeType!==9){if(r.nodeType===11){i="host"in r?r.host:null,i!==null&&i.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=i?e.length-1:0;r!==(i?-1:e.length);){var l=e[r];l.tag===6?(l=y(l),iv(l,i)):y(l).scrollIntoView(t),r+=i?-1:1}};function Ry(t,e){return t=y(t),av(t,e),!1}function av(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function rv(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.addEventListener(l.type,l.attachedListener,As(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){for(var p=0,E=0;E<Ti.length;E++){var N=Ti[E];(N.fragmentInstance!==e||N.observer!==c||N.instance!==t)&&(Ti[p++]=N)}Ti.length=p,c.observe(t)}),av(t,e))}function Cy(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.removeEventListener(l.type,l.attachedListener,As(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){typeof c.rootMargin=="string"?Ty(e,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function Dh(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var i=e;switch(e=e.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":Dh(i),$t(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}t.removeChild(i)}}function wy(t,e,i,r){for(;t.nodeType===1;){var l=i;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[De])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=pi(t.nextSibling),t===null)break}return null}function Dy(t,e,i){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=pi(t.nextSibling),t===null))return null;return t}function sv(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=pi(t.nextSibling),t===null))return null;return t}function Uh(t){return t.data==="$?"||t.data==="$~"}function Nh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Uy(t,e){var i=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||i.readyState!=="loading")e();else{var r=function(){e(),i.removeEventListener("DOMContentLoaded",r)};i.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function pi(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Lh=null;function ov(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="/$"||i==="/&"){if(e===0)return pi(t.nextSibling);e--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||e++}t=t.nextSibling}return null}function lv(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(e===0)return t;e--}else i!=="/$"&&i!=="/&"||e++}t=t.previousSibling}return null}function Ny(t,e){function i(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",i,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",i,!0)}return r}function Ly(t){j_(function(){j_(function(e){return t(e)})})}function uv(t,e,i){switch(e=Fo(i),t){case"html":if(t=e.documentElement,!t)throw Error(s(452));return t;case"head":if(t=e.head,!t)throw Error(s(453));return t;case"body":if(t=e.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function cv(t,e,i){for(var r in i){var l=i[r];i.hasOwnProperty(r)&&l!=null&&Ie(t,e,r,null,ly,l)}i.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Li&&(t.onclick=null),$t(t)}function Oh(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);$t(t)}var mi=new Map,fv=new Set;function Ho(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var la=kt.d;kt.d={f:Oy,r:zy,D:Py,C:Iy,L:By,m:Fy,X:Gy,S:Hy,M:Vy};function Oy(){var t=la.f(),e=_u();return t||e}function zy(t){var e=me(t);e!==null&&e.tag===5&&e.type==="form"?dg(e):la.r(t)}var bs=typeof document>"u"?null:document;function hv(t,e,i){var r=bs;if(r&&typeof e=="string"&&e){var l=oi(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),fv.has(l)||(fv.add(l),t={rel:t,crossOrigin:i,href:e},r.querySelector(l)===null&&(e=r.createElement("link"),bn(e,"link",t),Re(e),r.head.appendChild(e)))}}function Py(t){la.D(t),hv("dns-prefetch",t,null)}function Iy(t,e){la.C(t,e),hv("preconnect",t,e)}function By(t,e,i){la.L(t,e,i);var r=bs;if(r&&t&&e){var l='link[rel="preload"][as="'+oi(e)+'"]';e==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+oi(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+oi(i.imageSizes)+'"]')):l+='[href="'+oi(t)+'"]';var c=l;switch(e){case"style":c=Rs(t);break;case"script":c=Cs(t)}if(!(mi.has(c)||(t=O({rel:"preload",href:e==="image"&&i&&i.imageSrcSet?void 0:t,as:e},i),mi.set(c,t),r.querySelector(l)!==null||e==="style"&&r.querySelector(Go(c))||e==="script"&&r.querySelector(Vo(c))))){var p=r.createElement("link");bn(p,"link",t),e==="style"&&(p[be]=!0,p.onload=p.onerror=function(){Ea(p)}),Re(p),r.head.appendChild(p)}}}function Fy(t,e){la.m(t,e);var i=bs;if(i&&t){var r=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+oi(r)+'"][href="'+oi(t)+'"]',c=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Cs(t)}if(!mi.has(c)&&(t=O({rel:"modulepreload",href:t},e),mi.set(c,t),i.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(Vo(c)))return}r=i.createElement("link"),bn(r,"link",t),Re(r),i.head.appendChild(r)}}}function Hy(t,e,i){la.S(t,e,i);var r=bs;if(r&&t){var l=Zn(r).hoistableStyles,c=Rs(t);e=e||"default";var p=l.get(c);if(!p){var E={loading:0,preload:null};if(p=r.querySelector(Go(c)))E.loading=5;else{t=O({rel:"stylesheet",href:t,"data-precedence":e},i),(i=mi.get(c))&&zh(t,i);var N=p=r.createElement("link");Re(N),bn(N,"link",t),N._p=new Promise(function(Y,et){N.onload=Y,N.onerror=et}),N.addEventListener("load",function(){E.loading|=1}),N.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Tu(p,e,r)}p={type:"stylesheet",instance:p,count:1,state:E},l.set(c,p)}}}function Gy(t,e){la.X(t,e);var i=bs;if(i&&t){var r=Zn(i).hoistableScripts,l=Cs(t),c=r.get(l);c||(c=i.querySelector(Vo(l)),c||(t=O({src:t,async:!0},e),(e=mi.get(l))&&Ph(t,e),c=i.createElement("script"),Re(c),bn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function Vy(t,e){la.M(t,e);var i=bs;if(i&&t){var r=Zn(i).hoistableScripts,l=Cs(t),c=r.get(l);c||(c=i.querySelector(Vo(l)),c||(t=O({src:t,async:!0,type:"module"},e),(e=mi.get(l))&&Ph(t,e),c=i.createElement("script"),Re(c),bn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function dv(t,e,i,r){var l=(l=qe.current)?Ho(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=Rs(i.href),e=Zn(l).hoistableStyles,r=e.get(i),r||(r={type:"style",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){t=Rs(i.href);var c=Zn(l).hoistableStyles,p=c.get(t);if(p||(l=l.ownerDocument||l,p={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,p),(c=l.querySelector(Go(t)))?c._p||(p.instance=c,p.state.loading=5):(c=mi.get(t),c||(c={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},mi.set(t,c)),Xy(l,t,c,p.state))),e&&r===null)throw Error(s(528,""));return p}if(e&&r!==null)throw Error(s(529,""));return null;case"script":return e=i.async,i=i.src,typeof i=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(i=Cs(i),e=Zn(l).hoistableScripts,r=e.get(i),r||(r={type:"script",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Rs(t){return'href="'+oi(t)+'"'}function Go(t){return'link[rel="stylesheet"]['+t+"]"}function pv(t){return O({},t,{"data-precedence":t.precedence,precedence:null})}function Xy(t,e,i,r){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[be]!==!0){r.loading=1;return}}else e=t.createElement("link"),e[be]=!0,e.onload=e.onerror=Ea.bind(null,e),bn(e,"link",i),Re(e),t.head.appendChild(e);r.preload=e,e.addEventListener("load",function(){return r.loading|=1}),e.addEventListener("error",function(){return r.loading|=2})}function Cs(t){return'[src="'+oi(t)+'"]'}function Vo(t){return"script[async]"+t}function mv(t,e,i){if(e.count++,e.instance===null)switch(e.type){case"style":var r=t.querySelector('style[data-href~="'+oi(i.href)+'"]');if(r)return e.instance=r,Re(r),r;var l=O({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Re(r),bn(r,"style",l),Tu(r,i.precedence,t),e.instance=r;case"stylesheet":l=Rs(i.href);var c=t.querySelector(Go(l));if(c)return e.state.loading|=4,e.instance=c,Re(c),c;r=pv(i),(l=mi.get(l))&&zh(r,l),c=(t.ownerDocument||t).createElement("link"),Re(c);var p=c;return p._p=new Promise(function(E,N){p.onload=E,p.onerror=N}),bn(c,"link",r),e.state.loading|=4,Tu(c,i.precedence,t),e.instance=c;case"script":return c=Cs(i.src),(l=t.querySelector(Vo(c)))?(e.instance=l,Re(l),l):(r=i,(l=mi.get(c))&&(r=O({},i),Ph(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),Re(l),bn(l,"link",r),t.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(s(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(r=e.instance,e.state.loading|=4,Tu(r,i.precedence,t));return e.instance}function Tu(t,e,i){for(var r=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,c=l,p=0;p<r.length;p++){var E=r[p];if(E.dataset.precedence===e)c=E;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(e=i.nodeType===9?i.head:i,e.insertBefore(t,e.firstChild))}function zh(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Ph(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Au=null;function gv(t,e,i){if(Au===null){var r=new Map,l=Au=new Map;l.set(i,r)}else l=Au,r=l.get(i),r||(r=new Map,l.set(i,r));if(r.has(t))return r;for(r.set(t,null),i=i.getElementsByTagName(t),l=0;l<i.length;l++){var c=i[l];if(!(c[De]||c[Ct]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var p=c.getAttribute(e)||"";p=t+p;var E=r.get(p);E?E.push(c):r.set(p,[c])}}return r}function Ih(t,e,i){t=t.ownerDocument||t,t.head.insertBefore(i,e==="title"?t.querySelector("head > title"):null)}function qy(t,e,i){if(i===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function _v(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function vv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Sv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function xv(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=Sv(e),t.suspenseyImages.push(e)),t=Wy.bind(t),e.decode().then(t,t))}function ky(t,e,i,r){if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=Rs(r.href),c=e.querySelector(Go(l));if(c){e=c._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Xo.bind(t),e.then(t,t)),i.state.loading|=4,i.instance=c,Re(c);return}c=e.ownerDocument||e,r=pv(r),(l=mi.get(l))&&zh(r,l),c=c.createElement("link"),Re(c);var p=c;p._p=new Promise(function(E,N){p.onload=E,p.onerror=N}),bn(c,"link",r),i.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(i,e),(e=i.state.preload)&&(i.state.loading&3)===0&&(t.count++,i=Xo.bind(t),e.addEventListener("load",i),e.addEventListener("error",i))}}var bu=0;function Yy(t,e){return t.stylesheets&&t.count===0&&Cu(t,t.stylesheets),0<t.count||0<t.imgCount?function(i){var r=setTimeout(function(){if(t.stylesheets&&Cu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+e);0<t.imgBytes&&bu===0&&(bu=62500*cy());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Cu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>bu?50:800)+e);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function yv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Cu(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function Xo(){this.count--,yv(this)}function Wy(){this.imgCount--,yv(this)}var Ru=null;function Cu(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Ru=new Map,e.forEach(jy,t),Ru=null,Xo.call(t))}function jy(t,e){if(!(e.state.loading&4)){var i=Ru.get(t);if(i)var r=i.get(null);else{i=new Map,Ru.set(t,i);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var p=l[c];(p.nodeName==="LINK"||p.getAttribute("media")!=="not all")&&(i.set(p.dataset.precedence,p),r=p)}r&&i.set(null,r)}l=e.instance,p=l.getAttribute("data-precedence"),c=i.get(p)||r,c===r&&i.set(null,l),i.set(p,l),this.count++,r=Xo.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var ws={$$typeof:lt,Provider:null,Consumer:null,_currentValue:L,_currentValue2:L,_threadCount:0};function Zy(t,e,i,r,l,c,p,E,N){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=io(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=io(0),this.hiddenUpdates=io(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=p,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=N,this.transitionTypes=null,this.incompleteTransitions=new Map}function Mv(t,e,i,r,l,c,p,E,N,Y,et,pt){return t=new Zy(t,e,i,p,N,Y,et,pt,E),e=1,c===!0&&(e|=24),c=Hn(3,null,null,e),t.current=c,c.stateNode=t,e=Qc(),e.refCount++,t.pooledCache=e,e.refCount++,c.memoizedState={element:r,isDehydrated:i,cache:e},ef(c),t}function Ev(t){return t?(t=es,t):es}function Tv(t,e,i,r,l,c){l=Ev(l),r.context===null?r.context=l:r.pendingContext=l,r=Na(e),r.payload={element:i},c=c===void 0?null:c,c!==null&&(r.callback=c),i=La(t,r,e),i!==null&&(qn(i,t,e),xo(i,t,e))}function Av(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var i=t.retryLane;t.retryLane=i!==0&&i<e?i:e}}function Bh(t,e){Av(t,e),(t=t.alternate)&&Av(t,e)}function bv(t){if(t.tag===13||t.tag===31){var e=dr(t,67108864);e!==null&&qn(e,t,67108864),Bh(t,67108864)}}function Rv(t){if(t.tag===13||t.tag===31){var e=ni();e=st(e);var i=dr(t,e);i!==null&&qn(i,t,e),Bh(t,e)}}var Ds=!0;function Ky(t,e,i,r){var l=Mt.T;Mt.T=null;var c=kt.p;try{kt.p=2,Fh(t,e,i,r)}finally{kt.p=c,Mt.T=l}}function Qy(t,e,i,r){var l=Mt.T;Mt.T=null;var c=kt.p;try{kt.p=8,Fh(t,e,i,r)}finally{kt.p=c,Mt.T=l}}function Fh(t,e,i,r){if(Ds){var l=Hh(r);if(l===null)xh(t,e,r,wu,i),wv(t,r);else if($y(l,t,e,i,r))r.stopPropagation();else if(wv(t,r),e&4&&-1<Jy.indexOf(t)){for(;l!==null;){var c=me(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var p=si(c.pendingLanes);if(p!==0){var E=c;for(E.pendingLanes|=2,E.entangledLanes|=2;p;){var N=1<<31-Cn(p);E.entanglements[1]|=N,p&=~N}Xi(c),(Ne&6)===0&&(pu=G()+500,Po(0))}}break;case 31:case 13:E=dr(c,2),E!==null&&qn(E,c,2),_u(),Bh(c,2)}if(c=Hh(r),c===null&&xh(t,e,r,wu,i),c===l)break;l=c}l!==null&&r.stopPropagation()}else xh(t,e,r,null,i)}}function Hh(t){return t=Tc(t),Gh(t)}var wu=null;function Gh(t){if(wu=null,t=Ue(t),t!==null){var e=f(t);if(e===null)t=null;else{var i=e.tag;if(i===13){if(t=h(e),t!==null)return t;t=null}else if(i===31){if(t=d(e),t!==null)return t;t=null}else if(i===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return wu=t,null}function Cv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(At()){case wt:return 2;case Gt:return 8;case xt:case mt:return 32;case Yt:return 268435456;default:return 32}default:return 32}}var Vh=!1,ka=null,Ya=null,Wa=null,qo=new Map,ko=new Map,ja=[],Jy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function wv(t,e){switch(t){case"focusin":case"focusout":ka=null;break;case"dragenter":case"dragleave":Ya=null;break;case"mouseover":case"mouseout":Wa=null;break;case"pointerover":case"pointerout":qo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":ko.delete(e.pointerId)}}function Yo(t,e,i,r,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:e,domEventName:i,eventSystemFlags:r,nativeEvent:c,targetContainers:[l]},e!==null&&(e=me(e),e!==null&&bv(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t)}function $y(t,e,i,r,l){switch(e){case"focusin":return ka=Yo(ka,t,e,i,r,l),!0;case"dragenter":return Ya=Yo(Ya,t,e,i,r,l),!0;case"mouseover":return Wa=Yo(Wa,t,e,i,r,l),!0;case"pointerover":var c=l.pointerId;return qo.set(c,Yo(qo.get(c)||null,t,e,i,r,l)),!0;case"gotpointercapture":return c=l.pointerId,ko.set(c,Yo(ko.get(c)||null,t,e,i,r,l)),!0}return!1}function Dv(t){var e=Ue(t.target);if(e!==null){var i=f(e);if(i!==null){if(e=i.tag,e===13){if(e=h(i),e!==null){t.blockedOn=e,zt(t.priority,function(){Rv(i)});return}}else if(e===31){if(e=d(i),e!==null){t.blockedOn=e,zt(t.priority,function(){Rv(i)});return}}else if(e===3&&i.stateNode.current.memoizedState.isDehydrated){t.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Du(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var i=Hh(t.nativeEvent);if(i===null){i=t.nativeEvent;var r=new i.constructor(i.type,i);Ec=r,i.target.dispatchEvent(r),Ec=null}else return e=me(i),e!==null&&bv(e),t.blockedOn=i,!1;e.shift()}return!0}function Uv(t,e,i){Du(t)&&i.delete(e)}function tM(){Vh=!1,ka!==null&&Du(ka)&&(ka=null),Ya!==null&&Du(Ya)&&(Ya=null),Wa!==null&&Du(Wa)&&(Wa=null),qo.forEach(Uv),ko.forEach(Uv)}function Uu(t,e){t.blockedOn===e&&(t.blockedOn=null,Vh||(Vh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,tM)))}var Nu=null;function Nv(t){Nu!==t&&(Nu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Nu===t&&(Nu=null);for(var e=0;e<t.length;e+=3){var i=t[e],r=t[e+1],l=t[e+2];if(typeof r!="function"){if(Gh(r||i)===null)continue;break}var c=me(i);c!==null&&(t.splice(e,3),e-=3,Ef(c,{pending:!0,data:l,method:i.method,action:r},r,l))}}))}function Us(t){function e(N){return Uu(N,t)}ka!==null&&Uu(ka,t),Ya!==null&&Uu(Ya,t),Wa!==null&&Uu(Wa,t),qo.forEach(e),ko.forEach(e);for(var i=0;i<ja.length;i++){var r=ja[i];r.blockedOn===t&&(r.blockedOn=null)}for(;0<ja.length&&(i=ja[0],i.blockedOn===null);)Dv(i),i.blockedOn===null&&ja.shift();if(i=(t.ownerDocument||t).$$reactFormReplay,i!=null)for(r=0;r<i.length;r+=3){var l=i[r],c=i[r+1],p=l[Xt]||null;if(typeof c=="function")p||Nv(i);else if(p){var E=null;if(c&&c.hasAttribute("formAction")){if(l=c,p=c[Xt]||null)E=p.formAction;else if(Gh(l)!==null)continue}else E=p.action;typeof E=="function"?i[r+1]=E:(i.splice(r,3),r-=3),Nv(i)}}}function Lv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(p){return l=p})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),r||setTimeout(i,20)}function i(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(i,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function Xh(t){this._internalRoot=t}Lu.prototype.render=Xh.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(s(409));var i=e.current,r=ni();Tv(i,r,t,e,null,null)},Lu.prototype.unmount=Xh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Tv(t.current,2,null,t,null,null),_u(),e[te]=null}};function Lu(t){this._internalRoot=t}Lu.prototype.unstable_scheduleHydration=function(t){if(t){var e=Et();t={blockedOn:null,target:t,priority:e};for(var i=0;i<ja.length&&e!==0&&e<ja[i].priority;i++);ja.splice(i,0,t),i===0&&Dv(t)}};var Ov=n.version;if(Ov!=="19.3.1")throw Error(s(527,Ov,"19.3.1"));kt.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=g(e),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var eM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Mt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ou=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ou.isDisabled&&Ou.supportsFiber)try{xe=Ou.inject(eM),Je=Ou}catch{}}return jo.createRoot=function(t,e){if(!u(t))throw Error(s(299));var i=!1,r="",l=Eg,c=Tg,p=Ag;return e!=null&&(e.unstable_strictMode===!0&&(i=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(c=e.onCaughtError),e.onRecoverableError!==void 0&&(p=e.onRecoverableError)),e=Mv(t,1,!1,null,null,i,r,null,l,c,p,Lv),t[te]=e.current,Sh(t),new Xh(e)},jo.hydrateRoot=function(t,e,i){if(!u(t))throw Error(s(299));var r=!1,l="",c=Eg,p=Tg,E=Ag,N=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(c=i.onUncaughtError),i.onCaughtError!==void 0&&(p=i.onCaughtError),i.onRecoverableError!==void 0&&(E=i.onRecoverableError),i.formState!==void 0&&(N=i.formState)),e=Mv(t,1,!0,e,i??null,r,l,N,c,p,E,Lv),e.context=Ev(null),i=e.current,r=ni(),r=st(r),l=Na(r),l.callback=null,La(i,l,r),i=r,e.current.lanes=i,cr(e,i),Xi(e),t[te]=e.current,Sh(t),new Lu(e)},jo.version="19.3.1",jo}var qv;function fM(){if(qv)return kh.exports;qv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),kh.exports=cM(),kh.exports}var hM=fM(),Fn=xp();function dM({zone:o,face:n}){const a=Fn.useRef(null);return Fn.useEffect(()=>{const s=new Intl.DateTimeFormat("en-GB",{timeZone:o,hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"});let u=0;const f=matchMedia("(prefers-reduced-motion: reduce)").matches,h=()=>{const g=new Date,v=Object.fromEntries(s.formatToParts(g).map(A=>[A.type,A.value])),m=Number(v.second)+(f?0:g.getMilliseconds()/1e3),x=Number(v.minute)+m/60;[(Number(v.hour)%12+x/60)*30,x*6,m*6].forEach((A,C)=>a.current?.children[C]?.setAttribute("transform","rotate("+A+" 160 160)"))},d=()=>{h(),u=requestAnimationFrame(d)};h();const _=f?window.setInterval(h,1e3):0;return f||d(),()=>{cancelAnimationFrame(u),clearInterval(_)}},[o]),re.jsxs("svg",{className:"clock",viewBox:"0 0 320 320",role:"img","aria-label":"Analog clock",children:[re.jsx("circle",{cx:"160",cy:"160",r:"145",stroke:"currentColor",strokeOpacity:".15",fill:"none"}),Array.from({length:60},(s,u)=>{const f=u*Math.PI/30,h=u%5===0?135:141;return re.jsx("line",{x1:160+h*Math.sin(f),y1:160-h*Math.cos(f),x2:160+145*Math.sin(f),y2:160-145*Math.cos(f),stroke:"currentColor",strokeOpacity:u%5===0?.8:.25,strokeWidth:u%5===0?1.5:.6},u)}),Array.from({length:12},(s,u)=>{const f=u*Math.PI/6;return n!=="minimal"&&(n==="full"||u%3===0)?re.jsx("text",{x:160+118*Math.sin(f),y:160-118*Math.cos(f),textAnchor:"middle",dominantBaseline:"central",fill:"currentColor",fontFamily:"Georgia",fontSize:"18",children:u||12},u):null}),re.jsxs("g",{ref:a,children:[re.jsx("line",{x1:"160",y1:"172",x2:"160",y2:"90",stroke:"currentColor",strokeWidth:"4",strokeLinecap:"round"}),re.jsx("line",{x1:"160",y1:"174",x2:"160",y2:"43",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"}),re.jsx("line",{x1:"160",y1:"186",x2:"160",y2:"27",stroke:"#dcac78",strokeWidth:"1.2"})]}),re.jsx("circle",{cx:"160",cy:"160",r:"4",fill:"#e1c4a0"})]})}const yp="180",pM=0,kv=1,mM=2,q0=1,gM=2,pa=3,rr=0,Yn=1,ma=2,ir=0,Ws=1,Yv=2,Wv=3,jv=4,_M=5,Fr=100,vM=101,SM=102,xM=103,yM=104,MM=200,EM=201,TM=202,AM=203,Dd=204,Ud=205,bM=206,RM=207,CM=208,wM=209,DM=210,UM=211,NM=212,LM=213,OM=214,Nd=0,Ld=1,Od=2,Zs=3,zd=4,Pd=5,Id=6,Bd=7,k0=0,zM=1,PM=2,ar=0,IM=1,BM=2,FM=3,HM=4,GM=5,VM=6,XM=7,Y0=300,Ks=301,Qs=302,Fd=303,Hd=304,dc=306,Gd=1e3,Gr=1001,Vd=1002,Di=1003,qM=1004,zu=1005,ki=1006,Kh=1007,Vr=1008,Sa=1009,W0=1010,j0=1011,el=1012,Mp=1013,qr=1014,ga=1015,sl=1016,Ep=1017,Tp=1018,nl=1020,Z0=35902,K0=35899,Q0=1021,J0=1022,wi=1023,il=1026,al=1027,$0=1028,Ap=1029,tS=1030,bp=1031,Rp=1033,rc=33776,sc=33777,oc=33778,lc=33779,Xd=35840,qd=35841,kd=35842,Yd=35843,Wd=36196,jd=37492,Zd=37496,Kd=37808,Qd=37809,Jd=37810,$d=37811,tp=37812,ep=37813,np=37814,ip=37815,ap=37816,rp=37817,sp=37818,op=37819,lp=37820,up=37821,cp=36492,fp=36494,hp=36495,dp=36283,pp=36284,mp=36285,gp=36286,kM=3200,YM=3201,WM=0,jM=1,nr="",_i="srgb",Js="srgb-linear",cc="linear",Ve="srgb",Ns=7680,Zv=519,ZM=512,KM=513,QM=514,eS=515,JM=516,$M=517,tE=518,eE=519,Kv=35044,Qv="300 es",Yi=2e3,fc=2001;class to{addEventListener(n,a){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[n]===void 0&&(s[n]=[]),s[n].indexOf(a)===-1&&s[n].push(a)}hasEventListener(n,a){const s=this._listeners;return s===void 0?!1:s[n]!==void 0&&s[n].indexOf(a)!==-1}removeEventListener(n,a){const s=this._listeners;if(s===void 0)return;const u=s[n];if(u!==void 0){const f=u.indexOf(a);f!==-1&&u.splice(f,1)}}dispatchEvent(n){const a=this._listeners;if(a===void 0)return;const s=a[n.type];if(s!==void 0){n.target=this;const u=s.slice(0);for(let f=0,h=u.length;f<h;f++)u[f].call(this,n);n.target=null}}}const Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qh=Math.PI/180,_p=180/Math.PI;function ol(){const o=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Un[o&255]+Un[o>>8&255]+Un[o>>16&255]+Un[o>>24&255]+"-"+Un[n&255]+Un[n>>8&255]+"-"+Un[n>>16&15|64]+Un[n>>24&255]+"-"+Un[a&63|128]+Un[a>>8&255]+"-"+Un[a>>16&255]+Un[a>>24&255]+Un[s&255]+Un[s>>8&255]+Un[s>>16&255]+Un[s>>24&255]).toLowerCase()}function Ee(o,n,a){return Math.max(n,Math.min(a,o))}function nE(o,n){return(o%n+n)%n}function Jh(o,n,a){return(1-a)*o+a*n}function Zo(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function kn(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Xe{constructor(n=0,a=0){Xe.prototype.isVector2=!0,this.x=n,this.y=a}get width(){return this.x}set width(n){this.x=n}get height(){return this.y}set height(n){this.y=n}set(n,a){return this.x=n,this.y=a,this}setScalar(n){return this.x=n,this.y=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y)}copy(n){return this.x=n.x,this.y=n.y,this}add(n){return this.x+=n.x,this.y+=n.y,this}addScalar(n){return this.x+=n,this.y+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this}subScalar(n){return this.x-=n,this.y-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this}multiply(n){return this.x*=n.x,this.y*=n.y,this}multiplyScalar(n){return this.x*=n,this.y*=n,this}divide(n){return this.x/=n.x,this.y/=n.y,this}divideScalar(n){return this.multiplyScalar(1/n)}applyMatrix3(n){const a=this.x,s=this.y,u=n.elements;return this.x=u[0]*a+u[3]*s+u[6],this.y=u[1]*a+u[4]*s+u[7],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this}clamp(n,a){return this.x=Ee(this.x,n.x,a.x),this.y=Ee(this.y,n.y,a.y),this}clampScalar(n,a){return this.x=Ee(this.x,n,a),this.y=Ee(this.y,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ee(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(n){return this.x*n.x+this.y*n.y}cross(n){return this.x*n.y-this.y*n.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(Ee(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y;return a*a+s*s}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this}equals(n){return n.x===this.x&&n.y===this.y}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this}rotateAround(n,a){const s=Math.cos(a),u=Math.sin(a),f=this.x-n.x,h=this.y-n.y;return this.x=f*s-h*u+n.x,this.y=f*u+h*s+n.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ll{constructor(n=0,a=0,s=0,u=1){this.isQuaternion=!0,this._x=n,this._y=a,this._z=s,this._w=u}static slerpFlat(n,a,s,u,f,h,d){let _=s[u+0],g=s[u+1],v=s[u+2],m=s[u+3];const x=f[h+0],M=f[h+1],A=f[h+2],C=f[h+3];if(d===0){n[a+0]=_,n[a+1]=g,n[a+2]=v,n[a+3]=m;return}if(d===1){n[a+0]=x,n[a+1]=M,n[a+2]=A,n[a+3]=C;return}if(m!==C||_!==x||g!==M||v!==A){let y=1-d;const S=_*x+g*M+v*A+m*C,B=S>=0?1:-1,P=1-S*S;if(P>Number.EPSILON){const F=Math.sqrt(P),I=Math.atan2(F,S*B);y=Math.sin(y*I)/F,d=Math.sin(d*I)/F}const R=d*B;if(_=_*y+x*R,g=g*y+M*R,v=v*y+A*R,m=m*y+C*R,y===1-d){const F=1/Math.sqrt(_*_+g*g+v*v+m*m);_*=F,g*=F,v*=F,m*=F}}n[a]=_,n[a+1]=g,n[a+2]=v,n[a+3]=m}static multiplyQuaternionsFlat(n,a,s,u,f,h){const d=s[u],_=s[u+1],g=s[u+2],v=s[u+3],m=f[h],x=f[h+1],M=f[h+2],A=f[h+3];return n[a]=d*A+v*m+_*M-g*x,n[a+1]=_*A+v*x+g*m-d*M,n[a+2]=g*A+v*M+d*x-_*m,n[a+3]=v*A-d*m-_*x-g*M,n}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get w(){return this._w}set w(n){this._w=n,this._onChangeCallback()}set(n,a,s,u){return this._x=n,this._y=a,this._z=s,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(n){return this._x=n.x,this._y=n.y,this._z=n.z,this._w=n.w,this._onChangeCallback(),this}setFromEuler(n,a=!0){const s=n._x,u=n._y,f=n._z,h=n._order,d=Math.cos,_=Math.sin,g=d(s/2),v=d(u/2),m=d(f/2),x=_(s/2),M=_(u/2),A=_(f/2);switch(h){case"XYZ":this._x=x*v*m+g*M*A,this._y=g*M*m-x*v*A,this._z=g*v*A+x*M*m,this._w=g*v*m-x*M*A;break;case"YXZ":this._x=x*v*m+g*M*A,this._y=g*M*m-x*v*A,this._z=g*v*A-x*M*m,this._w=g*v*m+x*M*A;break;case"ZXY":this._x=x*v*m-g*M*A,this._y=g*M*m+x*v*A,this._z=g*v*A+x*M*m,this._w=g*v*m-x*M*A;break;case"ZYX":this._x=x*v*m-g*M*A,this._y=g*M*m+x*v*A,this._z=g*v*A-x*M*m,this._w=g*v*m+x*M*A;break;case"YZX":this._x=x*v*m+g*M*A,this._y=g*M*m+x*v*A,this._z=g*v*A-x*M*m,this._w=g*v*m-x*M*A;break;case"XZY":this._x=x*v*m-g*M*A,this._y=g*M*m-x*v*A,this._z=g*v*A+x*M*m,this._w=g*v*m+x*M*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(n,a){const s=a/2,u=Math.sin(s);return this._x=n.x*u,this._y=n.y*u,this._z=n.z*u,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(n){const a=n.elements,s=a[0],u=a[4],f=a[8],h=a[1],d=a[5],_=a[9],g=a[2],v=a[6],m=a[10],x=s+d+m;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(v-_)*M,this._y=(f-g)*M,this._z=(h-u)*M}else if(s>d&&s>m){const M=2*Math.sqrt(1+s-d-m);this._w=(v-_)/M,this._x=.25*M,this._y=(u+h)/M,this._z=(f+g)/M}else if(d>m){const M=2*Math.sqrt(1+d-s-m);this._w=(f-g)/M,this._x=(u+h)/M,this._y=.25*M,this._z=(_+v)/M}else{const M=2*Math.sqrt(1+m-s-d);this._w=(h-u)/M,this._x=(f+g)/M,this._y=(_+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(n,a){let s=n.dot(a)+1;return s<1e-8?(s=0,Math.abs(n.x)>Math.abs(n.z)?(this._x=-n.y,this._y=n.x,this._z=0,this._w=s):(this._x=0,this._y=-n.z,this._z=n.y,this._w=s)):(this._x=n.y*a.z-n.z*a.y,this._y=n.z*a.x-n.x*a.z,this._z=n.x*a.y-n.y*a.x,this._w=s),this.normalize()}angleTo(n){return 2*Math.acos(Math.abs(Ee(this.dot(n),-1,1)))}rotateTowards(n,a){const s=this.angleTo(n);if(s===0)return this;const u=Math.min(1,a/s);return this.slerp(n,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(n){return this._x*n._x+this._y*n._y+this._z*n._z+this._w*n._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let n=this.length();return n===0?(this._x=0,this._y=0,this._z=0,this._w=1):(n=1/n,this._x=this._x*n,this._y=this._y*n,this._z=this._z*n,this._w=this._w*n),this._onChangeCallback(),this}multiply(n){return this.multiplyQuaternions(this,n)}premultiply(n){return this.multiplyQuaternions(n,this)}multiplyQuaternions(n,a){const s=n._x,u=n._y,f=n._z,h=n._w,d=a._x,_=a._y,g=a._z,v=a._w;return this._x=s*v+h*d+u*g-f*_,this._y=u*v+h*_+f*d-s*g,this._z=f*v+h*g+s*_-u*d,this._w=h*v-s*d-u*_-f*g,this._onChangeCallback(),this}slerp(n,a){if(a===0)return this;if(a===1)return this.copy(n);const s=this._x,u=this._y,f=this._z,h=this._w;let d=h*n._w+s*n._x+u*n._y+f*n._z;if(d<0?(this._w=-n._w,this._x=-n._x,this._y=-n._y,this._z=-n._z,d=-d):this.copy(n),d>=1)return this._w=h,this._x=s,this._y=u,this._z=f,this;const _=1-d*d;if(_<=Number.EPSILON){const M=1-a;return this._w=M*h+a*this._w,this._x=M*s+a*this._x,this._y=M*u+a*this._y,this._z=M*f+a*this._z,this.normalize(),this}const g=Math.sqrt(_),v=Math.atan2(g,d),m=Math.sin((1-a)*v)/g,x=Math.sin(a*v)/g;return this._w=h*m+this._w*x,this._x=s*m+this._x*x,this._y=u*m+this._y*x,this._z=f*m+this._z*x,this._onChangeCallback(),this}slerpQuaternions(n,a,s){return this.copy(n).slerp(a,s)}random(){const n=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),s=Math.random(),u=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(u*Math.sin(n),u*Math.cos(n),f*Math.sin(a),f*Math.cos(a))}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._w===this._w}fromArray(n,a=0){return this._x=n[a],this._y=n[a+1],this._z=n[a+2],this._w=n[a+3],this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._w,n}fromBufferAttribute(n,a){return this._x=n.getX(a),this._y=n.getY(a),this._z=n.getZ(a),this._w=n.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ot{constructor(n=0,a=0,s=0){ot.prototype.isVector3=!0,this.x=n,this.y=a,this.z=s}set(n,a,s){return s===void 0&&(s=this.z),this.x=n,this.y=a,this.z=s,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this}multiplyVectors(n,a){return this.x=n.x*a.x,this.y=n.y*a.y,this.z=n.z*a.z,this}applyEuler(n){return this.applyQuaternion(Jv.setFromEuler(n))}applyAxisAngle(n,a){return this.applyQuaternion(Jv.setFromAxisAngle(n,a))}applyMatrix3(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[3]*s+f[6]*u,this.y=f[1]*a+f[4]*s+f[7]*u,this.z=f[2]*a+f[5]*s+f[8]*u,this}applyNormalMatrix(n){return this.applyMatrix3(n).normalize()}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=n.elements,h=1/(f[3]*a+f[7]*s+f[11]*u+f[15]);return this.x=(f[0]*a+f[4]*s+f[8]*u+f[12])*h,this.y=(f[1]*a+f[5]*s+f[9]*u+f[13])*h,this.z=(f[2]*a+f[6]*s+f[10]*u+f[14])*h,this}applyQuaternion(n){const a=this.x,s=this.y,u=this.z,f=n.x,h=n.y,d=n.z,_=n.w,g=2*(h*u-d*s),v=2*(d*a-f*u),m=2*(f*s-h*a);return this.x=a+_*g+h*m-d*v,this.y=s+_*v+d*g-f*m,this.z=u+_*m+f*v-h*g,this}project(n){return this.applyMatrix4(n.matrixWorldInverse).applyMatrix4(n.projectionMatrix)}unproject(n){return this.applyMatrix4(n.projectionMatrixInverse).applyMatrix4(n.matrixWorld)}transformDirection(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[4]*s+f[8]*u,this.y=f[1]*a+f[5]*s+f[9]*u,this.z=f[2]*a+f[6]*s+f[10]*u,this.normalize()}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this}divideScalar(n){return this.multiplyScalar(1/n)}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this}clamp(n,a){return this.x=Ee(this.x,n.x,a.x),this.y=Ee(this.y,n.y,a.y),this.z=Ee(this.z,n.z,a.z),this}clampScalar(n,a){return this.x=Ee(this.x,n,a),this.y=Ee(this.y,n,a),this.z=Ee(this.z,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ee(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this}cross(n){return this.crossVectors(this,n)}crossVectors(n,a){const s=n.x,u=n.y,f=n.z,h=a.x,d=a.y,_=a.z;return this.x=u*_-f*d,this.y=f*h-s*_,this.z=s*d-u*h,this}projectOnVector(n){const a=n.lengthSq();if(a===0)return this.set(0,0,0);const s=n.dot(this)/a;return this.copy(n).multiplyScalar(s)}projectOnPlane(n){return $h.copy(this).projectOnVector(n),this.sub($h)}reflect(n){return this.sub($h.copy(n).multiplyScalar(2*this.dot(n)))}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(Ee(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y,u=this.z-n.z;return a*a+s*s+u*u}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)+Math.abs(this.z-n.z)}setFromSpherical(n){return this.setFromSphericalCoords(n.radius,n.phi,n.theta)}setFromSphericalCoords(n,a,s){const u=Math.sin(a)*n;return this.x=u*Math.sin(s),this.y=Math.cos(a)*n,this.z=u*Math.cos(s),this}setFromCylindrical(n){return this.setFromCylindricalCoords(n.radius,n.theta,n.y)}setFromCylindricalCoords(n,a,s){return this.x=n*Math.sin(a),this.y=s,this.z=n*Math.cos(a),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(n){const a=this.setFromMatrixColumn(n,0).length(),s=this.setFromMatrixColumn(n,1).length(),u=this.setFromMatrixColumn(n,2).length();return this.x=a,this.y=s,this.z=u,this}setFromMatrixColumn(n,a){return this.fromArray(n.elements,a*4)}setFromMatrix3Column(n,a){return this.fromArray(n.elements,a*3)}setFromEuler(n){return this.x=n._x,this.y=n._y,this.z=n._z,this}setFromColor(n){return this.x=n.r,this.y=n.g,this.z=n.b,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const n=Math.random()*Math.PI*2,a=Math.random()*2-1,s=Math.sqrt(1-a*a);return this.x=s*Math.cos(n),this.y=a,this.z=s*Math.sin(n),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $h=new ot,Jv=new ll;class de{constructor(n,a,s,u,f,h,d,_,g){de.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,h,d,_,g)}set(n,a,s,u,f,h,d,_,g){const v=this.elements;return v[0]=n,v[1]=u,v[2]=d,v[3]=a,v[4]=f,v[5]=_,v[6]=s,v[7]=h,v[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],this}extractBasis(n,a,s){return n.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(n){const a=n.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,h=s[0],d=s[3],_=s[6],g=s[1],v=s[4],m=s[7],x=s[2],M=s[5],A=s[8],C=u[0],y=u[3],S=u[6],B=u[1],P=u[4],R=u[7],F=u[2],I=u[5],O=u[8];return f[0]=h*C+d*B+_*F,f[3]=h*y+d*P+_*I,f[6]=h*S+d*R+_*O,f[1]=g*C+v*B+m*F,f[4]=g*y+v*P+m*I,f[7]=g*S+v*R+m*O,f[2]=x*C+M*B+A*F,f[5]=x*y+M*P+A*I,f[8]=x*S+M*R+A*O,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[3]*=n,a[6]*=n,a[1]*=n,a[4]*=n,a[7]*=n,a[2]*=n,a[5]*=n,a[8]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],h=n[4],d=n[5],_=n[6],g=n[7],v=n[8];return a*h*v-a*d*g-s*f*v+s*d*_+u*f*g-u*h*_}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],h=n[4],d=n[5],_=n[6],g=n[7],v=n[8],m=v*h-d*g,x=d*_-v*f,M=g*f-h*_,A=a*m+s*x+u*M;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/A;return n[0]=m*C,n[1]=(u*g-v*s)*C,n[2]=(d*s-u*h)*C,n[3]=x*C,n[4]=(v*a-u*_)*C,n[5]=(u*f-d*a)*C,n[6]=M*C,n[7]=(s*_-g*a)*C,n[8]=(h*a-s*f)*C,this}transpose(){let n;const a=this.elements;return n=a[1],a[1]=a[3],a[3]=n,n=a[2],a[2]=a[6],a[6]=n,n=a[5],a[5]=a[7],a[7]=n,this}getNormalMatrix(n){return this.setFromMatrix4(n).invert().transpose()}transposeIntoArray(n){const a=this.elements;return n[0]=a[0],n[1]=a[3],n[2]=a[6],n[3]=a[1],n[4]=a[4],n[5]=a[7],n[6]=a[2],n[7]=a[5],n[8]=a[8],this}setUvTransform(n,a,s,u,f,h,d){const _=Math.cos(f),g=Math.sin(f);return this.set(s*_,s*g,-s*(_*h+g*d)+h+n,-u*g,u*_,-u*(-g*h+_*d)+d+a,0,0,1),this}scale(n,a){return this.premultiply(td.makeScale(n,a)),this}rotate(n){return this.premultiply(td.makeRotation(-n)),this}translate(n,a){return this.premultiply(td.makeTranslation(n,a)),this}makeTranslation(n,a){return n.isVector2?this.set(1,0,n.x,0,1,n.y,0,0,1):this.set(1,0,n,0,1,a,0,0,1),this}makeRotation(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,s,a,0,0,0,1),this}makeScale(n,a){return this.set(n,0,0,0,a,0,0,0,1),this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<9;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<9;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n}clone(){return new this.constructor().fromArray(this.elements)}}const td=new de;function nS(o){for(let n=o.length-1;n>=0;--n)if(o[n]>=65535)return!0;return!1}function hc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function iE(){const o=hc("canvas");return o.style.display="block",o}const $v={};function rl(o){o in $v||($v[o]=!0,console.warn(o))}function aE(o,n,a){return new Promise(function(s,u){function f(){switch(o.clientWaitSync(n,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:s()}}setTimeout(f,a)})}const t0=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),e0=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rE(){const o={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(u,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===Ve&&(u.r=va(u.r),u.g=va(u.g),u.b=va(u.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Ve&&(u.r=js(u.r),u.g=js(u.g),u.b=js(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===nr?cc:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,h){return u.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(u,f){return rl("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(u,f)},toWorkingColorSpace:function(u,f){return rl("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(u,f)}},n=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Js]:{primaries:n,whitePoint:s,transfer:cc,toXYZ:t0,fromXYZ:e0,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:_i},outputColorSpaceConfig:{drawingBufferColorSpace:_i}},[_i]:{primaries:n,whitePoint:s,transfer:Ve,toXYZ:t0,fromXYZ:e0,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:_i}}}),o}const we=rE();function va(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function js(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Ls;class sE{static getDataURL(n,a="image/png"){if(/^data:/i.test(n.src)||typeof HTMLCanvasElement>"u")return n.src;let s;if(n instanceof HTMLCanvasElement)s=n;else{Ls===void 0&&(Ls=hc("canvas")),Ls.width=n.width,Ls.height=n.height;const u=Ls.getContext("2d");n instanceof ImageData?u.putImageData(n,0,0):u.drawImage(n,0,0,n.width,n.height),s=Ls}return s.toDataURL(a)}static sRGBToLinear(n){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){const a=hc("canvas");a.width=n.width,a.height=n.height;const s=a.getContext("2d");s.drawImage(n,0,0,n.width,n.height);const u=s.getImageData(0,0,n.width,n.height),f=u.data;for(let h=0;h<f.length;h++)f[h]=va(f[h]/255)*255;return s.putImageData(u,0,0),a}else if(n.data){const a=n.data.slice(0);for(let s=0;s<a.length;s++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[s]=Math.floor(va(a[s]/255)*255):a[s]=va(a[s]);return{data:a,width:n.width,height:n.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),n}}let oE=0;class Cp{constructor(n=null){this.isSource=!0,Object.defineProperty(this,"id",{value:oE++}),this.uuid=ol(),this.data=n,this.dataReady=!0,this.version=0}getSize(n){const a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?n.set(a.videoWidth,a.videoHeight,0):a instanceof VideoFrame?n.set(a.displayHeight,a.displayWidth,0):a!==null?n.set(a.width,a.height,a.depth||0):n.set(0,0,0),n}set needsUpdate(n){n===!0&&this.version++}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.images[this.uuid]!==void 0)return n.images[this.uuid];const s={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let h=0,d=u.length;h<d;h++)u[h].isDataTexture?f.push(ed(u[h].image)):f.push(ed(u[h]))}else f=ed(u);s.url=f}return a||(n.images[this.uuid]=s),s}}function ed(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?sE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lE=0;const nd=new ot;class Wn extends to{constructor(n=Wn.DEFAULT_IMAGE,a=Wn.DEFAULT_MAPPING,s=Gr,u=Gr,f=ki,h=Vr,d=wi,_=Sa,g=Wn.DEFAULT_ANISOTROPY,v=nr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lE++}),this.uuid=ol(),this.name="",this.source=new Cp(n),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=s,this.wrapT=u,this.magFilter=f,this.minFilter=h,this.anisotropy=g,this.format=d,this.internalFormat=null,this.type=_,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(n&&n.depth&&n.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(nd).x}get height(){return this.source.getSize(nd).y}get depth(){return this.source.getSize(nd).z}get image(){return this.source.data}set image(n=null){this.source.data=n}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(n){return this.name=n.name,this.source=n.source,this.mipmaps=n.mipmaps.slice(0),this.mapping=n.mapping,this.channel=n.channel,this.wrapS=n.wrapS,this.wrapT=n.wrapT,this.magFilter=n.magFilter,this.minFilter=n.minFilter,this.anisotropy=n.anisotropy,this.format=n.format,this.internalFormat=n.internalFormat,this.type=n.type,this.offset.copy(n.offset),this.repeat.copy(n.repeat),this.center.copy(n.center),this.rotation=n.rotation,this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrix.copy(n.matrix),this.generateMipmaps=n.generateMipmaps,this.premultiplyAlpha=n.premultiplyAlpha,this.flipY=n.flipY,this.unpackAlignment=n.unpackAlignment,this.colorSpace=n.colorSpace,this.renderTarget=n.renderTarget,this.isRenderTargetTexture=n.isRenderTargetTexture,this.isArrayTexture=n.isArrayTexture,this.userData=JSON.parse(JSON.stringify(n.userData)),this.needsUpdate=!0,this}setValues(n){for(const a in n){const s=n[a];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Texture.setValues(): property '${a}' does not exist.`);continue}u&&s&&u.isVector2&&s.isVector2||u&&s&&u.isVector3&&s.isVector3||u&&s&&u.isMatrix3&&s.isMatrix3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.textures[this.uuid]!==void 0)return n.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(n).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),a||(n.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(n){if(this.mapping!==Y0)return n;if(n.applyMatrix3(this.matrix),n.x<0||n.x>1)switch(this.wrapS){case Gd:n.x=n.x-Math.floor(n.x);break;case Gr:n.x=n.x<0?0:1;break;case Vd:Math.abs(Math.floor(n.x)%2)===1?n.x=Math.ceil(n.x)-n.x:n.x=n.x-Math.floor(n.x);break}if(n.y<0||n.y>1)switch(this.wrapT){case Gd:n.y=n.y-Math.floor(n.y);break;case Gr:n.y=n.y<0?0:1;break;case Vd:Math.abs(Math.floor(n.y)%2)===1?n.y=Math.ceil(n.y)-n.y:n.y=n.y-Math.floor(n.y);break}return this.flipY&&(n.y=1-n.y),n}set needsUpdate(n){n===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(n){n===!0&&this.pmremVersion++}}Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Y0;Wn.DEFAULT_ANISOTROPY=1;class rn{constructor(n=0,a=0,s=0,u=1){rn.prototype.isVector4=!0,this.x=n,this.y=a,this.z=s,this.w=u}get width(){return this.z}set width(n){this.z=n}get height(){return this.w}set height(n){this.w=n}set(n,a,s,u){return this.x=n,this.y=a,this.z=s,this.w=u,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this.w=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setW(n){return this.w=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this.w=n.w!==void 0?n.w:1,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this.w+=n.w,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this.w+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this.w=n.w+a.w,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this.w+=n.w*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this.w-=n.w,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this.w-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this.w=n.w-a.w,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this.w*=n.w,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this.w*=n,this}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=this.w,h=n.elements;return this.x=h[0]*a+h[4]*s+h[8]*u+h[12]*f,this.y=h[1]*a+h[5]*s+h[9]*u+h[13]*f,this.z=h[2]*a+h[6]*s+h[10]*u+h[14]*f,this.w=h[3]*a+h[7]*s+h[11]*u+h[15]*f,this}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this.w/=n.w,this}divideScalar(n){return this.multiplyScalar(1/n)}setAxisAngleFromQuaternion(n){this.w=2*Math.acos(n.w);const a=Math.sqrt(1-n.w*n.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=n.x/a,this.y=n.y/a,this.z=n.z/a),this}setAxisAngleFromRotationMatrix(n){let a,s,u,f;const _=n.elements,g=_[0],v=_[4],m=_[8],x=_[1],M=_[5],A=_[9],C=_[2],y=_[6],S=_[10];if(Math.abs(v-x)<.01&&Math.abs(m-C)<.01&&Math.abs(A-y)<.01){if(Math.abs(v+x)<.1&&Math.abs(m+C)<.1&&Math.abs(A+y)<.1&&Math.abs(g+M+S-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const P=(g+1)/2,R=(M+1)/2,F=(S+1)/2,I=(v+x)/4,O=(m+C)/4,k=(A+y)/4;return P>R&&P>F?P<.01?(s=0,u=.707106781,f=.707106781):(s=Math.sqrt(P),u=I/s,f=O/s):R>F?R<.01?(s=.707106781,u=0,f=.707106781):(u=Math.sqrt(R),s=I/u,f=k/u):F<.01?(s=.707106781,u=.707106781,f=0):(f=Math.sqrt(F),s=O/f,u=k/f),this.set(s,u,f,a),this}let B=Math.sqrt((y-A)*(y-A)+(m-C)*(m-C)+(x-v)*(x-v));return Math.abs(B)<.001&&(B=1),this.x=(y-A)/B,this.y=(m-C)/B,this.z=(x-v)/B,this.w=Math.acos((g+M+S-1)/2),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this.w=Math.min(this.w,n.w),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this.w=Math.max(this.w,n.w),this}clamp(n,a){return this.x=Ee(this.x,n.x,a.x),this.y=Ee(this.y,n.y,a.y),this.z=Ee(this.z,n.z,a.z),this.w=Ee(this.w,n.w,a.w),this}clampScalar(n,a){return this.x=Ee(this.x,n,a),this.y=Ee(this.y,n,a),this.z=Ee(this.z,n,a),this.w=Ee(this.w,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ee(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z+this.w*n.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this.w+=(n.w-this.w)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this.w=n.w+(a.w-n.w)*s,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z&&n.w===this.w}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this.w=n[a+3],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n[a+3]=this.w,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this.w=n.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class uE extends to{constructor(n=1,a=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ki,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=n,this.height=a,this.depth=s.depth,this.scissor=new rn(0,0,n,a),this.scissorTest=!1,this.viewport=new rn(0,0,n,a);const u={width:n,height:a,depth:s.depth},f=new Wn(u);this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(n={}){const a={minFilter:ki,generateMipmaps:!1,flipY:!1,internalFormat:null};n.mapping!==void 0&&(a.mapping=n.mapping),n.wrapS!==void 0&&(a.wrapS=n.wrapS),n.wrapT!==void 0&&(a.wrapT=n.wrapT),n.wrapR!==void 0&&(a.wrapR=n.wrapR),n.magFilter!==void 0&&(a.magFilter=n.magFilter),n.minFilter!==void 0&&(a.minFilter=n.minFilter),n.format!==void 0&&(a.format=n.format),n.type!==void 0&&(a.type=n.type),n.anisotropy!==void 0&&(a.anisotropy=n.anisotropy),n.colorSpace!==void 0&&(a.colorSpace=n.colorSpace),n.flipY!==void 0&&(a.flipY=n.flipY),n.generateMipmaps!==void 0&&(a.generateMipmaps=n.generateMipmaps),n.internalFormat!==void 0&&(a.internalFormat=n.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(a)}get texture(){return this.textures[0]}set texture(n){this.textures[0]=n}set depthTexture(n){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),n!==null&&(n.renderTarget=this),this._depthTexture=n}get depthTexture(){return this._depthTexture}setSize(n,a,s=1){if(this.width!==n||this.height!==a||this.depth!==s){this.width=n,this.height=a,this.depth=s;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=n,this.textures[u].image.height=a,this.textures[u].image.depth=s,this.textures[u].isArrayTexture=this.textures[u].image.depth>1;this.dispose()}this.viewport.set(0,0,n,a),this.scissor.set(0,0,n,a)}clone(){return new this.constructor().copy(this)}copy(n){this.width=n.width,this.height=n.height,this.depth=n.depth,this.scissor.copy(n.scissor),this.scissorTest=n.scissorTest,this.viewport.copy(n.viewport),this.textures.length=0;for(let a=0,s=n.textures.length;a<s;a++){this.textures[a]=n.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;const u=Object.assign({},n.textures[a].image);this.textures[a].source=new Cp(u)}return this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,n.depthTexture!==null&&(this.depthTexture=n.depthTexture.clone()),this.samples=n.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class kr extends uE{constructor(n=1,a=1,s={}){super(n,a,s),this.isWebGLRenderTarget=!0}}class iS extends Wn{constructor(n=null,a=1,s=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=Di,this.minFilter=Di,this.wrapR=Gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(n){this.layerUpdates.add(n)}clearLayerUpdates(){this.layerUpdates.clear()}}class cE extends Wn{constructor(n=null,a=1,s=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=Di,this.minFilter=Di,this.wrapR=Gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ul{constructor(n=new ot(1/0,1/0,1/0),a=new ot(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=n,this.max=a}set(n,a){return this.min.copy(n),this.max.copy(a),this}setFromArray(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a+=3)this.expandByPoint(Ai.fromArray(n,a));return this}setFromBufferAttribute(n){this.makeEmpty();for(let a=0,s=n.count;a<s;a++)this.expandByPoint(Ai.fromBufferAttribute(n,a));return this}setFromPoints(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a++)this.expandByPoint(n[a]);return this}setFromCenterAndSize(n,a){const s=Ai.copy(a).multiplyScalar(.5);return this.min.copy(n).sub(s),this.max.copy(n).add(s),this}setFromObject(n,a=!1){return this.makeEmpty(),this.expandByObject(n,a)}clone(){return new this.constructor().copy(this)}copy(n){return this.min.copy(n.min),this.max.copy(n.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(n){return this.isEmpty()?n.set(0,0,0):n.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(n){return this.isEmpty()?n.set(0,0,0):n.subVectors(this.max,this.min)}expandByPoint(n){return this.min.min(n),this.max.max(n),this}expandByVector(n){return this.min.sub(n),this.max.add(n),this}expandByScalar(n){return this.min.addScalar(-n),this.max.addScalar(n),this}expandByObject(n,a=!1){n.updateWorldMatrix(!1,!1);const s=n.geometry;if(s!==void 0){const f=s.getAttribute("position");if(a===!0&&f!==void 0&&n.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)n.isMesh===!0?n.getVertexPosition(h,Ai):Ai.fromBufferAttribute(f,h),Ai.applyMatrix4(n.matrixWorld),this.expandByPoint(Ai);else n.boundingBox!==void 0?(n.boundingBox===null&&n.computeBoundingBox(),Pu.copy(n.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Pu.copy(s.boundingBox)),Pu.applyMatrix4(n.matrixWorld),this.union(Pu)}const u=n.children;for(let f=0,h=u.length;f<h;f++)this.expandByObject(u[f],a);return this}containsPoint(n){return n.x>=this.min.x&&n.x<=this.max.x&&n.y>=this.min.y&&n.y<=this.max.y&&n.z>=this.min.z&&n.z<=this.max.z}containsBox(n){return this.min.x<=n.min.x&&n.max.x<=this.max.x&&this.min.y<=n.min.y&&n.max.y<=this.max.y&&this.min.z<=n.min.z&&n.max.z<=this.max.z}getParameter(n,a){return a.set((n.x-this.min.x)/(this.max.x-this.min.x),(n.y-this.min.y)/(this.max.y-this.min.y),(n.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(n){return n.max.x>=this.min.x&&n.min.x<=this.max.x&&n.max.y>=this.min.y&&n.min.y<=this.max.y&&n.max.z>=this.min.z&&n.min.z<=this.max.z}intersectsSphere(n){return this.clampPoint(n.center,Ai),Ai.distanceToSquared(n.center)<=n.radius*n.radius}intersectsPlane(n){let a,s;return n.normal.x>0?(a=n.normal.x*this.min.x,s=n.normal.x*this.max.x):(a=n.normal.x*this.max.x,s=n.normal.x*this.min.x),n.normal.y>0?(a+=n.normal.y*this.min.y,s+=n.normal.y*this.max.y):(a+=n.normal.y*this.max.y,s+=n.normal.y*this.min.y),n.normal.z>0?(a+=n.normal.z*this.min.z,s+=n.normal.z*this.max.z):(a+=n.normal.z*this.max.z,s+=n.normal.z*this.min.z),a<=-n.constant&&s>=-n.constant}intersectsTriangle(n){if(this.isEmpty())return!1;this.getCenter(Ko),Iu.subVectors(this.max,Ko),Os.subVectors(n.a,Ko),zs.subVectors(n.b,Ko),Ps.subVectors(n.c,Ko),Ka.subVectors(zs,Os),Qa.subVectors(Ps,zs),Ur.subVectors(Os,Ps);let a=[0,-Ka.z,Ka.y,0,-Qa.z,Qa.y,0,-Ur.z,Ur.y,Ka.z,0,-Ka.x,Qa.z,0,-Qa.x,Ur.z,0,-Ur.x,-Ka.y,Ka.x,0,-Qa.y,Qa.x,0,-Ur.y,Ur.x,0];return!id(a,Os,zs,Ps,Iu)||(a=[1,0,0,0,1,0,0,0,1],!id(a,Os,zs,Ps,Iu))?!1:(Bu.crossVectors(Ka,Qa),a=[Bu.x,Bu.y,Bu.z],id(a,Os,zs,Ps,Iu))}clampPoint(n,a){return a.copy(n).clamp(this.min,this.max)}distanceToPoint(n){return this.clampPoint(n,Ai).distanceTo(n)}getBoundingSphere(n){return this.isEmpty()?n.makeEmpty():(this.getCenter(n.center),n.radius=this.getSize(Ai).length()*.5),n}intersect(n){return this.min.max(n.min),this.max.min(n.max),this.isEmpty()&&this.makeEmpty(),this}union(n){return this.min.min(n.min),this.max.max(n.max),this}applyMatrix4(n){return this.isEmpty()?this:(ua[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(n),ua[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(n),ua[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(n),ua[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(n),ua[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(n),ua[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(n),ua[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(n),ua[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(n),this.setFromPoints(ua),this)}translate(n){return this.min.add(n),this.max.add(n),this}equals(n){return n.min.equals(this.min)&&n.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(n){return this.min.fromArray(n.min),this.max.fromArray(n.max),this}}const ua=[new ot,new ot,new ot,new ot,new ot,new ot,new ot,new ot],Ai=new ot,Pu=new ul,Os=new ot,zs=new ot,Ps=new ot,Ka=new ot,Qa=new ot,Ur=new ot,Ko=new ot,Iu=new ot,Bu=new ot,Nr=new ot;function id(o,n,a,s,u){for(let f=0,h=o.length-3;f<=h;f+=3){Nr.fromArray(o,f);const d=u.x*Math.abs(Nr.x)+u.y*Math.abs(Nr.y)+u.z*Math.abs(Nr.z),_=n.dot(Nr),g=a.dot(Nr),v=s.dot(Nr);if(Math.max(-Math.max(_,g,v),Math.min(_,g,v))>d)return!1}return!0}const fE=new ul,Qo=new ot,ad=new ot;class pc{constructor(n=new ot,a=-1){this.isSphere=!0,this.center=n,this.radius=a}set(n,a){return this.center.copy(n),this.radius=a,this}setFromPoints(n,a){const s=this.center;a!==void 0?s.copy(a):fE.setFromPoints(n).getCenter(s);let u=0;for(let f=0,h=n.length;f<h;f++)u=Math.max(u,s.distanceToSquared(n[f]));return this.radius=Math.sqrt(u),this}copy(n){return this.center.copy(n.center),this.radius=n.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(n){return n.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(n){return n.distanceTo(this.center)-this.radius}intersectsSphere(n){const a=this.radius+n.radius;return n.center.distanceToSquared(this.center)<=a*a}intersectsBox(n){return n.intersectsSphere(this)}intersectsPlane(n){return Math.abs(n.distanceToPoint(this.center))<=this.radius}clampPoint(n,a){const s=this.center.distanceToSquared(n);return a.copy(n),s>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(n){return this.isEmpty()?(n.makeEmpty(),n):(n.set(this.center,this.center),n.expandByScalar(this.radius),n)}applyMatrix4(n){return this.center.applyMatrix4(n),this.radius=this.radius*n.getMaxScaleOnAxis(),this}translate(n){return this.center.add(n),this}expandByPoint(n){if(this.isEmpty())return this.center.copy(n),this.radius=0,this;Qo.subVectors(n,this.center);const a=Qo.lengthSq();if(a>this.radius*this.radius){const s=Math.sqrt(a),u=(s-this.radius)*.5;this.center.addScaledVector(Qo,u/s),this.radius+=u}return this}union(n){return n.isEmpty()?this:this.isEmpty()?(this.copy(n),this):(this.center.equals(n.center)===!0?this.radius=Math.max(this.radius,n.radius):(ad.subVectors(n.center,this.center).setLength(n.radius),this.expandByPoint(Qo.copy(n.center).add(ad)),this.expandByPoint(Qo.copy(n.center).sub(ad))),this)}equals(n){return n.center.equals(this.center)&&n.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(n){return this.radius=n.radius,this.center.fromArray(n.center),this}}const ca=new ot,rd=new ot,Fu=new ot,Ja=new ot,sd=new ot,Hu=new ot,od=new ot;class aS{constructor(n=new ot,a=new ot(0,0,-1)){this.origin=n,this.direction=a}set(n,a){return this.origin.copy(n),this.direction.copy(a),this}copy(n){return this.origin.copy(n.origin),this.direction.copy(n.direction),this}at(n,a){return a.copy(this.origin).addScaledVector(this.direction,n)}lookAt(n){return this.direction.copy(n).sub(this.origin).normalize(),this}recast(n){return this.origin.copy(this.at(n,ca)),this}closestPointToPoint(n,a){a.subVectors(n,this.origin);const s=a.dot(this.direction);return s<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(n){return Math.sqrt(this.distanceSqToPoint(n))}distanceSqToPoint(n){const a=ca.subVectors(n,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(n):(ca.copy(this.origin).addScaledVector(this.direction,a),ca.distanceToSquared(n))}distanceSqToSegment(n,a,s,u){rd.copy(n).add(a).multiplyScalar(.5),Fu.copy(a).sub(n).normalize(),Ja.copy(this.origin).sub(rd);const f=n.distanceTo(a)*.5,h=-this.direction.dot(Fu),d=Ja.dot(this.direction),_=-Ja.dot(Fu),g=Ja.lengthSq(),v=Math.abs(1-h*h);let m,x,M,A;if(v>0)if(m=h*_-d,x=h*d-_,A=f*v,m>=0)if(x>=-A)if(x<=A){const C=1/v;m*=C,x*=C,M=m*(m+h*x+2*d)+x*(h*m+x+2*_)+g}else x=f,m=Math.max(0,-(h*x+d)),M=-m*m+x*(x+2*_)+g;else x=-f,m=Math.max(0,-(h*x+d)),M=-m*m+x*(x+2*_)+g;else x<=-A?(m=Math.max(0,-(-h*f+d)),x=m>0?-f:Math.min(Math.max(-f,-_),f),M=-m*m+x*(x+2*_)+g):x<=A?(m=0,x=Math.min(Math.max(-f,-_),f),M=x*(x+2*_)+g):(m=Math.max(0,-(h*f+d)),x=m>0?f:Math.min(Math.max(-f,-_),f),M=-m*m+x*(x+2*_)+g);else x=h>0?-f:f,m=Math.max(0,-(h*x+d)),M=-m*m+x*(x+2*_)+g;return s&&s.copy(this.origin).addScaledVector(this.direction,m),u&&u.copy(rd).addScaledVector(Fu,x),M}intersectSphere(n,a){ca.subVectors(n.center,this.origin);const s=ca.dot(this.direction),u=ca.dot(ca)-s*s,f=n.radius*n.radius;if(u>f)return null;const h=Math.sqrt(f-u),d=s-h,_=s+h;return _<0?null:d<0?this.at(_,a):this.at(d,a)}intersectsSphere(n){return n.radius<0?!1:this.distanceSqToPoint(n.center)<=n.radius*n.radius}distanceToPlane(n){const a=n.normal.dot(this.direction);if(a===0)return n.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(n.normal)+n.constant)/a;return s>=0?s:null}intersectPlane(n,a){const s=this.distanceToPlane(n);return s===null?null:this.at(s,a)}intersectsPlane(n){const a=n.distanceToPoint(this.origin);return a===0||n.normal.dot(this.direction)*a<0}intersectBox(n,a){let s,u,f,h,d,_;const g=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,x=this.origin;return g>=0?(s=(n.min.x-x.x)*g,u=(n.max.x-x.x)*g):(s=(n.max.x-x.x)*g,u=(n.min.x-x.x)*g),v>=0?(f=(n.min.y-x.y)*v,h=(n.max.y-x.y)*v):(f=(n.max.y-x.y)*v,h=(n.min.y-x.y)*v),s>h||f>u||((f>s||isNaN(s))&&(s=f),(h<u||isNaN(u))&&(u=h),m>=0?(d=(n.min.z-x.z)*m,_=(n.max.z-x.z)*m):(d=(n.max.z-x.z)*m,_=(n.min.z-x.z)*m),s>_||d>u)||((d>s||s!==s)&&(s=d),(_<u||u!==u)&&(u=_),u<0)?null:this.at(s>=0?s:u,a)}intersectsBox(n){return this.intersectBox(n,ca)!==null}intersectTriangle(n,a,s,u,f){sd.subVectors(a,n),Hu.subVectors(s,n),od.crossVectors(sd,Hu);let h=this.direction.dot(od),d;if(h>0){if(u)return null;d=1}else if(h<0)d=-1,h=-h;else return null;Ja.subVectors(this.origin,n);const _=d*this.direction.dot(Hu.crossVectors(Ja,Hu));if(_<0)return null;const g=d*this.direction.dot(sd.cross(Ja));if(g<0||_+g>h)return null;const v=-d*Ja.dot(od);return v<0?null:this.at(v/h,f)}applyMatrix4(n){return this.origin.applyMatrix4(n),this.direction.transformDirection(n),this}equals(n){return n.origin.equals(this.origin)&&n.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class hn{constructor(n,a,s,u,f,h,d,_,g,v,m,x,M,A,C,y){hn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,h,d,_,g,v,m,x,M,A,C,y)}set(n,a,s,u,f,h,d,_,g,v,m,x,M,A,C,y){const S=this.elements;return S[0]=n,S[4]=a,S[8]=s,S[12]=u,S[1]=f,S[5]=h,S[9]=d,S[13]=_,S[2]=g,S[6]=v,S[10]=m,S[14]=x,S[3]=M,S[7]=A,S[11]=C,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new hn().fromArray(this.elements)}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],a[9]=s[9],a[10]=s[10],a[11]=s[11],a[12]=s[12],a[13]=s[13],a[14]=s[14],a[15]=s[15],this}copyPosition(n){const a=this.elements,s=n.elements;return a[12]=s[12],a[13]=s[13],a[14]=s[14],this}setFromMatrix3(n){const a=n.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(n,a,s){return n.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(n,a,s){return this.set(n.x,a.x,s.x,0,n.y,a.y,s.y,0,n.z,a.z,s.z,0,0,0,0,1),this}extractRotation(n){const a=this.elements,s=n.elements,u=1/Is.setFromMatrixColumn(n,0).length(),f=1/Is.setFromMatrixColumn(n,1).length(),h=1/Is.setFromMatrixColumn(n,2).length();return a[0]=s[0]*u,a[1]=s[1]*u,a[2]=s[2]*u,a[3]=0,a[4]=s[4]*f,a[5]=s[5]*f,a[6]=s[6]*f,a[7]=0,a[8]=s[8]*h,a[9]=s[9]*h,a[10]=s[10]*h,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(n){const a=this.elements,s=n.x,u=n.y,f=n.z,h=Math.cos(s),d=Math.sin(s),_=Math.cos(u),g=Math.sin(u),v=Math.cos(f),m=Math.sin(f);if(n.order==="XYZ"){const x=h*v,M=h*m,A=d*v,C=d*m;a[0]=_*v,a[4]=-_*m,a[8]=g,a[1]=M+A*g,a[5]=x-C*g,a[9]=-d*_,a[2]=C-x*g,a[6]=A+M*g,a[10]=h*_}else if(n.order==="YXZ"){const x=_*v,M=_*m,A=g*v,C=g*m;a[0]=x+C*d,a[4]=A*d-M,a[8]=h*g,a[1]=h*m,a[5]=h*v,a[9]=-d,a[2]=M*d-A,a[6]=C+x*d,a[10]=h*_}else if(n.order==="ZXY"){const x=_*v,M=_*m,A=g*v,C=g*m;a[0]=x-C*d,a[4]=-h*m,a[8]=A+M*d,a[1]=M+A*d,a[5]=h*v,a[9]=C-x*d,a[2]=-h*g,a[6]=d,a[10]=h*_}else if(n.order==="ZYX"){const x=h*v,M=h*m,A=d*v,C=d*m;a[0]=_*v,a[4]=A*g-M,a[8]=x*g+C,a[1]=_*m,a[5]=C*g+x,a[9]=M*g-A,a[2]=-g,a[6]=d*_,a[10]=h*_}else if(n.order==="YZX"){const x=h*_,M=h*g,A=d*_,C=d*g;a[0]=_*v,a[4]=C-x*m,a[8]=A*m+M,a[1]=m,a[5]=h*v,a[9]=-d*v,a[2]=-g*v,a[6]=M*m+A,a[10]=x-C*m}else if(n.order==="XZY"){const x=h*_,M=h*g,A=d*_,C=d*g;a[0]=_*v,a[4]=-m,a[8]=g*v,a[1]=x*m+C,a[5]=h*v,a[9]=M*m-A,a[2]=A*m-M,a[6]=d*v,a[10]=C*m+x}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(n){return this.compose(hE,n,dE)}lookAt(n,a,s){const u=this.elements;return ai.subVectors(n,a),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),$a.crossVectors(s,ai),$a.lengthSq()===0&&(Math.abs(s.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),$a.crossVectors(s,ai)),$a.normalize(),Gu.crossVectors(ai,$a),u[0]=$a.x,u[4]=Gu.x,u[8]=ai.x,u[1]=$a.y,u[5]=Gu.y,u[9]=ai.y,u[2]=$a.z,u[6]=Gu.z,u[10]=ai.z,this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,h=s[0],d=s[4],_=s[8],g=s[12],v=s[1],m=s[5],x=s[9],M=s[13],A=s[2],C=s[6],y=s[10],S=s[14],B=s[3],P=s[7],R=s[11],F=s[15],I=u[0],O=u[4],k=u[8],D=u[12],w=u[1],V=u[5],it=u[9],ut=u[13],gt=u[2],lt=u[6],W=u[10],at=u[14],Z=u[3],_t=u[7],St=u[11],Ht=u[15];return f[0]=h*I+d*w+_*gt+g*Z,f[4]=h*O+d*V+_*lt+g*_t,f[8]=h*k+d*it+_*W+g*St,f[12]=h*D+d*ut+_*at+g*Ht,f[1]=v*I+m*w+x*gt+M*Z,f[5]=v*O+m*V+x*lt+M*_t,f[9]=v*k+m*it+x*W+M*St,f[13]=v*D+m*ut+x*at+M*Ht,f[2]=A*I+C*w+y*gt+S*Z,f[6]=A*O+C*V+y*lt+S*_t,f[10]=A*k+C*it+y*W+S*St,f[14]=A*D+C*ut+y*at+S*Ht,f[3]=B*I+P*w+R*gt+F*Z,f[7]=B*O+P*V+R*lt+F*_t,f[11]=B*k+P*it+R*W+F*St,f[15]=B*D+P*ut+R*at+F*Ht,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[4]*=n,a[8]*=n,a[12]*=n,a[1]*=n,a[5]*=n,a[9]*=n,a[13]*=n,a[2]*=n,a[6]*=n,a[10]*=n,a[14]*=n,a[3]*=n,a[7]*=n,a[11]*=n,a[15]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[4],u=n[8],f=n[12],h=n[1],d=n[5],_=n[9],g=n[13],v=n[2],m=n[6],x=n[10],M=n[14],A=n[3],C=n[7],y=n[11],S=n[15];return A*(+f*_*m-u*g*m-f*d*x+s*g*x+u*d*M-s*_*M)+C*(+a*_*M-a*g*x+f*h*x-u*h*M+u*g*v-f*_*v)+y*(+a*g*m-a*d*M-f*h*m+s*h*M+f*d*v-s*g*v)+S*(-u*d*v-a*_*m+a*d*x+u*h*m-s*h*x+s*_*v)}transpose(){const n=this.elements;let a;return a=n[1],n[1]=n[4],n[4]=a,a=n[2],n[2]=n[8],n[8]=a,a=n[6],n[6]=n[9],n[9]=a,a=n[3],n[3]=n[12],n[12]=a,a=n[7],n[7]=n[13],n[13]=a,a=n[11],n[11]=n[14],n[14]=a,this}setPosition(n,a,s){const u=this.elements;return n.isVector3?(u[12]=n.x,u[13]=n.y,u[14]=n.z):(u[12]=n,u[13]=a,u[14]=s),this}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],h=n[4],d=n[5],_=n[6],g=n[7],v=n[8],m=n[9],x=n[10],M=n[11],A=n[12],C=n[13],y=n[14],S=n[15],B=m*y*g-C*x*g+C*_*M-d*y*M-m*_*S+d*x*S,P=A*x*g-v*y*g-A*_*M+h*y*M+v*_*S-h*x*S,R=v*C*g-A*m*g+A*d*M-h*C*M-v*d*S+h*m*S,F=A*m*_-v*C*_-A*d*x+h*C*x+v*d*y-h*m*y,I=a*B+s*P+u*R+f*F;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/I;return n[0]=B*O,n[1]=(C*x*f-m*y*f-C*u*M+s*y*M+m*u*S-s*x*S)*O,n[2]=(d*y*f-C*_*f+C*u*g-s*y*g-d*u*S+s*_*S)*O,n[3]=(m*_*f-d*x*f-m*u*g+s*x*g+d*u*M-s*_*M)*O,n[4]=P*O,n[5]=(v*y*f-A*x*f+A*u*M-a*y*M-v*u*S+a*x*S)*O,n[6]=(A*_*f-h*y*f-A*u*g+a*y*g+h*u*S-a*_*S)*O,n[7]=(h*x*f-v*_*f+v*u*g-a*x*g-h*u*M+a*_*M)*O,n[8]=R*O,n[9]=(A*m*f-v*C*f-A*s*M+a*C*M+v*s*S-a*m*S)*O,n[10]=(h*C*f-A*d*f+A*s*g-a*C*g-h*s*S+a*d*S)*O,n[11]=(v*d*f-h*m*f-v*s*g+a*m*g+h*s*M-a*d*M)*O,n[12]=F*O,n[13]=(v*C*u-A*m*u+A*s*x-a*C*x-v*s*y+a*m*y)*O,n[14]=(A*d*u-h*C*u-A*s*_+a*C*_+h*s*y-a*d*y)*O,n[15]=(h*m*u-v*d*u+v*s*_-a*m*_-h*s*x+a*d*x)*O,this}scale(n){const a=this.elements,s=n.x,u=n.y,f=n.z;return a[0]*=s,a[4]*=u,a[8]*=f,a[1]*=s,a[5]*=u,a[9]*=f,a[2]*=s,a[6]*=u,a[10]*=f,a[3]*=s,a[7]*=u,a[11]*=f,this}getMaxScaleOnAxis(){const n=this.elements,a=n[0]*n[0]+n[1]*n[1]+n[2]*n[2],s=n[4]*n[4]+n[5]*n[5]+n[6]*n[6],u=n[8]*n[8]+n[9]*n[9]+n[10]*n[10];return Math.sqrt(Math.max(a,s,u))}makeTranslation(n,a,s){return n.isVector3?this.set(1,0,0,n.x,0,1,0,n.y,0,0,1,n.z,0,0,0,1):this.set(1,0,0,n,0,1,0,a,0,0,1,s,0,0,0,1),this}makeRotationX(n){const a=Math.cos(n),s=Math.sin(n);return this.set(1,0,0,0,0,a,-s,0,0,s,a,0,0,0,0,1),this}makeRotationY(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,0,s,0,0,1,0,0,-s,0,a,0,0,0,0,1),this}makeRotationZ(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,0,s,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(n,a){const s=Math.cos(a),u=Math.sin(a),f=1-s,h=n.x,d=n.y,_=n.z,g=f*h,v=f*d;return this.set(g*h+s,g*d-u*_,g*_+u*d,0,g*d+u*_,v*d+s,v*_-u*h,0,g*_-u*d,v*_+u*h,f*_*_+s,0,0,0,0,1),this}makeScale(n,a,s){return this.set(n,0,0,0,0,a,0,0,0,0,s,0,0,0,0,1),this}makeShear(n,a,s,u,f,h){return this.set(1,s,f,0,n,1,h,0,a,u,1,0,0,0,0,1),this}compose(n,a,s){const u=this.elements,f=a._x,h=a._y,d=a._z,_=a._w,g=f+f,v=h+h,m=d+d,x=f*g,M=f*v,A=f*m,C=h*v,y=h*m,S=d*m,B=_*g,P=_*v,R=_*m,F=s.x,I=s.y,O=s.z;return u[0]=(1-(C+S))*F,u[1]=(M+R)*F,u[2]=(A-P)*F,u[3]=0,u[4]=(M-R)*I,u[5]=(1-(x+S))*I,u[6]=(y+B)*I,u[7]=0,u[8]=(A+P)*O,u[9]=(y-B)*O,u[10]=(1-(x+C))*O,u[11]=0,u[12]=n.x,u[13]=n.y,u[14]=n.z,u[15]=1,this}decompose(n,a,s){const u=this.elements;let f=Is.set(u[0],u[1],u[2]).length();const h=Is.set(u[4],u[5],u[6]).length(),d=Is.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),n.x=u[12],n.y=u[13],n.z=u[14],bi.copy(this);const g=1/f,v=1/h,m=1/d;return bi.elements[0]*=g,bi.elements[1]*=g,bi.elements[2]*=g,bi.elements[4]*=v,bi.elements[5]*=v,bi.elements[6]*=v,bi.elements[8]*=m,bi.elements[9]*=m,bi.elements[10]*=m,a.setFromRotationMatrix(bi),s.x=f,s.y=h,s.z=d,this}makePerspective(n,a,s,u,f,h,d=Yi,_=!1){const g=this.elements,v=2*f/(a-n),m=2*f/(s-u),x=(a+n)/(a-n),M=(s+u)/(s-u);let A,C;if(_)A=f/(h-f),C=h*f/(h-f);else if(d===Yi)A=-(h+f)/(h-f),C=-2*h*f/(h-f);else if(d===fc)A=-h/(h-f),C=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return g[0]=v,g[4]=0,g[8]=x,g[12]=0,g[1]=0,g[5]=m,g[9]=M,g[13]=0,g[2]=0,g[6]=0,g[10]=A,g[14]=C,g[3]=0,g[7]=0,g[11]=-1,g[15]=0,this}makeOrthographic(n,a,s,u,f,h,d=Yi,_=!1){const g=this.elements,v=2/(a-n),m=2/(s-u),x=-(a+n)/(a-n),M=-(s+u)/(s-u);let A,C;if(_)A=1/(h-f),C=h/(h-f);else if(d===Yi)A=-2/(h-f),C=-(h+f)/(h-f);else if(d===fc)A=-1/(h-f),C=-f/(h-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return g[0]=v,g[4]=0,g[8]=0,g[12]=x,g[1]=0,g[5]=m,g[9]=0,g[13]=M,g[2]=0,g[6]=0,g[10]=A,g[14]=C,g[3]=0,g[7]=0,g[11]=0,g[15]=1,this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<16;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<16;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n[a+9]=s[9],n[a+10]=s[10],n[a+11]=s[11],n[a+12]=s[12],n[a+13]=s[13],n[a+14]=s[14],n[a+15]=s[15],n}}const Is=new ot,bi=new hn,hE=new ot(0,0,0),dE=new ot(1,1,1),$a=new ot,Gu=new ot,ai=new ot,n0=new hn,i0=new ll;class xa{constructor(n=0,a=0,s=0,u=xa.DEFAULT_ORDER){this.isEuler=!0,this._x=n,this._y=a,this._z=s,this._order=u}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get order(){return this._order}set order(n){this._order=n,this._onChangeCallback()}set(n,a,s,u=this._order){return this._x=n,this._y=a,this._z=s,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(n){return this._x=n._x,this._y=n._y,this._z=n._z,this._order=n._order,this._onChangeCallback(),this}setFromRotationMatrix(n,a=this._order,s=!0){const u=n.elements,f=u[0],h=u[4],d=u[8],_=u[1],g=u[5],v=u[9],m=u[2],x=u[6],M=u[10];switch(a){case"XYZ":this._y=Math.asin(Ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(x,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(_,g)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-m,M),this._z=Math.atan2(-h,g)):(this._y=0,this._z=Math.atan2(_,f));break;case"ZYX":this._y=Math.asin(-Ee(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(_,f)):(this._x=0,this._z=Math.atan2(-h,g));break;case"YZX":this._z=Math.asin(Ee(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(-v,g),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,g),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,s===!0&&this._onChangeCallback(),this}setFromQuaternion(n,a,s){return n0.makeRotationFromQuaternion(n),this.setFromRotationMatrix(n0,a,s)}setFromVector3(n,a=this._order){return this.set(n.x,n.y,n.z,a)}reorder(n){return i0.setFromEuler(this),this.setFromQuaternion(i0,n)}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._order===this._order}fromArray(n){return this._x=n[0],this._y=n[1],this._z=n[2],n[3]!==void 0&&(this._order=n[3]),this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._order,n}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xa.DEFAULT_ORDER="XYZ";class rS{constructor(){this.mask=1}set(n){this.mask=(1<<n|0)>>>0}enable(n){this.mask|=1<<n|0}enableAll(){this.mask=-1}toggle(n){this.mask^=1<<n|0}disable(n){this.mask&=~(1<<n|0)}disableAll(){this.mask=0}test(n){return(this.mask&n.mask)!==0}isEnabled(n){return(this.mask&(1<<n|0))!==0}}let pE=0;const a0=new ot,Bs=new ll,fa=new hn,Vu=new ot,Jo=new ot,mE=new ot,gE=new ll,r0=new ot(1,0,0),s0=new ot(0,1,0),o0=new ot(0,0,1),l0={type:"added"},_E={type:"removed"},Fs={type:"childadded",child:null},ld={type:"childremoved",child:null};class jn extends to{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pE++}),this.uuid=ol(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jn.DEFAULT_UP.clone();const n=new ot,a=new xa,s=new ll,u=new ot(1,1,1);function f(){s.setFromEuler(a,!1)}function h(){a.setFromQuaternion(s,void 0,!1)}a._onChange(f),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:n},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new hn},normalMatrix:{value:new de}}),this.matrix=new hn,this.matrixWorld=new hn,this.matrixAutoUpdate=jn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(n){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(n),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(n){return this.quaternion.premultiply(n),this}setRotationFromAxisAngle(n,a){this.quaternion.setFromAxisAngle(n,a)}setRotationFromEuler(n){this.quaternion.setFromEuler(n,!0)}setRotationFromMatrix(n){this.quaternion.setFromRotationMatrix(n)}setRotationFromQuaternion(n){this.quaternion.copy(n)}rotateOnAxis(n,a){return Bs.setFromAxisAngle(n,a),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(n,a){return Bs.setFromAxisAngle(n,a),this.quaternion.premultiply(Bs),this}rotateX(n){return this.rotateOnAxis(r0,n)}rotateY(n){return this.rotateOnAxis(s0,n)}rotateZ(n){return this.rotateOnAxis(o0,n)}translateOnAxis(n,a){return a0.copy(n).applyQuaternion(this.quaternion),this.position.add(a0.multiplyScalar(a)),this}translateX(n){return this.translateOnAxis(r0,n)}translateY(n){return this.translateOnAxis(s0,n)}translateZ(n){return this.translateOnAxis(o0,n)}localToWorld(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(this.matrixWorld)}worldToLocal(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(fa.copy(this.matrixWorld).invert())}lookAt(n,a,s){n.isVector3?Vu.copy(n):Vu.set(n,a,s);const u=this.parent;this.updateWorldMatrix(!0,!1),Jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fa.lookAt(Jo,Vu,this.up):fa.lookAt(Vu,Jo,this.up),this.quaternion.setFromRotationMatrix(fa),u&&(fa.extractRotation(u.matrixWorld),Bs.setFromRotationMatrix(fa),this.quaternion.premultiply(Bs.invert()))}add(n){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return n===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",n),this):(n&&n.isObject3D?(n.removeFromParent(),n.parent=this,this.children.push(n),n.dispatchEvent(l0),Fs.child=n,this.dispatchEvent(Fs),Fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",n),this)}remove(n){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const a=this.children.indexOf(n);return a!==-1&&(n.parent=null,this.children.splice(a,1),n.dispatchEvent(_E),ld.child=n,this.dispatchEvent(ld),ld.child=null),this}removeFromParent(){const n=this.parent;return n!==null&&n.remove(this),this}clear(){return this.remove(...this.children)}attach(n){return this.updateWorldMatrix(!0,!1),fa.copy(this.matrixWorld).invert(),n.parent!==null&&(n.parent.updateWorldMatrix(!0,!1),fa.multiply(n.parent.matrixWorld)),n.applyMatrix4(fa),n.removeFromParent(),n.parent=this,this.children.push(n),n.updateWorldMatrix(!1,!0),n.dispatchEvent(l0),Fs.child=n,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(n){return this.getObjectByProperty("id",n)}getObjectByName(n){return this.getObjectByProperty("name",n)}getObjectByProperty(n,a){if(this[n]===a)return this;for(let s=0,u=this.children.length;s<u;s++){const h=this.children[s].getObjectByProperty(n,a);if(h!==void 0)return h}}getObjectsByProperty(n,a,s=[]){this[n]===a&&s.push(this);const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].getObjectsByProperty(n,a,s);return s}getWorldPosition(n){return this.updateWorldMatrix(!0,!1),n.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,n,mE),n}getWorldScale(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,gE,n),n}getWorldDirection(n){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return n.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(n){n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverse(n)}traverseVisible(n){if(this.visible===!1)return;n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverseVisible(n)}traverseAncestors(n){const a=this.parent;a!==null&&(n(a),a.traverseAncestors(n))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(n){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].updateMatrixWorld(n)}updateWorldMatrix(n,a){const s=this.parent;if(n===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(n){const a=n===void 0||typeof n=="string",s={};a&&(n={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(d=>({...d})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(n),u.indirectTexture=this._indirectTexture.toJSON(n),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(n)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(d,_){return d[_.uuid]===void 0&&(d[_.uuid]=_.toJSON(n)),_.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(n).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(n).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(n.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const _=d.shapes;if(Array.isArray(_))for(let g=0,v=_.length;g<v;g++){const m=_[g];f(n.shapes,m)}else f(n.shapes,_)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(n.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let _=0,g=this.material.length;_<g;_++)d.push(f(n.materials,this.material[_]));u.material=d}else u.material=f(n.materials,this.material);if(this.children.length>0){u.children=[];for(let d=0;d<this.children.length;d++)u.children.push(this.children[d].toJSON(n).object)}if(this.animations.length>0){u.animations=[];for(let d=0;d<this.animations.length;d++){const _=this.animations[d];u.animations.push(f(n.animations,_))}}if(a){const d=h(n.geometries),_=h(n.materials),g=h(n.textures),v=h(n.images),m=h(n.shapes),x=h(n.skeletons),M=h(n.animations),A=h(n.nodes);d.length>0&&(s.geometries=d),_.length>0&&(s.materials=_),g.length>0&&(s.textures=g),v.length>0&&(s.images=v),m.length>0&&(s.shapes=m),x.length>0&&(s.skeletons=x),M.length>0&&(s.animations=M),A.length>0&&(s.nodes=A)}return s.object=u,s;function h(d){const _=[];for(const g in d){const v=d[g];delete v.metadata,_.push(v)}return _}}clone(n){return new this.constructor().copy(this,n)}copy(n,a=!0){if(this.name=n.name,this.up.copy(n.up),this.position.copy(n.position),this.rotation.order=n.rotation.order,this.quaternion.copy(n.quaternion),this.scale.copy(n.scale),this.matrix.copy(n.matrix),this.matrixWorld.copy(n.matrixWorld),this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrixWorldAutoUpdate=n.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=n.matrixWorldNeedsUpdate,this.layers.mask=n.layers.mask,this.visible=n.visible,this.castShadow=n.castShadow,this.receiveShadow=n.receiveShadow,this.frustumCulled=n.frustumCulled,this.renderOrder=n.renderOrder,this.animations=n.animations.slice(),this.userData=JSON.parse(JSON.stringify(n.userData)),a===!0)for(let s=0;s<n.children.length;s++){const u=n.children[s];this.add(u.clone())}return this}}jn.DEFAULT_UP=new ot(0,1,0);jn.DEFAULT_MATRIX_AUTO_UPDATE=!0;jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ri=new ot,ha=new ot,ud=new ot,da=new ot,Hs=new ot,Gs=new ot,u0=new ot,cd=new ot,fd=new ot,hd=new ot,dd=new rn,pd=new rn,md=new rn;class Ci{constructor(n=new ot,a=new ot,s=new ot){this.a=n,this.b=a,this.c=s}static getNormal(n,a,s,u){u.subVectors(s,a),Ri.subVectors(n,a),u.cross(Ri);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(n,a,s,u,f){Ri.subVectors(u,a),ha.subVectors(s,a),ud.subVectors(n,a);const h=Ri.dot(Ri),d=Ri.dot(ha),_=Ri.dot(ud),g=ha.dot(ha),v=ha.dot(ud),m=h*g-d*d;if(m===0)return f.set(0,0,0),null;const x=1/m,M=(g*_-d*v)*x,A=(h*v-d*_)*x;return f.set(1-M-A,A,M)}static containsPoint(n,a,s,u){return this.getBarycoord(n,a,s,u,da)===null?!1:da.x>=0&&da.y>=0&&da.x+da.y<=1}static getInterpolation(n,a,s,u,f,h,d,_){return this.getBarycoord(n,a,s,u,da)===null?(_.x=0,_.y=0,"z"in _&&(_.z=0),"w"in _&&(_.w=0),null):(_.setScalar(0),_.addScaledVector(f,da.x),_.addScaledVector(h,da.y),_.addScaledVector(d,da.z),_)}static getInterpolatedAttribute(n,a,s,u,f,h){return dd.setScalar(0),pd.setScalar(0),md.setScalar(0),dd.fromBufferAttribute(n,a),pd.fromBufferAttribute(n,s),md.fromBufferAttribute(n,u),h.setScalar(0),h.addScaledVector(dd,f.x),h.addScaledVector(pd,f.y),h.addScaledVector(md,f.z),h}static isFrontFacing(n,a,s,u){return Ri.subVectors(s,a),ha.subVectors(n,a),Ri.cross(ha).dot(u)<0}set(n,a,s){return this.a.copy(n),this.b.copy(a),this.c.copy(s),this}setFromPointsAndIndices(n,a,s,u){return this.a.copy(n[a]),this.b.copy(n[s]),this.c.copy(n[u]),this}setFromAttributeAndIndices(n,a,s,u){return this.a.fromBufferAttribute(n,a),this.b.fromBufferAttribute(n,s),this.c.fromBufferAttribute(n,u),this}clone(){return new this.constructor().copy(this)}copy(n){return this.a.copy(n.a),this.b.copy(n.b),this.c.copy(n.c),this}getArea(){return Ri.subVectors(this.c,this.b),ha.subVectors(this.a,this.b),Ri.cross(ha).length()*.5}getMidpoint(n){return n.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(n){return Ci.getNormal(this.a,this.b,this.c,n)}getPlane(n){return n.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(n,a){return Ci.getBarycoord(n,this.a,this.b,this.c,a)}getInterpolation(n,a,s,u,f){return Ci.getInterpolation(n,this.a,this.b,this.c,a,s,u,f)}containsPoint(n){return Ci.containsPoint(n,this.a,this.b,this.c)}isFrontFacing(n){return Ci.isFrontFacing(this.a,this.b,this.c,n)}intersectsBox(n){return n.intersectsTriangle(this)}closestPointToPoint(n,a){const s=this.a,u=this.b,f=this.c;let h,d;Hs.subVectors(u,s),Gs.subVectors(f,s),cd.subVectors(n,s);const _=Hs.dot(cd),g=Gs.dot(cd);if(_<=0&&g<=0)return a.copy(s);fd.subVectors(n,u);const v=Hs.dot(fd),m=Gs.dot(fd);if(v>=0&&m<=v)return a.copy(u);const x=_*m-v*g;if(x<=0&&_>=0&&v<=0)return h=_/(_-v),a.copy(s).addScaledVector(Hs,h);hd.subVectors(n,f);const M=Hs.dot(hd),A=Gs.dot(hd);if(A>=0&&M<=A)return a.copy(f);const C=M*g-_*A;if(C<=0&&g>=0&&A<=0)return d=g/(g-A),a.copy(s).addScaledVector(Gs,d);const y=v*A-M*m;if(y<=0&&m-v>=0&&M-A>=0)return u0.subVectors(f,u),d=(m-v)/(m-v+(M-A)),a.copy(u).addScaledVector(u0,d);const S=1/(y+C+x);return h=C*S,d=x*S,a.copy(s).addScaledVector(Hs,h).addScaledVector(Gs,d)}equals(n){return n.a.equals(this.a)&&n.b.equals(this.b)&&n.c.equals(this.c)}}const sS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},tr={h:0,s:0,l:0},Xu={h:0,s:0,l:0};function gd(o,n,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(n-o)*6*a:a<1/2?n:a<2/3?o+(n-o)*6*(2/3-a):o}class Be{constructor(n,a,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(n,a,s)}set(n,a,s){if(a===void 0&&s===void 0){const u=n;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(n,a,s);return this}setScalar(n){return this.r=n,this.g=n,this.b=n,this}setHex(n,a=_i){return n=Math.floor(n),this.r=(n>>16&255)/255,this.g=(n>>8&255)/255,this.b=(n&255)/255,we.colorSpaceToWorking(this,a),this}setRGB(n,a,s,u=we.workingColorSpace){return this.r=n,this.g=a,this.b=s,we.colorSpaceToWorking(this,u),this}setHSL(n,a,s,u=we.workingColorSpace){if(n=nE(n,1),a=Ee(a,0,1),s=Ee(s,0,1),a===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+a):s+a-s*a,h=2*s-f;this.r=gd(h,f,n+1/3),this.g=gd(h,f,n),this.b=gd(h,f,n-1/3)}return we.colorSpaceToWorking(this,u),this}setStyle(n,a=_i){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+n+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(n)){let f;const h=u[1],d=u[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+n)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(n)){const f=u[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(h===6)return this.setHex(parseInt(f,16),a);console.warn("THREE.Color: Invalid hex color "+n)}else if(n&&n.length>0)return this.setColorName(n,a);return this}setColorName(n,a=_i){const s=sS[n.toLowerCase()];return s!==void 0?this.setHex(s,a):console.warn("THREE.Color: Unknown color "+n),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(n){return this.r=n.r,this.g=n.g,this.b=n.b,this}copySRGBToLinear(n){return this.r=va(n.r),this.g=va(n.g),this.b=va(n.b),this}copyLinearToSRGB(n){return this.r=js(n.r),this.g=js(n.g),this.b=js(n.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(n=_i){return we.workingToColorSpace(Nn.copy(this),n),Math.round(Ee(Nn.r*255,0,255))*65536+Math.round(Ee(Nn.g*255,0,255))*256+Math.round(Ee(Nn.b*255,0,255))}getHexString(n=_i){return("000000"+this.getHex(n).toString(16)).slice(-6)}getHSL(n,a=we.workingColorSpace){we.workingToColorSpace(Nn.copy(this),a);const s=Nn.r,u=Nn.g,f=Nn.b,h=Math.max(s,u,f),d=Math.min(s,u,f);let _,g;const v=(d+h)/2;if(d===h)_=0,g=0;else{const m=h-d;switch(g=v<=.5?m/(h+d):m/(2-h-d),h){case s:_=(u-f)/m+(u<f?6:0);break;case u:_=(f-s)/m+2;break;case f:_=(s-u)/m+4;break}_/=6}return n.h=_,n.s=g,n.l=v,n}getRGB(n,a=we.workingColorSpace){return we.workingToColorSpace(Nn.copy(this),a),n.r=Nn.r,n.g=Nn.g,n.b=Nn.b,n}getStyle(n=_i){we.workingToColorSpace(Nn.copy(this),n);const a=Nn.r,s=Nn.g,u=Nn.b;return n!==_i?`color(${n} ${a.toFixed(3)} ${s.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(s*255)},${Math.round(u*255)})`}offsetHSL(n,a,s){return this.getHSL(tr),this.setHSL(tr.h+n,tr.s+a,tr.l+s)}add(n){return this.r+=n.r,this.g+=n.g,this.b+=n.b,this}addColors(n,a){return this.r=n.r+a.r,this.g=n.g+a.g,this.b=n.b+a.b,this}addScalar(n){return this.r+=n,this.g+=n,this.b+=n,this}sub(n){return this.r=Math.max(0,this.r-n.r),this.g=Math.max(0,this.g-n.g),this.b=Math.max(0,this.b-n.b),this}multiply(n){return this.r*=n.r,this.g*=n.g,this.b*=n.b,this}multiplyScalar(n){return this.r*=n,this.g*=n,this.b*=n,this}lerp(n,a){return this.r+=(n.r-this.r)*a,this.g+=(n.g-this.g)*a,this.b+=(n.b-this.b)*a,this}lerpColors(n,a,s){return this.r=n.r+(a.r-n.r)*s,this.g=n.g+(a.g-n.g)*s,this.b=n.b+(a.b-n.b)*s,this}lerpHSL(n,a){this.getHSL(tr),n.getHSL(Xu);const s=Jh(tr.h,Xu.h,a),u=Jh(tr.s,Xu.s,a),f=Jh(tr.l,Xu.l,a);return this.setHSL(s,u,f),this}setFromVector3(n){return this.r=n.x,this.g=n.y,this.b=n.z,this}applyMatrix3(n){const a=this.r,s=this.g,u=this.b,f=n.elements;return this.r=f[0]*a+f[3]*s+f[6]*u,this.g=f[1]*a+f[4]*s+f[7]*u,this.b=f[2]*a+f[5]*s+f[8]*u,this}equals(n){return n.r===this.r&&n.g===this.g&&n.b===this.b}fromArray(n,a=0){return this.r=n[a],this.g=n[a+1],this.b=n[a+2],this}toArray(n=[],a=0){return n[a]=this.r,n[a+1]=this.g,n[a+2]=this.b,n}fromBufferAttribute(n,a){return this.r=n.getX(a),this.g=n.getY(a),this.b=n.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nn=new Be;Be.NAMES=sS;let vE=0;class cl extends to{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vE++}),this.uuid=ol(),this.name="",this.type="Material",this.blending=Ws,this.side=rr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dd,this.blendDst=Ud,this.blendEquation=Fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(n){this._alphaTest>0!=n>0&&this.version++,this._alphaTest=n}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(n){if(n!==void 0)for(const a in n){const s=n[a];if(s===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(s):u&&u.isVector3&&s&&s.isVector3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";a&&(n={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(n).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(n).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(n).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(n).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(n).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(n).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(n).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(n).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(n).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(n).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(n).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(n).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(n).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(n).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(n).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(n).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(n).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(n).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(n).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(n).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(n).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(n).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(n).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(n).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(n).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(n).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Ws&&(s.blending=this.blending),this.side!==rr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Dd&&(s.blendSrc=this.blendSrc),this.blendDst!==Ud&&(s.blendDst=this.blendDst),this.blendEquation!==Fr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zv&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function u(f){const h=[];for(const d in f){const _=f[d];delete _.metadata,h.push(_)}return h}if(a){const f=u(n.textures),h=u(n.images);f.length>0&&(s.textures=f),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(n){this.name=n.name,this.blending=n.blending,this.side=n.side,this.vertexColors=n.vertexColors,this.opacity=n.opacity,this.transparent=n.transparent,this.blendSrc=n.blendSrc,this.blendDst=n.blendDst,this.blendEquation=n.blendEquation,this.blendSrcAlpha=n.blendSrcAlpha,this.blendDstAlpha=n.blendDstAlpha,this.blendEquationAlpha=n.blendEquationAlpha,this.blendColor.copy(n.blendColor),this.blendAlpha=n.blendAlpha,this.depthFunc=n.depthFunc,this.depthTest=n.depthTest,this.depthWrite=n.depthWrite,this.stencilWriteMask=n.stencilWriteMask,this.stencilFunc=n.stencilFunc,this.stencilRef=n.stencilRef,this.stencilFuncMask=n.stencilFuncMask,this.stencilFail=n.stencilFail,this.stencilZFail=n.stencilZFail,this.stencilZPass=n.stencilZPass,this.stencilWrite=n.stencilWrite;const a=n.clippingPlanes;let s=null;if(a!==null){const u=a.length;s=new Array(u);for(let f=0;f!==u;++f)s[f]=a[f].clone()}return this.clippingPlanes=s,this.clipIntersection=n.clipIntersection,this.clipShadows=n.clipShadows,this.shadowSide=n.shadowSide,this.colorWrite=n.colorWrite,this.precision=n.precision,this.polygonOffset=n.polygonOffset,this.polygonOffsetFactor=n.polygonOffsetFactor,this.polygonOffsetUnits=n.polygonOffsetUnits,this.dithering=n.dithering,this.alphaTest=n.alphaTest,this.alphaHash=n.alphaHash,this.alphaToCoverage=n.alphaToCoverage,this.premultipliedAlpha=n.premultipliedAlpha,this.forceSinglePass=n.forceSinglePass,this.visible=n.visible,this.toneMapped=n.toneMapped,this.userData=JSON.parse(JSON.stringify(n.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(n){n===!0&&this.version++}}class oS extends cl{constructor(n){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xa,this.combine=k0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.lightMap=n.lightMap,this.lightMapIntensity=n.lightMapIntensity,this.aoMap=n.aoMap,this.aoMapIntensity=n.aoMapIntensity,this.specularMap=n.specularMap,this.alphaMap=n.alphaMap,this.envMap=n.envMap,this.envMapRotation.copy(n.envMapRotation),this.combine=n.combine,this.reflectivity=n.reflectivity,this.refractionRatio=n.refractionRatio,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.wireframeLinecap=n.wireframeLinecap,this.wireframeLinejoin=n.wireframeLinejoin,this.fog=n.fog,this}}const fn=new ot,qu=new Xe;let SE=0;class Ui{constructor(n,a,s=!1){if(Array.isArray(n))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:SE++}),this.name="",this.array=n,this.itemSize=a,this.count=n!==void 0?n.length/a:0,this.normalized=s,this.usage=Kv,this.updateRanges=[],this.gpuType=ga,this.version=0}onUploadCallback(){}set needsUpdate(n){n===!0&&this.version++}setUsage(n){return this.usage=n,this}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(n){return this.name=n.name,this.array=new n.array.constructor(n.array),this.itemSize=n.itemSize,this.count=n.count,this.normalized=n.normalized,this.usage=n.usage,this.gpuType=n.gpuType,this}copyAt(n,a,s){n*=this.itemSize,s*=a.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[n+u]=a.array[s+u];return this}copyArray(n){return this.array.set(n),this}applyMatrix3(n){if(this.itemSize===2)for(let a=0,s=this.count;a<s;a++)qu.fromBufferAttribute(this,a),qu.applyMatrix3(n),this.setXY(a,qu.x,qu.y);else if(this.itemSize===3)for(let a=0,s=this.count;a<s;a++)fn.fromBufferAttribute(this,a),fn.applyMatrix3(n),this.setXYZ(a,fn.x,fn.y,fn.z);return this}applyMatrix4(n){for(let a=0,s=this.count;a<s;a++)fn.fromBufferAttribute(this,a),fn.applyMatrix4(n),this.setXYZ(a,fn.x,fn.y,fn.z);return this}applyNormalMatrix(n){for(let a=0,s=this.count;a<s;a++)fn.fromBufferAttribute(this,a),fn.applyNormalMatrix(n),this.setXYZ(a,fn.x,fn.y,fn.z);return this}transformDirection(n){for(let a=0,s=this.count;a<s;a++)fn.fromBufferAttribute(this,a),fn.transformDirection(n),this.setXYZ(a,fn.x,fn.y,fn.z);return this}set(n,a=0){return this.array.set(n,a),this}getComponent(n,a){let s=this.array[n*this.itemSize+a];return this.normalized&&(s=Zo(s,this.array)),s}setComponent(n,a,s){return this.normalized&&(s=kn(s,this.array)),this.array[n*this.itemSize+a]=s,this}getX(n){let a=this.array[n*this.itemSize];return this.normalized&&(a=Zo(a,this.array)),a}setX(n,a){return this.normalized&&(a=kn(a,this.array)),this.array[n*this.itemSize]=a,this}getY(n){let a=this.array[n*this.itemSize+1];return this.normalized&&(a=Zo(a,this.array)),a}setY(n,a){return this.normalized&&(a=kn(a,this.array)),this.array[n*this.itemSize+1]=a,this}getZ(n){let a=this.array[n*this.itemSize+2];return this.normalized&&(a=Zo(a,this.array)),a}setZ(n,a){return this.normalized&&(a=kn(a,this.array)),this.array[n*this.itemSize+2]=a,this}getW(n){let a=this.array[n*this.itemSize+3];return this.normalized&&(a=Zo(a,this.array)),a}setW(n,a){return this.normalized&&(a=kn(a,this.array)),this.array[n*this.itemSize+3]=a,this}setXY(n,a,s){return n*=this.itemSize,this.normalized&&(a=kn(a,this.array),s=kn(s,this.array)),this.array[n+0]=a,this.array[n+1]=s,this}setXYZ(n,a,s,u){return n*=this.itemSize,this.normalized&&(a=kn(a,this.array),s=kn(s,this.array),u=kn(u,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this}setXYZW(n,a,s,u,f){return n*=this.itemSize,this.normalized&&(a=kn(a,this.array),s=kn(s,this.array),u=kn(u,this.array),f=kn(f,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this.array[n+3]=f,this}onUpload(n){return this.onUploadCallback=n,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const n={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(n.name=this.name),this.usage!==Kv&&(n.usage=this.usage),n}}class lS extends Ui{constructor(n,a,s){super(new Uint16Array(n),a,s)}}class uS extends Ui{constructor(n,a,s){super(new Uint32Array(n),a,s)}}class Xr extends Ui{constructor(n,a,s){super(new Float32Array(n),a,s)}}let xE=0;const gi=new hn,_d=new jn,Vs=new ot,ri=new ul,$o=new ul,yn=new ot;class ya extends to{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xE++}),this.uuid=ol(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(n){return Array.isArray(n)?this.index=new(nS(n)?uS:lS)(n,1):this.index=n,this}setIndirect(n){return this.indirect=n,this}getIndirect(){return this.indirect}getAttribute(n){return this.attributes[n]}setAttribute(n,a){return this.attributes[n]=a,this}deleteAttribute(n){return delete this.attributes[n],this}hasAttribute(n){return this.attributes[n]!==void 0}addGroup(n,a,s=0){this.groups.push({start:n,count:a,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(n,a){this.drawRange.start=n,this.drawRange.count=a}applyMatrix4(n){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(n),a.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new de().getNormalMatrix(n);s.applyNormalMatrix(f),s.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(n),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(n){return gi.makeRotationFromQuaternion(n),this.applyMatrix4(gi),this}rotateX(n){return gi.makeRotationX(n),this.applyMatrix4(gi),this}rotateY(n){return gi.makeRotationY(n),this.applyMatrix4(gi),this}rotateZ(n){return gi.makeRotationZ(n),this.applyMatrix4(gi),this}translate(n,a,s){return gi.makeTranslation(n,a,s),this.applyMatrix4(gi),this}scale(n,a,s){return gi.makeScale(n,a,s),this.applyMatrix4(gi),this}lookAt(n){return _d.lookAt(n),_d.updateMatrix(),this.applyMatrix4(_d.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(n){const a=this.getAttribute("position");if(a===void 0){const s=[];for(let u=0,f=n.length;u<f;u++){const h=n[u];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Xr(s,3))}else{const s=Math.min(n.length,a.count);for(let u=0;u<s;u++){const f=n[u];a.setXYZ(u,f.x,f.y,f.z||0)}n.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ul);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ot(-1/0,-1/0,-1/0),new ot(1/0,1/0,1/0));return}if(n!==void 0){if(this.boundingBox.setFromBufferAttribute(n),a)for(let s=0,u=a.length;s<u;s++){const f=a[s];ri.setFromBufferAttribute(f),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pc);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ot,1/0);return}if(n){const s=this.boundingSphere.center;if(ri.setFromBufferAttribute(n),a)for(let f=0,h=a.length;f<h;f++){const d=a[f];$o.setFromBufferAttribute(d),this.morphTargetsRelative?(yn.addVectors(ri.min,$o.min),ri.expandByPoint(yn),yn.addVectors(ri.max,$o.max),ri.expandByPoint(yn)):(ri.expandByPoint($o.min),ri.expandByPoint($o.max))}ri.getCenter(s);let u=0;for(let f=0,h=n.count;f<h;f++)yn.fromBufferAttribute(n,f),u=Math.max(u,s.distanceToSquared(yn));if(a)for(let f=0,h=a.length;f<h;f++){const d=a[f],_=this.morphTargetsRelative;for(let g=0,v=d.count;g<v;g++)yn.fromBufferAttribute(d,g),_&&(Vs.fromBufferAttribute(n,g),yn.add(Vs)),u=Math.max(u,s.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const n=this.index,a=this.attributes;if(n===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=a.position,u=a.normal,f=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ui(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],_=[];for(let k=0;k<s.count;k++)d[k]=new ot,_[k]=new ot;const g=new ot,v=new ot,m=new ot,x=new Xe,M=new Xe,A=new Xe,C=new ot,y=new ot;function S(k,D,w){g.fromBufferAttribute(s,k),v.fromBufferAttribute(s,D),m.fromBufferAttribute(s,w),x.fromBufferAttribute(f,k),M.fromBufferAttribute(f,D),A.fromBufferAttribute(f,w),v.sub(g),m.sub(g),M.sub(x),A.sub(x);const V=1/(M.x*A.y-A.x*M.y);isFinite(V)&&(C.copy(v).multiplyScalar(A.y).addScaledVector(m,-M.y).multiplyScalar(V),y.copy(m).multiplyScalar(M.x).addScaledVector(v,-A.x).multiplyScalar(V),d[k].add(C),d[D].add(C),d[w].add(C),_[k].add(y),_[D].add(y),_[w].add(y))}let B=this.groups;B.length===0&&(B=[{start:0,count:n.count}]);for(let k=0,D=B.length;k<D;++k){const w=B[k],V=w.start,it=w.count;for(let ut=V,gt=V+it;ut<gt;ut+=3)S(n.getX(ut+0),n.getX(ut+1),n.getX(ut+2))}const P=new ot,R=new ot,F=new ot,I=new ot;function O(k){F.fromBufferAttribute(u,k),I.copy(F);const D=d[k];P.copy(D),P.sub(F.multiplyScalar(F.dot(D))).normalize(),R.crossVectors(I,D);const V=R.dot(_[k])<0?-1:1;h.setXYZW(k,P.x,P.y,P.z,V)}for(let k=0,D=B.length;k<D;++k){const w=B[k],V=w.start,it=w.count;for(let ut=V,gt=V+it;ut<gt;ut+=3)O(n.getX(ut+0)),O(n.getX(ut+1)),O(n.getX(ut+2))}}computeVertexNormals(){const n=this.index,a=this.getAttribute("position");if(a!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Ui(new Float32Array(a.count*3),3),this.setAttribute("normal",s);else for(let x=0,M=s.count;x<M;x++)s.setXYZ(x,0,0,0);const u=new ot,f=new ot,h=new ot,d=new ot,_=new ot,g=new ot,v=new ot,m=new ot;if(n)for(let x=0,M=n.count;x<M;x+=3){const A=n.getX(x+0),C=n.getX(x+1),y=n.getX(x+2);u.fromBufferAttribute(a,A),f.fromBufferAttribute(a,C),h.fromBufferAttribute(a,y),v.subVectors(h,f),m.subVectors(u,f),v.cross(m),d.fromBufferAttribute(s,A),_.fromBufferAttribute(s,C),g.fromBufferAttribute(s,y),d.add(v),_.add(v),g.add(v),s.setXYZ(A,d.x,d.y,d.z),s.setXYZ(C,_.x,_.y,_.z),s.setXYZ(y,g.x,g.y,g.z)}else for(let x=0,M=a.count;x<M;x+=3)u.fromBufferAttribute(a,x+0),f.fromBufferAttribute(a,x+1),h.fromBufferAttribute(a,x+2),v.subVectors(h,f),m.subVectors(u,f),v.cross(m),s.setXYZ(x+0,v.x,v.y,v.z),s.setXYZ(x+1,v.x,v.y,v.z),s.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const n=this.attributes.normal;for(let a=0,s=n.count;a<s;a++)yn.fromBufferAttribute(n,a),yn.normalize(),n.setXYZ(a,yn.x,yn.y,yn.z)}toNonIndexed(){function n(d,_){const g=d.array,v=d.itemSize,m=d.normalized,x=new g.constructor(_.length*v);let M=0,A=0;for(let C=0,y=_.length;C<y;C++){d.isInterleavedBufferAttribute?M=_[C]*d.data.stride+d.offset:M=_[C]*v;for(let S=0;S<v;S++)x[A++]=g[M++]}return new Ui(x,v,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new ya,s=this.index.array,u=this.attributes;for(const d in u){const _=u[d],g=n(_,s);a.setAttribute(d,g)}const f=this.morphAttributes;for(const d in f){const _=[],g=f[d];for(let v=0,m=g.length;v<m;v++){const x=g[v],M=n(x,s);_.push(M)}a.morphAttributes[d]=_}a.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,_=h.length;d<_;d++){const g=h[d];a.addGroup(g.start,g.count,g.materialIndex)}return a}toJSON(){const n={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),Object.keys(this.userData).length>0&&(n.userData=this.userData),this.parameters!==void 0){const _=this.parameters;for(const g in _)_[g]!==void 0&&(n[g]=_[g]);return n}n.data={attributes:{}};const a=this.index;a!==null&&(n.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const s=this.attributes;for(const _ in s){const g=s[_];n.data.attributes[_]=g.toJSON(n.data)}const u={};let f=!1;for(const _ in this.morphAttributes){const g=this.morphAttributes[_],v=[];for(let m=0,x=g.length;m<x;m++){const M=g[m];v.push(M.toJSON(n.data))}v.length>0&&(u[_]=v,f=!0)}f&&(n.data.morphAttributes=u,n.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(n.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(n.data.boundingSphere=d.toJSON()),n}clone(){return new this.constructor().copy(this)}copy(n){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=n.name;const s=n.index;s!==null&&this.setIndex(s.clone());const u=n.attributes;for(const g in u){const v=u[g];this.setAttribute(g,v.clone(a))}const f=n.morphAttributes;for(const g in f){const v=[],m=f[g];for(let x=0,M=m.length;x<M;x++)v.push(m[x].clone(a));this.morphAttributes[g]=v}this.morphTargetsRelative=n.morphTargetsRelative;const h=n.groups;for(let g=0,v=h.length;g<v;g++){const m=h[g];this.addGroup(m.start,m.count,m.materialIndex)}const d=n.boundingBox;d!==null&&(this.boundingBox=d.clone());const _=n.boundingSphere;return _!==null&&(this.boundingSphere=_.clone()),this.drawRange.start=n.drawRange.start,this.drawRange.count=n.drawRange.count,this.userData=n.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const c0=new hn,Lr=new aS,ku=new pc,f0=new ot,Yu=new ot,Wu=new ot,ju=new ot,vd=new ot,Zu=new ot,h0=new ot,Ku=new ot;class _a extends jn{constructor(n=new ya,a=new oS){super(),this.isMesh=!0,this.type="Mesh",this.geometry=n,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),n.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=n.morphTargetInfluences.slice()),n.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},n.morphTargetDictionary)),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const u=a[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(n,a){const s=this.geometry,u=s.attributes.position,f=s.morphAttributes.position,h=s.morphTargetsRelative;a.fromBufferAttribute(u,n);const d=this.morphTargetInfluences;if(f&&d){Zu.set(0,0,0);for(let _=0,g=f.length;_<g;_++){const v=d[_],m=f[_];v!==0&&(vd.fromBufferAttribute(m,n),h?Zu.addScaledVector(vd,v):Zu.addScaledVector(vd.sub(a),v))}a.add(Zu)}return a}raycast(n,a){const s=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),ku.copy(s.boundingSphere),ku.applyMatrix4(f),Lr.copy(n.ray).recast(n.near),!(ku.containsPoint(Lr.origin)===!1&&(Lr.intersectSphere(ku,f0)===null||Lr.origin.distanceToSquared(f0)>(n.far-n.near)**2))&&(c0.copy(f).invert(),Lr.copy(n.ray).applyMatrix4(c0),!(s.boundingBox!==null&&Lr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(n,a,Lr)))}_computeIntersections(n,a,s){let u;const f=this.geometry,h=this.material,d=f.index,_=f.attributes.position,g=f.attributes.uv,v=f.attributes.uv1,m=f.attributes.normal,x=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let A=0,C=x.length;A<C;A++){const y=x[A],S=h[y.materialIndex],B=Math.max(y.start,M.start),P=Math.min(d.count,Math.min(y.start+y.count,M.start+M.count));for(let R=B,F=P;R<F;R+=3){const I=d.getX(R),O=d.getX(R+1),k=d.getX(R+2);u=Qu(this,S,n,s,g,v,m,I,O,k),u&&(u.faceIndex=Math.floor(R/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const A=Math.max(0,M.start),C=Math.min(d.count,M.start+M.count);for(let y=A,S=C;y<S;y+=3){const B=d.getX(y),P=d.getX(y+1),R=d.getX(y+2);u=Qu(this,h,n,s,g,v,m,B,P,R),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}else if(_!==void 0)if(Array.isArray(h))for(let A=0,C=x.length;A<C;A++){const y=x[A],S=h[y.materialIndex],B=Math.max(y.start,M.start),P=Math.min(_.count,Math.min(y.start+y.count,M.start+M.count));for(let R=B,F=P;R<F;R+=3){const I=R,O=R+1,k=R+2;u=Qu(this,S,n,s,g,v,m,I,O,k),u&&(u.faceIndex=Math.floor(R/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const A=Math.max(0,M.start),C=Math.min(_.count,M.start+M.count);for(let y=A,S=C;y<S;y+=3){const B=y,P=y+1,R=y+2;u=Qu(this,h,n,s,g,v,m,B,P,R),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}}}function yE(o,n,a,s,u,f,h,d){let _;if(n.side===Yn?_=s.intersectTriangle(h,f,u,!0,d):_=s.intersectTriangle(u,f,h,n.side===rr,d),_===null)return null;Ku.copy(d),Ku.applyMatrix4(o.matrixWorld);const g=a.ray.origin.distanceTo(Ku);return g<a.near||g>a.far?null:{distance:g,point:Ku.clone(),object:o}}function Qu(o,n,a,s,u,f,h,d,_,g){o.getVertexPosition(d,Yu),o.getVertexPosition(_,Wu),o.getVertexPosition(g,ju);const v=yE(o,n,a,s,Yu,Wu,ju,h0);if(v){const m=new ot;Ci.getBarycoord(h0,Yu,Wu,ju,m),u&&(v.uv=Ci.getInterpolatedAttribute(u,d,_,g,m,new Xe)),f&&(v.uv1=Ci.getInterpolatedAttribute(f,d,_,g,m,new Xe)),h&&(v.normal=Ci.getInterpolatedAttribute(h,d,_,g,m,new ot),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const x={a:d,b:_,c:g,normal:new ot,materialIndex:0};Ci.getNormal(Yu,Wu,ju,x.normal),v.face=x,v.barycoord=m}return v}class fl extends ya{constructor(n=1,a=1,s=1,u=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:n,height:a,depth:s,widthSegments:u,heightSegments:f,depthSegments:h};const d=this;u=Math.floor(u),f=Math.floor(f),h=Math.floor(h);const _=[],g=[],v=[],m=[];let x=0,M=0;A("z","y","x",-1,-1,s,a,n,h,f,0),A("z","y","x",1,-1,s,a,-n,h,f,1),A("x","z","y",1,1,n,s,a,u,h,2),A("x","z","y",1,-1,n,s,-a,u,h,3),A("x","y","z",1,-1,n,a,s,u,f,4),A("x","y","z",-1,-1,n,a,-s,u,f,5),this.setIndex(_),this.setAttribute("position",new Xr(g,3)),this.setAttribute("normal",new Xr(v,3)),this.setAttribute("uv",new Xr(m,2));function A(C,y,S,B,P,R,F,I,O,k,D){const w=R/O,V=F/k,it=R/2,ut=F/2,gt=I/2,lt=O+1,W=k+1;let at=0,Z=0;const _t=new ot;for(let St=0;St<W;St++){const Ht=St*V-ut;for(let se=0;se<lt;se++){const Te=se*w-it;_t[C]=Te*B,_t[y]=Ht*P,_t[S]=gt,g.push(_t.x,_t.y,_t.z),_t[C]=0,_t[y]=0,_t[S]=I>0?1:-1,v.push(_t.x,_t.y,_t.z),m.push(se/O),m.push(1-St/k),at+=1}}for(let St=0;St<k;St++)for(let Ht=0;Ht<O;Ht++){const se=x+Ht+lt*St,Te=x+Ht+lt*(St+1),z=x+(Ht+1)+lt*(St+1),ct=x+(Ht+1)+lt*St;_.push(se,Te,ct),_.push(Te,z,ct),Z+=6}d.addGroup(M,Z,D),M+=Z,x+=at}}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new fl(n.width,n.height,n.depth,n.widthSegments,n.heightSegments,n.depthSegments)}}function $s(o){const n={};for(const a in o){n[a]={};for(const s in o[a]){const u=o[a][s];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[a][s]=null):n[a][s]=u.clone():Array.isArray(u)?n[a][s]=u.slice():n[a][s]=u}}return n}function Bn(o){const n={};for(let a=0;a<o.length;a++){const s=$s(o[a]);for(const u in s)n[u]=s[u]}return n}function ME(o){const n=[];for(let a=0;a<o.length;a++)n.push(o[a].clone());return n}function cS(o){const n=o.getRenderTarget();return n===null?o.outputColorSpace:n.isXRRenderTarget===!0?n.texture.colorSpace:we.workingColorSpace}const EE={clone:$s,merge:Bn};var TE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,AE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class sr extends cl{constructor(n){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=TE,this.fragmentShader=AE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,n!==void 0&&this.setValues(n)}copy(n){return super.copy(n),this.fragmentShader=n.fragmentShader,this.vertexShader=n.vertexShader,this.uniforms=$s(n.uniforms),this.uniformsGroups=ME(n.uniformsGroups),this.defines=Object.assign({},n.defines),this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.fog=n.fog,this.lights=n.lights,this.clipping=n.clipping,this.extensions=Object.assign({},n.extensions),this.glslVersion=n.glslVersion,this}toJSON(n){const a=super.toJSON(n);a.glslVersion=this.glslVersion,a.uniforms={};for(const u in this.uniforms){const h=this.uniforms[u].value;h&&h.isTexture?a.uniforms[u]={type:"t",value:h.toJSON(n).uuid}:h&&h.isColor?a.uniforms[u]={type:"c",value:h.getHex()}:h&&h.isVector2?a.uniforms[u]={type:"v2",value:h.toArray()}:h&&h.isVector3?a.uniforms[u]={type:"v3",value:h.toArray()}:h&&h.isVector4?a.uniforms[u]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?a.uniforms[u]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?a.uniforms[u]={type:"m4",value:h.toArray()}:a.uniforms[u]={value:h}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const s={};for(const u in this.extensions)this.extensions[u]===!0&&(s[u]=!0);return Object.keys(s).length>0&&(a.extensions=s),a}}class fS extends jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new hn,this.projectionMatrix=new hn,this.projectionMatrixInverse=new hn,this.coordinateSystem=Yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(n,a){return super.copy(n,a),this.matrixWorldInverse.copy(n.matrixWorldInverse),this.projectionMatrix.copy(n.projectionMatrix),this.projectionMatrixInverse.copy(n.projectionMatrixInverse),this.coordinateSystem=n.coordinateSystem,this}getWorldDirection(n){return super.getWorldDirection(n).negate()}updateMatrixWorld(n){super.updateMatrixWorld(n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(n,a){super.updateWorldMatrix(n,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const er=new ot,d0=new Xe,p0=new Xe;class vi extends fS{constructor(n=50,a=1,s=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=n,this.zoom=1,this.near=s,this.far=u,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.fov=n.fov,this.zoom=n.zoom,this.near=n.near,this.far=n.far,this.focus=n.focus,this.aspect=n.aspect,this.view=n.view===null?null:Object.assign({},n.view),this.filmGauge=n.filmGauge,this.filmOffset=n.filmOffset,this}setFocalLength(n){const a=.5*this.getFilmHeight()/n;this.fov=_p*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const n=Math.tan(Qh*.5*this.fov);return .5*this.getFilmHeight()/n}getEffectiveFOV(){return _p*2*Math.atan(Math.tan(Qh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(n,a,s){er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(er.x,er.y).multiplyScalar(-n/er.z),er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(er.x,er.y).multiplyScalar(-n/er.z)}getViewSize(n,a){return this.getViewBounds(n,d0,p0),a.subVectors(p0,d0)}setViewOffset(n,a,s,u,f,h){this.aspect=n/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=this.near;let a=n*Math.tan(Qh*.5*this.fov)/this.zoom,s=2*a,u=this.aspect*s,f=-.5*u;const h=this.view;if(this.view!==null&&this.view.enabled){const _=h.fullWidth,g=h.fullHeight;f+=h.offsetX*u/_,a-=h.offsetY*s/g,u*=h.width/_,s*=h.height/g}const d=this.filmOffset;d!==0&&(f+=n*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,a,a-s,n,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const Xs=-90,qs=1;class bE extends jn{constructor(n,a,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new vi(Xs,qs,n,a);u.layers=this.layers,this.add(u);const f=new vi(Xs,qs,n,a);f.layers=this.layers,this.add(f);const h=new vi(Xs,qs,n,a);h.layers=this.layers,this.add(h);const d=new vi(Xs,qs,n,a);d.layers=this.layers,this.add(d);const _=new vi(Xs,qs,n,a);_.layers=this.layers,this.add(_);const g=new vi(Xs,qs,n,a);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const n=this.coordinateSystem,a=this.children.concat(),[s,u,f,h,d,_]=a;for(const g of a)this.remove(g);if(n===Yi)s.up.set(0,1,0),s.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),_.up.set(0,1,0),_.lookAt(0,0,-1);else if(n===fc)s.up.set(0,-1,0),s.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),_.up.set(0,-1,0),_.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+n);for(const g of a)this.add(g),g.updateMatrixWorld()}update(n,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:u}=this;this.coordinateSystem!==n.coordinateSystem&&(this.coordinateSystem=n.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,_,g,v]=this.children,m=n.getRenderTarget(),x=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),A=n.xr.enabled;n.xr.enabled=!1;const C=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,n.setRenderTarget(s,0,u),n.render(a,f),n.setRenderTarget(s,1,u),n.render(a,h),n.setRenderTarget(s,2,u),n.render(a,d),n.setRenderTarget(s,3,u),n.render(a,_),n.setRenderTarget(s,4,u),n.render(a,g),s.texture.generateMipmaps=C,n.setRenderTarget(s,5,u),n.render(a,v),n.setRenderTarget(m,x,M),n.xr.enabled=A,s.texture.needsPMREMUpdate=!0}}class hS extends Wn{constructor(n=[],a=Ks,s,u,f,h,d,_,g,v){super(n,a,s,u,f,h,d,_,g,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(n){this.image=n}}class RE extends kr{constructor(n=1,a={}){super(n,n,a),this.isWebGLCubeRenderTarget=!0;const s={width:n,height:n,depth:1},u=[s,s,s,s,s,s];this.texture=new hS(u),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new fl(5,5,5),f=new sr({name:"CubemapFromEquirect",uniforms:$s(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Yn,blending:ir});f.uniforms.tEquirect.value=a;const h=new _a(u,f),d=a.minFilter;return a.minFilter===Vr&&(a.minFilter=ki),new bE(1,10,this).update(n,h),a.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(n,a=!0,s=!0,u=!0){const f=n.getRenderTarget();for(let h=0;h<6;h++)n.setRenderTarget(this,h),n.clear(a,s,u);n.setRenderTarget(f)}}class Ju extends jn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const CE={type:"move"};class Sd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ju,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ju,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ot,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ot),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ju,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ot,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ot),this._grip}dispatchEvent(n){return this._targetRay!==null&&this._targetRay.dispatchEvent(n),this._grip!==null&&this._grip.dispatchEvent(n),this._hand!==null&&this._hand.dispatchEvent(n),this}connect(n){if(n&&n.hand){const a=this._hand;if(a)for(const s of n.hand.values())this._getHandJoint(a,s)}return this.dispatchEvent({type:"connected",data:n}),this}disconnect(n){return this.dispatchEvent({type:"disconnected",data:n}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(n,a,s){let u=null,f=null,h=null;const d=this._targetRay,_=this._grip,g=this._hand;if(n&&a.session.visibilityState!=="visible-blurred"){if(g&&n.hand){h=!0;for(const C of n.hand.values()){const y=a.getJointPose(C,s),S=this._getHandJoint(g,C);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const v=g.joints["index-finger-tip"],m=g.joints["thumb-tip"],x=v.position.distanceTo(m.position),M=.02,A=.005;g.inputState.pinching&&x>M+A?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:n.handedness,target:this})):!g.inputState.pinching&&x<=M-A&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:n.handedness,target:this}))}else _!==null&&n.gripSpace&&(f=a.getPose(n.gripSpace,s),f!==null&&(_.matrix.fromArray(f.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,f.linearVelocity?(_.hasLinearVelocity=!0,_.linearVelocity.copy(f.linearVelocity)):_.hasLinearVelocity=!1,f.angularVelocity?(_.hasAngularVelocity=!0,_.angularVelocity.copy(f.angularVelocity)):_.hasAngularVelocity=!1));d!==null&&(u=a.getPose(n.targetRaySpace,s),u===null&&f!==null&&(u=f),u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,u.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(u.linearVelocity)):d.hasLinearVelocity=!1,u.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(u.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(CE)))}return d!==null&&(d.visible=u!==null),_!==null&&(_.visible=f!==null),g!==null&&(g.visible=h!==null),this}_getHandJoint(n,a){if(n.joints[a.jointName]===void 0){const s=new Ju;s.matrixAutoUpdate=!1,s.visible=!1,n.joints[a.jointName]=s,n.add(s)}return n.joints[a.jointName]}}class wE extends jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xa,this.environmentIntensity=1,this.environmentRotation=new xa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(n,a){return super.copy(n,a),n.background!==null&&(this.background=n.background.clone()),n.environment!==null&&(this.environment=n.environment.clone()),n.fog!==null&&(this.fog=n.fog.clone()),this.backgroundBlurriness=n.backgroundBlurriness,this.backgroundIntensity=n.backgroundIntensity,this.backgroundRotation.copy(n.backgroundRotation),this.environmentIntensity=n.environmentIntensity,this.environmentRotation.copy(n.environmentRotation),n.overrideMaterial!==null&&(this.overrideMaterial=n.overrideMaterial.clone()),this.matrixAutoUpdate=n.matrixAutoUpdate,this}toJSON(n){const a=super.toJSON(n);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}}const xd=new ot,DE=new ot,UE=new de;class Ir{constructor(n=new ot(1,0,0),a=0){this.isPlane=!0,this.normal=n,this.constant=a}set(n,a){return this.normal.copy(n),this.constant=a,this}setComponents(n,a,s,u){return this.normal.set(n,a,s),this.constant=u,this}setFromNormalAndCoplanarPoint(n,a){return this.normal.copy(n),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(n,a,s){const u=xd.subVectors(s,a).cross(DE.subVectors(n,a)).normalize();return this.setFromNormalAndCoplanarPoint(u,n),this}copy(n){return this.normal.copy(n.normal),this.constant=n.constant,this}normalize(){const n=1/this.normal.length();return this.normal.multiplyScalar(n),this.constant*=n,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(n){return this.normal.dot(n)+this.constant}distanceToSphere(n){return this.distanceToPoint(n.center)-n.radius}projectPoint(n,a){return a.copy(n).addScaledVector(this.normal,-this.distanceToPoint(n))}intersectLine(n,a){const s=n.delta(xd),u=this.normal.dot(s);if(u===0)return this.distanceToPoint(n.start)===0?a.copy(n.start):null;const f=-(n.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:a.copy(n.start).addScaledVector(s,f)}intersectsLine(n){const a=this.distanceToPoint(n.start),s=this.distanceToPoint(n.end);return a<0&&s>0||s<0&&a>0}intersectsBox(n){return n.intersectsPlane(this)}intersectsSphere(n){return n.intersectsPlane(this)}coplanarPoint(n){return n.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(n,a){const s=a||UE.getNormalMatrix(n),u=this.coplanarPoint(xd).applyMatrix4(n),f=this.normal.applyMatrix3(s).normalize();return this.constant=-u.dot(f),this}translate(n){return this.constant-=n.dot(this.normal),this}equals(n){return n.normal.equals(this.normal)&&n.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Or=new pc,NE=new Xe(.5,.5),$u=new ot;class dS{constructor(n=new Ir,a=new Ir,s=new Ir,u=new Ir,f=new Ir,h=new Ir){this.planes=[n,a,s,u,f,h]}set(n,a,s,u,f,h){const d=this.planes;return d[0].copy(n),d[1].copy(a),d[2].copy(s),d[3].copy(u),d[4].copy(f),d[5].copy(h),this}copy(n){const a=this.planes;for(let s=0;s<6;s++)a[s].copy(n.planes[s]);return this}setFromProjectionMatrix(n,a=Yi,s=!1){const u=this.planes,f=n.elements,h=f[0],d=f[1],_=f[2],g=f[3],v=f[4],m=f[5],x=f[6],M=f[7],A=f[8],C=f[9],y=f[10],S=f[11],B=f[12],P=f[13],R=f[14],F=f[15];if(u[0].setComponents(g-h,M-v,S-A,F-B).normalize(),u[1].setComponents(g+h,M+v,S+A,F+B).normalize(),u[2].setComponents(g+d,M+m,S+C,F+P).normalize(),u[3].setComponents(g-d,M-m,S-C,F-P).normalize(),s)u[4].setComponents(_,x,y,R).normalize(),u[5].setComponents(g-_,M-x,S-y,F-R).normalize();else if(u[4].setComponents(g-_,M-x,S-y,F-R).normalize(),a===Yi)u[5].setComponents(g+_,M+x,S+y,F+R).normalize();else if(a===fc)u[5].setComponents(_,x,y,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(n){if(n.boundingSphere!==void 0)n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere).applyMatrix4(n.matrixWorld);else{const a=n.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Or.copy(a.boundingSphere).applyMatrix4(n.matrixWorld)}return this.intersectsSphere(Or)}intersectsSprite(n){Or.center.set(0,0,0);const a=NE.distanceTo(n.center);return Or.radius=.7071067811865476+a,Or.applyMatrix4(n.matrixWorld),this.intersectsSphere(Or)}intersectsSphere(n){const a=this.planes,s=n.center,u=-n.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(s)<u)return!1;return!0}intersectsBox(n){const a=this.planes;for(let s=0;s<6;s++){const u=a[s];if($u.x=u.normal.x>0?n.max.x:n.min.x,$u.y=u.normal.y>0?n.max.y:n.min.y,$u.z=u.normal.z>0?n.max.z:n.min.z,u.distanceToPoint($u)<0)return!1}return!0}containsPoint(n){const a=this.planes;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class pS extends cl{constructor(n){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.alphaMap=n.alphaMap,this.size=n.size,this.sizeAttenuation=n.sizeAttenuation,this.fog=n.fog,this}}const m0=new hn,vp=new aS,tc=new pc,ec=new ot;class LE extends jn{constructor(n=new ya,a=new pS){super(),this.isPoints=!0,this.type="Points",this.geometry=n,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}raycast(n,a){const s=this.geometry,u=this.matrixWorld,f=n.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),tc.copy(s.boundingSphere),tc.applyMatrix4(u),tc.radius+=f,n.ray.intersectsSphere(tc)===!1)return;m0.copy(u).invert(),vp.copy(n.ray).applyMatrix4(m0);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),_=d*d,g=s.index,m=s.attributes.position;if(g!==null){const x=Math.max(0,h.start),M=Math.min(g.count,h.start+h.count);for(let A=x,C=M;A<C;A++){const y=g.getX(A);ec.fromBufferAttribute(m,y),g0(ec,y,_,u,n,a,this)}}else{const x=Math.max(0,h.start),M=Math.min(m.count,h.start+h.count);for(let A=x,C=M;A<C;A++)ec.fromBufferAttribute(m,A),g0(ec,A,_,u,n,a,this)}}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const u=a[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function g0(o,n,a,s,u,f,h){const d=vp.distanceSqToPoint(o);if(d<a){const _=new ot;vp.closestPointToPoint(o,_),_.applyMatrix4(s);const g=u.ray.origin.distanceTo(_);if(g<u.near||g>u.far)return;f.push({distance:g,distanceToRay:Math.sqrt(d),point:_,index:n,face:null,faceIndex:null,barycoord:null,object:h})}}class mS extends Wn{constructor(n,a,s=qr,u,f,h,d=Di,_=Di,g,v=il,m=1){if(v!==il&&v!==al)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:n,height:a,depth:m};super(x,u,f,h,d,_,v,s,g),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(n){return super.copy(n),this.source=new Cp(Object.assign({},n.image)),this.compareFunction=n.compareFunction,this}toJSON(n){const a=super.toJSON(n);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}class gS extends Wn{constructor(n=null){super(),this.sourceTexture=n,this.isExternalTexture=!0}copy(n){return super.copy(n),this.sourceTexture=n.sourceTexture,this}}class mc extends ya{constructor(n=1,a=1,s=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:n,height:a,widthSegments:s,heightSegments:u};const f=n/2,h=a/2,d=Math.floor(s),_=Math.floor(u),g=d+1,v=_+1,m=n/d,x=a/_,M=[],A=[],C=[],y=[];for(let S=0;S<v;S++){const B=S*x-h;for(let P=0;P<g;P++){const R=P*m-f;A.push(R,-B,0),C.push(0,0,1),y.push(P/d),y.push(1-S/_)}}for(let S=0;S<_;S++)for(let B=0;B<d;B++){const P=B+g*S,R=B+g*(S+1),F=B+1+g*(S+1),I=B+1+g*S;M.push(P,R,I),M.push(R,F,I)}this.setIndex(M),this.setAttribute("position",new Xr(A,3)),this.setAttribute("normal",new Xr(C,3)),this.setAttribute("uv",new Xr(y,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new mc(n.width,n.height,n.widthSegments,n.heightSegments)}}class OE extends cl{constructor(n){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(n)}copy(n){return super.copy(n),this.depthPacking=n.depthPacking,this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this}}class zE extends cl{constructor(n){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(n)}copy(n){return super.copy(n),this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this}}class PE extends fS{constructor(n=-1,a=1,s=1,u=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=n,this.right=a,this.top=s,this.bottom=u,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.left=n.left,this.right=n.right,this.top=n.top,this.bottom=n.bottom,this.near=n.near,this.far=n.far,this.zoom=n.zoom,this.view=n.view===null?null:Object.assign({},n.view),this}setViewOffset(n,a,s,u,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=s-n,h=s+n,d=u+a,_=u-a;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=g*this.view.offsetX,h=f+g*this.view.width,d-=v*this.view.offsetY,_=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,_,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}class IE extends vi{constructor(n=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=n}}function _0(o,n,a,s){const u=BE(s);switch(a){case Q0:return o*n;case $0:return o*n/u.components*u.byteLength;case Ap:return o*n/u.components*u.byteLength;case tS:return o*n*2/u.components*u.byteLength;case bp:return o*n*2/u.components*u.byteLength;case J0:return o*n*3/u.components*u.byteLength;case wi:return o*n*4/u.components*u.byteLength;case Rp:return o*n*4/u.components*u.byteLength;case rc:case sc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case oc:case lc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case qd:case Yd:return Math.max(o,16)*Math.max(n,8)/4;case Xd:case kd:return Math.max(o,8)*Math.max(n,8)/2;case Wd:case jd:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case Zd:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case Kd:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case Qd:return Math.floor((o+4)/5)*Math.floor((n+3)/4)*16;case Jd:return Math.floor((o+4)/5)*Math.floor((n+4)/5)*16;case $d:return Math.floor((o+5)/6)*Math.floor((n+4)/5)*16;case tp:return Math.floor((o+5)/6)*Math.floor((n+5)/6)*16;case ep:return Math.floor((o+7)/8)*Math.floor((n+4)/5)*16;case np:return Math.floor((o+7)/8)*Math.floor((n+5)/6)*16;case ip:return Math.floor((o+7)/8)*Math.floor((n+7)/8)*16;case ap:return Math.floor((o+9)/10)*Math.floor((n+4)/5)*16;case rp:return Math.floor((o+9)/10)*Math.floor((n+5)/6)*16;case sp:return Math.floor((o+9)/10)*Math.floor((n+7)/8)*16;case op:return Math.floor((o+9)/10)*Math.floor((n+9)/10)*16;case lp:return Math.floor((o+11)/12)*Math.floor((n+9)/10)*16;case up:return Math.floor((o+11)/12)*Math.floor((n+11)/12)*16;case cp:case fp:case hp:return Math.ceil(o/4)*Math.ceil(n/4)*16;case dp:case pp:return Math.ceil(o/4)*Math.ceil(n/4)*8;case mp:case gp:return Math.ceil(o/4)*Math.ceil(n/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function BE(o){switch(o){case Sa:case W0:return{byteLength:1,components:1};case el:case j0:case sl:return{byteLength:2,components:1};case Ep:case Tp:return{byteLength:2,components:4};case qr:case Mp:case ga:return{byteLength:4,components:1};case Z0:case K0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yp);function _S(){let o=null,n=!1,a=null,s=null;function u(f,h){a(f,h),s=o.requestAnimationFrame(u)}return{start:function(){n!==!0&&a!==null&&(s=o.requestAnimationFrame(u),n=!0)},stop:function(){o.cancelAnimationFrame(s),n=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function FE(o){const n=new WeakMap;function a(d,_){const g=d.array,v=d.usage,m=g.byteLength,x=o.createBuffer();o.bindBuffer(_,x),o.bufferData(_,g,v),d.onUploadCallback();let M;if(g instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)M=o.HALF_FLOAT;else if(g instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=o.SHORT;else if(g instanceof Uint32Array)M=o.UNSIGNED_INT;else if(g instanceof Int32Array)M=o.INT;else if(g instanceof Int8Array)M=o.BYTE;else if(g instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:x,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:d.version,size:m}}function s(d,_,g){const v=_.array,m=_.updateRanges;if(o.bindBuffer(g,d),m.length===0)o.bufferSubData(g,0,v);else{m.sort((M,A)=>M.start-A.start);let x=0;for(let M=1;M<m.length;M++){const A=m[x],C=m[M];C.start<=A.start+A.count+1?A.count=Math.max(A.count,C.start+C.count-A.start):(++x,m[x]=C)}m.length=x+1;for(let M=0,A=m.length;M<A;M++){const C=m[M];o.bufferSubData(g,C.start*v.BYTES_PER_ELEMENT,v,C.start,C.count)}_.clearUpdateRanges()}_.onUploadCallback()}function u(d){return d.isInterleavedBufferAttribute&&(d=d.data),n.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const _=n.get(d);_&&(o.deleteBuffer(_.buffer),n.delete(d))}function h(d,_){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=n.get(d);(!v||v.version<d.version)&&n.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const g=n.get(d);if(g===void 0)n.set(d,a(d,_));else if(g.version<d.version){if(g.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(g.buffer,d,_),g.version=d.version}}return{get:u,remove:f,update:h}}var HE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,GE=`#ifdef USE_ALPHAHASH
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
#endif`,VE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,XE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,YE=`#ifdef USE_AOMAP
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
#endif`,WE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jE=`#ifdef USE_BATCHING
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
#endif`,ZE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,KE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,QE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,JE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$E=`#ifdef USE_IRIDESCENCE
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
#endif`,tT=`#ifdef USE_BUMPMAP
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
#endif`,eT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,iT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,aT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,oT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lT=`#if defined( USE_COLOR_ALPHA )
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
#endif`,uT=`#define PI 3.141592653589793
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
} // validated`,cT=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fT=`vec3 transformedNormal = objectNormal;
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
#endif`,hT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gT="gl_FragColor = linearToOutputTexel( gl_FragColor );",_T=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vT=`#ifdef USE_ENVMAP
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
#endif`,ST=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xT=`#ifdef USE_ENVMAP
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
#endif`,yT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,MT=`#ifdef USE_ENVMAP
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
#endif`,ET=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,TT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,AT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,RT=`#ifdef USE_GRADIENTMAP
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
}`,CT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,DT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,UT=`uniform bool receiveShadow;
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
#endif`,NT=`#ifdef USE_ENVMAP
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
#endif`,LT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,OT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,PT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,IT=`PhysicalMaterial material;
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
#endif`,BT=`struct PhysicalMaterial {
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
}`,FT=`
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
#endif`,HT=`#if defined( RE_IndirectDiffuse )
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
#endif`,GT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,VT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,XT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,YT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,WT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ZT=`#if defined( USE_POINTS_UV )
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
#endif`,KT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,QT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,JT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$T=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eA=`#ifdef USE_MORPHTARGETS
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
#endif`,nA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,aA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lA=`#ifdef USE_NORMALMAP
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
#endif`,uA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_A=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,SA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,MA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,EA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,TA=`float getShadowMask() {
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
}`,AA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bA=`#ifdef USE_SKINNING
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
#endif`,RA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,CA=`#ifdef USE_SKINNING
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
#endif`,wA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,DA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,UA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,NA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,LA=`#ifdef USE_TRANSMISSION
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
#endif`,OA=`#ifdef USE_TRANSMISSION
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
#endif`,zA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,BA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const FA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,HA=`uniform sampler2D t2D;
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
}`,GA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,VA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,XA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kA=`#include <common>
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
}`,YA=`#if DEPTH_PACKING == 3200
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
}`,WA=`#define DISTANCE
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
}`,jA=`#define DISTANCE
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
}`,ZA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,KA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QA=`uniform float scale;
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
}`,JA=`uniform vec3 diffuse;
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
}`,$A=`#include <common>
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
}`,tb=`uniform vec3 diffuse;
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
}`,eb=`#define LAMBERT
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
}`,nb=`#define LAMBERT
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
}`,ib=`#define MATCAP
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
}`,ab=`#define MATCAP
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
}`,rb=`#define NORMAL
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
}`,sb=`#define NORMAL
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
}`,ob=`#define PHONG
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
}`,lb=`#define PHONG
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
}`,ub=`#define STANDARD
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
}`,cb=`#define STANDARD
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
}`,fb=`#define TOON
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
}`,hb=`#define TOON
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
}`,db=`uniform float size;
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
}`,pb=`uniform vec3 diffuse;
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
}`,mb=`#include <common>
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
}`,gb=`uniform vec3 color;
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
}`,_b=`uniform float rotation;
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
}`,vb=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:HE,alphahash_pars_fragment:GE,alphamap_fragment:VE,alphamap_pars_fragment:XE,alphatest_fragment:qE,alphatest_pars_fragment:kE,aomap_fragment:YE,aomap_pars_fragment:WE,batching_pars_vertex:jE,batching_vertex:ZE,begin_vertex:KE,beginnormal_vertex:QE,bsdfs:JE,iridescence_fragment:$E,bumpmap_pars_fragment:tT,clipping_planes_fragment:eT,clipping_planes_pars_fragment:nT,clipping_planes_pars_vertex:iT,clipping_planes_vertex:aT,color_fragment:rT,color_pars_fragment:sT,color_pars_vertex:oT,color_vertex:lT,common:uT,cube_uv_reflection_fragment:cT,defaultnormal_vertex:fT,displacementmap_pars_vertex:hT,displacementmap_vertex:dT,emissivemap_fragment:pT,emissivemap_pars_fragment:mT,colorspace_fragment:gT,colorspace_pars_fragment:_T,envmap_fragment:vT,envmap_common_pars_fragment:ST,envmap_pars_fragment:xT,envmap_pars_vertex:yT,envmap_physical_pars_fragment:NT,envmap_vertex:MT,fog_vertex:ET,fog_pars_vertex:TT,fog_fragment:AT,fog_pars_fragment:bT,gradientmap_pars_fragment:RT,lightmap_pars_fragment:CT,lights_lambert_fragment:wT,lights_lambert_pars_fragment:DT,lights_pars_begin:UT,lights_toon_fragment:LT,lights_toon_pars_fragment:OT,lights_phong_fragment:zT,lights_phong_pars_fragment:PT,lights_physical_fragment:IT,lights_physical_pars_fragment:BT,lights_fragment_begin:FT,lights_fragment_maps:HT,lights_fragment_end:GT,logdepthbuf_fragment:VT,logdepthbuf_pars_fragment:XT,logdepthbuf_pars_vertex:qT,logdepthbuf_vertex:kT,map_fragment:YT,map_pars_fragment:WT,map_particle_fragment:jT,map_particle_pars_fragment:ZT,metalnessmap_fragment:KT,metalnessmap_pars_fragment:QT,morphinstance_vertex:JT,morphcolor_vertex:$T,morphnormal_vertex:tA,morphtarget_pars_vertex:eA,morphtarget_vertex:nA,normal_fragment_begin:iA,normal_fragment_maps:aA,normal_pars_fragment:rA,normal_pars_vertex:sA,normal_vertex:oA,normalmap_pars_fragment:lA,clearcoat_normal_fragment_begin:uA,clearcoat_normal_fragment_maps:cA,clearcoat_pars_fragment:fA,iridescence_pars_fragment:hA,opaque_fragment:dA,packing:pA,premultiplied_alpha_fragment:mA,project_vertex:gA,dithering_fragment:_A,dithering_pars_fragment:vA,roughnessmap_fragment:SA,roughnessmap_pars_fragment:xA,shadowmap_pars_fragment:yA,shadowmap_pars_vertex:MA,shadowmap_vertex:EA,shadowmask_pars_fragment:TA,skinbase_vertex:AA,skinning_pars_vertex:bA,skinning_vertex:RA,skinnormal_vertex:CA,specularmap_fragment:wA,specularmap_pars_fragment:DA,tonemapping_fragment:UA,tonemapping_pars_fragment:NA,transmission_fragment:LA,transmission_pars_fragment:OA,uv_pars_fragment:zA,uv_pars_vertex:PA,uv_vertex:IA,worldpos_vertex:BA,background_vert:FA,background_frag:HA,backgroundCube_vert:GA,backgroundCube_frag:VA,cube_vert:XA,cube_frag:qA,depth_vert:kA,depth_frag:YA,distanceRGBA_vert:WA,distanceRGBA_frag:jA,equirect_vert:ZA,equirect_frag:KA,linedashed_vert:QA,linedashed_frag:JA,meshbasic_vert:$A,meshbasic_frag:tb,meshlambert_vert:eb,meshlambert_frag:nb,meshmatcap_vert:ib,meshmatcap_frag:ab,meshnormal_vert:rb,meshnormal_frag:sb,meshphong_vert:ob,meshphong_frag:lb,meshphysical_vert:ub,meshphysical_frag:cb,meshtoon_vert:fb,meshtoon_frag:hb,points_vert:db,points_frag:pb,shadow_vert:mb,shadow_frag:gb,sprite_vert:_b,sprite_frag:vb},Pt={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},qi={basic:{uniforms:Bn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Bn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Be(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Bn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Bn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Bn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Be(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Bn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Bn([Pt.points,Pt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Bn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Bn([Pt.common,Pt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Bn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Bn([Pt.sprite,Pt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:Bn([Pt.common,Pt.displacementmap,{referencePosition:{value:new ot},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:Bn([Pt.lights,Pt.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};qi.physical={uniforms:Bn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};const nc={r:0,b:0,g:0},zr=new xa,Sb=new hn;function xb(o,n,a,s,u,f,h){const d=new Be(0);let _=f===!0?0:1,g,v,m=null,x=0,M=null;function A(P){let R=P.isScene===!0?P.background:null;return R&&R.isTexture&&(R=(P.backgroundBlurriness>0?a:n).get(R)),R}function C(P){let R=!1;const F=A(P);F===null?S(d,_):F&&F.isColor&&(S(F,1),R=!0);const I=o.xr.getEnvironmentBlendMode();I==="additive"?s.buffers.color.setClear(0,0,0,1,h):I==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||R)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(P,R){const F=A(R);F&&(F.isCubeTexture||F.mapping===dc)?(v===void 0&&(v=new _a(new fl(1,1,1),new sr({name:"BackgroundCubeMaterial",uniforms:$s(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(I,O,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(v)),zr.copy(R.backgroundRotation),zr.x*=-1,zr.y*=-1,zr.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(zr.y*=-1,zr.z*=-1),v.material.uniforms.envMap.value=F,v.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(Sb.makeRotationFromEuler(zr)),v.material.toneMapped=we.getTransfer(F.colorSpace)!==Ve,(m!==F||x!==F.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,m=F,x=F.version,M=o.toneMapping),v.layers.enableAll(),P.unshift(v,v.geometry,v.material,0,0,null)):F&&F.isTexture&&(g===void 0&&(g=new _a(new mc(2,2),new sr({name:"BackgroundMaterial",uniforms:$s(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:rr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(g)),g.material.uniforms.t2D.value=F,g.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,g.material.toneMapped=we.getTransfer(F.colorSpace)!==Ve,F.matrixAutoUpdate===!0&&F.updateMatrix(),g.material.uniforms.uvTransform.value.copy(F.matrix),(m!==F||x!==F.version||M!==o.toneMapping)&&(g.material.needsUpdate=!0,m=F,x=F.version,M=o.toneMapping),g.layers.enableAll(),P.unshift(g,g.geometry,g.material,0,0,null))}function S(P,R){P.getRGB(nc,cS(o)),s.buffers.color.setClear(nc.r,nc.g,nc.b,R,h)}function B(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return d},setClearColor:function(P,R=1){d.set(P),_=R,S(d,_)},getClearAlpha:function(){return _},setClearAlpha:function(P){_=P,S(d,_)},render:C,addToRenderList:y,dispose:B}}function yb(o,n){const a=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},u=x(null);let f=u,h=!1;function d(w,V,it,ut,gt){let lt=!1;const W=m(ut,it,V);f!==W&&(f=W,g(f.object)),lt=M(w,ut,it,gt),lt&&A(w,ut,it,gt),gt!==null&&n.update(gt,o.ELEMENT_ARRAY_BUFFER),(lt||h)&&(h=!1,R(w,V,it,ut),gt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,n.get(gt).buffer))}function _(){return o.createVertexArray()}function g(w){return o.bindVertexArray(w)}function v(w){return o.deleteVertexArray(w)}function m(w,V,it){const ut=it.wireframe===!0;let gt=s[w.id];gt===void 0&&(gt={},s[w.id]=gt);let lt=gt[V.id];lt===void 0&&(lt={},gt[V.id]=lt);let W=lt[ut];return W===void 0&&(W=x(_()),lt[ut]=W),W}function x(w){const V=[],it=[],ut=[];for(let gt=0;gt<a;gt++)V[gt]=0,it[gt]=0,ut[gt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:it,attributeDivisors:ut,object:w,attributes:{},index:null}}function M(w,V,it,ut){const gt=f.attributes,lt=V.attributes;let W=0;const at=it.getAttributes();for(const Z in at)if(at[Z].location>=0){const St=gt[Z];let Ht=lt[Z];if(Ht===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(Ht=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(Ht=w.instanceColor)),St===void 0||St.attribute!==Ht||Ht&&St.data!==Ht.data)return!0;W++}return f.attributesNum!==W||f.index!==ut}function A(w,V,it,ut){const gt={},lt=V.attributes;let W=0;const at=it.getAttributes();for(const Z in at)if(at[Z].location>=0){let St=lt[Z];St===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(St=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(St=w.instanceColor));const Ht={};Ht.attribute=St,St&&St.data&&(Ht.data=St.data),gt[Z]=Ht,W++}f.attributes=gt,f.attributesNum=W,f.index=ut}function C(){const w=f.newAttributes;for(let V=0,it=w.length;V<it;V++)w[V]=0}function y(w){S(w,0)}function S(w,V){const it=f.newAttributes,ut=f.enabledAttributes,gt=f.attributeDivisors;it[w]=1,ut[w]===0&&(o.enableVertexAttribArray(w),ut[w]=1),gt[w]!==V&&(o.vertexAttribDivisor(w,V),gt[w]=V)}function B(){const w=f.newAttributes,V=f.enabledAttributes;for(let it=0,ut=V.length;it<ut;it++)V[it]!==w[it]&&(o.disableVertexAttribArray(it),V[it]=0)}function P(w,V,it,ut,gt,lt,W){W===!0?o.vertexAttribIPointer(w,V,it,gt,lt):o.vertexAttribPointer(w,V,it,ut,gt,lt)}function R(w,V,it,ut){C();const gt=ut.attributes,lt=it.getAttributes(),W=V.defaultAttributeValues;for(const at in lt){const Z=lt[at];if(Z.location>=0){let _t=gt[at];if(_t===void 0&&(at==="instanceMatrix"&&w.instanceMatrix&&(_t=w.instanceMatrix),at==="instanceColor"&&w.instanceColor&&(_t=w.instanceColor)),_t!==void 0){const St=_t.normalized,Ht=_t.itemSize,se=n.get(_t);if(se===void 0)continue;const Te=se.buffer,z=se.type,ct=se.bytesPerElement,J=z===o.INT||z===o.UNSIGNED_INT||_t.gpuType===Mp;if(_t.isInterleavedBufferAttribute){const nt=_t.data,yt=nt.stride,Ut=_t.offset;if(nt.isInstancedInterleavedBuffer){for(let bt=0;bt<Z.locationSize;bt++)S(Z.location+bt,nt.meshPerAttribute);w.isInstancedMesh!==!0&&ut._maxInstanceCount===void 0&&(ut._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let bt=0;bt<Z.locationSize;bt++)y(Z.location+bt);o.bindBuffer(o.ARRAY_BUFFER,Te);for(let bt=0;bt<Z.locationSize;bt++)P(Z.location+bt,Ht/Z.locationSize,z,St,yt*ct,(Ut+Ht/Z.locationSize*bt)*ct,J)}else{if(_t.isInstancedBufferAttribute){for(let nt=0;nt<Z.locationSize;nt++)S(Z.location+nt,_t.meshPerAttribute);w.isInstancedMesh!==!0&&ut._maxInstanceCount===void 0&&(ut._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let nt=0;nt<Z.locationSize;nt++)y(Z.location+nt);o.bindBuffer(o.ARRAY_BUFFER,Te);for(let nt=0;nt<Z.locationSize;nt++)P(Z.location+nt,Ht/Z.locationSize,z,St,Ht*ct,Ht/Z.locationSize*nt*ct,J)}}else if(W!==void 0){const St=W[at];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(Z.location,St);break;case 3:o.vertexAttrib3fv(Z.location,St);break;case 4:o.vertexAttrib4fv(Z.location,St);break;default:o.vertexAttrib1fv(Z.location,St)}}}}B()}function F(){k();for(const w in s){const V=s[w];for(const it in V){const ut=V[it];for(const gt in ut)v(ut[gt].object),delete ut[gt];delete V[it]}delete s[w]}}function I(w){if(s[w.id]===void 0)return;const V=s[w.id];for(const it in V){const ut=V[it];for(const gt in ut)v(ut[gt].object),delete ut[gt];delete V[it]}delete s[w.id]}function O(w){for(const V in s){const it=s[V];if(it[w.id]===void 0)continue;const ut=it[w.id];for(const gt in ut)v(ut[gt].object),delete ut[gt];delete it[w.id]}}function k(){D(),h=!0,f!==u&&(f=u,g(f.object))}function D(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:d,reset:k,resetDefaultState:D,dispose:F,releaseStatesOfGeometry:I,releaseStatesOfProgram:O,initAttributes:C,enableAttribute:y,disableUnusedAttributes:B}}function Mb(o,n,a){let s;function u(g){s=g}function f(g,v){o.drawArrays(s,g,v),a.update(v,s,1)}function h(g,v,m){m!==0&&(o.drawArraysInstanced(s,g,v,m),a.update(v,s,m))}function d(g,v,m){if(m===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,g,0,v,0,m);let M=0;for(let A=0;A<m;A++)M+=v[A];a.update(M,s,1)}function _(g,v,m,x){if(m===0)return;const M=n.get("WEBGL_multi_draw");if(M===null)for(let A=0;A<g.length;A++)h(g[A],v[A],x[A]);else{M.multiDrawArraysInstancedWEBGL(s,g,0,v,0,x,0,m);let A=0;for(let C=0;C<m;C++)A+=v[C]*x[C];a.update(A,s,1)}}this.setMode=u,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=_}function Eb(o,n,a,s){let u;function f(){if(u!==void 0)return u;if(n.has("EXT_texture_filter_anisotropic")===!0){const O=n.get("EXT_texture_filter_anisotropic");u=o.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function h(O){return!(O!==wi&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){const k=O===sl&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(O!==Sa&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==ga&&!k)}function _(O){if(O==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=a.precision!==void 0?a.precision:"highp";const v=_(g);v!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",v,"instead."),g=v);const m=a.logarithmicDepthBuffer===!0,x=a.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),B=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),P=o.getParameter(o.MAX_VARYING_VECTORS),R=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),F=A>0,I=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:_,textureFormatReadable:h,textureTypeReadable:d,precision:g,logarithmicDepthBuffer:m,reversedDepthBuffer:x,maxTextures:M,maxVertexTextures:A,maxTextureSize:C,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:B,maxVaryings:P,maxFragmentUniforms:R,vertexTextures:F,maxSamples:I}}function Tb(o){const n=this;let a=null,s=0,u=!1,f=!1;const h=new Ir,d=new de,_={value:null,needsUpdate:!1};this.uniform=_,this.numPlanes=0,this.numIntersection=0,this.init=function(m,x){const M=m.length!==0||x||s!==0||u;return u=x,s=m.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,x){a=v(m,x,0)},this.setState=function(m,x,M){const A=m.clippingPlanes,C=m.clipIntersection,y=m.clipShadows,S=o.get(m);if(!u||A===null||A.length===0||f&&!y)f?v(null):g();else{const B=f?0:s,P=B*4;let R=S.clippingState||null;_.value=R,R=v(A,x,P,M);for(let F=0;F!==P;++F)R[F]=a[F];S.clippingState=R,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=B}};function g(){_.value!==a&&(_.value=a,_.needsUpdate=s>0),n.numPlanes=s,n.numIntersection=0}function v(m,x,M,A){const C=m!==null?m.length:0;let y=null;if(C!==0){if(y=_.value,A!==!0||y===null){const S=M+C*4,B=x.matrixWorldInverse;d.getNormalMatrix(B),(y===null||y.length<S)&&(y=new Float32Array(S));for(let P=0,R=M;P!==C;++P,R+=4)h.copy(m[P]).applyMatrix4(B,d),h.normal.toArray(y,R),y[R+3]=h.constant}_.value=y,_.needsUpdate=!0}return n.numPlanes=C,n.numIntersection=0,y}}function Ab(o){let n=new WeakMap;function a(h,d){return d===Fd?h.mapping=Ks:d===Hd&&(h.mapping=Qs),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===Fd||d===Hd)if(n.has(h)){const _=n.get(h).texture;return a(_,h.mapping)}else{const _=h.image;if(_&&_.height>0){const g=new RE(_.height);return g.fromEquirectangularTexture(o,h),n.set(h,g),h.addEventListener("dispose",u),a(g.texture,h.mapping)}else return null}}return h}function u(h){const d=h.target;d.removeEventListener("dispose",u);const _=n.get(d);_!==void 0&&(n.delete(d),_.dispose())}function f(){n=new WeakMap}return{get:s,dispose:f}}const Ys=4,v0=[.125,.215,.35,.446,.526,.582],Hr=20,yd=new PE,S0=new Be;let Md=null,Ed=0,Td=0,Ad=!1;const Br=(1+Math.sqrt(5))/2,ks=1/Br,x0=[new ot(-Br,ks,0),new ot(Br,ks,0),new ot(-ks,0,Br),new ot(ks,0,Br),new ot(0,Br,-ks),new ot(0,Br,ks),new ot(-1,1,-1),new ot(1,1,-1),new ot(-1,1,1),new ot(1,1,1)],bb=new ot;class y0{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,a=0,s=.1,u=100,f={}){const{size:h=256,position:d=bb}=f;Md=this._renderer.getRenderTarget(),Ed=this._renderer.getActiveCubeFace(),Td=this._renderer.getActiveMipmapLevel(),Ad=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const _=this._allocateTargets();return _.depthBuffer=!0,this._sceneToCubeUV(n,s,u,_,d),a>0&&this._blur(_,0,0,a),this._applyPMREM(_),this._cleanup(_),_}fromEquirectangular(n,a=null){return this._fromTexture(n,a)}fromCubemap(n,a=null){return this._fromTexture(n,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=T0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=E0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(Md,Ed,Td),this._renderer.xr.enabled=Ad,n.scissorTest=!1,ic(n,0,0,n.width,n.height)}_fromTexture(n,a){n.mapping===Ks||n.mapping===Qs?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Md=this._renderer.getRenderTarget(),Ed=this._renderer.getActiveCubeFace(),Td=this._renderer.getActiveMipmapLevel(),Ad=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=a||this._allocateTargets();return this._textureToCubeUV(n,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,s={magFilter:ki,minFilter:ki,generateMipmaps:!1,type:sl,format:wi,colorSpace:Js,depthBuffer:!1},u=M0(n,a,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=M0(n,a,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rb(f)),this._blurMaterial=Cb(f,n,a)}return u}_compileMaterial(n){const a=new _a(this._lodPlanes[0],n);this._renderer.compile(a,yd)}_sceneToCubeUV(n,a,s,u,f){const _=new vi(90,1,a,s),g=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],m=this._renderer,x=m.autoClear,M=m.toneMapping;m.getClearColor(S0),m.toneMapping=ar,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(u),m.clearDepth(),m.setRenderTarget(null));const C=new oS({name:"PMREM.Background",side:Yn,depthWrite:!1,depthTest:!1}),y=new _a(new fl,C);let S=!1;const B=n.background;B?B.isColor&&(C.color.copy(B),n.background=null,S=!0):(C.color.copy(S0),S=!0);for(let P=0;P<6;P++){const R=P%3;R===0?(_.up.set(0,g[P],0),_.position.set(f.x,f.y,f.z),_.lookAt(f.x+v[P],f.y,f.z)):R===1?(_.up.set(0,0,g[P]),_.position.set(f.x,f.y,f.z),_.lookAt(f.x,f.y+v[P],f.z)):(_.up.set(0,g[P],0),_.position.set(f.x,f.y,f.z),_.lookAt(f.x,f.y,f.z+v[P]));const F=this._cubeSize;ic(u,R*F,P>2?F:0,F,F),m.setRenderTarget(u),S&&m.render(y,_),m.render(n,_)}y.geometry.dispose(),y.material.dispose(),m.toneMapping=M,m.autoClear=x,n.background=B}_textureToCubeUV(n,a){const s=this._renderer,u=n.mapping===Ks||n.mapping===Qs;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=T0()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=E0());const f=u?this._cubemapMaterial:this._equirectMaterial,h=new _a(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=n;const _=this._cubeSize;ic(a,0,0,3*_,2*_),s.setRenderTarget(a),s.render(h,yd)}_applyPMREM(n){const a=this._renderer,s=a.autoClear;a.autoClear=!1;const u=this._lodPlanes.length;for(let f=1;f<u;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=x0[(u-f-1)%x0.length];this._blur(n,f-1,f,h,d)}a.autoClear=s}_blur(n,a,s,u,f){const h=this._pingPongRenderTarget;this._halfBlur(n,h,a,s,u,"latitudinal",f),this._halfBlur(h,n,s,s,u,"longitudinal",f)}_halfBlur(n,a,s,u,f,h,d){const _=this._renderer,g=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,m=new _a(this._lodPlanes[u],g),x=g.uniforms,M=this._sizeLods[s]-1,A=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Hr-1),C=f/A,y=isFinite(f)?1+Math.floor(v*C):Hr;y>Hr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Hr}`);const S=[];let B=0;for(let O=0;O<Hr;++O){const k=O/C,D=Math.exp(-k*k/2);S.push(D),O===0?B+=D:O<y&&(B+=2*D)}for(let O=0;O<S.length;O++)S[O]=S[O]/B;x.envMap.value=n.texture,x.samples.value=y,x.weights.value=S,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:P}=this;x.dTheta.value=A,x.mipInt.value=P-s;const R=this._sizeLods[u],F=3*R*(u>P-Ys?u-P+Ys:0),I=4*(this._cubeSize-R);ic(a,F,I,3*R,2*R),_.setRenderTarget(a),_.render(m,yd)}}function Rb(o){const n=[],a=[],s=[];let u=o;const f=o-Ys+1+v0.length;for(let h=0;h<f;h++){const d=Math.pow(2,u);a.push(d);let _=1/d;h>o-Ys?_=v0[h-o+Ys-1]:h===0&&(_=0),s.push(_);const g=1/(d-2),v=-g,m=1+g,x=[v,v,m,v,m,m,v,v,m,m,v,m],M=6,A=6,C=3,y=2,S=1,B=new Float32Array(C*A*M),P=new Float32Array(y*A*M),R=new Float32Array(S*A*M);for(let I=0;I<M;I++){const O=I%3*2/3-1,k=I>2?0:-1,D=[O,k,0,O+2/3,k,0,O+2/3,k+1,0,O,k,0,O+2/3,k+1,0,O,k+1,0];B.set(D,C*A*I),P.set(x,y*A*I);const w=[I,I,I,I,I,I];R.set(w,S*A*I)}const F=new ya;F.setAttribute("position",new Ui(B,C)),F.setAttribute("uv",new Ui(P,y)),F.setAttribute("faceIndex",new Ui(R,S)),n.push(F),u>Ys&&u--}return{lodPlanes:n,sizeLods:a,sigmas:s}}function M0(o,n,a){const s=new kr(o,n,a);return s.texture.mapping=dc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function ic(o,n,a,s,u){o.viewport.set(n,a,s,u),o.scissor.set(n,a,s,u)}function Cb(o,n,a){const s=new Float32Array(Hr),u=new ot(0,1,0);return new sr({name:"SphericalGaussianBlur",defines:{n:Hr,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:wp(),fragmentShader:`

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
		`,blending:ir,depthTest:!1,depthWrite:!1})}function E0(){return new sr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wp(),fragmentShader:`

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
		`,blending:ir,depthTest:!1,depthWrite:!1})}function T0(){return new sr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ir,depthTest:!1,depthWrite:!1})}function wp(){return`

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
	`}function wb(o){let n=new WeakMap,a=null;function s(d){if(d&&d.isTexture){const _=d.mapping,g=_===Fd||_===Hd,v=_===Ks||_===Qs;if(g||v){let m=n.get(d);const x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return a===null&&(a=new y0(o)),m=g?a.fromEquirectangular(d,m):a.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),m.texture;if(m!==void 0)return m.texture;{const M=d.image;return g&&M&&M.height>0||v&&M&&u(M)?(a===null&&(a=new y0(o)),m=g?a.fromEquirectangular(d):a.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function u(d){let _=0;const g=6;for(let v=0;v<g;v++)d[v]!==void 0&&_++;return _===g}function f(d){const _=d.target;_.removeEventListener("dispose",f);const g=n.get(_);g!==void 0&&(n.delete(_),g.dispose())}function h(){n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:h}}function Db(o){const n={};function a(s){if(n[s]!==void 0)return n[s];let u;switch(s){case"WEBGL_depth_texture":u=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":u=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":u=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":u=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:u=o.getExtension(s)}return n[s]=u,u}return{has:function(s){return a(s)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(s){const u=a(s);return u===null&&rl("THREE.WebGLRenderer: "+s+" extension not supported."),u}}}function Ub(o,n,a,s){const u={},f=new WeakMap;function h(m){const x=m.target;x.index!==null&&n.remove(x.index);for(const A in x.attributes)n.remove(x.attributes[A]);x.removeEventListener("dispose",h),delete u[x.id];const M=f.get(x);M&&(n.remove(M),f.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,a.memory.geometries--}function d(m,x){return u[x.id]===!0||(x.addEventListener("dispose",h),u[x.id]=!0,a.memory.geometries++),x}function _(m){const x=m.attributes;for(const M in x)n.update(x[M],o.ARRAY_BUFFER)}function g(m){const x=[],M=m.index,A=m.attributes.position;let C=0;if(M!==null){const B=M.array;C=M.version;for(let P=0,R=B.length;P<R;P+=3){const F=B[P+0],I=B[P+1],O=B[P+2];x.push(F,I,I,O,O,F)}}else if(A!==void 0){const B=A.array;C=A.version;for(let P=0,R=B.length/3-1;P<R;P+=3){const F=P+0,I=P+1,O=P+2;x.push(F,I,I,O,O,F)}}else return;const y=new(nS(x)?uS:lS)(x,1);y.version=C;const S=f.get(m);S&&n.remove(S),f.set(m,y)}function v(m){const x=f.get(m);if(x){const M=m.index;M!==null&&x.version<M.version&&g(m)}else g(m);return f.get(m)}return{get:d,update:_,getWireframeAttribute:v}}function Nb(o,n,a){let s;function u(x){s=x}let f,h;function d(x){f=x.type,h=x.bytesPerElement}function _(x,M){o.drawElements(s,M,f,x*h),a.update(M,s,1)}function g(x,M,A){A!==0&&(o.drawElementsInstanced(s,M,f,x*h,A),a.update(M,s,A))}function v(x,M,A){if(A===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,x,0,A);let y=0;for(let S=0;S<A;S++)y+=M[S];a.update(y,s,1)}function m(x,M,A,C){if(A===0)return;const y=n.get("WEBGL_multi_draw");if(y===null)for(let S=0;S<x.length;S++)g(x[S]/h,M[S],C[S]);else{y.multiDrawElementsInstancedWEBGL(s,M,0,f,x,0,C,0,A);let S=0;for(let B=0;B<A;B++)S+=M[B]*C[B];a.update(S,s,1)}}this.setMode=u,this.setIndex=d,this.render=_,this.renderInstances=g,this.renderMultiDraw=v,this.renderMultiDrawInstances=m}function Lb(o){const n={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,h,d){switch(a.calls++,h){case o.TRIANGLES:a.triangles+=d*(f/3);break;case o.LINES:a.lines+=d*(f/2);break;case o.LINE_STRIP:a.lines+=d*(f-1);break;case o.LINE_LOOP:a.lines+=d*f;break;case o.POINTS:a.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function u(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:n,render:a,programs:null,autoReset:!0,reset:u,update:s}}function Ob(o,n,a){const s=new WeakMap,u=new rn;function f(h,d,_){const g=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=v!==void 0?v.length:0;let x=s.get(d);if(x===void 0||x.count!==m){let w=function(){k.dispose(),s.delete(d),d.removeEventListener("dispose",w)};var M=w;x!==void 0&&x.texture.dispose();const A=d.morphAttributes.position!==void 0,C=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],B=d.morphAttributes.normal||[],P=d.morphAttributes.color||[];let R=0;A===!0&&(R=1),C===!0&&(R=2),y===!0&&(R=3);let F=d.attributes.position.count*R,I=1;F>n.maxTextureSize&&(I=Math.ceil(F/n.maxTextureSize),F=n.maxTextureSize);const O=new Float32Array(F*I*4*m),k=new iS(O,F,I,m);k.type=ga,k.needsUpdate=!0;const D=R*4;for(let V=0;V<m;V++){const it=S[V],ut=B[V],gt=P[V],lt=F*I*4*V;for(let W=0;W<it.count;W++){const at=W*D;A===!0&&(u.fromBufferAttribute(it,W),O[lt+at+0]=u.x,O[lt+at+1]=u.y,O[lt+at+2]=u.z,O[lt+at+3]=0),C===!0&&(u.fromBufferAttribute(ut,W),O[lt+at+4]=u.x,O[lt+at+5]=u.y,O[lt+at+6]=u.z,O[lt+at+7]=0),y===!0&&(u.fromBufferAttribute(gt,W),O[lt+at+8]=u.x,O[lt+at+9]=u.y,O[lt+at+10]=u.z,O[lt+at+11]=gt.itemSize===4?u.w:1)}}x={count:m,texture:k,size:new Xe(F,I)},s.set(d,x),d.addEventListener("dispose",w)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)_.getUniforms().setValue(o,"morphTexture",h.morphTexture,a);else{let A=0;for(let y=0;y<g.length;y++)A+=g[y];const C=d.morphTargetsRelative?1:1-A;_.getUniforms().setValue(o,"morphTargetBaseInfluence",C),_.getUniforms().setValue(o,"morphTargetInfluences",g)}_.getUniforms().setValue(o,"morphTargetsTexture",x.texture,a),_.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function zb(o,n,a,s){let u=new WeakMap;function f(_){const g=s.render.frame,v=_.geometry,m=n.get(_,v);if(u.get(m)!==g&&(n.update(m),u.set(m,g)),_.isInstancedMesh&&(_.hasEventListener("dispose",d)===!1&&_.addEventListener("dispose",d),u.get(_)!==g&&(a.update(_.instanceMatrix,o.ARRAY_BUFFER),_.instanceColor!==null&&a.update(_.instanceColor,o.ARRAY_BUFFER),u.set(_,g))),_.isSkinnedMesh){const x=_.skeleton;u.get(x)!==g&&(x.update(),u.set(x,g))}return m}function h(){u=new WeakMap}function d(_){const g=_.target;g.removeEventListener("dispose",d),a.remove(g.instanceMatrix),g.instanceColor!==null&&a.remove(g.instanceColor)}return{update:f,dispose:h}}const vS=new Wn,A0=new mS(1,1),SS=new iS,xS=new cE,yS=new hS,b0=[],R0=[],C0=new Float32Array(16),w0=new Float32Array(9),D0=new Float32Array(4);function eo(o,n,a){const s=o[0];if(s<=0||s>0)return o;const u=n*a;let f=b0[u];if(f===void 0&&(f=new Float32Array(u),b0[u]=f),n!==0){s.toArray(f,0);for(let h=1,d=0;h!==n;++h)d+=a,o[h].toArray(f,d)}return f}function gn(o,n){if(o.length!==n.length)return!1;for(let a=0,s=o.length;a<s;a++)if(o[a]!==n[a])return!1;return!0}function _n(o,n){for(let a=0,s=n.length;a<s;a++)o[a]=n[a]}function gc(o,n){let a=R0[n];a===void 0&&(a=new Int32Array(n),R0[n]=a);for(let s=0;s!==n;++s)a[s]=o.allocateTextureUnit();return a}function Pb(o,n){const a=this.cache;a[0]!==n&&(o.uniform1f(this.addr,n),a[0]=n)}function Ib(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2f(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(gn(a,n))return;o.uniform2fv(this.addr,n),_n(a,n)}}function Bb(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3f(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else if(n.r!==void 0)(a[0]!==n.r||a[1]!==n.g||a[2]!==n.b)&&(o.uniform3f(this.addr,n.r,n.g,n.b),a[0]=n.r,a[1]=n.g,a[2]=n.b);else{if(gn(a,n))return;o.uniform3fv(this.addr,n),_n(a,n)}}function Fb(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4f(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(gn(a,n))return;o.uniform4fv(this.addr,n),_n(a,n)}}function Hb(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(gn(a,n))return;o.uniformMatrix2fv(this.addr,!1,n),_n(a,n)}else{if(gn(a,s))return;D0.set(s),o.uniformMatrix2fv(this.addr,!1,D0),_n(a,s)}}function Gb(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(gn(a,n))return;o.uniformMatrix3fv(this.addr,!1,n),_n(a,n)}else{if(gn(a,s))return;w0.set(s),o.uniformMatrix3fv(this.addr,!1,w0),_n(a,s)}}function Vb(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(gn(a,n))return;o.uniformMatrix4fv(this.addr,!1,n),_n(a,n)}else{if(gn(a,s))return;C0.set(s),o.uniformMatrix4fv(this.addr,!1,C0),_n(a,s)}}function Xb(o,n){const a=this.cache;a[0]!==n&&(o.uniform1i(this.addr,n),a[0]=n)}function qb(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2i(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(gn(a,n))return;o.uniform2iv(this.addr,n),_n(a,n)}}function kb(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3i(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(gn(a,n))return;o.uniform3iv(this.addr,n),_n(a,n)}}function Yb(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4i(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(gn(a,n))return;o.uniform4iv(this.addr,n),_n(a,n)}}function Wb(o,n){const a=this.cache;a[0]!==n&&(o.uniform1ui(this.addr,n),a[0]=n)}function jb(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2ui(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(gn(a,n))return;o.uniform2uiv(this.addr,n),_n(a,n)}}function Zb(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3ui(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(gn(a,n))return;o.uniform3uiv(this.addr,n),_n(a,n)}}function Kb(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4ui(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(gn(a,n))return;o.uniform4uiv(this.addr,n),_n(a,n)}}function Qb(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(A0.compareFunction=eS,f=A0):f=vS,a.setTexture2D(n||f,u)}function Jb(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture3D(n||xS,u)}function $b(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTextureCube(n||yS,u)}function t1(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture2DArray(n||SS,u)}function e1(o){switch(o){case 5126:return Pb;case 35664:return Ib;case 35665:return Bb;case 35666:return Fb;case 35674:return Hb;case 35675:return Gb;case 35676:return Vb;case 5124:case 35670:return Xb;case 35667:case 35671:return qb;case 35668:case 35672:return kb;case 35669:case 35673:return Yb;case 5125:return Wb;case 36294:return jb;case 36295:return Zb;case 36296:return Kb;case 35678:case 36198:case 36298:case 36306:case 35682:return Qb;case 35679:case 36299:case 36307:return Jb;case 35680:case 36300:case 36308:case 36293:return $b;case 36289:case 36303:case 36311:case 36292:return t1}}function n1(o,n){o.uniform1fv(this.addr,n)}function i1(o,n){const a=eo(n,this.size,2);o.uniform2fv(this.addr,a)}function a1(o,n){const a=eo(n,this.size,3);o.uniform3fv(this.addr,a)}function r1(o,n){const a=eo(n,this.size,4);o.uniform4fv(this.addr,a)}function s1(o,n){const a=eo(n,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function o1(o,n){const a=eo(n,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function l1(o,n){const a=eo(n,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function u1(o,n){o.uniform1iv(this.addr,n)}function c1(o,n){o.uniform2iv(this.addr,n)}function f1(o,n){o.uniform3iv(this.addr,n)}function h1(o,n){o.uniform4iv(this.addr,n)}function d1(o,n){o.uniform1uiv(this.addr,n)}function p1(o,n){o.uniform2uiv(this.addr,n)}function m1(o,n){o.uniform3uiv(this.addr,n)}function g1(o,n){o.uniform4uiv(this.addr,n)}function _1(o,n,a){const s=this.cache,u=n.length,f=gc(a,u);gn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==u;++h)a.setTexture2D(n[h]||vS,f[h])}function v1(o,n,a){const s=this.cache,u=n.length,f=gc(a,u);gn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==u;++h)a.setTexture3D(n[h]||xS,f[h])}function S1(o,n,a){const s=this.cache,u=n.length,f=gc(a,u);gn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==u;++h)a.setTextureCube(n[h]||yS,f[h])}function x1(o,n,a){const s=this.cache,u=n.length,f=gc(a,u);gn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==u;++h)a.setTexture2DArray(n[h]||SS,f[h])}function y1(o){switch(o){case 5126:return n1;case 35664:return i1;case 35665:return a1;case 35666:return r1;case 35674:return s1;case 35675:return o1;case 35676:return l1;case 5124:case 35670:return u1;case 35667:case 35671:return c1;case 35668:case 35672:return f1;case 35669:case 35673:return h1;case 5125:return d1;case 36294:return p1;case 36295:return m1;case 36296:return g1;case 35678:case 36198:case 36298:case 36306:case 35682:return _1;case 35679:case 36299:case 36307:return v1;case 35680:case 36300:case 36308:case 36293:return S1;case 36289:case 36303:case 36311:case 36292:return x1}}class M1{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.setValue=e1(a.type)}}class E1{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=y1(a.type)}}class T1{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,a,s){const u=this.seq;for(let f=0,h=u.length;f!==h;++f){const d=u[f];d.setValue(n,a[d.id],s)}}}const bd=/(\w+)(\])?(\[|\.)?/g;function U0(o,n){o.seq.push(n),o.map[n.id]=n}function A1(o,n,a){const s=o.name,u=s.length;for(bd.lastIndex=0;;){const f=bd.exec(s),h=bd.lastIndex;let d=f[1];const _=f[2]==="]",g=f[3];if(_&&(d=d|0),g===void 0||g==="["&&h+2===u){U0(a,g===void 0?new M1(d,o,n):new E1(d,o,n));break}else{let m=a.map[d];m===void 0&&(m=new T1(d),U0(a,m)),a=m}}}class uc{constructor(n,a){this.seq=[],this.map={};const s=n.getProgramParameter(a,n.ACTIVE_UNIFORMS);for(let u=0;u<s;++u){const f=n.getActiveUniform(a,u),h=n.getUniformLocation(a,f.name);A1(f,h,this)}}setValue(n,a,s,u){const f=this.map[a];f!==void 0&&f.setValue(n,s,u)}setOptional(n,a,s){const u=a[s];u!==void 0&&this.setValue(n,s,u)}static upload(n,a,s,u){for(let f=0,h=a.length;f!==h;++f){const d=a[f],_=s[d.id];_.needsUpdate!==!1&&d.setValue(n,_.value,u)}}static seqWithValue(n,a){const s=[];for(let u=0,f=n.length;u!==f;++u){const h=n[u];h.id in a&&s.push(h)}return s}}function N0(o,n,a){const s=o.createShader(n);return o.shaderSource(s,a),o.compileShader(s),s}const b1=37297;let R1=0;function C1(o,n){const a=o.split(`
`),s=[],u=Math.max(n-6,0),f=Math.min(n+6,a.length);for(let h=u;h<f;h++){const d=h+1;s.push(`${d===n?">":" "} ${d}: ${a[h]}`)}return s.join(`
`)}const L0=new de;function w1(o){we._getMatrix(L0,we.workingColorSpace,o);const n=`mat3( ${L0.elements.map(a=>a.toFixed(4))} )`;switch(we.getTransfer(o)){case cc:return[n,"LinearTransferOETF"];case Ve:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[n,"LinearTransferOETF"]}}function O0(o,n,a){const s=o.getShaderParameter(n,o.COMPILE_STATUS),f=(o.getShaderInfoLog(n)||"").trim();if(s&&f==="")return"";const h=/ERROR: 0:(\d+)/.exec(f);if(h){const d=parseInt(h[1]);return a.toUpperCase()+`

`+f+`

`+C1(o.getShaderSource(n),d)}else return f}function D1(o,n){const a=w1(n);return[`vec4 ${o}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function U1(o,n){let a;switch(n){case IM:a="Linear";break;case BM:a="Reinhard";break;case FM:a="Cineon";break;case HM:a="ACESFilmic";break;case VM:a="AgX";break;case XM:a="Neutral";break;case GM:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),a="Linear"}return"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const ac=new ot;function N1(){we.getLuminanceCoefficients(ac);const o=ac.x.toFixed(4),n=ac.y.toFixed(4),a=ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${n}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L1(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tl).join(`
`)}function O1(o){const n=[];for(const a in o){const s=o[a];s!==!1&&n.push("#define "+a+" "+s)}return n.join(`
`)}function z1(o,n){const a={},s=o.getProgramParameter(n,o.ACTIVE_ATTRIBUTES);for(let u=0;u<s;u++){const f=o.getActiveAttrib(n,u),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),a[h]={type:f.type,location:o.getAttribLocation(n,h),locationSize:d}}return a}function tl(o){return o!==""}function z0(o,n){const a=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function P0(o,n){return o.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const P1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sp(o){return o.replace(P1,B1)}const I1=new Map;function B1(o,n){let a=pe[n];if(a===void 0){const s=I1.get(n);if(s!==void 0)a=pe[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,s);else throw new Error("Can not resolve #include <"+n+">")}return Sp(a)}const F1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function I0(o){return o.replace(F1,H1)}function H1(o,n,a,s){let u="";for(let f=parseInt(n);f<parseInt(a);f++)u+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function B0(o){let n=`precision ${o.precision} float;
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
#define LOW_PRECISION`),n}function G1(o){let n="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===q0?n="SHADOWMAP_TYPE_PCF":o.shadowMapType===gM?n="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===pa&&(n="SHADOWMAP_TYPE_VSM"),n}function V1(o){let n="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Ks:case Qs:n="ENVMAP_TYPE_CUBE";break;case dc:n="ENVMAP_TYPE_CUBE_UV";break}return n}function X1(o){let n="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===Qs&&(n="ENVMAP_MODE_REFRACTION"),n}function q1(o){let n="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case k0:n="ENVMAP_BLENDING_MULTIPLY";break;case zM:n="ENVMAP_BLENDING_MIX";break;case PM:n="ENVMAP_BLENDING_ADD";break}return n}function k1(o){const n=o.envMapCubeUVHeight;if(n===null)return null;const a=Math.log2(n)-2,s=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:s,maxMip:a}}function Y1(o,n,a,s){const u=o.getContext(),f=a.defines;let h=a.vertexShader,d=a.fragmentShader;const _=G1(a),g=V1(a),v=X1(a),m=q1(a),x=k1(a),M=L1(a),A=O1(f),C=u.createProgram();let y,S,B=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(y=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,A].filter(tl).join(`
`),y.length>0&&(y+=`
`),S=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,A].filter(tl).join(`
`),S.length>0&&(S+=`
`)):(y=[B0(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,A,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+v:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+_:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tl).join(`
`),S=[B0(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,A,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+g:"",a.envMap?"#define "+v:"",a.envMap?"#define "+m:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+_:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==ar?"#define TONE_MAPPING":"",a.toneMapping!==ar?pe.tonemapping_pars_fragment:"",a.toneMapping!==ar?U1("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,D1("linearToOutputTexel",a.outputColorSpace),N1(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(tl).join(`
`)),h=Sp(h),h=z0(h,a),h=P0(h,a),d=Sp(d),d=z0(d,a),d=P0(d,a),h=I0(h),d=I0(d),a.isRawShaderMaterial!==!0&&(B=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,S=["#define varying in",a.glslVersion===Qv?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===Qv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const P=B+y+h,R=B+S+d,F=N0(u,u.VERTEX_SHADER,P),I=N0(u,u.FRAGMENT_SHADER,R);u.attachShader(C,F),u.attachShader(C,I),a.index0AttributeName!==void 0?u.bindAttribLocation(C,0,a.index0AttributeName):a.morphTargets===!0&&u.bindAttribLocation(C,0,"position"),u.linkProgram(C);function O(V){if(o.debug.checkShaderErrors){const it=u.getProgramInfoLog(C)||"",ut=u.getShaderInfoLog(F)||"",gt=u.getShaderInfoLog(I)||"",lt=it.trim(),W=ut.trim(),at=gt.trim();let Z=!0,_t=!0;if(u.getProgramParameter(C,u.LINK_STATUS)===!1)if(Z=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,C,F,I);else{const St=O0(u,F,"vertex"),Ht=O0(u,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(C,u.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+lt+`
`+St+`
`+Ht)}else lt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",lt):(W===""||at==="")&&(_t=!1);_t&&(V.diagnostics={runnable:Z,programLog:lt,vertexShader:{log:W,prefix:y},fragmentShader:{log:at,prefix:S}})}u.deleteShader(F),u.deleteShader(I),k=new uc(u,C),D=z1(u,C)}let k;this.getUniforms=function(){return k===void 0&&O(this),k};let D;this.getAttributes=function(){return D===void 0&&O(this),D};let w=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=u.getProgramParameter(C,b1)),w},this.destroy=function(){s.releaseStatesOfProgram(this),u.deleteProgram(C),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=R1++,this.cacheKey=n,this.usedTimes=1,this.program=C,this.vertexShader=F,this.fragmentShader=I,this}let W1=0;class j1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const a=n.vertexShader,s=n.fragmentShader,u=this._getShaderStage(a),f=this._getShaderStage(s),h=this._getShaderCacheForMaterial(n);return h.has(u)===!1&&(h.add(u),u.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(n){const a=this.materialCache.get(n);for(const s of a)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const a=this.materialCache;let s=a.get(n);return s===void 0&&(s=new Set,a.set(n,s)),s}_getShaderStage(n){const a=this.shaderCache;let s=a.get(n);return s===void 0&&(s=new Z1(n),a.set(n,s)),s}}class Z1{constructor(n){this.id=W1++,this.code=n,this.usedTimes=0}}function K1(o,n,a,s,u,f,h){const d=new rS,_=new j1,g=new Set,v=[],m=u.logarithmicDepthBuffer,x=u.vertexTextures;let M=u.precision;const A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(D){return g.add(D),D===0?"uv":`uv${D}`}function y(D,w,V,it,ut){const gt=it.fog,lt=ut.geometry,W=D.isMeshStandardMaterial?it.environment:null,at=(D.isMeshStandardMaterial?a:n).get(D.envMap||W),Z=at&&at.mapping===dc?at.image.height:null,_t=A[D.type];D.precision!==null&&(M=u.getMaxPrecision(D.precision),M!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",M,"instead."));const St=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Ht=St!==void 0?St.length:0;let se=0;lt.morphAttributes.position!==void 0&&(se=1),lt.morphAttributes.normal!==void 0&&(se=2),lt.morphAttributes.color!==void 0&&(se=3);let Te,z,ct,J;if(_t){const xe=qi[_t];Te=xe.vertexShader,z=xe.fragmentShader}else Te=D.vertexShader,z=D.fragmentShader,_.update(D),ct=_.getVertexShaderID(D),J=_.getFragmentShaderID(D);const nt=o.getRenderTarget(),yt=o.state.buffers.depth.getReversed(),Ut=ut.isInstancedMesh===!0,bt=ut.isBatchedMesh===!0,Mt=!!D.map,kt=!!D.matcap,L=!!at,Fe=!!D.aoMap,ae=!!D.lightMap,Kt=!!D.bumpMap,Nt=!!D.normalMap,ne=!!D.displacementMap,Bt=!!D.emissiveMap,oe=!!D.metalnessMap,qe=!!D.roughnessMap,Ye=D.anisotropy>0,U=D.clearcoat>0,T=D.dispersion>0,tt=D.iridescence>0,dt=D.sheen>0,vt=D.transmission>0,ft=Ye&&!!D.anisotropyMap,Vt=U&&!!D.clearcoatMap,Rt=U&&!!D.clearcoatNormalMap,Wt=U&&!!D.clearcoatRoughnessMap,Zt=tt&&!!D.iridescenceMap,Tt=tt&&!!D.iridescenceThicknessMap,Lt=dt&&!!D.sheenColorMap,ee=dt&&!!D.sheenRoughnessMap,jt=!!D.specularMap,Ot=!!D.specularColorMap,ce=!!D.specularIntensityMap,G=vt&&!!D.transmissionMap,At=vt&&!!D.thicknessMap,wt=!!D.gradientMap,Gt=!!D.alphaMap,xt=D.alphaTest>0,mt=!!D.alphaHash,Yt=!!D.extensions;let ue=ar;D.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(ue=o.toneMapping);const He={shaderID:_t,shaderType:D.type,shaderName:D.name,vertexShader:Te,fragmentShader:z,defines:D.defines,customVertexShaderID:ct,customFragmentShaderID:J,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:M,batching:bt,batchingColor:bt&&ut._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&ut.instanceColor!==null,instancingMorph:Ut&&ut.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:nt===null?o.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Js,alphaToCoverage:!!D.alphaToCoverage,map:Mt,matcap:kt,envMap:L,envMapMode:L&&at.mapping,envMapCubeUVHeight:Z,aoMap:Fe,lightMap:ae,bumpMap:Kt,normalMap:Nt,displacementMap:x&&ne,emissiveMap:Bt,normalMapObjectSpace:Nt&&D.normalMapType===jM,normalMapTangentSpace:Nt&&D.normalMapType===WM,metalnessMap:oe,roughnessMap:qe,anisotropy:Ye,anisotropyMap:ft,clearcoat:U,clearcoatMap:Vt,clearcoatNormalMap:Rt,clearcoatRoughnessMap:Wt,dispersion:T,iridescence:tt,iridescenceMap:Zt,iridescenceThicknessMap:Tt,sheen:dt,sheenColorMap:Lt,sheenRoughnessMap:ee,specularMap:jt,specularColorMap:Ot,specularIntensityMap:ce,transmission:vt,transmissionMap:G,thicknessMap:At,gradientMap:wt,opaque:D.transparent===!1&&D.blending===Ws&&D.alphaToCoverage===!1,alphaMap:Gt,alphaTest:xt,alphaHash:mt,combine:D.combine,mapUv:Mt&&C(D.map.channel),aoMapUv:Fe&&C(D.aoMap.channel),lightMapUv:ae&&C(D.lightMap.channel),bumpMapUv:Kt&&C(D.bumpMap.channel),normalMapUv:Nt&&C(D.normalMap.channel),displacementMapUv:ne&&C(D.displacementMap.channel),emissiveMapUv:Bt&&C(D.emissiveMap.channel),metalnessMapUv:oe&&C(D.metalnessMap.channel),roughnessMapUv:qe&&C(D.roughnessMap.channel),anisotropyMapUv:ft&&C(D.anisotropyMap.channel),clearcoatMapUv:Vt&&C(D.clearcoatMap.channel),clearcoatNormalMapUv:Rt&&C(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Wt&&C(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Zt&&C(D.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&C(D.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&C(D.sheenColorMap.channel),sheenRoughnessMapUv:ee&&C(D.sheenRoughnessMap.channel),specularMapUv:jt&&C(D.specularMap.channel),specularColorMapUv:Ot&&C(D.specularColorMap.channel),specularIntensityMapUv:ce&&C(D.specularIntensityMap.channel),transmissionMapUv:G&&C(D.transmissionMap.channel),thicknessMapUv:At&&C(D.thicknessMap.channel),alphaMapUv:Gt&&C(D.alphaMap.channel),vertexTangents:!!lt.attributes.tangent&&(Nt||Ye),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,pointsUvs:ut.isPoints===!0&&!!lt.attributes.uv&&(Mt||Gt),fog:!!gt,useFog:D.fog===!0,fogExp2:!!gt&&gt.isFogExp2,flatShading:D.flatShading===!0&&D.wireframe===!1,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:yt,skinning:ut.isSkinnedMesh===!0,morphTargets:lt.morphAttributes.position!==void 0,morphNormals:lt.morphAttributes.normal!==void 0,morphColors:lt.morphAttributes.color!==void 0,morphTargetsCount:Ht,morphTextureStride:se,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&V.length>0,shadowMapType:o.shadowMap.type,toneMapping:ue,decodeVideoTexture:Mt&&D.map.isVideoTexture===!0&&we.getTransfer(D.map.colorSpace)===Ve,decodeVideoTextureEmissive:Bt&&D.emissiveMap.isVideoTexture===!0&&we.getTransfer(D.emissiveMap.colorSpace)===Ve,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===ma,flipSided:D.side===Yn,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:Yt&&D.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&D.extensions.multiDraw===!0||bt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return He.vertexUv1s=g.has(1),He.vertexUv2s=g.has(2),He.vertexUv3s=g.has(3),g.clear(),He}function S(D){const w=[];if(D.shaderID?w.push(D.shaderID):(w.push(D.customVertexShaderID),w.push(D.customFragmentShaderID)),D.defines!==void 0)for(const V in D.defines)w.push(V),w.push(D.defines[V]);return D.isRawShaderMaterial===!1&&(B(w,D),P(w,D),w.push(o.outputColorSpace)),w.push(D.customProgramCacheKey),w.join()}function B(D,w){D.push(w.precision),D.push(w.outputColorSpace),D.push(w.envMapMode),D.push(w.envMapCubeUVHeight),D.push(w.mapUv),D.push(w.alphaMapUv),D.push(w.lightMapUv),D.push(w.aoMapUv),D.push(w.bumpMapUv),D.push(w.normalMapUv),D.push(w.displacementMapUv),D.push(w.emissiveMapUv),D.push(w.metalnessMapUv),D.push(w.roughnessMapUv),D.push(w.anisotropyMapUv),D.push(w.clearcoatMapUv),D.push(w.clearcoatNormalMapUv),D.push(w.clearcoatRoughnessMapUv),D.push(w.iridescenceMapUv),D.push(w.iridescenceThicknessMapUv),D.push(w.sheenColorMapUv),D.push(w.sheenRoughnessMapUv),D.push(w.specularMapUv),D.push(w.specularColorMapUv),D.push(w.specularIntensityMapUv),D.push(w.transmissionMapUv),D.push(w.thicknessMapUv),D.push(w.combine),D.push(w.fogExp2),D.push(w.sizeAttenuation),D.push(w.morphTargetsCount),D.push(w.morphAttributeCount),D.push(w.numDirLights),D.push(w.numPointLights),D.push(w.numSpotLights),D.push(w.numSpotLightMaps),D.push(w.numHemiLights),D.push(w.numRectAreaLights),D.push(w.numDirLightShadows),D.push(w.numPointLightShadows),D.push(w.numSpotLightShadows),D.push(w.numSpotLightShadowsWithMaps),D.push(w.numLightProbes),D.push(w.shadowMapType),D.push(w.toneMapping),D.push(w.numClippingPlanes),D.push(w.numClipIntersection),D.push(w.depthPacking)}function P(D,w){d.disableAll(),w.supportsVertexTextures&&d.enable(0),w.instancing&&d.enable(1),w.instancingColor&&d.enable(2),w.instancingMorph&&d.enable(3),w.matcap&&d.enable(4),w.envMap&&d.enable(5),w.normalMapObjectSpace&&d.enable(6),w.normalMapTangentSpace&&d.enable(7),w.clearcoat&&d.enable(8),w.iridescence&&d.enable(9),w.alphaTest&&d.enable(10),w.vertexColors&&d.enable(11),w.vertexAlphas&&d.enable(12),w.vertexUv1s&&d.enable(13),w.vertexUv2s&&d.enable(14),w.vertexUv3s&&d.enable(15),w.vertexTangents&&d.enable(16),w.anisotropy&&d.enable(17),w.alphaHash&&d.enable(18),w.batching&&d.enable(19),w.dispersion&&d.enable(20),w.batchingColor&&d.enable(21),w.gradientMap&&d.enable(22),D.push(d.mask),d.disableAll(),w.fog&&d.enable(0),w.useFog&&d.enable(1),w.flatShading&&d.enable(2),w.logarithmicDepthBuffer&&d.enable(3),w.reversedDepthBuffer&&d.enable(4),w.skinning&&d.enable(5),w.morphTargets&&d.enable(6),w.morphNormals&&d.enable(7),w.morphColors&&d.enable(8),w.premultipliedAlpha&&d.enable(9),w.shadowMapEnabled&&d.enable(10),w.doubleSided&&d.enable(11),w.flipSided&&d.enable(12),w.useDepthPacking&&d.enable(13),w.dithering&&d.enable(14),w.transmission&&d.enable(15),w.sheen&&d.enable(16),w.opaque&&d.enable(17),w.pointsUvs&&d.enable(18),w.decodeVideoTexture&&d.enable(19),w.decodeVideoTextureEmissive&&d.enable(20),w.alphaToCoverage&&d.enable(21),D.push(d.mask)}function R(D){const w=A[D.type];let V;if(w){const it=qi[w];V=EE.clone(it.uniforms)}else V=D.uniforms;return V}function F(D,w){let V;for(let it=0,ut=v.length;it<ut;it++){const gt=v[it];if(gt.cacheKey===w){V=gt,++V.usedTimes;break}}return V===void 0&&(V=new Y1(o,w,D,f),v.push(V)),V}function I(D){if(--D.usedTimes===0){const w=v.indexOf(D);v[w]=v[v.length-1],v.pop(),D.destroy()}}function O(D){_.remove(D)}function k(){_.dispose()}return{getParameters:y,getProgramCacheKey:S,getUniforms:R,acquireProgram:F,releaseProgram:I,releaseShaderCache:O,programs:v,dispose:k}}function Q1(){let o=new WeakMap;function n(h){return o.has(h)}function a(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function u(h,d,_){o.get(h)[d]=_}function f(){o=new WeakMap}return{has:n,get:a,remove:s,update:u,dispose:f}}function J1(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.material.id!==n.material.id?o.material.id-n.material.id:o.z!==n.z?o.z-n.z:o.id-n.id}function F0(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.z!==n.z?n.z-o.z:o.id-n.id}function H0(){const o=[];let n=0;const a=[],s=[],u=[];function f(){n=0,a.length=0,s.length=0,u.length=0}function h(m,x,M,A,C,y){let S=o[n];return S===void 0?(S={id:m.id,object:m,geometry:x,material:M,groupOrder:A,renderOrder:m.renderOrder,z:C,group:y},o[n]=S):(S.id=m.id,S.object=m,S.geometry=x,S.material=M,S.groupOrder=A,S.renderOrder=m.renderOrder,S.z=C,S.group=y),n++,S}function d(m,x,M,A,C,y){const S=h(m,x,M,A,C,y);M.transmission>0?s.push(S):M.transparent===!0?u.push(S):a.push(S)}function _(m,x,M,A,C,y){const S=h(m,x,M,A,C,y);M.transmission>0?s.unshift(S):M.transparent===!0?u.unshift(S):a.unshift(S)}function g(m,x){a.length>1&&a.sort(m||J1),s.length>1&&s.sort(x||F0),u.length>1&&u.sort(x||F0)}function v(){for(let m=n,x=o.length;m<x;m++){const M=o[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:a,transmissive:s,transparent:u,init:f,push:d,unshift:_,finish:v,sort:g}}function $1(){let o=new WeakMap;function n(s,u){const f=o.get(s);let h;return f===void 0?(h=new H0,o.set(s,[h])):u>=f.length?(h=new H0,f.push(h)):h=f[u],h}function a(){o=new WeakMap}return{get:n,dispose:a}}function tR(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={direction:new ot,color:new Be};break;case"SpotLight":a={position:new ot,direction:new ot,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new ot,color:new Be,distance:0,decay:0};break;case"HemisphereLight":a={direction:new ot,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":a={color:new Be,position:new ot,halfWidth:new ot,halfHeight:new ot};break}return o[n.id]=a,a}}}function eR(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[n.id]=a,a}}}let nR=0;function iR(o,n){return(n.castShadow?2:0)-(o.castShadow?2:0)+(n.map?1:0)-(o.map?1:0)}function aR(o){const n=new tR,a=eR(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)s.probe.push(new ot);const u=new ot,f=new hn,h=new hn;function d(g){let v=0,m=0,x=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let M=0,A=0,C=0,y=0,S=0,B=0,P=0,R=0,F=0,I=0,O=0;g.sort(iR);for(let D=0,w=g.length;D<w;D++){const V=g[D],it=V.color,ut=V.intensity,gt=V.distance,lt=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)v+=it.r*ut,m+=it.g*ut,x+=it.b*ut;else if(V.isLightProbe){for(let W=0;W<9;W++)s.probe[W].addScaledVector(V.sh.coefficients[W],ut);O++}else if(V.isDirectionalLight){const W=n.get(V);if(W.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const at=V.shadow,Z=a.get(V);Z.shadowIntensity=at.intensity,Z.shadowBias=at.bias,Z.shadowNormalBias=at.normalBias,Z.shadowRadius=at.radius,Z.shadowMapSize=at.mapSize,s.directionalShadow[M]=Z,s.directionalShadowMap[M]=lt,s.directionalShadowMatrix[M]=V.shadow.matrix,B++}s.directional[M]=W,M++}else if(V.isSpotLight){const W=n.get(V);W.position.setFromMatrixPosition(V.matrixWorld),W.color.copy(it).multiplyScalar(ut),W.distance=gt,W.coneCos=Math.cos(V.angle),W.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),W.decay=V.decay,s.spot[C]=W;const at=V.shadow;if(V.map&&(s.spotLightMap[F]=V.map,F++,at.updateMatrices(V),V.castShadow&&I++),s.spotLightMatrix[C]=at.matrix,V.castShadow){const Z=a.get(V);Z.shadowIntensity=at.intensity,Z.shadowBias=at.bias,Z.shadowNormalBias=at.normalBias,Z.shadowRadius=at.radius,Z.shadowMapSize=at.mapSize,s.spotShadow[C]=Z,s.spotShadowMap[C]=lt,R++}C++}else if(V.isRectAreaLight){const W=n.get(V);W.color.copy(it).multiplyScalar(ut),W.halfWidth.set(V.width*.5,0,0),W.halfHeight.set(0,V.height*.5,0),s.rectArea[y]=W,y++}else if(V.isPointLight){const W=n.get(V);if(W.color.copy(V.color).multiplyScalar(V.intensity),W.distance=V.distance,W.decay=V.decay,V.castShadow){const at=V.shadow,Z=a.get(V);Z.shadowIntensity=at.intensity,Z.shadowBias=at.bias,Z.shadowNormalBias=at.normalBias,Z.shadowRadius=at.radius,Z.shadowMapSize=at.mapSize,Z.shadowCameraNear=at.camera.near,Z.shadowCameraFar=at.camera.far,s.pointShadow[A]=Z,s.pointShadowMap[A]=lt,s.pointShadowMatrix[A]=V.shadow.matrix,P++}s.point[A]=W,A++}else if(V.isHemisphereLight){const W=n.get(V);W.skyColor.copy(V.color).multiplyScalar(ut),W.groundColor.copy(V.groundColor).multiplyScalar(ut),s.hemi[S]=W,S++}}y>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Pt.LTC_FLOAT_1,s.rectAreaLTC2=Pt.LTC_FLOAT_2):(s.rectAreaLTC1=Pt.LTC_HALF_1,s.rectAreaLTC2=Pt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=m,s.ambient[2]=x;const k=s.hash;(k.directionalLength!==M||k.pointLength!==A||k.spotLength!==C||k.rectAreaLength!==y||k.hemiLength!==S||k.numDirectionalShadows!==B||k.numPointShadows!==P||k.numSpotShadows!==R||k.numSpotMaps!==F||k.numLightProbes!==O)&&(s.directional.length=M,s.spot.length=C,s.rectArea.length=y,s.point.length=A,s.hemi.length=S,s.directionalShadow.length=B,s.directionalShadowMap.length=B,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=B,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=R+F-I,s.spotLightMap.length=F,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=O,k.directionalLength=M,k.pointLength=A,k.spotLength=C,k.rectAreaLength=y,k.hemiLength=S,k.numDirectionalShadows=B,k.numPointShadows=P,k.numSpotShadows=R,k.numSpotMaps=F,k.numLightProbes=O,s.version=nR++)}function _(g,v){let m=0,x=0,M=0,A=0,C=0;const y=v.matrixWorldInverse;for(let S=0,B=g.length;S<B;S++){const P=g[S];if(P.isDirectionalLight){const R=s.directional[m];R.direction.setFromMatrixPosition(P.matrixWorld),u.setFromMatrixPosition(P.target.matrixWorld),R.direction.sub(u),R.direction.transformDirection(y),m++}else if(P.isSpotLight){const R=s.spot[M];R.position.setFromMatrixPosition(P.matrixWorld),R.position.applyMatrix4(y),R.direction.setFromMatrixPosition(P.matrixWorld),u.setFromMatrixPosition(P.target.matrixWorld),R.direction.sub(u),R.direction.transformDirection(y),M++}else if(P.isRectAreaLight){const R=s.rectArea[A];R.position.setFromMatrixPosition(P.matrixWorld),R.position.applyMatrix4(y),h.identity(),f.copy(P.matrixWorld),f.premultiply(y),h.extractRotation(f),R.halfWidth.set(P.width*.5,0,0),R.halfHeight.set(0,P.height*.5,0),R.halfWidth.applyMatrix4(h),R.halfHeight.applyMatrix4(h),A++}else if(P.isPointLight){const R=s.point[x];R.position.setFromMatrixPosition(P.matrixWorld),R.position.applyMatrix4(y),x++}else if(P.isHemisphereLight){const R=s.hemi[C];R.direction.setFromMatrixPosition(P.matrixWorld),R.direction.transformDirection(y),C++}}}return{setup:d,setupView:_,state:s}}function G0(o){const n=new aR(o),a=[],s=[];function u(v){g.camera=v,a.length=0,s.length=0}function f(v){a.push(v)}function h(v){s.push(v)}function d(){n.setup(a)}function _(v){n.setupView(a,v)}const g={lightsArray:a,shadowsArray:s,camera:null,lights:n,transmissionRenderTarget:{}};return{init:u,state:g,setupLights:d,setupLightsView:_,pushLight:f,pushShadow:h}}function rR(o){let n=new WeakMap;function a(u,f=0){const h=n.get(u);let d;return h===void 0?(d=new G0(o),n.set(u,[d])):f>=h.length?(d=new G0(o),h.push(d)):d=h[f],d}function s(){n=new WeakMap}return{get:a,dispose:s}}const sR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oR=`uniform sampler2D shadow_pass;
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
}`;function lR(o,n,a){let s=new dS;const u=new Xe,f=new Xe,h=new rn,d=new OE({depthPacking:YM}),_=new zE,g={},v=a.maxTextureSize,m={[rr]:Yn,[Yn]:rr,[ma]:ma},x=new sr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:sR,fragmentShader:oR}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const A=new ya;A.setAttribute("position",new Ui(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new _a(A,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=q0;let S=this.type;this.render=function(I,O,k){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||I.length===0)return;const D=o.getRenderTarget(),w=o.getActiveCubeFace(),V=o.getActiveMipmapLevel(),it=o.state;it.setBlending(ir),it.buffers.depth.getReversed()===!0?it.buffers.color.setClear(0,0,0,0):it.buffers.color.setClear(1,1,1,1),it.buffers.depth.setTest(!0),it.setScissorTest(!1);const ut=S!==pa&&this.type===pa,gt=S===pa&&this.type!==pa;for(let lt=0,W=I.length;lt<W;lt++){const at=I[lt],Z=at.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;u.copy(Z.mapSize);const _t=Z.getFrameExtents();if(u.multiply(_t),f.copy(Z.mapSize),(u.x>v||u.y>v)&&(u.x>v&&(f.x=Math.floor(v/_t.x),u.x=f.x*_t.x,Z.mapSize.x=f.x),u.y>v&&(f.y=Math.floor(v/_t.y),u.y=f.y*_t.y,Z.mapSize.y=f.y)),Z.map===null||ut===!0||gt===!0){const Ht=this.type!==pa?{minFilter:Di,magFilter:Di}:{};Z.map!==null&&Z.map.dispose(),Z.map=new kr(u.x,u.y,Ht),Z.map.texture.name=at.name+".shadowMap",Z.camera.updateProjectionMatrix()}o.setRenderTarget(Z.map),o.clear();const St=Z.getViewportCount();for(let Ht=0;Ht<St;Ht++){const se=Z.getViewport(Ht);h.set(f.x*se.x,f.y*se.y,f.x*se.z,f.y*se.w),it.viewport(h),Z.updateMatrices(at,Ht),s=Z.getFrustum(),R(O,k,Z.camera,at,this.type)}Z.isPointLightShadow!==!0&&this.type===pa&&B(Z,k),Z.needsUpdate=!1}S=this.type,y.needsUpdate=!1,o.setRenderTarget(D,w,V)};function B(I,O){const k=n.update(C);x.defines.VSM_SAMPLES!==I.blurSamples&&(x.defines.VSM_SAMPLES=I.blurSamples,M.defines.VSM_SAMPLES=I.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new kr(u.x,u.y)),x.uniforms.shadow_pass.value=I.map.texture,x.uniforms.resolution.value=I.mapSize,x.uniforms.radius.value=I.radius,o.setRenderTarget(I.mapPass),o.clear(),o.renderBufferDirect(O,null,k,x,C,null),M.uniforms.shadow_pass.value=I.mapPass.texture,M.uniforms.resolution.value=I.mapSize,M.uniforms.radius.value=I.radius,o.setRenderTarget(I.map),o.clear(),o.renderBufferDirect(O,null,k,M,C,null)}function P(I,O,k,D){let w=null;const V=k.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(V!==void 0)w=V;else if(w=k.isPointLight===!0?_:d,o.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const it=w.uuid,ut=O.uuid;let gt=g[it];gt===void 0&&(gt={},g[it]=gt);let lt=gt[ut];lt===void 0&&(lt=w.clone(),gt[ut]=lt,O.addEventListener("dispose",F)),w=lt}if(w.visible=O.visible,w.wireframe=O.wireframe,D===pa?w.side=O.shadowSide!==null?O.shadowSide:O.side:w.side=O.shadowSide!==null?O.shadowSide:m[O.side],w.alphaMap=O.alphaMap,w.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,w.map=O.map,w.clipShadows=O.clipShadows,w.clippingPlanes=O.clippingPlanes,w.clipIntersection=O.clipIntersection,w.displacementMap=O.displacementMap,w.displacementScale=O.displacementScale,w.displacementBias=O.displacementBias,w.wireframeLinewidth=O.wireframeLinewidth,w.linewidth=O.linewidth,k.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const it=o.properties.get(w);it.light=k}return w}function R(I,O,k,D,w){if(I.visible===!1)return;if(I.layers.test(O.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&w===pa)&&(!I.frustumCulled||s.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,I.matrixWorld);const ut=n.update(I),gt=I.material;if(Array.isArray(gt)){const lt=ut.groups;for(let W=0,at=lt.length;W<at;W++){const Z=lt[W],_t=gt[Z.materialIndex];if(_t&&_t.visible){const St=P(I,_t,D,w);I.onBeforeShadow(o,I,O,k,ut,St,Z),o.renderBufferDirect(k,null,ut,St,I,Z),I.onAfterShadow(o,I,O,k,ut,St,Z)}}}else if(gt.visible){const lt=P(I,gt,D,w);I.onBeforeShadow(o,I,O,k,ut,lt,null),o.renderBufferDirect(k,null,ut,lt,I,null),I.onAfterShadow(o,I,O,k,ut,lt,null)}}const it=I.children;for(let ut=0,gt=it.length;ut<gt;ut++)R(it[ut],O,k,D,w)}function F(I){I.target.removeEventListener("dispose",F);for(const k in g){const D=g[k],w=I.target.uuid;w in D&&(D[w].dispose(),delete D[w])}}}const uR={[Nd]:Ld,[Od]:Id,[zd]:Bd,[Zs]:Pd,[Ld]:Nd,[Id]:Od,[Bd]:zd,[Pd]:Zs};function cR(o,n){function a(){let G=!1;const At=new rn;let wt=null;const Gt=new rn(0,0,0,0);return{setMask:function(xt){wt!==xt&&!G&&(o.colorMask(xt,xt,xt,xt),wt=xt)},setLocked:function(xt){G=xt},setClear:function(xt,mt,Yt,ue,He){He===!0&&(xt*=ue,mt*=ue,Yt*=ue),At.set(xt,mt,Yt,ue),Gt.equals(At)===!1&&(o.clearColor(xt,mt,Yt,ue),Gt.copy(At))},reset:function(){G=!1,wt=null,Gt.set(-1,0,0,0)}}}function s(){let G=!1,At=!1,wt=null,Gt=null,xt=null;return{setReversed:function(mt){if(At!==mt){const Yt=n.get("EXT_clip_control");mt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),At=mt;const ue=xt;xt=null,this.setClear(ue)}},getReversed:function(){return At},setTest:function(mt){mt?nt(o.DEPTH_TEST):yt(o.DEPTH_TEST)},setMask:function(mt){wt!==mt&&!G&&(o.depthMask(mt),wt=mt)},setFunc:function(mt){if(At&&(mt=uR[mt]),Gt!==mt){switch(mt){case Nd:o.depthFunc(o.NEVER);break;case Ld:o.depthFunc(o.ALWAYS);break;case Od:o.depthFunc(o.LESS);break;case Zs:o.depthFunc(o.LEQUAL);break;case zd:o.depthFunc(o.EQUAL);break;case Pd:o.depthFunc(o.GEQUAL);break;case Id:o.depthFunc(o.GREATER);break;case Bd:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Gt=mt}},setLocked:function(mt){G=mt},setClear:function(mt){xt!==mt&&(At&&(mt=1-mt),o.clearDepth(mt),xt=mt)},reset:function(){G=!1,wt=null,Gt=null,xt=null,At=!1}}}function u(){let G=!1,At=null,wt=null,Gt=null,xt=null,mt=null,Yt=null,ue=null,He=null;return{setTest:function(xe){G||(xe?nt(o.STENCIL_TEST):yt(o.STENCIL_TEST))},setMask:function(xe){At!==xe&&!G&&(o.stencilMask(xe),At=xe)},setFunc:function(xe,Je,dn){(wt!==xe||Gt!==Je||xt!==dn)&&(o.stencilFunc(xe,Je,dn),wt=xe,Gt=Je,xt=dn)},setOp:function(xe,Je,dn){(mt!==xe||Yt!==Je||ue!==dn)&&(o.stencilOp(xe,Je,dn),mt=xe,Yt=Je,ue=dn)},setLocked:function(xe){G=xe},setClear:function(xe){He!==xe&&(o.clearStencil(xe),He=xe)},reset:function(){G=!1,At=null,wt=null,Gt=null,xt=null,mt=null,Yt=null,ue=null,He=null}}}const f=new a,h=new s,d=new u,_=new WeakMap,g=new WeakMap;let v={},m={},x=new WeakMap,M=[],A=null,C=!1,y=null,S=null,B=null,P=null,R=null,F=null,I=null,O=new Be(0,0,0),k=0,D=!1,w=null,V=null,it=null,ut=null,gt=null;const lt=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,at=0;const Z=o.getParameter(o.VERSION);Z.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(Z)[1]),W=at>=1):Z.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),W=at>=2);let _t=null,St={};const Ht=o.getParameter(o.SCISSOR_BOX),se=o.getParameter(o.VIEWPORT),Te=new rn().fromArray(Ht),z=new rn().fromArray(se);function ct(G,At,wt,Gt){const xt=new Uint8Array(4),mt=o.createTexture();o.bindTexture(G,mt),o.texParameteri(G,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(G,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Yt=0;Yt<wt;Yt++)G===o.TEXTURE_3D||G===o.TEXTURE_2D_ARRAY?o.texImage3D(At,0,o.RGBA,1,1,Gt,0,o.RGBA,o.UNSIGNED_BYTE,xt):o.texImage2D(At+Yt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,xt);return mt}const J={};J[o.TEXTURE_2D]=ct(o.TEXTURE_2D,o.TEXTURE_2D,1),J[o.TEXTURE_CUBE_MAP]=ct(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[o.TEXTURE_2D_ARRAY]=ct(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),J[o.TEXTURE_3D]=ct(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),nt(o.DEPTH_TEST),h.setFunc(Zs),Kt(!1),Nt(kv),nt(o.CULL_FACE),Fe(ir);function nt(G){v[G]!==!0&&(o.enable(G),v[G]=!0)}function yt(G){v[G]!==!1&&(o.disable(G),v[G]=!1)}function Ut(G,At){return m[G]!==At?(o.bindFramebuffer(G,At),m[G]=At,G===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=At),G===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=At),!0):!1}function bt(G,At){let wt=M,Gt=!1;if(G){wt=x.get(At),wt===void 0&&(wt=[],x.set(At,wt));const xt=G.textures;if(wt.length!==xt.length||wt[0]!==o.COLOR_ATTACHMENT0){for(let mt=0,Yt=xt.length;mt<Yt;mt++)wt[mt]=o.COLOR_ATTACHMENT0+mt;wt.length=xt.length,Gt=!0}}else wt[0]!==o.BACK&&(wt[0]=o.BACK,Gt=!0);Gt&&o.drawBuffers(wt)}function Mt(G){return A!==G?(o.useProgram(G),A=G,!0):!1}const kt={[Fr]:o.FUNC_ADD,[vM]:o.FUNC_SUBTRACT,[SM]:o.FUNC_REVERSE_SUBTRACT};kt[xM]=o.MIN,kt[yM]=o.MAX;const L={[MM]:o.ZERO,[EM]:o.ONE,[TM]:o.SRC_COLOR,[Dd]:o.SRC_ALPHA,[DM]:o.SRC_ALPHA_SATURATE,[CM]:o.DST_COLOR,[bM]:o.DST_ALPHA,[AM]:o.ONE_MINUS_SRC_COLOR,[Ud]:o.ONE_MINUS_SRC_ALPHA,[wM]:o.ONE_MINUS_DST_COLOR,[RM]:o.ONE_MINUS_DST_ALPHA,[UM]:o.CONSTANT_COLOR,[NM]:o.ONE_MINUS_CONSTANT_COLOR,[LM]:o.CONSTANT_ALPHA,[OM]:o.ONE_MINUS_CONSTANT_ALPHA};function Fe(G,At,wt,Gt,xt,mt,Yt,ue,He,xe){if(G===ir){C===!0&&(yt(o.BLEND),C=!1);return}if(C===!1&&(nt(o.BLEND),C=!0),G!==_M){if(G!==y||xe!==D){if((S!==Fr||R!==Fr)&&(o.blendEquation(o.FUNC_ADD),S=Fr,R=Fr),xe)switch(G){case Ws:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Yv:o.blendFunc(o.ONE,o.ONE);break;case Wv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case jv:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ws:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Yv:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Wv:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jv:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}B=null,P=null,F=null,I=null,O.set(0,0,0),k=0,y=G,D=xe}return}xt=xt||At,mt=mt||wt,Yt=Yt||Gt,(At!==S||xt!==R)&&(o.blendEquationSeparate(kt[At],kt[xt]),S=At,R=xt),(wt!==B||Gt!==P||mt!==F||Yt!==I)&&(o.blendFuncSeparate(L[wt],L[Gt],L[mt],L[Yt]),B=wt,P=Gt,F=mt,I=Yt),(ue.equals(O)===!1||He!==k)&&(o.blendColor(ue.r,ue.g,ue.b,He),O.copy(ue),k=He),y=G,D=!1}function ae(G,At){G.side===ma?yt(o.CULL_FACE):nt(o.CULL_FACE);let wt=G.side===Yn;At&&(wt=!wt),Kt(wt),G.blending===Ws&&G.transparent===!1?Fe(ir):Fe(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),h.setFunc(G.depthFunc),h.setTest(G.depthTest),h.setMask(G.depthWrite),f.setMask(G.colorWrite);const Gt=G.stencilWrite;d.setTest(Gt),Gt&&(d.setMask(G.stencilWriteMask),d.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),d.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Bt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?nt(o.SAMPLE_ALPHA_TO_COVERAGE):yt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(G){w!==G&&(G?o.frontFace(o.CW):o.frontFace(o.CCW),w=G)}function Nt(G){G!==pM?(nt(o.CULL_FACE),G!==V&&(G===kv?o.cullFace(o.BACK):G===mM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):yt(o.CULL_FACE),V=G}function ne(G){G!==it&&(W&&o.lineWidth(G),it=G)}function Bt(G,At,wt){G?(nt(o.POLYGON_OFFSET_FILL),(ut!==At||gt!==wt)&&(o.polygonOffset(At,wt),ut=At,gt=wt)):yt(o.POLYGON_OFFSET_FILL)}function oe(G){G?nt(o.SCISSOR_TEST):yt(o.SCISSOR_TEST)}function qe(G){G===void 0&&(G=o.TEXTURE0+lt-1),_t!==G&&(o.activeTexture(G),_t=G)}function Ye(G,At,wt){wt===void 0&&(_t===null?wt=o.TEXTURE0+lt-1:wt=_t);let Gt=St[wt];Gt===void 0&&(Gt={type:void 0,texture:void 0},St[wt]=Gt),(Gt.type!==G||Gt.texture!==At)&&(_t!==wt&&(o.activeTexture(wt),_t=wt),o.bindTexture(G,At||J[G]),Gt.type=G,Gt.texture=At)}function U(){const G=St[_t];G!==void 0&&G.type!==void 0&&(o.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function T(){try{o.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function tt(){try{o.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function dt(){try{o.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function vt(){try{o.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ft(){try{o.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Vt(){try{o.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Rt(){try{o.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Wt(){try{o.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Zt(){try{o.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Tt(){try{o.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Lt(G){Te.equals(G)===!1&&(o.scissor(G.x,G.y,G.z,G.w),Te.copy(G))}function ee(G){z.equals(G)===!1&&(o.viewport(G.x,G.y,G.z,G.w),z.copy(G))}function jt(G,At){let wt=g.get(At);wt===void 0&&(wt=new WeakMap,g.set(At,wt));let Gt=wt.get(G);Gt===void 0&&(Gt=o.getUniformBlockIndex(At,G.name),wt.set(G,Gt))}function Ot(G,At){const Gt=g.get(At).get(G);_.get(At)!==Gt&&(o.uniformBlockBinding(At,Gt,G.__bindingPointIndex),_.set(At,Gt))}function ce(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},_t=null,St={},m={},x=new WeakMap,M=[],A=null,C=!1,y=null,S=null,B=null,P=null,R=null,F=null,I=null,O=new Be(0,0,0),k=0,D=!1,w=null,V=null,it=null,ut=null,gt=null,Te.set(0,0,o.canvas.width,o.canvas.height),z.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:nt,disable:yt,bindFramebuffer:Ut,drawBuffers:bt,useProgram:Mt,setBlending:Fe,setMaterial:ae,setFlipSided:Kt,setCullFace:Nt,setLineWidth:ne,setPolygonOffset:Bt,setScissorTest:oe,activeTexture:qe,bindTexture:Ye,unbindTexture:U,compressedTexImage2D:T,compressedTexImage3D:tt,texImage2D:Zt,texImage3D:Tt,updateUBOMapping:jt,uniformBlockBinding:Ot,texStorage2D:Rt,texStorage3D:Wt,texSubImage2D:dt,texSubImage3D:vt,compressedTexSubImage2D:ft,compressedTexSubImage3D:Vt,scissor:Lt,viewport:ee,reset:ce}}function fR(o,n,a,s,u,f,h){const d=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,_=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Xe,v=new WeakMap;let m;const x=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(U,T){return M?new OffscreenCanvas(U,T):hc("canvas")}function C(U,T,tt){let dt=1;const vt=Ye(U);if((vt.width>tt||vt.height>tt)&&(dt=tt/Math.max(vt.width,vt.height)),dt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const ft=Math.floor(dt*vt.width),Vt=Math.floor(dt*vt.height);m===void 0&&(m=A(ft,Vt));const Rt=T?A(ft,Vt):m;return Rt.width=ft,Rt.height=Vt,Rt.getContext("2d").drawImage(U,0,0,ft,Vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+ft+"x"+Vt+")."),Rt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),U;return U}function y(U){return U.generateMipmaps}function S(U){o.generateMipmap(U)}function B(U){return U.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?o.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function P(U,T,tt,dt,vt=!1){if(U!==null){if(o[U]!==void 0)return o[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ft=T;if(T===o.RED&&(tt===o.FLOAT&&(ft=o.R32F),tt===o.HALF_FLOAT&&(ft=o.R16F),tt===o.UNSIGNED_BYTE&&(ft=o.R8)),T===o.RED_INTEGER&&(tt===o.UNSIGNED_BYTE&&(ft=o.R8UI),tt===o.UNSIGNED_SHORT&&(ft=o.R16UI),tt===o.UNSIGNED_INT&&(ft=o.R32UI),tt===o.BYTE&&(ft=o.R8I),tt===o.SHORT&&(ft=o.R16I),tt===o.INT&&(ft=o.R32I)),T===o.RG&&(tt===o.FLOAT&&(ft=o.RG32F),tt===o.HALF_FLOAT&&(ft=o.RG16F),tt===o.UNSIGNED_BYTE&&(ft=o.RG8)),T===o.RG_INTEGER&&(tt===o.UNSIGNED_BYTE&&(ft=o.RG8UI),tt===o.UNSIGNED_SHORT&&(ft=o.RG16UI),tt===o.UNSIGNED_INT&&(ft=o.RG32UI),tt===o.BYTE&&(ft=o.RG8I),tt===o.SHORT&&(ft=o.RG16I),tt===o.INT&&(ft=o.RG32I)),T===o.RGB_INTEGER&&(tt===o.UNSIGNED_BYTE&&(ft=o.RGB8UI),tt===o.UNSIGNED_SHORT&&(ft=o.RGB16UI),tt===o.UNSIGNED_INT&&(ft=o.RGB32UI),tt===o.BYTE&&(ft=o.RGB8I),tt===o.SHORT&&(ft=o.RGB16I),tt===o.INT&&(ft=o.RGB32I)),T===o.RGBA_INTEGER&&(tt===o.UNSIGNED_BYTE&&(ft=o.RGBA8UI),tt===o.UNSIGNED_SHORT&&(ft=o.RGBA16UI),tt===o.UNSIGNED_INT&&(ft=o.RGBA32UI),tt===o.BYTE&&(ft=o.RGBA8I),tt===o.SHORT&&(ft=o.RGBA16I),tt===o.INT&&(ft=o.RGBA32I)),T===o.RGB&&(tt===o.UNSIGNED_INT_5_9_9_9_REV&&(ft=o.RGB9_E5),tt===o.UNSIGNED_INT_10F_11F_11F_REV&&(ft=o.R11F_G11F_B10F)),T===o.RGBA){const Vt=vt?cc:we.getTransfer(dt);tt===o.FLOAT&&(ft=o.RGBA32F),tt===o.HALF_FLOAT&&(ft=o.RGBA16F),tt===o.UNSIGNED_BYTE&&(ft=Vt===Ve?o.SRGB8_ALPHA8:o.RGBA8),tt===o.UNSIGNED_SHORT_4_4_4_4&&(ft=o.RGBA4),tt===o.UNSIGNED_SHORT_5_5_5_1&&(ft=o.RGB5_A1)}return(ft===o.R16F||ft===o.R32F||ft===o.RG16F||ft===o.RG32F||ft===o.RGBA16F||ft===o.RGBA32F)&&n.get("EXT_color_buffer_float"),ft}function R(U,T){let tt;return U?T===null||T===qr||T===nl?tt=o.DEPTH24_STENCIL8:T===ga?tt=o.DEPTH32F_STENCIL8:T===el&&(tt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===qr||T===nl?tt=o.DEPTH_COMPONENT24:T===ga?tt=o.DEPTH_COMPONENT32F:T===el&&(tt=o.DEPTH_COMPONENT16),tt}function F(U,T){return y(U)===!0||U.isFramebufferTexture&&U.minFilter!==Di&&U.minFilter!==ki?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function I(U){const T=U.target;T.removeEventListener("dispose",I),k(T),T.isVideoTexture&&v.delete(T)}function O(U){const T=U.target;T.removeEventListener("dispose",O),w(T)}function k(U){const T=s.get(U);if(T.__webglInit===void 0)return;const tt=U.source,dt=x.get(tt);if(dt){const vt=dt[T.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&D(U),Object.keys(dt).length===0&&x.delete(tt)}s.remove(U)}function D(U){const T=s.get(U);o.deleteTexture(T.__webglTexture);const tt=U.source,dt=x.get(tt);delete dt[T.__cacheKey],h.memory.textures--}function w(U){const T=s.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),s.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(T.__webglFramebuffer[dt]))for(let vt=0;vt<T.__webglFramebuffer[dt].length;vt++)o.deleteFramebuffer(T.__webglFramebuffer[dt][vt]);else o.deleteFramebuffer(T.__webglFramebuffer[dt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[dt])}else{if(Array.isArray(T.__webglFramebuffer))for(let dt=0;dt<T.__webglFramebuffer.length;dt++)o.deleteFramebuffer(T.__webglFramebuffer[dt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let dt=0;dt<T.__webglColorRenderbuffer.length;dt++)T.__webglColorRenderbuffer[dt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[dt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const tt=U.textures;for(let dt=0,vt=tt.length;dt<vt;dt++){const ft=s.get(tt[dt]);ft.__webglTexture&&(o.deleteTexture(ft.__webglTexture),h.memory.textures--),s.remove(tt[dt])}s.remove(U)}let V=0;function it(){V=0}function ut(){const U=V;return U>=u.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+u.maxTextures),V+=1,U}function gt(U){const T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function lt(U,T){const tt=s.get(U);if(U.isVideoTexture&&oe(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&tt.__version!==U.version){const dt=U.image;if(dt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(tt,U,T);return}}else U.isExternalTexture&&(tt.__webglTexture=U.sourceTexture?U.sourceTexture:null);a.bindTexture(o.TEXTURE_2D,tt.__webglTexture,o.TEXTURE0+T)}function W(U,T){const tt=s.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&tt.__version!==U.version){J(tt,U,T);return}a.bindTexture(o.TEXTURE_2D_ARRAY,tt.__webglTexture,o.TEXTURE0+T)}function at(U,T){const tt=s.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&tt.__version!==U.version){J(tt,U,T);return}a.bindTexture(o.TEXTURE_3D,tt.__webglTexture,o.TEXTURE0+T)}function Z(U,T){const tt=s.get(U);if(U.version>0&&tt.__version!==U.version){nt(tt,U,T);return}a.bindTexture(o.TEXTURE_CUBE_MAP,tt.__webglTexture,o.TEXTURE0+T)}const _t={[Gd]:o.REPEAT,[Gr]:o.CLAMP_TO_EDGE,[Vd]:o.MIRRORED_REPEAT},St={[Di]:o.NEAREST,[qM]:o.NEAREST_MIPMAP_NEAREST,[zu]:o.NEAREST_MIPMAP_LINEAR,[ki]:o.LINEAR,[Kh]:o.LINEAR_MIPMAP_NEAREST,[Vr]:o.LINEAR_MIPMAP_LINEAR},Ht={[ZM]:o.NEVER,[eE]:o.ALWAYS,[KM]:o.LESS,[eS]:o.LEQUAL,[QM]:o.EQUAL,[tE]:o.GEQUAL,[JM]:o.GREATER,[$M]:o.NOTEQUAL};function se(U,T){if(T.type===ga&&n.has("OES_texture_float_linear")===!1&&(T.magFilter===ki||T.magFilter===Kh||T.magFilter===zu||T.magFilter===Vr||T.minFilter===ki||T.minFilter===Kh||T.minFilter===zu||T.minFilter===Vr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(U,o.TEXTURE_WRAP_S,_t[T.wrapS]),o.texParameteri(U,o.TEXTURE_WRAP_T,_t[T.wrapT]),(U===o.TEXTURE_3D||U===o.TEXTURE_2D_ARRAY)&&o.texParameteri(U,o.TEXTURE_WRAP_R,_t[T.wrapR]),o.texParameteri(U,o.TEXTURE_MAG_FILTER,St[T.magFilter]),o.texParameteri(U,o.TEXTURE_MIN_FILTER,St[T.minFilter]),T.compareFunction&&(o.texParameteri(U,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(U,o.TEXTURE_COMPARE_FUNC,Ht[T.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Di||T.minFilter!==zu&&T.minFilter!==Vr||T.type===ga&&n.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const tt=n.get("EXT_texture_filter_anisotropic");o.texParameterf(U,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,u.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function Te(U,T){let tt=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",I));const dt=T.source;let vt=x.get(dt);vt===void 0&&(vt={},x.set(dt,vt));const ft=gt(T);if(ft!==U.__cacheKey){vt[ft]===void 0&&(vt[ft]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,tt=!0),vt[ft].usedTimes++;const Vt=vt[U.__cacheKey];Vt!==void 0&&(vt[U.__cacheKey].usedTimes--,Vt.usedTimes===0&&D(T)),U.__cacheKey=ft,U.__webglTexture=vt[ft].texture}return tt}function z(U,T,tt){return Math.floor(Math.floor(U/tt)/T)}function ct(U,T,tt,dt){const ft=U.updateRanges;if(ft.length===0)a.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,tt,dt,T.data);else{ft.sort((Tt,Lt)=>Tt.start-Lt.start);let Vt=0;for(let Tt=1;Tt<ft.length;Tt++){const Lt=ft[Vt],ee=ft[Tt],jt=Lt.start+Lt.count,Ot=z(ee.start,T.width,4),ce=z(Lt.start,T.width,4);ee.start<=jt+1&&Ot===ce&&z(ee.start+ee.count-1,T.width,4)===Ot?Lt.count=Math.max(Lt.count,ee.start+ee.count-Lt.start):(++Vt,ft[Vt]=ee)}ft.length=Vt+1;const Rt=o.getParameter(o.UNPACK_ROW_LENGTH),Wt=o.getParameter(o.UNPACK_SKIP_PIXELS),Zt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let Tt=0,Lt=ft.length;Tt<Lt;Tt++){const ee=ft[Tt],jt=Math.floor(ee.start/4),Ot=Math.ceil(ee.count/4),ce=jt%T.width,G=Math.floor(jt/T.width),At=Ot,wt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,ce),o.pixelStorei(o.UNPACK_SKIP_ROWS,G),a.texSubImage2D(o.TEXTURE_2D,0,ce,G,At,wt,tt,dt,T.data)}U.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Rt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Wt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Zt)}}function J(U,T,tt){let dt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(dt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(dt=o.TEXTURE_3D);const vt=Te(U,T),ft=T.source;a.bindTexture(dt,U.__webglTexture,o.TEXTURE0+tt);const Vt=s.get(ft);if(ft.version!==Vt.__version||vt===!0){a.activeTexture(o.TEXTURE0+tt);const Rt=we.getPrimaries(we.workingColorSpace),Wt=T.colorSpace===nr?null:we.getPrimaries(T.colorSpace),Zt=T.colorSpace===nr||Rt===Wt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let Tt=C(T.image,!1,u.maxTextureSize);Tt=qe(T,Tt);const Lt=f.convert(T.format,T.colorSpace),ee=f.convert(T.type);let jt=P(T.internalFormat,Lt,ee,T.colorSpace,T.isVideoTexture);se(dt,T);let Ot;const ce=T.mipmaps,G=T.isVideoTexture!==!0,At=Vt.__version===void 0||vt===!0,wt=ft.dataReady,Gt=F(T,Tt);if(T.isDepthTexture)jt=R(T.format===al,T.type),At&&(G?a.texStorage2D(o.TEXTURE_2D,1,jt,Tt.width,Tt.height):a.texImage2D(o.TEXTURE_2D,0,jt,Tt.width,Tt.height,0,Lt,ee,null));else if(T.isDataTexture)if(ce.length>0){G&&At&&a.texStorage2D(o.TEXTURE_2D,Gt,jt,ce[0].width,ce[0].height);for(let xt=0,mt=ce.length;xt<mt;xt++)Ot=ce[xt],G?wt&&a.texSubImage2D(o.TEXTURE_2D,xt,0,0,Ot.width,Ot.height,Lt,ee,Ot.data):a.texImage2D(o.TEXTURE_2D,xt,jt,Ot.width,Ot.height,0,Lt,ee,Ot.data);T.generateMipmaps=!1}else G?(At&&a.texStorage2D(o.TEXTURE_2D,Gt,jt,Tt.width,Tt.height),wt&&ct(T,Tt,Lt,ee)):a.texImage2D(o.TEXTURE_2D,0,jt,Tt.width,Tt.height,0,Lt,ee,Tt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){G&&At&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Gt,jt,ce[0].width,ce[0].height,Tt.depth);for(let xt=0,mt=ce.length;xt<mt;xt++)if(Ot=ce[xt],T.format!==wi)if(Lt!==null)if(G){if(wt)if(T.layerUpdates.size>0){const Yt=_0(Ot.width,Ot.height,T.format,T.type);for(const ue of T.layerUpdates){const He=Ot.data.subarray(ue*Yt/Ot.data.BYTES_PER_ELEMENT,(ue+1)*Yt/Ot.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,xt,0,0,ue,Ot.width,Ot.height,1,Lt,He)}T.clearLayerUpdates()}else a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,xt,0,0,0,Ot.width,Ot.height,Tt.depth,Lt,Ot.data)}else a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,xt,jt,Ot.width,Ot.height,Tt.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?wt&&a.texSubImage3D(o.TEXTURE_2D_ARRAY,xt,0,0,0,Ot.width,Ot.height,Tt.depth,Lt,ee,Ot.data):a.texImage3D(o.TEXTURE_2D_ARRAY,xt,jt,Ot.width,Ot.height,Tt.depth,0,Lt,ee,Ot.data)}else{G&&At&&a.texStorage2D(o.TEXTURE_2D,Gt,jt,ce[0].width,ce[0].height);for(let xt=0,mt=ce.length;xt<mt;xt++)Ot=ce[xt],T.format!==wi?Lt!==null?G?wt&&a.compressedTexSubImage2D(o.TEXTURE_2D,xt,0,0,Ot.width,Ot.height,Lt,Ot.data):a.compressedTexImage2D(o.TEXTURE_2D,xt,jt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?wt&&a.texSubImage2D(o.TEXTURE_2D,xt,0,0,Ot.width,Ot.height,Lt,ee,Ot.data):a.texImage2D(o.TEXTURE_2D,xt,jt,Ot.width,Ot.height,0,Lt,ee,Ot.data)}else if(T.isDataArrayTexture)if(G){if(At&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Gt,jt,Tt.width,Tt.height,Tt.depth),wt)if(T.layerUpdates.size>0){const xt=_0(Tt.width,Tt.height,T.format,T.type);for(const mt of T.layerUpdates){const Yt=Tt.data.subarray(mt*xt/Tt.data.BYTES_PER_ELEMENT,(mt+1)*xt/Tt.data.BYTES_PER_ELEMENT);a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,mt,Tt.width,Tt.height,1,Lt,ee,Yt)}T.clearLayerUpdates()}else a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,Lt,ee,Tt.data)}else a.texImage3D(o.TEXTURE_2D_ARRAY,0,jt,Tt.width,Tt.height,Tt.depth,0,Lt,ee,Tt.data);else if(T.isData3DTexture)G?(At&&a.texStorage3D(o.TEXTURE_3D,Gt,jt,Tt.width,Tt.height,Tt.depth),wt&&a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,Lt,ee,Tt.data)):a.texImage3D(o.TEXTURE_3D,0,jt,Tt.width,Tt.height,Tt.depth,0,Lt,ee,Tt.data);else if(T.isFramebufferTexture){if(At)if(G)a.texStorage2D(o.TEXTURE_2D,Gt,jt,Tt.width,Tt.height);else{let xt=Tt.width,mt=Tt.height;for(let Yt=0;Yt<Gt;Yt++)a.texImage2D(o.TEXTURE_2D,Yt,jt,xt,mt,0,Lt,ee,null),xt>>=1,mt>>=1}}else if(ce.length>0){if(G&&At){const xt=Ye(ce[0]);a.texStorage2D(o.TEXTURE_2D,Gt,jt,xt.width,xt.height)}for(let xt=0,mt=ce.length;xt<mt;xt++)Ot=ce[xt],G?wt&&a.texSubImage2D(o.TEXTURE_2D,xt,0,0,Lt,ee,Ot):a.texImage2D(o.TEXTURE_2D,xt,jt,Lt,ee,Ot);T.generateMipmaps=!1}else if(G){if(At){const xt=Ye(Tt);a.texStorage2D(o.TEXTURE_2D,Gt,jt,xt.width,xt.height)}wt&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,Lt,ee,Tt)}else a.texImage2D(o.TEXTURE_2D,0,jt,Lt,ee,Tt);y(T)&&S(dt),Vt.__version=ft.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function nt(U,T,tt){if(T.image.length!==6)return;const dt=Te(U,T),vt=T.source;a.bindTexture(o.TEXTURE_CUBE_MAP,U.__webglTexture,o.TEXTURE0+tt);const ft=s.get(vt);if(vt.version!==ft.__version||dt===!0){a.activeTexture(o.TEXTURE0+tt);const Vt=we.getPrimaries(we.workingColorSpace),Rt=T.colorSpace===nr?null:we.getPrimaries(T.colorSpace),Wt=T.colorSpace===nr||Vt===Rt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);const Zt=T.isCompressedTexture||T.image[0].isCompressedTexture,Tt=T.image[0]&&T.image[0].isDataTexture,Lt=[];for(let mt=0;mt<6;mt++)!Zt&&!Tt?Lt[mt]=C(T.image[mt],!0,u.maxCubemapSize):Lt[mt]=Tt?T.image[mt].image:T.image[mt],Lt[mt]=qe(T,Lt[mt]);const ee=Lt[0],jt=f.convert(T.format,T.colorSpace),Ot=f.convert(T.type),ce=P(T.internalFormat,jt,Ot,T.colorSpace),G=T.isVideoTexture!==!0,At=ft.__version===void 0||dt===!0,wt=vt.dataReady;let Gt=F(T,ee);se(o.TEXTURE_CUBE_MAP,T);let xt;if(Zt){G&&At&&a.texStorage2D(o.TEXTURE_CUBE_MAP,Gt,ce,ee.width,ee.height);for(let mt=0;mt<6;mt++){xt=Lt[mt].mipmaps;for(let Yt=0;Yt<xt.length;Yt++){const ue=xt[Yt];T.format!==wi?jt!==null?G?wt&&a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt,0,0,ue.width,ue.height,jt,ue.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt,ce,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?wt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt,0,0,ue.width,ue.height,jt,Ot,ue.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt,ce,ue.width,ue.height,0,jt,Ot,ue.data)}}}else{if(xt=T.mipmaps,G&&At){xt.length>0&&Gt++;const mt=Ye(Lt[0]);a.texStorage2D(o.TEXTURE_CUBE_MAP,Gt,ce,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(Tt){G?wt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Lt[mt].width,Lt[mt].height,jt,Ot,Lt[mt].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ce,Lt[mt].width,Lt[mt].height,0,jt,Ot,Lt[mt].data);for(let Yt=0;Yt<xt.length;Yt++){const He=xt[Yt].image[mt].image;G?wt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt+1,0,0,He.width,He.height,jt,Ot,He.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt+1,ce,He.width,He.height,0,jt,Ot,He.data)}}else{G?wt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,jt,Ot,Lt[mt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ce,jt,Ot,Lt[mt]);for(let Yt=0;Yt<xt.length;Yt++){const ue=xt[Yt];G?wt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt+1,0,0,jt,Ot,ue.image[mt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt+1,ce,jt,Ot,ue.image[mt])}}}y(T)&&S(o.TEXTURE_CUBE_MAP),ft.__version=vt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function yt(U,T,tt,dt,vt,ft){const Vt=f.convert(tt.format,tt.colorSpace),Rt=f.convert(tt.type),Wt=P(tt.internalFormat,Vt,Rt,tt.colorSpace),Zt=s.get(T),Tt=s.get(tt);if(Tt.__renderTarget=T,!Zt.__hasExternalTextures){const Lt=Math.max(1,T.width>>ft),ee=Math.max(1,T.height>>ft);vt===o.TEXTURE_3D||vt===o.TEXTURE_2D_ARRAY?a.texImage3D(vt,ft,Wt,Lt,ee,T.depth,0,Vt,Rt,null):a.texImage2D(vt,ft,Wt,Lt,ee,0,Vt,Rt,null)}a.bindFramebuffer(o.FRAMEBUFFER,U),Bt(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,dt,vt,Tt.__webglTexture,0,ne(T)):(vt===o.TEXTURE_2D||vt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,dt,vt,Tt.__webglTexture,ft),a.bindFramebuffer(o.FRAMEBUFFER,null)}function Ut(U,T,tt){if(o.bindRenderbuffer(o.RENDERBUFFER,U),T.depthBuffer){const dt=T.depthTexture,vt=dt&&dt.isDepthTexture?dt.type:null,ft=R(T.stencilBuffer,vt),Vt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Rt=ne(T);Bt(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Rt,ft,T.width,T.height):tt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Rt,ft,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,ft,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Vt,o.RENDERBUFFER,U)}else{const dt=T.textures;for(let vt=0;vt<dt.length;vt++){const ft=dt[vt],Vt=f.convert(ft.format,ft.colorSpace),Rt=f.convert(ft.type),Wt=P(ft.internalFormat,Vt,Rt,ft.colorSpace),Zt=ne(T);tt&&Bt(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Zt,Wt,T.width,T.height):Bt(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Zt,Wt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,Wt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function bt(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(o.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const dt=s.get(T.depthTexture);dt.__renderTarget=T,(!dt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),lt(T.depthTexture,0);const vt=dt.__webglTexture,ft=ne(T);if(T.depthTexture.format===il)Bt(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,vt,0,ft):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,vt,0);else if(T.depthTexture.format===al)Bt(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,vt,0,ft):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,vt,0);else throw new Error("Unknown depthTexture format")}function Mt(U){const T=s.get(U),tt=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){const dt=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),dt){const vt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,dt.removeEventListener("dispose",vt)};dt.addEventListener("dispose",vt),T.__depthDisposeCallback=vt}T.__boundDepthTexture=dt}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");const dt=U.texture.mipmaps;dt&&dt.length>0?bt(T.__webglFramebuffer[0],U):bt(T.__webglFramebuffer,U)}else if(tt){T.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[dt]),T.__webglDepthbuffer[dt]===void 0)T.__webglDepthbuffer[dt]=o.createRenderbuffer(),Ut(T.__webglDepthbuffer[dt],U,!1);else{const vt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer[dt];o.bindRenderbuffer(o.RENDERBUFFER,ft),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,ft)}}else{const dt=U.texture.mipmaps;if(dt&&dt.length>0?a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),Ut(T.__webglDepthbuffer,U,!1);else{const vt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ft),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,ft)}}a.bindFramebuffer(o.FRAMEBUFFER,null)}function kt(U,T,tt){const dt=s.get(U);T!==void 0&&yt(dt.__webglFramebuffer,U,U.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),tt!==void 0&&Mt(U)}function L(U){const T=U.texture,tt=s.get(U),dt=s.get(T);U.addEventListener("dispose",O);const vt=U.textures,ft=U.isWebGLCubeRenderTarget===!0,Vt=vt.length>1;if(Vt||(dt.__webglTexture===void 0&&(dt.__webglTexture=o.createTexture()),dt.__version=T.version,h.memory.textures++),ft){tt.__webglFramebuffer=[];for(let Rt=0;Rt<6;Rt++)if(T.mipmaps&&T.mipmaps.length>0){tt.__webglFramebuffer[Rt]=[];for(let Wt=0;Wt<T.mipmaps.length;Wt++)tt.__webglFramebuffer[Rt][Wt]=o.createFramebuffer()}else tt.__webglFramebuffer[Rt]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){tt.__webglFramebuffer=[];for(let Rt=0;Rt<T.mipmaps.length;Rt++)tt.__webglFramebuffer[Rt]=o.createFramebuffer()}else tt.__webglFramebuffer=o.createFramebuffer();if(Vt)for(let Rt=0,Wt=vt.length;Rt<Wt;Rt++){const Zt=s.get(vt[Rt]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=o.createTexture(),h.memory.textures++)}if(U.samples>0&&Bt(U)===!1){tt.__webglMultisampledFramebuffer=o.createFramebuffer(),tt.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let Rt=0;Rt<vt.length;Rt++){const Wt=vt[Rt];tt.__webglColorRenderbuffer[Rt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,tt.__webglColorRenderbuffer[Rt]);const Zt=f.convert(Wt.format,Wt.colorSpace),Tt=f.convert(Wt.type),Lt=P(Wt.internalFormat,Zt,Tt,Wt.colorSpace,U.isXRRenderTarget===!0),ee=ne(U);o.renderbufferStorageMultisample(o.RENDERBUFFER,ee,Lt,U.width,U.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Rt,o.RENDERBUFFER,tt.__webglColorRenderbuffer[Rt])}o.bindRenderbuffer(o.RENDERBUFFER,null),U.depthBuffer&&(tt.__webglDepthRenderbuffer=o.createRenderbuffer(),Ut(tt.__webglDepthRenderbuffer,U,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ft){a.bindTexture(o.TEXTURE_CUBE_MAP,dt.__webglTexture),se(o.TEXTURE_CUBE_MAP,T);for(let Rt=0;Rt<6;Rt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Wt=0;Wt<T.mipmaps.length;Wt++)yt(tt.__webglFramebuffer[Rt][Wt],U,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Wt);else yt(tt.__webglFramebuffer[Rt],U,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0);y(T)&&S(o.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(Vt){for(let Rt=0,Wt=vt.length;Rt<Wt;Rt++){const Zt=vt[Rt],Tt=s.get(Zt);let Lt=o.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Lt=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Lt,Tt.__webglTexture),se(Lt,Zt),yt(tt.__webglFramebuffer,U,Zt,o.COLOR_ATTACHMENT0+Rt,Lt,0),y(Zt)&&S(Lt)}a.unbindTexture()}else{let Rt=o.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Rt=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Rt,dt.__webglTexture),se(Rt,T),T.mipmaps&&T.mipmaps.length>0)for(let Wt=0;Wt<T.mipmaps.length;Wt++)yt(tt.__webglFramebuffer[Wt],U,T,o.COLOR_ATTACHMENT0,Rt,Wt);else yt(tt.__webglFramebuffer,U,T,o.COLOR_ATTACHMENT0,Rt,0);y(T)&&S(Rt),a.unbindTexture()}U.depthBuffer&&Mt(U)}function Fe(U){const T=U.textures;for(let tt=0,dt=T.length;tt<dt;tt++){const vt=T[tt];if(y(vt)){const ft=B(U),Vt=s.get(vt).__webglTexture;a.bindTexture(ft,Vt),S(ft),a.unbindTexture()}}}const ae=[],Kt=[];function Nt(U){if(U.samples>0){if(Bt(U)===!1){const T=U.textures,tt=U.width,dt=U.height;let vt=o.COLOR_BUFFER_BIT;const ft=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Vt=s.get(U),Rt=T.length>1;if(Rt)for(let Zt=0;Zt<T.length;Zt++)a.bindFramebuffer(o.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Zt,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,Vt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Zt,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer);const Wt=U.texture.mipmaps;Wt&&Wt.length>0?a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer[0]):a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let Zt=0;Zt<T.length;Zt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(vt|=o.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(vt|=o.STENCIL_BUFFER_BIT)),Rt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Vt.__webglColorRenderbuffer[Zt]);const Tt=s.get(T[Zt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Tt,0)}o.blitFramebuffer(0,0,tt,dt,0,0,tt,dt,vt,o.NEAREST),_===!0&&(ae.length=0,Kt.length=0,ae.push(o.COLOR_ATTACHMENT0+Zt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(ae.push(ft),Kt.push(ft),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Kt)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ae))}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Rt)for(let Zt=0;Zt<T.length;Zt++){a.bindFramebuffer(o.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Zt,o.RENDERBUFFER,Vt.__webglColorRenderbuffer[Zt]);const Tt=s.get(T[Zt]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,Vt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Zt,o.TEXTURE_2D,Tt,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&_){const T=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function ne(U){return Math.min(u.maxSamples,U.samples)}function Bt(U){const T=s.get(U);return U.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function oe(U){const T=h.render.frame;v.get(U)!==T&&(v.set(U,T),U.update())}function qe(U,T){const tt=U.colorSpace,dt=U.format,vt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||tt!==Js&&tt!==nr&&(we.getTransfer(tt)===Ve?(dt!==wi||vt!==Sa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),T}function Ye(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(g.width=U.naturalWidth||U.width,g.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(g.width=U.displayWidth,g.height=U.displayHeight):(g.width=U.width,g.height=U.height),g}this.allocateTextureUnit=ut,this.resetTextureUnits=it,this.setTexture2D=lt,this.setTexture2DArray=W,this.setTexture3D=at,this.setTextureCube=Z,this.rebindTextures=kt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Bt}function hR(o,n){function a(s,u=nr){let f;const h=we.getTransfer(u);if(s===Sa)return o.UNSIGNED_BYTE;if(s===Ep)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Tp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Z0)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===K0)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===W0)return o.BYTE;if(s===j0)return o.SHORT;if(s===el)return o.UNSIGNED_SHORT;if(s===Mp)return o.INT;if(s===qr)return o.UNSIGNED_INT;if(s===ga)return o.FLOAT;if(s===sl)return o.HALF_FLOAT;if(s===Q0)return o.ALPHA;if(s===J0)return o.RGB;if(s===wi)return o.RGBA;if(s===il)return o.DEPTH_COMPONENT;if(s===al)return o.DEPTH_STENCIL;if(s===$0)return o.RED;if(s===Ap)return o.RED_INTEGER;if(s===tS)return o.RG;if(s===bp)return o.RG_INTEGER;if(s===Rp)return o.RGBA_INTEGER;if(s===rc||s===sc||s===oc||s===lc)if(h===Ve)if(f=n.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===rc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===sc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===oc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===lc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=n.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===rc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===sc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===oc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===lc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Xd||s===qd||s===kd||s===Yd)if(f=n.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===Xd)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===qd)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===kd)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Yd)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Wd||s===jd||s===Zd)if(f=n.get("WEBGL_compressed_texture_etc"),f!==null){if(s===Wd||s===jd)return h===Ve?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===Zd)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Kd||s===Qd||s===Jd||s===$d||s===tp||s===ep||s===np||s===ip||s===ap||s===rp||s===sp||s===op||s===lp||s===up)if(f=n.get("WEBGL_compressed_texture_astc"),f!==null){if(s===Kd)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Qd)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Jd)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===$d)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===tp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===ep)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===np)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===ip)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===ap)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===rp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===sp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===op)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===lp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===up)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===cp||s===fp||s===hp)if(f=n.get("EXT_texture_compression_bptc"),f!==null){if(s===cp)return h===Ve?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===fp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===hp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===dp||s===pp||s===mp||s===gp)if(f=n.get("EXT_texture_compression_rgtc"),f!==null){if(s===dp)return f.COMPRESSED_RED_RGTC1_EXT;if(s===pp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===mp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===gp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===nl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:a}}const dR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pR=`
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

}`;class mR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,a){if(this.texture===null){const s=new gS(n.texture);(n.depthNear!==a.depthNear||n.depthFar!==a.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(n){if(this.texture!==null&&this.mesh===null){const a=n.cameras[0].viewport,s=new sr({vertexShader:dR,fragmentShader:pR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new _a(new mc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gR extends to{constructor(n,a){super();const s=this;let u=null,f=1,h=null,d="local-floor",_=1,g=null,v=null,m=null,x=null,M=null,A=null;const C=typeof XRWebGLBinding<"u",y=new mR,S={},B=a.getContextAttributes();let P=null,R=null;const F=[],I=[],O=new Xe;let k=null;const D=new vi;D.viewport=new rn;const w=new vi;w.viewport=new rn;const V=[D,w],it=new IE;let ut=null,gt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let nt=F[J];return nt===void 0&&(nt=new Sd,F[J]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(J){let nt=F[J];return nt===void 0&&(nt=new Sd,F[J]=nt),nt.getGripSpace()},this.getHand=function(J){let nt=F[J];return nt===void 0&&(nt=new Sd,F[J]=nt),nt.getHandSpace()};function lt(J){const nt=I.indexOf(J.inputSource);if(nt===-1)return;const yt=F[nt];yt!==void 0&&(yt.update(J.inputSource,J.frame,g||h),yt.dispatchEvent({type:J.type,data:J.inputSource}))}function W(){u.removeEventListener("select",lt),u.removeEventListener("selectstart",lt),u.removeEventListener("selectend",lt),u.removeEventListener("squeeze",lt),u.removeEventListener("squeezestart",lt),u.removeEventListener("squeezeend",lt),u.removeEventListener("end",W),u.removeEventListener("inputsourceschange",at);for(let J=0;J<F.length;J++){const nt=I[J];nt!==null&&(I[J]=null,F[J].disconnect(nt))}ut=null,gt=null,y.reset();for(const J in S)delete S[J];n.setRenderTarget(P),M=null,x=null,m=null,u=null,R=null,ct.stop(),s.isPresenting=!1,n.setPixelRatio(k),n.setSize(O.width,O.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){f=J,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){d=J,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||h},this.setReferenceSpace=function(J){g=J},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return m===null&&C&&(m=new XRWebGLBinding(u,a)),m},this.getFrame=function(){return A},this.getSession=function(){return u},this.setSession=async function(J){if(u=J,u!==null){if(P=n.getRenderTarget(),u.addEventListener("select",lt),u.addEventListener("selectstart",lt),u.addEventListener("selectend",lt),u.addEventListener("squeeze",lt),u.addEventListener("squeezestart",lt),u.addEventListener("squeezeend",lt),u.addEventListener("end",W),u.addEventListener("inputsourceschange",at),B.xrCompatible!==!0&&await a.makeXRCompatible(),k=n.getPixelRatio(),n.getSize(O),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Ut=null,bt=null;B.depth&&(bt=B.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,yt=B.stencil?al:il,Ut=B.stencil?nl:qr);const Mt={colorFormat:a.RGBA8,depthFormat:bt,scaleFactor:f};m=this.getBinding(),x=m.createProjectionLayer(Mt),u.updateRenderState({layers:[x]}),n.setPixelRatio(1),n.setSize(x.textureWidth,x.textureHeight,!1),R=new kr(x.textureWidth,x.textureHeight,{format:wi,type:Sa,depthTexture:new mS(x.textureWidth,x.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:B.stencil,colorSpace:n.outputColorSpace,samples:B.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const yt={antialias:B.antialias,alpha:!0,depth:B.depth,stencil:B.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(u,a,yt),u.updateRenderState({baseLayer:M}),n.setPixelRatio(1),n.setSize(M.framebufferWidth,M.framebufferHeight,!1),R=new kr(M.framebufferWidth,M.framebufferHeight,{format:wi,type:Sa,colorSpace:n.outputColorSpace,stencilBuffer:B.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(_),g=null,h=await u.requestReferenceSpace(d),ct.setContext(u),ct.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function at(J){for(let nt=0;nt<J.removed.length;nt++){const yt=J.removed[nt],Ut=I.indexOf(yt);Ut>=0&&(I[Ut]=null,F[Ut].disconnect(yt))}for(let nt=0;nt<J.added.length;nt++){const yt=J.added[nt];let Ut=I.indexOf(yt);if(Ut===-1){for(let Mt=0;Mt<F.length;Mt++)if(Mt>=I.length){I.push(yt),Ut=Mt;break}else if(I[Mt]===null){I[Mt]=yt,Ut=Mt;break}if(Ut===-1)break}const bt=F[Ut];bt&&bt.connect(yt)}}const Z=new ot,_t=new ot;function St(J,nt,yt){Z.setFromMatrixPosition(nt.matrixWorld),_t.setFromMatrixPosition(yt.matrixWorld);const Ut=Z.distanceTo(_t),bt=nt.projectionMatrix.elements,Mt=yt.projectionMatrix.elements,kt=bt[14]/(bt[10]-1),L=bt[14]/(bt[10]+1),Fe=(bt[9]+1)/bt[5],ae=(bt[9]-1)/bt[5],Kt=(bt[8]-1)/bt[0],Nt=(Mt[8]+1)/Mt[0],ne=kt*Kt,Bt=kt*Nt,oe=Ut/(-Kt+Nt),qe=oe*-Kt;if(nt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(qe),J.translateZ(oe),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),bt[10]===-1)J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const Ye=kt+oe,U=L+oe,T=ne-qe,tt=Bt+(Ut-qe),dt=Fe*L/U*Ye,vt=ae*L/U*Ye;J.projectionMatrix.makePerspective(T,tt,dt,vt,Ye,U),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Ht(J,nt){nt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(nt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(u===null)return;let nt=J.near,yt=J.far;y.texture!==null&&(y.depthNear>0&&(nt=y.depthNear),y.depthFar>0&&(yt=y.depthFar)),it.near=w.near=D.near=nt,it.far=w.far=D.far=yt,(ut!==it.near||gt!==it.far)&&(u.updateRenderState({depthNear:it.near,depthFar:it.far}),ut=it.near,gt=it.far),it.layers.mask=J.layers.mask|6,D.layers.mask=it.layers.mask&3,w.layers.mask=it.layers.mask&5;const Ut=J.parent,bt=it.cameras;Ht(it,Ut);for(let Mt=0;Mt<bt.length;Mt++)Ht(bt[Mt],Ut);bt.length===2?St(it,D,w):it.projectionMatrix.copy(D.projectionMatrix),se(J,it,Ut)};function se(J,nt,yt){yt===null?J.matrix.copy(nt.matrixWorld):(J.matrix.copy(yt.matrixWorld),J.matrix.invert(),J.matrix.multiply(nt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=_p*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return it},this.getFoveation=function(){if(!(x===null&&M===null))return _},this.setFoveation=function(J){_=J,x!==null&&(x.fixedFoveation=J),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=J)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(it)},this.getCameraTexture=function(J){return S[J]};let Te=null;function z(J,nt){if(v=nt.getViewerPose(g||h),A=nt,v!==null){const yt=v.views;M!==null&&(n.setRenderTargetFramebuffer(R,M.framebuffer),n.setRenderTarget(R));let Ut=!1;yt.length!==it.cameras.length&&(it.cameras.length=0,Ut=!0);for(let L=0;L<yt.length;L++){const Fe=yt[L];let ae=null;if(M!==null)ae=M.getViewport(Fe);else{const Nt=m.getViewSubImage(x,Fe);ae=Nt.viewport,L===0&&(n.setRenderTargetTextures(R,Nt.colorTexture,Nt.depthStencilTexture),n.setRenderTarget(R))}let Kt=V[L];Kt===void 0&&(Kt=new vi,Kt.layers.enable(L),Kt.viewport=new rn,V[L]=Kt),Kt.matrix.fromArray(Fe.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(Fe.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(ae.x,ae.y,ae.width,ae.height),L===0&&(it.matrix.copy(Kt.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale)),Ut===!0&&it.cameras.push(Kt)}const bt=u.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&C){m=s.getBinding();const L=m.getDepthInformation(yt[0]);L&&L.isValid&&L.texture&&y.init(L,u.renderState)}if(bt&&bt.includes("camera-access")&&C){n.state.unbindTexture(),m=s.getBinding();for(let L=0;L<yt.length;L++){const Fe=yt[L].camera;if(Fe){let ae=S[Fe];ae||(ae=new gS,S[Fe]=ae);const Kt=m.getCameraImage(Fe);ae.sourceTexture=Kt}}}}for(let yt=0;yt<F.length;yt++){const Ut=I[yt],bt=F[yt];Ut!==null&&bt!==void 0&&bt.update(Ut,nt,g||h)}Te&&Te(J,nt),nt.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:nt}),A=null}const ct=new _S;ct.setAnimationLoop(z),this.setAnimationLoop=function(J){Te=J},this.dispose=function(){}}}const Pr=new xa,_R=new hn;function vR(o,n){function a(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function s(y,S){S.color.getRGB(y.fogColor.value,cS(o)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function u(y,S,B,P,R){S.isMeshBasicMaterial||S.isMeshLambertMaterial?f(y,S):S.isMeshToonMaterial?(f(y,S),m(y,S)):S.isMeshPhongMaterial?(f(y,S),v(y,S)):S.isMeshStandardMaterial?(f(y,S),x(y,S),S.isMeshPhysicalMaterial&&M(y,S,R)):S.isMeshMatcapMaterial?(f(y,S),A(y,S)):S.isMeshDepthMaterial?f(y,S):S.isMeshDistanceMaterial?(f(y,S),C(y,S)):S.isMeshNormalMaterial?f(y,S):S.isLineBasicMaterial?(h(y,S),S.isLineDashedMaterial&&d(y,S)):S.isPointsMaterial?_(y,S,B,P):S.isSpriteMaterial?g(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function f(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,a(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,a(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===Yn&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,a(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===Yn&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,a(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,a(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,a(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const B=n.get(S),P=B.envMap,R=B.envMapRotation;P&&(y.envMap.value=P,Pr.copy(R),Pr.x*=-1,Pr.y*=-1,Pr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Pr.y*=-1,Pr.z*=-1),y.envMapRotation.value.setFromMatrix4(_R.makeRotationFromEuler(Pr)),y.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,a(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,a(S.aoMap,y.aoMapTransform))}function h(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,a(S.map,y.mapTransform))}function d(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function _(y,S,B,P){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*B,y.scale.value=P*.5,S.map&&(y.map.value=S.map,a(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function g(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,a(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function v(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function m(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function x(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,a(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,a(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function M(y,S,B){y.ior.value=S.ior,S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,a(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,a(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,a(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,a(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,a(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===Yn&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,a(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,a(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=B.texture,y.transmissionSamplerSize.value.set(B.width,B.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,a(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,a(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,a(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,a(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,a(S.specularIntensityMap,y.specularIntensityMapTransform))}function A(y,S){S.matcap&&(y.matcap.value=S.matcap)}function C(y,S){const B=n.get(S).light;y.referencePosition.value.setFromMatrixPosition(B.matrixWorld),y.nearDistance.value=B.shadow.camera.near,y.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:u}}function SR(o,n,a,s){let u={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function _(B,P){const R=P.program;s.uniformBlockBinding(B,R)}function g(B,P){let R=u[B.id];R===void 0&&(A(B),R=v(B),u[B.id]=R,B.addEventListener("dispose",y));const F=P.program;s.updateUBOMapping(B,F);const I=n.render.frame;f[B.id]!==I&&(x(B),f[B.id]=I)}function v(B){const P=m();B.__bindingPointIndex=P;const R=o.createBuffer(),F=B.__size,I=B.usage;return o.bindBuffer(o.UNIFORM_BUFFER,R),o.bufferData(o.UNIFORM_BUFFER,F,I),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,P,R),R}function m(){for(let B=0;B<d;B++)if(h.indexOf(B)===-1)return h.push(B),B;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(B){const P=u[B.id],R=B.uniforms,F=B.__cache;o.bindBuffer(o.UNIFORM_BUFFER,P);for(let I=0,O=R.length;I<O;I++){const k=Array.isArray(R[I])?R[I]:[R[I]];for(let D=0,w=k.length;D<w;D++){const V=k[D];if(M(V,I,D,F)===!0){const it=V.__offset,ut=Array.isArray(V.value)?V.value:[V.value];let gt=0;for(let lt=0;lt<ut.length;lt++){const W=ut[lt],at=C(W);typeof W=="number"||typeof W=="boolean"?(V.__data[0]=W,o.bufferSubData(o.UNIFORM_BUFFER,it+gt,V.__data)):W.isMatrix3?(V.__data[0]=W.elements[0],V.__data[1]=W.elements[1],V.__data[2]=W.elements[2],V.__data[3]=0,V.__data[4]=W.elements[3],V.__data[5]=W.elements[4],V.__data[6]=W.elements[5],V.__data[7]=0,V.__data[8]=W.elements[6],V.__data[9]=W.elements[7],V.__data[10]=W.elements[8],V.__data[11]=0):(W.toArray(V.__data,gt),gt+=at.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,it,V.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(B,P,R,F){const I=B.value,O=P+"_"+R;if(F[O]===void 0)return typeof I=="number"||typeof I=="boolean"?F[O]=I:F[O]=I.clone(),!0;{const k=F[O];if(typeof I=="number"||typeof I=="boolean"){if(k!==I)return F[O]=I,!0}else if(k.equals(I)===!1)return k.copy(I),!0}return!1}function A(B){const P=B.uniforms;let R=0;const F=16;for(let O=0,k=P.length;O<k;O++){const D=Array.isArray(P[O])?P[O]:[P[O]];for(let w=0,V=D.length;w<V;w++){const it=D[w],ut=Array.isArray(it.value)?it.value:[it.value];for(let gt=0,lt=ut.length;gt<lt;gt++){const W=ut[gt],at=C(W),Z=R%F,_t=Z%at.boundary,St=Z+_t;R+=_t,St!==0&&F-St<at.storage&&(R+=F-St),it.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),it.__offset=R,R+=at.storage}}}const I=R%F;return I>0&&(R+=F-I),B.__size=R,B.__cache={},this}function C(B){const P={boundary:0,storage:0};return typeof B=="number"||typeof B=="boolean"?(P.boundary=4,P.storage=4):B.isVector2?(P.boundary=8,P.storage=8):B.isVector3||B.isColor?(P.boundary=16,P.storage=12):B.isVector4?(P.boundary=16,P.storage=16):B.isMatrix3?(P.boundary=48,P.storage=48):B.isMatrix4?(P.boundary=64,P.storage=64):B.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",B),P}function y(B){const P=B.target;P.removeEventListener("dispose",y);const R=h.indexOf(P.__bindingPointIndex);h.splice(R,1),o.deleteBuffer(u[P.id]),delete u[P.id],delete f[P.id]}function S(){for(const B in u)o.deleteBuffer(u[B]);h=[],u={},f={}}return{bind:_,update:g,dispose:S}}class xR{constructor(n={}){const{canvas:a=iE(),context:s=null,depth:u=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:_=!0,preserveDrawingBuffer:g=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:x=!1}=n;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const A=new Uint32Array(4),C=new Int32Array(4);let y=null,S=null;const B=[],P=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ar,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let F=!1;this._outputColorSpace=_i;let I=0,O=0,k=null,D=-1,w=null;const V=new rn,it=new rn;let ut=null;const gt=new Be(0);let lt=0,W=a.width,at=a.height,Z=1,_t=null,St=null;const Ht=new rn(0,0,W,at),se=new rn(0,0,W,at);let Te=!1;const z=new dS;let ct=!1,J=!1;const nt=new hn,yt=new ot,Ut=new rn,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Mt=!1;function kt(){return k===null?Z:1}let L=s;function Fe(b,j){return a.getContext(b,j)}try{const b={alpha:!0,depth:u,stencil:f,antialias:d,premultipliedAlpha:_,preserveDrawingBuffer:g,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${yp}`),a.addEventListener("webglcontextlost",wt,!1),a.addEventListener("webglcontextrestored",Gt,!1),a.addEventListener("webglcontextcreationerror",xt,!1),L===null){const j="webgl2";if(L=Fe(j,b),L===null)throw Fe(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let ae,Kt,Nt,ne,Bt,oe,qe,Ye,U,T,tt,dt,vt,ft,Vt,Rt,Wt,Zt,Tt,Lt,ee,jt,Ot,ce;function G(){ae=new Db(L),ae.init(),jt=new hR(L,ae),Kt=new Eb(L,ae,n,jt),Nt=new cR(L,ae),Kt.reversedDepthBuffer&&x&&Nt.buffers.depth.setReversed(!0),ne=new Lb(L),Bt=new Q1,oe=new fR(L,ae,Nt,Bt,Kt,jt,ne),qe=new Ab(R),Ye=new wb(R),U=new FE(L),Ot=new yb(L,U),T=new Ub(L,U,ne,Ot),tt=new zb(L,T,U,ne),Tt=new Ob(L,Kt,oe),Rt=new Tb(Bt),dt=new K1(R,qe,Ye,ae,Kt,Ot,Rt),vt=new vR(R,Bt),ft=new $1,Vt=new rR(ae),Zt=new xb(R,qe,Ye,Nt,tt,M,_),Wt=new lR(R,tt,Kt),ce=new SR(L,ne,Kt,Nt),Lt=new Mb(L,ae,ne),ee=new Nb(L,ae,ne),ne.programs=dt.programs,R.capabilities=Kt,R.extensions=ae,R.properties=Bt,R.renderLists=ft,R.shadowMap=Wt,R.state=Nt,R.info=ne}G();const At=new gR(R,L);this.xr=At,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const b=ae.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=ae.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(b){b!==void 0&&(Z=b,this.setSize(W,at,!1))},this.getSize=function(b){return b.set(W,at)},this.setSize=function(b,j,rt=!0){if(At.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=b,at=j,a.width=Math.floor(b*Z),a.height=Math.floor(j*Z),rt===!0&&(a.style.width=b+"px",a.style.height=j+"px"),this.setViewport(0,0,b,j)},this.getDrawingBufferSize=function(b){return b.set(W*Z,at*Z).floor()},this.setDrawingBufferSize=function(b,j,rt){W=b,at=j,Z=rt,a.width=Math.floor(b*rt),a.height=Math.floor(j*rt),this.setViewport(0,0,b,j)},this.getCurrentViewport=function(b){return b.copy(V)},this.getViewport=function(b){return b.copy(Ht)},this.setViewport=function(b,j,rt,st){b.isVector4?Ht.set(b.x,b.y,b.z,b.w):Ht.set(b,j,rt,st),Nt.viewport(V.copy(Ht).multiplyScalar(Z).round())},this.getScissor=function(b){return b.copy(se)},this.setScissor=function(b,j,rt,st){b.isVector4?se.set(b.x,b.y,b.z,b.w):se.set(b,j,rt,st),Nt.scissor(it.copy(se).multiplyScalar(Z).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(b){Nt.setScissorTest(Te=b)},this.setOpaqueSort=function(b){_t=b},this.setTransparentSort=function(b){St=b},this.getClearColor=function(b){return b.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(b=!0,j=!0,rt=!0){let st=0;if(b){let K=!1;if(k!==null){const Et=k.texture.format;K=Et===Rp||Et===bp||Et===Ap}if(K){const Et=k.texture.type,zt=Et===Sa||Et===qr||Et===el||Et===nl||Et===Ep||Et===Tp,It=Zt.getClearColor(),Ct=Zt.getClearAlpha(),Xt=It.r,te=It.g,Jt=It.b;zt?(A[0]=Xt,A[1]=te,A[2]=Jt,A[3]=Ct,L.clearBufferuiv(L.COLOR,0,A)):(C[0]=Xt,C[1]=te,C[2]=Jt,C[3]=Ct,L.clearBufferiv(L.COLOR,0,C))}else st|=L.COLOR_BUFFER_BIT}j&&(st|=L.DEPTH_BUFFER_BIT),rt&&(st|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",wt,!1),a.removeEventListener("webglcontextrestored",Gt,!1),a.removeEventListener("webglcontextcreationerror",xt,!1),Zt.dispose(),ft.dispose(),Vt.dispose(),Bt.dispose(),qe.dispose(),Ye.dispose(),tt.dispose(),Ot.dispose(),ce.dispose(),dt.dispose(),At.dispose(),At.removeEventListener("sessionstart",dn),At.removeEventListener("sessionend",Cn),Wi.stop()};function wt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function Gt(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const b=ne.autoReset,j=Wt.enabled,rt=Wt.autoUpdate,st=Wt.needsUpdate,K=Wt.type;G(),ne.autoReset=b,Wt.enabled=j,Wt.autoUpdate=rt,Wt.needsUpdate=st,Wt.type=K}function xt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function mt(b){const j=b.target;j.removeEventListener("dispose",mt),Yt(j)}function Yt(b){ue(b),Bt.remove(b)}function ue(b){const j=Bt.get(b).programs;j!==void 0&&(j.forEach(function(rt){dt.releaseProgram(rt)}),b.isShaderMaterial&&dt.releaseShaderCache(b))}this.renderBufferDirect=function(b,j,rt,st,K,Et){j===null&&(j=bt);const zt=K.isMesh&&K.matrixWorld.determinant()<0,It=dl(b,j,rt,st,K);Nt.setMaterial(st,zt);let Ct=rt.index,Xt=1;if(st.wireframe===!0){if(Ct=T.getWireframeAttribute(rt),Ct===void 0)return;Xt=2}const te=rt.drawRange,Jt=rt.attributes.position;let _e=te.start*Xt,Le=(te.start+te.count)*Xt;Et!==null&&(_e=Math.max(_e,Et.start*Xt),Le=Math.min(Le,(Et.start+Et.count)*Xt)),Ct!==null?(_e=Math.max(_e,0),Le=Math.min(Le,Ct.count)):Jt!=null&&(_e=Math.max(_e,0),Le=Math.min(Le,Jt.count));const Ke=Le-_e;if(Ke<0||Ke===1/0)return;Ot.setup(K,st,It,rt,Ct);let De,be=Lt;if(Ct!==null&&(De=U.get(Ct),be=ee,be.setIndex(De)),K.isMesh)st.wireframe===!0?(Nt.setLineWidth(st.wireframeLinewidth*kt()),be.setMode(L.LINES)):be.setMode(L.TRIANGLES);else if(K.isLine){let $t=st.linewidth;$t===void 0&&($t=1),Nt.setLineWidth($t*kt()),K.isLineSegments?be.setMode(L.LINES):K.isLineLoop?be.setMode(L.LINE_LOOP):be.setMode(L.LINE_STRIP)}else K.isPoints?be.setMode(L.POINTS):K.isSprite&&be.setMode(L.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)rl("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))be.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const $t=K._multiDrawStarts,Ue=K._multiDrawCounts,me=K._multiDrawCount,pn=Ct?U.get(Ct).bytesPerElement:1,Zn=Bt.get(st).currentProgram.getUniforms();for(let Re=0;Re<me;Re++)Zn.setValue(L,"_gl_DrawID",Re),be.render($t[Re]/pn,Ue[Re])}else if(K.isInstancedMesh)be.renderInstances(_e,Ke,K.count);else if(rt.isInstancedBufferGeometry){const $t=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Ue=Math.min(rt.instanceCount,$t);be.renderInstances(_e,Ke,Ue)}else be.render(_e,Ke)};function He(b,j,rt){b.transparent===!0&&b.side===ma&&b.forceSinglePass===!1?(b.side=Yn,b.needsUpdate=!0,si(b,j,rt),b.side=rr,b.needsUpdate=!0,si(b,j,rt),b.side=ma):si(b,j,rt)}this.compile=function(b,j,rt=null){rt===null&&(rt=b),S=Vt.get(rt),S.init(j),P.push(S),rt.traverseVisible(function(K){K.isLight&&K.layers.test(j.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),b!==rt&&b.traverseVisible(function(K){K.isLight&&K.layers.test(j.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights();const st=new Set;return b.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Et=K.material;if(Et)if(Array.isArray(Et))for(let zt=0;zt<Et.length;zt++){const It=Et[zt];He(It,rt,K),st.add(It)}else He(Et,rt,K),st.add(Et)}),S=P.pop(),st},this.compileAsync=function(b,j,rt=null){const st=this.compile(b,j,rt);return new Promise(K=>{function Et(){if(st.forEach(function(zt){Bt.get(zt).currentProgram.isReady()&&st.delete(zt)}),st.size===0){K(b);return}setTimeout(Et,10)}ae.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let xe=null;function Je(b){xe&&xe(b)}function dn(){Wi.stop()}function Cn(){Wi.start()}const Wi=new _S;Wi.setAnimationLoop(Je),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(b){xe=b,At.setAnimationLoop(b),b===null?Wi.stop():Wi.start()},At.addEventListener("sessionstart",dn),At.addEventListener("sessionend",Cn),this.render=function(b,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(At.cameraAutoUpdate===!0&&At.updateCamera(j),j=At.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,j,k),S=Vt.get(b,P.length),S.init(j),P.push(S),nt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),z.setFromProjectionMatrix(nt,Yi,j.reversedDepth),J=this.localClippingEnabled,ct=Rt.init(this.clippingPlanes,J),y=ft.get(b,B.length),y.init(),B.push(y),At.enabled===!0&&At.isPresenting===!0){const Et=R.xr.getDepthSensingMesh();Et!==null&&no(Et,j,-1/0,R.sortObjects)}no(b,j,0,R.sortObjects),y.finish(),R.sortObjects===!0&&y.sort(_t,St),Mt=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,Mt&&Zt.addToRenderList(y,b),this.info.render.frame++,ct===!0&&Rt.beginShadows();const rt=S.state.shadowsArray;Wt.render(rt,b,j),ct===!0&&Rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const st=y.opaque,K=y.transmissive;if(S.setupLights(),j.isArrayCamera){const Et=j.cameras;if(K.length>0)for(let zt=0,It=Et.length;zt<It;zt++){const Ct=Et[zt];or(st,K,b,Ct)}Mt&&Zt.render(b);for(let zt=0,It=Et.length;zt<It;zt++){const Ct=Et[zt];hl(y,b,Ct,Ct.viewport)}}else K.length>0&&or(st,K,b,j),Mt&&Zt.render(b),hl(y,b,j);k!==null&&O===0&&(oe.updateMultisampleRenderTarget(k),oe.updateRenderTargetMipmap(k)),b.isScene===!0&&b.onAfterRender(R,b,j),Ot.resetDefaultState(),D=-1,w=null,P.pop(),P.length>0?(S=P[P.length-1],ct===!0&&Rt.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,B.pop(),B.length>0?y=B[B.length-1]:y=null};function no(b,j,rt,st){if(b.visible===!1)return;if(b.layers.test(j.layers)){if(b.isGroup)rt=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(j);else if(b.isLight)S.pushLight(b),b.castShadow&&S.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||z.intersectsSprite(b)){st&&Ut.setFromMatrixPosition(b.matrixWorld).applyMatrix4(nt);const zt=tt.update(b),It=b.material;It.visible&&y.push(b,zt,It,rt,Ut.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||z.intersectsObject(b))){const zt=tt.update(b),It=b.material;if(st&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ut.copy(b.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),Ut.copy(zt.boundingSphere.center)),Ut.applyMatrix4(b.matrixWorld).applyMatrix4(nt)),Array.isArray(It)){const Ct=zt.groups;for(let Xt=0,te=Ct.length;Xt<te;Xt++){const Jt=Ct[Xt],_e=It[Jt.materialIndex];_e&&_e.visible&&y.push(b,zt,_e,rt,Ut.z,Jt)}}else It.visible&&y.push(b,zt,It,rt,Ut.z,null)}}const Et=b.children;for(let zt=0,It=Et.length;zt<It;zt++)no(Et[zt],j,rt,st)}function hl(b,j,rt,st){const K=b.opaque,Et=b.transmissive,zt=b.transparent;S.setupLightsView(rt),ct===!0&&Rt.setGlobalState(R.clippingPlanes,rt),st&&Nt.viewport(V.copy(st)),K.length>0&&ji(K,j,rt),Et.length>0&&ji(Et,j,rt),zt.length>0&&ji(zt,j,rt),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function or(b,j,rt,st){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[st.id]===void 0&&(S.state.transmissionRenderTarget[st.id]=new kr(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?sl:Sa,minFilter:Vr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));const Et=S.state.transmissionRenderTarget[st.id],zt=st.viewport||V;Et.setSize(zt.z*R.transmissionResolutionScale,zt.w*R.transmissionResolutionScale);const It=R.getRenderTarget(),Ct=R.getActiveCubeFace(),Xt=R.getActiveMipmapLevel();R.setRenderTarget(Et),R.getClearColor(gt),lt=R.getClearAlpha(),lt<1&&R.setClearColor(16777215,.5),R.clear(),Mt&&Zt.render(rt);const te=R.toneMapping;R.toneMapping=ar;const Jt=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),S.setupLightsView(st),ct===!0&&Rt.setGlobalState(R.clippingPlanes,st),ji(b,rt,st),oe.updateMultisampleRenderTarget(Et),oe.updateRenderTargetMipmap(Et),ae.has("WEBGL_multisampled_render_to_texture")===!1){let _e=!1;for(let Le=0,Ke=j.length;Le<Ke;Le++){const De=j[Le],be=De.object,$t=De.geometry,Ue=De.material,me=De.group;if(Ue.side===ma&&be.layers.test(st.layers)){const pn=Ue.side;Ue.side=Yn,Ue.needsUpdate=!0,lr(be,rt,st,$t,Ue,me),Ue.side=pn,Ue.needsUpdate=!0,_e=!0}}_e===!0&&(oe.updateMultisampleRenderTarget(Et),oe.updateRenderTargetMipmap(Et))}R.setRenderTarget(It,Ct,Xt),R.setClearColor(gt,lt),Jt!==void 0&&(st.viewport=Jt),R.toneMapping=te}function ji(b,j,rt){const st=j.isScene===!0?j.overrideMaterial:null;for(let K=0,Et=b.length;K<Et;K++){const zt=b[K],It=zt.object,Ct=zt.geometry,Xt=zt.group;let te=zt.material;te.allowOverride===!0&&st!==null&&(te=st),It.layers.test(rt.layers)&&lr(It,j,rt,Ct,te,Xt)}}function lr(b,j,rt,st,K,Et){b.onBeforeRender(R,j,rt,st,K,Et),b.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),K.onBeforeRender(R,j,rt,st,b,Et),K.transparent===!0&&K.side===ma&&K.forceSinglePass===!1?(K.side=Yn,K.needsUpdate=!0,R.renderBufferDirect(rt,j,st,K,b,Et),K.side=rr,K.needsUpdate=!0,R.renderBufferDirect(rt,j,st,K,b,Et),K.side=ma):R.renderBufferDirect(rt,j,st,K,b,Et),b.onAfterRender(R,j,rt,st,K,Et)}function si(b,j,rt){j.isScene!==!0&&(j=bt);const st=Bt.get(b),K=S.state.lights,Et=S.state.shadowsArray,zt=K.state.version,It=dt.getParameters(b,K.state,Et,j,rt),Ct=dt.getProgramCacheKey(It);let Xt=st.programs;st.environment=b.isMeshStandardMaterial?j.environment:null,st.fog=j.fog,st.envMap=(b.isMeshStandardMaterial?Ye:qe).get(b.envMap||st.environment),st.envMapRotation=st.environment!==null&&b.envMap===null?j.environmentRotation:b.envMapRotation,Xt===void 0&&(b.addEventListener("dispose",mt),Xt=new Map,st.programs=Xt);let te=Xt.get(Ct);if(te!==void 0){if(st.currentProgram===te&&st.lightsStateVersion===zt)return Ma(b,It),te}else It.uniforms=dt.getUniforms(b),b.onBeforeCompile(It,R),te=dt.acquireProgram(It,Ct),Xt.set(Ct,te),st.uniforms=It.uniforms;const Jt=st.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Jt.clippingPlanes=Rt.uniform),Ma(b,It),st.needsLights=pl(b),st.lightsStateVersion=zt,st.needsLights&&(Jt.ambientLightColor.value=K.state.ambient,Jt.lightProbe.value=K.state.probe,Jt.directionalLights.value=K.state.directional,Jt.directionalLightShadows.value=K.state.directionalShadow,Jt.spotLights.value=K.state.spot,Jt.spotLightShadows.value=K.state.spotShadow,Jt.rectAreaLights.value=K.state.rectArea,Jt.ltc_1.value=K.state.rectAreaLTC1,Jt.ltc_2.value=K.state.rectAreaLTC2,Jt.pointLights.value=K.state.point,Jt.pointLightShadows.value=K.state.pointShadow,Jt.hemisphereLights.value=K.state.hemi,Jt.directionalShadowMap.value=K.state.directionalShadowMap,Jt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Jt.spotShadowMap.value=K.state.spotShadowMap,Jt.spotLightMatrix.value=K.state.spotLightMatrix,Jt.spotLightMap.value=K.state.spotLightMap,Jt.pointShadowMap.value=K.state.pointShadowMap,Jt.pointShadowMatrix.value=K.state.pointShadowMatrix),st.currentProgram=te,st.uniformsList=null,te}function ur(b){if(b.uniformsList===null){const j=b.currentProgram.getUniforms();b.uniformsList=uc.seqWithValue(j.seq,b.uniforms)}return b.uniformsList}function Ma(b,j){const rt=Bt.get(b);rt.outputColorSpace=j.outputColorSpace,rt.batching=j.batching,rt.batchingColor=j.batchingColor,rt.instancing=j.instancing,rt.instancingColor=j.instancingColor,rt.instancingMorph=j.instancingMorph,rt.skinning=j.skinning,rt.morphTargets=j.morphTargets,rt.morphNormals=j.morphNormals,rt.morphColors=j.morphColors,rt.morphTargetsCount=j.morphTargetsCount,rt.numClippingPlanes=j.numClippingPlanes,rt.numIntersection=j.numClipIntersection,rt.vertexAlphas=j.vertexAlphas,rt.vertexTangents=j.vertexTangents,rt.toneMapping=j.toneMapping}function dl(b,j,rt,st,K){j.isScene!==!0&&(j=bt),oe.resetTextureUnits();const Et=j.fog,zt=st.isMeshStandardMaterial?j.environment:null,It=k===null?R.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Js,Ct=(st.isMeshStandardMaterial?Ye:qe).get(st.envMap||zt),Xt=st.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,te=!!rt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Jt=!!rt.morphAttributes.position,_e=!!rt.morphAttributes.normal,Le=!!rt.morphAttributes.color;let Ke=ar;st.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Ke=R.toneMapping);const De=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,be=De!==void 0?De.length:0,$t=Bt.get(st),Ue=S.state.lights;if(ct===!0&&(J===!0||b!==w)){const tn=b===w&&st.id===D;Rt.setState(st,b,tn)}let me=!1;st.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==Ue.state.version||$t.outputColorSpace!==It||K.isBatchedMesh&&$t.batching===!1||!K.isBatchedMesh&&$t.batching===!0||K.isBatchedMesh&&$t.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&$t.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&$t.instancing===!1||!K.isInstancedMesh&&$t.instancing===!0||K.isSkinnedMesh&&$t.skinning===!1||!K.isSkinnedMesh&&$t.skinning===!0||K.isInstancedMesh&&$t.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&$t.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&$t.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&$t.instancingMorph===!1&&K.morphTexture!==null||$t.envMap!==Ct||st.fog===!0&&$t.fog!==Et||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==Rt.numPlanes||$t.numIntersection!==Rt.numIntersection)||$t.vertexAlphas!==Xt||$t.vertexTangents!==te||$t.morphTargets!==Jt||$t.morphNormals!==_e||$t.morphColors!==Le||$t.toneMapping!==Ke||$t.morphTargetsCount!==be)&&(me=!0):(me=!0,$t.__version=st.version);let pn=$t.currentProgram;me===!0&&(pn=si(st,j,K));let Zn=!1,Re=!1,Ea=!1;const We=pn.getUniforms(),Ln=$t.uniforms;if(Nt.useProgram(pn.program)&&(Zn=!0,Re=!0,Ea=!0),st.id!==D&&(D=st.id,Re=!0),Zn||w!==b){Nt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),We.setValue(L,"projectionMatrix",b.projectionMatrix),We.setValue(L,"viewMatrix",b.matrixWorldInverse);const wn=We.map.cameraPosition;wn!==void 0&&wn.setValue(L,yt.setFromMatrixPosition(b.matrixWorld)),Kt.logarithmicDepthBuffer&&We.setValue(L,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&We.setValue(L,"isOrthographic",b.isOrthographicCamera===!0),w!==b&&(w=b,Re=!0,Ea=!0)}if(K.isSkinnedMesh){We.setOptional(L,K,"bindMatrix"),We.setOptional(L,K,"bindMatrixInverse");const tn=K.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),We.setValue(L,"boneTexture",tn.boneTexture,oe))}K.isBatchedMesh&&(We.setOptional(L,K,"batchingTexture"),We.setValue(L,"batchingTexture",K._matricesTexture,oe),We.setOptional(L,K,"batchingIdTexture"),We.setValue(L,"batchingIdTexture",K._indirectTexture,oe),We.setOptional(L,K,"batchingColorTexture"),K._colorsTexture!==null&&We.setValue(L,"batchingColorTexture",K._colorsTexture,oe));const sn=rt.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&Tt.update(K,rt,pn),(Re||$t.receiveShadow!==K.receiveShadow)&&($t.receiveShadow=K.receiveShadow,We.setValue(L,"receiveShadow",K.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(Ln.envMap.value=Ct,Ln.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&j.environment!==null&&(Ln.envMapIntensity.value=j.environmentIntensity),Re&&(We.setValue(L,"toneMappingExposure",R.toneMappingExposure),$t.needsLights&&_c(Ln,Ea),Et&&st.fog===!0&&vt.refreshFogUniforms(Ln,Et),vt.refreshMaterialUniforms(Ln,st,Z,at,S.state.transmissionRenderTarget[b.id]),uc.upload(L,ur($t),Ln,oe)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(uc.upload(L,ur($t),Ln,oe),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&We.setValue(L,"center",K.center),We.setValue(L,"modelViewMatrix",K.modelViewMatrix),We.setValue(L,"normalMatrix",K.normalMatrix),We.setValue(L,"modelMatrix",K.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){const tn=st.uniformsGroups;for(let wn=0,Yr=tn.length;wn<Yr;wn++){const Ni=tn[wn];ce.update(Ni,pn),ce.bind(Ni,pn)}}return pn}function _c(b,j){b.ambientLightColor.needsUpdate=j,b.lightProbe.needsUpdate=j,b.directionalLights.needsUpdate=j,b.directionalLightShadows.needsUpdate=j,b.pointLights.needsUpdate=j,b.pointLightShadows.needsUpdate=j,b.spotLights.needsUpdate=j,b.spotLightShadows.needsUpdate=j,b.rectAreaLights.needsUpdate=j,b.hemisphereLights.needsUpdate=j}function pl(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(b,j,rt){const st=Bt.get(b);st.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),Bt.get(b.texture).__webglTexture=j,Bt.get(b.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:rt,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,j){const rt=Bt.get(b);rt.__webglFramebuffer=j,rt.__useDefaultFramebuffer=j===void 0};const io=L.createFramebuffer();this.setRenderTarget=function(b,j=0,rt=0){k=b,I=j,O=rt;let st=!0,K=null,Et=!1,zt=!1;if(b){const Ct=Bt.get(b);if(Ct.__useDefaultFramebuffer!==void 0)Nt.bindFramebuffer(L.FRAMEBUFFER,null),st=!1;else if(Ct.__webglFramebuffer===void 0)oe.setupRenderTarget(b);else if(Ct.__hasExternalTextures)oe.rebindTextures(b,Bt.get(b.texture).__webglTexture,Bt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Jt=b.depthTexture;if(Ct.__boundDepthTexture!==Jt){if(Jt!==null&&Bt.has(Jt)&&(b.width!==Jt.image.width||b.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(b)}}const Xt=b.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(zt=!0);const te=Bt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(te[j])?K=te[j][rt]:K=te[j],Et=!0):b.samples>0&&oe.useMultisampledRTT(b)===!1?K=Bt.get(b).__webglMultisampledFramebuffer:Array.isArray(te)?K=te[rt]:K=te,V.copy(b.viewport),it.copy(b.scissor),ut=b.scissorTest}else V.copy(Ht).multiplyScalar(Z).floor(),it.copy(se).multiplyScalar(Z).floor(),ut=Te;if(rt!==0&&(K=io),Nt.bindFramebuffer(L.FRAMEBUFFER,K)&&st&&Nt.drawBuffers(b,K),Nt.viewport(V),Nt.scissor(it),Nt.setScissorTest(ut),Et){const Ct=Bt.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct.__webglTexture,rt)}else if(zt){const Ct=j;for(let Xt=0;Xt<b.textures.length;Xt++){const te=Bt.get(b.textures[Xt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Xt,te.__webglTexture,rt,Ct)}}else if(b!==null&&rt!==0){const Ct=Bt.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ct.__webglTexture,rt)}D=-1},this.readRenderTargetPixels=function(b,j,rt,st,K,Et,zt,It=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Bt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&zt!==void 0&&(Ct=Ct[zt]),Ct){Nt.bindFramebuffer(L.FRAMEBUFFER,Ct);try{const Xt=b.textures[It],te=Xt.format,Jt=Xt.type;if(!Kt.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=b.width-st&&rt>=0&&rt<=b.height-K&&(b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+It),L.readPixels(j,rt,st,K,jt.convert(te),jt.convert(Jt),Et))}finally{const Xt=k!==null?Bt.get(k).__webglFramebuffer:null;Nt.bindFramebuffer(L.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(b,j,rt,st,K,Et,zt,It=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Bt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&zt!==void 0&&(Ct=Ct[zt]),Ct)if(j>=0&&j<=b.width-st&&rt>=0&&rt<=b.height-K){Nt.bindFramebuffer(L.FRAMEBUFFER,Ct);const Xt=b.textures[It],te=Xt.format,Jt=Xt.type;if(!Kt.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const _e=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,_e),L.bufferData(L.PIXEL_PACK_BUFFER,Et.byteLength,L.STREAM_READ),b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+It),L.readPixels(j,rt,st,K,jt.convert(te),jt.convert(Jt),0);const Le=k!==null?Bt.get(k).__webglFramebuffer:null;Nt.bindFramebuffer(L.FRAMEBUFFER,Le);const Ke=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await aE(L,Ke,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,_e),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Et),L.deleteBuffer(_e),L.deleteSync(Ke),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,j=null,rt=0){const st=Math.pow(2,-rt),K=Math.floor(b.image.width*st),Et=Math.floor(b.image.height*st),zt=j!==null?j.x:0,It=j!==null?j.y:0;oe.setTexture2D(b,0),L.copyTexSubImage2D(L.TEXTURE_2D,rt,0,0,zt,It,K,Et),Nt.unbindTexture()};const cr=L.createFramebuffer(),vc=L.createFramebuffer();this.copyTextureToTexture=function(b,j,rt=null,st=null,K=0,Et=null){Et===null&&(K!==0?(rl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=K,K=0):Et=0);let zt,It,Ct,Xt,te,Jt,_e,Le,Ke;const De=b.isCompressedTexture?b.mipmaps[Et]:b.image;if(rt!==null)zt=rt.max.x-rt.min.x,It=rt.max.y-rt.min.y,Ct=rt.isBox3?rt.max.z-rt.min.z:1,Xt=rt.min.x,te=rt.min.y,Jt=rt.isBox3?rt.min.z:0;else{const sn=Math.pow(2,-K);zt=Math.floor(De.width*sn),It=Math.floor(De.height*sn),b.isDataArrayTexture?Ct=De.depth:b.isData3DTexture?Ct=Math.floor(De.depth*sn):Ct=1,Xt=0,te=0,Jt=0}st!==null?(_e=st.x,Le=st.y,Ke=st.z):(_e=0,Le=0,Ke=0);const be=jt.convert(j.format),$t=jt.convert(j.type);let Ue;j.isData3DTexture?(oe.setTexture3D(j,0),Ue=L.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(oe.setTexture2DArray(j,0),Ue=L.TEXTURE_2D_ARRAY):(oe.setTexture2D(j,0),Ue=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,j.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,j.unpackAlignment);const me=L.getParameter(L.UNPACK_ROW_LENGTH),pn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Zn=L.getParameter(L.UNPACK_SKIP_PIXELS),Re=L.getParameter(L.UNPACK_SKIP_ROWS),Ea=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,De.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,De.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Xt),L.pixelStorei(L.UNPACK_SKIP_ROWS,te),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Jt);const We=b.isDataArrayTexture||b.isData3DTexture,Ln=j.isDataArrayTexture||j.isData3DTexture;if(b.isDepthTexture){const sn=Bt.get(b),tn=Bt.get(j),wn=Bt.get(sn.__renderTarget),Yr=Bt.get(tn.__renderTarget);Nt.bindFramebuffer(L.READ_FRAMEBUFFER,wn.__webglFramebuffer),Nt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Yr.__webglFramebuffer);for(let Ni=0;Ni<Ct;Ni++)We&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Bt.get(b).__webglTexture,K,Jt+Ni),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Bt.get(j).__webglTexture,Et,Ke+Ni)),L.blitFramebuffer(Xt,te,zt,It,_e,Le,zt,It,L.DEPTH_BUFFER_BIT,L.NEAREST);Nt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(K!==0||b.isRenderTargetTexture||Bt.has(b)){const sn=Bt.get(b),tn=Bt.get(j);Nt.bindFramebuffer(L.READ_FRAMEBUFFER,cr),Nt.bindFramebuffer(L.DRAW_FRAMEBUFFER,vc);for(let wn=0;wn<Ct;wn++)We?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,sn.__webglTexture,K,Jt+wn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,sn.__webglTexture,K),Ln?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,tn.__webglTexture,Et,Ke+wn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,tn.__webglTexture,Et),K!==0?L.blitFramebuffer(Xt,te,zt,It,_e,Le,zt,It,L.COLOR_BUFFER_BIT,L.NEAREST):Ln?L.copyTexSubImage3D(Ue,Et,_e,Le,Ke+wn,Xt,te,zt,It):L.copyTexSubImage2D(Ue,Et,_e,Le,Xt,te,zt,It);Nt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ln?b.isDataTexture||b.isData3DTexture?L.texSubImage3D(Ue,Et,_e,Le,Ke,zt,It,Ct,be,$t,De.data):j.isCompressedArrayTexture?L.compressedTexSubImage3D(Ue,Et,_e,Le,Ke,zt,It,Ct,be,De.data):L.texSubImage3D(Ue,Et,_e,Le,Ke,zt,It,Ct,be,$t,De):b.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Et,_e,Le,zt,It,be,$t,De.data):b.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Et,_e,Le,De.width,De.height,be,De.data):L.texSubImage2D(L.TEXTURE_2D,Et,_e,Le,zt,It,be,$t,De);L.pixelStorei(L.UNPACK_ROW_LENGTH,me),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,pn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Zn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Re),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ea),Et===0&&j.generateMipmaps&&L.generateMipmap(Ue),Nt.unbindTexture()},this.initRenderTarget=function(b){Bt.get(b).__webglFramebuffer===void 0&&oe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?oe.setTextureCube(b,0):b.isData3DTexture?oe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?oe.setTexture2DArray(b,0):oe.setTexture2D(b,0),Nt.unbindTexture()},this.resetState=function(){I=0,O=0,k=null,Nt.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const a=this.getContext();a.drawingBufferColorSpace=we._getDrawingBufferColorSpace(n),a.unpackColorSpace=we._getUnpackColorSpace()}}function yR(){const o=Fn.useRef(null);return Fn.useEffect(()=>{const n=o.current;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;let a;try{a=new xR({alpha:!0,antialias:!0})}catch{return}const s=new wE,u=new vi(60,1,.1,100);u.position.z=12;const f=new ya,h=new Float32Array(900);for(let m=0;m<h.length;m++)h[m]=(Math.random()-.5)*24;f.setAttribute("position",new Ui(h,3));const d=new pS({color:14795936,size:.035,transparent:!0,opacity:.55}),_=new LE(f,d);s.add(_),n.appendChild(a.domElement);const g=()=>{u.aspect=n.clientWidth/Math.max(1,n.clientHeight),u.updateProjectionMatrix(),a.setPixelRatio(Math.min(devicePixelRatio,2)),a.setSize(n.clientWidth,n.clientHeight)},v=new ResizeObserver(g);return v.observe(n),g(),a.setAnimationLoop(()=>{_.rotation.y=performance.now()*15e-6,a.render(s,u)}),()=>{v.disconnect(),a.setAnimationLoop(null),f.dispose(),d.dispose(),a.dispose(),a.domElement.remove()}},[]),re.jsx("div",{className:"particles",ref:o,"aria-hidden":"true"})}const Rd=["auto","dusk","ocean","dawn","space","mono"],Cd=["classic","full","minimal"],wd=[["Local time",Intl.DateTimeFormat().resolvedOptions().timeZone],["Stockholm","Europe/Stockholm"],["Tokyo","Asia/Tokyo"],["Mecca","Asia/Riyadh"],["New York","America/New_York"],["London","Europe/London"]],V0="http://localhost:5080";function X0(o){try{return new Intl.DateTimeFormat("en",{timeZone:o}),!0}catch{return!1}}function MR(){const o=new URLSearchParams(location.search),[n,a]=Fn.useState(X0(o.get("zone")||"")?o.get("zone"):wd[0][1]),[s,u]=Fn.useState(Rd.find(R=>R===o.get("scene"))||"auto"),[f,h]=Fn.useState(Cd.find(R=>R===o.get("face"))||"classic"),[d,_]=Fn.useState("Home"),[g,v]=Fn.useState(new Date),[m,x]=Fn.useState(""),[M,A]=Fn.useState([]),[C,y]=Fn.useState("");Fn.useEffect(()=>{const R=setInterval(()=>v(new Date),1e3);return()=>clearInterval(R)},[]),Fn.useEffect(()=>{const R=new URLSearchParams(location.search).get("design");R&&fetch(V0+"/api/designs/"+encodeURIComponent(R)).then(F=>{if(!F.ok)throw Error();return F.json()}).then(F=>{Rd.includes(F.scene)&&u(F.scene),Cd.includes(F.face)&&h(F.face),X0(F.zone)&&a(F.zone)}).catch(()=>x("Saved design unavailable."))},[]),Fn.useEffect(()=>{if(d!=="Journey")return;const F=new Intl.DateTimeFormat("en-CA",{timeZone:n,month:"2-digit",day:"2-digit"}).formatToParts(g).filter(I=>I.type==="month"||I.type==="day").map(I=>I.value).join("-");y(""),fetch(`/history/${F}.json`).then(I=>{if(!I.ok)throw Error();return I.json()}).then(I=>A(I.events||[])).catch(()=>{A([]),y("Today’s history is being curated.")})},[d,n,g.getMonth(),g.getDate()]);const S=Number(new Intl.DateTimeFormat("en-GB",{timeZone:n,hour:"numeric",hourCycle:"h23"}).format(g)),B=s==="auto"?S<5||S>=21?"space":S<9?"dawn":S<17?"ocean":"dusk":s;async function P(R=!1){try{const F=new URL(location.href);if(F.search="",R){const I=await fetch(V0+"/api/designs",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({scene:s,face:f,zone:n})});if(!I.ok)throw Error();F.searchParams.set("design",(await I.json()).id)}else for(const[I,O]of Object.entries({scene:s,face:f,zone:n}))F.searchParams.set(I,O);await navigator.clipboard.writeText(F.href),x("Link copied.")}catch{x("Could not share. Check API or clipboard permissions.")}}return re.jsxs("main",{className:"stage "+B,children:[d==="Experience"&&re.jsx(yR,{}),re.jsxs("header",{children:[re.jsx("a",{href:location.pathname,className:"brand",children:"JUSTTIME"}),re.jsx("nav",{"aria-label":"Experiences",children:["Home","World","Journey","Studio","Experience"].map(R=>re.jsx("button",{"aria-pressed":d===R,onClick:()=>{_(R),x("")},children:R},R))})]}),re.jsxs("section",{className:"center",children:[re.jsx("div",{className:"city",children:n.replaceAll("_"," ").split("/").pop()}),re.jsx(dM,{zone:n,face:f}),re.jsx("div",{className:"date",children:g.toLocaleDateString("en-GB",{timeZone:n,weekday:"long",day:"numeric",month:"long"})})]}),d==="Journey"&&re.jsxs("section",{className:"journey","aria-label":"Today in history",children:[re.jsx("h1",{children:"Journey through time"}),C&&re.jsx("p",{role:"status",children:C}),re.jsx("div",{className:"journey-list",children:M.map(R=>re.jsxs("article",{className:"journey-event",children:[R.imageUrl&&re.jsx("img",{src:R.imageUrl,alt:"",loading:"lazy"}),re.jsxs("div",{children:[re.jsxs("span",{children:[R.year," · ",R.category.replaceAll("-"," ")]}),re.jsx("p",{children:R.title}),re.jsxs("small",{children:[R.region," · ",re.jsx("a",{href:R.sourceUrl,target:"_blank",rel:"noreferrer",children:R.sourceName})]})]})]},R.id))})]}),d==="World"&&re.jsx("section",{className:"panel",children:re.jsxs("label",{children:["Time zone ",re.jsxs("select",{value:n,onChange:R=>a(R.target.value),children:[wd.map(([R,F])=>re.jsx("option",{value:F,children:R},R)),!wd.some(R=>R[1]===n)&&re.jsx("option",{value:n,children:n})]})]})}),d==="Studio"&&re.jsxs("section",{className:"panel",children:[re.jsxs("label",{children:["Scene ",re.jsx("select",{value:s,onChange:R=>u(R.target.value),children:Rd.map(R=>re.jsx("option",{children:R},R))})]}),re.jsxs("label",{children:["Dial ",re.jsx("select",{value:f,onChange:R=>h(R.target.value),children:Cd.map(R=>re.jsx("option",{children:R},R))})]}),re.jsx("button",{onClick:()=>P(),children:"Copy link"}),re.jsx("button",{onClick:()=>P(!0),children:"Save & share"})]}),re.jsx("div",{role:"status",className:"status",children:m}),re.jsx("footer",{children:"THE ART OF TIME"})]})}hM.createRoot(document.getElementById("root")).render(re.jsx(MR,{}));
