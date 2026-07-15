(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const d of u.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var ih={exports:{}},Io={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var N_;function Wy(){if(N_)return Io;N_=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,u){var d=null;if(u!==void 0&&(d=""+u),l.key!==void 0&&(d=""+l.key),"key"in l){u={};for(var p in l)p!=="key"&&(u[p]=l[p])}else u=l;return l=u.ref,{$$typeof:r,type:s,key:d,ref:l!==void 0?l:null,props:u}}return Io.Fragment=e,Io.jsx=i,Io.jsxs=i,Io}var U_;function Yy(){return U_||(U_=1,ih.exports=Wy()),ih.exports}var h=Yy(),ah={exports:{}},lt={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var L_;function Zy(){if(L_)return lt;L_=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),d=Symbol.for("react.context"),p=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),S=Symbol.iterator;function M(L){return L===null||typeof L!="object"?null:(L=S&&L[S]||L["@@iterator"],typeof L=="function"?L:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,E={};function v(L,ie,xe){this.props=L,this.context=ie,this.refs=E,this.updater=xe||R}v.prototype.isReactComponent={},v.prototype.setState=function(L,ie){if(typeof L!="object"&&typeof L!="function"&&L!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,L,ie,"setState")},v.prototype.forceUpdate=function(L){this.updater.enqueueForceUpdate(this,L,"forceUpdate")};function I(){}I.prototype=v.prototype;function U(L,ie,xe){this.props=L,this.context=ie,this.refs=E,this.updater=xe||R}var D=U.prototype=new I;D.constructor=U,w(D,v.prototype),D.isPureReactComponent=!0;var j=Array.isArray;function B(){}var O={H:null,A:null,T:null,S:null},q=Object.prototype.hasOwnProperty;function N(L,ie,xe){var Z=xe.ref;return{$$typeof:r,type:L,key:ie,ref:Z!==void 0?Z:null,props:xe}}function T(L,ie){return N(L.type,ie,L.props)}function P(L){return typeof L=="object"&&L!==null&&L.$$typeof===r}function J(L){var ie={"=":"=0",":":"=2"};return"$"+L.replace(/[=:]/g,function(xe){return ie[xe]})}var ne=/\/+/g;function he(L,ie){return typeof L=="object"&&L!==null&&L.key!=null?J(""+L.key):ie.toString(36)}function ge(L){switch(L.status){case"fulfilled":return L.value;case"rejected":throw L.reason;default:switch(typeof L.status=="string"?L.then(B,B):(L.status="pending",L.then(function(ie){L.status==="pending"&&(L.status="fulfilled",L.value=ie)},function(ie){L.status==="pending"&&(L.status="rejected",L.reason=ie)})),L.status){case"fulfilled":return L.value;case"rejected":throw L.reason}}throw L}function F(L,ie,xe,Z,fe){var Ae=typeof L;(Ae==="undefined"||Ae==="boolean")&&(L=null);var Me=!1;if(L===null)Me=!0;else switch(Ae){case"bigint":case"string":case"number":Me=!0;break;case"object":switch(L.$$typeof){case r:case e:Me=!0;break;case x:return Me=L._init,F(Me(L._payload),ie,xe,Z,fe)}}if(Me)return fe=fe(L),Me=Z===""?"."+he(L,0):Z,j(fe)?(xe="",Me!=null&&(xe=Me.replace(ne,"$&/")+"/"),F(fe,ie,xe,"",function(et){return et})):fe!=null&&(P(fe)&&(fe=T(fe,xe+(fe.key==null||L&&L.key===fe.key?"":(""+fe.key).replace(ne,"$&/")+"/")+Me)),ie.push(fe)),1;Me=0;var Pe=Z===""?".":Z+":";if(j(L))for(var Xe=0;Xe<L.length;Xe++)Z=L[Xe],Ae=Pe+he(Z,Xe),Me+=F(Z,ie,xe,Ae,fe);else if(Xe=M(L),typeof Xe=="function")for(L=Xe.call(L),Xe=0;!(Z=L.next()).done;)Z=Z.value,Ae=Pe+he(Z,Xe++),Me+=F(Z,ie,xe,Ae,fe);else if(Ae==="object"){if(typeof L.then=="function")return F(ge(L),ie,xe,Z,fe);throw ie=String(L),Error("Objects are not valid as a React child (found: "+(ie==="[object Object]"?"object with keys {"+Object.keys(L).join(", ")+"}":ie)+"). If you meant to render a collection of children, use an array instead.")}return Me}function Q(L,ie,xe){if(L==null)return L;var Z=[],fe=0;return F(L,Z,"","",function(Ae){return ie.call(xe,Ae,fe++)}),Z}function K(L){if(L._status===-1){var ie=L._result;ie=ie(),ie.then(function(xe){(L._status===0||L._status===-1)&&(L._status=1,L._result=xe)},function(xe){(L._status===0||L._status===-1)&&(L._status=2,L._result=xe)}),L._status===-1&&(L._status=0,L._result=ie)}if(L._status===1)return L._result.default;throw L._result}var Se=typeof reportError=="function"?reportError:function(L){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ie=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof L=="object"&&L!==null&&typeof L.message=="string"?String(L.message):String(L),error:L});if(!window.dispatchEvent(ie))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",L);return}console.error(L)},Re={map:Q,forEach:function(L,ie,xe){Q(L,function(){ie.apply(this,arguments)},xe)},count:function(L){var ie=0;return Q(L,function(){ie++}),ie},toArray:function(L){return Q(L,function(ie){return ie})||[]},only:function(L){if(!P(L))throw Error("React.Children.only expected to receive a single React element child.");return L}};return lt.Activity=_,lt.Children=Re,lt.Component=v,lt.Fragment=i,lt.Profiler=l,lt.PureComponent=U,lt.StrictMode=s,lt.Suspense=m,lt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=O,lt.__COMPILER_RUNTIME={__proto__:null,c:function(L){return O.H.useMemoCache(L)}},lt.cache=function(L){return function(){return L.apply(null,arguments)}},lt.cacheSignal=function(){return null},lt.cloneElement=function(L,ie,xe){if(L==null)throw Error("The argument must be a React element, but you passed "+L+".");var Z=w({},L.props),fe=L.key;if(ie!=null)for(Ae in ie.key!==void 0&&(fe=""+ie.key),ie)!q.call(ie,Ae)||Ae==="key"||Ae==="__self"||Ae==="__source"||Ae==="ref"&&ie.ref===void 0||(Z[Ae]=ie[Ae]);var Ae=arguments.length-2;if(Ae===1)Z.children=xe;else if(1<Ae){for(var Me=Array(Ae),Pe=0;Pe<Ae;Pe++)Me[Pe]=arguments[Pe+2];Z.children=Me}return N(L.type,fe,Z)},lt.createContext=function(L){return L={$$typeof:d,_currentValue:L,_currentValue2:L,_threadCount:0,Provider:null,Consumer:null},L.Provider=L,L.Consumer={$$typeof:u,_context:L},L},lt.createElement=function(L,ie,xe){var Z,fe={},Ae=null;if(ie!=null)for(Z in ie.key!==void 0&&(Ae=""+ie.key),ie)q.call(ie,Z)&&Z!=="key"&&Z!=="__self"&&Z!=="__source"&&(fe[Z]=ie[Z]);var Me=arguments.length-2;if(Me===1)fe.children=xe;else if(1<Me){for(var Pe=Array(Me),Xe=0;Xe<Me;Xe++)Pe[Xe]=arguments[Xe+2];fe.children=Pe}if(L&&L.defaultProps)for(Z in Me=L.defaultProps,Me)fe[Z]===void 0&&(fe[Z]=Me[Z]);return N(L,Ae,fe)},lt.createRef=function(){return{current:null}},lt.forwardRef=function(L){return{$$typeof:p,render:L}},lt.isValidElement=P,lt.lazy=function(L){return{$$typeof:x,_payload:{_status:-1,_result:L},_init:K}},lt.memo=function(L,ie){return{$$typeof:g,type:L,compare:ie===void 0?null:ie}},lt.startTransition=function(L){var ie=O.T,xe={};O.T=xe;try{var Z=L(),fe=O.S;fe!==null&&fe(xe,Z),typeof Z=="object"&&Z!==null&&typeof Z.then=="function"&&Z.then(B,Se)}catch(Ae){Se(Ae)}finally{ie!==null&&xe.types!==null&&(ie.types=xe.types),O.T=ie}},lt.unstable_useCacheRefresh=function(){return O.H.useCacheRefresh()},lt.use=function(L){return O.H.use(L)},lt.useActionState=function(L,ie,xe){return O.H.useActionState(L,ie,xe)},lt.useCallback=function(L,ie){return O.H.useCallback(L,ie)},lt.useContext=function(L){return O.H.useContext(L)},lt.useDebugValue=function(){},lt.useDeferredValue=function(L,ie){return O.H.useDeferredValue(L,ie)},lt.useEffect=function(L,ie){return O.H.useEffect(L,ie)},lt.useEffectEvent=function(L){return O.H.useEffectEvent(L)},lt.useId=function(){return O.H.useId()},lt.useImperativeHandle=function(L,ie,xe){return O.H.useImperativeHandle(L,ie,xe)},lt.useInsertionEffect=function(L,ie){return O.H.useInsertionEffect(L,ie)},lt.useLayoutEffect=function(L,ie){return O.H.useLayoutEffect(L,ie)},lt.useMemo=function(L,ie){return O.H.useMemo(L,ie)},lt.useOptimistic=function(L,ie){return O.H.useOptimistic(L,ie)},lt.useReducer=function(L,ie,xe){return O.H.useReducer(L,ie,xe)},lt.useRef=function(L){return O.H.useRef(L)},lt.useState=function(L){return O.H.useState(L)},lt.useSyncExternalStore=function(L,ie,xe){return O.H.useSyncExternalStore(L,ie,xe)},lt.useTransition=function(){return O.H.useTransition()},lt.version="19.2.7",lt}var O_;function Ld(){return O_||(O_=1,ah.exports=Zy()),ah.exports}var Te=Ld(),sh={exports:{}},Bo={},rh={exports:{}},oh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var P_;function Ky(){return P_||(P_=1,(function(r){function e(F,Q){var K=F.length;F.push(Q);e:for(;0<K;){var Se=K-1>>>1,Re=F[Se];if(0<l(Re,Q))F[Se]=Q,F[K]=Re,K=Se;else break e}}function i(F){return F.length===0?null:F[0]}function s(F){if(F.length===0)return null;var Q=F[0],K=F.pop();if(K!==Q){F[0]=K;e:for(var Se=0,Re=F.length,L=Re>>>1;Se<L;){var ie=2*(Se+1)-1,xe=F[ie],Z=ie+1,fe=F[Z];if(0>l(xe,K))Z<Re&&0>l(fe,xe)?(F[Se]=fe,F[Z]=K,Se=Z):(F[Se]=xe,F[ie]=K,Se=ie);else if(Z<Re&&0>l(fe,K))F[Se]=fe,F[Z]=K,Se=Z;else break e}}return Q}function l(F,Q){var K=F.sortIndex-Q.sortIndex;return K!==0?K:F.id-Q.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;r.unstable_now=function(){return u.now()}}else{var d=Date,p=d.now();r.unstable_now=function(){return d.now()-p}}var m=[],g=[],x=1,_=null,S=3,M=!1,R=!1,w=!1,E=!1,v=typeof setTimeout=="function"?setTimeout:null,I=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function D(F){for(var Q=i(g);Q!==null;){if(Q.callback===null)s(g);else if(Q.startTime<=F)s(g),Q.sortIndex=Q.expirationTime,e(m,Q);else break;Q=i(g)}}function j(F){if(w=!1,D(F),!R)if(i(m)!==null)R=!0,B||(B=!0,J());else{var Q=i(g);Q!==null&&ge(j,Q.startTime-F)}}var B=!1,O=-1,q=5,N=-1;function T(){return E?!0:!(r.unstable_now()-N<q)}function P(){if(E=!1,B){var F=r.unstable_now();N=F;var Q=!0;try{e:{R=!1,w&&(w=!1,I(O),O=-1),M=!0;var K=S;try{t:{for(D(F),_=i(m);_!==null&&!(_.expirationTime>F&&T());){var Se=_.callback;if(typeof Se=="function"){_.callback=null,S=_.priorityLevel;var Re=Se(_.expirationTime<=F);if(F=r.unstable_now(),typeof Re=="function"){_.callback=Re,D(F),Q=!0;break t}_===i(m)&&s(m),D(F)}else s(m);_=i(m)}if(_!==null)Q=!0;else{var L=i(g);L!==null&&ge(j,L.startTime-F),Q=!1}}break e}finally{_=null,S=K,M=!1}Q=void 0}}finally{Q?J():B=!1}}}var J;if(typeof U=="function")J=function(){U(P)};else if(typeof MessageChannel<"u"){var ne=new MessageChannel,he=ne.port2;ne.port1.onmessage=P,J=function(){he.postMessage(null)}}else J=function(){v(P,0)};function ge(F,Q){O=v(function(){F(r.unstable_now())},Q)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(F){F.callback=null},r.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):q=0<F?Math.floor(1e3/F):5},r.unstable_getCurrentPriorityLevel=function(){return S},r.unstable_next=function(F){switch(S){case 1:case 2:case 3:var Q=3;break;default:Q=S}var K=S;S=Q;try{return F()}finally{S=K}},r.unstable_requestPaint=function(){E=!0},r.unstable_runWithPriority=function(F,Q){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var K=S;S=F;try{return Q()}finally{S=K}},r.unstable_scheduleCallback=function(F,Q,K){var Se=r.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?Se+K:Se):K=Se,F){case 1:var Re=-1;break;case 2:Re=250;break;case 5:Re=1073741823;break;case 4:Re=1e4;break;default:Re=5e3}return Re=K+Re,F={id:x++,callback:Q,priorityLevel:F,startTime:K,expirationTime:Re,sortIndex:-1},K>Se?(F.sortIndex=K,e(g,F),i(m)===null&&F===i(g)&&(w?(I(O),O=-1):w=!0,ge(j,K-Se))):(F.sortIndex=Re,e(m,F),R||M||(R=!0,B||(B=!0,J()))),F},r.unstable_shouldYield=T,r.unstable_wrapCallback=function(F){var Q=S;return function(){var K=S;S=Q;try{return F.apply(this,arguments)}finally{S=K}}}})(oh)),oh}var z_;function Qy(){return z_||(z_=1,rh.exports=Ky()),rh.exports}var lh={exports:{}},Nn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var I_;function Jy(){if(I_)return Nn;I_=1;var r=Ld();function e(m){var g="https://react.dev/errors/"+m;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)g+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+m+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function u(m,g,x){var _=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:_==null?null:""+_,children:m,containerInfo:g,implementation:x}}var d=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(m,g){if(m==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Nn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Nn.createPortal=function(m,g){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(e(299));return u(m,g,null,x)},Nn.flushSync=function(m){var g=d.T,x=s.p;try{if(d.T=null,s.p=2,m)return m()}finally{d.T=g,s.p=x,s.d.f()}},Nn.preconnect=function(m,g){typeof m=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(m,g))},Nn.prefetchDNS=function(m){typeof m=="string"&&s.d.D(m)},Nn.preinit=function(m,g){if(typeof m=="string"&&g&&typeof g.as=="string"){var x=g.as,_=p(x,g.crossOrigin),S=typeof g.integrity=="string"?g.integrity:void 0,M=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;x==="style"?s.d.S(m,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:_,integrity:S,fetchPriority:M}):x==="script"&&s.d.X(m,{crossOrigin:_,integrity:S,fetchPriority:M,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Nn.preinitModule=function(m,g){if(typeof m=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var x=p(g.as,g.crossOrigin);s.d.M(m,{crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0})}}else g==null&&s.d.M(m)},Nn.preload=function(m,g){if(typeof m=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var x=g.as,_=p(x,g.crossOrigin);s.d.L(m,x,{crossOrigin:_,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Nn.preloadModule=function(m,g){if(typeof m=="string")if(g){var x=p(g.as,g.crossOrigin);s.d.m(m,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0})}else s.d.m(m)},Nn.requestFormReset=function(m){s.d.r(m)},Nn.unstable_batchedUpdates=function(m,g){return m(g)},Nn.useFormState=function(m,g,x){return d.H.useFormState(m,g,x)},Nn.useFormStatus=function(){return d.H.useHostTransitionStatus()},Nn.version="19.2.7",Nn}var B_;function $y(){if(B_)return lh.exports;B_=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),lh.exports=Jy(),lh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var F_;function eS(){if(F_)return Bo;F_=1;var r=Qy(),e=Ld(),i=$y();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){var n=t,a=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(a=n.return),t=n.return;while(t)}return n.tag===3?a:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(u(t)!==t)throw Error(s(188))}function g(t){var n=t.alternate;if(!n){if(n=u(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,o=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(o=c.return,o!==null){a=o;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return m(c),t;if(f===o)return m(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==o.return)a=c,o=f;else{for(var y=!1,A=c.child;A;){if(A===a){y=!0,a=c,o=f;break}if(A===o){y=!0,o=c,a=f;break}A=A.sibling}if(!y){for(A=f.child;A;){if(A===a){y=!0,a=f,o=c;break}if(A===o){y=!0,o=f,a=c;break}A=A.sibling}if(!y)throw Error(s(189))}}if(a.alternate!==o)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function x(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=x(t),n!==null)return n;t=t.sibling}return null}var _=Object.assign,S=Symbol.for("react.element"),M=Symbol.for("react.transitional.element"),R=Symbol.for("react.portal"),w=Symbol.for("react.fragment"),E=Symbol.for("react.strict_mode"),v=Symbol.for("react.profiler"),I=Symbol.for("react.consumer"),U=Symbol.for("react.context"),D=Symbol.for("react.forward_ref"),j=Symbol.for("react.suspense"),B=Symbol.for("react.suspense_list"),O=Symbol.for("react.memo"),q=Symbol.for("react.lazy"),N=Symbol.for("react.activity"),T=Symbol.for("react.memo_cache_sentinel"),P=Symbol.iterator;function J(t){return t===null||typeof t!="object"?null:(t=P&&t[P]||t["@@iterator"],typeof t=="function"?t:null)}var ne=Symbol.for("react.client.reference");function he(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===ne?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case w:return"Fragment";case v:return"Profiler";case E:return"StrictMode";case j:return"Suspense";case B:return"SuspenseList";case N:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case R:return"Portal";case U:return t.displayName||"Context";case I:return(t._context.displayName||"Context")+".Consumer";case D:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case O:return n=t.displayName||null,n!==null?n:he(t.type)||"Memo";case q:n=t._payload,t=t._init;try{return he(t(n))}catch{}}return null}var ge=Array.isArray,F=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,K={pending:!1,data:null,method:null,action:null},Se=[],Re=-1;function L(t){return{current:t}}function ie(t){0>Re||(t.current=Se[Re],Se[Re]=null,Re--)}function xe(t,n){Re++,Se[Re]=t.current,t.current=n}var Z=L(null),fe=L(null),Ae=L(null),Me=L(null);function Pe(t,n){switch(xe(Ae,n),xe(fe,t),xe(Z,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?e_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=e_(n),t=t_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ie(Z),xe(Z,t)}function Xe(){ie(Z),ie(fe),ie(Ae)}function et(t){t.memoizedState!==null&&xe(Me,t);var n=Z.current,a=t_(n,t.type);n!==a&&(xe(fe,t),xe(Z,a))}function Pt(t){fe.current===t&&(ie(Z),ie(fe)),Me.current===t&&(ie(Me),Lo._currentValue=K)}var Xt,bt;function V(t){if(Xt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Xt=n&&n[1]||"",bt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Xt+t+bt}var hn=!1;function Mt(t,n){if(!t||hn)return"";hn=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var me=function(){throw Error()};if(Object.defineProperty(me.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(me,[])}catch(le){var se=le}Reflect.construct(t,[],me)}else{try{me.call()}catch(le){se=le}t.call(me.prototype)}}else{try{throw Error()}catch(le){se=le}(me=t())&&typeof me.catch=="function"&&me.catch(function(){})}}catch(le){if(le&&se&&typeof le.stack=="string")return[le.stack,se.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=o.DetermineComponentFrameRoot(),y=f[0],A=f[1];if(y&&A){var H=y.split(`
`),ee=A.split(`
`);for(c=o=0;o<H.length&&!H[o].includes("DetermineComponentFrameRoot");)o++;for(;c<ee.length&&!ee[c].includes("DetermineComponentFrameRoot");)c++;if(o===H.length||c===ee.length)for(o=H.length-1,c=ee.length-1;1<=o&&0<=c&&H[o]!==ee[c];)c--;for(;1<=o&&0<=c;o--,c--)if(H[o]!==ee[c]){if(o!==1||c!==1)do if(o--,c--,0>c||H[o]!==ee[c]){var ue=`
`+H[o].replace(" at new "," at ");return t.displayName&&ue.includes("<anonymous>")&&(ue=ue.replace("<anonymous>",t.displayName)),ue}while(1<=o&&0<=c);break}}}finally{hn=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?V(a):""}function zt(t,n){switch(t.tag){case 26:case 27:case 5:return V(t.type);case 16:return V("Lazy");case 13:return t.child!==n&&n!==null?V("Suspense Fallback"):V("Suspense");case 19:return V("SuspenseList");case 0:case 15:return Mt(t.type,!1);case 11:return Mt(t.type.render,!1);case 1:return Mt(t.type,!0);case 31:return V("Activity");default:return""}}function ke(t){try{var n="",a=null;do n+=zt(t,a),a=t,t=t.return;while(t);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var vt=Object.prototype.hasOwnProperty,Qe=r.unstable_scheduleCallback,ot=r.unstable_cancelCallback,an=r.unstable_shouldYield,z=r.unstable_requestPaint,b=r.unstable_now,ae=r.unstable_getCurrentPriorityLevel,pe=r.unstable_ImmediatePriority,ve=r.unstable_UserBlockingPriority,ce=r.unstable_NormalPriority,qe=r.unstable_LowPriority,De=r.unstable_IdlePriority,Ve=r.log,We=r.unstable_setDisableYieldValue,ye=null,we=null;function Ye(t){if(typeof Ve=="function"&&We(t),we&&typeof we.setStrictMode=="function")try{we.setStrictMode(ye,t)}catch{}}var je=Math.clz32?Math.clz32:k,Ne=Math.log,at=Math.LN2;function k(t){return t>>>=0,t===0?32:31-(Ne(t)/at|0)|0}var Ue=256,Ee=262144,Be=4194304;function be(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function _e(t,n,a){var o=t.pendingLanes;if(o===0)return 0;var c=0,f=t.suspendedLanes,y=t.pingedLanes;t=t.warmLanes;var A=o&134217727;return A!==0?(o=A&~f,o!==0?c=be(o):(y&=A,y!==0?c=be(y):a||(a=A&~t,a!==0&&(c=be(a))))):(A=o&~f,A!==0?c=be(A):y!==0?c=be(y):a||(a=o&~t,a!==0&&(c=be(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function Fe(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function st(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function It(){var t=Be;return Be<<=1,(Be&62914560)===0&&(Be=4194304),t}function Rt(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Sn(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Si(t,n,a,o,c,f){var y=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var A=t.entanglements,H=t.expirationTimes,ee=t.hiddenUpdates;for(a=y&~a;0<a;){var ue=31-je(a),me=1<<ue;A[ue]=0,H[ue]=-1;var se=ee[ue];if(se!==null)for(ee[ue]=null,ue=0;ue<se.length;ue++){var le=se[ue];le!==null&&(le.lane&=-536870913)}a&=~me}o!==0&&kr(t,o,0),f!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=f&~(y&~n))}function kr(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var o=31-je(n);t.entangledLanes|=n,t.entanglements[o]=t.entanglements[o]|1073741824|a&261930}function Xr(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var o=31-je(a),c=1<<o;c&n|t[o]&n&&(t[o]|=n),a&=~c}}function Oi(t,n){var a=n&-n;return a=(a&42)!==0?1:Ja(a),(a&(t.suspendedLanes|n))!==0?0:a}function Ja(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Ps(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function qr(){var t=Q.p;return t!==0?t:(t=window.event,t===void 0?32:b_(t.type))}function $a(t,n){var a=Q.p;try{return Q.p=t,n()}finally{Q.p=a}}var Mi=Math.random().toString(36).slice(2),Kt="__reactFiber$"+Mi,Mn="__reactProps$"+Mi,ji="__reactContainer$"+Mi,Wr="__reactEvents$"+Mi,Kc="__reactListeners$"+Mi,Qc="__reactHandles$"+Mi,tl="__reactResources$"+Mi,es="__reactMarker$"+Mi;function Yr(t){delete t[Kt],delete t[Mn],delete t[Wr],delete t[Kc],delete t[Qc]}function C(t){var n=t[Kt];if(n)return n;for(var a=t.parentNode;a;){if(n=a[ji]||a[Kt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=l_(t);t!==null;){if(a=t[Kt])return a;t=l_(t)}return n}t=a,a=t.parentNode}return null}function W(t){if(t=t[Kt]||t[ji]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function re(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function oe(t){var n=t[tl];return n||(n=t[tl]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function X(t){t[es]=!0}var Ce=new Set,Le={};function Ie(t,n){ze(t,n),ze(t+"Capture",n)}function ze(t,n){for(Le[t]=n,t=0;t<n.length;t++)Ce.add(n[t])}var nt=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),it={},Ze={};function mt(t){return vt.call(Ze,t)?!0:vt.call(it,t)?!1:nt.test(t)?Ze[t]=!0:(it[t]=!0,!1)}function Tt(t,n,a){if(mt(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,""+a)}}function Bt(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,""+a)}}function Ct(t,n,a,o){if(o===null)t.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,""+o)}}function rt(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function $e(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function dn(t,n,a){var o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,f=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(y){a=""+y,f.call(this,y)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(y){a=""+y},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function At(t){if(!t._valueTracker){var n=$e(t)?"checked":"value";t._valueTracker=dn(t,n,""+t[n])}}function Hn(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return t&&(o=$e(t)?t.checked?"true":"false":t.value),t=o,t!==a?(n.setValue(t),!0):!1}function Ei(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var Pn=/[\n"\\]/g;function vn(t){return t.replace(Pn,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Ft(t,n,a,o,c,f,y,A){t.name="",y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?t.type=y:t.removeAttribute("type"),n!=null?y==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+rt(n)):t.value!==""+rt(n)&&(t.value=""+rt(n)):y!=="submit"&&y!=="reset"||t.removeAttribute("value"),n!=null?Dn(t,y,rt(n)):a!=null?Dn(t,y,rt(a)):o!=null&&t.removeAttribute("value"),c==null&&f!=null&&(t.defaultChecked=!!f),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?t.name=""+rt(A):t.removeAttribute("name")}function zn(t,n,a,o,c,f,y,A){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){At(t);return}a=a!=null?""+rt(a):"",n=n!=null?""+rt(n):a,A||n===t.value||(t.value=n),t.defaultValue=n}o=o??c,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=A?t.checked:!!o,t.defaultChecked=!!o,y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"&&(t.name=y),At(t)}function Dn(t,n,a){n==="number"&&Ei(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function Qt(t,n,a,o){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&o&&(t[a].defaultSelected=!0)}else{for(a=""+rt(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,o&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function En(t,n,a){if(n!=null&&(n=""+rt(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+rt(a):""}function zs(t,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(s(92));if(ge(o)){if(1<o.length)throw Error(s(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=rt(n),t.defaultValue=a,o=t.textContent,o===a&&o!==""&&o!==null&&(t.value=o),At(t)}function jn(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Vv=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Qd(t,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":o?t.setProperty(n,a):typeof a!="number"||a===0||Vv.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Jd(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="");for(var c in n)o=n[c],n.hasOwnProperty(c)&&a[c]!==o&&Qd(t,c,o)}else for(var f in n)n.hasOwnProperty(f)&&Qd(t,f,n[f])}function Jc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Gv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),kv=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function nl(t){return kv.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Vi(){}var $c=null;function eu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Is=null,Bs=null;function $d(t){var n=W(t);if(n&&(t=n.stateNode)){var a=t[Mn]||null;e:switch(t=n.stateNode,n.type){case"input":if(Ft(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+vn(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==t&&o.form===t.form){var c=o[Mn]||null;if(!c)throw Error(s(90));Ft(o,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===t.form&&Hn(o)}break e;case"textarea":En(t,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&Qt(t,!!a.multiple,n,!1)}}}var tu=!1;function ep(t,n,a){if(tu)return t(n,a);tu=!0;try{var o=t(n);return o}finally{if(tu=!1,(Is!==null||Bs!==null)&&(Gl(),Is&&(n=Is,t=Bs,Bs=Is=null,$d(n),t)))for(n=0;n<t.length;n++)$d(t[n])}}function Zr(t,n){var a=t.stateNode;if(a===null)return null;var o=a[Mn]||null;if(o===null)return null;a=o[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Gi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),nu=!1;if(Gi)try{var Kr={};Object.defineProperty(Kr,"passive",{get:function(){nu=!0}}),window.addEventListener("test",Kr,Kr),window.removeEventListener("test",Kr,Kr)}catch{nu=!1}var ga=null,iu=null,il=null;function tp(){if(il)return il;var t,n=iu,a=n.length,o,c="value"in ga?ga.value:ga.textContent,f=c.length;for(t=0;t<a&&n[t]===c[t];t++);var y=a-t;for(o=1;o<=y&&n[a-o]===c[f-o];o++);return il=c.slice(t,1<o?1-o:void 0)}function al(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function sl(){return!0}function np(){return!1}function Vn(t){function n(a,o,c,f,y){this._reactName=a,this._targetInst=c,this.type=o,this.nativeEvent=f,this.target=y,this.currentTarget=null;for(var A in t)t.hasOwnProperty(A)&&(a=t[A],this[A]=a?a(f):f[A]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?sl:np,this.isPropagationStopped=np,this}return _(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=sl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=sl)},persist:function(){},isPersistent:sl}),n}var ts={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},rl=Vn(ts),Qr=_({},ts,{view:0,detail:0}),Xv=Vn(Qr),au,su,Jr,ol=_({},Qr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ou,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Jr&&(Jr&&t.type==="mousemove"?(au=t.screenX-Jr.screenX,su=t.screenY-Jr.screenY):su=au=0,Jr=t),au)},movementY:function(t){return"movementY"in t?t.movementY:su}}),ip=Vn(ol),qv=_({},ol,{dataTransfer:0}),Wv=Vn(qv),Yv=_({},Qr,{relatedTarget:0}),ru=Vn(Yv),Zv=_({},ts,{animationName:0,elapsedTime:0,pseudoElement:0}),Kv=Vn(Zv),Qv=_({},ts,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Jv=Vn(Qv),$v=_({},ts,{data:0}),ap=Vn($v),ex={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},tx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},nx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ix(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=nx[t])?!!n[t]:!1}function ou(){return ix}var ax=_({},Qr,{key:function(t){if(t.key){var n=ex[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=al(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?tx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ou,charCode:function(t){return t.type==="keypress"?al(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?al(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),sx=Vn(ax),rx=_({},ol,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),sp=Vn(rx),ox=_({},Qr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ou}),lx=Vn(ox),cx=_({},ts,{propertyName:0,elapsedTime:0,pseudoElement:0}),ux=Vn(cx),fx=_({},ol,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),hx=Vn(fx),dx=_({},ts,{newState:0,oldState:0}),px=Vn(dx),mx=[9,13,27,32],lu=Gi&&"CompositionEvent"in window,$r=null;Gi&&"documentMode"in document&&($r=document.documentMode);var gx=Gi&&"TextEvent"in window&&!$r,rp=Gi&&(!lu||$r&&8<$r&&11>=$r),op=" ",lp=!1;function cp(t,n){switch(t){case"keyup":return mx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function up(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Fs=!1;function _x(t,n){switch(t){case"compositionend":return up(n);case"keypress":return n.which!==32?null:(lp=!0,op);case"textInput":return t=n.data,t===op&&lp?null:t;default:return null}}function vx(t,n){if(Fs)return t==="compositionend"||!lu&&cp(t,n)?(t=tp(),il=iu=ga=null,Fs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return rp&&n.locale!=="ko"?null:n.data;default:return null}}var xx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function fp(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!xx[t.type]:n==="textarea"}function hp(t,n,a,o){Is?Bs?Bs.push(o):Bs=[o]:Is=o,n=Kl(n,"onChange"),0<n.length&&(a=new rl("onChange","change",null,a,o),t.push({event:a,listeners:n}))}var eo=null,to=null;function yx(t){Yg(t,0)}function ll(t){var n=re(t);if(Hn(n))return t}function dp(t,n){if(t==="change")return n}var pp=!1;if(Gi){var cu;if(Gi){var uu="oninput"in document;if(!uu){var mp=document.createElement("div");mp.setAttribute("oninput","return;"),uu=typeof mp.oninput=="function"}cu=uu}else cu=!1;pp=cu&&(!document.documentMode||9<document.documentMode)}function gp(){eo&&(eo.detachEvent("onpropertychange",_p),to=eo=null)}function _p(t){if(t.propertyName==="value"&&ll(to)){var n=[];hp(n,to,t,eu(t)),ep(yx,n)}}function Sx(t,n,a){t==="focusin"?(gp(),eo=n,to=a,eo.attachEvent("onpropertychange",_p)):t==="focusout"&&gp()}function Mx(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ll(to)}function Ex(t,n){if(t==="click")return ll(n)}function bx(t,n){if(t==="input"||t==="change")return ll(n)}function Tx(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Jn=typeof Object.is=="function"?Object.is:Tx;function no(t,n){if(Jn(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var c=a[o];if(!vt.call(n,c)||!Jn(t[c],n[c]))return!1}return!0}function vp(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function xp(t,n){var a=vp(t);t=0;for(var o;a;){if(a.nodeType===3){if(o=t+a.textContent.length,t<=n&&o>=n)return{node:a,offset:n-t};t=o}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=vp(a)}}function yp(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?yp(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Sp(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Ei(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Ei(t.document)}return n}function fu(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var Ax=Gi&&"documentMode"in document&&11>=document.documentMode,Hs=null,hu=null,io=null,du=!1;function Mp(t,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;du||Hs==null||Hs!==Ei(o)||(o=Hs,"selectionStart"in o&&fu(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),io&&no(io,o)||(io=o,o=Kl(hu,"onSelect"),0<o.length&&(n=new rl("onSelect","select",null,n,a),t.push({event:n,listeners:o}),n.target=Hs)))}function ns(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var js={animationend:ns("Animation","AnimationEnd"),animationiteration:ns("Animation","AnimationIteration"),animationstart:ns("Animation","AnimationStart"),transitionrun:ns("Transition","TransitionRun"),transitionstart:ns("Transition","TransitionStart"),transitioncancel:ns("Transition","TransitionCancel"),transitionend:ns("Transition","TransitionEnd")},pu={},Ep={};Gi&&(Ep=document.createElement("div").style,"AnimationEvent"in window||(delete js.animationend.animation,delete js.animationiteration.animation,delete js.animationstart.animation),"TransitionEvent"in window||delete js.transitionend.transition);function is(t){if(pu[t])return pu[t];if(!js[t])return t;var n=js[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Ep)return pu[t]=n[a];return t}var bp=is("animationend"),Tp=is("animationiteration"),Ap=is("animationstart"),Rx=is("transitionrun"),Cx=is("transitionstart"),wx=is("transitioncancel"),Rp=is("transitionend"),Cp=new Map,mu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");mu.push("scrollEnd");function bi(t,n){Cp.set(t,n),Ie(n,[t])}var cl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},li=[],Vs=0,gu=0;function ul(){for(var t=Vs,n=gu=Vs=0;n<t;){var a=li[n];li[n++]=null;var o=li[n];li[n++]=null;var c=li[n];li[n++]=null;var f=li[n];if(li[n++]=null,o!==null&&c!==null){var y=o.pending;y===null?c.next=c:(c.next=y.next,y.next=c),o.pending=c}f!==0&&wp(a,c,f)}}function fl(t,n,a,o){li[Vs++]=t,li[Vs++]=n,li[Vs++]=a,li[Vs++]=o,gu|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function _u(t,n,a,o){return fl(t,n,a,o),hl(t)}function as(t,n){return fl(t,null,null,n),hl(t)}function wp(t,n,a){t.lanes|=a;var o=t.alternate;o!==null&&(o.lanes|=a);for(var c=!1,f=t.return;f!==null;)f.childLanes|=a,o=f.alternate,o!==null&&(o.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(c=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,c&&n!==null&&(c=31-je(a),t=f.hiddenUpdates,o=t[c],o===null?t[c]=[n]:o.push(n),n.lane=a|536870912),f):null}function hl(t){if(50<Ao)throw Ao=0,Rf=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Gs={};function Dx(t,n,a,o){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function $n(t,n,a,o){return new Dx(t,n,a,o)}function vu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ki(t,n){var a=t.alternate;return a===null?(a=$n(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Dp(t,n){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function dl(t,n,a,o,c,f){var y=0;if(o=t,typeof t=="function")vu(t)&&(y=1);else if(typeof t=="string")y=Py(t,a,Z.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case N:return t=$n(31,a,n,c),t.elementType=N,t.lanes=f,t;case w:return ss(a.children,c,f,n);case E:y=8,c|=24;break;case v:return t=$n(12,a,n,c|2),t.elementType=v,t.lanes=f,t;case j:return t=$n(13,a,n,c),t.elementType=j,t.lanes=f,t;case B:return t=$n(19,a,n,c),t.elementType=B,t.lanes=f,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case U:y=10;break e;case I:y=9;break e;case D:y=11;break e;case O:y=14;break e;case q:y=16,o=null;break e}y=29,a=Error(s(130,t===null?"null":typeof t,"")),o=null}return n=$n(y,a,n,c),n.elementType=t,n.type=o,n.lanes=f,n}function ss(t,n,a,o){return t=$n(7,t,o,n),t.lanes=a,t}function xu(t,n,a){return t=$n(6,t,null,n),t.lanes=a,t}function Np(t){var n=$n(18,null,null,0);return n.stateNode=t,n}function yu(t,n,a){return n=$n(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Up=new WeakMap;function ci(t,n){if(typeof t=="object"&&t!==null){var a=Up.get(t);return a!==void 0?a:(n={value:t,source:n,stack:ke(n)},Up.set(t,n),n)}return{value:t,source:n,stack:ke(n)}}var ks=[],Xs=0,pl=null,ao=0,ui=[],fi=0,_a=null,Pi=1,zi="";function Xi(t,n){ks[Xs++]=ao,ks[Xs++]=pl,pl=t,ao=n}function Lp(t,n,a){ui[fi++]=Pi,ui[fi++]=zi,ui[fi++]=_a,_a=t;var o=Pi;t=zi;var c=32-je(o)-1;o&=~(1<<c),a+=1;var f=32-je(n)+c;if(30<f){var y=c-c%5;f=(o&(1<<y)-1).toString(32),o>>=y,c-=y,Pi=1<<32-je(n)+c|a<<c|o,zi=f+t}else Pi=1<<f|a<<c|o,zi=t}function Su(t){t.return!==null&&(Xi(t,1),Lp(t,1,0))}function Mu(t){for(;t===pl;)pl=ks[--Xs],ks[Xs]=null,ao=ks[--Xs],ks[Xs]=null;for(;t===_a;)_a=ui[--fi],ui[fi]=null,zi=ui[--fi],ui[fi]=null,Pi=ui[--fi],ui[fi]=null}function Op(t,n){ui[fi++]=Pi,ui[fi++]=zi,ui[fi++]=_a,Pi=n.id,zi=n.overflow,_a=t}var bn=null,Wt=null,Et=!1,va=null,hi=!1,Eu=Error(s(519));function xa(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw so(ci(n,t)),Eu}function Pp(t){var n=t.stateNode,a=t.type,o=t.memoizedProps;switch(n[Kt]=t,n[Mn]=o,a){case"dialog":_t("cancel",n),_t("close",n);break;case"iframe":case"object":case"embed":_t("load",n);break;case"video":case"audio":for(a=0;a<Co.length;a++)_t(Co[a],n);break;case"source":_t("error",n);break;case"img":case"image":case"link":_t("error",n),_t("load",n);break;case"details":_t("toggle",n);break;case"input":_t("invalid",n),zn(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":_t("invalid",n);break;case"textarea":_t("invalid",n),zs(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||Jg(n.textContent,a)?(o.popover!=null&&(_t("beforetoggle",n),_t("toggle",n)),o.onScroll!=null&&_t("scroll",n),o.onScrollEnd!=null&&_t("scrollend",n),o.onClick!=null&&(n.onclick=Vi),n=!0):n=!1,n||xa(t,!0)}function zp(t){for(bn=t.return;bn;)switch(bn.tag){case 5:case 31:case 13:hi=!1;return;case 27:case 3:hi=!0;return;default:bn=bn.return}}function qs(t){if(t!==bn)return!1;if(!Et)return zp(t),Et=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Vf(t.type,t.memoizedProps)),a=!a),a&&Wt&&xa(t),zp(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Wt=o_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Wt=o_(t)}else n===27?(n=Wt,La(t.type)?(t=Wf,Wf=null,Wt=t):Wt=n):Wt=bn?pi(t.stateNode.nextSibling):null;return!0}function rs(){Wt=bn=null,Et=!1}function bu(){var t=va;return t!==null&&(qn===null?qn=t:qn.push.apply(qn,t),va=null),t}function so(t){va===null?va=[t]:va.push(t)}var Tu=L(null),os=null,qi=null;function ya(t,n,a){xe(Tu,n._currentValue),n._currentValue=a}function Wi(t){t._currentValue=Tu.current,ie(Tu)}function Au(t,n,a){for(;t!==null;){var o=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),t===a)break;t=t.return}}function Ru(t,n,a,o){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var f=c.dependencies;if(f!==null){var y=c.child;f=f.firstContext;e:for(;f!==null;){var A=f;f=c;for(var H=0;H<n.length;H++)if(A.context===n[H]){f.lanes|=a,A=f.alternate,A!==null&&(A.lanes|=a),Au(f.return,a,t),o||(y=null);break e}f=A.next}}else if(c.tag===18){if(y=c.return,y===null)throw Error(s(341));y.lanes|=a,f=y.alternate,f!==null&&(f.lanes|=a),Au(y,a,t),y=null}else y=c.child;if(y!==null)y.return=c;else for(y=c;y!==null;){if(y===t){y=null;break}if(c=y.sibling,c!==null){c.return=y.return,y=c;break}y=y.return}c=y}}function Ws(t,n,a,o){t=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var y=c.alternate;if(y===null)throw Error(s(387));if(y=y.memoizedProps,y!==null){var A=c.type;Jn(c.pendingProps.value,y.value)||(t!==null?t.push(A):t=[A])}}else if(c===Me.current){if(y=c.alternate,y===null)throw Error(s(387));y.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(Lo):t=[Lo])}c=c.return}t!==null&&Ru(n,t,a,o),n.flags|=262144}function ml(t){for(t=t.firstContext;t!==null;){if(!Jn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function ls(t){os=t,qi=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Tn(t){return Ip(os,t)}function gl(t,n){return os===null&&ls(t),Ip(t,n)}function Ip(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},qi===null){if(t===null)throw Error(s(308));qi=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else qi=qi.next=n;return a}var Nx=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,o){t.push(o)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},Ux=r.unstable_scheduleCallback,Lx=r.unstable_NormalPriority,on={$$typeof:U,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Cu(){return{controller:new Nx,data:new Map,refCount:0}}function ro(t){t.refCount--,t.refCount===0&&Ux(Lx,function(){t.controller.abort()})}var oo=null,wu=0,Ys=0,Zs=null;function Ox(t,n){if(oo===null){var a=oo=[];wu=0,Ys=Lf(),Zs={status:"pending",value:void 0,then:function(o){a.push(o)}}}return wu++,n.then(Bp,Bp),n}function Bp(){if(--wu===0&&oo!==null){Zs!==null&&(Zs.status="fulfilled");var t=oo;oo=null,Ys=0,Zs=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Px(t,n){var a=[],o={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){o.status="fulfilled",o.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(o.status="rejected",o.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),o}var Fp=F.S;F.S=function(t,n){Mg=b(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Ox(t,n),Fp!==null&&Fp(t,n)};var cs=L(null);function Du(){var t=cs.current;return t!==null?t:qt.pooledCache}function _l(t,n){n===null?xe(cs,cs.current):xe(cs,n.pool)}function Hp(){var t=Du();return t===null?null:{parent:on._currentValue,pool:t}}var Ks=Error(s(460)),Nu=Error(s(474)),vl=Error(s(542)),xl={then:function(){}};function jp(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Vp(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Vi,Vi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,kp(t),t;default:if(typeof n.status=="string")n.then(Vi,Vi);else{if(t=qt,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(o){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=o}},function(o){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,kp(t),t}throw fs=n,Ks}}function us(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(fs=a,Ks):a}}var fs=null;function Gp(){if(fs===null)throw Error(s(459));var t=fs;return fs=null,t}function kp(t){if(t===Ks||t===vl)throw Error(s(483))}var Qs=null,lo=0;function yl(t){var n=lo;return lo+=1,Qs===null&&(Qs=[]),Vp(Qs,t,n)}function co(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Sl(t,n){throw n.$$typeof===S?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Xp(t){function n(Y,G){if(t){var $=Y.deletions;$===null?(Y.deletions=[G],Y.flags|=16):$.push(G)}}function a(Y,G){if(!t)return null;for(;G!==null;)n(Y,G),G=G.sibling;return null}function o(Y){for(var G=new Map;Y!==null;)Y.key!==null?G.set(Y.key,Y):G.set(Y.index,Y),Y=Y.sibling;return G}function c(Y,G){return Y=ki(Y,G),Y.index=0,Y.sibling=null,Y}function f(Y,G,$){return Y.index=$,t?($=Y.alternate,$!==null?($=$.index,$<G?(Y.flags|=67108866,G):$):(Y.flags|=67108866,G)):(Y.flags|=1048576,G)}function y(Y){return t&&Y.alternate===null&&(Y.flags|=67108866),Y}function A(Y,G,$,de){return G===null||G.tag!==6?(G=xu($,Y.mode,de),G.return=Y,G):(G=c(G,$),G.return=Y,G)}function H(Y,G,$,de){var Je=$.type;return Je===w?ue(Y,G,$.props.children,de,$.key):G!==null&&(G.elementType===Je||typeof Je=="object"&&Je!==null&&Je.$$typeof===q&&us(Je)===G.type)?(G=c(G,$.props),co(G,$),G.return=Y,G):(G=dl($.type,$.key,$.props,null,Y.mode,de),co(G,$),G.return=Y,G)}function ee(Y,G,$,de){return G===null||G.tag!==4||G.stateNode.containerInfo!==$.containerInfo||G.stateNode.implementation!==$.implementation?(G=yu($,Y.mode,de),G.return=Y,G):(G=c(G,$.children||[]),G.return=Y,G)}function ue(Y,G,$,de,Je){return G===null||G.tag!==7?(G=ss($,Y.mode,de,Je),G.return=Y,G):(G=c(G,$),G.return=Y,G)}function me(Y,G,$){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=xu(""+G,Y.mode,$),G.return=Y,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case M:return $=dl(G.type,G.key,G.props,null,Y.mode,$),co($,G),$.return=Y,$;case R:return G=yu(G,Y.mode,$),G.return=Y,G;case q:return G=us(G),me(Y,G,$)}if(ge(G)||J(G))return G=ss(G,Y.mode,$,null),G.return=Y,G;if(typeof G.then=="function")return me(Y,yl(G),$);if(G.$$typeof===U)return me(Y,gl(Y,G),$);Sl(Y,G)}return null}function se(Y,G,$,de){var Je=G!==null?G.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return Je!==null?null:A(Y,G,""+$,de);if(typeof $=="object"&&$!==null){switch($.$$typeof){case M:return $.key===Je?H(Y,G,$,de):null;case R:return $.key===Je?ee(Y,G,$,de):null;case q:return $=us($),se(Y,G,$,de)}if(ge($)||J($))return Je!==null?null:ue(Y,G,$,de,null);if(typeof $.then=="function")return se(Y,G,yl($),de);if($.$$typeof===U)return se(Y,G,gl(Y,$),de);Sl(Y,$)}return null}function le(Y,G,$,de,Je){if(typeof de=="string"&&de!==""||typeof de=="number"||typeof de=="bigint")return Y=Y.get($)||null,A(G,Y,""+de,Je);if(typeof de=="object"&&de!==null){switch(de.$$typeof){case M:return Y=Y.get(de.key===null?$:de.key)||null,H(G,Y,de,Je);case R:return Y=Y.get(de.key===null?$:de.key)||null,ee(G,Y,de,Je);case q:return de=us(de),le(Y,G,$,de,Je)}if(ge(de)||J(de))return Y=Y.get($)||null,ue(G,Y,de,Je,null);if(typeof de.then=="function")return le(Y,G,$,yl(de),Je);if(de.$$typeof===U)return le(Y,G,$,gl(G,de),Je);Sl(G,de)}return null}function He(Y,G,$,de){for(var Je=null,wt=null,Ge=G,ft=G=0,yt=null;Ge!==null&&ft<$.length;ft++){Ge.index>ft?(yt=Ge,Ge=null):yt=Ge.sibling;var Dt=se(Y,Ge,$[ft],de);if(Dt===null){Ge===null&&(Ge=yt);break}t&&Ge&&Dt.alternate===null&&n(Y,Ge),G=f(Dt,G,ft),wt===null?Je=Dt:wt.sibling=Dt,wt=Dt,Ge=yt}if(ft===$.length)return a(Y,Ge),Et&&Xi(Y,ft),Je;if(Ge===null){for(;ft<$.length;ft++)Ge=me(Y,$[ft],de),Ge!==null&&(G=f(Ge,G,ft),wt===null?Je=Ge:wt.sibling=Ge,wt=Ge);return Et&&Xi(Y,ft),Je}for(Ge=o(Ge);ft<$.length;ft++)yt=le(Ge,Y,ft,$[ft],de),yt!==null&&(t&&yt.alternate!==null&&Ge.delete(yt.key===null?ft:yt.key),G=f(yt,G,ft),wt===null?Je=yt:wt.sibling=yt,wt=yt);return t&&Ge.forEach(function(Ba){return n(Y,Ba)}),Et&&Xi(Y,ft),Je}function tt(Y,G,$,de){if($==null)throw Error(s(151));for(var Je=null,wt=null,Ge=G,ft=G=0,yt=null,Dt=$.next();Ge!==null&&!Dt.done;ft++,Dt=$.next()){Ge.index>ft?(yt=Ge,Ge=null):yt=Ge.sibling;var Ba=se(Y,Ge,Dt.value,de);if(Ba===null){Ge===null&&(Ge=yt);break}t&&Ge&&Ba.alternate===null&&n(Y,Ge),G=f(Ba,G,ft),wt===null?Je=Ba:wt.sibling=Ba,wt=Ba,Ge=yt}if(Dt.done)return a(Y,Ge),Et&&Xi(Y,ft),Je;if(Ge===null){for(;!Dt.done;ft++,Dt=$.next())Dt=me(Y,Dt.value,de),Dt!==null&&(G=f(Dt,G,ft),wt===null?Je=Dt:wt.sibling=Dt,wt=Dt);return Et&&Xi(Y,ft),Je}for(Ge=o(Ge);!Dt.done;ft++,Dt=$.next())Dt=le(Ge,Y,ft,Dt.value,de),Dt!==null&&(t&&Dt.alternate!==null&&Ge.delete(Dt.key===null?ft:Dt.key),G=f(Dt,G,ft),wt===null?Je=Dt:wt.sibling=Dt,wt=Dt);return t&&Ge.forEach(function(qy){return n(Y,qy)}),Et&&Xi(Y,ft),Je}function Vt(Y,G,$,de){if(typeof $=="object"&&$!==null&&$.type===w&&$.key===null&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case M:e:{for(var Je=$.key;G!==null;){if(G.key===Je){if(Je=$.type,Je===w){if(G.tag===7){a(Y,G.sibling),de=c(G,$.props.children),de.return=Y,Y=de;break e}}else if(G.elementType===Je||typeof Je=="object"&&Je!==null&&Je.$$typeof===q&&us(Je)===G.type){a(Y,G.sibling),de=c(G,$.props),co(de,$),de.return=Y,Y=de;break e}a(Y,G);break}else n(Y,G);G=G.sibling}$.type===w?(de=ss($.props.children,Y.mode,de,$.key),de.return=Y,Y=de):(de=dl($.type,$.key,$.props,null,Y.mode,de),co(de,$),de.return=Y,Y=de)}return y(Y);case R:e:{for(Je=$.key;G!==null;){if(G.key===Je)if(G.tag===4&&G.stateNode.containerInfo===$.containerInfo&&G.stateNode.implementation===$.implementation){a(Y,G.sibling),de=c(G,$.children||[]),de.return=Y,Y=de;break e}else{a(Y,G);break}else n(Y,G);G=G.sibling}de=yu($,Y.mode,de),de.return=Y,Y=de}return y(Y);case q:return $=us($),Vt(Y,G,$,de)}if(ge($))return He(Y,G,$,de);if(J($)){if(Je=J($),typeof Je!="function")throw Error(s(150));return $=Je.call($),tt(Y,G,$,de)}if(typeof $.then=="function")return Vt(Y,G,yl($),de);if($.$$typeof===U)return Vt(Y,G,gl(Y,$),de);Sl(Y,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,G!==null&&G.tag===6?(a(Y,G.sibling),de=c(G,$),de.return=Y,Y=de):(a(Y,G),de=xu($,Y.mode,de),de.return=Y,Y=de),y(Y)):a(Y,G)}return function(Y,G,$,de){try{lo=0;var Je=Vt(Y,G,$,de);return Qs=null,Je}catch(Ge){if(Ge===Ks||Ge===vl)throw Ge;var wt=$n(29,Ge,null,Y.mode);return wt.lanes=de,wt.return=Y,wt}finally{}}}var hs=Xp(!0),qp=Xp(!1),Sa=!1;function Uu(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Lu(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ma(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ea(t,n,a){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,(Ut&2)!==0){var c=o.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),o.pending=n,n=hl(t),wp(t,null,a),n}return fl(t,o,n,a),hl(t)}function uo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,Xr(t,a)}}function Ou(t,n){var a=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var y={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=y:f=f.next=y,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:o.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:o.shared,callbacks:o.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Pu=!1;function fo(){if(Pu){var t=Zs;if(t!==null)throw t}}function ho(t,n,a,o){Pu=!1;var c=t.updateQueue;Sa=!1;var f=c.firstBaseUpdate,y=c.lastBaseUpdate,A=c.shared.pending;if(A!==null){c.shared.pending=null;var H=A,ee=H.next;H.next=null,y===null?f=ee:y.next=ee,y=H;var ue=t.alternate;ue!==null&&(ue=ue.updateQueue,A=ue.lastBaseUpdate,A!==y&&(A===null?ue.firstBaseUpdate=ee:A.next=ee,ue.lastBaseUpdate=H))}if(f!==null){var me=c.baseState;y=0,ue=ee=H=null,A=f;do{var se=A.lane&-536870913,le=se!==A.lane;if(le?(xt&se)===se:(o&se)===se){se!==0&&se===Ys&&(Pu=!0),ue!==null&&(ue=ue.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});e:{var He=t,tt=A;se=n;var Vt=a;switch(tt.tag){case 1:if(He=tt.payload,typeof He=="function"){me=He.call(Vt,me,se);break e}me=He;break e;case 3:He.flags=He.flags&-65537|128;case 0:if(He=tt.payload,se=typeof He=="function"?He.call(Vt,me,se):He,se==null)break e;me=_({},me,se);break e;case 2:Sa=!0}}se=A.callback,se!==null&&(t.flags|=64,le&&(t.flags|=8192),le=c.callbacks,le===null?c.callbacks=[se]:le.push(se))}else le={lane:se,tag:A.tag,payload:A.payload,callback:A.callback,next:null},ue===null?(ee=ue=le,H=me):ue=ue.next=le,y|=se;if(A=A.next,A===null){if(A=c.shared.pending,A===null)break;le=A,A=le.next,le.next=null,c.lastBaseUpdate=le,c.shared.pending=null}}while(!0);ue===null&&(H=me),c.baseState=H,c.firstBaseUpdate=ee,c.lastBaseUpdate=ue,f===null&&(c.shared.lanes=0),Ca|=y,t.lanes=y,t.memoizedState=me}}function Wp(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function Yp(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Wp(a[t],n)}var Js=L(null),Ml=L(0);function Zp(t,n){t=na,xe(Ml,t),xe(Js,n),na=t|n.baseLanes}function zu(){xe(Ml,na),xe(Js,Js.current)}function Iu(){na=Ml.current,ie(Js),ie(Ml)}var ei=L(null),di=null;function ba(t){var n=t.alternate;xe(sn,sn.current&1),xe(ei,t),di===null&&(n===null||Js.current!==null||n.memoizedState!==null)&&(di=t)}function Bu(t){xe(sn,sn.current),xe(ei,t),di===null&&(di=t)}function Kp(t){t.tag===22?(xe(sn,sn.current),xe(ei,t),di===null&&(di=t)):Ta()}function Ta(){xe(sn,sn.current),xe(ei,ei.current)}function ti(t){ie(ei),di===t&&(di=null),ie(sn)}var sn=L(0);function El(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Xf(a)||qf(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Yi=0,ct=null,Ht=null,ln=null,bl=!1,$s=!1,ds=!1,Tl=0,po=0,er=null,zx=0;function Jt(){throw Error(s(321))}function Fu(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!Jn(t[a],n[a]))return!1;return!0}function Hu(t,n,a,o,c,f){return Yi=f,ct=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,F.H=t===null||t.memoizedState===null?Lm:tf,ds=!1,f=a(o,c),ds=!1,$s&&(f=Jp(n,a,o,c)),Qp(t),f}function Qp(t){F.H=_o;var n=Ht!==null&&Ht.next!==null;if(Yi=0,ln=Ht=ct=null,bl=!1,po=0,er=null,n)throw Error(s(300));t===null||cn||(t=t.dependencies,t!==null&&ml(t)&&(cn=!0))}function Jp(t,n,a,o){ct=t;var c=0;do{if($s&&(er=null),po=0,$s=!1,25<=c)throw Error(s(301));if(c+=1,ln=Ht=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}F.H=Om,f=n(a,o)}while($s);return f}function Ix(){var t=F.H,n=t.useState()[0];return n=typeof n.then=="function"?mo(n):n,t=t.useState()[0],(Ht!==null?Ht.memoizedState:null)!==t&&(ct.flags|=1024),n}function ju(){var t=Tl!==0;return Tl=0,t}function Vu(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Gu(t){if(bl){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}bl=!1}Yi=0,ln=Ht=ct=null,$s=!1,po=Tl=0,er=null}function In(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ln===null?ct.memoizedState=ln=t:ln=ln.next=t,ln}function rn(){if(Ht===null){var t=ct.alternate;t=t!==null?t.memoizedState:null}else t=Ht.next;var n=ln===null?ct.memoizedState:ln.next;if(n!==null)ln=n,Ht=t;else{if(t===null)throw ct.alternate===null?Error(s(467)):Error(s(310));Ht=t,t={memoizedState:Ht.memoizedState,baseState:Ht.baseState,baseQueue:Ht.baseQueue,queue:Ht.queue,next:null},ln===null?ct.memoizedState=ln=t:ln=ln.next=t}return ln}function Al(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function mo(t){var n=po;return po+=1,er===null&&(er=[]),t=Vp(er,t,n),n=ct,(ln===null?n.memoizedState:ln.next)===null&&(n=n.alternate,F.H=n===null||n.memoizedState===null?Lm:tf),t}function Rl(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return mo(t);if(t.$$typeof===U)return Tn(t)}throw Error(s(438,String(t)))}function ku(t){var n=null,a=ct.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=ct.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Al(),ct.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),o=0;o<t;o++)a[o]=T;return n.index++,a}function Zi(t,n){return typeof n=="function"?n(t):n}function Cl(t){var n=rn();return Xu(n,Ht,t)}function Xu(t,n,a){var o=t.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=a;var c=t.baseQueue,f=o.pending;if(f!==null){if(c!==null){var y=c.next;c.next=f.next,f.next=y}n.baseQueue=c=f,o.pending=null}if(f=t.baseState,c===null)t.memoizedState=f;else{n=c.next;var A=y=null,H=null,ee=n,ue=!1;do{var me=ee.lane&-536870913;if(me!==ee.lane?(xt&me)===me:(Yi&me)===me){var se=ee.revertLane;if(se===0)H!==null&&(H=H.next={lane:0,revertLane:0,gesture:null,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null}),me===Ys&&(ue=!0);else if((Yi&se)===se){ee=ee.next,se===Ys&&(ue=!0);continue}else me={lane:0,revertLane:ee.revertLane,gesture:null,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null},H===null?(A=H=me,y=f):H=H.next=me,ct.lanes|=se,Ca|=se;me=ee.action,ds&&a(f,me),f=ee.hasEagerState?ee.eagerState:a(f,me)}else se={lane:me,revertLane:ee.revertLane,gesture:ee.gesture,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null},H===null?(A=H=se,y=f):H=H.next=se,ct.lanes|=me,Ca|=me;ee=ee.next}while(ee!==null&&ee!==n);if(H===null?y=f:H.next=A,!Jn(f,t.memoizedState)&&(cn=!0,ue&&(a=Zs,a!==null)))throw a;t.memoizedState=f,t.baseState=y,t.baseQueue=H,o.lastRenderedState=f}return c===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function qu(t){var n=rn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var o=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var y=c=c.next;do f=t(f,y.action),y=y.next;while(y!==c);Jn(f,n.memoizedState)||(cn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,o]}function $p(t,n,a){var o=ct,c=rn(),f=Et;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var y=!Jn((Ht||c).memoizedState,a);if(y&&(c.memoizedState=a,cn=!0),c=c.queue,Zu(nm.bind(null,o,c,t),[t]),c.getSnapshot!==n||y||ln!==null&&ln.memoizedState.tag&1){if(o.flags|=2048,tr(9,{destroy:void 0},tm.bind(null,o,c,a,n),null),qt===null)throw Error(s(349));f||(Yi&127)!==0||em(o,n,a)}return a}function em(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ct.updateQueue,n===null?(n=Al(),ct.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function tm(t,n,a,o){n.value=a,n.getSnapshot=o,im(n)&&am(t)}function nm(t,n,a){return a(function(){im(n)&&am(t)})}function im(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!Jn(t,a)}catch{return!0}}function am(t){var n=as(t,2);n!==null&&Wn(n,t,2)}function Wu(t){var n=In();if(typeof t=="function"){var a=t;if(t=a(),ds){Ye(!0);try{a()}finally{Ye(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Zi,lastRenderedState:t},n}function sm(t,n,a,o){return t.baseState=a,Xu(t,Ht,typeof o=="function"?o:Zi)}function Bx(t,n,a,o,c){if(Nl(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(y){f.listeners.push(y)}};F.T!==null?a(!0):f.isTransition=!1,o(f),a=n.pending,a===null?(f.next=n.pending=f,rm(n,f)):(f.next=a.next,n.pending=a.next=f)}}function rm(t,n){var a=n.action,o=n.payload,c=t.state;if(n.isTransition){var f=F.T,y={};F.T=y;try{var A=a(c,o),H=F.S;H!==null&&H(y,A),om(t,n,A)}catch(ee){Yu(t,n,ee)}finally{f!==null&&y.types!==null&&(f.types=y.types),F.T=f}}else try{f=a(c,o),om(t,n,f)}catch(ee){Yu(t,n,ee)}}function om(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){lm(t,n,o)},function(o){return Yu(t,n,o)}):lm(t,n,a)}function lm(t,n,a){n.status="fulfilled",n.value=a,cm(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,rm(t,a)))}function Yu(t,n,a){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,cm(n),n=n.next;while(n!==o)}t.action=null}function cm(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function um(t,n){return n}function fm(t,n){if(Et){var a=qt.formState;if(a!==null){e:{var o=ct;if(Et){if(Wt){t:{for(var c=Wt,f=hi;c.nodeType!==8;){if(!f){c=null;break t}if(c=pi(c.nextSibling),c===null){c=null;break t}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){Wt=pi(c.nextSibling),o=c.data==="F!";break e}}xa(o)}o=!1}o&&(n=a[0])}}return a=In(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:um,lastRenderedState:n},a.queue=o,a=Dm.bind(null,ct,o),o.dispatch=a,o=Wu(!1),f=ef.bind(null,ct,!1,o.queue),o=In(),c={state:n,dispatch:null,action:t,pending:null},o.queue=c,a=Bx.bind(null,ct,c,f,a),c.dispatch=a,o.memoizedState=t,[n,a,!1]}function hm(t){var n=rn();return dm(n,Ht,t)}function dm(t,n,a){if(n=Xu(t,n,um)[0],t=Cl(Zi)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=mo(n)}catch(y){throw y===Ks?vl:y}else o=n;n=rn();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(ct.flags|=2048,tr(9,{destroy:void 0},Fx.bind(null,c,a),null)),[o,f,t]}function Fx(t,n){t.action=n}function pm(t){var n=rn(),a=Ht;if(a!==null)return dm(n,a,t);rn(),n=n.memoizedState,a=rn();var o=a.queue.dispatch;return a.memoizedState=t,[n,o,!1]}function tr(t,n,a,o){return t={tag:t,create:a,deps:o,inst:n,next:null},n=ct.updateQueue,n===null&&(n=Al(),ct.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(o=a.next,a.next=t,t.next=o,n.lastEffect=t),t}function mm(){return rn().memoizedState}function wl(t,n,a,o){var c=In();ct.flags|=t,c.memoizedState=tr(1|n,{destroy:void 0},a,o===void 0?null:o)}function Dl(t,n,a,o){var c=rn();o=o===void 0?null:o;var f=c.memoizedState.inst;Ht!==null&&o!==null&&Fu(o,Ht.memoizedState.deps)?c.memoizedState=tr(n,f,a,o):(ct.flags|=t,c.memoizedState=tr(1|n,f,a,o))}function gm(t,n){wl(8390656,8,t,n)}function Zu(t,n){Dl(2048,8,t,n)}function Hx(t){ct.flags|=4;var n=ct.updateQueue;if(n===null)n=Al(),ct.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function _m(t){var n=rn().memoizedState;return Hx({ref:n,nextImpl:t}),function(){if((Ut&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function vm(t,n){return Dl(4,2,t,n)}function xm(t,n){return Dl(4,4,t,n)}function ym(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Sm(t,n,a){a=a!=null?a.concat([t]):null,Dl(4,4,ym.bind(null,n,t),a)}function Ku(){}function Mm(t,n){var a=rn();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&Fu(n,o[1])?o[0]:(a.memoizedState=[t,n],t)}function Em(t,n){var a=rn();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&Fu(n,o[1]))return o[0];if(o=t(),ds){Ye(!0);try{t()}finally{Ye(!1)}}return a.memoizedState=[o,n],o}function Qu(t,n,a){return a===void 0||(Yi&1073741824)!==0&&(xt&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=bg(),ct.lanes|=t,Ca|=t,a)}function bm(t,n,a,o){return Jn(a,n)?a:Js.current!==null?(t=Qu(t,a,o),Jn(t,n)||(cn=!0),t):(Yi&42)===0||(Yi&1073741824)!==0&&(xt&261930)===0?(cn=!0,t.memoizedState=a):(t=bg(),ct.lanes|=t,Ca|=t,n)}function Tm(t,n,a,o,c){var f=Q.p;Q.p=f!==0&&8>f?f:8;var y=F.T,A={};F.T=A,ef(t,!1,n,a);try{var H=c(),ee=F.S;if(ee!==null&&ee(A,H),H!==null&&typeof H=="object"&&typeof H.then=="function"){var ue=Px(H,o);go(t,n,ue,ai(t))}else go(t,n,o,ai(t))}catch(me){go(t,n,{then:function(){},status:"rejected",reason:me},ai())}finally{Q.p=f,y!==null&&A.types!==null&&(y.types=A.types),F.T=y}}function jx(){}function Ju(t,n,a,o){if(t.tag!==5)throw Error(s(476));var c=Am(t).queue;Tm(t,c,n,K,a===null?jx:function(){return Rm(t),a(o)})}function Am(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:K,baseState:K,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Zi,lastRenderedState:K},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Zi,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Rm(t){var n=Am(t);n.next===null&&(n=t.alternate.memoizedState),go(t,n.next.queue,{},ai())}function $u(){return Tn(Lo)}function Cm(){return rn().memoizedState}function wm(){return rn().memoizedState}function Vx(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ai();t=Ma(a);var o=Ea(n,t,a);o!==null&&(Wn(o,n,a),uo(o,n,a)),n={cache:Cu()},t.payload=n;return}n=n.return}}function Gx(t,n,a){var o=ai();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Nl(t)?Nm(n,a):(a=_u(t,n,a,o),a!==null&&(Wn(a,t,o),Um(a,n,o)))}function Dm(t,n,a){var o=ai();go(t,n,a,o)}function go(t,n,a,o){var c={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Nl(t))Nm(n,c);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var y=n.lastRenderedState,A=f(y,a);if(c.hasEagerState=!0,c.eagerState=A,Jn(A,y))return fl(t,n,c,0),qt===null&&ul(),!1}catch{}finally{}if(a=_u(t,n,c,o),a!==null)return Wn(a,t,o),Um(a,n,o),!0}return!1}function ef(t,n,a,o){if(o={lane:2,revertLane:Lf(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Nl(t)){if(n)throw Error(s(479))}else n=_u(t,a,o,2),n!==null&&Wn(n,t,2)}function Nl(t){var n=t.alternate;return t===ct||n!==null&&n===ct}function Nm(t,n){$s=bl=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Um(t,n,a){if((a&4194048)!==0){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,Xr(t,a)}}var _o={readContext:Tn,use:Rl,useCallback:Jt,useContext:Jt,useEffect:Jt,useImperativeHandle:Jt,useLayoutEffect:Jt,useInsertionEffect:Jt,useMemo:Jt,useReducer:Jt,useRef:Jt,useState:Jt,useDebugValue:Jt,useDeferredValue:Jt,useTransition:Jt,useSyncExternalStore:Jt,useId:Jt,useHostTransitionStatus:Jt,useFormState:Jt,useActionState:Jt,useOptimistic:Jt,useMemoCache:Jt,useCacheRefresh:Jt};_o.useEffectEvent=Jt;var Lm={readContext:Tn,use:Rl,useCallback:function(t,n){return In().memoizedState=[t,n===void 0?null:n],t},useContext:Tn,useEffect:gm,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,wl(4194308,4,ym.bind(null,n,t),a)},useLayoutEffect:function(t,n){return wl(4194308,4,t,n)},useInsertionEffect:function(t,n){wl(4,2,t,n)},useMemo:function(t,n){var a=In();n=n===void 0?null:n;var o=t();if(ds){Ye(!0);try{t()}finally{Ye(!1)}}return a.memoizedState=[o,n],o},useReducer:function(t,n,a){var o=In();if(a!==void 0){var c=a(n);if(ds){Ye(!0);try{a(n)}finally{Ye(!1)}}}else c=n;return o.memoizedState=o.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},o.queue=t,t=t.dispatch=Gx.bind(null,ct,t),[o.memoizedState,t]},useRef:function(t){var n=In();return t={current:t},n.memoizedState=t},useState:function(t){t=Wu(t);var n=t.queue,a=Dm.bind(null,ct,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Ku,useDeferredValue:function(t,n){var a=In();return Qu(a,t,n)},useTransition:function(){var t=Wu(!1);return t=Tm.bind(null,ct,t.queue,!0,!1),In().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var o=ct,c=In();if(Et){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),qt===null)throw Error(s(349));(xt&127)!==0||em(o,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,gm(nm.bind(null,o,f,t),[t]),o.flags|=2048,tr(9,{destroy:void 0},tm.bind(null,o,f,a,n),null),a},useId:function(){var t=In(),n=qt.identifierPrefix;if(Et){var a=zi,o=Pi;a=(o&~(1<<32-je(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Tl++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=zx++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:$u,useFormState:fm,useActionState:fm,useOptimistic:function(t){var n=In();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=ef.bind(null,ct,!0,a),a.dispatch=n,[t,n]},useMemoCache:ku,useCacheRefresh:function(){return In().memoizedState=Vx.bind(null,ct)},useEffectEvent:function(t){var n=In(),a={impl:t};return n.memoizedState=a,function(){if((Ut&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},tf={readContext:Tn,use:Rl,useCallback:Mm,useContext:Tn,useEffect:Zu,useImperativeHandle:Sm,useInsertionEffect:vm,useLayoutEffect:xm,useMemo:Em,useReducer:Cl,useRef:mm,useState:function(){return Cl(Zi)},useDebugValue:Ku,useDeferredValue:function(t,n){var a=rn();return bm(a,Ht.memoizedState,t,n)},useTransition:function(){var t=Cl(Zi)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:mo(t),n]},useSyncExternalStore:$p,useId:Cm,useHostTransitionStatus:$u,useFormState:hm,useActionState:hm,useOptimistic:function(t,n){var a=rn();return sm(a,Ht,t,n)},useMemoCache:ku,useCacheRefresh:wm};tf.useEffectEvent=_m;var Om={readContext:Tn,use:Rl,useCallback:Mm,useContext:Tn,useEffect:Zu,useImperativeHandle:Sm,useInsertionEffect:vm,useLayoutEffect:xm,useMemo:Em,useReducer:qu,useRef:mm,useState:function(){return qu(Zi)},useDebugValue:Ku,useDeferredValue:function(t,n){var a=rn();return Ht===null?Qu(a,t,n):bm(a,Ht.memoizedState,t,n)},useTransition:function(){var t=qu(Zi)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:mo(t),n]},useSyncExternalStore:$p,useId:Cm,useHostTransitionStatus:$u,useFormState:pm,useActionState:pm,useOptimistic:function(t,n){var a=rn();return Ht!==null?sm(a,Ht,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:ku,useCacheRefresh:wm};Om.useEffectEvent=_m;function nf(t,n,a,o){n=t.memoizedState,a=a(o,n),a=a==null?n:_({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var af={enqueueSetState:function(t,n,a){t=t._reactInternals;var o=ai(),c=Ma(o);c.payload=n,a!=null&&(c.callback=a),n=Ea(t,c,o),n!==null&&(Wn(n,t,o),uo(n,t,o))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var o=ai(),c=Ma(o);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=Ea(t,c,o),n!==null&&(Wn(n,t,o),uo(n,t,o))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ai(),o=Ma(a);o.tag=2,n!=null&&(o.callback=n),n=Ea(t,o,a),n!==null&&(Wn(n,t,a),uo(n,t,a))}};function Pm(t,n,a,o,c,f,y){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,f,y):n.prototype&&n.prototype.isPureReactComponent?!no(a,o)||!no(c,f):!0}function zm(t,n,a,o){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==t&&af.enqueueReplaceState(n,n.state,null)}function ps(t,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(t=t.defaultProps){a===n&&(a=_({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function Im(t){cl(t)}function Bm(t){console.error(t)}function Fm(t){cl(t)}function Ul(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function Hm(t,n,a){try{var o=t.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function sf(t,n,a){return a=Ma(a),a.tag=3,a.payload={element:null},a.callback=function(){Ul(t,n)},a}function jm(t){return t=Ma(t),t.tag=3,t}function Vm(t,n,a,o){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=o.value;t.payload=function(){return c(f)},t.callback=function(){Hm(n,a,o)}}var y=a.stateNode;y!==null&&typeof y.componentDidCatch=="function"&&(t.callback=function(){Hm(n,a,o),typeof c!="function"&&(wa===null?wa=new Set([this]):wa.add(this));var A=o.stack;this.componentDidCatch(o.value,{componentStack:A!==null?A:""})})}function kx(t,n,a,o,c){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&Ws(n,a,c,!0),a=ei.current,a!==null){switch(a.tag){case 31:case 13:return di===null?kl():a.alternate===null&&$t===0&&($t=3),a.flags&=-257,a.flags|=65536,a.lanes=c,o===xl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),Df(t,o,c)),!1;case 22:return a.flags|=65536,o===xl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),Df(t,o,c)),!1}throw Error(s(435,a.tag))}return Df(t,o,c),kl(),!1}if(Et)return n=ei.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,o!==Eu&&(t=Error(s(422),{cause:o}),so(ci(t,a)))):(o!==Eu&&(n=Error(s(423),{cause:o}),so(ci(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,o=ci(o,a),c=sf(t.stateNode,o,c),Ou(t,c),$t!==4&&($t=2)),!1;var f=Error(s(520),{cause:o});if(f=ci(f,a),To===null?To=[f]:To.push(f),$t!==4&&($t=2),n===null)return!0;o=ci(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=sf(a.stateNode,o,t),Ou(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(wa===null||!wa.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=jm(c),Vm(c,t,a,o),Ou(a,c),!1}a=a.return}while(a!==null);return!1}var rf=Error(s(461)),cn=!1;function An(t,n,a,o){n.child=t===null?qp(n,null,a,o):hs(n,t.child,a,o)}function Gm(t,n,a,o,c){a=a.render;var f=n.ref;if("ref"in o){var y={};for(var A in o)A!=="ref"&&(y[A]=o[A])}else y=o;return ls(n),o=Hu(t,n,a,y,f,c),A=ju(),t!==null&&!cn?(Vu(t,n,c),Ki(t,n,c)):(Et&&A&&Su(n),n.flags|=1,An(t,n,o,c),n.child)}function km(t,n,a,o,c){if(t===null){var f=a.type;return typeof f=="function"&&!vu(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Xm(t,n,f,o,c)):(t=dl(a.type,null,o,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!pf(t,c)){var y=f.memoizedProps;if(a=a.compare,a=a!==null?a:no,a(y,o)&&t.ref===n.ref)return Ki(t,n,c)}return n.flags|=1,t=ki(f,o),t.ref=n.ref,t.return=n,n.child=t}function Xm(t,n,a,o,c){if(t!==null){var f=t.memoizedProps;if(no(f,o)&&t.ref===n.ref)if(cn=!1,n.pendingProps=o=f,pf(t,c))(t.flags&131072)!==0&&(cn=!0);else return n.lanes=t.lanes,Ki(t,n,c)}return of(t,n,a,o,c)}function qm(t,n,a,o){var c=o.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(o=n.child=t.child,c=0;o!==null;)c=c|o.lanes|o.childLanes,o=o.sibling;o=c&~f}else o=0,n.child=null;return Wm(t,n,f,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&_l(n,f!==null?f.cachePool:null),f!==null?Zp(n,f):zu(),Kp(n);else return o=n.lanes=536870912,Wm(t,n,f!==null?f.baseLanes|a:a,a,o)}else f!==null?(_l(n,f.cachePool),Zp(n,f),Ta(),n.memoizedState=null):(t!==null&&_l(n,null),zu(),Ta());return An(t,n,c,a),n.child}function vo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Wm(t,n,a,o,c){var f=Du();return f=f===null?null:{parent:on._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&_l(n,null),zu(),Kp(n),t!==null&&Ws(t,n,o,!0),n.childLanes=c,null}function Ll(t,n){return n=Pl({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Ym(t,n,a){return hs(n,t.child,null,a),t=Ll(n,n.pendingProps),t.flags|=2,ti(n),n.memoizedState=null,t}function Xx(t,n,a){var o=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Et){if(o.mode==="hidden")return t=Ll(n,o),n.lanes=536870912,vo(null,t);if(Bu(n),(t=Wt)?(t=r_(t,hi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:_a!==null?{id:Pi,overflow:zi}:null,retryLane:536870912,hydrationErrors:null},a=Np(t),a.return=n,n.child=a,bn=n,Wt=null)):t=null,t===null)throw xa(n);return n.lanes=536870912,null}return Ll(n,o)}var f=t.memoizedState;if(f!==null){var y=f.dehydrated;if(Bu(n),c)if(n.flags&256)n.flags&=-257,n=Ym(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(cn||Ws(t,n,a,!1),c=(a&t.childLanes)!==0,cn||c){if(o=qt,o!==null&&(y=Oi(o,a),y!==0&&y!==f.retryLane))throw f.retryLane=y,as(t,y),Wn(o,t,y),rf;kl(),n=Ym(t,n,a)}else t=f.treeContext,Wt=pi(y.nextSibling),bn=n,Et=!0,va=null,hi=!1,t!==null&&Op(n,t),n=Ll(n,o),n.flags|=4096;return n}return t=ki(t.child,{mode:o.mode,children:o.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Ol(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function of(t,n,a,o,c){return ls(n),a=Hu(t,n,a,o,void 0,c),o=ju(),t!==null&&!cn?(Vu(t,n,c),Ki(t,n,c)):(Et&&o&&Su(n),n.flags|=1,An(t,n,a,c),n.child)}function Zm(t,n,a,o,c,f){return ls(n),n.updateQueue=null,a=Jp(n,o,a,c),Qp(t),o=ju(),t!==null&&!cn?(Vu(t,n,f),Ki(t,n,f)):(Et&&o&&Su(n),n.flags|=1,An(t,n,a,f),n.child)}function Km(t,n,a,o,c){if(ls(n),n.stateNode===null){var f=Gs,y=a.contextType;typeof y=="object"&&y!==null&&(f=Tn(y)),f=new a(o,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=af,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=o,f.state=n.memoizedState,f.refs={},Uu(n),y=a.contextType,f.context=typeof y=="object"&&y!==null?Tn(y):Gs,f.state=n.memoizedState,y=a.getDerivedStateFromProps,typeof y=="function"&&(nf(n,a,y,o),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(y=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),y!==f.state&&af.enqueueReplaceState(f,f.state,null),ho(n,o,f,c),fo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(t===null){f=n.stateNode;var A=n.memoizedProps,H=ps(a,A);f.props=H;var ee=f.context,ue=a.contextType;y=Gs,typeof ue=="object"&&ue!==null&&(y=Tn(ue));var me=a.getDerivedStateFromProps;ue=typeof me=="function"||typeof f.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,ue||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(A||ee!==y)&&zm(n,f,o,y),Sa=!1;var se=n.memoizedState;f.state=se,ho(n,o,f,c),fo(),ee=n.memoizedState,A||se!==ee||Sa?(typeof me=="function"&&(nf(n,a,me,o),ee=n.memoizedState),(H=Sa||Pm(n,a,H,o,se,ee,y))?(ue||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=ee),f.props=o,f.state=ee,f.context=y,o=H):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{f=n.stateNode,Lu(t,n),y=n.memoizedProps,ue=ps(a,y),f.props=ue,me=n.pendingProps,se=f.context,ee=a.contextType,H=Gs,typeof ee=="object"&&ee!==null&&(H=Tn(ee)),A=a.getDerivedStateFromProps,(ee=typeof A=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(y!==me||se!==H)&&zm(n,f,o,H),Sa=!1,se=n.memoizedState,f.state=se,ho(n,o,f,c),fo();var le=n.memoizedState;y!==me||se!==le||Sa||t!==null&&t.dependencies!==null&&ml(t.dependencies)?(typeof A=="function"&&(nf(n,a,A,o),le=n.memoizedState),(ue=Sa||Pm(n,a,ue,o,se,le,H)||t!==null&&t.dependencies!==null&&ml(t.dependencies))?(ee||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(o,le,H),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(o,le,H)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||y===t.memoizedProps&&se===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&se===t.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=le),f.props=o,f.state=le,f.context=H,o=ue):(typeof f.componentDidUpdate!="function"||y===t.memoizedProps&&se===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&se===t.memoizedState||(n.flags|=1024),o=!1)}return f=o,Ol(t,n),o=(n.flags&128)!==0,f||o?(f=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&o?(n.child=hs(n,t.child,null,c),n.child=hs(n,null,a,c)):An(t,n,a,c),n.memoizedState=f.state,t=n.child):t=Ki(t,n,c),t}function Qm(t,n,a,o){return rs(),n.flags|=256,An(t,n,a,o),n.child}var lf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function cf(t){return{baseLanes:t,cachePool:Hp()}}function uf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ii),t}function Jm(t,n,a){var o=n.pendingProps,c=!1,f=(n.flags&128)!==0,y;if((y=f)||(y=t!==null&&t.memoizedState===null?!1:(sn.current&2)!==0),y&&(c=!0,n.flags&=-129),y=(n.flags&32)!==0,n.flags&=-33,t===null){if(Et){if(c?ba(n):Ta(),(t=Wt)?(t=r_(t,hi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:_a!==null?{id:Pi,overflow:zi}:null,retryLane:536870912,hydrationErrors:null},a=Np(t),a.return=n,n.child=a,bn=n,Wt=null)):t=null,t===null)throw xa(n);return qf(t)?n.lanes=32:n.lanes=536870912,null}var A=o.children;return o=o.fallback,c?(Ta(),c=n.mode,A=Pl({mode:"hidden",children:A},c),o=ss(o,c,a,null),A.return=n,o.return=n,A.sibling=o,n.child=A,o=n.child,o.memoizedState=cf(a),o.childLanes=uf(t,y,a),n.memoizedState=lf,vo(null,o)):(ba(n),ff(n,A))}var H=t.memoizedState;if(H!==null&&(A=H.dehydrated,A!==null)){if(f)n.flags&256?(ba(n),n.flags&=-257,n=hf(t,n,a)):n.memoizedState!==null?(Ta(),n.child=t.child,n.flags|=128,n=null):(Ta(),A=o.fallback,c=n.mode,o=Pl({mode:"visible",children:o.children},c),A=ss(A,c,a,null),A.flags|=2,o.return=n,A.return=n,o.sibling=A,n.child=o,hs(n,t.child,null,a),o=n.child,o.memoizedState=cf(a),o.childLanes=uf(t,y,a),n.memoizedState=lf,n=vo(null,o));else if(ba(n),qf(A)){if(y=A.nextSibling&&A.nextSibling.dataset,y)var ee=y.dgst;y=ee,o=Error(s(419)),o.stack="",o.digest=y,so({value:o,source:null,stack:null}),n=hf(t,n,a)}else if(cn||Ws(t,n,a,!1),y=(a&t.childLanes)!==0,cn||y){if(y=qt,y!==null&&(o=Oi(y,a),o!==0&&o!==H.retryLane))throw H.retryLane=o,as(t,o),Wn(y,t,o),rf;Xf(A)||kl(),n=hf(t,n,a)}else Xf(A)?(n.flags|=192,n.child=t.child,n=null):(t=H.treeContext,Wt=pi(A.nextSibling),bn=n,Et=!0,va=null,hi=!1,t!==null&&Op(n,t),n=ff(n,o.children),n.flags|=4096);return n}return c?(Ta(),A=o.fallback,c=n.mode,H=t.child,ee=H.sibling,o=ki(H,{mode:"hidden",children:o.children}),o.subtreeFlags=H.subtreeFlags&65011712,ee!==null?A=ki(ee,A):(A=ss(A,c,a,null),A.flags|=2),A.return=n,o.return=n,o.sibling=A,n.child=o,vo(null,o),o=n.child,A=t.child.memoizedState,A===null?A=cf(a):(c=A.cachePool,c!==null?(H=on._currentValue,c=c.parent!==H?{parent:H,pool:H}:c):c=Hp(),A={baseLanes:A.baseLanes|a,cachePool:c}),o.memoizedState=A,o.childLanes=uf(t,y,a),n.memoizedState=lf,vo(t.child,o)):(ba(n),a=t.child,t=a.sibling,a=ki(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,t!==null&&(y=n.deletions,y===null?(n.deletions=[t],n.flags|=16):y.push(t)),n.child=a,n.memoizedState=null,a)}function ff(t,n){return n=Pl({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Pl(t,n){return t=$n(22,t,null,n),t.lanes=0,t}function hf(t,n,a){return hs(n,t.child,null,a),t=ff(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function $m(t,n,a){t.lanes|=n;var o=t.alternate;o!==null&&(o.lanes|=n),Au(t.return,n,a)}function df(t,n,a,o,c,f){var y=t.memoizedState;y===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:c,treeForkCount:f}:(y.isBackwards=n,y.rendering=null,y.renderingStartTime=0,y.last=o,y.tail=a,y.tailMode=c,y.treeForkCount=f)}function eg(t,n,a){var o=n.pendingProps,c=o.revealOrder,f=o.tail;o=o.children;var y=sn.current,A=(y&2)!==0;if(A?(y=y&1|2,n.flags|=128):y&=1,xe(sn,y),An(t,n,o,a),o=Et?ao:0,!A&&t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&$m(t,a,n);else if(t.tag===19)$m(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"forwards":for(a=n.child,c=null;a!==null;)t=a.alternate,t!==null&&El(t)===null&&(c=a),a=a.sibling;a=c,a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),df(n,!1,c,a,f,o);break;case"backwards":case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&El(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}df(n,!0,a,null,f,o);break;case"together":df(n,!1,null,null,void 0,o);break;default:n.memoizedState=null}return n.child}function Ki(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Ca|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Ws(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=ki(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ki(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function pf(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&ml(t)))}function qx(t,n,a){switch(n.tag){case 3:Pe(n,n.stateNode.containerInfo),ya(n,on,t.memoizedState.cache),rs();break;case 27:case 5:et(n);break;case 4:Pe(n,n.stateNode.containerInfo);break;case 10:ya(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Bu(n),null;break;case 13:var o=n.memoizedState;if(o!==null)return o.dehydrated!==null?(ba(n),n.flags|=128,null):(a&n.child.childLanes)!==0?Jm(t,n,a):(ba(n),t=Ki(t,n,a),t!==null?t.sibling:null);ba(n);break;case 19:var c=(t.flags&128)!==0;if(o=(a&n.childLanes)!==0,o||(Ws(t,n,a,!1),o=(a&n.childLanes)!==0),c){if(o)return eg(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),xe(sn,sn.current),o)break;return null;case 22:return n.lanes=0,qm(t,n,a,n.pendingProps);case 24:ya(n,on,t.memoizedState.cache)}return Ki(t,n,a)}function tg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)cn=!0;else{if(!pf(t,a)&&(n.flags&128)===0)return cn=!1,qx(t,n,a);cn=(t.flags&131072)!==0}else cn=!1,Et&&(n.flags&1048576)!==0&&Lp(n,ao,n.index);switch(n.lanes=0,n.tag){case 16:e:{var o=n.pendingProps;if(t=us(n.elementType),n.type=t,typeof t=="function")vu(t)?(o=ps(t,o),n.tag=1,n=Km(null,n,t,o,a)):(n.tag=0,n=of(null,n,t,o,a));else{if(t!=null){var c=t.$$typeof;if(c===D){n.tag=11,n=Gm(null,n,t,o,a);break e}else if(c===O){n.tag=14,n=km(null,n,t,o,a);break e}}throw n=he(t)||t,Error(s(306,n,""))}}return n;case 0:return of(t,n,n.type,n.pendingProps,a);case 1:return o=n.type,c=ps(o,n.pendingProps),Km(t,n,o,c,a);case 3:e:{if(Pe(n,n.stateNode.containerInfo),t===null)throw Error(s(387));o=n.pendingProps;var f=n.memoizedState;c=f.element,Lu(t,n),ho(n,o,null,a);var y=n.memoizedState;if(o=y.cache,ya(n,on,o),o!==f.cache&&Ru(n,[on],a,!0),fo(),o=y.element,f.isDehydrated)if(f={element:o,isDehydrated:!1,cache:y.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Qm(t,n,o,a);break e}else if(o!==c){c=ci(Error(s(424)),n),so(c),n=Qm(t,n,o,a);break e}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Wt=pi(t.firstChild),bn=n,Et=!0,va=null,hi=!0,a=qp(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(rs(),o===c){n=Ki(t,n,a);break e}An(t,n,o,a)}n=n.child}return n;case 26:return Ol(t,n),t===null?(a=h_(n.type,null,n.pendingProps,null))?n.memoizedState=a:Et||(a=n.type,t=n.pendingProps,o=Ql(Ae.current).createElement(a),o[Kt]=n,o[Mn]=t,Rn(o,a,t),X(o),n.stateNode=o):n.memoizedState=h_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return et(n),t===null&&Et&&(o=n.stateNode=c_(n.type,n.pendingProps,Ae.current),bn=n,hi=!0,c=Wt,La(n.type)?(Wf=c,Wt=pi(o.firstChild)):Wt=c),An(t,n,n.pendingProps.children,a),Ol(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Et&&((c=o=Wt)&&(o=My(o,n.type,n.pendingProps,hi),o!==null?(n.stateNode=o,bn=n,Wt=pi(o.firstChild),hi=!1,c=!0):c=!1),c||xa(n)),et(n),c=n.type,f=n.pendingProps,y=t!==null?t.memoizedProps:null,o=f.children,Vf(c,f)?o=null:y!==null&&Vf(c,y)&&(n.flags|=32),n.memoizedState!==null&&(c=Hu(t,n,Ix,null,null,a),Lo._currentValue=c),Ol(t,n),An(t,n,o,a),n.child;case 6:return t===null&&Et&&((t=a=Wt)&&(a=Ey(a,n.pendingProps,hi),a!==null?(n.stateNode=a,bn=n,Wt=null,t=!0):t=!1),t||xa(n)),null;case 13:return Jm(t,n,a);case 4:return Pe(n,n.stateNode.containerInfo),o=n.pendingProps,t===null?n.child=hs(n,null,o,a):An(t,n,o,a),n.child;case 11:return Gm(t,n,n.type,n.pendingProps,a);case 7:return An(t,n,n.pendingProps,a),n.child;case 8:return An(t,n,n.pendingProps.children,a),n.child;case 12:return An(t,n,n.pendingProps.children,a),n.child;case 10:return o=n.pendingProps,ya(n,n.type,o.value),An(t,n,o.children,a),n.child;case 9:return c=n.type._context,o=n.pendingProps.children,ls(n),c=Tn(c),o=o(c),n.flags|=1,An(t,n,o,a),n.child;case 14:return km(t,n,n.type,n.pendingProps,a);case 15:return Xm(t,n,n.type,n.pendingProps,a);case 19:return eg(t,n,a);case 31:return Xx(t,n,a);case 22:return qm(t,n,a,n.pendingProps);case 24:return ls(n),o=Tn(on),t===null?(c=Du(),c===null&&(c=qt,f=Cu(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:o,cache:c},Uu(n),ya(n,on,c)):((t.lanes&a)!==0&&(Lu(t,n),ho(n,null,null,a),fo()),c=t.memoizedState,f=n.memoizedState,c.parent!==o?(c={parent:o,cache:o},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),ya(n,on,o)):(o=f.cache,ya(n,on,o),o!==c.cache&&Ru(n,[on],a,!0))),An(t,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Qi(t){t.flags|=4}function mf(t,n,a,o,c){if((n=(t.mode&32)!==0)&&(n=!1),n){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(Cg())t.flags|=8192;else throw fs=xl,Nu}else t.flags&=-16777217}function ng(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!__(n))if(Cg())t.flags|=8192;else throw fs=xl,Nu}function zl(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?It():536870912,t.lanes|=n,sr|=n)}function xo(t,n){if(!Et)switch(t.tailMode){case"hidden":n=t.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null}}function Yt(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,o=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,o|=c.subtreeFlags&65011712,o|=c.flags&65011712,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,o|=c.subtreeFlags,o|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=o,t.childLanes=a,n}function Wx(t,n,a){var o=n.pendingProps;switch(Mu(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Yt(n),null;case 1:return Yt(n),null;case 3:return a=n.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),Wi(on),Xe(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(qs(n)?Qi(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,bu())),Yt(n),null;case 26:var c=n.type,f=n.memoizedState;return t===null?(Qi(n),f!==null?(Yt(n),ng(n,f)):(Yt(n),mf(n,c,null,o,a))):f?f!==t.memoizedState?(Qi(n),Yt(n),ng(n,f)):(Yt(n),n.flags&=-16777217):(t=t.memoizedProps,t!==o&&Qi(n),Yt(n),mf(n,c,t,o,a)),null;case 27:if(Pt(n),a=Ae.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&Qi(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return Yt(n),null}t=Z.current,qs(n)?Pp(n):(t=c_(c,o,a),n.stateNode=t,Qi(n))}return Yt(n),null;case 5:if(Pt(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&Qi(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return Yt(n),null}if(f=Z.current,qs(n))Pp(n);else{var y=Ql(Ae.current);switch(f){case 1:f=y.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=y.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=y.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=y.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=y.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof o.is=="string"?y.createElement("select",{is:o.is}):y.createElement("select"),o.multiple?f.multiple=!0:o.size&&(f.size=o.size);break;default:f=typeof o.is=="string"?y.createElement(c,{is:o.is}):y.createElement(c)}}f[Kt]=n,f[Mn]=o;e:for(y=n.child;y!==null;){if(y.tag===5||y.tag===6)f.appendChild(y.stateNode);else if(y.tag!==4&&y.tag!==27&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===n)break e;for(;y.sibling===null;){if(y.return===null||y.return===n)break e;y=y.return}y.sibling.return=y.return,y=y.sibling}n.stateNode=f;e:switch(Rn(f,c,o),c){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}o&&Qi(n)}}return Yt(n),mf(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==o&&Qi(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(s(166));if(t=Ae.current,qs(n)){if(t=n.stateNode,a=n.memoizedProps,o=null,c=bn,c!==null)switch(c.tag){case 27:case 5:o=c.memoizedProps}t[Kt]=n,t=!!(t.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||Jg(t.nodeValue,a)),t||xa(n,!0)}else t=Ql(t).createTextNode(o),t[Kt]=n,n.stateNode=t}return Yt(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(o=qs(n),a!==null){if(t===null){if(!o)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Kt]=n}else rs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Yt(n),t=!1}else a=bu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ti(n),n):(ti(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Yt(n),null;case 13:if(o=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=qs(n),o!==null&&o.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[Kt]=n}else rs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Yt(n),c=!1}else c=bu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(ti(n),n):(ti(n),null)}return ti(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,t=t!==null&&t.memoizedState!==null,a&&(o=n.child,c=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(c=o.alternate.memoizedState.cachePool.pool),f=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(f=o.memoizedState.cachePool.pool),f!==c&&(o.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),zl(n,n.updateQueue),Yt(n),null);case 4:return Xe(),t===null&&If(n.stateNode.containerInfo),Yt(n),null;case 10:return Wi(n.type),Yt(n),null;case 19:if(ie(sn),o=n.memoizedState,o===null)return Yt(n),null;if(c=(n.flags&128)!==0,f=o.rendering,f===null)if(c)xo(o,!1);else{if($t!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=El(t),f!==null){for(n.flags|=128,xo(o,!1),t=f.updateQueue,n.updateQueue=t,zl(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Dp(a,t),a=a.sibling;return xe(sn,sn.current&1|2),Et&&Xi(n,o.treeForkCount),n.child}t=t.sibling}o.tail!==null&&b()>jl&&(n.flags|=128,c=!0,xo(o,!1),n.lanes=4194304)}else{if(!c)if(t=El(f),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,zl(n,t),xo(o,!0),o.tail===null&&o.tailMode==="hidden"&&!f.alternate&&!Et)return Yt(n),null}else 2*b()-o.renderingStartTime>jl&&a!==536870912&&(n.flags|=128,c=!0,xo(o,!1),n.lanes=4194304);o.isBackwards?(f.sibling=n.child,n.child=f):(t=o.last,t!==null?t.sibling=f:n.child=f,o.last=f)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=b(),t.sibling=null,a=sn.current,xe(sn,c?a&1|2:a&1),Et&&Xi(n,o.treeForkCount),t):(Yt(n),null);case 22:case 23:return ti(n),Iu(),o=n.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(Yt(n),n.subtreeFlags&6&&(n.flags|=8192)):Yt(n),a=n.updateQueue,a!==null&&zl(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),t!==null&&ie(cs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Wi(on),Yt(n),null;case 25:return null;case 30:return null}throw Error(s(156,n.tag))}function Yx(t,n){switch(Mu(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Wi(on),Xe(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Pt(n),null;case 31:if(n.memoizedState!==null){if(ti(n),n.alternate===null)throw Error(s(340));rs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ti(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));rs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return ie(sn),null;case 4:return Xe(),null;case 10:return Wi(n.type),null;case 22:case 23:return ti(n),Iu(),t!==null&&ie(cs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Wi(on),null;case 25:return null;default:return null}}function ig(t,n){switch(Mu(n),n.tag){case 3:Wi(on),Xe();break;case 26:case 27:case 5:Pt(n);break;case 4:Xe();break;case 31:n.memoizedState!==null&&ti(n);break;case 13:ti(n);break;case 19:ie(sn);break;case 10:Wi(n.type);break;case 22:case 23:ti(n),Iu(),t!==null&&ie(cs);break;case 24:Wi(on)}}function yo(t,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var c=o.next;a=c;do{if((a.tag&t)===t){o=void 0;var f=a.create,y=a.inst;o=f(),y.destroy=o}a=a.next}while(a!==c)}}catch(A){Ot(n,n.return,A)}}function Aa(t,n,a){try{var o=n.updateQueue,c=o!==null?o.lastEffect:null;if(c!==null){var f=c.next;o=f;do{if((o.tag&t)===t){var y=o.inst,A=y.destroy;if(A!==void 0){y.destroy=void 0,c=n;var H=a,ee=A;try{ee()}catch(ue){Ot(c,H,ue)}}}o=o.next}while(o!==f)}}catch(ue){Ot(n,n.return,ue)}}function ag(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Yp(n,a)}catch(o){Ot(t,t.return,o)}}}function sg(t,n,a){a.props=ps(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(o){Ot(t,n,o)}}function So(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:o=t.stateNode;break;default:o=t.stateNode}typeof a=="function"?t.refCleanup=a(o):a.current=o}}catch(c){Ot(t,n,c)}}function Ii(t,n){var a=t.ref,o=t.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(c){Ot(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Ot(t,n,c)}else a.current=null}function rg(t){var n=t.type,a=t.memoizedProps,o=t.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break e;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(c){Ot(t,t.return,c)}}function gf(t,n,a){try{var o=t.stateNode;gy(o,t.type,a,n),o[Mn]=n}catch(c){Ot(t,t.return,c)}}function og(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&La(t.type)||t.tag===4}function _f(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||og(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&La(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function vf(t,n,a){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(t),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Vi));else if(o!==4&&(o===27&&La(t.type)&&(a=t.stateNode,n=null),t=t.child,t!==null))for(vf(t,n,a),t=t.sibling;t!==null;)vf(t,n,a),t=t.sibling}function Il(t,n,a){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?a.insertBefore(t,n):a.appendChild(t);else if(o!==4&&(o===27&&La(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(Il(t,n,a),t=t.sibling;t!==null;)Il(t,n,a),t=t.sibling}function lg(t){var n=t.stateNode,a=t.memoizedProps;try{for(var o=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Rn(n,o,a),n[Kt]=t,n[Mn]=a}catch(f){Ot(t,t.return,f)}}var Ji=!1,un=!1,xf=!1,cg=typeof WeakSet=="function"?WeakSet:Set,xn=null;function Zx(t,n){if(t=t.containerInfo,Hf=ac,t=Sp(t),fu(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var o=a.getSelection&&a.getSelection();if(o&&o.rangeCount!==0){a=o.anchorNode;var c=o.anchorOffset,f=o.focusNode;o=o.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break e}var y=0,A=-1,H=-1,ee=0,ue=0,me=t,se=null;t:for(;;){for(var le;me!==a||c!==0&&me.nodeType!==3||(A=y+c),me!==f||o!==0&&me.nodeType!==3||(H=y+o),me.nodeType===3&&(y+=me.nodeValue.length),(le=me.firstChild)!==null;)se=me,me=le;for(;;){if(me===t)break t;if(se===a&&++ee===c&&(A=y),se===f&&++ue===o&&(H=y),(le=me.nextSibling)!==null)break;me=se,se=me.parentNode}me=le}a=A===-1||H===-1?null:{start:A,end:H}}else a=null}a=a||{start:0,end:0}}else a=null;for(jf={focusedElem:t,selectionRange:a},ac=!1,xn=n;xn!==null;)if(n=xn,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,xn=t;else for(;xn!==null;){switch(n=xn,f=n.alternate,t=n.flags,n.tag){case 0:if((t&4)!==0&&(t=n.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)c=t[a],c.ref.impl=c.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&f!==null){t=void 0,a=n,c=f.memoizedProps,f=f.memoizedState,o=a.stateNode;try{var He=ps(a.type,c);t=o.getSnapshotBeforeUpdate(He,f),o.__reactInternalSnapshotBeforeUpdate=t}catch(tt){Ot(a,a.return,tt)}}break;case 3:if((t&1024)!==0){if(t=n.stateNode.containerInfo,a=t.nodeType,a===9)kf(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":kf(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(s(163))}if(t=n.sibling,t!==null){t.return=n.return,xn=t;break}xn=n.return}}function ug(t,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:ea(t,a),o&4&&yo(5,a);break;case 1:if(ea(t,a),o&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(y){Ot(a,a.return,y)}else{var c=ps(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(y){Ot(a,a.return,y)}}o&64&&ag(a),o&512&&So(a,a.return);break;case 3:if(ea(t,a),o&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Yp(t,n)}catch(y){Ot(a,a.return,y)}}break;case 27:n===null&&o&4&&lg(a);case 26:case 5:ea(t,a),n===null&&o&4&&rg(a),o&512&&So(a,a.return);break;case 12:ea(t,a);break;case 31:ea(t,a),o&4&&dg(t,a);break;case 13:ea(t,a),o&4&&pg(t,a),o&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=ay.bind(null,a),by(t,a))));break;case 22:if(o=a.memoizedState!==null||Ji,!o){n=n!==null&&n.memoizedState!==null||un,c=Ji;var f=un;Ji=o,(un=n)&&!f?ta(t,a,(a.subtreeFlags&8772)!==0):ea(t,a),Ji=c,un=f}break;case 30:break;default:ea(t,a)}}function fg(t){var n=t.alternate;n!==null&&(t.alternate=null,fg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Yr(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Zt=null,Gn=!1;function $i(t,n,a){for(a=a.child;a!==null;)hg(t,n,a),a=a.sibling}function hg(t,n,a){if(we&&typeof we.onCommitFiberUnmount=="function")try{we.onCommitFiberUnmount(ye,a)}catch{}switch(a.tag){case 26:un||Ii(a,n),$i(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:un||Ii(a,n);var o=Zt,c=Gn;La(a.type)&&(Zt=a.stateNode,Gn=!1),$i(t,n,a),Do(a.stateNode),Zt=o,Gn=c;break;case 5:un||Ii(a,n);case 6:if(o=Zt,c=Gn,Zt=null,$i(t,n,a),Zt=o,Gn=c,Zt!==null)if(Gn)try{(Zt.nodeType===9?Zt.body:Zt.nodeName==="HTML"?Zt.ownerDocument.body:Zt).removeChild(a.stateNode)}catch(f){Ot(a,n,f)}else try{Zt.removeChild(a.stateNode)}catch(f){Ot(a,n,f)}break;case 18:Zt!==null&&(Gn?(t=Zt,a_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),dr(t)):a_(Zt,a.stateNode));break;case 4:o=Zt,c=Gn,Zt=a.stateNode.containerInfo,Gn=!0,$i(t,n,a),Zt=o,Gn=c;break;case 0:case 11:case 14:case 15:Aa(2,a,n),un||Aa(4,a,n),$i(t,n,a);break;case 1:un||(Ii(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&sg(a,n,o)),$i(t,n,a);break;case 21:$i(t,n,a);break;case 22:un=(o=un)||a.memoizedState!==null,$i(t,n,a),un=o;break;default:$i(t,n,a)}}function dg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{dr(t)}catch(a){Ot(n,n.return,a)}}}function pg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{dr(t)}catch(a){Ot(n,n.return,a)}}function Kx(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new cg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new cg),n;default:throw Error(s(435,t.tag))}}function Bl(t,n){var a=Kx(t);n.forEach(function(o){if(!a.has(o)){a.add(o);var c=sy.bind(null,t,o);o.then(c,c)}})}function kn(t,n){var a=n.deletions;if(a!==null)for(var o=0;o<a.length;o++){var c=a[o],f=t,y=n,A=y;e:for(;A!==null;){switch(A.tag){case 27:if(La(A.type)){Zt=A.stateNode,Gn=!1;break e}break;case 5:Zt=A.stateNode,Gn=!1;break e;case 3:case 4:Zt=A.stateNode.containerInfo,Gn=!0;break e}A=A.return}if(Zt===null)throw Error(s(160));hg(f,y,c),Zt=null,Gn=!1,f=c.alternate,f!==null&&(f.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)mg(n,t),n=n.sibling}var Ti=null;function mg(t,n){var a=t.alternate,o=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:kn(n,t),Xn(t),o&4&&(Aa(3,t,t.return),yo(3,t),Aa(5,t,t.return));break;case 1:kn(n,t),Xn(t),o&512&&(un||a===null||Ii(a,a.return)),o&64&&Ji&&(t=t.updateQueue,t!==null&&(o=t.callbacks,o!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?o:a.concat(o))));break;case 26:var c=Ti;if(kn(n,t),Xn(t),o&512&&(un||a===null||Ii(a,a.return)),o&4){var f=a!==null?a.memoizedState:null;if(o=t.memoizedState,a===null)if(o===null)if(t.stateNode===null){e:{o=t.type,a=t.memoizedProps,c=c.ownerDocument||c;t:switch(o){case"title":f=c.getElementsByTagName("title")[0],(!f||f[es]||f[Kt]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=c.createElement(o),c.head.insertBefore(f,c.querySelector("head > title"))),Rn(f,o,a),f[Kt]=t,X(f),o=f;break e;case"link":var y=m_("link","href",c).get(o+(a.href||""));if(y){for(var A=0;A<y.length;A++)if(f=y[A],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){y.splice(A,1);break t}}f=c.createElement(o),Rn(f,o,a),c.head.appendChild(f);break;case"meta":if(y=m_("meta","content",c).get(o+(a.content||""))){for(A=0;A<y.length;A++)if(f=y[A],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){y.splice(A,1);break t}}f=c.createElement(o),Rn(f,o,a),c.head.appendChild(f);break;default:throw Error(s(468,o))}f[Kt]=t,X(f),o=f}t.stateNode=o}else g_(c,t.type,t.stateNode);else t.stateNode=p_(c,o,t.memoizedProps);else f!==o?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,o===null?g_(c,t.type,t.stateNode):p_(c,o,t.memoizedProps)):o===null&&t.stateNode!==null&&gf(t,t.memoizedProps,a.memoizedProps)}break;case 27:kn(n,t),Xn(t),o&512&&(un||a===null||Ii(a,a.return)),a!==null&&o&4&&gf(t,t.memoizedProps,a.memoizedProps);break;case 5:if(kn(n,t),Xn(t),o&512&&(un||a===null||Ii(a,a.return)),t.flags&32){c=t.stateNode;try{jn(c,"")}catch(He){Ot(t,t.return,He)}}o&4&&t.stateNode!=null&&(c=t.memoizedProps,gf(t,c,a!==null?a.memoizedProps:c)),o&1024&&(xf=!0);break;case 6:if(kn(n,t),Xn(t),o&4){if(t.stateNode===null)throw Error(s(162));o=t.memoizedProps,a=t.stateNode;try{a.nodeValue=o}catch(He){Ot(t,t.return,He)}}break;case 3:if(ec=null,c=Ti,Ti=Jl(n.containerInfo),kn(n,t),Ti=c,Xn(t),o&4&&a!==null&&a.memoizedState.isDehydrated)try{dr(n.containerInfo)}catch(He){Ot(t,t.return,He)}xf&&(xf=!1,gg(t));break;case 4:o=Ti,Ti=Jl(t.stateNode.containerInfo),kn(n,t),Xn(t),Ti=o;break;case 12:kn(n,t),Xn(t);break;case 31:kn(n,t),Xn(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Bl(t,o)));break;case 13:kn(n,t),Xn(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Hl=b()),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Bl(t,o)));break;case 22:c=t.memoizedState!==null;var H=a!==null&&a.memoizedState!==null,ee=Ji,ue=un;if(Ji=ee||c,un=ue||H,kn(n,t),un=ue,Ji=ee,Xn(t),o&8192)e:for(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,c&&(a===null||H||Ji||un||ms(t)),a=null,n=t;;){if(n.tag===5||n.tag===26){if(a===null){H=a=n;try{if(f=H.stateNode,c)y=f.style,typeof y.setProperty=="function"?y.setProperty("display","none","important"):y.display="none";else{A=H.stateNode;var me=H.memoizedProps.style,se=me!=null&&me.hasOwnProperty("display")?me.display:null;A.style.display=se==null||typeof se=="boolean"?"":(""+se).trim()}}catch(He){Ot(H,H.return,He)}}}else if(n.tag===6){if(a===null){H=n;try{H.stateNode.nodeValue=c?"":H.memoizedProps}catch(He){Ot(H,H.return,He)}}}else if(n.tag===18){if(a===null){H=n;try{var le=H.stateNode;c?s_(le,!0):s_(H.stateNode,!1)}catch(He){Ot(H,H.return,He)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===t)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break e;for(;n.sibling===null;){if(n.return===null||n.return===t)break e;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}o&4&&(o=t.updateQueue,o!==null&&(a=o.retryQueue,a!==null&&(o.retryQueue=null,Bl(t,a))));break;case 19:kn(n,t),Xn(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Bl(t,o)));break;case 30:break;case 21:break;default:kn(n,t),Xn(t)}}function Xn(t){var n=t.flags;if(n&2){try{for(var a,o=t.return;o!==null;){if(og(o)){a=o;break}o=o.return}if(a==null)throw Error(s(160));switch(a.tag){case 27:var c=a.stateNode,f=_f(t);Il(t,f,c);break;case 5:var y=a.stateNode;a.flags&32&&(jn(y,""),a.flags&=-33);var A=_f(t);Il(t,A,y);break;case 3:case 4:var H=a.stateNode.containerInfo,ee=_f(t);vf(t,ee,H);break;default:throw Error(s(161))}}catch(ue){Ot(t,t.return,ue)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function gg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;gg(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),t=t.sibling}}function ea(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)ug(t,n.alternate,n),n=n.sibling}function ms(t){for(t=t.child;t!==null;){var n=t;switch(n.tag){case 0:case 11:case 14:case 15:Aa(4,n,n.return),ms(n);break;case 1:Ii(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&sg(n,n.return,a),ms(n);break;case 27:Do(n.stateNode);case 26:case 5:Ii(n,n.return),ms(n);break;case 22:n.memoizedState===null&&ms(n);break;case 30:ms(n);break;default:ms(n)}t=t.sibling}}function ta(t,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var o=n.alternate,c=t,f=n,y=f.flags;switch(f.tag){case 0:case 11:case 15:ta(c,f,a),yo(4,f);break;case 1:if(ta(c,f,a),o=f,c=o.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(ee){Ot(o,o.return,ee)}if(o=f,c=o.updateQueue,c!==null){var A=o.stateNode;try{var H=c.shared.hiddenCallbacks;if(H!==null)for(c.shared.hiddenCallbacks=null,c=0;c<H.length;c++)Wp(H[c],A)}catch(ee){Ot(o,o.return,ee)}}a&&y&64&&ag(f),So(f,f.return);break;case 27:lg(f);case 26:case 5:ta(c,f,a),a&&o===null&&y&4&&rg(f),So(f,f.return);break;case 12:ta(c,f,a);break;case 31:ta(c,f,a),a&&y&4&&dg(c,f);break;case 13:ta(c,f,a),a&&y&4&&pg(c,f);break;case 22:f.memoizedState===null&&ta(c,f,a),So(f,f.return);break;case 30:break;default:ta(c,f,a)}n=n.sibling}}function yf(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&ro(a))}function Sf(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&ro(t))}function Ai(t,n,a,o){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)_g(t,n,a,o),n=n.sibling}function _g(t,n,a,o){var c=n.flags;switch(n.tag){case 0:case 11:case 15:Ai(t,n,a,o),c&2048&&yo(9,n);break;case 1:Ai(t,n,a,o);break;case 3:Ai(t,n,a,o),c&2048&&(t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&ro(t)));break;case 12:if(c&2048){Ai(t,n,a,o),t=n.stateNode;try{var f=n.memoizedProps,y=f.id,A=f.onPostCommit;typeof A=="function"&&A(y,n.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(H){Ot(n,n.return,H)}}else Ai(t,n,a,o);break;case 31:Ai(t,n,a,o);break;case 13:Ai(t,n,a,o);break;case 23:break;case 22:f=n.stateNode,y=n.alternate,n.memoizedState!==null?f._visibility&2?Ai(t,n,a,o):Mo(t,n):f._visibility&2?Ai(t,n,a,o):(f._visibility|=2,nr(t,n,a,o,(n.subtreeFlags&10256)!==0||!1)),c&2048&&yf(y,n);break;case 24:Ai(t,n,a,o),c&2048&&Sf(n.alternate,n);break;default:Ai(t,n,a,o)}}function nr(t,n,a,o,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,y=n,A=a,H=o,ee=y.flags;switch(y.tag){case 0:case 11:case 15:nr(f,y,A,H,c),yo(8,y);break;case 23:break;case 22:var ue=y.stateNode;y.memoizedState!==null?ue._visibility&2?nr(f,y,A,H,c):Mo(f,y):(ue._visibility|=2,nr(f,y,A,H,c)),c&&ee&2048&&yf(y.alternate,y);break;case 24:nr(f,y,A,H,c),c&&ee&2048&&Sf(y.alternate,y);break;default:nr(f,y,A,H,c)}n=n.sibling}}function Mo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,o=n,c=o.flags;switch(o.tag){case 22:Mo(a,o),c&2048&&yf(o.alternate,o);break;case 24:Mo(a,o),c&2048&&Sf(o.alternate,o);break;default:Mo(a,o)}n=n.sibling}}var Eo=8192;function ir(t,n,a){if(t.subtreeFlags&Eo)for(t=t.child;t!==null;)vg(t,n,a),t=t.sibling}function vg(t,n,a){switch(t.tag){case 26:ir(t,n,a),t.flags&Eo&&t.memoizedState!==null&&zy(a,Ti,t.memoizedState,t.memoizedProps);break;case 5:ir(t,n,a);break;case 3:case 4:var o=Ti;Ti=Jl(t.stateNode.containerInfo),ir(t,n,a),Ti=o;break;case 22:t.memoizedState===null&&(o=t.alternate,o!==null&&o.memoizedState!==null?(o=Eo,Eo=16777216,ir(t,n,a),Eo=o):ir(t,n,a));break;default:ir(t,n,a)}}function xg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function bo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];xn=o,Sg(o,t)}xg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)yg(t),t=t.sibling}function yg(t){switch(t.tag){case 0:case 11:case 15:bo(t),t.flags&2048&&Aa(9,t,t.return);break;case 3:bo(t);break;case 12:bo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Fl(t)):bo(t);break;default:bo(t)}}function Fl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];xn=o,Sg(o,t)}xg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Aa(8,n,n.return),Fl(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Fl(n));break;default:Fl(n)}t=t.sibling}}function Sg(t,n){for(;xn!==null;){var a=xn;switch(a.tag){case 0:case 11:case 15:Aa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:ro(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,xn=o;else e:for(a=t;xn!==null;){o=xn;var c=o.sibling,f=o.return;if(fg(o),o===a){xn=null;break e}if(c!==null){c.return=f,xn=c;break e}xn=f}}}var Qx={getCacheForType:function(t){var n=Tn(on),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Tn(on).controller.signal}},Jx=typeof WeakMap=="function"?WeakMap:Map,Ut=0,qt=null,gt=null,xt=0,Lt=0,ni=null,Ra=!1,ar=!1,Mf=!1,na=0,$t=0,Ca=0,gs=0,Ef=0,ii=0,sr=0,To=null,qn=null,bf=!1,Hl=0,Mg=0,jl=1/0,Vl=null,wa=null,pn=0,Da=null,rr=null,ia=0,Tf=0,Af=null,Eg=null,Ao=0,Rf=null;function ai(){return(Ut&2)!==0&&xt!==0?xt&-xt:F.T!==null?Lf():qr()}function bg(){if(ii===0)if((xt&536870912)===0||Et){var t=Ee;Ee<<=1,(Ee&3932160)===0&&(Ee=262144),ii=t}else ii=536870912;return t=ei.current,t!==null&&(t.flags|=32),ii}function Wn(t,n,a){(t===qt&&(Lt===2||Lt===9)||t.cancelPendingCommit!==null)&&(or(t,0),Na(t,xt,ii,!1)),Sn(t,a),((Ut&2)===0||t!==qt)&&(t===qt&&((Ut&2)===0&&(gs|=a),$t===4&&Na(t,xt,ii,!1)),Bi(t))}function Tg(t,n,a){if((Ut&6)!==0)throw Error(s(327));var o=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Fe(t,n),c=o?ty(t,n):wf(t,n,!0),f=o;do{if(c===0){ar&&!o&&Na(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!$x(a)){c=wf(t,n,!1),f=!1;continue}if(c===2){if(f=n,t.errorRecoveryDisabledLanes&f)var y=0;else y=t.pendingLanes&-536870913,y=y!==0?y:y&536870912?536870912:0;if(y!==0){n=y;e:{var A=t;c=To;var H=A.current.memoizedState.isDehydrated;if(H&&(or(A,y).flags|=256),y=wf(A,y,!1),y!==2){if(Mf&&!H){A.errorRecoveryDisabledLanes|=f,gs|=f,c=4;break e}f=qn,qn=c,f!==null&&(qn===null?qn=f:qn.push.apply(qn,f))}c=y}if(f=!1,c!==2)continue}}if(c===1){or(t,0),Na(t,n,0,!0);break}e:{switch(o=t,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n)break;case 6:Na(o,n,ii,!Ra);break e;case 2:qn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=Hl+300-b(),10<c)){if(Na(o,n,ii,!Ra),_e(o,0,!0)!==0)break e;ia=n,o.timeoutHandle=n_(Ag.bind(null,o,a,qn,Vl,bf,n,ii,gs,sr,Ra,f,"Throttled",-0,0),c);break e}Ag(o,a,qn,Vl,bf,n,ii,gs,sr,Ra,f,null,-0,0)}}break}while(!0);Bi(t)}function Ag(t,n,a,o,c,f,y,A,H,ee,ue,me,se,le){if(t.timeoutHandle=-1,me=n.subtreeFlags,me&8192||(me&16785408)===16785408){me={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Vi},vg(n,f,me);var He=(f&62914560)===f?Hl-b():(f&4194048)===f?Mg-b():0;if(He=Iy(me,He),He!==null){ia=f,t.cancelPendingCommit=He(Og.bind(null,t,n,f,a,o,c,y,A,H,ue,me,null,se,le)),Na(t,f,y,!ee);return}}Og(t,n,f,a,o,c,y,A,H)}function $x(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var c=a[o],f=c.getSnapshot;c=c.value;try{if(!Jn(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Na(t,n,a,o){n&=~Ef,n&=~gs,t.suspendedLanes|=n,t.pingedLanes&=~n,o&&(t.warmLanes|=n),o=t.expirationTimes;for(var c=n;0<c;){var f=31-je(c),y=1<<f;o[f]=-1,c&=~y}a!==0&&kr(t,a,n)}function Gl(){return(Ut&6)===0?(Ro(0),!1):!0}function Cf(){if(gt!==null){if(Lt===0)var t=gt.return;else t=gt,qi=os=null,Gu(t),Qs=null,lo=0,t=gt;for(;t!==null;)ig(t.alternate,t),t=t.return;gt=null}}function or(t,n){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,xy(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ia=0,Cf(),qt=t,gt=a=ki(t.current,null),xt=n,Lt=0,ni=null,Ra=!1,ar=Fe(t,n),Mf=!1,sr=ii=Ef=gs=Ca=$t=0,qn=To=null,bf=!1,(n&8)!==0&&(n|=n&32);var o=t.entangledLanes;if(o!==0)for(t=t.entanglements,o&=n;0<o;){var c=31-je(o),f=1<<c;n|=t[c],o&=~f}return na=n,ul(),a}function Rg(t,n){ct=null,F.H=_o,n===Ks||n===vl?(n=Gp(),Lt=3):n===Nu?(n=Gp(),Lt=4):Lt=n===rf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ni=n,gt===null&&($t=1,Ul(t,ci(n,t.current)))}function Cg(){var t=ei.current;return t===null?!0:(xt&4194048)===xt?di===null:(xt&62914560)===xt||(xt&536870912)!==0?t===di:!1}function wg(){var t=F.H;return F.H=_o,t===null?_o:t}function Dg(){var t=F.A;return F.A=Qx,t}function kl(){$t=4,Ra||(xt&4194048)!==xt&&ei.current!==null||(ar=!0),(Ca&134217727)===0&&(gs&134217727)===0||qt===null||Na(qt,xt,ii,!1)}function wf(t,n,a){var o=Ut;Ut|=2;var c=wg(),f=Dg();(qt!==t||xt!==n)&&(Vl=null,or(t,n)),n=!1;var y=$t;e:do try{if(Lt!==0&&gt!==null){var A=gt,H=ni;switch(Lt){case 8:Cf(),y=6;break e;case 3:case 2:case 9:case 6:ei.current===null&&(n=!0);var ee=Lt;if(Lt=0,ni=null,lr(t,A,H,ee),a&&ar){y=0;break e}break;default:ee=Lt,Lt=0,ni=null,lr(t,A,H,ee)}}ey(),y=$t;break}catch(ue){Rg(t,ue)}while(!0);return n&&t.shellSuspendCounter++,qi=os=null,Ut=o,F.H=c,F.A=f,gt===null&&(qt=null,xt=0,ul()),y}function ey(){for(;gt!==null;)Ng(gt)}function ty(t,n){var a=Ut;Ut|=2;var o=wg(),c=Dg();qt!==t||xt!==n?(Vl=null,jl=b()+500,or(t,n)):ar=Fe(t,n);e:do try{if(Lt!==0&&gt!==null){n=gt;var f=ni;t:switch(Lt){case 1:Lt=0,ni=null,lr(t,n,f,1);break;case 2:case 9:if(jp(f)){Lt=0,ni=null,Ug(n);break}n=function(){Lt!==2&&Lt!==9||qt!==t||(Lt=7),Bi(t)},f.then(n,n);break e;case 3:Lt=7;break e;case 4:Lt=5;break e;case 7:jp(f)?(Lt=0,ni=null,Ug(n)):(Lt=0,ni=null,lr(t,n,f,7));break;case 5:var y=null;switch(gt.tag){case 26:y=gt.memoizedState;case 5:case 27:var A=gt;if(y?__(y):A.stateNode.complete){Lt=0,ni=null;var H=A.sibling;if(H!==null)gt=H;else{var ee=A.return;ee!==null?(gt=ee,Xl(ee)):gt=null}break t}}Lt=0,ni=null,lr(t,n,f,5);break;case 6:Lt=0,ni=null,lr(t,n,f,6);break;case 8:Cf(),$t=6;break e;default:throw Error(s(462))}}ny();break}catch(ue){Rg(t,ue)}while(!0);return qi=os=null,F.H=o,F.A=c,Ut=a,gt!==null?0:(qt=null,xt=0,ul(),$t)}function ny(){for(;gt!==null&&!an();)Ng(gt)}function Ng(t){var n=tg(t.alternate,t,na);t.memoizedProps=t.pendingProps,n===null?Xl(t):gt=n}function Ug(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Zm(a,n,n.pendingProps,n.type,void 0,xt);break;case 11:n=Zm(a,n,n.pendingProps,n.type.render,n.ref,xt);break;case 5:Gu(n);default:ig(a,n),n=gt=Dp(n,na),n=tg(a,n,na)}t.memoizedProps=t.pendingProps,n===null?Xl(t):gt=n}function lr(t,n,a,o){qi=os=null,Gu(n),Qs=null,lo=0;var c=n.return;try{if(kx(t,c,n,a,xt)){$t=1,Ul(t,ci(a,t.current)),gt=null;return}}catch(f){if(c!==null)throw gt=c,f;$t=1,Ul(t,ci(a,t.current)),gt=null;return}n.flags&32768?(Et||o===1?t=!0:ar||(xt&536870912)!==0?t=!1:(Ra=t=!0,(o===2||o===9||o===3||o===6)&&(o=ei.current,o!==null&&o.tag===13&&(o.flags|=16384))),Lg(n,t)):Xl(n)}function Xl(t){var n=t;do{if((n.flags&32768)!==0){Lg(n,Ra);return}t=n.return;var a=Wx(n.alternate,n,na);if(a!==null){gt=a;return}if(n=n.sibling,n!==null){gt=n;return}gt=n=t}while(n!==null);$t===0&&($t=5)}function Lg(t,n){do{var a=Yx(t.alternate,t);if(a!==null){a.flags&=32767,gt=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){gt=t;return}gt=t=a}while(t!==null);$t=6,gt=null}function Og(t,n,a,o,c,f,y,A,H){t.cancelPendingCommit=null;do ql();while(pn!==0);if((Ut&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));if(f=n.lanes|n.childLanes,f|=gu,Si(t,a,f,y,A,H),t===qt&&(gt=qt=null,xt=0),rr=n,Da=t,ia=a,Tf=f,Af=c,Eg=o,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,ry(ce,function(){return Fg(),null})):(t.callbackNode=null,t.callbackPriority=0),o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=F.T,F.T=null,c=Q.p,Q.p=2,y=Ut,Ut|=4;try{Zx(t,n,a)}finally{Ut=y,Q.p=c,F.T=o}}pn=1,Pg(),zg(),Ig()}}function Pg(){if(pn===1){pn=0;var t=Da,n=rr,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=F.T,F.T=null;var o=Q.p;Q.p=2;var c=Ut;Ut|=4;try{mg(n,t);var f=jf,y=Sp(t.containerInfo),A=f.focusedElem,H=f.selectionRange;if(y!==A&&A&&A.ownerDocument&&yp(A.ownerDocument.documentElement,A)){if(H!==null&&fu(A)){var ee=H.start,ue=H.end;if(ue===void 0&&(ue=ee),"selectionStart"in A)A.selectionStart=ee,A.selectionEnd=Math.min(ue,A.value.length);else{var me=A.ownerDocument||document,se=me&&me.defaultView||window;if(se.getSelection){var le=se.getSelection(),He=A.textContent.length,tt=Math.min(H.start,He),Vt=H.end===void 0?tt:Math.min(H.end,He);!le.extend&&tt>Vt&&(y=Vt,Vt=tt,tt=y);var Y=xp(A,tt),G=xp(A,Vt);if(Y&&G&&(le.rangeCount!==1||le.anchorNode!==Y.node||le.anchorOffset!==Y.offset||le.focusNode!==G.node||le.focusOffset!==G.offset)){var $=me.createRange();$.setStart(Y.node,Y.offset),le.removeAllRanges(),tt>Vt?(le.addRange($),le.extend(G.node,G.offset)):($.setEnd(G.node,G.offset),le.addRange($))}}}}for(me=[],le=A;le=le.parentNode;)le.nodeType===1&&me.push({element:le,left:le.scrollLeft,top:le.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<me.length;A++){var de=me[A];de.element.scrollLeft=de.left,de.element.scrollTop=de.top}}ac=!!Hf,jf=Hf=null}finally{Ut=c,Q.p=o,F.T=a}}t.current=n,pn=2}}function zg(){if(pn===2){pn=0;var t=Da,n=rr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=F.T,F.T=null;var o=Q.p;Q.p=2;var c=Ut;Ut|=4;try{ug(t,n.alternate,n)}finally{Ut=c,Q.p=o,F.T=a}}pn=3}}function Ig(){if(pn===4||pn===3){pn=0,z();var t=Da,n=rr,a=ia,o=Eg;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?pn=5:(pn=0,rr=Da=null,Bg(t,t.pendingLanes));var c=t.pendingLanes;if(c===0&&(wa=null),Ps(a),n=n.stateNode,we&&typeof we.onCommitFiberRoot=="function")try{we.onCommitFiberRoot(ye,n,void 0,(n.current.flags&128)===128)}catch{}if(o!==null){n=F.T,c=Q.p,Q.p=2,F.T=null;try{for(var f=t.onRecoverableError,y=0;y<o.length;y++){var A=o[y];f(A.value,{componentStack:A.stack})}}finally{F.T=n,Q.p=c}}(ia&3)!==0&&ql(),Bi(t),c=t.pendingLanes,(a&261930)!==0&&(c&42)!==0?t===Rf?Ao++:(Ao=0,Rf=t):Ao=0,Ro(0)}}function Bg(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,ro(n)))}function ql(){return Pg(),zg(),Ig(),Fg()}function Fg(){if(pn!==5)return!1;var t=Da,n=Tf;Tf=0;var a=Ps(ia),o=F.T,c=Q.p;try{Q.p=32>a?32:a,F.T=null,a=Af,Af=null;var f=Da,y=ia;if(pn=0,rr=Da=null,ia=0,(Ut&6)!==0)throw Error(s(331));var A=Ut;if(Ut|=4,yg(f.current),_g(f,f.current,y,a),Ut=A,Ro(0,!1),we&&typeof we.onPostCommitFiberRoot=="function")try{we.onPostCommitFiberRoot(ye,f)}catch{}return!0}finally{Q.p=c,F.T=o,Bg(t,n)}}function Hg(t,n,a){n=ci(a,n),n=sf(t.stateNode,n,2),t=Ea(t,n,2),t!==null&&(Sn(t,2),Bi(t))}function Ot(t,n,a){if(t.tag===3)Hg(t,t,a);else for(;n!==null;){if(n.tag===3){Hg(n,t,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(wa===null||!wa.has(o))){t=ci(a,t),a=jm(2),o=Ea(n,a,2),o!==null&&(Vm(a,o,n,t),Sn(o,2),Bi(o));break}}n=n.return}}function Df(t,n,a){var o=t.pingCache;if(o===null){o=t.pingCache=new Jx;var c=new Set;o.set(n,c)}else c=o.get(n),c===void 0&&(c=new Set,o.set(n,c));c.has(a)||(Mf=!0,c.add(a),t=iy.bind(null,t,n,a),n.then(t,t))}function iy(t,n,a){var o=t.pingCache;o!==null&&o.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,qt===t&&(xt&a)===a&&($t===4||$t===3&&(xt&62914560)===xt&&300>b()-Hl?(Ut&2)===0&&or(t,0):Ef|=a,sr===xt&&(sr=0)),Bi(t)}function jg(t,n){n===0&&(n=It()),t=as(t,n),t!==null&&(Sn(t,n),Bi(t))}function ay(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),jg(t,a)}function sy(t,n){var a=0;switch(t.tag){case 31:case 13:var o=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(s(314))}o!==null&&o.delete(n),jg(t,a)}function ry(t,n){return Qe(t,n)}var Wl=null,cr=null,Nf=!1,Yl=!1,Uf=!1,Ua=0;function Bi(t){t!==cr&&t.next===null&&(cr===null?Wl=cr=t:cr=cr.next=t),Yl=!0,Nf||(Nf=!0,ly())}function Ro(t,n){if(!Uf&&Yl){Uf=!0;do for(var a=!1,o=Wl;o!==null;){if(t!==0){var c=o.pendingLanes;if(c===0)var f=0;else{var y=o.suspendedLanes,A=o.pingedLanes;f=(1<<31-je(42|t)+1)-1,f&=c&~(y&~A),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Xg(o,f))}else f=xt,f=_e(o,o===qt?f:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(f&3)===0||Fe(o,f)||(a=!0,Xg(o,f));o=o.next}while(a);Uf=!1}}function oy(){Vg()}function Vg(){Yl=Nf=!1;var t=0;Ua!==0&&vy()&&(t=Ua);for(var n=b(),a=null,o=Wl;o!==null;){var c=o.next,f=Gg(o,n);f===0?(o.next=null,a===null?Wl=c:a.next=c,c===null&&(cr=a)):(a=o,(t!==0||(f&3)!==0)&&(Yl=!0)),o=c}pn!==0&&pn!==5||Ro(t),Ua!==0&&(Ua=0)}function Gg(t,n){for(var a=t.suspendedLanes,o=t.pingedLanes,c=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var y=31-je(f),A=1<<y,H=c[y];H===-1?((A&a)===0||(A&o)!==0)&&(c[y]=st(A,n)):H<=n&&(t.expiredLanes|=A),f&=~A}if(n=qt,a=xt,a=_e(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,a===0||t===n&&(Lt===2||Lt===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&ot(o),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Fe(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(o!==null&&ot(o),Ps(a)){case 2:case 8:a=ve;break;case 32:a=ce;break;case 268435456:a=De;break;default:a=ce}return o=kg.bind(null,t),a=Qe(a,o),t.callbackPriority=n,t.callbackNode=a,n}return o!==null&&o!==null&&ot(o),t.callbackPriority=2,t.callbackNode=null,2}function kg(t,n){if(pn!==0&&pn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(ql()&&t.callbackNode!==a)return null;var o=xt;return o=_e(t,t===qt?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:(Tg(t,o,n),Gg(t,b()),t.callbackNode!=null&&t.callbackNode===a?kg.bind(null,t):null)}function Xg(t,n){if(ql())return null;Tg(t,n,!0)}function ly(){yy(function(){(Ut&6)!==0?Qe(pe,oy):Vg()})}function Lf(){if(Ua===0){var t=Ys;t===0&&(t=Ue,Ue<<=1,(Ue&261888)===0&&(Ue=256)),Ua=t}return Ua}function qg(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:nl(""+t)}function Wg(t,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,t.id&&a.setAttribute("form",t.id),n.parentNode.insertBefore(a,n),t=new FormData(t),a.parentNode.removeChild(a),t}function cy(t,n,a,o,c){if(n==="submit"&&a&&a.stateNode===c){var f=qg((c[Mn]||null).action),y=o.submitter;y&&(n=(n=y[Mn]||null)?qg(n.formAction):y.getAttribute("formAction"),n!==null&&(f=n,y=null));var A=new rl("action","action",null,o,c);t.push({event:A,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Ua!==0){var H=y?Wg(c,y):new FormData(c);Ju(a,{pending:!0,data:H,method:c.method,action:f},null,H)}}else typeof f=="function"&&(A.preventDefault(),H=y?Wg(c,y):new FormData(c),Ju(a,{pending:!0,data:H,method:c.method,action:f},f,H))},currentTarget:c}]})}}for(var Of=0;Of<mu.length;Of++){var Pf=mu[Of],uy=Pf.toLowerCase(),fy=Pf[0].toUpperCase()+Pf.slice(1);bi(uy,"on"+fy)}bi(bp,"onAnimationEnd"),bi(Tp,"onAnimationIteration"),bi(Ap,"onAnimationStart"),bi("dblclick","onDoubleClick"),bi("focusin","onFocus"),bi("focusout","onBlur"),bi(Rx,"onTransitionRun"),bi(Cx,"onTransitionStart"),bi(wx,"onTransitionCancel"),bi(Rp,"onTransitionEnd"),ze("onMouseEnter",["mouseout","mouseover"]),ze("onMouseLeave",["mouseout","mouseover"]),ze("onPointerEnter",["pointerout","pointerover"]),ze("onPointerLeave",["pointerout","pointerover"]),Ie("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ie("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ie("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ie("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ie("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ie("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Co="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),hy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Co));function Yg(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var o=t[a],c=o.event;o=o.listeners;e:{var f=void 0;if(n)for(var y=o.length-1;0<=y;y--){var A=o[y],H=A.instance,ee=A.currentTarget;if(A=A.listener,H!==f&&c.isPropagationStopped())break e;f=A,c.currentTarget=ee;try{f(c)}catch(ue){cl(ue)}c.currentTarget=null,f=H}else for(y=0;y<o.length;y++){if(A=o[y],H=A.instance,ee=A.currentTarget,A=A.listener,H!==f&&c.isPropagationStopped())break e;f=A,c.currentTarget=ee;try{f(c)}catch(ue){cl(ue)}c.currentTarget=null,f=H}}}}function _t(t,n){var a=n[Wr];a===void 0&&(a=n[Wr]=new Set);var o=t+"__bubble";a.has(o)||(Zg(n,t,2,!1),a.add(o))}function zf(t,n,a){var o=0;n&&(o|=4),Zg(a,t,o,n)}var Zl="_reactListening"+Math.random().toString(36).slice(2);function If(t){if(!t[Zl]){t[Zl]=!0,Ce.forEach(function(a){a!=="selectionchange"&&(hy.has(a)||zf(a,!1,t),zf(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Zl]||(n[Zl]=!0,zf("selectionchange",!1,n))}}function Zg(t,n,a,o){switch(b_(n)){case 2:var c=Hy;break;case 8:c=jy;break;default:c=Jf}a=c.bind(null,n,a,t),c=void 0,!nu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),o?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function Bf(t,n,a,o,c){var f=o;if((n&1)===0&&(n&2)===0&&o!==null)e:for(;;){if(o===null)return;var y=o.tag;if(y===3||y===4){var A=o.stateNode.containerInfo;if(A===c)break;if(y===4)for(y=o.return;y!==null;){var H=y.tag;if((H===3||H===4)&&y.stateNode.containerInfo===c)return;y=y.return}for(;A!==null;){if(y=C(A),y===null)return;if(H=y.tag,H===5||H===6||H===26||H===27){o=f=y;continue e}A=A.parentNode}}o=o.return}ep(function(){var ee=f,ue=eu(a),me=[];e:{var se=Cp.get(t);if(se!==void 0){var le=rl,He=t;switch(t){case"keypress":if(al(a)===0)break e;case"keydown":case"keyup":le=sx;break;case"focusin":He="focus",le=ru;break;case"focusout":He="blur",le=ru;break;case"beforeblur":case"afterblur":le=ru;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":le=ip;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":le=Wv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":le=lx;break;case bp:case Tp:case Ap:le=Kv;break;case Rp:le=ux;break;case"scroll":case"scrollend":le=Xv;break;case"wheel":le=hx;break;case"copy":case"cut":case"paste":le=Jv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":le=sp;break;case"toggle":case"beforetoggle":le=px}var tt=(n&4)!==0,Vt=!tt&&(t==="scroll"||t==="scrollend"),Y=tt?se!==null?se+"Capture":null:se;tt=[];for(var G=ee,$;G!==null;){var de=G;if($=de.stateNode,de=de.tag,de!==5&&de!==26&&de!==27||$===null||Y===null||(de=Zr(G,Y),de!=null&&tt.push(wo(G,de,$))),Vt)break;G=G.return}0<tt.length&&(se=new le(se,He,null,a,ue),me.push({event:se,listeners:tt}))}}if((n&7)===0){e:{if(se=t==="mouseover"||t==="pointerover",le=t==="mouseout"||t==="pointerout",se&&a!==$c&&(He=a.relatedTarget||a.fromElement)&&(C(He)||He[ji]))break e;if((le||se)&&(se=ue.window===ue?ue:(se=ue.ownerDocument)?se.defaultView||se.parentWindow:window,le?(He=a.relatedTarget||a.toElement,le=ee,He=He?C(He):null,He!==null&&(Vt=u(He),tt=He.tag,He!==Vt||tt!==5&&tt!==27&&tt!==6)&&(He=null)):(le=null,He=ee),le!==He)){if(tt=ip,de="onMouseLeave",Y="onMouseEnter",G="mouse",(t==="pointerout"||t==="pointerover")&&(tt=sp,de="onPointerLeave",Y="onPointerEnter",G="pointer"),Vt=le==null?se:re(le),$=He==null?se:re(He),se=new tt(de,G+"leave",le,a,ue),se.target=Vt,se.relatedTarget=$,de=null,C(ue)===ee&&(tt=new tt(Y,G+"enter",He,a,ue),tt.target=$,tt.relatedTarget=Vt,de=tt),Vt=de,le&&He)t:{for(tt=dy,Y=le,G=He,$=0,de=Y;de;de=tt(de))$++;de=0;for(var Je=G;Je;Je=tt(Je))de++;for(;0<$-de;)Y=tt(Y),$--;for(;0<de-$;)G=tt(G),de--;for(;$--;){if(Y===G||G!==null&&Y===G.alternate){tt=Y;break t}Y=tt(Y),G=tt(G)}tt=null}else tt=null;le!==null&&Kg(me,se,le,tt,!1),He!==null&&Vt!==null&&Kg(me,Vt,He,tt,!0)}}e:{if(se=ee?re(ee):window,le=se.nodeName&&se.nodeName.toLowerCase(),le==="select"||le==="input"&&se.type==="file")var wt=dp;else if(fp(se))if(pp)wt=bx;else{wt=Mx;var Ge=Sx}else le=se.nodeName,!le||le.toLowerCase()!=="input"||se.type!=="checkbox"&&se.type!=="radio"?ee&&Jc(ee.elementType)&&(wt=dp):wt=Ex;if(wt&&(wt=wt(t,ee))){hp(me,wt,a,ue);break e}Ge&&Ge(t,se,ee),t==="focusout"&&ee&&se.type==="number"&&ee.memoizedProps.value!=null&&Dn(se,"number",se.value)}switch(Ge=ee?re(ee):window,t){case"focusin":(fp(Ge)||Ge.contentEditable==="true")&&(Hs=Ge,hu=ee,io=null);break;case"focusout":io=hu=Hs=null;break;case"mousedown":du=!0;break;case"contextmenu":case"mouseup":case"dragend":du=!1,Mp(me,a,ue);break;case"selectionchange":if(Ax)break;case"keydown":case"keyup":Mp(me,a,ue)}var ft;if(lu)e:{switch(t){case"compositionstart":var yt="onCompositionStart";break e;case"compositionend":yt="onCompositionEnd";break e;case"compositionupdate":yt="onCompositionUpdate";break e}yt=void 0}else Fs?cp(t,a)&&(yt="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(yt="onCompositionStart");yt&&(rp&&a.locale!=="ko"&&(Fs||yt!=="onCompositionStart"?yt==="onCompositionEnd"&&Fs&&(ft=tp()):(ga=ue,iu="value"in ga?ga.value:ga.textContent,Fs=!0)),Ge=Kl(ee,yt),0<Ge.length&&(yt=new ap(yt,t,null,a,ue),me.push({event:yt,listeners:Ge}),ft?yt.data=ft:(ft=up(a),ft!==null&&(yt.data=ft)))),(ft=gx?_x(t,a):vx(t,a))&&(yt=Kl(ee,"onBeforeInput"),0<yt.length&&(Ge=new ap("onBeforeInput","beforeinput",null,a,ue),me.push({event:Ge,listeners:yt}),Ge.data=ft)),cy(me,t,ee,a,ue)}Yg(me,n)})}function wo(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Kl(t,n){for(var a=n+"Capture",o=[];t!==null;){var c=t,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=Zr(t,a),c!=null&&o.unshift(wo(t,c,f)),c=Zr(t,n),c!=null&&o.push(wo(t,c,f))),t.tag===3)return o;t=t.return}return[]}function dy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Kg(t,n,a,o,c){for(var f=n._reactName,y=[];a!==null&&a!==o;){var A=a,H=A.alternate,ee=A.stateNode;if(A=A.tag,H!==null&&H===o)break;A!==5&&A!==26&&A!==27||ee===null||(H=ee,c?(ee=Zr(a,f),ee!=null&&y.unshift(wo(a,ee,H))):c||(ee=Zr(a,f),ee!=null&&y.push(wo(a,ee,H)))),a=a.return}y.length!==0&&t.push({event:n,listeners:y})}var py=/\r\n?/g,my=/\u0000|\uFFFD/g;function Qg(t){return(typeof t=="string"?t:""+t).replace(py,`
`).replace(my,"")}function Jg(t,n){return n=Qg(n),Qg(t)===n}function jt(t,n,a,o,c,f){switch(a){case"children":typeof o=="string"?n==="body"||n==="textarea"&&o===""||jn(t,o):(typeof o=="number"||typeof o=="bigint")&&n!=="body"&&jn(t,""+o);break;case"className":Bt(t,"class",o);break;case"tabIndex":Bt(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Bt(t,a,o);break;case"style":Jd(t,o,f);break;case"data":if(n!=="object"){Bt(t,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=nl(""+o),t.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&jt(t,n,"name",c.name,c,null),jt(t,n,"formEncType",c.formEncType,c,null),jt(t,n,"formMethod",c.formMethod,c,null),jt(t,n,"formTarget",c.formTarget,c,null)):(jt(t,n,"encType",c.encType,c,null),jt(t,n,"method",c.method,c,null),jt(t,n,"target",c.target,c,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=nl(""+o),t.setAttribute(a,o);break;case"onClick":o!=null&&(t.onclick=Vi);break;case"onScroll":o!=null&&_t("scroll",t);break;case"onScrollEnd":o!=null&&_t("scrollend",t);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(c.children!=null)throw Error(s(60));t.innerHTML=a}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}a=nl(""+o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""+o):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":o===!0?t.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(a,o):t.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(a):t.setAttribute(a,o);break;case"popover":_t("beforetoggle",t),_t("toggle",t),Tt(t,"popover",o);break;case"xlinkActuate":Ct(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":Ct(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":Ct(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":Ct(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":Ct(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":Ct(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":Ct(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":Ct(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":Ct(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Tt(t,"is",o);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Gv.get(a)||a,Tt(t,a,o))}}function Ff(t,n,a,o,c,f){switch(a){case"style":Jd(t,o,f);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(c.children!=null)throw Error(s(60));t.innerHTML=a}}break;case"children":typeof o=="string"?jn(t,o):(typeof o=="number"||typeof o=="bigint")&&jn(t,""+o);break;case"onScroll":o!=null&&_t("scroll",t);break;case"onScrollEnd":o!=null&&_t("scrollend",t);break;case"onClick":o!=null&&(t.onclick=Vi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Le.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),n=a.slice(2,c?a.length-7:void 0),f=t[Mn]||null,f=f!=null?f[a]:null,typeof f=="function"&&t.removeEventListener(n,f,c),typeof o=="function")){typeof f!="function"&&f!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(n,o,c);break e}a in t?t[a]=o:o===!0?t.setAttribute(a,""):Tt(t,a,o)}}}function Rn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":_t("error",t),_t("load",t);var o=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var y=a[f];if(y!=null)switch(f){case"src":o=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:jt(t,n,f,y,a,null)}}c&&jt(t,n,"srcSet",a.srcSet,a,null),o&&jt(t,n,"src",a.src,a,null);return;case"input":_t("invalid",t);var A=f=y=c=null,H=null,ee=null;for(o in a)if(a.hasOwnProperty(o)){var ue=a[o];if(ue!=null)switch(o){case"name":c=ue;break;case"type":y=ue;break;case"checked":H=ue;break;case"defaultChecked":ee=ue;break;case"value":f=ue;break;case"defaultValue":A=ue;break;case"children":case"dangerouslySetInnerHTML":if(ue!=null)throw Error(s(137,n));break;default:jt(t,n,o,ue,a,null)}}zn(t,f,A,H,ee,y,c,!1);return;case"select":_t("invalid",t),o=y=f=null;for(c in a)if(a.hasOwnProperty(c)&&(A=a[c],A!=null))switch(c){case"value":f=A;break;case"defaultValue":y=A;break;case"multiple":o=A;default:jt(t,n,c,A,a,null)}n=f,a=y,t.multiple=!!o,n!=null?Qt(t,!!o,n,!1):a!=null&&Qt(t,!!o,a,!0);return;case"textarea":_t("invalid",t),f=c=o=null;for(y in a)if(a.hasOwnProperty(y)&&(A=a[y],A!=null))switch(y){case"value":o=A;break;case"defaultValue":c=A;break;case"children":f=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(s(91));break;default:jt(t,n,y,A,a,null)}zs(t,o,c,f);return;case"option":for(H in a)if(a.hasOwnProperty(H)&&(o=a[H],o!=null))switch(H){case"selected":t.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:jt(t,n,H,o,a,null)}return;case"dialog":_t("beforetoggle",t),_t("toggle",t),_t("cancel",t),_t("close",t);break;case"iframe":case"object":_t("load",t);break;case"video":case"audio":for(o=0;o<Co.length;o++)_t(Co[o],t);break;case"image":_t("error",t),_t("load",t);break;case"details":_t("toggle",t);break;case"embed":case"source":case"link":_t("error",t),_t("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(ee in a)if(a.hasOwnProperty(ee)&&(o=a[ee],o!=null))switch(ee){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:jt(t,n,ee,o,a,null)}return;default:if(Jc(n)){for(ue in a)a.hasOwnProperty(ue)&&(o=a[ue],o!==void 0&&Ff(t,n,ue,o,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(o=a[A],o!=null&&jt(t,n,A,o,a,null))}function gy(t,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,y=null,A=null,H=null,ee=null,ue=null;for(le in a){var me=a[le];if(a.hasOwnProperty(le)&&me!=null)switch(le){case"checked":break;case"value":break;case"defaultValue":H=me;default:o.hasOwnProperty(le)||jt(t,n,le,null,o,me)}}for(var se in o){var le=o[se];if(me=a[se],o.hasOwnProperty(se)&&(le!=null||me!=null))switch(se){case"type":f=le;break;case"name":c=le;break;case"checked":ee=le;break;case"defaultChecked":ue=le;break;case"value":y=le;break;case"defaultValue":A=le;break;case"children":case"dangerouslySetInnerHTML":if(le!=null)throw Error(s(137,n));break;default:le!==me&&jt(t,n,se,le,o,me)}}Ft(t,y,A,H,ee,ue,f,c);return;case"select":le=y=A=se=null;for(f in a)if(H=a[f],a.hasOwnProperty(f)&&H!=null)switch(f){case"value":break;case"multiple":le=H;default:o.hasOwnProperty(f)||jt(t,n,f,null,o,H)}for(c in o)if(f=o[c],H=a[c],o.hasOwnProperty(c)&&(f!=null||H!=null))switch(c){case"value":se=f;break;case"defaultValue":A=f;break;case"multiple":y=f;default:f!==H&&jt(t,n,c,f,o,H)}n=A,a=y,o=le,se!=null?Qt(t,!!a,se,!1):!!o!=!!a&&(n!=null?Qt(t,!!a,n,!0):Qt(t,!!a,a?[]:"",!1));return;case"textarea":le=se=null;for(A in a)if(c=a[A],a.hasOwnProperty(A)&&c!=null&&!o.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:jt(t,n,A,null,o,c)}for(y in o)if(c=o[y],f=a[y],o.hasOwnProperty(y)&&(c!=null||f!=null))switch(y){case"value":se=c;break;case"defaultValue":le=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&jt(t,n,y,c,o,f)}En(t,se,le);return;case"option":for(var He in a)if(se=a[He],a.hasOwnProperty(He)&&se!=null&&!o.hasOwnProperty(He))switch(He){case"selected":t.selected=!1;break;default:jt(t,n,He,null,o,se)}for(H in o)if(se=o[H],le=a[H],o.hasOwnProperty(H)&&se!==le&&(se!=null||le!=null))switch(H){case"selected":t.selected=se&&typeof se!="function"&&typeof se!="symbol";break;default:jt(t,n,H,se,o,le)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var tt in a)se=a[tt],a.hasOwnProperty(tt)&&se!=null&&!o.hasOwnProperty(tt)&&jt(t,n,tt,null,o,se);for(ee in o)if(se=o[ee],le=a[ee],o.hasOwnProperty(ee)&&se!==le&&(se!=null||le!=null))switch(ee){case"children":case"dangerouslySetInnerHTML":if(se!=null)throw Error(s(137,n));break;default:jt(t,n,ee,se,o,le)}return;default:if(Jc(n)){for(var Vt in a)se=a[Vt],a.hasOwnProperty(Vt)&&se!==void 0&&!o.hasOwnProperty(Vt)&&Ff(t,n,Vt,void 0,o,se);for(ue in o)se=o[ue],le=a[ue],!o.hasOwnProperty(ue)||se===le||se===void 0&&le===void 0||Ff(t,n,ue,se,o,le);return}}for(var Y in a)se=a[Y],a.hasOwnProperty(Y)&&se!=null&&!o.hasOwnProperty(Y)&&jt(t,n,Y,null,o,se);for(me in o)se=o[me],le=a[me],!o.hasOwnProperty(me)||se===le||se==null&&le==null||jt(t,n,me,se,o,le)}function $g(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function _y(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var c=a[o],f=c.transferSize,y=c.initiatorType,A=c.duration;if(f&&A&&$g(y)){for(y=0,A=c.responseEnd,o+=1;o<a.length;o++){var H=a[o],ee=H.startTime;if(ee>A)break;var ue=H.transferSize,me=H.initiatorType;ue&&$g(me)&&(H=H.responseEnd,y+=ue*(H<A?1:(A-ee)/(H-ee)))}if(--o,n+=8*(f+y)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Hf=null,jf=null;function Ql(t){return t.nodeType===9?t:t.ownerDocument}function e_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function t_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Vf(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Gf=null;function vy(){var t=window.event;return t&&t.type==="popstate"?t===Gf?!1:(Gf=t,!0):(Gf=null,!1)}var n_=typeof setTimeout=="function"?setTimeout:void 0,xy=typeof clearTimeout=="function"?clearTimeout:void 0,i_=typeof Promise=="function"?Promise:void 0,yy=typeof queueMicrotask=="function"?queueMicrotask:typeof i_<"u"?function(t){return i_.resolve(null).then(t).catch(Sy)}:n_;function Sy(t){setTimeout(function(){throw t})}function La(t){return t==="head"}function a_(t,n){var a=n,o=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(o===0){t.removeChild(c),dr(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")Do(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Do(a);for(var f=a.firstChild;f;){var y=f.nextSibling,A=f.nodeName;f[es]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=y}}else a==="body"&&Do(t.ownerDocument.body);a=c}while(a);dr(n)}function s_(t,n){var a=t;t=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=o}while(a)}function kf(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":kf(a),Yr(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function My(t,n,a,o){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[es])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=pi(t.nextSibling),t===null)break}return null}function Ey(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=pi(t.nextSibling),t===null))return null;return t}function r_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=pi(t.nextSibling),t===null))return null;return t}function Xf(t){return t.data==="$?"||t.data==="$~"}function qf(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function by(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function pi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Wf=null;function o_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return pi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function l_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function c_(t,n,a){switch(n=Ql(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Do(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Yr(t)}var mi=new Map,u_=new Set;function Jl(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var aa=Q.d;Q.d={f:Ty,r:Ay,D:Ry,C:Cy,L:wy,m:Dy,X:Uy,S:Ny,M:Ly};function Ty(){var t=aa.f(),n=Gl();return t||n}function Ay(t){var n=W(t);n!==null&&n.tag===5&&n.type==="form"?Rm(n):aa.r(t)}var ur=typeof document>"u"?null:document;function f_(t,n,a){var o=ur;if(o&&typeof n=="string"&&n){var c=vn(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),u_.has(c)||(u_.add(c),t={rel:t,crossOrigin:a,href:n},o.querySelector(c)===null&&(n=o.createElement("link"),Rn(n,"link",t),X(n),o.head.appendChild(n)))}}function Ry(t){aa.D(t),f_("dns-prefetch",t,null)}function Cy(t,n){aa.C(t,n),f_("preconnect",t,n)}function wy(t,n,a){aa.L(t,n,a);var o=ur;if(o&&t&&n){var c='link[rel="preload"][as="'+vn(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+vn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+vn(a.imageSizes)+'"]')):c+='[href="'+vn(t)+'"]';var f=c;switch(n){case"style":f=fr(t);break;case"script":f=hr(t)}mi.has(f)||(t=_({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),mi.set(f,t),o.querySelector(c)!==null||n==="style"&&o.querySelector(No(f))||n==="script"&&o.querySelector(Uo(f))||(n=o.createElement("link"),Rn(n,"link",t),X(n),o.head.appendChild(n)))}}function Dy(t,n){aa.m(t,n);var a=ur;if(a&&t){var o=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+vn(o)+'"][href="'+vn(t)+'"]',f=c;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=hr(t)}if(!mi.has(f)&&(t=_({rel:"modulepreload",href:t},n),mi.set(f,t),a.querySelector(c)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Uo(f)))return}o=a.createElement("link"),Rn(o,"link",t),X(o),a.head.appendChild(o)}}}function Ny(t,n,a){aa.S(t,n,a);var o=ur;if(o&&t){var c=oe(o).hoistableStyles,f=fr(t);n=n||"default";var y=c.get(f);if(!y){var A={loading:0,preload:null};if(y=o.querySelector(No(f)))A.loading=5;else{t=_({rel:"stylesheet",href:t,"data-precedence":n},a),(a=mi.get(f))&&Yf(t,a);var H=y=o.createElement("link");X(H),Rn(H,"link",t),H._p=new Promise(function(ee,ue){H.onload=ee,H.onerror=ue}),H.addEventListener("load",function(){A.loading|=1}),H.addEventListener("error",function(){A.loading|=2}),A.loading|=4,$l(y,n,o)}y={type:"stylesheet",instance:y,count:1,state:A},c.set(f,y)}}}function Uy(t,n){aa.X(t,n);var a=ur;if(a&&t){var o=oe(a).hoistableScripts,c=hr(t),f=o.get(c);f||(f=a.querySelector(Uo(c)),f||(t=_({src:t,async:!0},n),(n=mi.get(c))&&Zf(t,n),f=a.createElement("script"),X(f),Rn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(c,f))}}function Ly(t,n){aa.M(t,n);var a=ur;if(a&&t){var o=oe(a).hoistableScripts,c=hr(t),f=o.get(c);f||(f=a.querySelector(Uo(c)),f||(t=_({src:t,async:!0,type:"module"},n),(n=mi.get(c))&&Zf(t,n),f=a.createElement("script"),X(f),Rn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(c,f))}}function h_(t,n,a,o){var c=(c=Ae.current)?Jl(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=fr(a.href),a=oe(c).hoistableStyles,o=a.get(n),o||(o={type:"style",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=fr(a.href);var f=oe(c).hoistableStyles,y=f.get(t);if(y||(c=c.ownerDocument||c,y={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,y),(f=c.querySelector(No(t)))&&!f._p&&(y.instance=f,y.state.loading=5),mi.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},mi.set(t,a),f||Oy(c,t,a,y.state))),n&&o===null)throw Error(s(528,""));return y}if(n&&o!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=hr(a),a=oe(c).hoistableScripts,o=a.get(n),o||(o={type:"script",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function fr(t){return'href="'+vn(t)+'"'}function No(t){return'link[rel="stylesheet"]['+t+"]"}function d_(t){return _({},t,{"data-precedence":t.precedence,precedence:null})}function Oy(t,n,a,o){t.querySelector('link[rel="preload"][as="style"]['+n+"]")?o.loading=1:(n=t.createElement("link"),o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2}),Rn(n,"link",a),X(n),t.head.appendChild(n))}function hr(t){return'[src="'+vn(t)+'"]'}function Uo(t){return"script[async]"+t}function p_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=t.querySelector('style[data-href~="'+vn(a.href)+'"]');if(o)return n.instance=o,X(o),o;var c=_({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),X(o),Rn(o,"style",c),$l(o,a.precedence,t),n.instance=o;case"stylesheet":c=fr(a.href);var f=t.querySelector(No(c));if(f)return n.state.loading|=4,n.instance=f,X(f),f;o=d_(a),(c=mi.get(c))&&Yf(o,c),f=(t.ownerDocument||t).createElement("link"),X(f);var y=f;return y._p=new Promise(function(A,H){y.onload=A,y.onerror=H}),Rn(f,"link",o),n.state.loading|=4,$l(f,a.precedence,t),n.instance=f;case"script":return f=hr(a.src),(c=t.querySelector(Uo(f)))?(n.instance=c,X(c),c):(o=a,(c=mi.get(f))&&(o=_({},a),Zf(o,c)),t=t.ownerDocument||t,c=t.createElement("script"),X(c),Rn(c,"link",o),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,$l(o,a.precedence,t));return n.instance}function $l(t,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=o.length?o[o.length-1]:null,f=c,y=0;y<o.length;y++){var A=o[y];if(A.dataset.precedence===n)f=A;else if(f!==c)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Yf(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Zf(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var ec=null;function m_(t,n,a){if(ec===null){var o=new Map,c=ec=new Map;c.set(a,o)}else c=ec,o=c.get(a),o||(o=new Map,c.set(a,o));if(o.has(t))return o;for(o.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var f=a[c];if(!(f[es]||f[Kt]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var y=f.getAttribute(n)||"";y=t+y;var A=o.get(y);A?A.push(f):o.set(y,[f])}}return o}function g_(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function Py(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function __(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function zy(t,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=fr(o.href),f=n.querySelector(No(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=tc.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,X(f);return}f=n.ownerDocument||n,o=d_(o),(c=mi.get(c))&&Yf(o,c),f=f.createElement("link"),X(f);var y=f;y._p=new Promise(function(A,H){y.onload=A,y.onerror=H}),Rn(f,"link",o),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=tc.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Kf=0;function Iy(t,n){return t.stylesheets&&t.count===0&&ic(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var o=setTimeout(function(){if(t.stylesheets&&ic(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&Kf===0&&(Kf=62500*_y());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&ic(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>Kf?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(o),clearTimeout(c)}}:null}function tc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)ic(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var nc=null;function ic(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,nc=new Map,n.forEach(By,t),nc=null,tc.call(t))}function By(t,n){if(!(n.state.loading&4)){var a=nc.get(t);if(a)var o=a.get(null);else{a=new Map,nc.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var y=c[f];(y.nodeName==="LINK"||y.getAttribute("media")!=="not all")&&(a.set(y.dataset.precedence,y),o=y)}o&&a.set(null,o)}c=n.instance,y=c.getAttribute("data-precedence"),f=a.get(y)||o,f===o&&a.set(null,c),a.set(y,c),this.count++,o=tc.bind(this),c.addEventListener("load",o),c.addEventListener("error",o),f?f.parentNode.insertBefore(c,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var Lo={$$typeof:U,Provider:null,Consumer:null,_currentValue:K,_currentValue2:K,_threadCount:0};function Fy(t,n,a,o,c,f,y,A,H){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Rt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Rt(0),this.hiddenUpdates=Rt(null),this.identifierPrefix=o,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=y,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=H,this.incompleteTransitions=new Map}function v_(t,n,a,o,c,f,y,A,H,ee,ue,me){return t=new Fy(t,n,a,y,H,ee,ue,me,A),n=1,f===!0&&(n|=24),f=$n(3,null,null,n),t.current=f,f.stateNode=t,n=Cu(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:o,isDehydrated:a,cache:n},Uu(f),t}function x_(t){return t?(t=Gs,t):Gs}function y_(t,n,a,o,c,f){c=x_(c),o.context===null?o.context=c:o.pendingContext=c,o=Ma(n),o.payload={element:a},f=f===void 0?null:f,f!==null&&(o.callback=f),a=Ea(t,o,n),a!==null&&(Wn(a,t,n),uo(a,t,n))}function S_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Qf(t,n){S_(t,n),(t=t.alternate)&&S_(t,n)}function M_(t){if(t.tag===13||t.tag===31){var n=as(t,67108864);n!==null&&Wn(n,t,67108864),Qf(t,67108864)}}function E_(t){if(t.tag===13||t.tag===31){var n=ai();n=Ja(n);var a=as(t,n);a!==null&&Wn(a,t,n),Qf(t,n)}}var ac=!0;function Hy(t,n,a,o){var c=F.T;F.T=null;var f=Q.p;try{Q.p=2,Jf(t,n,a,o)}finally{Q.p=f,F.T=c}}function jy(t,n,a,o){var c=F.T;F.T=null;var f=Q.p;try{Q.p=8,Jf(t,n,a,o)}finally{Q.p=f,F.T=c}}function Jf(t,n,a,o){if(ac){var c=$f(o);if(c===null)Bf(t,n,o,sc,a),T_(t,o);else if(Gy(c,t,n,a,o))o.stopPropagation();else if(T_(t,o),n&4&&-1<Vy.indexOf(t)){for(;c!==null;){var f=W(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var y=be(f.pendingLanes);if(y!==0){var A=f;for(A.pendingLanes|=2,A.entangledLanes|=2;y;){var H=1<<31-je(y);A.entanglements[1]|=H,y&=~H}Bi(f),(Ut&6)===0&&(jl=b()+500,Ro(0))}}break;case 31:case 13:A=as(f,2),A!==null&&Wn(A,f,2),Gl(),Qf(f,2)}if(f=$f(o),f===null&&Bf(t,n,o,sc,a),f===c)break;c=f}c!==null&&o.stopPropagation()}else Bf(t,n,o,null,a)}}function $f(t){return t=eu(t),eh(t)}var sc=null;function eh(t){if(sc=null,t=C(t),t!==null){var n=u(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=p(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return sc=t,null}function b_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ae()){case pe:return 2;case ve:return 8;case ce:case qe:return 32;case De:return 268435456;default:return 32}default:return 32}}var th=!1,Oa=null,Pa=null,za=null,Oo=new Map,Po=new Map,Ia=[],Vy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function T_(t,n){switch(t){case"focusin":case"focusout":Oa=null;break;case"dragenter":case"dragleave":Pa=null;break;case"mouseover":case"mouseout":za=null;break;case"pointerover":case"pointerout":Oo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Po.delete(n.pointerId)}}function zo(t,n,a,o,c,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:f,targetContainers:[c]},n!==null&&(n=W(n),n!==null&&M_(n)),t):(t.eventSystemFlags|=o,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function Gy(t,n,a,o,c){switch(n){case"focusin":return Oa=zo(Oa,t,n,a,o,c),!0;case"dragenter":return Pa=zo(Pa,t,n,a,o,c),!0;case"mouseover":return za=zo(za,t,n,a,o,c),!0;case"pointerover":var f=c.pointerId;return Oo.set(f,zo(Oo.get(f)||null,t,n,a,o,c)),!0;case"gotpointercapture":return f=c.pointerId,Po.set(f,zo(Po.get(f)||null,t,n,a,o,c)),!0}return!1}function A_(t){var n=C(t.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,$a(t.priority,function(){E_(a)});return}}else if(n===31){if(n=p(a),n!==null){t.blockedOn=n,$a(t.priority,function(){E_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function rc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=$f(t.nativeEvent);if(a===null){a=t.nativeEvent;var o=new a.constructor(a.type,a);$c=o,a.target.dispatchEvent(o),$c=null}else return n=W(a),n!==null&&M_(n),t.blockedOn=a,!1;n.shift()}return!0}function R_(t,n,a){rc(t)&&a.delete(n)}function ky(){th=!1,Oa!==null&&rc(Oa)&&(Oa=null),Pa!==null&&rc(Pa)&&(Pa=null),za!==null&&rc(za)&&(za=null),Oo.forEach(R_),Po.forEach(R_)}function oc(t,n){t.blockedOn===n&&(t.blockedOn=null,th||(th=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,ky)))}var lc=null;function C_(t){lc!==t&&(lc=t,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){lc===t&&(lc=null);for(var n=0;n<t.length;n+=3){var a=t[n],o=t[n+1],c=t[n+2];if(typeof o!="function"){if(eh(o||a)===null)continue;break}var f=W(a);f!==null&&(t.splice(n,3),n-=3,Ju(f,{pending:!0,data:c,method:a.method,action:o},o,c))}}))}function dr(t){function n(H){return oc(H,t)}Oa!==null&&oc(Oa,t),Pa!==null&&oc(Pa,t),za!==null&&oc(za,t),Oo.forEach(n),Po.forEach(n);for(var a=0;a<Ia.length;a++){var o=Ia[a];o.blockedOn===t&&(o.blockedOn=null)}for(;0<Ia.length&&(a=Ia[0],a.blockedOn===null);)A_(a),a.blockedOn===null&&Ia.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var c=a[o],f=a[o+1],y=c[Mn]||null;if(typeof f=="function")y||C_(a);else if(y){var A=null;if(f&&f.hasAttribute("formAction")){if(c=f,y=f[Mn]||null)A=y.formAction;else if(eh(c)!==null)continue}else A=y.action;typeof A=="function"?a[o+1]=A:(a.splice(o,3),o-=3),C_(a)}}}function w_(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(y){return c=y})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function nh(t){this._internalRoot=t}cc.prototype.render=nh.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,o=ai();y_(a,o,t,n,null,null)},cc.prototype.unmount=nh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;y_(t.current,2,null,t,null,null),Gl(),n[ji]=null}};function cc(t){this._internalRoot=t}cc.prototype.unstable_scheduleHydration=function(t){if(t){var n=qr();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Ia.length&&n!==0&&n<Ia[a].priority;a++);Ia.splice(a,0,t),a===0&&A_(t)}};var D_=e.version;if(D_!=="19.2.7")throw Error(s(527,D_,"19.2.7"));Q.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=g(n),t=t!==null?x(t):null,t=t===null?null:t.stateNode,t};var Xy={bundleType:0,version:"19.2.7",rendererPackageName:"react-dom",currentDispatcherRef:F,reconcilerVersion:"19.2.7"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var uc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!uc.isDisabled&&uc.supportsFiber)try{ye=uc.inject(Xy),we=uc}catch{}}return Bo.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,o="",c=Im,f=Bm,y=Fm;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(y=n.onRecoverableError)),n=v_(t,1,!1,null,null,a,o,null,c,f,y,w_),t[ji]=n.current,If(t),new nh(n)},Bo.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var o=!1,c="",f=Im,y=Bm,A=Fm,H=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(y=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(H=a.formState)),n=v_(t,1,!0,n,a??null,o,c,H,f,y,A,w_),n.context=x_(null),a=n.current,o=ai(),o=Ja(o),c=Ma(o),c.callback=null,Ea(a,c,o),a=o,n.current.lanes=a,Sn(n,a),Bi(n),t[ji]=n.current,If(t),new cc(n)},Bo.version="19.2.7",Bo}var H_;function tS(){if(H_)return sh.exports;H_=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),sh.exports=eS(),sh.exports}var nS=tS();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iS=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Q0=(...r)=>r.filter((e,i,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===i).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var aS={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sS=Te.forwardRef(({color:r="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:u,iconNode:d,...p},m)=>Te.createElement("svg",{ref:m,...aS,width:e,height:e,stroke:r,strokeWidth:s?Number(i)*24/Number(e):i,className:Q0("lucide",l),...p},[...d.map(([g,x])=>Te.createElement(g,x)),...Array.isArray(u)?u:[u]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ke=(r,e)=>{const i=Te.forwardRef(({className:s,...l},u)=>Te.createElement(sS,{ref:u,iconNode:e,className:Q0(`lucide-${iS(r)}`,s),...l}));return i.displayName=`${r}`,i};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J0=Ke("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rS=Ke("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $0=Ke("Box",[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oS=Ke("BrainCircuit",[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",key:"l5xja"}],["path",{d:"M9 13a4.5 4.5 0 0 0 3-4",key:"10igwf"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5",key:"105sqy"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396",key:"ql3yin"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516",key:"2e4loj"}],["path",{d:"M12 13h4",key:"1ku699"}],["path",{d:"M12 18h6a2 2 0 0 1 2 2v1",key:"105ag5"}],["path",{d:"M12 8h8",key:"1lhi5i"}],["path",{d:"M16 8V5a2 2 0 0 1 2-2",key:"u6izg6"}],["circle",{cx:"16",cy:"13",r:".5",key:"ry7gng"}],["circle",{cx:"18",cy:"3",r:".5",key:"1aiba7"}],["circle",{cx:"20",cy:"21",r:".5",key:"yhc1fs"}],["circle",{cx:"20",cy:"8",r:".5",key:"1e43v0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vh=Ke("Brain",[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",key:"l5xja"}],["path",{d:"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",key:"ep3f8r"}],["path",{d:"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4",key:"1p4c4q"}],["path",{d:"M17.599 6.5a3 3 0 0 0 .399-1.375",key:"tmeiqw"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5",key:"105sqy"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396",key:"ql3yin"}],["path",{d:"M19.938 10.5a4 4 0 0 1 .585.396",key:"1qfode"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516",key:"2e4loj"}],["path",{d:"M19.967 17.484A4 4 0 0 1 18 18",key:"159ez6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lS=Ke("ChartColumn",[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ws=Ke("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cS=Ke("CirclePlay",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polygon",{points:"10 8 16 12 10 16 10 8",key:"1cimsy"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ev=Ke("Clock3",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16.5 12",key:"1aq6pp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS=Ke("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fS=Ke("Cuboid",[["path",{d:"m21.12 6.4-6.05-4.06a2 2 0 0 0-2.17-.05L2.95 8.41a2 2 0 0 0-.95 1.7v5.82a2 2 0 0 0 .88 1.66l6.05 4.07a2 2 0 0 0 2.17.05l9.95-6.12a2 2 0 0 0 .95-1.7V8.06a2 2 0 0 0-.88-1.66Z",key:"1u2ovd"}],["path",{d:"M10 22v-8L2.25 9.15",key:"11pn4q"}],["path",{d:"m10 14 11.77-6.87",key:"1kt1wh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hc=Ke("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j_=Ke("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tv=Ke("Expand",[["path",{d:"m21 21-6-6m6 6v-4.8m0 4.8h-4.8",key:"1c15vz"}],["path",{d:"M3 16.2V21m0 0h4.8M3 21l6-6",key:"1fsnz2"}],["path",{d:"M21 7.8V3m0 0h-4.8M21 3l-6 6",key:"hawz9i"}],["path",{d:"M3 7.8V3m0 0h4.8M3 3l6 6",key:"u9ee12"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nv=Ke("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jc=Ke("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hS=Ke("FileArchive",[["path",{d:"M10 12v-1",key:"v7bkov"}],["path",{d:"M10 18v-2",key:"1cjy8d"}],["path",{d:"M10 7V6",key:"dljcrl"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M15.5 22H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v16a2 2 0 0 0 .274 1.01",key:"gkbcor"}],["circle",{cx:"10",cy:"20",r:"2",key:"1xzdoj"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dS=Ke("FileJson",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1",key:"1oajmo"}],["path",{d:"M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1",key:"mpwhp6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fa=Ke("FileScan",[["path",{d:"M20 10V7l-5-5H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h4",key:"1rdf37"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M16 14a2 2 0 0 0-2 2",key:"ceaadl"}],["path",{d:"M20 14a2 2 0 0 1 2 2",key:"1ny6zw"}],["path",{d:"M20 22a2 2 0 0 0 2-2",key:"1l9q4k"}],["path",{d:"M16 22a2 2 0 0 1-2-2",key:"1wqh5n"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS=Ke("FileSearch",[["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M4.268 21a2 2 0 0 0 1.727 1H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3",key:"ms7g94"}],["path",{d:"m9 18-1.5-1.5",key:"1j6qii"}],["circle",{cx:"5",cy:"14",r:"3",key:"ufru5t"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mS=Ke("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V_=Ke("FileUp",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M12 12v6",key:"3ahymv"}],["path",{d:"m15 15-3-3-3 3",key:"15xj92"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gS=Ke("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xc=Ke("Gauge",[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _S=Ke("HardDriveDownload",[["path",{d:"M12 2v8",key:"1q4o3n"}],["path",{d:"m16 6-4 4-4-4",key:"6wukr"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",key:"w68u3i"}],["path",{d:"M6 18h.01",key:"uhywen"}],["path",{d:"M10 18h.01",key:"h775k"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vS=Ke("History",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xS=Ke("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yS=Ke("KeyRound",[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qc=Ke("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ls=Ke("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iv=Ke("LockKeyhole",[["circle",{cx:"12",cy:"16",r:"1",key:"1au0dj"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2",key:"6s8ecr"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3",key:"1pqi11"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SS=Ke("LogIn",[["path",{d:"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4",key:"u53s6r"}],["polyline",{points:"10 17 15 12 10 7",key:"1ail0h"}],["line",{x1:"15",x2:"3",y1:"12",y2:"12",key:"v6grx8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MS=Ke("LogOut",[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ES=Ke("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Od=Ke("Microscope",[["path",{d:"M6 18h8",key:"1borvv"}],["path",{d:"M3 22h18",key:"8prr45"}],["path",{d:"M14 22a7 7 0 1 0 0-14h-1",key:"1jwaiy"}],["path",{d:"M9 14h2",key:"197e7h"}],["path",{d:"M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z",key:"1bmzmy"}],["path",{d:"M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3",key:"1drr47"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bS=Ke("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TS=Ke("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gh=Ke("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pd=Ke("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AS=Ke("Rotate3d",[["path",{d:"M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2",key:"10n0gc"}],["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814",key:"16shm9"}],["path",{d:"M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4",key:"1lxi77"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RS=Ke("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CS=Ke("Ruler",[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",key:"icamh8"}],["path",{d:"m14.5 12.5 2-2",key:"inckbg"}],["path",{d:"m11.5 9.5 2-2",key:"fmmyf7"}],["path",{d:"m8.5 6.5 2-2",key:"vc6u1g"}],["path",{d:"m17.5 15.5 2-2",key:"wo5hmg"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dr=Ke("ScanLine",[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}],["path",{d:"M7 12h10",key:"b7w52i"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wS=Ke("Scan",[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DS=Ke("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kh=Ke("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const av=Ke("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NS=Ke("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G_=Ke("SquareTerminal",[["path",{d:"m7 11 2-2-2-2",key:"1lz0vl"}],["path",{d:"M11 13h4",key:"1p7l4v"}],["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const US=Ke("Stethoscope",[["path",{d:"M11 2v2",key:"1539x4"}],["path",{d:"M5 2v2",key:"1yf1q8"}],["path",{d:"M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1",key:"rb5t3r"}],["path",{d:"M8 15a6 6 0 0 0 12 0v-3",key:"x18d4x"}],["circle",{cx:"20",cy:"10",r:"2",key:"ts1r5v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LS=Ke("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wa=Ke("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k_=Ke("UserCheck",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["polyline",{points:"16 11 18 13 22 9",key:"1pwet4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zd=Ke("UserCog",[["circle",{cx:"18",cy:"15",r:"3",key:"gjjjvw"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M10 15H6a4 4 0 0 0-4 4v2",key:"1nfge6"}],["path",{d:"m21.7 16.4-.9-.3",key:"12j9ji"}],["path",{d:"m15.2 13.9-.9-.3",key:"1fdjdi"}],["path",{d:"m16.6 18.7.3-.9",key:"heedtr"}],["path",{d:"m19.1 12.2.3-.9",key:"1af3ki"}],["path",{d:"m19.6 18.7-.4-1",key:"1x9vze"}],["path",{d:"m16.8 12.3-.4-1",key:"vqeiwj"}],["path",{d:"m14.3 16.6 1-.4",key:"1qlj63"}],["path",{d:"m20.7 13.8 1-.4",key:"1v5t8k"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X_=Ke("UserRoundCheck",[["path",{d:"M2 21a8 8 0 0 1 13.292-6",key:"bjp14o"}],["circle",{cx:"10",cy:"8",r:"5",key:"o932ke"}],["path",{d:"m16 19 2 2 4-4",key:"1b14m6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OS=Ke("UserRoundX",[["path",{d:"M2 21a8 8 0 0 1 11.873-7",key:"74fkxq"}],["circle",{cx:"10",cy:"8",r:"5",key:"o932ke"}],["path",{d:"m17 17 5 5",key:"p7ous7"}],["path",{d:"m22 17-5 5",key:"gqnmv0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PS=Ke("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);async function Cn(r,e){const i=await fetch(r,{...e,credentials:"include",headers:{...(e==null?void 0:e.body)instanceof FormData?{}:{"Content-Type":"application/json"},...(e==null?void 0:e.headers)??{}}});if(!i.ok){let s=`Request failed with status ${i.status}`;try{const l=await i.json();typeof l.detail=="string"&&(s=l.detail),Array.isArray(l.detail)&&(s=l.detail.map(u=>u.msg||"Invalid value").join("; "))}catch{}throw i.status===401&&!r.endsWith("/auth/login")&&window.dispatchEvent(new CustomEvent("neurovista:unauthorized")),new Error(s)}if(i.status!==204)return await i.json()}const en={login:(r,e)=>Cn("/api/auth/login",{method:"POST",body:JSON.stringify({email:r,password:e})}),me:()=>Cn("/api/auth/me"),logout:()=>Cn("/api/auth/logout",{method:"POST"}),model:()=>Cn("/api/model"),warmup:()=>Cn("/api/model/warmup",{method:"POST"}),cases:(r=100)=>Cn(`/api/cases?limit=${r}`),case:r=>Cn(`/api/cases/${r}`),createCase:r=>Cn("/api/cases",{method:"POST",body:r}),deleteCase:r=>Cn(`/api/cases/${r}`,{method:"DELETE"}),reviewCase:(r,e)=>Cn(`/api/cases/${r}/review`,{method:"POST",body:JSON.stringify(e)}),logs:(r=300)=>Cn(`/api/logs?limit=${r}`),audit:(r=300)=>Cn(`/api/admin/audit?limit=${r}`),users:()=>Cn("/api/admin/users"),createUser:r=>Cn("/api/admin/users",{method:"POST",body:JSON.stringify(r)}),updateUser:(r,e)=>Cn(`/api/admin/users/${r}`,{method:"PATCH",body:JSON.stringify(e)}),mesh:r=>Cn(`/api/cases/${r}/mesh`),volumeMetadata:(r,e="FLAIR")=>Cn(`/api/cases/${r}/volume/meta?modality=${e}`),volumeData:async r=>{const e=await fetch(r,{credentials:"include"});if(!e.ok)throw new Error(`Could not load volume texture (${e.status}).`);return e.arrayBuffer()},sliceUrl:(r,e,i,s,l="FLAIR",u=.48)=>`/api/cases/${r}/slice?plane=${e}&index=${i}&mode=${s}&modality=${l}&opacity=${u.toFixed(2)}`,artifactUrl:(r,e)=>`/api/cases/${r}/artifacts/${e}`},sv=Te.createContext(null);function zS({children:r}){const[e,i]=Te.useState(null),[s,l]=Te.useState(!1),u=Te.useCallback(async()=>{try{i(await en.me())}catch{i(null)}},[]);Te.useEffect(()=>{u().finally(()=>l(!0))},[u]),Te.useEffect(()=>{const g=()=>i(null);return window.addEventListener("neurovista:unauthorized",g),()=>window.removeEventListener("neurovista:unauthorized",g)},[]);const d=Te.useCallback(async(g,x)=>{const _=await en.login(g,x);i(_.user)},[]),p=Te.useCallback(async()=>{try{await en.logout()}finally{i(null)}},[]),m=Te.useMemo(()=>({user:e,ready:s,signIn:d,signOut:p,refreshUser:u}),[e,s,d,p,u]);return h.jsx(sv.Provider,{value:m,children:r})}function rv(){const r=Te.useContext(sv);if(!r)throw new Error("useAuth must be used inside AuthProvider.");return r}function IS({logs:r,audit:e,onRefresh:i}){return h.jsxs("div",{className:"page-stack",children:[h.jsxs("section",{className:"page-heading split-heading",children:[h.jsxs("div",{children:[h.jsxs("p",{className:"section-kicker",children:[h.jsx(Hc,{size:17})," Administrator only"]}),h.jsx("h2",{children:"Security and processing audit"}),h.jsx("p",{children:"Authentication, account administration, uploads, clinical reviews and inference events are traceable."})]}),h.jsxs("button",{className:"button secondary",onClick:i,children:[h.jsx(Pd,{size:17})," Refresh logs"]})]}),h.jsxs("section",{className:"panel log-panel",children:[h.jsx("div",{className:"panel-header log-section-heading",children:h.jsxs("div",{children:[h.jsxs("p",{className:"section-kicker",children:[h.jsx(av,{size:16})," Security audit"]}),h.jsx("h3",{children:"Account and access events"})]})}),e.length===0?h.jsxs("div",{className:"empty-state compact",children:[h.jsx(G_,{size:30}),h.jsx("strong",{children:"No security events"}),h.jsx("p",{children:"Sign-ins and account changes will appear here."})]}):h.jsx("div",{className:"log-list",children:e.map(s=>h.jsxs("div",{className:"log-row security-log-row",children:[h.jsx("span",{className:"log-dot"}),h.jsx("div",{className:"log-time",children:new Date(s.timestamp).toLocaleString()}),h.jsx("div",{className:"log-stage",children:s.action.replaceAll("."," ")}),h.jsx("div",{className:"log-case",children:s.user_email||"Anonymous"}),h.jsx("div",{className:"log-message",children:s.detail||"—"})]},`audit-${s.id}`))})]}),h.jsxs("section",{className:"panel log-panel",children:[h.jsx("div",{className:"panel-header log-section-heading",children:h.jsxs("div",{children:[h.jsxs("p",{className:"section-kicker",children:[h.jsx(Hc,{size:16})," Case processing"]}),h.jsx("h3",{children:"Inference and review events"})]})}),r.length===0?h.jsxs("div",{className:"empty-state",children:[h.jsx(G_,{size:34}),h.jsx("strong",{children:"No case events recorded"}),h.jsx("p",{children:"Logs appear after an MRI case is uploaded."})]}):h.jsx("div",{className:"log-list",children:r.map(s=>h.jsxs("div",{className:`log-row log-${s.level}`,children:[h.jsx("span",{className:"log-dot"}),h.jsx("div",{className:"log-time",children:new Date(s.timestamp).toLocaleString()}),h.jsx("div",{className:"log-stage",children:s.stage.replaceAll("_"," ")}),h.jsx("div",{className:"log-case",children:s.case_id}),h.jsx("div",{className:"log-message",children:s.message})]},s.id))})]})]})}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Id="177",Nr={ROTATE:0,DOLLY:1,PAN:2},Cr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},BS=0,q_=1,FS=2,ov=1,HS=2,ua=3,Ka=0,Fn=1,Di=2,Ya=0,Ur=1,W_=2,Y_=3,Z_=4,jS=5,bs=100,VS=101,GS=102,kS=103,XS=104,qS=200,WS=201,YS=202,ZS=203,Xh=204,qh=205,KS=206,QS=207,JS=208,$S=209,eM=210,tM=211,nM=212,iM=213,aM=214,Wh=0,Yh=1,Zh=2,Pr=3,Kh=4,Qh=5,Jh=6,$h=7,lv=0,sM=1,rM=2,Za=0,oM=1,lM=2,cM=3,uM=4,fM=5,hM=6,dM=7,cv=300,zr=301,Ir=302,ed=303,td=304,Wc=306,nd=1e3,As=1001,id=1002,oi=1003,pM=1004,fc=1005,vi=1006,ch=1007,Rs=1008,Li=1009,uv=1010,fv=1011,Yo=1012,Bd=1013,Ds=1014,ha=1015,Jo=1016,Fd=1017,Hd=1018,Zo=1020,hv=35902,dv=1021,pv=1022,Ui=1023,Ko=1026,Qo=1027,jd=1028,Vd=1029,mv=1030,Gd=1031,kd=1033,Lc=33776,Oc=33777,Pc=33778,zc=33779,ad=35840,sd=35841,rd=35842,od=35843,ld=36196,cd=37492,ud=37496,fd=37808,hd=37809,dd=37810,pd=37811,md=37812,gd=37813,_d=37814,vd=37815,xd=37816,yd=37817,Sd=37818,Md=37819,Ed=37820,bd=37821,Ic=36492,Td=36494,Ad=36495,gv=36283,Rd=36284,Cd=36285,wd=36286,mM=3200,gM=3201,_v=0,_M=1,qa="",Kn="srgb",Br="srgb-linear",Vc="linear",Gt="srgb",pr=7680,K_=519,vM=512,xM=513,yM=514,vv=515,SM=516,MM=517,EM=518,bM=519,Q_=35044,Dd="300 es",da=2e3,Gc=2001;class Os{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let u=0,d=l.length;u<d;u++)l[u].call(this,e);e.target=null}}}const Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bc=Math.PI/180,Nd=180/Math.PI;function $o(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Un[r&255]+Un[r>>8&255]+Un[r>>16&255]+Un[r>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[i&63|128]+Un[i>>8&255]+"-"+Un[i>>16&255]+Un[i>>24&255]+Un[s&255]+Un[s>>8&255]+Un[s>>16&255]+Un[s>>24&255]).toLowerCase()}function pt(r,e,i){return Math.max(e,Math.min(i,r))}function TM(r,e){return(r%e+e)%e}function uh(r,e,i){return(1-i)*r+i*e}function Fo(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Yn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const AM={DEG2RAD:Bc};class ut{constructor(e=0,i=0){ut.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=pt(this.x,e.x,i.x),this.y=pt(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=pt(this.x,e,i),this.y=pt(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(pt(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(pt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-e.x,d=this.y-e.y;return this.x=u*s-d*l+e.x,this.y=u*l+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ns{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,u,d,p){let m=s[l+0],g=s[l+1],x=s[l+2],_=s[l+3];const S=u[d+0],M=u[d+1],R=u[d+2],w=u[d+3];if(p===0){e[i+0]=m,e[i+1]=g,e[i+2]=x,e[i+3]=_;return}if(p===1){e[i+0]=S,e[i+1]=M,e[i+2]=R,e[i+3]=w;return}if(_!==w||m!==S||g!==M||x!==R){let E=1-p;const v=m*S+g*M+x*R+_*w,I=v>=0?1:-1,U=1-v*v;if(U>Number.EPSILON){const j=Math.sqrt(U),B=Math.atan2(j,v*I);E=Math.sin(E*B)/j,p=Math.sin(p*B)/j}const D=p*I;if(m=m*E+S*D,g=g*E+M*D,x=x*E+R*D,_=_*E+w*D,E===1-p){const j=1/Math.sqrt(m*m+g*g+x*x+_*_);m*=j,g*=j,x*=j,_*=j}}e[i]=m,e[i+1]=g,e[i+2]=x,e[i+3]=_}static multiplyQuaternionsFlat(e,i,s,l,u,d){const p=s[l],m=s[l+1],g=s[l+2],x=s[l+3],_=u[d],S=u[d+1],M=u[d+2],R=u[d+3];return e[i]=p*R+x*_+m*M-g*S,e[i+1]=m*R+x*S+g*_-p*M,e[i+2]=g*R+x*M+p*S-m*_,e[i+3]=x*R-p*_-m*S-g*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,u=e._z,d=e._order,p=Math.cos,m=Math.sin,g=p(s/2),x=p(l/2),_=p(u/2),S=m(s/2),M=m(l/2),R=m(u/2);switch(d){case"XYZ":this._x=S*x*_+g*M*R,this._y=g*M*_-S*x*R,this._z=g*x*R+S*M*_,this._w=g*x*_-S*M*R;break;case"YXZ":this._x=S*x*_+g*M*R,this._y=g*M*_-S*x*R,this._z=g*x*R-S*M*_,this._w=g*x*_+S*M*R;break;case"ZXY":this._x=S*x*_-g*M*R,this._y=g*M*_+S*x*R,this._z=g*x*R+S*M*_,this._w=g*x*_-S*M*R;break;case"ZYX":this._x=S*x*_-g*M*R,this._y=g*M*_+S*x*R,this._z=g*x*R-S*M*_,this._w=g*x*_+S*M*R;break;case"YZX":this._x=S*x*_+g*M*R,this._y=g*M*_+S*x*R,this._z=g*x*R-S*M*_,this._w=g*x*_-S*M*R;break;case"XZY":this._x=S*x*_-g*M*R,this._y=g*M*_-S*x*R,this._z=g*x*R+S*M*_,this._w=g*x*_+S*M*R;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],u=i[8],d=i[1],p=i[5],m=i[9],g=i[2],x=i[6],_=i[10],S=s+p+_;if(S>0){const M=.5/Math.sqrt(S+1);this._w=.25/M,this._x=(x-m)*M,this._y=(u-g)*M,this._z=(d-l)*M}else if(s>p&&s>_){const M=2*Math.sqrt(1+s-p-_);this._w=(x-m)/M,this._x=.25*M,this._y=(l+d)/M,this._z=(u+g)/M}else if(p>_){const M=2*Math.sqrt(1+p-s-_);this._w=(u-g)/M,this._x=(l+d)/M,this._y=.25*M,this._z=(m+x)/M}else{const M=2*Math.sqrt(1+_-s-p);this._w=(d-l)/M,this._x=(u+g)/M,this._y=(m+x)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,u=e._z,d=e._w,p=i._x,m=i._y,g=i._z,x=i._w;return this._x=s*x+d*p+l*g-u*m,this._y=l*x+d*m+u*p-s*g,this._z=u*x+d*g+s*m-l*p,this._w=d*x-s*p-l*m-u*g,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,u=this._z,d=this._w;let p=d*e._w+s*e._x+l*e._y+u*e._z;if(p<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,p=-p):this.copy(e),p>=1)return this._w=d,this._x=s,this._y=l,this._z=u,this;const m=1-p*p;if(m<=Number.EPSILON){const M=1-i;return this._w=M*d+i*this._w,this._x=M*s+i*this._x,this._y=M*l+i*this._y,this._z=M*u+i*this._z,this.normalize(),this}const g=Math.sqrt(m),x=Math.atan2(g,p),_=Math.sin((1-i)*x)/g,S=Math.sin(i*x)/g;return this._w=d*_+this._w*S,this._x=s*_+this._x*S,this._y=l*_+this._y*S,this._z=u*_+this._z*S,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(i),u*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class te{constructor(e=0,i=0,s=0){te.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(J_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(J_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=e.elements,d=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*d,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*d,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*d,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,u=e.x,d=e.y,p=e.z,m=e.w,g=2*(d*l-p*s),x=2*(p*i-u*l),_=2*(u*s-d*i);return this.x=i+m*g+d*_-p*x,this.y=s+m*x+p*g-u*_,this.z=l+m*_+u*x-d*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=pt(this.x,e.x,i.x),this.y=pt(this.y,e.y,i.y),this.z=pt(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=pt(this.x,e,i),this.y=pt(this.y,e,i),this.z=pt(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(pt(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,u=e.z,d=i.x,p=i.y,m=i.z;return this.x=l*m-u*p,this.y=u*d-s*m,this.z=s*p-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return fh.copy(this).projectOnVector(e),this.sub(fh)}reflect(e){return this.sub(fh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(pt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fh=new te,J_=new Ns;class ht{constructor(e,i,s,l,u,d,p,m,g){ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,d,p,m,g)}set(e,i,s,l,u,d,p,m,g){const x=this.elements;return x[0]=e,x[1]=l,x[2]=p,x[3]=i,x[4]=u,x[5]=m,x[6]=s,x[7]=d,x[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,d=s[0],p=s[3],m=s[6],g=s[1],x=s[4],_=s[7],S=s[2],M=s[5],R=s[8],w=l[0],E=l[3],v=l[6],I=l[1],U=l[4],D=l[7],j=l[2],B=l[5],O=l[8];return u[0]=d*w+p*I+m*j,u[3]=d*E+p*U+m*B,u[6]=d*v+p*D+m*O,u[1]=g*w+x*I+_*j,u[4]=g*E+x*U+_*B,u[7]=g*v+x*D+_*O,u[2]=S*w+M*I+R*j,u[5]=S*E+M*U+R*B,u[8]=S*v+M*D+R*O,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],p=e[5],m=e[6],g=e[7],x=e[8];return i*d*x-i*p*g-s*u*x+s*p*m+l*u*g-l*d*m}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],p=e[5],m=e[6],g=e[7],x=e[8],_=x*d-p*g,S=p*m-x*u,M=g*u-d*m,R=i*_+s*S+l*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/R;return e[0]=_*w,e[1]=(l*g-x*s)*w,e[2]=(p*s-l*d)*w,e[3]=S*w,e[4]=(x*i-l*m)*w,e[5]=(l*u-p*i)*w,e[6]=M*w,e[7]=(s*m-g*i)*w,e[8]=(d*i-s*u)*w,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,u,d,p){const m=Math.cos(u),g=Math.sin(u);return this.set(s*m,s*g,-s*(m*d+g*p)+d+e,-l*g,l*m,-l*(-g*d+m*p)+p+i,0,0,1),this}scale(e,i){return this.premultiply(hh.makeScale(e,i)),this}rotate(e){return this.premultiply(hh.makeRotation(-e)),this}translate(e,i){return this.premultiply(hh.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const hh=new ht;function xv(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function kc(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function RM(){const r=kc("canvas");return r.style.display="block",r}const $_={};function Lr(r){r in $_||($_[r]=!0,console.warn(r))}function CM(r,e,i){return new Promise(function(s,l){function u(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:l();break;case r.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}function wM(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function DM(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const e0=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),t0=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function NM(){const r={enabled:!0,workingColorSpace:Br,spaces:{},convert:function(l,u,d){return this.enabled===!1||u===d||!u||!d||(this.spaces[u].transfer===Gt&&(l.r=pa(l.r),l.g=pa(l.g),l.b=pa(l.b)),this.spaces[u].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Gt&&(l.r=Or(l.r),l.g=Or(l.g),l.b=Or(l.b))),l},workingToColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},colorSpaceToWorking:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===qa?Vc:this.spaces[l].transfer},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,d){return l.copy(this.spaces[u].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,u){return Lr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(l,u)},toWorkingColorSpace:function(l,u){return Lr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(l,u)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return r.define({[Br]:{primaries:e,whitePoint:s,transfer:Vc,toXYZ:e0,fromXYZ:t0,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Kn},outputColorSpaceConfig:{drawingBufferColorSpace:Kn}},[Kn]:{primaries:e,whitePoint:s,transfer:Gt,toXYZ:e0,fromXYZ:t0,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Kn}}}),r}const Nt=NM();function pa(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Or(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let mr;class UM{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{mr===void 0&&(mr=kc("canvas")),mr.width=e.width,mr.height=e.height;const l=mr.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=mr}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=kc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),u=l.data;for(let d=0;d<u.length;d++)u[d]=pa(u[d]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(pa(i[s]/255)*255):i[s]=pa(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let LM=0;class Xd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:LM++}),this.uuid=$o(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let d=0,p=l.length;d<p;d++)l[d].isDataTexture?u.push(dh(l[d].image)):u.push(dh(l[d]))}else u=dh(l);s.url=u}return i||(e.images[this.uuid]=s),s}}function dh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?UM.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let OM=0;const ph=new te;class Qn extends Os{constructor(e=Qn.DEFAULT_IMAGE,i=Qn.DEFAULT_MAPPING,s=As,l=As,u=vi,d=Rs,p=Ui,m=Li,g=Qn.DEFAULT_ANISOTROPY,x=qa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:OM++}),this.uuid=$o(),this.name="",this.source=new Xd(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=d,this.anisotropy=g,this.format=p,this.internalFormat=null,this.type=m,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ph).x}get height(){return this.source.getSize(ph).y}get depth(){return this.source.getSize(ph).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nd:e.x=e.x-Math.floor(e.x);break;case As:e.x=e.x<0?0:1;break;case id:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nd:e.y=e.y-Math.floor(e.y);break;case As:e.y=e.y<0?0:1;break;case id:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=cv;Qn.DEFAULT_ANISOTROPY=1;class tn{constructor(e=0,i=0,s=0,l=1){tn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=this.w,d=e.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*u,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*u,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*u,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,u;const m=e.elements,g=m[0],x=m[4],_=m[8],S=m[1],M=m[5],R=m[9],w=m[2],E=m[6],v=m[10];if(Math.abs(x-S)<.01&&Math.abs(_-w)<.01&&Math.abs(R-E)<.01){if(Math.abs(x+S)<.1&&Math.abs(_+w)<.1&&Math.abs(R+E)<.1&&Math.abs(g+M+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const U=(g+1)/2,D=(M+1)/2,j=(v+1)/2,B=(x+S)/4,O=(_+w)/4,q=(R+E)/4;return U>D&&U>j?U<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(U),l=B/s,u=O/s):D>j?D<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(D),s=B/l,u=q/l):j<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(j),s=O/u,l=q/u),this.set(s,l,u,i),this}let I=Math.sqrt((E-R)*(E-R)+(_-w)*(_-w)+(S-x)*(S-x));return Math.abs(I)<.001&&(I=1),this.x=(E-R)/I,this.y=(_-w)/I,this.z=(S-x)/I,this.w=Math.acos((g+M+v-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=pt(this.x,e.x,i.x),this.y=pt(this.y,e.y,i.y),this.z=pt(this.z,e.z,i.z),this.w=pt(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=pt(this.x,e,i),this.y=pt(this.y,e,i),this.z=pt(this.z,e,i),this.w=pt(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(pt(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class PM extends Os{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new tn(0,0,e,i),this.scissorTest=!1,this.viewport=new tn(0,0,e,i);const l={width:e,height:i,depth:s.depth},u=new Qn(l);this.textures=[];const d=s.count;for(let p=0;p<d;p++)this.textures[p]=u.clone(),this.textures[p].isRenderTargetTexture=!0,this.textures[p].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(e={}){const i={minFilter:vi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isArrayTexture=this.textures[l].image.depth>1;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Xd(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Us extends PM{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class yv extends Qn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=oi,this.minFilter=oi,this.wrapR=As,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Sv extends Qn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=oi,this.minFilter=oi,this.wrapR=As,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jr{constructor(e=new te(1/0,1/0,1/0),i=new te(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Ri.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Ri.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Ri.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&e.isInstancedMesh!==!0)for(let d=0,p=u.count;d<p;d++)e.isMesh===!0?e.getVertexPosition(d,Ri):Ri.fromBufferAttribute(u,d),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),hc.copy(s.boundingBox)),hc.applyMatrix4(e.matrixWorld),this.union(hc)}const l=e.children;for(let u=0,d=l.length;u<d;u++)this.expandByObject(l[u],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ho),dc.subVectors(this.max,Ho),gr.subVectors(e.a,Ho),_r.subVectors(e.b,Ho),vr.subVectors(e.c,Ho),Fa.subVectors(_r,gr),Ha.subVectors(vr,_r),_s.subVectors(gr,vr);let i=[0,-Fa.z,Fa.y,0,-Ha.z,Ha.y,0,-_s.z,_s.y,Fa.z,0,-Fa.x,Ha.z,0,-Ha.x,_s.z,0,-_s.x,-Fa.y,Fa.x,0,-Ha.y,Ha.x,0,-_s.y,_s.x,0];return!mh(i,gr,_r,vr,dc)||(i=[1,0,0,0,1,0,0,0,1],!mh(i,gr,_r,vr,dc))?!1:(pc.crossVectors(Fa,Ha),i=[pc.x,pc.y,pc.z],mh(i,gr,_r,vr,dc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const sa=[new te,new te,new te,new te,new te,new te,new te,new te],Ri=new te,hc=new jr,gr=new te,_r=new te,vr=new te,Fa=new te,Ha=new te,_s=new te,Ho=new te,dc=new te,pc=new te,vs=new te;function mh(r,e,i,s,l){for(let u=0,d=r.length-3;u<=d;u+=3){vs.fromArray(r,u);const p=l.x*Math.abs(vs.x)+l.y*Math.abs(vs.y)+l.z*Math.abs(vs.z),m=e.dot(vs),g=i.dot(vs),x=s.dot(vs);if(Math.max(-Math.max(m,g,x),Math.min(m,g,x))>p)return!1}return!0}const zM=new jr,jo=new te,gh=new te;class qd{constructor(e=new te,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):zM.setFromPoints(e).getCenter(s);let l=0;for(let u=0,d=e.length;u<d;u++)l=Math.max(l,s.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jo.subVectors(e,this.center);const i=jo.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(jo,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jo.copy(e.center).add(gh)),this.expandByPoint(jo.copy(e.center).sub(gh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ra=new te,_h=new te,mc=new te,ja=new te,vh=new te,gc=new te,xh=new te;class Mv{constructor(e=new te,i=new te(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ra)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ra.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ra.copy(this.origin).addScaledVector(this.direction,i),ra.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){_h.copy(e).add(i).multiplyScalar(.5),mc.copy(i).sub(e).normalize(),ja.copy(this.origin).sub(_h);const u=e.distanceTo(i)*.5,d=-this.direction.dot(mc),p=ja.dot(this.direction),m=-ja.dot(mc),g=ja.lengthSq(),x=Math.abs(1-d*d);let _,S,M,R;if(x>0)if(_=d*m-p,S=d*p-m,R=u*x,_>=0)if(S>=-R)if(S<=R){const w=1/x;_*=w,S*=w,M=_*(_+d*S+2*p)+S*(d*_+S+2*m)+g}else S=u,_=Math.max(0,-(d*S+p)),M=-_*_+S*(S+2*m)+g;else S=-u,_=Math.max(0,-(d*S+p)),M=-_*_+S*(S+2*m)+g;else S<=-R?(_=Math.max(0,-(-d*u+p)),S=_>0?-u:Math.min(Math.max(-u,-m),u),M=-_*_+S*(S+2*m)+g):S<=R?(_=0,S=Math.min(Math.max(-u,-m),u),M=S*(S+2*m)+g):(_=Math.max(0,-(d*u+p)),S=_>0?u:Math.min(Math.max(-u,-m),u),M=-_*_+S*(S+2*m)+g);else S=d>0?-u:u,_=Math.max(0,-(d*S+p)),M=-_*_+S*(S+2*m)+g;return s&&s.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(_h).addScaledVector(mc,S),M}intersectSphere(e,i){ra.subVectors(e.center,this.origin);const s=ra.dot(this.direction),l=ra.dot(ra)-s*s,u=e.radius*e.radius;if(l>u)return null;const d=Math.sqrt(u-l),p=s-d,m=s+d;return m<0?null:p<0?this.at(m,i):this.at(p,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,u,d,p,m;const g=1/this.direction.x,x=1/this.direction.y,_=1/this.direction.z,S=this.origin;return g>=0?(s=(e.min.x-S.x)*g,l=(e.max.x-S.x)*g):(s=(e.max.x-S.x)*g,l=(e.min.x-S.x)*g),x>=0?(u=(e.min.y-S.y)*x,d=(e.max.y-S.y)*x):(u=(e.max.y-S.y)*x,d=(e.min.y-S.y)*x),s>d||u>l||((u>s||isNaN(s))&&(s=u),(d<l||isNaN(l))&&(l=d),_>=0?(p=(e.min.z-S.z)*_,m=(e.max.z-S.z)*_):(p=(e.max.z-S.z)*_,m=(e.min.z-S.z)*_),s>m||p>l)||((p>s||s!==s)&&(s=p),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,ra)!==null}intersectTriangle(e,i,s,l,u){vh.subVectors(i,e),gc.subVectors(s,e),xh.crossVectors(vh,gc);let d=this.direction.dot(xh),p;if(d>0){if(l)return null;p=1}else if(d<0)p=-1,d=-d;else return null;ja.subVectors(this.origin,e);const m=p*this.direction.dot(gc.crossVectors(ja,gc));if(m<0)return null;const g=p*this.direction.dot(vh.cross(ja));if(g<0||m+g>d)return null;const x=-p*ja.dot(xh);return x<0?null:this.at(x/d,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nn{constructor(e,i,s,l,u,d,p,m,g,x,_,S,M,R,w,E){nn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,d,p,m,g,x,_,S,M,R,w,E)}set(e,i,s,l,u,d,p,m,g,x,_,S,M,R,w,E){const v=this.elements;return v[0]=e,v[4]=i,v[8]=s,v[12]=l,v[1]=u,v[5]=d,v[9]=p,v[13]=m,v[2]=g,v[6]=x,v[10]=_,v[14]=S,v[3]=M,v[7]=R,v[11]=w,v[15]=E,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nn().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/xr.setFromMatrixColumn(e,0).length(),u=1/xr.setFromMatrixColumn(e,1).length(),d=1/xr.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,u=e.z,d=Math.cos(s),p=Math.sin(s),m=Math.cos(l),g=Math.sin(l),x=Math.cos(u),_=Math.sin(u);if(e.order==="XYZ"){const S=d*x,M=d*_,R=p*x,w=p*_;i[0]=m*x,i[4]=-m*_,i[8]=g,i[1]=M+R*g,i[5]=S-w*g,i[9]=-p*m,i[2]=w-S*g,i[6]=R+M*g,i[10]=d*m}else if(e.order==="YXZ"){const S=m*x,M=m*_,R=g*x,w=g*_;i[0]=S+w*p,i[4]=R*p-M,i[8]=d*g,i[1]=d*_,i[5]=d*x,i[9]=-p,i[2]=M*p-R,i[6]=w+S*p,i[10]=d*m}else if(e.order==="ZXY"){const S=m*x,M=m*_,R=g*x,w=g*_;i[0]=S-w*p,i[4]=-d*_,i[8]=R+M*p,i[1]=M+R*p,i[5]=d*x,i[9]=w-S*p,i[2]=-d*g,i[6]=p,i[10]=d*m}else if(e.order==="ZYX"){const S=d*x,M=d*_,R=p*x,w=p*_;i[0]=m*x,i[4]=R*g-M,i[8]=S*g+w,i[1]=m*_,i[5]=w*g+S,i[9]=M*g-R,i[2]=-g,i[6]=p*m,i[10]=d*m}else if(e.order==="YZX"){const S=d*m,M=d*g,R=p*m,w=p*g;i[0]=m*x,i[4]=w-S*_,i[8]=R*_+M,i[1]=_,i[5]=d*x,i[9]=-p*x,i[2]=-g*x,i[6]=M*_+R,i[10]=S-w*_}else if(e.order==="XZY"){const S=d*m,M=d*g,R=p*m,w=p*g;i[0]=m*x,i[4]=-_,i[8]=g*x,i[1]=S*_+w,i[5]=d*x,i[9]=M*_-R,i[2]=R*_-M,i[6]=p*x,i[10]=w*_+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(IM,e,BM)}lookAt(e,i,s){const l=this.elements;return si.subVectors(e,i),si.lengthSq()===0&&(si.z=1),si.normalize(),Va.crossVectors(s,si),Va.lengthSq()===0&&(Math.abs(s.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Va.crossVectors(s,si)),Va.normalize(),_c.crossVectors(si,Va),l[0]=Va.x,l[4]=_c.x,l[8]=si.x,l[1]=Va.y,l[5]=_c.y,l[9]=si.y,l[2]=Va.z,l[6]=_c.z,l[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,d=s[0],p=s[4],m=s[8],g=s[12],x=s[1],_=s[5],S=s[9],M=s[13],R=s[2],w=s[6],E=s[10],v=s[14],I=s[3],U=s[7],D=s[11],j=s[15],B=l[0],O=l[4],q=l[8],N=l[12],T=l[1],P=l[5],J=l[9],ne=l[13],he=l[2],ge=l[6],F=l[10],Q=l[14],K=l[3],Se=l[7],Re=l[11],L=l[15];return u[0]=d*B+p*T+m*he+g*K,u[4]=d*O+p*P+m*ge+g*Se,u[8]=d*q+p*J+m*F+g*Re,u[12]=d*N+p*ne+m*Q+g*L,u[1]=x*B+_*T+S*he+M*K,u[5]=x*O+_*P+S*ge+M*Se,u[9]=x*q+_*J+S*F+M*Re,u[13]=x*N+_*ne+S*Q+M*L,u[2]=R*B+w*T+E*he+v*K,u[6]=R*O+w*P+E*ge+v*Se,u[10]=R*q+w*J+E*F+v*Re,u[14]=R*N+w*ne+E*Q+v*L,u[3]=I*B+U*T+D*he+j*K,u[7]=I*O+U*P+D*ge+j*Se,u[11]=I*q+U*J+D*F+j*Re,u[15]=I*N+U*ne+D*Q+j*L,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[12],d=e[1],p=e[5],m=e[9],g=e[13],x=e[2],_=e[6],S=e[10],M=e[14],R=e[3],w=e[7],E=e[11],v=e[15];return R*(+u*m*_-l*g*_-u*p*S+s*g*S+l*p*M-s*m*M)+w*(+i*m*M-i*g*S+u*d*S-l*d*M+l*g*x-u*m*x)+E*(+i*g*_-i*p*M-u*d*_+s*d*M+u*p*x-s*g*x)+v*(-l*p*x-i*m*_+i*p*S+l*d*_-s*d*S+s*m*x)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],p=e[5],m=e[6],g=e[7],x=e[8],_=e[9],S=e[10],M=e[11],R=e[12],w=e[13],E=e[14],v=e[15],I=_*E*g-w*S*g+w*m*M-p*E*M-_*m*v+p*S*v,U=R*S*g-x*E*g-R*m*M+d*E*M+x*m*v-d*S*v,D=x*w*g-R*_*g+R*p*M-d*w*M-x*p*v+d*_*v,j=R*_*m-x*w*m-R*p*S+d*w*S+x*p*E-d*_*E,B=i*I+s*U+l*D+u*j;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/B;return e[0]=I*O,e[1]=(w*S*u-_*E*u-w*l*M+s*E*M+_*l*v-s*S*v)*O,e[2]=(p*E*u-w*m*u+w*l*g-s*E*g-p*l*v+s*m*v)*O,e[3]=(_*m*u-p*S*u-_*l*g+s*S*g+p*l*M-s*m*M)*O,e[4]=U*O,e[5]=(x*E*u-R*S*u+R*l*M-i*E*M-x*l*v+i*S*v)*O,e[6]=(R*m*u-d*E*u-R*l*g+i*E*g+d*l*v-i*m*v)*O,e[7]=(d*S*u-x*m*u+x*l*g-i*S*g-d*l*M+i*m*M)*O,e[8]=D*O,e[9]=(R*_*u-x*w*u-R*s*M+i*w*M+x*s*v-i*_*v)*O,e[10]=(d*w*u-R*p*u+R*s*g-i*w*g-d*s*v+i*p*v)*O,e[11]=(x*p*u-d*_*u-x*s*g+i*_*g+d*s*M-i*p*M)*O,e[12]=j*O,e[13]=(x*w*l-R*_*l+R*s*S-i*w*S-x*s*E+i*_*E)*O,e[14]=(R*p*l-d*w*l-R*s*m+i*w*m+d*s*E-i*p*E)*O,e[15]=(d*_*l-x*p*l+x*s*m-i*_*m-d*s*S+i*p*S)*O,this}scale(e){const i=this.elements,s=e.x,l=e.y,u=e.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,d=e.x,p=e.y,m=e.z,g=u*d,x=u*p;return this.set(g*d+s,g*p-l*m,g*m+l*p,0,g*p+l*m,x*p+s,x*m-l*d,0,g*m-l*p,x*m+l*d,u*m*m+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,u,d){return this.set(1,s,u,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,u=i._x,d=i._y,p=i._z,m=i._w,g=u+u,x=d+d,_=p+p,S=u*g,M=u*x,R=u*_,w=d*x,E=d*_,v=p*_,I=m*g,U=m*x,D=m*_,j=s.x,B=s.y,O=s.z;return l[0]=(1-(w+v))*j,l[1]=(M+D)*j,l[2]=(R-U)*j,l[3]=0,l[4]=(M-D)*B,l[5]=(1-(S+v))*B,l[6]=(E+I)*B,l[7]=0,l[8]=(R+U)*O,l[9]=(E-I)*O,l[10]=(1-(S+w))*O,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let u=xr.set(l[0],l[1],l[2]).length();const d=xr.set(l[4],l[5],l[6]).length(),p=xr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(u=-u),e.x=l[12],e.y=l[13],e.z=l[14],Ci.copy(this);const g=1/u,x=1/d,_=1/p;return Ci.elements[0]*=g,Ci.elements[1]*=g,Ci.elements[2]*=g,Ci.elements[4]*=x,Ci.elements[5]*=x,Ci.elements[6]*=x,Ci.elements[8]*=_,Ci.elements[9]*=_,Ci.elements[10]*=_,i.setFromRotationMatrix(Ci),s.x=u,s.y=d,s.z=p,this}makePerspective(e,i,s,l,u,d,p=da){const m=this.elements,g=2*u/(i-e),x=2*u/(s-l),_=(i+e)/(i-e),S=(s+l)/(s-l);let M,R;if(p===da)M=-(d+u)/(d-u),R=-2*d*u/(d-u);else if(p===Gc)M=-d/(d-u),R=-d*u/(d-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+p);return m[0]=g,m[4]=0,m[8]=_,m[12]=0,m[1]=0,m[5]=x,m[9]=S,m[13]=0,m[2]=0,m[6]=0,m[10]=M,m[14]=R,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,s,l,u,d,p=da){const m=this.elements,g=1/(i-e),x=1/(s-l),_=1/(d-u),S=(i+e)*g,M=(s+l)*x;let R,w;if(p===da)R=(d+u)*_,w=-2*_;else if(p===Gc)R=u*_,w=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+p);return m[0]=2*g,m[4]=0,m[8]=0,m[12]=-S,m[1]=0,m[5]=2*x,m[9]=0,m[13]=-M,m[2]=0,m[6]=0,m[10]=w,m[14]=-R,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const xr=new te,Ci=new nn,IM=new te(0,0,0),BM=new te(1,1,1),Va=new te,_c=new te,si=new te,n0=new nn,i0=new Ns;class Hi{constructor(e=0,i=0,s=0,l=Hi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,u=l[0],d=l[4],p=l[8],m=l[1],g=l[5],x=l[9],_=l[2],S=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(pt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-x,M),this._z=Math.atan2(-d,u)):(this._x=Math.atan2(S,g),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(p,M),this._z=Math.atan2(m,g)):(this._y=Math.atan2(-_,u),this._z=0);break;case"ZXY":this._x=Math.asin(pt(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-_,M),this._z=Math.atan2(-d,g)):(this._y=0,this._z=Math.atan2(m,u));break;case"ZYX":this._y=Math.asin(-pt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(S,M),this._z=Math.atan2(m,u)):(this._x=0,this._z=Math.atan2(-d,g));break;case"YZX":this._z=Math.asin(pt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-x,g),this._y=Math.atan2(-_,u)):(this._x=0,this._y=Math.atan2(p,M));break;case"XZY":this._z=Math.asin(-pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(S,g),this._y=Math.atan2(p,u)):(this._x=Math.atan2(-x,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return n0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(n0,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return i0.setFromEuler(this),this.setFromQuaternion(i0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hi.DEFAULT_ORDER="XYZ";class Ev{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let FM=0;const a0=new te,yr=new Ns,oa=new nn,vc=new te,Vo=new te,HM=new te,jM=new Ns,s0=new te(1,0,0),r0=new te(0,1,0),o0=new te(0,0,1),l0={type:"added"},VM={type:"removed"},Sr={type:"childadded",child:null},yh={type:"childremoved",child:null};class wn extends Os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:FM++}),this.uuid=$o(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wn.DEFAULT_UP.clone();const e=new te,i=new Hi,s=new Ns,l=new te(1,1,1);function u(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new nn},normalMatrix:{value:new ht}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=wn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ev,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return yr.setFromAxisAngle(e,i),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,i){return yr.setFromAxisAngle(e,i),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(s0,e)}rotateY(e){return this.rotateOnAxis(r0,e)}rotateZ(e){return this.rotateOnAxis(o0,e)}translateOnAxis(e,i){return a0.copy(e).applyQuaternion(this.quaternion),this.position.add(a0.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(s0,e)}translateY(e){return this.translateOnAxis(r0,e)}translateZ(e){return this.translateOnAxis(o0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oa.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?vc.copy(e):vc.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oa.lookAt(Vo,vc,this.up):oa.lookAt(vc,Vo,this.up),this.quaternion.setFromRotationMatrix(oa),l&&(oa.extractRotation(l.matrixWorld),yr.setFromRotationMatrix(oa),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(l0),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(VM),yh.child=e,this.dispatchEvent(yh),yh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oa.multiply(e.parent.matrixWorld)),e.applyMatrix4(oa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(l0),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,e,HM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,jM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(p=>({...p,boundingBox:p.boundingBox?p.boundingBox.toJSON():void 0,boundingSphere:p.boundingSphere?p.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(p=>({...p})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function u(p,m){return p[m.uuid]===void 0&&(p[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const p=this.geometry.parameters;if(p!==void 0&&p.shapes!==void 0){const m=p.shapes;if(Array.isArray(m))for(let g=0,x=m.length;g<x;g++){const _=m[g];u(e.shapes,_)}else u(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const p=[];for(let m=0,g=this.material.length;m<g;m++)p.push(u(e.materials,this.material[m]));l.material=p}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let p=0;p<this.children.length;p++)l.children.push(this.children[p].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let p=0;p<this.animations.length;p++){const m=this.animations[p];l.animations.push(u(e.animations,m))}}if(i){const p=d(e.geometries),m=d(e.materials),g=d(e.textures),x=d(e.images),_=d(e.shapes),S=d(e.skeletons),M=d(e.animations),R=d(e.nodes);p.length>0&&(s.geometries=p),m.length>0&&(s.materials=m),g.length>0&&(s.textures=g),x.length>0&&(s.images=x),_.length>0&&(s.shapes=_),S.length>0&&(s.skeletons=S),M.length>0&&(s.animations=M),R.length>0&&(s.nodes=R)}return s.object=l,s;function d(p){const m=[];for(const g in p){const x=p[g];delete x.metadata,m.push(x)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}wn.DEFAULT_UP=new te(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wi=new te,la=new te,Sh=new te,ca=new te,Mr=new te,Er=new te,c0=new te,Mh=new te,Eh=new te,bh=new te,Th=new tn,Ah=new tn,Rh=new tn;class Ni{constructor(e=new te,i=new te,s=new te){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),wi.subVectors(e,i),l.cross(wi);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,i,s,l,u){wi.subVectors(l,i),la.subVectors(s,i),Sh.subVectors(e,i);const d=wi.dot(wi),p=wi.dot(la),m=wi.dot(Sh),g=la.dot(la),x=la.dot(Sh),_=d*g-p*p;if(_===0)return u.set(0,0,0),null;const S=1/_,M=(g*m-p*x)*S,R=(d*x-p*m)*S;return u.set(1-M-R,R,M)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,ca)===null?!1:ca.x>=0&&ca.y>=0&&ca.x+ca.y<=1}static getInterpolation(e,i,s,l,u,d,p,m){return this.getBarycoord(e,i,s,l,ca)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(u,ca.x),m.addScaledVector(d,ca.y),m.addScaledVector(p,ca.z),m)}static getInterpolatedAttribute(e,i,s,l,u,d){return Th.setScalar(0),Ah.setScalar(0),Rh.setScalar(0),Th.fromBufferAttribute(e,i),Ah.fromBufferAttribute(e,s),Rh.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(Th,u.x),d.addScaledVector(Ah,u.y),d.addScaledVector(Rh,u.z),d}static isFrontFacing(e,i,s,l){return wi.subVectors(s,i),la.subVectors(e,i),wi.cross(la).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),la.subVectors(this.a,this.b),wi.cross(la).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ni.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ni.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,u){return Ni.getInterpolation(e,this.a,this.b,this.c,i,s,l,u)}containsPoint(e){return Ni.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ni.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,u=this.c;let d,p;Mr.subVectors(l,s),Er.subVectors(u,s),Mh.subVectors(e,s);const m=Mr.dot(Mh),g=Er.dot(Mh);if(m<=0&&g<=0)return i.copy(s);Eh.subVectors(e,l);const x=Mr.dot(Eh),_=Er.dot(Eh);if(x>=0&&_<=x)return i.copy(l);const S=m*_-x*g;if(S<=0&&m>=0&&x<=0)return d=m/(m-x),i.copy(s).addScaledVector(Mr,d);bh.subVectors(e,u);const M=Mr.dot(bh),R=Er.dot(bh);if(R>=0&&M<=R)return i.copy(u);const w=M*g-m*R;if(w<=0&&g>=0&&R<=0)return p=g/(g-R),i.copy(s).addScaledVector(Er,p);const E=x*R-M*_;if(E<=0&&_-x>=0&&M-R>=0)return c0.subVectors(u,l),p=(_-x)/(_-x+(M-R)),i.copy(l).addScaledVector(c0,p);const v=1/(E+w+S);return d=w*v,p=S*v,i.copy(s).addScaledVector(Mr,d).addScaledVector(Er,p)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const bv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ga={h:0,s:0,l:0},xc={h:0,s:0,l:0};function Ch(r,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?r+(e-r)*6*i:i<1/2?e:i<2/3?r+(e-r)*6*(2/3-i):r}class St{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Nt.workingColorSpace){return this.r=e,this.g=i,this.b=s,Nt.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Nt.workingColorSpace){if(e=TM(e,1),i=pt(i,0,1),s=pt(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,d=2*s-u;this.r=Ch(d,u,e+1/3),this.g=Ch(d,u,e),this.b=Ch(d,u,e-1/3)}return Nt.colorSpaceToWorking(this,l),this}setStyle(e,i=Kn){function s(u){u!==void 0&&parseFloat(u)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const d=l[1],p=l[2];switch(d){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return s(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,i);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],d=u.length;if(d===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(u,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Kn){const s=bv[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pa(e.r),this.g=pa(e.g),this.b=pa(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kn){return Nt.workingToColorSpace(Ln.copy(this),e),Math.round(pt(Ln.r*255,0,255))*65536+Math.round(pt(Ln.g*255,0,255))*256+Math.round(pt(Ln.b*255,0,255))}getHexString(e=Kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Nt.workingColorSpace){Nt.workingToColorSpace(Ln.copy(this),i);const s=Ln.r,l=Ln.g,u=Ln.b,d=Math.max(s,l,u),p=Math.min(s,l,u);let m,g;const x=(p+d)/2;if(p===d)m=0,g=0;else{const _=d-p;switch(g=x<=.5?_/(d+p):_/(2-d-p),d){case s:m=(l-u)/_+(l<u?6:0);break;case l:m=(u-s)/_+2;break;case u:m=(s-l)/_+4;break}m/=6}return e.h=m,e.s=g,e.l=x,e}getRGB(e,i=Nt.workingColorSpace){return Nt.workingToColorSpace(Ln.copy(this),i),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=Kn){Nt.workingToColorSpace(Ln.copy(this),e);const i=Ln.r,s=Ln.g,l=Ln.b;return e!==Kn?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(Ga),this.setHSL(Ga.h+e,Ga.s+i,Ga.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(Ga),e.getHSL(xc);const s=uh(Ga.h,xc.h,i),l=uh(Ga.s,xc.s,i),u=uh(Ga.l,xc.l,i);return this.setHSL(s,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,u=e.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ln=new St;St.NAMES=bv;let GM=0;class el extends Os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:GM++}),this.uuid=$o(),this.name="",this.type="Material",this.blending=Ur,this.side=Ka,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xh,this.blendDst=qh,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=K_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pr,this.stencilZFail=pr,this.stencilZPass=pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Ur&&(s.blending=this.blending),this.side!==Ka&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Xh&&(s.blendSrc=this.blendSrc),this.blendDst!==qh&&(s.blendDst=this.blendDst),this.blendEquation!==bs&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Pr&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==K_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==pr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==pr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const d=[];for(const p in u){const m=u[p];delete m.metadata,d.push(m)}return d}if(i){const u=l(e.textures),d=l(e.images);u.length>0&&(s.textures=u),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Tv extends el{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=lv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const fn=new te,yc=new ut;let kM=0;class yi{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kM++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=Q_,this.updateRanges=[],this.gpuType=ha,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)yc.fromBufferAttribute(this,i),yc.applyMatrix3(e),this.setXY(i,yc.x,yc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)fn.fromBufferAttribute(this,i),fn.applyMatrix3(e),this.setXYZ(i,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)fn.fromBufferAttribute(this,i),fn.applyMatrix4(e),this.setXYZ(i,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)fn.fromBufferAttribute(this,i),fn.applyNormalMatrix(e),this.setXYZ(i,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)fn.fromBufferAttribute(this,i),fn.transformDirection(e),this.setXYZ(i,fn.x,fn.y,fn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=Fo(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Yn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Fo(i,this.array)),i}setX(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Fo(i,this.array)),i}setY(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Fo(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Fo(i,this.array)),i}setW(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array),l=Yn(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,u){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array),l=Yn(l,this.array),u=Yn(u,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Q_&&(e.usage=this.usage),e}}class Av extends yi{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class Rv extends yi{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class Cs extends yi{constructor(e,i,s){super(new Float32Array(e),i,s)}}let XM=0;const gi=new nn,wh=new wn,br=new te,ri=new jr,Go=new jr,yn=new te;class Qa extends Os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:XM++}),this.uuid=$o(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xv(e)?Rv:Av)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new ht().getNormalMatrix(e);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gi.makeRotationFromQuaternion(e),this.applyMatrix4(gi),this}rotateX(e){return gi.makeRotationX(e),this.applyMatrix4(gi),this}rotateY(e){return gi.makeRotationY(e),this.applyMatrix4(gi),this}rotateZ(e){return gi.makeRotationZ(e),this.applyMatrix4(gi),this}translate(e,i,s){return gi.makeTranslation(e,i,s),this.applyMatrix4(gi),this}scale(e,i,s){return gi.makeScale(e,i,s),this.applyMatrix4(gi),this}lookAt(e){return wh.lookAt(e),wh.updateMatrix(),this.applyMatrix4(wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=e.length;l<u;l++){const d=e[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Cs(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const u=e[l];i.setXYZ(l,u.x,u.y,u.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jr);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new te(-1/0,-1/0,-1/0),new te(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];ri.setFromBufferAttribute(u),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qd);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new te,1/0);return}if(e){const s=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),i)for(let u=0,d=i.length;u<d;u++){const p=i[u];Go.setFromBufferAttribute(p),this.morphTargetsRelative?(yn.addVectors(ri.min,Go.min),ri.expandByPoint(yn),yn.addVectors(ri.max,Go.max),ri.expandByPoint(yn)):(ri.expandByPoint(Go.min),ri.expandByPoint(Go.max))}ri.getCenter(s);let l=0;for(let u=0,d=e.count;u<d;u++)yn.fromBufferAttribute(e,u),l=Math.max(l,s.distanceToSquared(yn));if(i)for(let u=0,d=i.length;u<d;u++){const p=i[u],m=this.morphTargetsRelative;for(let g=0,x=p.count;g<x;g++)yn.fromBufferAttribute(p,g),m&&(br.fromBufferAttribute(e,g),yn.add(br)),l=Math.max(l,s.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yi(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),p=[],m=[];for(let q=0;q<s.count;q++)p[q]=new te,m[q]=new te;const g=new te,x=new te,_=new te,S=new ut,M=new ut,R=new ut,w=new te,E=new te;function v(q,N,T){g.fromBufferAttribute(s,q),x.fromBufferAttribute(s,N),_.fromBufferAttribute(s,T),S.fromBufferAttribute(u,q),M.fromBufferAttribute(u,N),R.fromBufferAttribute(u,T),x.sub(g),_.sub(g),M.sub(S),R.sub(S);const P=1/(M.x*R.y-R.x*M.y);isFinite(P)&&(w.copy(x).multiplyScalar(R.y).addScaledVector(_,-M.y).multiplyScalar(P),E.copy(_).multiplyScalar(M.x).addScaledVector(x,-R.x).multiplyScalar(P),p[q].add(w),p[N].add(w),p[T].add(w),m[q].add(E),m[N].add(E),m[T].add(E))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let q=0,N=I.length;q<N;++q){const T=I[q],P=T.start,J=T.count;for(let ne=P,he=P+J;ne<he;ne+=3)v(e.getX(ne+0),e.getX(ne+1),e.getX(ne+2))}const U=new te,D=new te,j=new te,B=new te;function O(q){j.fromBufferAttribute(l,q),B.copy(j);const N=p[q];U.copy(N),U.sub(j.multiplyScalar(j.dot(N))).normalize(),D.crossVectors(B,N);const P=D.dot(m[q])<0?-1:1;d.setXYZW(q,U.x,U.y,U.z,P)}for(let q=0,N=I.length;q<N;++q){const T=I[q],P=T.start,J=T.count;for(let ne=P,he=P+J;ne<he;ne+=3)O(e.getX(ne+0)),O(e.getX(ne+1)),O(e.getX(ne+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new yi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let S=0,M=s.count;S<M;S++)s.setXYZ(S,0,0,0);const l=new te,u=new te,d=new te,p=new te,m=new te,g=new te,x=new te,_=new te;if(e)for(let S=0,M=e.count;S<M;S+=3){const R=e.getX(S+0),w=e.getX(S+1),E=e.getX(S+2);l.fromBufferAttribute(i,R),u.fromBufferAttribute(i,w),d.fromBufferAttribute(i,E),x.subVectors(d,u),_.subVectors(l,u),x.cross(_),p.fromBufferAttribute(s,R),m.fromBufferAttribute(s,w),g.fromBufferAttribute(s,E),p.add(x),m.add(x),g.add(x),s.setXYZ(R,p.x,p.y,p.z),s.setXYZ(w,m.x,m.y,m.z),s.setXYZ(E,g.x,g.y,g.z)}else for(let S=0,M=i.count;S<M;S+=3)l.fromBufferAttribute(i,S+0),u.fromBufferAttribute(i,S+1),d.fromBufferAttribute(i,S+2),x.subVectors(d,u),_.subVectors(l,u),x.cross(_),s.setXYZ(S+0,x.x,x.y,x.z),s.setXYZ(S+1,x.x,x.y,x.z),s.setXYZ(S+2,x.x,x.y,x.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)yn.fromBufferAttribute(e,i),yn.normalize(),e.setXYZ(i,yn.x,yn.y,yn.z)}toNonIndexed(){function e(p,m){const g=p.array,x=p.itemSize,_=p.normalized,S=new g.constructor(m.length*x);let M=0,R=0;for(let w=0,E=m.length;w<E;w++){p.isInterleavedBufferAttribute?M=m[w]*p.data.stride+p.offset:M=m[w]*x;for(let v=0;v<x;v++)S[R++]=g[M++]}return new yi(S,x,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Qa,s=this.index.array,l=this.attributes;for(const p in l){const m=l[p],g=e(m,s);i.setAttribute(p,g)}const u=this.morphAttributes;for(const p in u){const m=[],g=u[p];for(let x=0,_=g.length;x<_;x++){const S=g[x],M=e(S,s);m.push(M)}i.morphAttributes[p]=m}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let p=0,m=d.length;p<m;p++){const g=d[p];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const g in m)m[g]!==void 0&&(e[g]=m[g]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const g=s[m];e.data.attributes[m]=g.toJSON(e.data)}const l={};let u=!1;for(const m in this.morphAttributes){const g=this.morphAttributes[m],x=[];for(let _=0,S=g.length;_<S;_++){const M=g[_];x.push(M.toJSON(e.data))}x.length>0&&(l[m]=x,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const p=this.boundingSphere;return p!==null&&(e.data.boundingSphere=p.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const g in l){const x=l[g];this.setAttribute(g,x.clone(i))}const u=e.morphAttributes;for(const g in u){const x=[],_=u[g];for(let S=0,M=_.length;S<M;S++)x.push(_[S].clone(i));this.morphAttributes[g]=x}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let g=0,x=d.length;g<x;g++){const _=d[g];this.addGroup(_.start,_.count,_.materialIndex)}const p=e.boundingBox;p!==null&&(this.boundingBox=p.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const u0=new nn,xs=new Mv,Sc=new qd,f0=new te,Mc=new te,Ec=new te,bc=new te,Dh=new te,Tc=new te,h0=new te,Ac=new te;class xi extends wn{constructor(e=new Qa,i=new Tv){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const p=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=u}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,u=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const p=this.morphTargetInfluences;if(u&&p){Tc.set(0,0,0);for(let m=0,g=u.length;m<g;m++){const x=p[m],_=u[m];x!==0&&(Dh.fromBufferAttribute(_,e),d?Tc.addScaledVector(Dh,x):Tc.addScaledVector(Dh.sub(i),x))}i.add(Tc)}return i}raycast(e,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Sc.copy(s.boundingSphere),Sc.applyMatrix4(u),xs.copy(e.ray).recast(e.near),!(Sc.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Sc,f0)===null||xs.origin.distanceToSquared(f0)>(e.far-e.near)**2))&&(u0.copy(u).invert(),xs.copy(e.ray).applyMatrix4(u0),!(s.boundingBox!==null&&xs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,xs)))}_computeIntersections(e,i,s){let l;const u=this.geometry,d=this.material,p=u.index,m=u.attributes.position,g=u.attributes.uv,x=u.attributes.uv1,_=u.attributes.normal,S=u.groups,M=u.drawRange;if(p!==null)if(Array.isArray(d))for(let R=0,w=S.length;R<w;R++){const E=S[R],v=d[E.materialIndex],I=Math.max(E.start,M.start),U=Math.min(p.count,Math.min(E.start+E.count,M.start+M.count));for(let D=I,j=U;D<j;D+=3){const B=p.getX(D),O=p.getX(D+1),q=p.getX(D+2);l=Rc(this,v,e,s,g,x,_,B,O,q),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=E.materialIndex,i.push(l))}}else{const R=Math.max(0,M.start),w=Math.min(p.count,M.start+M.count);for(let E=R,v=w;E<v;E+=3){const I=p.getX(E),U=p.getX(E+1),D=p.getX(E+2);l=Rc(this,d,e,s,g,x,_,I,U,D),l&&(l.faceIndex=Math.floor(E/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(d))for(let R=0,w=S.length;R<w;R++){const E=S[R],v=d[E.materialIndex],I=Math.max(E.start,M.start),U=Math.min(m.count,Math.min(E.start+E.count,M.start+M.count));for(let D=I,j=U;D<j;D+=3){const B=D,O=D+1,q=D+2;l=Rc(this,v,e,s,g,x,_,B,O,q),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=E.materialIndex,i.push(l))}}else{const R=Math.max(0,M.start),w=Math.min(m.count,M.start+M.count);for(let E=R,v=w;E<v;E+=3){const I=E,U=E+1,D=E+2;l=Rc(this,d,e,s,g,x,_,I,U,D),l&&(l.faceIndex=Math.floor(E/3),i.push(l))}}}}function qM(r,e,i,s,l,u,d,p){let m;if(e.side===Fn?m=s.intersectTriangle(d,u,l,!0,p):m=s.intersectTriangle(l,u,d,e.side===Ka,p),m===null)return null;Ac.copy(p),Ac.applyMatrix4(r.matrixWorld);const g=i.ray.origin.distanceTo(Ac);return g<i.near||g>i.far?null:{distance:g,point:Ac.clone(),object:r}}function Rc(r,e,i,s,l,u,d,p,m,g){r.getVertexPosition(p,Mc),r.getVertexPosition(m,Ec),r.getVertexPosition(g,bc);const x=qM(r,e,i,s,Mc,Ec,bc,h0);if(x){const _=new te;Ni.getBarycoord(h0,Mc,Ec,bc,_),l&&(x.uv=Ni.getInterpolatedAttribute(l,p,m,g,_,new ut)),u&&(x.uv1=Ni.getInterpolatedAttribute(u,p,m,g,_,new ut)),d&&(x.normal=Ni.getInterpolatedAttribute(d,p,m,g,_,new te),x.normal.dot(s.direction)>0&&x.normal.multiplyScalar(-1));const S={a:p,b:m,c:g,normal:new te,materialIndex:0};Ni.getNormal(Mc,Ec,bc,S.normal),x.face=S,x.barycoord=_}return x}class Vr extends Qa{constructor(e=1,i=1,s=1,l=1,u=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:d};const p=this;l=Math.floor(l),u=Math.floor(u),d=Math.floor(d);const m=[],g=[],x=[],_=[];let S=0,M=0;R("z","y","x",-1,-1,s,i,e,d,u,0),R("z","y","x",1,-1,s,i,-e,d,u,1),R("x","z","y",1,1,e,s,i,l,d,2),R("x","z","y",1,-1,e,s,-i,l,d,3),R("x","y","z",1,-1,e,i,s,l,u,4),R("x","y","z",-1,-1,e,i,-s,l,u,5),this.setIndex(m),this.setAttribute("position",new Cs(g,3)),this.setAttribute("normal",new Cs(x,3)),this.setAttribute("uv",new Cs(_,2));function R(w,E,v,I,U,D,j,B,O,q,N){const T=D/O,P=j/q,J=D/2,ne=j/2,he=B/2,ge=O+1,F=q+1;let Q=0,K=0;const Se=new te;for(let Re=0;Re<F;Re++){const L=Re*P-ne;for(let ie=0;ie<ge;ie++){const xe=ie*T-J;Se[w]=xe*I,Se[E]=L*U,Se[v]=he,g.push(Se.x,Se.y,Se.z),Se[w]=0,Se[E]=0,Se[v]=B>0?1:-1,x.push(Se.x,Se.y,Se.z),_.push(ie/O),_.push(1-Re/q),Q+=1}}for(let Re=0;Re<q;Re++)for(let L=0;L<O;L++){const ie=S+L+ge*Re,xe=S+L+ge*(Re+1),Z=S+(L+1)+ge*(Re+1),fe=S+(L+1)+ge*Re;m.push(ie,xe,fe),m.push(xe,Z,fe),K+=6}p.addGroup(M,K,N),M+=K,S+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Fr(r){const e={};for(const i in r){e[i]={};for(const s in r[i]){const l=r[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function Bn(r){const e={};for(let i=0;i<r.length;i++){const s=Fr(r[i]);for(const l in s)e[l]=s[l]}return e}function WM(r){const e=[];for(let i=0;i<r.length;i++)e.push(r[i].clone());return e}function Cv(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}const YM={clone:Fr,merge:Bn};var ZM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,KM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ma extends el{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ZM,this.fragmentShader=KM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fr(e.uniforms),this.uniformsGroups=WM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class wv extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=da}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ka=new te,d0=new ut,p0=new ut;class _i extends wv{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Nd*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Bc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Nd*2*Math.atan(Math.tan(Bc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){ka.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ka.x,ka.y).multiplyScalar(-e/ka.z),ka.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(ka.x,ka.y).multiplyScalar(-e/ka.z)}getViewSize(e,i){return this.getViewBounds(e,d0,p0),i.subVectors(p0,d0)}setViewOffset(e,i,s,l,u,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Bc*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const m=d.fullWidth,g=d.fullHeight;u+=d.offsetX*l/m,i-=d.offsetY*s/g,l*=d.width/m,s*=d.height/g}const p=this.filmOffset;p!==0&&(u+=e*p/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Tr=-90,Ar=1;class QM extends wn{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new _i(Tr,Ar,e,i);l.layers=this.layers,this.add(l);const u=new _i(Tr,Ar,e,i);u.layers=this.layers,this.add(u);const d=new _i(Tr,Ar,e,i);d.layers=this.layers,this.add(d);const p=new _i(Tr,Ar,e,i);p.layers=this.layers,this.add(p);const m=new _i(Tr,Ar,e,i);m.layers=this.layers,this.add(m);const g=new _i(Tr,Ar,e,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,u,d,p,m]=i;for(const g of i)this.remove(g);if(e===da)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),p.up.set(0,1,0),p.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Gc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),p.up.set(0,-1,0),p.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of i)this.add(g),g.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,d,p,m,g,x]=this.children,_=e.getRenderTarget(),S=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),R=e.xr.enabled;e.xr.enabled=!1;const w=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,u),e.setRenderTarget(s,1,l),e.render(i,d),e.setRenderTarget(s,2,l),e.render(i,p),e.setRenderTarget(s,3,l),e.render(i,m),e.setRenderTarget(s,4,l),e.render(i,g),s.texture.generateMipmaps=w,e.setRenderTarget(s,5,l),e.render(i,x),e.setRenderTarget(_,S,M),e.xr.enabled=R,s.texture.needsPMREMUpdate=!0}}class Dv extends Qn{constructor(e=[],i=zr,s,l,u,d,p,m,g,x){super(e,i,s,l,u,d,p,m,g,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class JM extends Us{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new Dv(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Vr(5,5,5),u=new ma({name:"CubemapFromEquirect",uniforms:Fr(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Fn,blending:Ya});u.uniforms.tEquirect.value=i;const d=new xi(l,u),p=i.minFilter;return i.minFilter===Rs&&(i.minFilter=vi),new QM(1,10,this).update(e,d),i.minFilter=p,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const u=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,s,l);e.setRenderTarget(u)}}class Xo extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $M={type:"move"};class Nh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new te,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new te),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new te,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new te),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,u=null,d=null;const p=this._targetRay,m=this._grip,g=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(g&&e.hand){d=!0;for(const w of e.hand.values()){const E=i.getJointPose(w,s),v=this._getHandJoint(g,w);E!==null&&(v.matrix.fromArray(E.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=E.radius),v.visible=E!==null}const x=g.joints["index-finger-tip"],_=g.joints["thumb-tip"],S=x.position.distanceTo(_.position),M=.02,R=.005;g.inputState.pinching&&S>M+R?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&S<=M-R&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(u=i.getPose(e.gripSpace,s),u!==null&&(m.matrix.fromArray(u.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,u.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(u.linearVelocity)):m.hasLinearVelocity=!1,u.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(u.angularVelocity)):m.hasAngularVelocity=!1));p!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(p.matrix.fromArray(l.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,l.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(l.linearVelocity)):p.hasLinearVelocity=!1,l.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(l.angularVelocity)):p.hasAngularVelocity=!1,this.dispatchEvent($M)))}return p!==null&&(p.visible=l!==null),m!==null&&(m.visible=u!==null),g!==null&&(g.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new Xo;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class Nv extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Uh=new te,e1=new te,t1=new ht;class Xa{constructor(e=new te(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Uh.subVectors(s,i).cross(e1.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(Uh),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return u<0||u>1?null:i.copy(e.start).addScaledVector(s,u)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||t1.getNormalMatrix(e),l=this.coplanarPoint(Uh).applyMatrix4(e),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ys=new qd,Cc=new te;class Wd{constructor(e=new Xa,i=new Xa,s=new Xa,l=new Xa,u=new Xa,d=new Xa){this.planes=[e,i,s,l,u,d]}set(e,i,s,l,u,d){const p=this.planes;return p[0].copy(e),p[1].copy(i),p[2].copy(s),p[3].copy(l),p[4].copy(u),p[5].copy(d),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=da){const s=this.planes,l=e.elements,u=l[0],d=l[1],p=l[2],m=l[3],g=l[4],x=l[5],_=l[6],S=l[7],M=l[8],R=l[9],w=l[10],E=l[11],v=l[12],I=l[13],U=l[14],D=l[15];if(s[0].setComponents(m-u,S-g,E-M,D-v).normalize(),s[1].setComponents(m+u,S+g,E+M,D+v).normalize(),s[2].setComponents(m+d,S+x,E+R,D+I).normalize(),s[3].setComponents(m-d,S-x,E-R,D-I).normalize(),s[4].setComponents(m-p,S-_,E-w,D-U).normalize(),i===da)s[5].setComponents(m+p,S+_,E+w,D+U).normalize();else if(i===Gc)s[5].setComponents(p,_,w,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),ys.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){return ys.center.set(0,0,0),ys.radius=.7071067811865476,ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Cc.x=l.normal.x>0?e.max.x:e.min.x,Cc.y=l.normal.y>0?e.max.y:e.min.y,Cc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Cc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Uv extends Qn{constructor(e,i,s=Ds,l,u,d,p=oi,m=oi,g,x=Ko,_=1){if(x!==Ko&&x!==Qo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const S={width:e,height:i,depth:_};super(S,l,u,d,p,m,x,s,g),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xd(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Yc extends Qa{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const u=e/2,d=i/2,p=Math.floor(s),m=Math.floor(l),g=p+1,x=m+1,_=e/p,S=i/m,M=[],R=[],w=[],E=[];for(let v=0;v<x;v++){const I=v*S-d;for(let U=0;U<g;U++){const D=U*_-u;R.push(D,-I,0),w.push(0,0,1),E.push(U/p),E.push(1-v/m)}}for(let v=0;v<m;v++)for(let I=0;I<p;I++){const U=I+g*v,D=I+g*(v+1),j=I+1+g*(v+1),B=I+1+g*v;M.push(U,D,B),M.push(D,j,B)}this.setIndex(M),this.setAttribute("position",new Cs(R,3)),this.setAttribute("normal",new Cs(w,3)),this.setAttribute("uv",new Cs(E,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yc(e.width,e.height,e.widthSegments,e.heightSegments)}}class n1 extends ma{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class i1 extends el{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_v,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class m0 extends i1{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new St(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new St(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new St(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class a1 extends el{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class s1 extends el{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Lv extends wn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new St(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class r1 extends Lv{constructor(e,i,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const Lh=new nn,g0=new te,_0=new te;class o1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=Li,this.map=null,this.mapPass=null,this.matrix=new nn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wd,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;g0.setFromMatrixPosition(e.matrixWorld),i.position.copy(g0),_0.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(_0),i.updateMatrixWorld(),Lh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lh),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Lh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Yd extends wv{constructor(e=-1,i=1,s=1,l=-1,u=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,u,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-e,d=s+e,p=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=g*this.view.offsetX,d=u+g*this.view.width,p-=x*this.view.offsetY,m=p-x*this.view.height}this.projectionMatrix.makeOrthographic(u,d,p,m,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class l1 extends o1{constructor(){super(new Yd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class v0 extends Lv{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new l1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class c1 extends _i{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class x0{constructor(e=1,i=0,s=0){this.radius=e,this.phi=i,this.theta=s}set(e,i,s){return this.radius=e,this.phi=i,this.theta=s,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=pt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,s){return this.radius=Math.sqrt(e*e+i*i+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,s),this.phi=Math.acos(pt(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class u1 extends Os{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function y0(r,e,i,s){const l=f1(s);switch(i){case dv:return r*e;case jd:return r*e/l.components*l.byteLength;case Vd:return r*e/l.components*l.byteLength;case mv:return r*e*2/l.components*l.byteLength;case Gd:return r*e*2/l.components*l.byteLength;case pv:return r*e*3/l.components*l.byteLength;case Ui:return r*e*4/l.components*l.byteLength;case kd:return r*e*4/l.components*l.byteLength;case Lc:case Oc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Pc:case zc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case sd:case od:return Math.max(r,16)*Math.max(e,8)/4;case ad:case rd:return Math.max(r,8)*Math.max(e,8)/2;case ld:case cd:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ud:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case fd:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case hd:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case dd:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case pd:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case md:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case gd:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case _d:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case vd:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case xd:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case yd:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Sd:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Md:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Ed:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case bd:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Ic:case Td:case Ad:return Math.ceil(r/4)*Math.ceil(e/4)*16;case gv:case Rd:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Cd:case wd:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function f1(r){switch(r){case Li:case uv:return{byteLength:1,components:1};case Yo:case fv:case Jo:return{byteLength:2,components:1};case Fd:case Hd:return{byteLength:2,components:4};case Ds:case Bd:case ha:return{byteLength:4,components:1};case hv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Id}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Id);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ov(){let r=null,e=!1,i=null,s=null;function l(u,d){i(u,d),s=r.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=r.requestAnimationFrame(l),e=!0)},stop:function(){r.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(u){i=u},setContext:function(u){r=u}}}function h1(r){const e=new WeakMap;function i(p,m){const g=p.array,x=p.usage,_=g.byteLength,S=r.createBuffer();r.bindBuffer(m,S),r.bufferData(m,g,x),p.onUploadCallback();let M;if(g instanceof Float32Array)M=r.FLOAT;else if(g instanceof Uint16Array)p.isFloat16BufferAttribute?M=r.HALF_FLOAT:M=r.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=r.SHORT;else if(g instanceof Uint32Array)M=r.UNSIGNED_INT;else if(g instanceof Int32Array)M=r.INT;else if(g instanceof Int8Array)M=r.BYTE;else if(g instanceof Uint8Array)M=r.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:S,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:p.version,size:_}}function s(p,m,g){const x=m.array,_=m.updateRanges;if(r.bindBuffer(g,p),_.length===0)r.bufferSubData(g,0,x);else{_.sort((M,R)=>M.start-R.start);let S=0;for(let M=1;M<_.length;M++){const R=_[S],w=_[M];w.start<=R.start+R.count+1?R.count=Math.max(R.count,w.start+w.count-R.start):(++S,_[S]=w)}_.length=S+1;for(let M=0,R=_.length;M<R;M++){const w=_[M];r.bufferSubData(g,w.start*x.BYTES_PER_ELEMENT,x,w.start,w.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(p){return p.isInterleavedBufferAttribute&&(p=p.data),e.get(p)}function u(p){p.isInterleavedBufferAttribute&&(p=p.data);const m=e.get(p);m&&(r.deleteBuffer(m.buffer),e.delete(p))}function d(p,m){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){const x=e.get(p);(!x||x.version<p.version)&&e.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}const g=e.get(p);if(g===void 0)e.set(p,i(p,m));else if(g.version<p.version){if(g.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(g.buffer,p,m),g.version=p.version}}return{get:l,remove:u,update:d}}var d1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p1=`#ifdef USE_ALPHAHASH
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
#endif`,m1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x1=`#ifdef USE_AOMAP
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
#endif`,y1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S1=`#ifdef USE_BATCHING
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
#endif`,M1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,E1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A1=`#ifdef USE_IRIDESCENCE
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
#endif`,R1=`#ifdef USE_BUMPMAP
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
#endif`,C1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,D1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,L1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,O1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,P1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,z1=`#define PI 3.141592653589793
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
} // validated`,I1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,B1=`vec3 transformedNormal = objectNormal;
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
#endif`,F1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,H1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G1="gl_FragColor = linearToOutputTexel( gl_FragColor );",k1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X1=`#ifdef USE_ENVMAP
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
#endif`,q1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,W1=`#ifdef USE_ENVMAP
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
#endif`,Y1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z1=`#ifdef USE_ENVMAP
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
#endif`,K1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Q1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eE=`#ifdef USE_GRADIENTMAP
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
}`,tE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,aE=`uniform bool receiveShadow;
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
#endif`,sE=`#ifdef USE_ENVMAP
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
#endif`,rE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,oE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uE=`PhysicalMaterial material;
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
#endif`,fE=`struct PhysicalMaterial {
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
}`,hE=`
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
#endif`,dE=`#if defined( RE_IndirectDiffuse )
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
#endif`,pE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mE=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gE=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_E=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vE=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,SE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ME=`#if defined( USE_POINTS_UV )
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
#endif`,EE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,TE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,AE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,RE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,CE=`#ifdef USE_MORPHTARGETS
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
#endif`,wE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,NE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,UE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,LE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,OE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,PE=`#ifdef USE_NORMALMAP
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
#endif`,zE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,IE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,BE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,FE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,HE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,VE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,GE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,XE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,WE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,YE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,ZE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,KE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,QE=`float getShadowMask() {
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
}`,JE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$E=`#ifdef USE_SKINNING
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
#endif`,eb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tb=`#ifdef USE_SKINNING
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
#endif`,nb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ib=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ab=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rb=`#ifdef USE_TRANSMISSION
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
#endif`,ob=`#ifdef USE_TRANSMISSION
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
#endif`,lb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,db=`uniform sampler2D t2D;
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
}`,pb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_b=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vb=`#include <common>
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
}`,xb=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,yb=`#define DISTANCE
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
}`,Sb=`#define DISTANCE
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
}`,Mb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Eb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bb=`uniform float scale;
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
}`,Tb=`uniform vec3 diffuse;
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
}`,Ab=`#include <common>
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
}`,Rb=`uniform vec3 diffuse;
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
}`,Cb=`#define LAMBERT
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
}`,wb=`#define LAMBERT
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
}`,Db=`#define MATCAP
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
}`,Nb=`#define MATCAP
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
}`,Ub=`#define NORMAL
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
}`,Lb=`#define NORMAL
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
}`,Ob=`#define PHONG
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
}`,Pb=`#define PHONG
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
}`,zb=`#define STANDARD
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
}`,Ib=`#define STANDARD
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
}`,Bb=`#define TOON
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
}`,Fb=`#define TOON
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
}`,Hb=`uniform float size;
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
}`,jb=`uniform vec3 diffuse;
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
}`,Vb=`#include <common>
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
}`,Gb=`uniform vec3 color;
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
}`,kb=`uniform float rotation;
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
}`,Xb=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:d1,alphahash_pars_fragment:p1,alphamap_fragment:m1,alphamap_pars_fragment:g1,alphatest_fragment:_1,alphatest_pars_fragment:v1,aomap_fragment:x1,aomap_pars_fragment:y1,batching_pars_vertex:S1,batching_vertex:M1,begin_vertex:E1,beginnormal_vertex:b1,bsdfs:T1,iridescence_fragment:A1,bumpmap_pars_fragment:R1,clipping_planes_fragment:C1,clipping_planes_pars_fragment:w1,clipping_planes_pars_vertex:D1,clipping_planes_vertex:N1,color_fragment:U1,color_pars_fragment:L1,color_pars_vertex:O1,color_vertex:P1,common:z1,cube_uv_reflection_fragment:I1,defaultnormal_vertex:B1,displacementmap_pars_vertex:F1,displacementmap_vertex:H1,emissivemap_fragment:j1,emissivemap_pars_fragment:V1,colorspace_fragment:G1,colorspace_pars_fragment:k1,envmap_fragment:X1,envmap_common_pars_fragment:q1,envmap_pars_fragment:W1,envmap_pars_vertex:Y1,envmap_physical_pars_fragment:sE,envmap_vertex:Z1,fog_vertex:K1,fog_pars_vertex:Q1,fog_fragment:J1,fog_pars_fragment:$1,gradientmap_pars_fragment:eE,lightmap_pars_fragment:tE,lights_lambert_fragment:nE,lights_lambert_pars_fragment:iE,lights_pars_begin:aE,lights_toon_fragment:rE,lights_toon_pars_fragment:oE,lights_phong_fragment:lE,lights_phong_pars_fragment:cE,lights_physical_fragment:uE,lights_physical_pars_fragment:fE,lights_fragment_begin:hE,lights_fragment_maps:dE,lights_fragment_end:pE,logdepthbuf_fragment:mE,logdepthbuf_pars_fragment:gE,logdepthbuf_pars_vertex:_E,logdepthbuf_vertex:vE,map_fragment:xE,map_pars_fragment:yE,map_particle_fragment:SE,map_particle_pars_fragment:ME,metalnessmap_fragment:EE,metalnessmap_pars_fragment:bE,morphinstance_vertex:TE,morphcolor_vertex:AE,morphnormal_vertex:RE,morphtarget_pars_vertex:CE,morphtarget_vertex:wE,normal_fragment_begin:DE,normal_fragment_maps:NE,normal_pars_fragment:UE,normal_pars_vertex:LE,normal_vertex:OE,normalmap_pars_fragment:PE,clearcoat_normal_fragment_begin:zE,clearcoat_normal_fragment_maps:IE,clearcoat_pars_fragment:BE,iridescence_pars_fragment:FE,opaque_fragment:HE,packing:jE,premultiplied_alpha_fragment:VE,project_vertex:GE,dithering_fragment:kE,dithering_pars_fragment:XE,roughnessmap_fragment:qE,roughnessmap_pars_fragment:WE,shadowmap_pars_fragment:YE,shadowmap_pars_vertex:ZE,shadowmap_vertex:KE,shadowmask_pars_fragment:QE,skinbase_vertex:JE,skinning_pars_vertex:$E,skinning_vertex:eb,skinnormal_vertex:tb,specularmap_fragment:nb,specularmap_pars_fragment:ib,tonemapping_fragment:ab,tonemapping_pars_fragment:sb,transmission_fragment:rb,transmission_pars_fragment:ob,uv_pars_fragment:lb,uv_pars_vertex:cb,uv_vertex:ub,worldpos_vertex:fb,background_vert:hb,background_frag:db,backgroundCube_vert:pb,backgroundCube_frag:mb,cube_vert:gb,cube_frag:_b,depth_vert:vb,depth_frag:xb,distanceRGBA_vert:yb,distanceRGBA_frag:Sb,equirect_vert:Mb,equirect_frag:Eb,linedashed_vert:bb,linedashed_frag:Tb,meshbasic_vert:Ab,meshbasic_frag:Rb,meshlambert_vert:Cb,meshlambert_frag:wb,meshmatcap_vert:Db,meshmatcap_frag:Nb,meshnormal_vert:Ub,meshnormal_frag:Lb,meshphong_vert:Ob,meshphong_frag:Pb,meshphysical_vert:zb,meshphysical_frag:Ib,meshtoon_vert:Bb,meshtoon_frag:Fb,points_vert:Hb,points_frag:jb,shadow_vert:Vb,shadow_frag:Gb,sprite_vert:kb,sprite_frag:Xb},Oe={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Fi={basic:{uniforms:Bn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Bn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new St(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Bn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Bn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Bn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new St(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Bn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Bn([Oe.points,Oe.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Bn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Bn([Oe.common,Oe.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Bn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Bn([Oe.sprite,Oe.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:Bn([Oe.common,Oe.displacementmap,{referencePosition:{value:new te},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:Bn([Oe.lights,Oe.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Fi.physical={uniforms:Bn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};const wc={r:0,b:0,g:0},Ss=new Hi,qb=new nn;function Wb(r,e,i,s,l,u,d){const p=new St(0);let m=u===!0?0:1,g,x,_=null,S=0,M=null;function R(U){let D=U.isScene===!0?U.background:null;return D&&D.isTexture&&(D=(U.backgroundBlurriness>0?i:e).get(D)),D}function w(U){let D=!1;const j=R(U);j===null?v(p,m):j&&j.isColor&&(v(j,1),D=!0);const B=r.xr.getEnvironmentBlendMode();B==="additive"?s.buffers.color.setClear(0,0,0,1,d):B==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(r.autoClear||D)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function E(U,D){const j=R(D);j&&(j.isCubeTexture||j.mapping===Wc)?(x===void 0&&(x=new xi(new Vr(1,1,1),new ma({name:"BackgroundCubeMaterial",uniforms:Fr(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),x.geometry.deleteAttribute("normal"),x.geometry.deleteAttribute("uv"),x.onBeforeRender=function(B,O,q){this.matrixWorld.copyPosition(q.matrixWorld)},Object.defineProperty(x.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(x)),Ss.copy(D.backgroundRotation),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,j.isCubeTexture&&j.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),x.material.uniforms.envMap.value=j,x.material.uniforms.flipEnvMap.value=j.isCubeTexture&&j.isRenderTargetTexture===!1?-1:1,x.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,x.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,x.material.uniforms.backgroundRotation.value.setFromMatrix4(qb.makeRotationFromEuler(Ss)),x.material.toneMapped=Nt.getTransfer(j.colorSpace)!==Gt,(_!==j||S!==j.version||M!==r.toneMapping)&&(x.material.needsUpdate=!0,_=j,S=j.version,M=r.toneMapping),x.layers.enableAll(),U.unshift(x,x.geometry,x.material,0,0,null)):j&&j.isTexture&&(g===void 0&&(g=new xi(new Yc(2,2),new ma({name:"BackgroundMaterial",uniforms:Fr(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Ka,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(g)),g.material.uniforms.t2D.value=j,g.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,g.material.toneMapped=Nt.getTransfer(j.colorSpace)!==Gt,j.matrixAutoUpdate===!0&&j.updateMatrix(),g.material.uniforms.uvTransform.value.copy(j.matrix),(_!==j||S!==j.version||M!==r.toneMapping)&&(g.material.needsUpdate=!0,_=j,S=j.version,M=r.toneMapping),g.layers.enableAll(),U.unshift(g,g.geometry,g.material,0,0,null))}function v(U,D){U.getRGB(wc,Cv(r)),s.buffers.color.setClear(wc.r,wc.g,wc.b,D,d)}function I(){x!==void 0&&(x.geometry.dispose(),x.material.dispose(),x=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return p},setClearColor:function(U,D=1){p.set(U),m=D,v(p,m)},getClearAlpha:function(){return m},setClearAlpha:function(U){m=U,v(p,m)},render:w,addToRenderList:E,dispose:I}}function Yb(r,e){const i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},l=S(null);let u=l,d=!1;function p(T,P,J,ne,he){let ge=!1;const F=_(ne,J,P);u!==F&&(u=F,g(u.object)),ge=M(T,ne,J,he),ge&&R(T,ne,J,he),he!==null&&e.update(he,r.ELEMENT_ARRAY_BUFFER),(ge||d)&&(d=!1,D(T,P,J,ne),he!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(he).buffer))}function m(){return r.createVertexArray()}function g(T){return r.bindVertexArray(T)}function x(T){return r.deleteVertexArray(T)}function _(T,P,J){const ne=J.wireframe===!0;let he=s[T.id];he===void 0&&(he={},s[T.id]=he);let ge=he[P.id];ge===void 0&&(ge={},he[P.id]=ge);let F=ge[ne];return F===void 0&&(F=S(m()),ge[ne]=F),F}function S(T){const P=[],J=[],ne=[];for(let he=0;he<i;he++)P[he]=0,J[he]=0,ne[he]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:J,attributeDivisors:ne,object:T,attributes:{},index:null}}function M(T,P,J,ne){const he=u.attributes,ge=P.attributes;let F=0;const Q=J.getAttributes();for(const K in Q)if(Q[K].location>=0){const Re=he[K];let L=ge[K];if(L===void 0&&(K==="instanceMatrix"&&T.instanceMatrix&&(L=T.instanceMatrix),K==="instanceColor"&&T.instanceColor&&(L=T.instanceColor)),Re===void 0||Re.attribute!==L||L&&Re.data!==L.data)return!0;F++}return u.attributesNum!==F||u.index!==ne}function R(T,P,J,ne){const he={},ge=P.attributes;let F=0;const Q=J.getAttributes();for(const K in Q)if(Q[K].location>=0){let Re=ge[K];Re===void 0&&(K==="instanceMatrix"&&T.instanceMatrix&&(Re=T.instanceMatrix),K==="instanceColor"&&T.instanceColor&&(Re=T.instanceColor));const L={};L.attribute=Re,Re&&Re.data&&(L.data=Re.data),he[K]=L,F++}u.attributes=he,u.attributesNum=F,u.index=ne}function w(){const T=u.newAttributes;for(let P=0,J=T.length;P<J;P++)T[P]=0}function E(T){v(T,0)}function v(T,P){const J=u.newAttributes,ne=u.enabledAttributes,he=u.attributeDivisors;J[T]=1,ne[T]===0&&(r.enableVertexAttribArray(T),ne[T]=1),he[T]!==P&&(r.vertexAttribDivisor(T,P),he[T]=P)}function I(){const T=u.newAttributes,P=u.enabledAttributes;for(let J=0,ne=P.length;J<ne;J++)P[J]!==T[J]&&(r.disableVertexAttribArray(J),P[J]=0)}function U(T,P,J,ne,he,ge,F){F===!0?r.vertexAttribIPointer(T,P,J,he,ge):r.vertexAttribPointer(T,P,J,ne,he,ge)}function D(T,P,J,ne){w();const he=ne.attributes,ge=J.getAttributes(),F=P.defaultAttributeValues;for(const Q in ge){const K=ge[Q];if(K.location>=0){let Se=he[Q];if(Se===void 0&&(Q==="instanceMatrix"&&T.instanceMatrix&&(Se=T.instanceMatrix),Q==="instanceColor"&&T.instanceColor&&(Se=T.instanceColor)),Se!==void 0){const Re=Se.normalized,L=Se.itemSize,ie=e.get(Se);if(ie===void 0)continue;const xe=ie.buffer,Z=ie.type,fe=ie.bytesPerElement,Ae=Z===r.INT||Z===r.UNSIGNED_INT||Se.gpuType===Bd;if(Se.isInterleavedBufferAttribute){const Me=Se.data,Pe=Me.stride,Xe=Se.offset;if(Me.isInstancedInterleavedBuffer){for(let et=0;et<K.locationSize;et++)v(K.location+et,Me.meshPerAttribute);T.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let et=0;et<K.locationSize;et++)E(K.location+et);r.bindBuffer(r.ARRAY_BUFFER,xe);for(let et=0;et<K.locationSize;et++)U(K.location+et,L/K.locationSize,Z,Re,Pe*fe,(Xe+L/K.locationSize*et)*fe,Ae)}else{if(Se.isInstancedBufferAttribute){for(let Me=0;Me<K.locationSize;Me++)v(K.location+Me,Se.meshPerAttribute);T.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Me=0;Me<K.locationSize;Me++)E(K.location+Me);r.bindBuffer(r.ARRAY_BUFFER,xe);for(let Me=0;Me<K.locationSize;Me++)U(K.location+Me,L/K.locationSize,Z,Re,L*fe,L/K.locationSize*Me*fe,Ae)}}else if(F!==void 0){const Re=F[Q];if(Re!==void 0)switch(Re.length){case 2:r.vertexAttrib2fv(K.location,Re);break;case 3:r.vertexAttrib3fv(K.location,Re);break;case 4:r.vertexAttrib4fv(K.location,Re);break;default:r.vertexAttrib1fv(K.location,Re)}}}}I()}function j(){q();for(const T in s){const P=s[T];for(const J in P){const ne=P[J];for(const he in ne)x(ne[he].object),delete ne[he];delete P[J]}delete s[T]}}function B(T){if(s[T.id]===void 0)return;const P=s[T.id];for(const J in P){const ne=P[J];for(const he in ne)x(ne[he].object),delete ne[he];delete P[J]}delete s[T.id]}function O(T){for(const P in s){const J=s[P];if(J[T.id]===void 0)continue;const ne=J[T.id];for(const he in ne)x(ne[he].object),delete ne[he];delete J[T.id]}}function q(){N(),d=!0,u!==l&&(u=l,g(u.object))}function N(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:p,reset:q,resetDefaultState:N,dispose:j,releaseStatesOfGeometry:B,releaseStatesOfProgram:O,initAttributes:w,enableAttribute:E,disableUnusedAttributes:I}}function Zb(r,e,i){let s;function l(g){s=g}function u(g,x){r.drawArrays(s,g,x),i.update(x,s,1)}function d(g,x,_){_!==0&&(r.drawArraysInstanced(s,g,x,_),i.update(x,s,_))}function p(g,x,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,g,0,x,0,_);let M=0;for(let R=0;R<_;R++)M+=x[R];i.update(M,s,1)}function m(g,x,_,S){if(_===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let R=0;R<g.length;R++)d(g[R],x[R],S[R]);else{M.multiDrawArraysInstancedWEBGL(s,g,0,x,0,S,0,_);let R=0;for(let w=0;w<_;w++)R+=x[w]*S[w];i.update(R,s,1)}}this.setMode=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=p,this.renderMultiDrawInstances=m}function Kb(r,e,i,s){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");l=r.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(O){return!(O!==Ui&&s.convert(O)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function p(O){const q=O===Jo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==Li&&s.convert(O)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==ha&&!q)}function m(O){if(O==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const x=m(g);x!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",x,"instead."),g=x);const _=i.logarithmicDepthBuffer===!0,S=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),R=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=r.getParameter(r.MAX_TEXTURE_SIZE),E=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),v=r.getParameter(r.MAX_VERTEX_ATTRIBS),I=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),U=r.getParameter(r.MAX_VARYING_VECTORS),D=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),j=R>0,B=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:m,textureFormatReadable:d,textureTypeReadable:p,precision:g,logarithmicDepthBuffer:_,reverseDepthBuffer:S,maxTextures:M,maxVertexTextures:R,maxTextureSize:w,maxCubemapSize:E,maxAttributes:v,maxVertexUniforms:I,maxVaryings:U,maxFragmentUniforms:D,vertexTextures:j,maxSamples:B}}function Qb(r){const e=this;let i=null,s=0,l=!1,u=!1;const d=new Xa,p=new ht,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(_,S){const M=_.length!==0||S||s!==0||l;return l=S,s=_.length,M},this.beginShadows=function(){u=!0,x(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(_,S){i=x(_,S,0)},this.setState=function(_,S,M){const R=_.clippingPlanes,w=_.clipIntersection,E=_.clipShadows,v=r.get(_);if(!l||R===null||R.length===0||u&&!E)u?x(null):g();else{const I=u?0:s,U=I*4;let D=v.clippingState||null;m.value=D,D=x(R,S,U,M);for(let j=0;j!==U;++j)D[j]=i[j];v.clippingState=D,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=I}};function g(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function x(_,S,M,R){const w=_!==null?_.length:0;let E=null;if(w!==0){if(E=m.value,R!==!0||E===null){const v=M+w*4,I=S.matrixWorldInverse;p.getNormalMatrix(I),(E===null||E.length<v)&&(E=new Float32Array(v));for(let U=0,D=M;U!==w;++U,D+=4)d.copy(_[U]).applyMatrix4(I,p),d.normal.toArray(E,D),E[D+3]=d.constant}m.value=E,m.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,E}}function Jb(r){let e=new WeakMap;function i(d,p){return p===ed?d.mapping=zr:p===td&&(d.mapping=Ir),d}function s(d){if(d&&d.isTexture){const p=d.mapping;if(p===ed||p===td)if(e.has(d)){const m=e.get(d).texture;return i(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const g=new JM(m.height);return g.fromEquirectangularTexture(r,d),e.set(d,g),d.addEventListener("dispose",l),i(g.texture,d.mapping)}else return null}}return d}function l(d){const p=d.target;p.removeEventListener("dispose",l);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(){e=new WeakMap}return{get:s,dispose:u}}const wr=4,S0=[.125,.215,.35,.446,.526,.582],Ts=20,Oh=new Yd,M0=new St;let Ph=null,zh=0,Ih=0,Bh=!1;const Es=(1+Math.sqrt(5))/2,Rr=1/Es,E0=[new te(-Es,Rr,0),new te(Es,Rr,0),new te(-Rr,0,Es),new te(Rr,0,Es),new te(0,Es,-Rr),new te(0,Es,Rr),new te(-1,1,-1),new te(1,1,-1),new te(-1,1,1),new te(1,1,1)],$b=new te;class b0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100,u={}){const{size:d=256,position:p=$b}=u;Ph=this._renderer.getRenderTarget(),zh=this._renderer.getActiveCubeFace(),Ih=this._renderer.getActiveMipmapLevel(),Bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,s,l,m,p),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=R0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=A0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ph,zh,Ih),this._renderer.xr.enabled=Bh,e.scissorTest=!1,Dc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===zr||e.mapping===Ir?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ph=this._renderer.getRenderTarget(),zh=this._renderer.getActiveCubeFace(),Ih=this._renderer.getActiveMipmapLevel(),Bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:vi,minFilter:vi,generateMipmaps:!1,type:Jo,format:Ui,colorSpace:Br,depthBuffer:!1},l=T0(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=T0(e,i,s);const{_lodMax:u}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=eT(u)),this._blurMaterial=tT(u,e,i)}return l}_compileMaterial(e){const i=new xi(this._lodPlanes[0],e);this._renderer.compile(i,Oh)}_sceneToCubeUV(e,i,s,l,u){const m=new _i(90,1,i,s),g=[1,-1,1,1,1,1],x=[1,1,1,-1,-1,-1],_=this._renderer,S=_.autoClear,M=_.toneMapping;_.getClearColor(M0),_.toneMapping=Za,_.autoClear=!1;const R=new Tv({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1}),w=new xi(new Vr,R);let E=!1;const v=e.background;v?v.isColor&&(R.color.copy(v),e.background=null,E=!0):(R.color.copy(M0),E=!0);for(let I=0;I<6;I++){const U=I%3;U===0?(m.up.set(0,g[I],0),m.position.set(u.x,u.y,u.z),m.lookAt(u.x+x[I],u.y,u.z)):U===1?(m.up.set(0,0,g[I]),m.position.set(u.x,u.y,u.z),m.lookAt(u.x,u.y+x[I],u.z)):(m.up.set(0,g[I],0),m.position.set(u.x,u.y,u.z),m.lookAt(u.x,u.y,u.z+x[I]));const D=this._cubeSize;Dc(l,U*D,I>2?D:0,D,D),_.setRenderTarget(l),E&&_.render(w,m),_.render(e,m)}w.geometry.dispose(),w.material.dispose(),_.toneMapping=M,_.autoClear=S,e.background=v}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===zr||e.mapping===Ir;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=R0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=A0());const u=l?this._cubemapMaterial:this._equirectMaterial,d=new xi(this._lodPlanes[0],u),p=u.uniforms;p.envMap.value=e;const m=this._cubeSize;Dc(i,0,0,3*m,2*m),s.setRenderTarget(i),s.render(d,Oh)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let u=1;u<l;u++){const d=Math.sqrt(this._sigmas[u]*this._sigmas[u]-this._sigmas[u-1]*this._sigmas[u-1]),p=E0[(l-u-1)%E0.length];this._blur(e,u-1,u,d,p)}i.autoClear=s}_blur(e,i,s,l,u){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,s,l,"latitudinal",u),this._halfBlur(d,e,s,s,l,"longitudinal",u)}_halfBlur(e,i,s,l,u,d,p){const m=this._renderer,g=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const x=3,_=new xi(this._lodPlanes[l],g),S=g.uniforms,M=this._sizeLods[s]-1,R=isFinite(u)?Math.PI/(2*M):2*Math.PI/(2*Ts-1),w=u/R,E=isFinite(u)?1+Math.floor(x*w):Ts;E>Ts&&console.warn(`sigmaRadians, ${u}, is too large and will clip, as it requested ${E} samples when the maximum is set to ${Ts}`);const v=[];let I=0;for(let O=0;O<Ts;++O){const q=O/w,N=Math.exp(-q*q/2);v.push(N),O===0?I+=N:O<E&&(I+=2*N)}for(let O=0;O<v.length;O++)v[O]=v[O]/I;S.envMap.value=e.texture,S.samples.value=E,S.weights.value=v,S.latitudinal.value=d==="latitudinal",p&&(S.poleAxis.value=p);const{_lodMax:U}=this;S.dTheta.value=R,S.mipInt.value=U-s;const D=this._sizeLods[l],j=3*D*(l>U-wr?l-U+wr:0),B=4*(this._cubeSize-D);Dc(i,j,B,3*D,2*D),m.setRenderTarget(i),m.render(_,Oh)}}function eT(r){const e=[],i=[],s=[];let l=r;const u=r-wr+1+S0.length;for(let d=0;d<u;d++){const p=Math.pow(2,l);i.push(p);let m=1/p;d>r-wr?m=S0[d-r+wr-1]:d===0&&(m=0),s.push(m);const g=1/(p-2),x=-g,_=1+g,S=[x,x,_,x,_,_,x,x,_,_,x,_],M=6,R=6,w=3,E=2,v=1,I=new Float32Array(w*R*M),U=new Float32Array(E*R*M),D=new Float32Array(v*R*M);for(let B=0;B<M;B++){const O=B%3*2/3-1,q=B>2?0:-1,N=[O,q,0,O+2/3,q,0,O+2/3,q+1,0,O,q,0,O+2/3,q+1,0,O,q+1,0];I.set(N,w*R*B),U.set(S,E*R*B);const T=[B,B,B,B,B,B];D.set(T,v*R*B)}const j=new Qa;j.setAttribute("position",new yi(I,w)),j.setAttribute("uv",new yi(U,E)),j.setAttribute("faceIndex",new yi(D,v)),e.push(j),l>wr&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function T0(r,e,i){const s=new Us(r,e,i);return s.texture.mapping=Wc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Dc(r,e,i,s,l){r.viewport.set(e,i,s,l),r.scissor.set(e,i,s,l)}function tT(r,e,i){const s=new Float32Array(Ts),l=new te(0,1,0);return new ma({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Zd(),fragmentShader:`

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
		`,blending:Ya,depthTest:!1,depthWrite:!1})}function A0(){return new ma({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zd(),fragmentShader:`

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
		`,blending:Ya,depthTest:!1,depthWrite:!1})}function R0(){return new ma({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ya,depthTest:!1,depthWrite:!1})}function Zd(){return`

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
	`}function nT(r){let e=new WeakMap,i=null;function s(p){if(p&&p.isTexture){const m=p.mapping,g=m===ed||m===td,x=m===zr||m===Ir;if(g||x){let _=e.get(p);const S=_!==void 0?_.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==S)return i===null&&(i=new b0(r)),_=g?i.fromEquirectangular(p,_):i.fromCubemap(p,_),_.texture.pmremVersion=p.pmremVersion,e.set(p,_),_.texture;if(_!==void 0)return _.texture;{const M=p.image;return g&&M&&M.height>0||x&&M&&l(M)?(i===null&&(i=new b0(r)),_=g?i.fromEquirectangular(p):i.fromCubemap(p),_.texture.pmremVersion=p.pmremVersion,e.set(p,_),p.addEventListener("dispose",u),_.texture):null}}}return p}function l(p){let m=0;const g=6;for(let x=0;x<g;x++)p[x]!==void 0&&m++;return m===g}function u(p){const m=p.target;m.removeEventListener("dispose",u);const g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function d(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function iT(r){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=r.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Lr("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function aT(r,e,i,s){const l={},u=new WeakMap;function d(_){const S=_.target;S.index!==null&&e.remove(S.index);for(const R in S.attributes)e.remove(S.attributes[R]);S.removeEventListener("dispose",d),delete l[S.id];const M=u.get(S);M&&(e.remove(M),u.delete(S)),s.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,i.memory.geometries--}function p(_,S){return l[S.id]===!0||(S.addEventListener("dispose",d),l[S.id]=!0,i.memory.geometries++),S}function m(_){const S=_.attributes;for(const M in S)e.update(S[M],r.ARRAY_BUFFER)}function g(_){const S=[],M=_.index,R=_.attributes.position;let w=0;if(M!==null){const I=M.array;w=M.version;for(let U=0,D=I.length;U<D;U+=3){const j=I[U+0],B=I[U+1],O=I[U+2];S.push(j,B,B,O,O,j)}}else if(R!==void 0){const I=R.array;w=R.version;for(let U=0,D=I.length/3-1;U<D;U+=3){const j=U+0,B=U+1,O=U+2;S.push(j,B,B,O,O,j)}}else return;const E=new(xv(S)?Rv:Av)(S,1);E.version=w;const v=u.get(_);v&&e.remove(v),u.set(_,E)}function x(_){const S=u.get(_);if(S){const M=_.index;M!==null&&S.version<M.version&&g(_)}else g(_);return u.get(_)}return{get:p,update:m,getWireframeAttribute:x}}function sT(r,e,i){let s;function l(S){s=S}let u,d;function p(S){u=S.type,d=S.bytesPerElement}function m(S,M){r.drawElements(s,M,u,S*d),i.update(M,s,1)}function g(S,M,R){R!==0&&(r.drawElementsInstanced(s,M,u,S*d,R),i.update(M,s,R))}function x(S,M,R){if(R===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,u,S,0,R);let E=0;for(let v=0;v<R;v++)E+=M[v];i.update(E,s,1)}function _(S,M,R,w){if(R===0)return;const E=e.get("WEBGL_multi_draw");if(E===null)for(let v=0;v<S.length;v++)g(S[v]/d,M[v],w[v]);else{E.multiDrawElementsInstancedWEBGL(s,M,0,u,S,0,w,0,R);let v=0;for(let I=0;I<R;I++)v+=M[I]*w[I];i.update(v,s,1)}}this.setMode=l,this.setIndex=p,this.render=m,this.renderInstances=g,this.renderMultiDraw=x,this.renderMultiDrawInstances=_}function rT(r){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,d,p){switch(i.calls++,d){case r.TRIANGLES:i.triangles+=p*(u/3);break;case r.LINES:i.lines+=p*(u/2);break;case r.LINE_STRIP:i.lines+=p*(u-1);break;case r.LINE_LOOP:i.lines+=p*u;break;case r.POINTS:i.points+=p*u;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function oT(r,e,i){const s=new WeakMap,l=new tn;function u(d,p,m){const g=d.morphTargetInfluences,x=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,_=x!==void 0?x.length:0;let S=s.get(p);if(S===void 0||S.count!==_){let T=function(){q.dispose(),s.delete(p),p.removeEventListener("dispose",T)};var M=T;S!==void 0&&S.texture.dispose();const R=p.morphAttributes.position!==void 0,w=p.morphAttributes.normal!==void 0,E=p.morphAttributes.color!==void 0,v=p.morphAttributes.position||[],I=p.morphAttributes.normal||[],U=p.morphAttributes.color||[];let D=0;R===!0&&(D=1),w===!0&&(D=2),E===!0&&(D=3);let j=p.attributes.position.count*D,B=1;j>e.maxTextureSize&&(B=Math.ceil(j/e.maxTextureSize),j=e.maxTextureSize);const O=new Float32Array(j*B*4*_),q=new yv(O,j,B,_);q.type=ha,q.needsUpdate=!0;const N=D*4;for(let P=0;P<_;P++){const J=v[P],ne=I[P],he=U[P],ge=j*B*4*P;for(let F=0;F<J.count;F++){const Q=F*N;R===!0&&(l.fromBufferAttribute(J,F),O[ge+Q+0]=l.x,O[ge+Q+1]=l.y,O[ge+Q+2]=l.z,O[ge+Q+3]=0),w===!0&&(l.fromBufferAttribute(ne,F),O[ge+Q+4]=l.x,O[ge+Q+5]=l.y,O[ge+Q+6]=l.z,O[ge+Q+7]=0),E===!0&&(l.fromBufferAttribute(he,F),O[ge+Q+8]=l.x,O[ge+Q+9]=l.y,O[ge+Q+10]=l.z,O[ge+Q+11]=he.itemSize===4?l.w:1)}}S={count:_,texture:q,size:new ut(j,B)},s.set(p,S),p.addEventListener("dispose",T)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)m.getUniforms().setValue(r,"morphTexture",d.morphTexture,i);else{let R=0;for(let E=0;E<g.length;E++)R+=g[E];const w=p.morphTargetsRelative?1:1-R;m.getUniforms().setValue(r,"morphTargetBaseInfluence",w),m.getUniforms().setValue(r,"morphTargetInfluences",g)}m.getUniforms().setValue(r,"morphTargetsTexture",S.texture,i),m.getUniforms().setValue(r,"morphTargetsTextureSize",S.size)}return{update:u}}function lT(r,e,i,s){let l=new WeakMap;function u(m){const g=s.render.frame,x=m.geometry,_=e.get(m,x);if(l.get(_)!==g&&(e.update(_),l.set(_,g)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),l.get(m)!==g&&(i.update(m.instanceMatrix,r.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,r.ARRAY_BUFFER),l.set(m,g))),m.isSkinnedMesh){const S=m.skeleton;l.get(S)!==g&&(S.update(),l.set(S,g))}return _}function d(){l=new WeakMap}function p(m){const g=m.target;g.removeEventListener("dispose",p),i.remove(g.instanceMatrix),g.instanceColor!==null&&i.remove(g.instanceColor)}return{update:u,dispose:d}}const Pv=new Qn,C0=new Uv(1,1),zv=new yv,Iv=new Sv,Bv=new Dv,w0=[],D0=[],N0=new Float32Array(16),U0=new Float32Array(9),L0=new Float32Array(4);function Gr(r,e,i){const s=r[0];if(s<=0||s>0)return r;const l=e*i;let u=w0[l];if(u===void 0&&(u=new Float32Array(l),w0[l]=u),e!==0){s.toArray(u,0);for(let d=1,p=0;d!==e;++d)p+=i,r[d].toArray(u,p)}return u}function gn(r,e){if(r.length!==e.length)return!1;for(let i=0,s=r.length;i<s;i++)if(r[i]!==e[i])return!1;return!0}function _n(r,e){for(let i=0,s=e.length;i<s;i++)r[i]=e[i]}function Zc(r,e){let i=D0[e];i===void 0&&(i=new Int32Array(e),D0[e]=i);for(let s=0;s!==e;++s)i[s]=r.allocateTextureUnit();return i}function cT(r,e){const i=this.cache;i[0]!==e&&(r.uniform1f(this.addr,e),i[0]=e)}function uT(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(gn(i,e))return;r.uniform2fv(this.addr,e),_n(i,e)}}function fT(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(gn(i,e))return;r.uniform3fv(this.addr,e),_n(i,e)}}function hT(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(gn(i,e))return;r.uniform4fv(this.addr,e),_n(i,e)}}function dT(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(gn(i,e))return;r.uniformMatrix2fv(this.addr,!1,e),_n(i,e)}else{if(gn(i,s))return;L0.set(s),r.uniformMatrix2fv(this.addr,!1,L0),_n(i,s)}}function pT(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(gn(i,e))return;r.uniformMatrix3fv(this.addr,!1,e),_n(i,e)}else{if(gn(i,s))return;U0.set(s),r.uniformMatrix3fv(this.addr,!1,U0),_n(i,s)}}function mT(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(gn(i,e))return;r.uniformMatrix4fv(this.addr,!1,e),_n(i,e)}else{if(gn(i,s))return;N0.set(s),r.uniformMatrix4fv(this.addr,!1,N0),_n(i,s)}}function gT(r,e){const i=this.cache;i[0]!==e&&(r.uniform1i(this.addr,e),i[0]=e)}function _T(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(gn(i,e))return;r.uniform2iv(this.addr,e),_n(i,e)}}function vT(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(gn(i,e))return;r.uniform3iv(this.addr,e),_n(i,e)}}function xT(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(gn(i,e))return;r.uniform4iv(this.addr,e),_n(i,e)}}function yT(r,e){const i=this.cache;i[0]!==e&&(r.uniform1ui(this.addr,e),i[0]=e)}function ST(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(gn(i,e))return;r.uniform2uiv(this.addr,e),_n(i,e)}}function MT(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(gn(i,e))return;r.uniform3uiv(this.addr,e),_n(i,e)}}function ET(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(gn(i,e))return;r.uniform4uiv(this.addr,e),_n(i,e)}}function bT(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l);let u;this.type===r.SAMPLER_2D_SHADOW?(C0.compareFunction=vv,u=C0):u=Pv,i.setTexture2D(e||u,l)}function TT(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||Iv,l)}function AT(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||Bv,l)}function RT(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||zv,l)}function CT(r){switch(r){case 5126:return cT;case 35664:return uT;case 35665:return fT;case 35666:return hT;case 35674:return dT;case 35675:return pT;case 35676:return mT;case 5124:case 35670:return gT;case 35667:case 35671:return _T;case 35668:case 35672:return vT;case 35669:case 35673:return xT;case 5125:return yT;case 36294:return ST;case 36295:return MT;case 36296:return ET;case 35678:case 36198:case 36298:case 36306:case 35682:return bT;case 35679:case 36299:case 36307:return TT;case 35680:case 36300:case 36308:case 36293:return AT;case 36289:case 36303:case 36311:case 36292:return RT}}function wT(r,e){r.uniform1fv(this.addr,e)}function DT(r,e){const i=Gr(e,this.size,2);r.uniform2fv(this.addr,i)}function NT(r,e){const i=Gr(e,this.size,3);r.uniform3fv(this.addr,i)}function UT(r,e){const i=Gr(e,this.size,4);r.uniform4fv(this.addr,i)}function LT(r,e){const i=Gr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,i)}function OT(r,e){const i=Gr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,i)}function PT(r,e){const i=Gr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,i)}function zT(r,e){r.uniform1iv(this.addr,e)}function IT(r,e){r.uniform2iv(this.addr,e)}function BT(r,e){r.uniform3iv(this.addr,e)}function FT(r,e){r.uniform4iv(this.addr,e)}function HT(r,e){r.uniform1uiv(this.addr,e)}function jT(r,e){r.uniform2uiv(this.addr,e)}function VT(r,e){r.uniform3uiv(this.addr,e)}function GT(r,e){r.uniform4uiv(this.addr,e)}function kT(r,e,i){const s=this.cache,l=e.length,u=Zc(i,l);gn(s,u)||(r.uniform1iv(this.addr,u),_n(s,u));for(let d=0;d!==l;++d)i.setTexture2D(e[d]||Pv,u[d])}function XT(r,e,i){const s=this.cache,l=e.length,u=Zc(i,l);gn(s,u)||(r.uniform1iv(this.addr,u),_n(s,u));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||Iv,u[d])}function qT(r,e,i){const s=this.cache,l=e.length,u=Zc(i,l);gn(s,u)||(r.uniform1iv(this.addr,u),_n(s,u));for(let d=0;d!==l;++d)i.setTextureCube(e[d]||Bv,u[d])}function WT(r,e,i){const s=this.cache,l=e.length,u=Zc(i,l);gn(s,u)||(r.uniform1iv(this.addr,u),_n(s,u));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||zv,u[d])}function YT(r){switch(r){case 5126:return wT;case 35664:return DT;case 35665:return NT;case 35666:return UT;case 35674:return LT;case 35675:return OT;case 35676:return PT;case 5124:case 35670:return zT;case 35667:case 35671:return IT;case 35668:case 35672:return BT;case 35669:case 35673:return FT;case 5125:return HT;case 36294:return jT;case 36295:return VT;case 36296:return GT;case 35678:case 36198:case 36298:case 36306:case 35682:return kT;case 35679:case 36299:case 36307:return XT;case 35680:case 36300:case 36308:case 36293:return qT;case 36289:case 36303:case 36311:case 36292:return WT}}class ZT{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=CT(i.type)}}class KT{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=YT(i.type)}}class QT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let u=0,d=l.length;u!==d;++u){const p=l[u];p.setValue(e,i[p.id],s)}}}const Fh=/(\w+)(\])?(\[|\.)?/g;function O0(r,e){r.seq.push(e),r.map[e.id]=e}function JT(r,e,i){const s=r.name,l=s.length;for(Fh.lastIndex=0;;){const u=Fh.exec(s),d=Fh.lastIndex;let p=u[1];const m=u[2]==="]",g=u[3];if(m&&(p=p|0),g===void 0||g==="["&&d+2===l){O0(i,g===void 0?new ZT(p,r,e):new KT(p,r,e));break}else{let _=i.map[p];_===void 0&&(_=new QT(p),O0(i,_)),i=_}}}class Fc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const u=e.getActiveUniform(i,l),d=e.getUniformLocation(i,u.name);JT(u,d,this)}}setValue(e,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let u=0,d=i.length;u!==d;++u){const p=i[u],m=s[p.id];m.needsUpdate!==!1&&p.setValue(e,m.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,u=e.length;l!==u;++l){const d=e[l];d.id in i&&s.push(d)}return s}}function P0(r,e,i){const s=r.createShader(e);return r.shaderSource(s,i),r.compileShader(s),s}const $T=37297;let eA=0;function tA(r,e){const i=r.split(`
`),s=[],l=Math.max(e-6,0),u=Math.min(e+6,i.length);for(let d=l;d<u;d++){const p=d+1;s.push(`${p===e?">":" "} ${p}: ${i[d]}`)}return s.join(`
`)}const z0=new ht;function nA(r){Nt._getMatrix(z0,Nt.workingColorSpace,r);const e=`mat3( ${z0.elements.map(i=>i.toFixed(4))} )`;switch(Nt.getTransfer(r)){case Vc:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function I0(r,e,i){const s=r.getShaderParameter(e,r.COMPILE_STATUS),l=r.getShaderInfoLog(e).trim();if(s&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const d=parseInt(u[1]);return i.toUpperCase()+`

`+l+`

`+tA(r.getShaderSource(e),d)}else return l}function iA(r,e){const i=nA(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function aA(r,e){let i;switch(e){case oM:i="Linear";break;case lM:i="Reinhard";break;case cM:i="Cineon";break;case uM:i="ACESFilmic";break;case hM:i="AgX";break;case dM:i="Neutral";break;case fM:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+r+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Nc=new te;function sA(){Nt.getLuminanceCoefficients(Nc);const r=Nc.x.toFixed(4),e=Nc.y.toFixed(4),i=Nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rA(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function oA(r){const e=[];for(const i in r){const s=r[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function lA(r,e){const i={},s=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=r.getActiveAttrib(e,l),d=u.name;let p=1;u.type===r.FLOAT_MAT2&&(p=2),u.type===r.FLOAT_MAT3&&(p=3),u.type===r.FLOAT_MAT4&&(p=4),i[d]={type:u.type,location:r.getAttribLocation(e,d),locationSize:p}}return i}function qo(r){return r!==""}function B0(r,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function F0(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const cA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ud(r){return r.replace(cA,fA)}const uA=new Map;function fA(r,e){let i=dt[e];if(i===void 0){const s=uA.get(e);if(s!==void 0)i=dt[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Ud(i)}const hA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function H0(r){return r.replace(hA,dA)}function dA(r,e,i,s){let l="";for(let u=parseInt(e);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function j0(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function pA(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===ov?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===HS?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ua&&(e="SHADOWMAP_TYPE_VSM"),e}function mA(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case zr:case Ir:e="ENVMAP_TYPE_CUBE";break;case Wc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gA(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Ir:e="ENVMAP_MODE_REFRACTION";break}return e}function _A(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case lv:e="ENVMAP_BLENDING_MULTIPLY";break;case sM:e="ENVMAP_BLENDING_MIX";break;case rM:e="ENVMAP_BLENDING_ADD";break}return e}function vA(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function xA(r,e,i,s){const l=r.getContext(),u=i.defines;let d=i.vertexShader,p=i.fragmentShader;const m=pA(i),g=mA(i),x=gA(i),_=_A(i),S=vA(i),M=rA(i),R=oA(u),w=l.createProgram();let E,v,I=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(E=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,R].filter(qo).join(`
`),E.length>0&&(E+=`
`),v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,R].filter(qo).join(`
`),v.length>0&&(v+=`
`)):(E=[j0(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,R,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+x:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),v=[j0(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,R,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+x:"",i.envMap?"#define "+_:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Za?"#define TONE_MAPPING":"",i.toneMapping!==Za?dt.tonemapping_pars_fragment:"",i.toneMapping!==Za?aA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,iA("linearToOutputTexel",i.outputColorSpace),sA(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(qo).join(`
`)),d=Ud(d),d=B0(d,i),d=F0(d,i),p=Ud(p),p=B0(p,i),p=F0(p,i),d=H0(d),p=H0(p),i.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,E=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,v=["#define varying in",i.glslVersion===Dd?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Dd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const U=I+E+d,D=I+v+p,j=P0(l,l.VERTEX_SHADER,U),B=P0(l,l.FRAGMENT_SHADER,D);l.attachShader(w,j),l.attachShader(w,B),i.index0AttributeName!==void 0?l.bindAttribLocation(w,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(w,0,"position"),l.linkProgram(w);function O(P){if(r.debug.checkShaderErrors){const J=l.getProgramInfoLog(w).trim(),ne=l.getShaderInfoLog(j).trim(),he=l.getShaderInfoLog(B).trim();let ge=!0,F=!0;if(l.getProgramParameter(w,l.LINK_STATUS)===!1)if(ge=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(l,w,j,B);else{const Q=I0(l,j,"vertex"),K=I0(l,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(w,l.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+J+`
`+Q+`
`+K)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(ne===""||he==="")&&(F=!1);F&&(P.diagnostics={runnable:ge,programLog:J,vertexShader:{log:ne,prefix:E},fragmentShader:{log:he,prefix:v}})}l.deleteShader(j),l.deleteShader(B),q=new Fc(l,w),N=lA(l,w)}let q;this.getUniforms=function(){return q===void 0&&O(this),q};let N;this.getAttributes=function(){return N===void 0&&O(this),N};let T=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=l.getProgramParameter(w,$T)),T},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(w),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=eA++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=j,this.fragmentShader=B,this}let yA=0;class SA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),u=this._getShaderStage(s),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(u)===!1&&(d.add(u),u.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new MA(e),i.set(e,s)),s}}class MA{constructor(e){this.id=yA++,this.code=e,this.usedTimes=0}}function EA(r,e,i,s,l,u,d){const p=new Ev,m=new SA,g=new Set,x=[],_=l.logarithmicDepthBuffer,S=l.vertexTextures;let M=l.precision;const R={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(N){return g.add(N),N===0?"uv":`uv${N}`}function E(N,T,P,J,ne){const he=J.fog,ge=ne.geometry,F=N.isMeshStandardMaterial?J.environment:null,Q=(N.isMeshStandardMaterial?i:e).get(N.envMap||F),K=Q&&Q.mapping===Wc?Q.image.height:null,Se=R[N.type];N.precision!==null&&(M=l.getMaxPrecision(N.precision),M!==N.precision&&console.warn("THREE.WebGLProgram.getParameters:",N.precision,"not supported, using",M,"instead."));const Re=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,L=Re!==void 0?Re.length:0;let ie=0;ge.morphAttributes.position!==void 0&&(ie=1),ge.morphAttributes.normal!==void 0&&(ie=2),ge.morphAttributes.color!==void 0&&(ie=3);let xe,Z,fe,Ae;if(Se){const Rt=Fi[Se];xe=Rt.vertexShader,Z=Rt.fragmentShader}else xe=N.vertexShader,Z=N.fragmentShader,m.update(N),fe=m.getVertexShaderID(N),Ae=m.getFragmentShaderID(N);const Me=r.getRenderTarget(),Pe=r.state.buffers.depth.getReversed(),Xe=ne.isInstancedMesh===!0,et=ne.isBatchedMesh===!0,Pt=!!N.map,Xt=!!N.matcap,bt=!!Q,V=!!N.aoMap,hn=!!N.lightMap,Mt=!!N.bumpMap,zt=!!N.normalMap,ke=!!N.displacementMap,vt=!!N.emissiveMap,Qe=!!N.metalnessMap,ot=!!N.roughnessMap,an=N.anisotropy>0,z=N.clearcoat>0,b=N.dispersion>0,ae=N.iridescence>0,pe=N.sheen>0,ve=N.transmission>0,ce=an&&!!N.anisotropyMap,qe=z&&!!N.clearcoatMap,De=z&&!!N.clearcoatNormalMap,Ve=z&&!!N.clearcoatRoughnessMap,We=ae&&!!N.iridescenceMap,ye=ae&&!!N.iridescenceThicknessMap,we=pe&&!!N.sheenColorMap,Ye=pe&&!!N.sheenRoughnessMap,je=!!N.specularMap,Ne=!!N.specularColorMap,at=!!N.specularIntensityMap,k=ve&&!!N.transmissionMap,Ue=ve&&!!N.thicknessMap,Ee=!!N.gradientMap,Be=!!N.alphaMap,be=N.alphaTest>0,_e=!!N.alphaHash,Fe=!!N.extensions;let st=Za;N.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(st=r.toneMapping);const It={shaderID:Se,shaderType:N.type,shaderName:N.name,vertexShader:xe,fragmentShader:Z,defines:N.defines,customVertexShaderID:fe,customFragmentShaderID:Ae,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:M,batching:et,batchingColor:et&&ne._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&ne.instanceColor!==null,instancingMorph:Xe&&ne.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:Me===null?r.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:Br,alphaToCoverage:!!N.alphaToCoverage,map:Pt,matcap:Xt,envMap:bt,envMapMode:bt&&Q.mapping,envMapCubeUVHeight:K,aoMap:V,lightMap:hn,bumpMap:Mt,normalMap:zt,displacementMap:S&&ke,emissiveMap:vt,normalMapObjectSpace:zt&&N.normalMapType===_M,normalMapTangentSpace:zt&&N.normalMapType===_v,metalnessMap:Qe,roughnessMap:ot,anisotropy:an,anisotropyMap:ce,clearcoat:z,clearcoatMap:qe,clearcoatNormalMap:De,clearcoatRoughnessMap:Ve,dispersion:b,iridescence:ae,iridescenceMap:We,iridescenceThicknessMap:ye,sheen:pe,sheenColorMap:we,sheenRoughnessMap:Ye,specularMap:je,specularColorMap:Ne,specularIntensityMap:at,transmission:ve,transmissionMap:k,thicknessMap:Ue,gradientMap:Ee,opaque:N.transparent===!1&&N.blending===Ur&&N.alphaToCoverage===!1,alphaMap:Be,alphaTest:be,alphaHash:_e,combine:N.combine,mapUv:Pt&&w(N.map.channel),aoMapUv:V&&w(N.aoMap.channel),lightMapUv:hn&&w(N.lightMap.channel),bumpMapUv:Mt&&w(N.bumpMap.channel),normalMapUv:zt&&w(N.normalMap.channel),displacementMapUv:ke&&w(N.displacementMap.channel),emissiveMapUv:vt&&w(N.emissiveMap.channel),metalnessMapUv:Qe&&w(N.metalnessMap.channel),roughnessMapUv:ot&&w(N.roughnessMap.channel),anisotropyMapUv:ce&&w(N.anisotropyMap.channel),clearcoatMapUv:qe&&w(N.clearcoatMap.channel),clearcoatNormalMapUv:De&&w(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ve&&w(N.clearcoatRoughnessMap.channel),iridescenceMapUv:We&&w(N.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&w(N.iridescenceThicknessMap.channel),sheenColorMapUv:we&&w(N.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&w(N.sheenRoughnessMap.channel),specularMapUv:je&&w(N.specularMap.channel),specularColorMapUv:Ne&&w(N.specularColorMap.channel),specularIntensityMapUv:at&&w(N.specularIntensityMap.channel),transmissionMapUv:k&&w(N.transmissionMap.channel),thicknessMapUv:Ue&&w(N.thicknessMap.channel),alphaMapUv:Be&&w(N.alphaMap.channel),vertexTangents:!!ge.attributes.tangent&&(zt||an),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,pointsUvs:ne.isPoints===!0&&!!ge.attributes.uv&&(Pt||Be),fog:!!he,useFog:N.fog===!0,fogExp2:!!he&&he.isFogExp2,flatShading:N.flatShading===!0,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:Pe,skinning:ne.isSkinnedMesh===!0,morphTargets:ge.morphAttributes.position!==void 0,morphNormals:ge.morphAttributes.normal!==void 0,morphColors:ge.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:ie,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:N.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:st,decodeVideoTexture:Pt&&N.map.isVideoTexture===!0&&Nt.getTransfer(N.map.colorSpace)===Gt,decodeVideoTextureEmissive:vt&&N.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(N.emissiveMap.colorSpace)===Gt,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===Di,flipSided:N.side===Fn,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionClipCullDistance:Fe&&N.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&N.extensions.multiDraw===!0||et)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()};return It.vertexUv1s=g.has(1),It.vertexUv2s=g.has(2),It.vertexUv3s=g.has(3),g.clear(),It}function v(N){const T=[];if(N.shaderID?T.push(N.shaderID):(T.push(N.customVertexShaderID),T.push(N.customFragmentShaderID)),N.defines!==void 0)for(const P in N.defines)T.push(P),T.push(N.defines[P]);return N.isRawShaderMaterial===!1&&(I(T,N),U(T,N),T.push(r.outputColorSpace)),T.push(N.customProgramCacheKey),T.join()}function I(N,T){N.push(T.precision),N.push(T.outputColorSpace),N.push(T.envMapMode),N.push(T.envMapCubeUVHeight),N.push(T.mapUv),N.push(T.alphaMapUv),N.push(T.lightMapUv),N.push(T.aoMapUv),N.push(T.bumpMapUv),N.push(T.normalMapUv),N.push(T.displacementMapUv),N.push(T.emissiveMapUv),N.push(T.metalnessMapUv),N.push(T.roughnessMapUv),N.push(T.anisotropyMapUv),N.push(T.clearcoatMapUv),N.push(T.clearcoatNormalMapUv),N.push(T.clearcoatRoughnessMapUv),N.push(T.iridescenceMapUv),N.push(T.iridescenceThicknessMapUv),N.push(T.sheenColorMapUv),N.push(T.sheenRoughnessMapUv),N.push(T.specularMapUv),N.push(T.specularColorMapUv),N.push(T.specularIntensityMapUv),N.push(T.transmissionMapUv),N.push(T.thicknessMapUv),N.push(T.combine),N.push(T.fogExp2),N.push(T.sizeAttenuation),N.push(T.morphTargetsCount),N.push(T.morphAttributeCount),N.push(T.numDirLights),N.push(T.numPointLights),N.push(T.numSpotLights),N.push(T.numSpotLightMaps),N.push(T.numHemiLights),N.push(T.numRectAreaLights),N.push(T.numDirLightShadows),N.push(T.numPointLightShadows),N.push(T.numSpotLightShadows),N.push(T.numSpotLightShadowsWithMaps),N.push(T.numLightProbes),N.push(T.shadowMapType),N.push(T.toneMapping),N.push(T.numClippingPlanes),N.push(T.numClipIntersection),N.push(T.depthPacking)}function U(N,T){p.disableAll(),T.supportsVertexTextures&&p.enable(0),T.instancing&&p.enable(1),T.instancingColor&&p.enable(2),T.instancingMorph&&p.enable(3),T.matcap&&p.enable(4),T.envMap&&p.enable(5),T.normalMapObjectSpace&&p.enable(6),T.normalMapTangentSpace&&p.enable(7),T.clearcoat&&p.enable(8),T.iridescence&&p.enable(9),T.alphaTest&&p.enable(10),T.vertexColors&&p.enable(11),T.vertexAlphas&&p.enable(12),T.vertexUv1s&&p.enable(13),T.vertexUv2s&&p.enable(14),T.vertexUv3s&&p.enable(15),T.vertexTangents&&p.enable(16),T.anisotropy&&p.enable(17),T.alphaHash&&p.enable(18),T.batching&&p.enable(19),T.dispersion&&p.enable(20),T.batchingColor&&p.enable(21),N.push(p.mask),p.disableAll(),T.fog&&p.enable(0),T.useFog&&p.enable(1),T.flatShading&&p.enable(2),T.logarithmicDepthBuffer&&p.enable(3),T.reverseDepthBuffer&&p.enable(4),T.skinning&&p.enable(5),T.morphTargets&&p.enable(6),T.morphNormals&&p.enable(7),T.morphColors&&p.enable(8),T.premultipliedAlpha&&p.enable(9),T.shadowMapEnabled&&p.enable(10),T.doubleSided&&p.enable(11),T.flipSided&&p.enable(12),T.useDepthPacking&&p.enable(13),T.dithering&&p.enable(14),T.transmission&&p.enable(15),T.sheen&&p.enable(16),T.opaque&&p.enable(17),T.pointsUvs&&p.enable(18),T.decodeVideoTexture&&p.enable(19),T.decodeVideoTextureEmissive&&p.enable(20),T.alphaToCoverage&&p.enable(21),N.push(p.mask)}function D(N){const T=R[N.type];let P;if(T){const J=Fi[T];P=YM.clone(J.uniforms)}else P=N.uniforms;return P}function j(N,T){let P;for(let J=0,ne=x.length;J<ne;J++){const he=x[J];if(he.cacheKey===T){P=he,++P.usedTimes;break}}return P===void 0&&(P=new xA(r,T,N,u),x.push(P)),P}function B(N){if(--N.usedTimes===0){const T=x.indexOf(N);x[T]=x[x.length-1],x.pop(),N.destroy()}}function O(N){m.remove(N)}function q(){m.dispose()}return{getParameters:E,getProgramCacheKey:v,getUniforms:D,acquireProgram:j,releaseProgram:B,releaseShaderCache:O,programs:x,dispose:q}}function bA(){let r=new WeakMap;function e(d){return r.has(d)}function i(d){let p=r.get(d);return p===void 0&&(p={},r.set(d,p)),p}function s(d){r.delete(d)}function l(d,p,m){r.get(d)[p]=m}function u(){r=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:u}}function TA(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function V0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function G0(){const r=[];let e=0;const i=[],s=[],l=[];function u(){e=0,i.length=0,s.length=0,l.length=0}function d(_,S,M,R,w,E){let v=r[e];return v===void 0?(v={id:_.id,object:_,geometry:S,material:M,groupOrder:R,renderOrder:_.renderOrder,z:w,group:E},r[e]=v):(v.id=_.id,v.object=_,v.geometry=S,v.material=M,v.groupOrder=R,v.renderOrder=_.renderOrder,v.z=w,v.group=E),e++,v}function p(_,S,M,R,w,E){const v=d(_,S,M,R,w,E);M.transmission>0?s.push(v):M.transparent===!0?l.push(v):i.push(v)}function m(_,S,M,R,w,E){const v=d(_,S,M,R,w,E);M.transmission>0?s.unshift(v):M.transparent===!0?l.unshift(v):i.unshift(v)}function g(_,S){i.length>1&&i.sort(_||TA),s.length>1&&s.sort(S||V0),l.length>1&&l.sort(S||V0)}function x(){for(let _=e,S=r.length;_<S;_++){const M=r[_];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:p,unshift:m,finish:x,sort:g}}function AA(){let r=new WeakMap;function e(s,l){const u=r.get(s);let d;return u===void 0?(d=new G0,r.set(s,[d])):l>=u.length?(d=new G0,u.push(d)):d=u[l],d}function i(){r=new WeakMap}return{get:e,dispose:i}}function RA(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new te,color:new St};break;case"SpotLight":i={position:new te,direction:new te,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new te,color:new St,distance:0,decay:0};break;case"HemisphereLight":i={direction:new te,skyColor:new St,groundColor:new St};break;case"RectAreaLight":i={color:new St,position:new te,halfWidth:new te,halfHeight:new te};break}return r[e.id]=i,i}}}function CA(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=i,i}}}let wA=0;function DA(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function NA(r){const e=new RA,i=CA(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)s.probe.push(new te);const l=new te,u=new nn,d=new nn;function p(g){let x=0,_=0,S=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let M=0,R=0,w=0,E=0,v=0,I=0,U=0,D=0,j=0,B=0,O=0;g.sort(DA);for(let N=0,T=g.length;N<T;N++){const P=g[N],J=P.color,ne=P.intensity,he=P.distance,ge=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)x+=J.r*ne,_+=J.g*ne,S+=J.b*ne;else if(P.isLightProbe){for(let F=0;F<9;F++)s.probe[F].addScaledVector(P.sh.coefficients[F],ne);O++}else if(P.isDirectionalLight){const F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Q=P.shadow,K=i.get(P);K.shadowIntensity=Q.intensity,K.shadowBias=Q.bias,K.shadowNormalBias=Q.normalBias,K.shadowRadius=Q.radius,K.shadowMapSize=Q.mapSize,s.directionalShadow[M]=K,s.directionalShadowMap[M]=ge,s.directionalShadowMatrix[M]=P.shadow.matrix,I++}s.directional[M]=F,M++}else if(P.isSpotLight){const F=e.get(P);F.position.setFromMatrixPosition(P.matrixWorld),F.color.copy(J).multiplyScalar(ne),F.distance=he,F.coneCos=Math.cos(P.angle),F.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),F.decay=P.decay,s.spot[w]=F;const Q=P.shadow;if(P.map&&(s.spotLightMap[j]=P.map,j++,Q.updateMatrices(P),P.castShadow&&B++),s.spotLightMatrix[w]=Q.matrix,P.castShadow){const K=i.get(P);K.shadowIntensity=Q.intensity,K.shadowBias=Q.bias,K.shadowNormalBias=Q.normalBias,K.shadowRadius=Q.radius,K.shadowMapSize=Q.mapSize,s.spotShadow[w]=K,s.spotShadowMap[w]=ge,D++}w++}else if(P.isRectAreaLight){const F=e.get(P);F.color.copy(J).multiplyScalar(ne),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),s.rectArea[E]=F,E++}else if(P.isPointLight){const F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),F.distance=P.distance,F.decay=P.decay,P.castShadow){const Q=P.shadow,K=i.get(P);K.shadowIntensity=Q.intensity,K.shadowBias=Q.bias,K.shadowNormalBias=Q.normalBias,K.shadowRadius=Q.radius,K.shadowMapSize=Q.mapSize,K.shadowCameraNear=Q.camera.near,K.shadowCameraFar=Q.camera.far,s.pointShadow[R]=K,s.pointShadowMap[R]=ge,s.pointShadowMatrix[R]=P.shadow.matrix,U++}s.point[R]=F,R++}else if(P.isHemisphereLight){const F=e.get(P);F.skyColor.copy(P.color).multiplyScalar(ne),F.groundColor.copy(P.groundColor).multiplyScalar(ne),s.hemi[v]=F,v++}}E>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Oe.LTC_FLOAT_1,s.rectAreaLTC2=Oe.LTC_FLOAT_2):(s.rectAreaLTC1=Oe.LTC_HALF_1,s.rectAreaLTC2=Oe.LTC_HALF_2)),s.ambient[0]=x,s.ambient[1]=_,s.ambient[2]=S;const q=s.hash;(q.directionalLength!==M||q.pointLength!==R||q.spotLength!==w||q.rectAreaLength!==E||q.hemiLength!==v||q.numDirectionalShadows!==I||q.numPointShadows!==U||q.numSpotShadows!==D||q.numSpotMaps!==j||q.numLightProbes!==O)&&(s.directional.length=M,s.spot.length=w,s.rectArea.length=E,s.point.length=R,s.hemi.length=v,s.directionalShadow.length=I,s.directionalShadowMap.length=I,s.pointShadow.length=U,s.pointShadowMap.length=U,s.spotShadow.length=D,s.spotShadowMap.length=D,s.directionalShadowMatrix.length=I,s.pointShadowMatrix.length=U,s.spotLightMatrix.length=D+j-B,s.spotLightMap.length=j,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=O,q.directionalLength=M,q.pointLength=R,q.spotLength=w,q.rectAreaLength=E,q.hemiLength=v,q.numDirectionalShadows=I,q.numPointShadows=U,q.numSpotShadows=D,q.numSpotMaps=j,q.numLightProbes=O,s.version=wA++)}function m(g,x){let _=0,S=0,M=0,R=0,w=0;const E=x.matrixWorldInverse;for(let v=0,I=g.length;v<I;v++){const U=g[v];if(U.isDirectionalLight){const D=s.directional[_];D.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(E),_++}else if(U.isSpotLight){const D=s.spot[M];D.position.setFromMatrixPosition(U.matrixWorld),D.position.applyMatrix4(E),D.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(E),M++}else if(U.isRectAreaLight){const D=s.rectArea[R];D.position.setFromMatrixPosition(U.matrixWorld),D.position.applyMatrix4(E),d.identity(),u.copy(U.matrixWorld),u.premultiply(E),d.extractRotation(u),D.halfWidth.set(U.width*.5,0,0),D.halfHeight.set(0,U.height*.5,0),D.halfWidth.applyMatrix4(d),D.halfHeight.applyMatrix4(d),R++}else if(U.isPointLight){const D=s.point[S];D.position.setFromMatrixPosition(U.matrixWorld),D.position.applyMatrix4(E),S++}else if(U.isHemisphereLight){const D=s.hemi[w];D.direction.setFromMatrixPosition(U.matrixWorld),D.direction.transformDirection(E),w++}}}return{setup:p,setupView:m,state:s}}function k0(r){const e=new NA(r),i=[],s=[];function l(x){g.camera=x,i.length=0,s.length=0}function u(x){i.push(x)}function d(x){s.push(x)}function p(){e.setup(i)}function m(x){e.setupView(i,x)}const g={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:g,setupLights:p,setupLightsView:m,pushLight:u,pushShadow:d}}function UA(r){let e=new WeakMap;function i(l,u=0){const d=e.get(l);let p;return d===void 0?(p=new k0(r),e.set(l,[p])):u>=d.length?(p=new k0(r),d.push(p)):p=d[u],p}function s(){e=new WeakMap}return{get:i,dispose:s}}const LA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,OA=`uniform sampler2D shadow_pass;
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
}`;function PA(r,e,i){let s=new Wd;const l=new ut,u=new ut,d=new tn,p=new a1({depthPacking:gM}),m=new s1,g={},x=i.maxTextureSize,_={[Ka]:Fn,[Fn]:Ka,[Di]:Di},S=new ma({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:LA,fragmentShader:OA}),M=S.clone();M.defines.HORIZONTAL_PASS=1;const R=new Qa;R.setAttribute("position",new yi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new xi(R,S),E=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ov;let v=this.type;this.render=function(B,O,q){if(E.enabled===!1||E.autoUpdate===!1&&E.needsUpdate===!1||B.length===0)return;const N=r.getRenderTarget(),T=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),J=r.state;J.setBlending(Ya),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);const ne=v!==ua&&this.type===ua,he=v===ua&&this.type!==ua;for(let ge=0,F=B.length;ge<F;ge++){const Q=B[ge],K=Q.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;l.copy(K.mapSize);const Se=K.getFrameExtents();if(l.multiply(Se),u.copy(K.mapSize),(l.x>x||l.y>x)&&(l.x>x&&(u.x=Math.floor(x/Se.x),l.x=u.x*Se.x,K.mapSize.x=u.x),l.y>x&&(u.y=Math.floor(x/Se.y),l.y=u.y*Se.y,K.mapSize.y=u.y)),K.map===null||ne===!0||he===!0){const L=this.type!==ua?{minFilter:oi,magFilter:oi}:{};K.map!==null&&K.map.dispose(),K.map=new Us(l.x,l.y,L),K.map.texture.name=Q.name+".shadowMap",K.camera.updateProjectionMatrix()}r.setRenderTarget(K.map),r.clear();const Re=K.getViewportCount();for(let L=0;L<Re;L++){const ie=K.getViewport(L);d.set(u.x*ie.x,u.y*ie.y,u.x*ie.z,u.y*ie.w),J.viewport(d),K.updateMatrices(Q,L),s=K.getFrustum(),D(O,q,K.camera,Q,this.type)}K.isPointLightShadow!==!0&&this.type===ua&&I(K,q),K.needsUpdate=!1}v=this.type,E.needsUpdate=!1,r.setRenderTarget(N,T,P)};function I(B,O){const q=e.update(w);S.defines.VSM_SAMPLES!==B.blurSamples&&(S.defines.VSM_SAMPLES=B.blurSamples,M.defines.VSM_SAMPLES=B.blurSamples,S.needsUpdate=!0,M.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new Us(l.x,l.y)),S.uniforms.shadow_pass.value=B.map.texture,S.uniforms.resolution.value=B.mapSize,S.uniforms.radius.value=B.radius,r.setRenderTarget(B.mapPass),r.clear(),r.renderBufferDirect(O,null,q,S,w,null),M.uniforms.shadow_pass.value=B.mapPass.texture,M.uniforms.resolution.value=B.mapSize,M.uniforms.radius.value=B.radius,r.setRenderTarget(B.map),r.clear(),r.renderBufferDirect(O,null,q,M,w,null)}function U(B,O,q,N){let T=null;const P=q.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(P!==void 0)T=P;else if(T=q.isPointLight===!0?m:p,r.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const J=T.uuid,ne=O.uuid;let he=g[J];he===void 0&&(he={},g[J]=he);let ge=he[ne];ge===void 0&&(ge=T.clone(),he[ne]=ge,O.addEventListener("dispose",j)),T=ge}if(T.visible=O.visible,T.wireframe=O.wireframe,N===ua?T.side=O.shadowSide!==null?O.shadowSide:O.side:T.side=O.shadowSide!==null?O.shadowSide:_[O.side],T.alphaMap=O.alphaMap,T.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,T.map=O.map,T.clipShadows=O.clipShadows,T.clippingPlanes=O.clippingPlanes,T.clipIntersection=O.clipIntersection,T.displacementMap=O.displacementMap,T.displacementScale=O.displacementScale,T.displacementBias=O.displacementBias,T.wireframeLinewidth=O.wireframeLinewidth,T.linewidth=O.linewidth,q.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const J=r.properties.get(T);J.light=q}return T}function D(B,O,q,N,T){if(B.visible===!1)return;if(B.layers.test(O.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&T===ua)&&(!B.frustumCulled||s.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,B.matrixWorld);const ne=e.update(B),he=B.material;if(Array.isArray(he)){const ge=ne.groups;for(let F=0,Q=ge.length;F<Q;F++){const K=ge[F],Se=he[K.materialIndex];if(Se&&Se.visible){const Re=U(B,Se,N,T);B.onBeforeShadow(r,B,O,q,ne,Re,K),r.renderBufferDirect(q,null,ne,Re,B,K),B.onAfterShadow(r,B,O,q,ne,Re,K)}}}else if(he.visible){const ge=U(B,he,N,T);B.onBeforeShadow(r,B,O,q,ne,ge,null),r.renderBufferDirect(q,null,ne,ge,B,null),B.onAfterShadow(r,B,O,q,ne,ge,null)}}const J=B.children;for(let ne=0,he=J.length;ne<he;ne++)D(J[ne],O,q,N,T)}function j(B){B.target.removeEventListener("dispose",j);for(const q in g){const N=g[q],T=B.target.uuid;T in N&&(N[T].dispose(),delete N[T])}}}const zA={[Wh]:Yh,[Zh]:Jh,[Kh]:$h,[Pr]:Qh,[Yh]:Wh,[Jh]:Zh,[$h]:Kh,[Qh]:Pr};function IA(r,e){function i(){let k=!1;const Ue=new tn;let Ee=null;const Be=new tn(0,0,0,0);return{setMask:function(be){Ee!==be&&!k&&(r.colorMask(be,be,be,be),Ee=be)},setLocked:function(be){k=be},setClear:function(be,_e,Fe,st,It){It===!0&&(be*=st,_e*=st,Fe*=st),Ue.set(be,_e,Fe,st),Be.equals(Ue)===!1&&(r.clearColor(be,_e,Fe,st),Be.copy(Ue))},reset:function(){k=!1,Ee=null,Be.set(-1,0,0,0)}}}function s(){let k=!1,Ue=!1,Ee=null,Be=null,be=null;return{setReversed:function(_e){if(Ue!==_e){const Fe=e.get("EXT_clip_control");_e?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),Ue=_e;const st=be;be=null,this.setClear(st)}},getReversed:function(){return Ue},setTest:function(_e){_e?Me(r.DEPTH_TEST):Pe(r.DEPTH_TEST)},setMask:function(_e){Ee!==_e&&!k&&(r.depthMask(_e),Ee=_e)},setFunc:function(_e){if(Ue&&(_e=zA[_e]),Be!==_e){switch(_e){case Wh:r.depthFunc(r.NEVER);break;case Yh:r.depthFunc(r.ALWAYS);break;case Zh:r.depthFunc(r.LESS);break;case Pr:r.depthFunc(r.LEQUAL);break;case Kh:r.depthFunc(r.EQUAL);break;case Qh:r.depthFunc(r.GEQUAL);break;case Jh:r.depthFunc(r.GREATER);break;case $h:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Be=_e}},setLocked:function(_e){k=_e},setClear:function(_e){be!==_e&&(Ue&&(_e=1-_e),r.clearDepth(_e),be=_e)},reset:function(){k=!1,Ee=null,Be=null,be=null,Ue=!1}}}function l(){let k=!1,Ue=null,Ee=null,Be=null,be=null,_e=null,Fe=null,st=null,It=null;return{setTest:function(Rt){k||(Rt?Me(r.STENCIL_TEST):Pe(r.STENCIL_TEST))},setMask:function(Rt){Ue!==Rt&&!k&&(r.stencilMask(Rt),Ue=Rt)},setFunc:function(Rt,Sn,Si){(Ee!==Rt||Be!==Sn||be!==Si)&&(r.stencilFunc(Rt,Sn,Si),Ee=Rt,Be=Sn,be=Si)},setOp:function(Rt,Sn,Si){(_e!==Rt||Fe!==Sn||st!==Si)&&(r.stencilOp(Rt,Sn,Si),_e=Rt,Fe=Sn,st=Si)},setLocked:function(Rt){k=Rt},setClear:function(Rt){It!==Rt&&(r.clearStencil(Rt),It=Rt)},reset:function(){k=!1,Ue=null,Ee=null,Be=null,be=null,_e=null,Fe=null,st=null,It=null}}}const u=new i,d=new s,p=new l,m=new WeakMap,g=new WeakMap;let x={},_={},S=new WeakMap,M=[],R=null,w=!1,E=null,v=null,I=null,U=null,D=null,j=null,B=null,O=new St(0,0,0),q=0,N=!1,T=null,P=null,J=null,ne=null,he=null;const ge=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,Q=0;const K=r.getParameter(r.VERSION);K.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(K)[1]),F=Q>=1):K.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),F=Q>=2);let Se=null,Re={};const L=r.getParameter(r.SCISSOR_BOX),ie=r.getParameter(r.VIEWPORT),xe=new tn().fromArray(L),Z=new tn().fromArray(ie);function fe(k,Ue,Ee,Be){const be=new Uint8Array(4),_e=r.createTexture();r.bindTexture(k,_e),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Fe=0;Fe<Ee;Fe++)k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?r.texImage3D(Ue,0,r.RGBA,1,1,Be,0,r.RGBA,r.UNSIGNED_BYTE,be):r.texImage2D(Ue+Fe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,be);return _e}const Ae={};Ae[r.TEXTURE_2D]=fe(r.TEXTURE_2D,r.TEXTURE_2D,1),Ae[r.TEXTURE_CUBE_MAP]=fe(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[r.TEXTURE_2D_ARRAY]=fe(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ae[r.TEXTURE_3D]=fe(r.TEXTURE_3D,r.TEXTURE_3D,1,1),u.setClear(0,0,0,1),d.setClear(1),p.setClear(0),Me(r.DEPTH_TEST),d.setFunc(Pr),Mt(!1),zt(q_),Me(r.CULL_FACE),V(Ya);function Me(k){x[k]!==!0&&(r.enable(k),x[k]=!0)}function Pe(k){x[k]!==!1&&(r.disable(k),x[k]=!1)}function Xe(k,Ue){return _[k]!==Ue?(r.bindFramebuffer(k,Ue),_[k]=Ue,k===r.DRAW_FRAMEBUFFER&&(_[r.FRAMEBUFFER]=Ue),k===r.FRAMEBUFFER&&(_[r.DRAW_FRAMEBUFFER]=Ue),!0):!1}function et(k,Ue){let Ee=M,Be=!1;if(k){Ee=S.get(Ue),Ee===void 0&&(Ee=[],S.set(Ue,Ee));const be=k.textures;if(Ee.length!==be.length||Ee[0]!==r.COLOR_ATTACHMENT0){for(let _e=0,Fe=be.length;_e<Fe;_e++)Ee[_e]=r.COLOR_ATTACHMENT0+_e;Ee.length=be.length,Be=!0}}else Ee[0]!==r.BACK&&(Ee[0]=r.BACK,Be=!0);Be&&r.drawBuffers(Ee)}function Pt(k){return R!==k?(r.useProgram(k),R=k,!0):!1}const Xt={[bs]:r.FUNC_ADD,[VS]:r.FUNC_SUBTRACT,[GS]:r.FUNC_REVERSE_SUBTRACT};Xt[kS]=r.MIN,Xt[XS]=r.MAX;const bt={[qS]:r.ZERO,[WS]:r.ONE,[YS]:r.SRC_COLOR,[Xh]:r.SRC_ALPHA,[eM]:r.SRC_ALPHA_SATURATE,[JS]:r.DST_COLOR,[KS]:r.DST_ALPHA,[ZS]:r.ONE_MINUS_SRC_COLOR,[qh]:r.ONE_MINUS_SRC_ALPHA,[$S]:r.ONE_MINUS_DST_COLOR,[QS]:r.ONE_MINUS_DST_ALPHA,[tM]:r.CONSTANT_COLOR,[nM]:r.ONE_MINUS_CONSTANT_COLOR,[iM]:r.CONSTANT_ALPHA,[aM]:r.ONE_MINUS_CONSTANT_ALPHA};function V(k,Ue,Ee,Be,be,_e,Fe,st,It,Rt){if(k===Ya){w===!0&&(Pe(r.BLEND),w=!1);return}if(w===!1&&(Me(r.BLEND),w=!0),k!==jS){if(k!==E||Rt!==N){if((v!==bs||D!==bs)&&(r.blendEquation(r.FUNC_ADD),v=bs,D=bs),Rt)switch(k){case Ur:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case W_:r.blendFunc(r.ONE,r.ONE);break;case Y_:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Z_:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Ur:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case W_:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Y_:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Z_:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}I=null,U=null,j=null,B=null,O.set(0,0,0),q=0,E=k,N=Rt}return}be=be||Ue,_e=_e||Ee,Fe=Fe||Be,(Ue!==v||be!==D)&&(r.blendEquationSeparate(Xt[Ue],Xt[be]),v=Ue,D=be),(Ee!==I||Be!==U||_e!==j||Fe!==B)&&(r.blendFuncSeparate(bt[Ee],bt[Be],bt[_e],bt[Fe]),I=Ee,U=Be,j=_e,B=Fe),(st.equals(O)===!1||It!==q)&&(r.blendColor(st.r,st.g,st.b,It),O.copy(st),q=It),E=k,N=!1}function hn(k,Ue){k.side===Di?Pe(r.CULL_FACE):Me(r.CULL_FACE);let Ee=k.side===Fn;Ue&&(Ee=!Ee),Mt(Ee),k.blending===Ur&&k.transparent===!1?V(Ya):V(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),d.setFunc(k.depthFunc),d.setTest(k.depthTest),d.setMask(k.depthWrite),u.setMask(k.colorWrite);const Be=k.stencilWrite;p.setTest(Be),Be&&(p.setMask(k.stencilWriteMask),p.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),p.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),vt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Me(r.SAMPLE_ALPHA_TO_COVERAGE):Pe(r.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(k){T!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),T=k)}function zt(k){k!==BS?(Me(r.CULL_FACE),k!==P&&(k===q_?r.cullFace(r.BACK):k===FS?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Pe(r.CULL_FACE),P=k}function ke(k){k!==J&&(F&&r.lineWidth(k),J=k)}function vt(k,Ue,Ee){k?(Me(r.POLYGON_OFFSET_FILL),(ne!==Ue||he!==Ee)&&(r.polygonOffset(Ue,Ee),ne=Ue,he=Ee)):Pe(r.POLYGON_OFFSET_FILL)}function Qe(k){k?Me(r.SCISSOR_TEST):Pe(r.SCISSOR_TEST)}function ot(k){k===void 0&&(k=r.TEXTURE0+ge-1),Se!==k&&(r.activeTexture(k),Se=k)}function an(k,Ue,Ee){Ee===void 0&&(Se===null?Ee=r.TEXTURE0+ge-1:Ee=Se);let Be=Re[Ee];Be===void 0&&(Be={type:void 0,texture:void 0},Re[Ee]=Be),(Be.type!==k||Be.texture!==Ue)&&(Se!==Ee&&(r.activeTexture(Ee),Se=Ee),r.bindTexture(k,Ue||Ae[k]),Be.type=k,Be.texture=Ue)}function z(){const k=Re[Se];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function b(){try{r.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ae(){try{r.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pe(){try{r.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ve(){try{r.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ce(){try{r.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function qe(){try{r.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function De(){try{r.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ve(){try{r.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function We(){try{r.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ye(){try{r.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function we(k){xe.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),xe.copy(k))}function Ye(k){Z.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),Z.copy(k))}function je(k,Ue){let Ee=g.get(Ue);Ee===void 0&&(Ee=new WeakMap,g.set(Ue,Ee));let Be=Ee.get(k);Be===void 0&&(Be=r.getUniformBlockIndex(Ue,k.name),Ee.set(k,Be))}function Ne(k,Ue){const Be=g.get(Ue).get(k);m.get(Ue)!==Be&&(r.uniformBlockBinding(Ue,Be,k.__bindingPointIndex),m.set(Ue,Be))}function at(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),d.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),x={},Se=null,Re={},_={},S=new WeakMap,M=[],R=null,w=!1,E=null,v=null,I=null,U=null,D=null,j=null,B=null,O=new St(0,0,0),q=0,N=!1,T=null,P=null,J=null,ne=null,he=null,xe.set(0,0,r.canvas.width,r.canvas.height),Z.set(0,0,r.canvas.width,r.canvas.height),u.reset(),d.reset(),p.reset()}return{buffers:{color:u,depth:d,stencil:p},enable:Me,disable:Pe,bindFramebuffer:Xe,drawBuffers:et,useProgram:Pt,setBlending:V,setMaterial:hn,setFlipSided:Mt,setCullFace:zt,setLineWidth:ke,setPolygonOffset:vt,setScissorTest:Qe,activeTexture:ot,bindTexture:an,unbindTexture:z,compressedTexImage2D:b,compressedTexImage3D:ae,texImage2D:We,texImage3D:ye,updateUBOMapping:je,uniformBlockBinding:Ne,texStorage2D:De,texStorage3D:Ve,texSubImage2D:pe,texSubImage3D:ve,compressedTexSubImage2D:ce,compressedTexSubImage3D:qe,scissor:we,viewport:Ye,reset:at}}function BA(r,e,i,s,l,u,d){const p=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new ut,x=new WeakMap;let _;const S=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function R(z,b){return M?new OffscreenCanvas(z,b):kc("canvas")}function w(z,b,ae){let pe=1;const ve=an(z);if((ve.width>ae||ve.height>ae)&&(pe=ae/Math.max(ve.width,ve.height)),pe<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){const ce=Math.floor(pe*ve.width),qe=Math.floor(pe*ve.height);_===void 0&&(_=R(ce,qe));const De=b?R(ce,qe):_;return De.width=ce,De.height=qe,De.getContext("2d").drawImage(z,0,0,ce,qe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+ce+"x"+qe+")."),De}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),z;return z}function E(z){return z.generateMipmaps}function v(z){r.generateMipmap(z)}function I(z){return z.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?r.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function U(z,b,ae,pe,ve=!1){if(z!==null){if(r[z]!==void 0)return r[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let ce=b;if(b===r.RED&&(ae===r.FLOAT&&(ce=r.R32F),ae===r.HALF_FLOAT&&(ce=r.R16F),ae===r.UNSIGNED_BYTE&&(ce=r.R8)),b===r.RED_INTEGER&&(ae===r.UNSIGNED_BYTE&&(ce=r.R8UI),ae===r.UNSIGNED_SHORT&&(ce=r.R16UI),ae===r.UNSIGNED_INT&&(ce=r.R32UI),ae===r.BYTE&&(ce=r.R8I),ae===r.SHORT&&(ce=r.R16I),ae===r.INT&&(ce=r.R32I)),b===r.RG&&(ae===r.FLOAT&&(ce=r.RG32F),ae===r.HALF_FLOAT&&(ce=r.RG16F),ae===r.UNSIGNED_BYTE&&(ce=r.RG8)),b===r.RG_INTEGER&&(ae===r.UNSIGNED_BYTE&&(ce=r.RG8UI),ae===r.UNSIGNED_SHORT&&(ce=r.RG16UI),ae===r.UNSIGNED_INT&&(ce=r.RG32UI),ae===r.BYTE&&(ce=r.RG8I),ae===r.SHORT&&(ce=r.RG16I),ae===r.INT&&(ce=r.RG32I)),b===r.RGB_INTEGER&&(ae===r.UNSIGNED_BYTE&&(ce=r.RGB8UI),ae===r.UNSIGNED_SHORT&&(ce=r.RGB16UI),ae===r.UNSIGNED_INT&&(ce=r.RGB32UI),ae===r.BYTE&&(ce=r.RGB8I),ae===r.SHORT&&(ce=r.RGB16I),ae===r.INT&&(ce=r.RGB32I)),b===r.RGBA_INTEGER&&(ae===r.UNSIGNED_BYTE&&(ce=r.RGBA8UI),ae===r.UNSIGNED_SHORT&&(ce=r.RGBA16UI),ae===r.UNSIGNED_INT&&(ce=r.RGBA32UI),ae===r.BYTE&&(ce=r.RGBA8I),ae===r.SHORT&&(ce=r.RGBA16I),ae===r.INT&&(ce=r.RGBA32I)),b===r.RGB&&ae===r.UNSIGNED_INT_5_9_9_9_REV&&(ce=r.RGB9_E5),b===r.RGBA){const qe=ve?Vc:Nt.getTransfer(pe);ae===r.FLOAT&&(ce=r.RGBA32F),ae===r.HALF_FLOAT&&(ce=r.RGBA16F),ae===r.UNSIGNED_BYTE&&(ce=qe===Gt?r.SRGB8_ALPHA8:r.RGBA8),ae===r.UNSIGNED_SHORT_4_4_4_4&&(ce=r.RGBA4),ae===r.UNSIGNED_SHORT_5_5_5_1&&(ce=r.RGB5_A1)}return(ce===r.R16F||ce===r.R32F||ce===r.RG16F||ce===r.RG32F||ce===r.RGBA16F||ce===r.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function D(z,b){let ae;return z?b===null||b===Ds||b===Zo?ae=r.DEPTH24_STENCIL8:b===ha?ae=r.DEPTH32F_STENCIL8:b===Yo&&(ae=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ds||b===Zo?ae=r.DEPTH_COMPONENT24:b===ha?ae=r.DEPTH_COMPONENT32F:b===Yo&&(ae=r.DEPTH_COMPONENT16),ae}function j(z,b){return E(z)===!0||z.isFramebufferTexture&&z.minFilter!==oi&&z.minFilter!==vi?Math.log2(Math.max(b.width,b.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?b.mipmaps.length:1}function B(z){const b=z.target;b.removeEventListener("dispose",B),q(b),b.isVideoTexture&&x.delete(b)}function O(z){const b=z.target;b.removeEventListener("dispose",O),T(b)}function q(z){const b=s.get(z);if(b.__webglInit===void 0)return;const ae=z.source,pe=S.get(ae);if(pe){const ve=pe[b.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&N(z),Object.keys(pe).length===0&&S.delete(ae)}s.remove(z)}function N(z){const b=s.get(z);r.deleteTexture(b.__webglTexture);const ae=z.source,pe=S.get(ae);delete pe[b.__cacheKey],d.memory.textures--}function T(z){const b=s.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),s.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(b.__webglFramebuffer[pe]))for(let ve=0;ve<b.__webglFramebuffer[pe].length;ve++)r.deleteFramebuffer(b.__webglFramebuffer[pe][ve]);else r.deleteFramebuffer(b.__webglFramebuffer[pe]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[pe])}else{if(Array.isArray(b.__webglFramebuffer))for(let pe=0;pe<b.__webglFramebuffer.length;pe++)r.deleteFramebuffer(b.__webglFramebuffer[pe]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let pe=0;pe<b.__webglColorRenderbuffer.length;pe++)b.__webglColorRenderbuffer[pe]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[pe]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const ae=z.textures;for(let pe=0,ve=ae.length;pe<ve;pe++){const ce=s.get(ae[pe]);ce.__webglTexture&&(r.deleteTexture(ce.__webglTexture),d.memory.textures--),s.remove(ae[pe])}s.remove(z)}let P=0;function J(){P=0}function ne(){const z=P;return z>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+l.maxTextures),P+=1,z}function he(z){const b=[];return b.push(z.wrapS),b.push(z.wrapT),b.push(z.wrapR||0),b.push(z.magFilter),b.push(z.minFilter),b.push(z.anisotropy),b.push(z.internalFormat),b.push(z.format),b.push(z.type),b.push(z.generateMipmaps),b.push(z.premultiplyAlpha),b.push(z.flipY),b.push(z.unpackAlignment),b.push(z.colorSpace),b.join()}function ge(z,b){const ae=s.get(z);if(z.isVideoTexture&&Qe(z),z.isRenderTargetTexture===!1&&z.version>0&&ae.__version!==z.version){const pe=z.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(ae,z,b);return}}i.bindTexture(r.TEXTURE_2D,ae.__webglTexture,r.TEXTURE0+b)}function F(z,b){const ae=s.get(z);if(z.version>0&&ae.__version!==z.version){Ae(ae,z,b);return}i.bindTexture(r.TEXTURE_2D_ARRAY,ae.__webglTexture,r.TEXTURE0+b)}function Q(z,b){const ae=s.get(z);if(z.version>0&&ae.__version!==z.version){Ae(ae,z,b);return}i.bindTexture(r.TEXTURE_3D,ae.__webglTexture,r.TEXTURE0+b)}function K(z,b){const ae=s.get(z);if(z.version>0&&ae.__version!==z.version){Me(ae,z,b);return}i.bindTexture(r.TEXTURE_CUBE_MAP,ae.__webglTexture,r.TEXTURE0+b)}const Se={[nd]:r.REPEAT,[As]:r.CLAMP_TO_EDGE,[id]:r.MIRRORED_REPEAT},Re={[oi]:r.NEAREST,[pM]:r.NEAREST_MIPMAP_NEAREST,[fc]:r.NEAREST_MIPMAP_LINEAR,[vi]:r.LINEAR,[ch]:r.LINEAR_MIPMAP_NEAREST,[Rs]:r.LINEAR_MIPMAP_LINEAR},L={[vM]:r.NEVER,[bM]:r.ALWAYS,[xM]:r.LESS,[vv]:r.LEQUAL,[yM]:r.EQUAL,[EM]:r.GEQUAL,[SM]:r.GREATER,[MM]:r.NOTEQUAL};function ie(z,b){if(b.type===ha&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===vi||b.magFilter===ch||b.magFilter===fc||b.magFilter===Rs||b.minFilter===vi||b.minFilter===ch||b.minFilter===fc||b.minFilter===Rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(z,r.TEXTURE_WRAP_S,Se[b.wrapS]),r.texParameteri(z,r.TEXTURE_WRAP_T,Se[b.wrapT]),(z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY)&&r.texParameteri(z,r.TEXTURE_WRAP_R,Se[b.wrapR]),r.texParameteri(z,r.TEXTURE_MAG_FILTER,Re[b.magFilter]),r.texParameteri(z,r.TEXTURE_MIN_FILTER,Re[b.minFilter]),b.compareFunction&&(r.texParameteri(z,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(z,r.TEXTURE_COMPARE_FUNC,L[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===oi||b.minFilter!==fc&&b.minFilter!==Rs||b.type===ha&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||s.get(b).__currentAnisotropy){const ae=e.get("EXT_texture_filter_anisotropic");r.texParameterf(z,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,l.getMaxAnisotropy())),s.get(b).__currentAnisotropy=b.anisotropy}}}function xe(z,b){let ae=!1;z.__webglInit===void 0&&(z.__webglInit=!0,b.addEventListener("dispose",B));const pe=b.source;let ve=S.get(pe);ve===void 0&&(ve={},S.set(pe,ve));const ce=he(b);if(ce!==z.__cacheKey){ve[ce]===void 0&&(ve[ce]={texture:r.createTexture(),usedTimes:0},d.memory.textures++,ae=!0),ve[ce].usedTimes++;const qe=ve[z.__cacheKey];qe!==void 0&&(ve[z.__cacheKey].usedTimes--,qe.usedTimes===0&&N(b)),z.__cacheKey=ce,z.__webglTexture=ve[ce].texture}return ae}function Z(z,b,ae){return Math.floor(Math.floor(z/ae)/b)}function fe(z,b,ae,pe){const ce=z.updateRanges;if(ce.length===0)i.texSubImage2D(r.TEXTURE_2D,0,0,0,b.width,b.height,ae,pe,b.data);else{ce.sort((ye,we)=>ye.start-we.start);let qe=0;for(let ye=1;ye<ce.length;ye++){const we=ce[qe],Ye=ce[ye],je=we.start+we.count,Ne=Z(Ye.start,b.width,4),at=Z(we.start,b.width,4);Ye.start<=je+1&&Ne===at&&Z(Ye.start+Ye.count-1,b.width,4)===Ne?we.count=Math.max(we.count,Ye.start+Ye.count-we.start):(++qe,ce[qe]=Ye)}ce.length=qe+1;const De=r.getParameter(r.UNPACK_ROW_LENGTH),Ve=r.getParameter(r.UNPACK_SKIP_PIXELS),We=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,b.width);for(let ye=0,we=ce.length;ye<we;ye++){const Ye=ce[ye],je=Math.floor(Ye.start/4),Ne=Math.ceil(Ye.count/4),at=je%b.width,k=Math.floor(je/b.width),Ue=Ne,Ee=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,at),r.pixelStorei(r.UNPACK_SKIP_ROWS,k),i.texSubImage2D(r.TEXTURE_2D,0,at,k,Ue,Ee,ae,pe,b.data)}z.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,De),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Ve),r.pixelStorei(r.UNPACK_SKIP_ROWS,We)}}function Ae(z,b,ae){let pe=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(pe=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(pe=r.TEXTURE_3D);const ve=xe(z,b),ce=b.source;i.bindTexture(pe,z.__webglTexture,r.TEXTURE0+ae);const qe=s.get(ce);if(ce.version!==qe.__version||ve===!0){i.activeTexture(r.TEXTURE0+ae);const De=Nt.getPrimaries(Nt.workingColorSpace),Ve=b.colorSpace===qa?null:Nt.getPrimaries(b.colorSpace),We=b.colorSpace===qa||De===Ve?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let ye=w(b.image,!1,l.maxTextureSize);ye=ot(b,ye);const we=u.convert(b.format,b.colorSpace),Ye=u.convert(b.type);let je=U(b.internalFormat,we,Ye,b.colorSpace,b.isVideoTexture);ie(pe,b);let Ne;const at=b.mipmaps,k=b.isVideoTexture!==!0,Ue=qe.__version===void 0||ve===!0,Ee=ce.dataReady,Be=j(b,ye);if(b.isDepthTexture)je=D(b.format===Qo,b.type),Ue&&(k?i.texStorage2D(r.TEXTURE_2D,1,je,ye.width,ye.height):i.texImage2D(r.TEXTURE_2D,0,je,ye.width,ye.height,0,we,Ye,null));else if(b.isDataTexture)if(at.length>0){k&&Ue&&i.texStorage2D(r.TEXTURE_2D,Be,je,at[0].width,at[0].height);for(let be=0,_e=at.length;be<_e;be++)Ne=at[be],k?Ee&&i.texSubImage2D(r.TEXTURE_2D,be,0,0,Ne.width,Ne.height,we,Ye,Ne.data):i.texImage2D(r.TEXTURE_2D,be,je,Ne.width,Ne.height,0,we,Ye,Ne.data);b.generateMipmaps=!1}else k?(Ue&&i.texStorage2D(r.TEXTURE_2D,Be,je,ye.width,ye.height),Ee&&fe(b,ye,we,Ye)):i.texImage2D(r.TEXTURE_2D,0,je,ye.width,ye.height,0,we,Ye,ye.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){k&&Ue&&i.texStorage3D(r.TEXTURE_2D_ARRAY,Be,je,at[0].width,at[0].height,ye.depth);for(let be=0,_e=at.length;be<_e;be++)if(Ne=at[be],b.format!==Ui)if(we!==null)if(k){if(Ee)if(b.layerUpdates.size>0){const Fe=y0(Ne.width,Ne.height,b.format,b.type);for(const st of b.layerUpdates){const It=Ne.data.subarray(st*Fe/Ne.data.BYTES_PER_ELEMENT,(st+1)*Fe/Ne.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,be,0,0,st,Ne.width,Ne.height,1,we,It)}b.clearLayerUpdates()}else i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,be,0,0,0,Ne.width,Ne.height,ye.depth,we,Ne.data)}else i.compressedTexImage3D(r.TEXTURE_2D_ARRAY,be,je,Ne.width,Ne.height,ye.depth,0,Ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?Ee&&i.texSubImage3D(r.TEXTURE_2D_ARRAY,be,0,0,0,Ne.width,Ne.height,ye.depth,we,Ye,Ne.data):i.texImage3D(r.TEXTURE_2D_ARRAY,be,je,Ne.width,Ne.height,ye.depth,0,we,Ye,Ne.data)}else{k&&Ue&&i.texStorage2D(r.TEXTURE_2D,Be,je,at[0].width,at[0].height);for(let be=0,_e=at.length;be<_e;be++)Ne=at[be],b.format!==Ui?we!==null?k?Ee&&i.compressedTexSubImage2D(r.TEXTURE_2D,be,0,0,Ne.width,Ne.height,we,Ne.data):i.compressedTexImage2D(r.TEXTURE_2D,be,je,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?Ee&&i.texSubImage2D(r.TEXTURE_2D,be,0,0,Ne.width,Ne.height,we,Ye,Ne.data):i.texImage2D(r.TEXTURE_2D,be,je,Ne.width,Ne.height,0,we,Ye,Ne.data)}else if(b.isDataArrayTexture)if(k){if(Ue&&i.texStorage3D(r.TEXTURE_2D_ARRAY,Be,je,ye.width,ye.height,ye.depth),Ee)if(b.layerUpdates.size>0){const be=y0(ye.width,ye.height,b.format,b.type);for(const _e of b.layerUpdates){const Fe=ye.data.subarray(_e*be/ye.data.BYTES_PER_ELEMENT,(_e+1)*be/ye.data.BYTES_PER_ELEMENT);i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,_e,ye.width,ye.height,1,we,Ye,Fe)}b.clearLayerUpdates()}else i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,we,Ye,ye.data)}else i.texImage3D(r.TEXTURE_2D_ARRAY,0,je,ye.width,ye.height,ye.depth,0,we,Ye,ye.data);else if(b.isData3DTexture)k?(Ue&&i.texStorage3D(r.TEXTURE_3D,Be,je,ye.width,ye.height,ye.depth),Ee&&i.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,we,Ye,ye.data)):i.texImage3D(r.TEXTURE_3D,0,je,ye.width,ye.height,ye.depth,0,we,Ye,ye.data);else if(b.isFramebufferTexture){if(Ue)if(k)i.texStorage2D(r.TEXTURE_2D,Be,je,ye.width,ye.height);else{let be=ye.width,_e=ye.height;for(let Fe=0;Fe<Be;Fe++)i.texImage2D(r.TEXTURE_2D,Fe,je,be,_e,0,we,Ye,null),be>>=1,_e>>=1}}else if(at.length>0){if(k&&Ue){const be=an(at[0]);i.texStorage2D(r.TEXTURE_2D,Be,je,be.width,be.height)}for(let be=0,_e=at.length;be<_e;be++)Ne=at[be],k?Ee&&i.texSubImage2D(r.TEXTURE_2D,be,0,0,we,Ye,Ne):i.texImage2D(r.TEXTURE_2D,be,je,we,Ye,Ne);b.generateMipmaps=!1}else if(k){if(Ue){const be=an(ye);i.texStorage2D(r.TEXTURE_2D,Be,je,be.width,be.height)}Ee&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,we,Ye,ye)}else i.texImage2D(r.TEXTURE_2D,0,je,we,Ye,ye);E(b)&&v(pe),qe.__version=ce.version,b.onUpdate&&b.onUpdate(b)}z.__version=b.version}function Me(z,b,ae){if(b.image.length!==6)return;const pe=xe(z,b),ve=b.source;i.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+ae);const ce=s.get(ve);if(ve.version!==ce.__version||pe===!0){i.activeTexture(r.TEXTURE0+ae);const qe=Nt.getPrimaries(Nt.workingColorSpace),De=b.colorSpace===qa?null:Nt.getPrimaries(b.colorSpace),Ve=b.colorSpace===qa||qe===De?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);const We=b.isCompressedTexture||b.image[0].isCompressedTexture,ye=b.image[0]&&b.image[0].isDataTexture,we=[];for(let _e=0;_e<6;_e++)!We&&!ye?we[_e]=w(b.image[_e],!0,l.maxCubemapSize):we[_e]=ye?b.image[_e].image:b.image[_e],we[_e]=ot(b,we[_e]);const Ye=we[0],je=u.convert(b.format,b.colorSpace),Ne=u.convert(b.type),at=U(b.internalFormat,je,Ne,b.colorSpace),k=b.isVideoTexture!==!0,Ue=ce.__version===void 0||pe===!0,Ee=ve.dataReady;let Be=j(b,Ye);ie(r.TEXTURE_CUBE_MAP,b);let be;if(We){k&&Ue&&i.texStorage2D(r.TEXTURE_CUBE_MAP,Be,at,Ye.width,Ye.height);for(let _e=0;_e<6;_e++){be=we[_e].mipmaps;for(let Fe=0;Fe<be.length;Fe++){const st=be[Fe];b.format!==Ui?je!==null?k?Ee&&i.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe,0,0,st.width,st.height,je,st.data):i.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe,at,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?Ee&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe,0,0,st.width,st.height,je,Ne,st.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe,at,st.width,st.height,0,je,Ne,st.data)}}}else{if(be=b.mipmaps,k&&Ue){be.length>0&&Be++;const _e=an(we[0]);i.texStorage2D(r.TEXTURE_CUBE_MAP,Be,at,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(ye){k?Ee&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,we[_e].width,we[_e].height,je,Ne,we[_e].data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,at,we[_e].width,we[_e].height,0,je,Ne,we[_e].data);for(let Fe=0;Fe<be.length;Fe++){const It=be[Fe].image[_e].image;k?Ee&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe+1,0,0,It.width,It.height,je,Ne,It.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe+1,at,It.width,It.height,0,je,Ne,It.data)}}else{k?Ee&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,je,Ne,we[_e]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,at,je,Ne,we[_e]);for(let Fe=0;Fe<be.length;Fe++){const st=be[Fe];k?Ee&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe+1,0,0,je,Ne,st.image[_e]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe+1,at,je,Ne,st.image[_e])}}}E(b)&&v(r.TEXTURE_CUBE_MAP),ce.__version=ve.version,b.onUpdate&&b.onUpdate(b)}z.__version=b.version}function Pe(z,b,ae,pe,ve,ce){const qe=u.convert(ae.format,ae.colorSpace),De=u.convert(ae.type),Ve=U(ae.internalFormat,qe,De,ae.colorSpace),We=s.get(b),ye=s.get(ae);if(ye.__renderTarget=b,!We.__hasExternalTextures){const we=Math.max(1,b.width>>ce),Ye=Math.max(1,b.height>>ce);ve===r.TEXTURE_3D||ve===r.TEXTURE_2D_ARRAY?i.texImage3D(ve,ce,Ve,we,Ye,b.depth,0,qe,De,null):i.texImage2D(ve,ce,Ve,we,Ye,0,qe,De,null)}i.bindFramebuffer(r.FRAMEBUFFER,z),vt(b)?p.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,pe,ve,ye.__webglTexture,0,ke(b)):(ve===r.TEXTURE_2D||ve>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,pe,ve,ye.__webglTexture,ce),i.bindFramebuffer(r.FRAMEBUFFER,null)}function Xe(z,b,ae){if(r.bindRenderbuffer(r.RENDERBUFFER,z),b.depthBuffer){const pe=b.depthTexture,ve=pe&&pe.isDepthTexture?pe.type:null,ce=D(b.stencilBuffer,ve),qe=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,De=ke(b);vt(b)?p.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,De,ce,b.width,b.height):ae?r.renderbufferStorageMultisample(r.RENDERBUFFER,De,ce,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,ce,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,qe,r.RENDERBUFFER,z)}else{const pe=b.textures;for(let ve=0;ve<pe.length;ve++){const ce=pe[ve],qe=u.convert(ce.format,ce.colorSpace),De=u.convert(ce.type),Ve=U(ce.internalFormat,qe,De,ce.colorSpace),We=ke(b);ae&&vt(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,We,Ve,b.width,b.height):vt(b)?p.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,We,Ve,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,Ve,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function et(z,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(r.FRAMEBUFFER,z),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pe=s.get(b.depthTexture);pe.__renderTarget=b,(!pe.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),ge(b.depthTexture,0);const ve=pe.__webglTexture,ce=ke(b);if(b.depthTexture.format===Ko)vt(b)?p.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ve,0,ce):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ve,0);else if(b.depthTexture.format===Qo)vt(b)?p.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ve,0,ce):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ve,0);else throw new Error("Unknown depthTexture format")}function Pt(z){const b=s.get(z),ae=z.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==z.depthTexture){const pe=z.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),pe){const ve=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,pe.removeEventListener("dispose",ve)};pe.addEventListener("dispose",ve),b.__depthDisposeCallback=ve}b.__boundDepthTexture=pe}if(z.depthTexture&&!b.__autoAllocateDepthBuffer){if(ae)throw new Error("target.depthTexture not supported in Cube render targets");const pe=z.texture.mipmaps;pe&&pe.length>0?et(b.__webglFramebuffer[0],z):et(b.__webglFramebuffer,z)}else if(ae){b.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(i.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[pe]),b.__webglDepthbuffer[pe]===void 0)b.__webglDepthbuffer[pe]=r.createRenderbuffer(),Xe(b.__webglDepthbuffer[pe],z,!1);else{const ve=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ce=b.__webglDepthbuffer[pe];r.bindRenderbuffer(r.RENDERBUFFER,ce),r.framebufferRenderbuffer(r.FRAMEBUFFER,ve,r.RENDERBUFFER,ce)}}else{const pe=z.texture.mipmaps;if(pe&&pe.length>0?i.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[0]):i.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),Xe(b.__webglDepthbuffer,z,!1);else{const ve=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ce=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ce),r.framebufferRenderbuffer(r.FRAMEBUFFER,ve,r.RENDERBUFFER,ce)}}i.bindFramebuffer(r.FRAMEBUFFER,null)}function Xt(z,b,ae){const pe=s.get(z);b!==void 0&&Pe(pe.__webglFramebuffer,z,z.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),ae!==void 0&&Pt(z)}function bt(z){const b=z.texture,ae=s.get(z),pe=s.get(b);z.addEventListener("dispose",O);const ve=z.textures,ce=z.isWebGLCubeRenderTarget===!0,qe=ve.length>1;if(qe||(pe.__webglTexture===void 0&&(pe.__webglTexture=r.createTexture()),pe.__version=b.version,d.memory.textures++),ce){ae.__webglFramebuffer=[];for(let De=0;De<6;De++)if(b.mipmaps&&b.mipmaps.length>0){ae.__webglFramebuffer[De]=[];for(let Ve=0;Ve<b.mipmaps.length;Ve++)ae.__webglFramebuffer[De][Ve]=r.createFramebuffer()}else ae.__webglFramebuffer[De]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){ae.__webglFramebuffer=[];for(let De=0;De<b.mipmaps.length;De++)ae.__webglFramebuffer[De]=r.createFramebuffer()}else ae.__webglFramebuffer=r.createFramebuffer();if(qe)for(let De=0,Ve=ve.length;De<Ve;De++){const We=s.get(ve[De]);We.__webglTexture===void 0&&(We.__webglTexture=r.createTexture(),d.memory.textures++)}if(z.samples>0&&vt(z)===!1){ae.__webglMultisampledFramebuffer=r.createFramebuffer(),ae.__webglColorRenderbuffer=[],i.bindFramebuffer(r.FRAMEBUFFER,ae.__webglMultisampledFramebuffer);for(let De=0;De<ve.length;De++){const Ve=ve[De];ae.__webglColorRenderbuffer[De]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,ae.__webglColorRenderbuffer[De]);const We=u.convert(Ve.format,Ve.colorSpace),ye=u.convert(Ve.type),we=U(Ve.internalFormat,We,ye,Ve.colorSpace,z.isXRRenderTarget===!0),Ye=ke(z);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ye,we,z.width,z.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+De,r.RENDERBUFFER,ae.__webglColorRenderbuffer[De])}r.bindRenderbuffer(r.RENDERBUFFER,null),z.depthBuffer&&(ae.__webglDepthRenderbuffer=r.createRenderbuffer(),Xe(ae.__webglDepthRenderbuffer,z,!0)),i.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ce){i.bindTexture(r.TEXTURE_CUBE_MAP,pe.__webglTexture),ie(r.TEXTURE_CUBE_MAP,b);for(let De=0;De<6;De++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ve=0;Ve<b.mipmaps.length;Ve++)Pe(ae.__webglFramebuffer[De][Ve],z,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+De,Ve);else Pe(ae.__webglFramebuffer[De],z,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+De,0);E(b)&&v(r.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(qe){for(let De=0,Ve=ve.length;De<Ve;De++){const We=ve[De],ye=s.get(We);i.bindTexture(r.TEXTURE_2D,ye.__webglTexture),ie(r.TEXTURE_2D,We),Pe(ae.__webglFramebuffer,z,We,r.COLOR_ATTACHMENT0+De,r.TEXTURE_2D,0),E(We)&&v(r.TEXTURE_2D)}i.unbindTexture()}else{let De=r.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(De=z.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(De,pe.__webglTexture),ie(De,b),b.mipmaps&&b.mipmaps.length>0)for(let Ve=0;Ve<b.mipmaps.length;Ve++)Pe(ae.__webglFramebuffer[Ve],z,b,r.COLOR_ATTACHMENT0,De,Ve);else Pe(ae.__webglFramebuffer,z,b,r.COLOR_ATTACHMENT0,De,0);E(b)&&v(De),i.unbindTexture()}z.depthBuffer&&Pt(z)}function V(z){const b=z.textures;for(let ae=0,pe=b.length;ae<pe;ae++){const ve=b[ae];if(E(ve)){const ce=I(z),qe=s.get(ve).__webglTexture;i.bindTexture(ce,qe),v(ce),i.unbindTexture()}}}const hn=[],Mt=[];function zt(z){if(z.samples>0){if(vt(z)===!1){const b=z.textures,ae=z.width,pe=z.height;let ve=r.COLOR_BUFFER_BIT;const ce=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,qe=s.get(z),De=b.length>1;if(De)for(let We=0;We<b.length;We++)i.bindFramebuffer(r.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+We,r.RENDERBUFFER,null),i.bindFramebuffer(r.FRAMEBUFFER,qe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+We,r.TEXTURE_2D,null,0);i.bindFramebuffer(r.READ_FRAMEBUFFER,qe.__webglMultisampledFramebuffer);const Ve=z.texture.mipmaps;Ve&&Ve.length>0?i.bindFramebuffer(r.DRAW_FRAMEBUFFER,qe.__webglFramebuffer[0]):i.bindFramebuffer(r.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let We=0;We<b.length;We++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(ve|=r.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(ve|=r.STENCIL_BUFFER_BIT)),De){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,qe.__webglColorRenderbuffer[We]);const ye=s.get(b[We]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ye,0)}r.blitFramebuffer(0,0,ae,pe,0,0,ae,pe,ve,r.NEAREST),m===!0&&(hn.length=0,Mt.length=0,hn.push(r.COLOR_ATTACHMENT0+We),z.depthBuffer&&z.resolveDepthBuffer===!1&&(hn.push(ce),Mt.push(ce),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Mt)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,hn))}if(i.bindFramebuffer(r.READ_FRAMEBUFFER,null),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),De)for(let We=0;We<b.length;We++){i.bindFramebuffer(r.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+We,r.RENDERBUFFER,qe.__webglColorRenderbuffer[We]);const ye=s.get(b[We]).__webglTexture;i.bindFramebuffer(r.FRAMEBUFFER,qe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+We,r.TEXTURE_2D,ye,0)}i.bindFramebuffer(r.DRAW_FRAMEBUFFER,qe.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&m){const b=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function ke(z){return Math.min(l.maxSamples,z.samples)}function vt(z){const b=s.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Qe(z){const b=d.render.frame;x.get(z)!==b&&(x.set(z,b),z.update())}function ot(z,b){const ae=z.colorSpace,pe=z.format,ve=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||ae!==Br&&ae!==qa&&(Nt.getTransfer(ae)===Gt?(pe!==Ui||ve!==Li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ae)),b}function an(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(g.width=z.naturalWidth||z.width,g.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(g.width=z.displayWidth,g.height=z.displayHeight):(g.width=z.width,g.height=z.height),g}this.allocateTextureUnit=ne,this.resetTextureUnits=J,this.setTexture2D=ge,this.setTexture2DArray=F,this.setTexture3D=Q,this.setTextureCube=K,this.rebindTextures=Xt,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=vt}function FA(r,e){function i(s,l=qa){let u;const d=Nt.getTransfer(l);if(s===Li)return r.UNSIGNED_BYTE;if(s===Fd)return r.UNSIGNED_SHORT_4_4_4_4;if(s===Hd)return r.UNSIGNED_SHORT_5_5_5_1;if(s===hv)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===uv)return r.BYTE;if(s===fv)return r.SHORT;if(s===Yo)return r.UNSIGNED_SHORT;if(s===Bd)return r.INT;if(s===Ds)return r.UNSIGNED_INT;if(s===ha)return r.FLOAT;if(s===Jo)return r.HALF_FLOAT;if(s===dv)return r.ALPHA;if(s===pv)return r.RGB;if(s===Ui)return r.RGBA;if(s===Ko)return r.DEPTH_COMPONENT;if(s===Qo)return r.DEPTH_STENCIL;if(s===jd)return r.RED;if(s===Vd)return r.RED_INTEGER;if(s===mv)return r.RG;if(s===Gd)return r.RG_INTEGER;if(s===kd)return r.RGBA_INTEGER;if(s===Lc||s===Oc||s===Pc||s===zc)if(d===Gt)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===Lc)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Oc)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Pc)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===zc)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===Lc)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Oc)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Pc)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===zc)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===ad||s===sd||s===rd||s===od)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===ad)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===sd)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===rd)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===od)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===ld||s===cd||s===ud)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(s===ld||s===cd)return d===Gt?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===ud)return d===Gt?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===fd||s===hd||s===dd||s===pd||s===md||s===gd||s===_d||s===vd||s===xd||s===yd||s===Sd||s===Md||s===Ed||s===bd)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(s===fd)return d===Gt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===hd)return d===Gt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===dd)return d===Gt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===pd)return d===Gt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===md)return d===Gt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===gd)return d===Gt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===_d)return d===Gt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===vd)return d===Gt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===xd)return d===Gt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===yd)return d===Gt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Sd)return d===Gt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Md)return d===Gt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Ed)return d===Gt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===bd)return d===Gt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Ic||s===Td||s===Ad)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(s===Ic)return d===Gt?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Td)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Ad)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===gv||s===Rd||s===Cd||s===wd)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(s===Ic)return u.COMPRESSED_RED_RGTC1_EXT;if(s===Rd)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Cd)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===wd)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Zo?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:i}}const HA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jA=`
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

}`;class VA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new Qn,u=e.properties.get(l);u.__webglTexture=i.texture,(i.depthNear!==s.depthNear||i.depthFar!==s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new ma({vertexShader:HA,fragmentShader:jA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new xi(new Yc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class GA extends Os{constructor(e,i){super();const s=this;let l=null,u=1,d=null,p="local-floor",m=1,g=null,x=null,_=null,S=null,M=null,R=null;const w=new VA,E=i.getContextAttributes();let v=null,I=null;const U=[],D=[],j=new ut;let B=null;const O=new _i;O.viewport=new tn;const q=new _i;q.viewport=new tn;const N=[O,q],T=new c1;let P=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let fe=U[Z];return fe===void 0&&(fe=new Nh,U[Z]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(Z){let fe=U[Z];return fe===void 0&&(fe=new Nh,U[Z]=fe),fe.getGripSpace()},this.getHand=function(Z){let fe=U[Z];return fe===void 0&&(fe=new Nh,U[Z]=fe),fe.getHandSpace()};function ne(Z){const fe=D.indexOf(Z.inputSource);if(fe===-1)return;const Ae=U[fe];Ae!==void 0&&(Ae.update(Z.inputSource,Z.frame,g||d),Ae.dispatchEvent({type:Z.type,data:Z.inputSource}))}function he(){l.removeEventListener("select",ne),l.removeEventListener("selectstart",ne),l.removeEventListener("selectend",ne),l.removeEventListener("squeeze",ne),l.removeEventListener("squeezestart",ne),l.removeEventListener("squeezeend",ne),l.removeEventListener("end",he),l.removeEventListener("inputsourceschange",ge);for(let Z=0;Z<U.length;Z++){const fe=D[Z];fe!==null&&(D[Z]=null,U[Z].disconnect(fe))}P=null,J=null,w.reset(),e.setRenderTarget(v),M=null,S=null,_=null,l=null,I=null,xe.stop(),s.isPresenting=!1,e.setPixelRatio(B),e.setSize(j.width,j.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){u=Z,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){p=Z,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||d},this.setReferenceSpace=function(Z){g=Z},this.getBaseLayer=function(){return S!==null?S:M},this.getBinding=function(){return _},this.getFrame=function(){return R},this.getSession=function(){return l},this.setSession=async function(Z){if(l=Z,l!==null){if(v=e.getRenderTarget(),l.addEventListener("select",ne),l.addEventListener("selectstart",ne),l.addEventListener("selectend",ne),l.addEventListener("squeeze",ne),l.addEventListener("squeezestart",ne),l.addEventListener("squeezeend",ne),l.addEventListener("end",he),l.addEventListener("inputsourceschange",ge),E.xrCompatible!==!0&&await i.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(j),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Me=null,Pe=null;E.depth&&(Pe=E.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Ae=E.stencil?Qo:Ko,Me=E.stencil?Zo:Ds);const Xe={colorFormat:i.RGBA8,depthFormat:Pe,scaleFactor:u};_=new XRWebGLBinding(l,i),S=_.createProjectionLayer(Xe),l.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),I=new Us(S.textureWidth,S.textureHeight,{format:Ui,type:Li,depthTexture:new Uv(S.textureWidth,S.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}else{const Ae={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:u};M=new XRWebGLLayer(l,i,Ae),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),I=new Us(M.framebufferWidth,M.framebufferHeight,{format:Ui,type:Li,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(m),g=null,d=await l.requestReferenceSpace(p),xe.setContext(l),xe.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function ge(Z){for(let fe=0;fe<Z.removed.length;fe++){const Ae=Z.removed[fe],Me=D.indexOf(Ae);Me>=0&&(D[Me]=null,U[Me].disconnect(Ae))}for(let fe=0;fe<Z.added.length;fe++){const Ae=Z.added[fe];let Me=D.indexOf(Ae);if(Me===-1){for(let Xe=0;Xe<U.length;Xe++)if(Xe>=D.length){D.push(Ae),Me=Xe;break}else if(D[Xe]===null){D[Xe]=Ae,Me=Xe;break}if(Me===-1)break}const Pe=U[Me];Pe&&Pe.connect(Ae)}}const F=new te,Q=new te;function K(Z,fe,Ae){F.setFromMatrixPosition(fe.matrixWorld),Q.setFromMatrixPosition(Ae.matrixWorld);const Me=F.distanceTo(Q),Pe=fe.projectionMatrix.elements,Xe=Ae.projectionMatrix.elements,et=Pe[14]/(Pe[10]-1),Pt=Pe[14]/(Pe[10]+1),Xt=(Pe[9]+1)/Pe[5],bt=(Pe[9]-1)/Pe[5],V=(Pe[8]-1)/Pe[0],hn=(Xe[8]+1)/Xe[0],Mt=et*V,zt=et*hn,ke=Me/(-V+hn),vt=ke*-V;if(fe.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(vt),Z.translateZ(ke),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Pe[10]===-1)Z.projectionMatrix.copy(fe.projectionMatrix),Z.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const Qe=et+ke,ot=Pt+ke,an=Mt-vt,z=zt+(Me-vt),b=Xt*Pt/ot*Qe,ae=bt*Pt/ot*Qe;Z.projectionMatrix.makePerspective(an,z,b,ae,Qe,ot),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Se(Z,fe){fe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(fe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(l===null)return;let fe=Z.near,Ae=Z.far;w.texture!==null&&(w.depthNear>0&&(fe=w.depthNear),w.depthFar>0&&(Ae=w.depthFar)),T.near=q.near=O.near=fe,T.far=q.far=O.far=Ae,(P!==T.near||J!==T.far)&&(l.updateRenderState({depthNear:T.near,depthFar:T.far}),P=T.near,J=T.far),O.layers.mask=Z.layers.mask|2,q.layers.mask=Z.layers.mask|4,T.layers.mask=O.layers.mask|q.layers.mask;const Me=Z.parent,Pe=T.cameras;Se(T,Me);for(let Xe=0;Xe<Pe.length;Xe++)Se(Pe[Xe],Me);Pe.length===2?K(T,O,q):T.projectionMatrix.copy(O.projectionMatrix),Re(Z,T,Me)};function Re(Z,fe,Ae){Ae===null?Z.matrix.copy(fe.matrixWorld):(Z.matrix.copy(Ae.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(fe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(fe.projectionMatrix),Z.projectionMatrixInverse.copy(fe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Nd*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(S===null&&M===null))return m},this.setFoveation=function(Z){m=Z,S!==null&&(S.fixedFoveation=Z),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=Z)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(T)};let L=null;function ie(Z,fe){if(x=fe.getViewerPose(g||d),R=fe,x!==null){const Ae=x.views;M!==null&&(e.setRenderTargetFramebuffer(I,M.framebuffer),e.setRenderTarget(I));let Me=!1;Ae.length!==T.cameras.length&&(T.cameras.length=0,Me=!0);for(let et=0;et<Ae.length;et++){const Pt=Ae[et];let Xt=null;if(M!==null)Xt=M.getViewport(Pt);else{const V=_.getViewSubImage(S,Pt);Xt=V.viewport,et===0&&(e.setRenderTargetTextures(I,V.colorTexture,V.depthStencilTexture),e.setRenderTarget(I))}let bt=N[et];bt===void 0&&(bt=new _i,bt.layers.enable(et),bt.viewport=new tn,N[et]=bt),bt.matrix.fromArray(Pt.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(Pt.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),et===0&&(T.matrix.copy(bt.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Me===!0&&T.cameras.push(bt)}const Pe=l.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&_){const et=_.getDepthInformation(Ae[0]);et&&et.isValid&&et.texture&&w.init(e,et,l.renderState)}}for(let Ae=0;Ae<U.length;Ae++){const Me=D[Ae],Pe=U[Ae];Me!==null&&Pe!==void 0&&Pe.update(Me,fe,g||d)}L&&L(Z,fe),fe.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:fe}),R=null}const xe=new Ov;xe.setAnimationLoop(ie),this.setAnimationLoop=function(Z){L=Z},this.dispose=function(){}}}const Ms=new Hi,kA=new nn;function XA(r,e){function i(E,v){E.matrixAutoUpdate===!0&&E.updateMatrix(),v.value.copy(E.matrix)}function s(E,v){v.color.getRGB(E.fogColor.value,Cv(r)),v.isFog?(E.fogNear.value=v.near,E.fogFar.value=v.far):v.isFogExp2&&(E.fogDensity.value=v.density)}function l(E,v,I,U,D){v.isMeshBasicMaterial||v.isMeshLambertMaterial?u(E,v):v.isMeshToonMaterial?(u(E,v),_(E,v)):v.isMeshPhongMaterial?(u(E,v),x(E,v)):v.isMeshStandardMaterial?(u(E,v),S(E,v),v.isMeshPhysicalMaterial&&M(E,v,D)):v.isMeshMatcapMaterial?(u(E,v),R(E,v)):v.isMeshDepthMaterial?u(E,v):v.isMeshDistanceMaterial?(u(E,v),w(E,v)):v.isMeshNormalMaterial?u(E,v):v.isLineBasicMaterial?(d(E,v),v.isLineDashedMaterial&&p(E,v)):v.isPointsMaterial?m(E,v,I,U):v.isSpriteMaterial?g(E,v):v.isShadowMaterial?(E.color.value.copy(v.color),E.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function u(E,v){E.opacity.value=v.opacity,v.color&&E.diffuse.value.copy(v.color),v.emissive&&E.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(E.map.value=v.map,i(v.map,E.mapTransform)),v.alphaMap&&(E.alphaMap.value=v.alphaMap,i(v.alphaMap,E.alphaMapTransform)),v.bumpMap&&(E.bumpMap.value=v.bumpMap,i(v.bumpMap,E.bumpMapTransform),E.bumpScale.value=v.bumpScale,v.side===Fn&&(E.bumpScale.value*=-1)),v.normalMap&&(E.normalMap.value=v.normalMap,i(v.normalMap,E.normalMapTransform),E.normalScale.value.copy(v.normalScale),v.side===Fn&&E.normalScale.value.negate()),v.displacementMap&&(E.displacementMap.value=v.displacementMap,i(v.displacementMap,E.displacementMapTransform),E.displacementScale.value=v.displacementScale,E.displacementBias.value=v.displacementBias),v.emissiveMap&&(E.emissiveMap.value=v.emissiveMap,i(v.emissiveMap,E.emissiveMapTransform)),v.specularMap&&(E.specularMap.value=v.specularMap,i(v.specularMap,E.specularMapTransform)),v.alphaTest>0&&(E.alphaTest.value=v.alphaTest);const I=e.get(v),U=I.envMap,D=I.envMapRotation;U&&(E.envMap.value=U,Ms.copy(D),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),E.envMapRotation.value.setFromMatrix4(kA.makeRotationFromEuler(Ms)),E.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,E.reflectivity.value=v.reflectivity,E.ior.value=v.ior,E.refractionRatio.value=v.refractionRatio),v.lightMap&&(E.lightMap.value=v.lightMap,E.lightMapIntensity.value=v.lightMapIntensity,i(v.lightMap,E.lightMapTransform)),v.aoMap&&(E.aoMap.value=v.aoMap,E.aoMapIntensity.value=v.aoMapIntensity,i(v.aoMap,E.aoMapTransform))}function d(E,v){E.diffuse.value.copy(v.color),E.opacity.value=v.opacity,v.map&&(E.map.value=v.map,i(v.map,E.mapTransform))}function p(E,v){E.dashSize.value=v.dashSize,E.totalSize.value=v.dashSize+v.gapSize,E.scale.value=v.scale}function m(E,v,I,U){E.diffuse.value.copy(v.color),E.opacity.value=v.opacity,E.size.value=v.size*I,E.scale.value=U*.5,v.map&&(E.map.value=v.map,i(v.map,E.uvTransform)),v.alphaMap&&(E.alphaMap.value=v.alphaMap,i(v.alphaMap,E.alphaMapTransform)),v.alphaTest>0&&(E.alphaTest.value=v.alphaTest)}function g(E,v){E.diffuse.value.copy(v.color),E.opacity.value=v.opacity,E.rotation.value=v.rotation,v.map&&(E.map.value=v.map,i(v.map,E.mapTransform)),v.alphaMap&&(E.alphaMap.value=v.alphaMap,i(v.alphaMap,E.alphaMapTransform)),v.alphaTest>0&&(E.alphaTest.value=v.alphaTest)}function x(E,v){E.specular.value.copy(v.specular),E.shininess.value=Math.max(v.shininess,1e-4)}function _(E,v){v.gradientMap&&(E.gradientMap.value=v.gradientMap)}function S(E,v){E.metalness.value=v.metalness,v.metalnessMap&&(E.metalnessMap.value=v.metalnessMap,i(v.metalnessMap,E.metalnessMapTransform)),E.roughness.value=v.roughness,v.roughnessMap&&(E.roughnessMap.value=v.roughnessMap,i(v.roughnessMap,E.roughnessMapTransform)),v.envMap&&(E.envMapIntensity.value=v.envMapIntensity)}function M(E,v,I){E.ior.value=v.ior,v.sheen>0&&(E.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),E.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(E.sheenColorMap.value=v.sheenColorMap,i(v.sheenColorMap,E.sheenColorMapTransform)),v.sheenRoughnessMap&&(E.sheenRoughnessMap.value=v.sheenRoughnessMap,i(v.sheenRoughnessMap,E.sheenRoughnessMapTransform))),v.clearcoat>0&&(E.clearcoat.value=v.clearcoat,E.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(E.clearcoatMap.value=v.clearcoatMap,i(v.clearcoatMap,E.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(E.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,i(v.clearcoatRoughnessMap,E.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(E.clearcoatNormalMap.value=v.clearcoatNormalMap,i(v.clearcoatNormalMap,E.clearcoatNormalMapTransform),E.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Fn&&E.clearcoatNormalScale.value.negate())),v.dispersion>0&&(E.dispersion.value=v.dispersion),v.iridescence>0&&(E.iridescence.value=v.iridescence,E.iridescenceIOR.value=v.iridescenceIOR,E.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],E.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(E.iridescenceMap.value=v.iridescenceMap,i(v.iridescenceMap,E.iridescenceMapTransform)),v.iridescenceThicknessMap&&(E.iridescenceThicknessMap.value=v.iridescenceThicknessMap,i(v.iridescenceThicknessMap,E.iridescenceThicknessMapTransform))),v.transmission>0&&(E.transmission.value=v.transmission,E.transmissionSamplerMap.value=I.texture,E.transmissionSamplerSize.value.set(I.width,I.height),v.transmissionMap&&(E.transmissionMap.value=v.transmissionMap,i(v.transmissionMap,E.transmissionMapTransform)),E.thickness.value=v.thickness,v.thicknessMap&&(E.thicknessMap.value=v.thicknessMap,i(v.thicknessMap,E.thicknessMapTransform)),E.attenuationDistance.value=v.attenuationDistance,E.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(E.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(E.anisotropyMap.value=v.anisotropyMap,i(v.anisotropyMap,E.anisotropyMapTransform))),E.specularIntensity.value=v.specularIntensity,E.specularColor.value.copy(v.specularColor),v.specularColorMap&&(E.specularColorMap.value=v.specularColorMap,i(v.specularColorMap,E.specularColorMapTransform)),v.specularIntensityMap&&(E.specularIntensityMap.value=v.specularIntensityMap,i(v.specularIntensityMap,E.specularIntensityMapTransform))}function R(E,v){v.matcap&&(E.matcap.value=v.matcap)}function w(E,v){const I=e.get(v).light;E.referencePosition.value.setFromMatrixPosition(I.matrixWorld),E.nearDistance.value=I.shadow.camera.near,E.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function qA(r,e,i,s){let l={},u={},d=[];const p=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function m(I,U){const D=U.program;s.uniformBlockBinding(I,D)}function g(I,U){let D=l[I.id];D===void 0&&(R(I),D=x(I),l[I.id]=D,I.addEventListener("dispose",E));const j=U.program;s.updateUBOMapping(I,j);const B=e.render.frame;u[I.id]!==B&&(S(I),u[I.id]=B)}function x(I){const U=_();I.__bindingPointIndex=U;const D=r.createBuffer(),j=I.__size,B=I.usage;return r.bindBuffer(r.UNIFORM_BUFFER,D),r.bufferData(r.UNIFORM_BUFFER,j,B),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,U,D),D}function _(){for(let I=0;I<p;I++)if(d.indexOf(I)===-1)return d.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(I){const U=l[I.id],D=I.uniforms,j=I.__cache;r.bindBuffer(r.UNIFORM_BUFFER,U);for(let B=0,O=D.length;B<O;B++){const q=Array.isArray(D[B])?D[B]:[D[B]];for(let N=0,T=q.length;N<T;N++){const P=q[N];if(M(P,B,N,j)===!0){const J=P.__offset,ne=Array.isArray(P.value)?P.value:[P.value];let he=0;for(let ge=0;ge<ne.length;ge++){const F=ne[ge],Q=w(F);typeof F=="number"||typeof F=="boolean"?(P.__data[0]=F,r.bufferSubData(r.UNIFORM_BUFFER,J+he,P.__data)):F.isMatrix3?(P.__data[0]=F.elements[0],P.__data[1]=F.elements[1],P.__data[2]=F.elements[2],P.__data[3]=0,P.__data[4]=F.elements[3],P.__data[5]=F.elements[4],P.__data[6]=F.elements[5],P.__data[7]=0,P.__data[8]=F.elements[6],P.__data[9]=F.elements[7],P.__data[10]=F.elements[8],P.__data[11]=0):(F.toArray(P.__data,he),he+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,J,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function M(I,U,D,j){const B=I.value,O=U+"_"+D;if(j[O]===void 0)return typeof B=="number"||typeof B=="boolean"?j[O]=B:j[O]=B.clone(),!0;{const q=j[O];if(typeof B=="number"||typeof B=="boolean"){if(q!==B)return j[O]=B,!0}else if(q.equals(B)===!1)return q.copy(B),!0}return!1}function R(I){const U=I.uniforms;let D=0;const j=16;for(let O=0,q=U.length;O<q;O++){const N=Array.isArray(U[O])?U[O]:[U[O]];for(let T=0,P=N.length;T<P;T++){const J=N[T],ne=Array.isArray(J.value)?J.value:[J.value];for(let he=0,ge=ne.length;he<ge;he++){const F=ne[he],Q=w(F),K=D%j,Se=K%Q.boundary,Re=K+Se;D+=Se,Re!==0&&j-Re<Q.storage&&(D+=j-Re),J.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=D,D+=Q.storage}}}const B=D%j;return B>0&&(D+=j-B),I.__size=D,I.__cache={},this}function w(I){const U={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(U.boundary=4,U.storage=4):I.isVector2?(U.boundary=8,U.storage=8):I.isVector3||I.isColor?(U.boundary=16,U.storage=12):I.isVector4?(U.boundary=16,U.storage=16):I.isMatrix3?(U.boundary=48,U.storage=48):I.isMatrix4?(U.boundary=64,U.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),U}function E(I){const U=I.target;U.removeEventListener("dispose",E);const D=d.indexOf(U.__bindingPointIndex);d.splice(D,1),r.deleteBuffer(l[U.id]),delete l[U.id],delete u[U.id]}function v(){for(const I in l)r.deleteBuffer(l[I]);d=[],l={},u={}}return{bind:m,update:g,dispose:v}}class Fv{constructor(e={}){const{canvas:i=RM(),context:s=null,depth:l=!0,stencil:u=!1,alpha:d=!1,antialias:p=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:g=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:S=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=d;const R=new Uint32Array(4),w=new Int32Array(4);let E=null,v=null;const I=[],U=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Za,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let j=!1;this._outputColorSpace=Kn;let B=0,O=0,q=null,N=-1,T=null;const P=new tn,J=new tn;let ne=null;const he=new St(0);let ge=0,F=i.width,Q=i.height,K=1,Se=null,Re=null;const L=new tn(0,0,F,Q),ie=new tn(0,0,F,Q);let xe=!1;const Z=new Wd;let fe=!1,Ae=!1;const Me=new nn,Pe=new nn,Xe=new te,et=new tn,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function bt(){return q===null?K:1}let V=s;function hn(C,W){return i.getContext(C,W)}try{const C={alpha:!0,depth:l,stencil:u,antialias:p,premultipliedAlpha:m,preserveDrawingBuffer:g,powerPreference:x,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Id}`),i.addEventListener("webglcontextlost",Be,!1),i.addEventListener("webglcontextrestored",be,!1),i.addEventListener("webglcontextcreationerror",_e,!1),V===null){const W="webgl2";if(V=hn(W,C),V===null)throw hn(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Mt,zt,ke,vt,Qe,ot,an,z,b,ae,pe,ve,ce,qe,De,Ve,We,ye,we,Ye,je,Ne,at,k;function Ue(){Mt=new iT(V),Mt.init(),Ne=new FA(V,Mt),zt=new Kb(V,Mt,e,Ne),ke=new IA(V,Mt),zt.reverseDepthBuffer&&S&&ke.buffers.depth.setReversed(!0),vt=new rT(V),Qe=new bA,ot=new BA(V,Mt,ke,Qe,zt,Ne,vt),an=new Jb(D),z=new nT(D),b=new h1(V),at=new Yb(V,b),ae=new aT(V,b,vt,at),pe=new lT(V,ae,b,vt),we=new oT(V,zt,ot),Ve=new Qb(Qe),ve=new EA(D,an,z,Mt,zt,at,Ve),ce=new XA(D,Qe),qe=new AA,De=new UA(Mt),ye=new Wb(D,an,z,ke,pe,M,m),We=new PA(D,pe,zt),k=new qA(V,vt,zt,ke),Ye=new Zb(V,Mt,vt),je=new sT(V,Mt,vt),vt.programs=ve.programs,D.capabilities=zt,D.extensions=Mt,D.properties=Qe,D.renderLists=qe,D.shadowMap=We,D.state=ke,D.info=vt}Ue();const Ee=new GA(D,V);this.xr=Ee,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const C=Mt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Mt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(C){C!==void 0&&(K=C,this.setSize(F,Q,!1))},this.getSize=function(C){return C.set(F,Q)},this.setSize=function(C,W,re=!0){if(Ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,Q=W,i.width=Math.floor(C*K),i.height=Math.floor(W*K),re===!0&&(i.style.width=C+"px",i.style.height=W+"px"),this.setViewport(0,0,C,W)},this.getDrawingBufferSize=function(C){return C.set(F*K,Q*K).floor()},this.setDrawingBufferSize=function(C,W,re){F=C,Q=W,K=re,i.width=Math.floor(C*re),i.height=Math.floor(W*re),this.setViewport(0,0,C,W)},this.getCurrentViewport=function(C){return C.copy(P)},this.getViewport=function(C){return C.copy(L)},this.setViewport=function(C,W,re,oe){C.isVector4?L.set(C.x,C.y,C.z,C.w):L.set(C,W,re,oe),ke.viewport(P.copy(L).multiplyScalar(K).round())},this.getScissor=function(C){return C.copy(ie)},this.setScissor=function(C,W,re,oe){C.isVector4?ie.set(C.x,C.y,C.z,C.w):ie.set(C,W,re,oe),ke.scissor(J.copy(ie).multiplyScalar(K).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(C){ke.setScissorTest(xe=C)},this.setOpaqueSort=function(C){Se=C},this.setTransparentSort=function(C){Re=C},this.getClearColor=function(C){return C.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(C=!0,W=!0,re=!0){let oe=0;if(C){let X=!1;if(q!==null){const Ce=q.texture.format;X=Ce===kd||Ce===Gd||Ce===Vd}if(X){const Ce=q.texture.type,Le=Ce===Li||Ce===Ds||Ce===Yo||Ce===Zo||Ce===Fd||Ce===Hd,Ie=ye.getClearColor(),ze=ye.getClearAlpha(),nt=Ie.r,it=Ie.g,Ze=Ie.b;Le?(R[0]=nt,R[1]=it,R[2]=Ze,R[3]=ze,V.clearBufferuiv(V.COLOR,0,R)):(w[0]=nt,w[1]=it,w[2]=Ze,w[3]=ze,V.clearBufferiv(V.COLOR,0,w))}else oe|=V.COLOR_BUFFER_BIT}W&&(oe|=V.DEPTH_BUFFER_BIT),re&&(oe|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Be,!1),i.removeEventListener("webglcontextrestored",be,!1),i.removeEventListener("webglcontextcreationerror",_e,!1),ye.dispose(),qe.dispose(),De.dispose(),Qe.dispose(),an.dispose(),z.dispose(),pe.dispose(),at.dispose(),k.dispose(),ve.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",kr),Ee.removeEventListener("sessionend",Xr),Oi.stop()};function Be(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),j=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),j=!1;const C=vt.autoReset,W=We.enabled,re=We.autoUpdate,oe=We.needsUpdate,X=We.type;Ue(),vt.autoReset=C,We.enabled=W,We.autoUpdate=re,We.needsUpdate=oe,We.type=X}function _e(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Fe(C){const W=C.target;W.removeEventListener("dispose",Fe),st(W)}function st(C){It(C),Qe.remove(C)}function It(C){const W=Qe.get(C).programs;W!==void 0&&(W.forEach(function(re){ve.releaseProgram(re)}),C.isShaderMaterial&&ve.releaseShaderCache(C))}this.renderBufferDirect=function(C,W,re,oe,X,Ce){W===null&&(W=Pt);const Le=X.isMesh&&X.matrixWorld.determinant()<0,Ie=Wr(C,W,re,oe,X);ke.setMaterial(oe,Le);let ze=re.index,nt=1;if(oe.wireframe===!0){if(ze=ae.getWireframeAttribute(re),ze===void 0)return;nt=2}const it=re.drawRange,Ze=re.attributes.position;let mt=it.start*nt,Tt=(it.start+it.count)*nt;Ce!==null&&(mt=Math.max(mt,Ce.start*nt),Tt=Math.min(Tt,(Ce.start+Ce.count)*nt)),ze!==null?(mt=Math.max(mt,0),Tt=Math.min(Tt,ze.count)):Ze!=null&&(mt=Math.max(mt,0),Tt=Math.min(Tt,Ze.count));const Bt=Tt-mt;if(Bt<0||Bt===1/0)return;at.setup(X,oe,Ie,re,ze);let Ct,rt=Ye;if(ze!==null&&(Ct=b.get(ze),rt=je,rt.setIndex(Ct)),X.isMesh)oe.wireframe===!0?(ke.setLineWidth(oe.wireframeLinewidth*bt()),rt.setMode(V.LINES)):rt.setMode(V.TRIANGLES);else if(X.isLine){let $e=oe.linewidth;$e===void 0&&($e=1),ke.setLineWidth($e*bt()),X.isLineSegments?rt.setMode(V.LINES):X.isLineLoop?rt.setMode(V.LINE_LOOP):rt.setMode(V.LINE_STRIP)}else X.isPoints?rt.setMode(V.POINTS):X.isSprite&&rt.setMode(V.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Lr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),rt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Mt.get("WEBGL_multi_draw"))rt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const $e=X._multiDrawStarts,dn=X._multiDrawCounts,At=X._multiDrawCount,Hn=ze?b.get(ze).bytesPerElement:1,Ei=Qe.get(oe).currentProgram.getUniforms();for(let Pn=0;Pn<At;Pn++)Ei.setValue(V,"_gl_DrawID",Pn),rt.render($e[Pn]/Hn,dn[Pn])}else if(X.isInstancedMesh)rt.renderInstances(mt,Bt,X.count);else if(re.isInstancedBufferGeometry){const $e=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,dn=Math.min(re.instanceCount,$e);rt.renderInstances(mt,Bt,dn)}else rt.render(mt,Bt)};function Rt(C,W,re){C.transparent===!0&&C.side===Di&&C.forceSinglePass===!1?(C.side=Fn,C.needsUpdate=!0,Kt(C,W,re),C.side=Ka,C.needsUpdate=!0,Kt(C,W,re),C.side=Di):Kt(C,W,re)}this.compile=function(C,W,re=null){re===null&&(re=C),v=De.get(re),v.init(W),U.push(v),re.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),C!==re&&C.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),v.setupLights();const oe=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const Ce=X.material;if(Ce)if(Array.isArray(Ce))for(let Le=0;Le<Ce.length;Le++){const Ie=Ce[Le];Rt(Ie,re,X),oe.add(Ie)}else Rt(Ce,re,X),oe.add(Ce)}),v=U.pop(),oe},this.compileAsync=function(C,W,re=null){const oe=this.compile(C,W,re);return new Promise(X=>{function Ce(){if(oe.forEach(function(Le){Qe.get(Le).currentProgram.isReady()&&oe.delete(Le)}),oe.size===0){X(C);return}setTimeout(Ce,10)}Mt.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Sn=null;function Si(C){Sn&&Sn(C)}function kr(){Oi.stop()}function Xr(){Oi.start()}const Oi=new Ov;Oi.setAnimationLoop(Si),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(C){Sn=C,Ee.setAnimationLoop(C),C===null?Oi.stop():Oi.start()},Ee.addEventListener("sessionstart",kr),Ee.addEventListener("sessionend",Xr),this.render=function(C,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(W),W=Ee.getCamera()),C.isScene===!0&&C.onBeforeRender(D,C,W,q),v=De.get(C,U.length),v.init(W),U.push(v),Pe.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Z.setFromProjectionMatrix(Pe),Ae=this.localClippingEnabled,fe=Ve.init(this.clippingPlanes,Ae),E=qe.get(C,I.length),E.init(),I.push(E),Ee.enabled===!0&&Ee.isPresenting===!0){const Ce=D.xr.getDepthSensingMesh();Ce!==null&&Ja(Ce,W,-1/0,D.sortObjects)}Ja(C,W,0,D.sortObjects),E.finish(),D.sortObjects===!0&&E.sort(Se,Re),Xt=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,Xt&&ye.addToRenderList(E,C),this.info.render.frame++,fe===!0&&Ve.beginShadows();const re=v.state.shadowsArray;We.render(re,C,W),fe===!0&&Ve.endShadows(),this.info.autoReset===!0&&this.info.reset();const oe=E.opaque,X=E.transmissive;if(v.setupLights(),W.isArrayCamera){const Ce=W.cameras;if(X.length>0)for(let Le=0,Ie=Ce.length;Le<Ie;Le++){const ze=Ce[Le];qr(oe,X,C,ze)}Xt&&ye.render(C);for(let Le=0,Ie=Ce.length;Le<Ie;Le++){const ze=Ce[Le];Ps(E,C,ze,ze.viewport)}}else X.length>0&&qr(oe,X,C,W),Xt&&ye.render(C),Ps(E,C,W);q!==null&&O===0&&(ot.updateMultisampleRenderTarget(q),ot.updateRenderTargetMipmap(q)),C.isScene===!0&&C.onAfterRender(D,C,W),at.resetDefaultState(),N=-1,T=null,U.pop(),U.length>0?(v=U[U.length-1],fe===!0&&Ve.setGlobalState(D.clippingPlanes,v.state.camera)):v=null,I.pop(),I.length>0?E=I[I.length-1]:E=null};function Ja(C,W,re,oe){if(C.visible===!1)return;if(C.layers.test(W.layers)){if(C.isGroup)re=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(W);else if(C.isLight)v.pushLight(C),C.castShadow&&v.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Z.intersectsSprite(C)){oe&&et.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Pe);const Le=pe.update(C),Ie=C.material;Ie.visible&&E.push(C,Le,Ie,re,et.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Z.intersectsObject(C))){const Le=pe.update(C),Ie=C.material;if(oe&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),et.copy(C.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),et.copy(Le.boundingSphere.center)),et.applyMatrix4(C.matrixWorld).applyMatrix4(Pe)),Array.isArray(Ie)){const ze=Le.groups;for(let nt=0,it=ze.length;nt<it;nt++){const Ze=ze[nt],mt=Ie[Ze.materialIndex];mt&&mt.visible&&E.push(C,Le,mt,re,et.z,Ze)}}else Ie.visible&&E.push(C,Le,Ie,re,et.z,null)}}const Ce=C.children;for(let Le=0,Ie=Ce.length;Le<Ie;Le++)Ja(Ce[Le],W,re,oe)}function Ps(C,W,re,oe){const X=C.opaque,Ce=C.transmissive,Le=C.transparent;v.setupLightsView(re),fe===!0&&Ve.setGlobalState(D.clippingPlanes,re),oe&&ke.viewport(P.copy(oe)),X.length>0&&$a(X,W,re),Ce.length>0&&$a(Ce,W,re),Le.length>0&&$a(Le,W,re),ke.buffers.depth.setTest(!0),ke.buffers.depth.setMask(!0),ke.buffers.color.setMask(!0),ke.setPolygonOffset(!1)}function qr(C,W,re,oe){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[oe.id]===void 0&&(v.state.transmissionRenderTarget[oe.id]=new Us(1,1,{generateMipmaps:!0,type:Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float")?Jo:Li,minFilter:Rs,samples:4,stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Nt.workingColorSpace}));const Ce=v.state.transmissionRenderTarget[oe.id],Le=oe.viewport||P;Ce.setSize(Le.z*D.transmissionResolutionScale,Le.w*D.transmissionResolutionScale);const Ie=D.getRenderTarget();D.setRenderTarget(Ce),D.getClearColor(he),ge=D.getClearAlpha(),ge<1&&D.setClearColor(16777215,.5),D.clear(),Xt&&ye.render(re);const ze=D.toneMapping;D.toneMapping=Za;const nt=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),v.setupLightsView(oe),fe===!0&&Ve.setGlobalState(D.clippingPlanes,oe),$a(C,re,oe),ot.updateMultisampleRenderTarget(Ce),ot.updateRenderTargetMipmap(Ce),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let Ze=0,mt=W.length;Ze<mt;Ze++){const Tt=W[Ze],Bt=Tt.object,Ct=Tt.geometry,rt=Tt.material,$e=Tt.group;if(rt.side===Di&&Bt.layers.test(oe.layers)){const dn=rt.side;rt.side=Fn,rt.needsUpdate=!0,Mi(Bt,re,oe,Ct,rt,$e),rt.side=dn,rt.needsUpdate=!0,it=!0}}it===!0&&(ot.updateMultisampleRenderTarget(Ce),ot.updateRenderTargetMipmap(Ce))}D.setRenderTarget(Ie),D.setClearColor(he,ge),nt!==void 0&&(oe.viewport=nt),D.toneMapping=ze}function $a(C,W,re){const oe=W.isScene===!0?W.overrideMaterial:null;for(let X=0,Ce=C.length;X<Ce;X++){const Le=C[X],Ie=Le.object,ze=Le.geometry,nt=Le.group;let it=Le.material;it.allowOverride===!0&&oe!==null&&(it=oe),Ie.layers.test(re.layers)&&Mi(Ie,W,re,ze,it,nt)}}function Mi(C,W,re,oe,X,Ce){C.onBeforeRender(D,W,re,oe,X,Ce),C.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(D,W,re,oe,C,Ce),X.transparent===!0&&X.side===Di&&X.forceSinglePass===!1?(X.side=Fn,X.needsUpdate=!0,D.renderBufferDirect(re,W,oe,X,C,Ce),X.side=Ka,X.needsUpdate=!0,D.renderBufferDirect(re,W,oe,X,C,Ce),X.side=Di):D.renderBufferDirect(re,W,oe,X,C,Ce),C.onAfterRender(D,W,re,oe,X,Ce)}function Kt(C,W,re){W.isScene!==!0&&(W=Pt);const oe=Qe.get(C),X=v.state.lights,Ce=v.state.shadowsArray,Le=X.state.version,Ie=ve.getParameters(C,X.state,Ce,W,re),ze=ve.getProgramCacheKey(Ie);let nt=oe.programs;oe.environment=C.isMeshStandardMaterial?W.environment:null,oe.fog=W.fog,oe.envMap=(C.isMeshStandardMaterial?z:an).get(C.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&C.envMap===null?W.environmentRotation:C.envMapRotation,nt===void 0&&(C.addEventListener("dispose",Fe),nt=new Map,oe.programs=nt);let it=nt.get(ze);if(it!==void 0){if(oe.currentProgram===it&&oe.lightsStateVersion===Le)return ji(C,Ie),it}else Ie.uniforms=ve.getUniforms(C),C.onBeforeCompile(Ie,D),it=ve.acquireProgram(Ie,ze),nt.set(ze,it),oe.uniforms=Ie.uniforms;const Ze=oe.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ze.clippingPlanes=Ve.uniform),ji(C,Ie),oe.needsLights=Qc(C),oe.lightsStateVersion=Le,oe.needsLights&&(Ze.ambientLightColor.value=X.state.ambient,Ze.lightProbe.value=X.state.probe,Ze.directionalLights.value=X.state.directional,Ze.directionalLightShadows.value=X.state.directionalShadow,Ze.spotLights.value=X.state.spot,Ze.spotLightShadows.value=X.state.spotShadow,Ze.rectAreaLights.value=X.state.rectArea,Ze.ltc_1.value=X.state.rectAreaLTC1,Ze.ltc_2.value=X.state.rectAreaLTC2,Ze.pointLights.value=X.state.point,Ze.pointLightShadows.value=X.state.pointShadow,Ze.hemisphereLights.value=X.state.hemi,Ze.directionalShadowMap.value=X.state.directionalShadowMap,Ze.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ze.spotShadowMap.value=X.state.spotShadowMap,Ze.spotLightMatrix.value=X.state.spotLightMatrix,Ze.spotLightMap.value=X.state.spotLightMap,Ze.pointShadowMap.value=X.state.pointShadowMap,Ze.pointShadowMatrix.value=X.state.pointShadowMatrix),oe.currentProgram=it,oe.uniformsList=null,it}function Mn(C){if(C.uniformsList===null){const W=C.currentProgram.getUniforms();C.uniformsList=Fc.seqWithValue(W.seq,C.uniforms)}return C.uniformsList}function ji(C,W){const re=Qe.get(C);re.outputColorSpace=W.outputColorSpace,re.batching=W.batching,re.batchingColor=W.batchingColor,re.instancing=W.instancing,re.instancingColor=W.instancingColor,re.instancingMorph=W.instancingMorph,re.skinning=W.skinning,re.morphTargets=W.morphTargets,re.morphNormals=W.morphNormals,re.morphColors=W.morphColors,re.morphTargetsCount=W.morphTargetsCount,re.numClippingPlanes=W.numClippingPlanes,re.numIntersection=W.numClipIntersection,re.vertexAlphas=W.vertexAlphas,re.vertexTangents=W.vertexTangents,re.toneMapping=W.toneMapping}function Wr(C,W,re,oe,X){W.isScene!==!0&&(W=Pt),ot.resetTextureUnits();const Ce=W.fog,Le=oe.isMeshStandardMaterial?W.environment:null,Ie=q===null?D.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Br,ze=(oe.isMeshStandardMaterial?z:an).get(oe.envMap||Le),nt=oe.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,it=!!re.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Ze=!!re.morphAttributes.position,mt=!!re.morphAttributes.normal,Tt=!!re.morphAttributes.color;let Bt=Za;oe.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Bt=D.toneMapping);const Ct=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,rt=Ct!==void 0?Ct.length:0,$e=Qe.get(oe),dn=v.state.lights;if(fe===!0&&(Ae===!0||C!==T)){const Qt=C===T&&oe.id===N;Ve.setState(oe,C,Qt)}let At=!1;oe.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==dn.state.version||$e.outputColorSpace!==Ie||X.isBatchedMesh&&$e.batching===!1||!X.isBatchedMesh&&$e.batching===!0||X.isBatchedMesh&&$e.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&$e.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&$e.instancing===!1||!X.isInstancedMesh&&$e.instancing===!0||X.isSkinnedMesh&&$e.skinning===!1||!X.isSkinnedMesh&&$e.skinning===!0||X.isInstancedMesh&&$e.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&$e.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&$e.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&$e.instancingMorph===!1&&X.morphTexture!==null||$e.envMap!==ze||oe.fog===!0&&$e.fog!==Ce||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==Ve.numPlanes||$e.numIntersection!==Ve.numIntersection)||$e.vertexAlphas!==nt||$e.vertexTangents!==it||$e.morphTargets!==Ze||$e.morphNormals!==mt||$e.morphColors!==Tt||$e.toneMapping!==Bt||$e.morphTargetsCount!==rt)&&(At=!0):(At=!0,$e.__version=oe.version);let Hn=$e.currentProgram;At===!0&&(Hn=Kt(oe,W,X));let Ei=!1,Pn=!1,vn=!1;const Ft=Hn.getUniforms(),zn=$e.uniforms;if(ke.useProgram(Hn.program)&&(Ei=!0,Pn=!0,vn=!0),oe.id!==N&&(N=oe.id,Pn=!0),Ei||T!==C){ke.buffers.depth.getReversed()?(Me.copy(C.projectionMatrix),wM(Me),DM(Me),Ft.setValue(V,"projectionMatrix",Me)):Ft.setValue(V,"projectionMatrix",C.projectionMatrix),Ft.setValue(V,"viewMatrix",C.matrixWorldInverse);const En=Ft.map.cameraPosition;En!==void 0&&En.setValue(V,Xe.setFromMatrixPosition(C.matrixWorld)),zt.logarithmicDepthBuffer&&Ft.setValue(V,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Ft.setValue(V,"isOrthographic",C.isOrthographicCamera===!0),T!==C&&(T=C,Pn=!0,vn=!0)}if(X.isSkinnedMesh){Ft.setOptional(V,X,"bindMatrix"),Ft.setOptional(V,X,"bindMatrixInverse");const Qt=X.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),Ft.setValue(V,"boneTexture",Qt.boneTexture,ot))}X.isBatchedMesh&&(Ft.setOptional(V,X,"batchingTexture"),Ft.setValue(V,"batchingTexture",X._matricesTexture,ot),Ft.setOptional(V,X,"batchingIdTexture"),Ft.setValue(V,"batchingIdTexture",X._indirectTexture,ot),Ft.setOptional(V,X,"batchingColorTexture"),X._colorsTexture!==null&&Ft.setValue(V,"batchingColorTexture",X._colorsTexture,ot));const Dn=re.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&we.update(X,re,Hn),(Pn||$e.receiveShadow!==X.receiveShadow)&&($e.receiveShadow=X.receiveShadow,Ft.setValue(V,"receiveShadow",X.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(zn.envMap.value=ze,zn.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&W.environment!==null&&(zn.envMapIntensity.value=W.environmentIntensity),Pn&&(Ft.setValue(V,"toneMappingExposure",D.toneMappingExposure),$e.needsLights&&Kc(zn,vn),Ce&&oe.fog===!0&&ce.refreshFogUniforms(zn,Ce),ce.refreshMaterialUniforms(zn,oe,K,Q,v.state.transmissionRenderTarget[C.id]),Fc.upload(V,Mn($e),zn,ot)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(Fc.upload(V,Mn($e),zn,ot),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Ft.setValue(V,"center",X.center),Ft.setValue(V,"modelViewMatrix",X.modelViewMatrix),Ft.setValue(V,"normalMatrix",X.normalMatrix),Ft.setValue(V,"modelMatrix",X.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){const Qt=oe.uniformsGroups;for(let En=0,zs=Qt.length;En<zs;En++){const jn=Qt[En];k.update(jn,Hn),k.bind(jn,Hn)}}return Hn}function Kc(C,W){C.ambientLightColor.needsUpdate=W,C.lightProbe.needsUpdate=W,C.directionalLights.needsUpdate=W,C.directionalLightShadows.needsUpdate=W,C.pointLights.needsUpdate=W,C.pointLightShadows.needsUpdate=W,C.spotLights.needsUpdate=W,C.spotLightShadows.needsUpdate=W,C.rectAreaLights.needsUpdate=W,C.hemisphereLights.needsUpdate=W}function Qc(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(C,W,re){const oe=Qe.get(C);oe.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),Qe.get(C.texture).__webglTexture=W,Qe.get(C.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:re,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,W){const re=Qe.get(C);re.__webglFramebuffer=W,re.__useDefaultFramebuffer=W===void 0};const tl=V.createFramebuffer();this.setRenderTarget=function(C,W=0,re=0){q=C,B=W,O=re;let oe=!0,X=null,Ce=!1,Le=!1;if(C){const ze=Qe.get(C);if(ze.__useDefaultFramebuffer!==void 0)ke.bindFramebuffer(V.FRAMEBUFFER,null),oe=!1;else if(ze.__webglFramebuffer===void 0)ot.setupRenderTarget(C);else if(ze.__hasExternalTextures)ot.rebindTextures(C,Qe.get(C.texture).__webglTexture,Qe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ze=C.depthTexture;if(ze.__boundDepthTexture!==Ze){if(Ze!==null&&Qe.has(Ze)&&(C.width!==Ze.image.width||C.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(C)}}const nt=C.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(Le=!0);const it=Qe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(it[W])?X=it[W][re]:X=it[W],Ce=!0):C.samples>0&&ot.useMultisampledRTT(C)===!1?X=Qe.get(C).__webglMultisampledFramebuffer:Array.isArray(it)?X=it[re]:X=it,P.copy(C.viewport),J.copy(C.scissor),ne=C.scissorTest}else P.copy(L).multiplyScalar(K).floor(),J.copy(ie).multiplyScalar(K).floor(),ne=xe;if(re!==0&&(X=tl),ke.bindFramebuffer(V.FRAMEBUFFER,X)&&oe&&ke.drawBuffers(C,X),ke.viewport(P),ke.scissor(J),ke.setScissorTest(ne),Ce){const ze=Qe.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+W,ze.__webglTexture,re)}else if(Le){const ze=Qe.get(C.texture),nt=W;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,ze.__webglTexture,re,nt)}else if(C!==null&&re!==0){const ze=Qe.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ze.__webglTexture,re)}N=-1},this.readRenderTargetPixels=function(C,W,re,oe,X,Ce,Le,Ie=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Qe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Le!==void 0&&(ze=ze[Le]),ze){ke.bindFramebuffer(V.FRAMEBUFFER,ze);try{const nt=C.textures[Ie],it=nt.format,Ze=nt.type;if(!zt.textureFormatReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=C.width-oe&&re>=0&&re<=C.height-X&&(C.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ie),V.readPixels(W,re,oe,X,Ne.convert(it),Ne.convert(Ze),Ce))}finally{const nt=q!==null?Qe.get(q).__webglFramebuffer:null;ke.bindFramebuffer(V.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(C,W,re,oe,X,Ce,Le,Ie=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Qe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Le!==void 0&&(ze=ze[Le]),ze)if(W>=0&&W<=C.width-oe&&re>=0&&re<=C.height-X){ke.bindFramebuffer(V.FRAMEBUFFER,ze);const nt=C.textures[Ie],it=nt.format,Ze=nt.type;if(!zt.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const mt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,mt),V.bufferData(V.PIXEL_PACK_BUFFER,Ce.byteLength,V.STREAM_READ),C.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ie),V.readPixels(W,re,oe,X,Ne.convert(it),Ne.convert(Ze),0);const Tt=q!==null?Qe.get(q).__webglFramebuffer:null;ke.bindFramebuffer(V.FRAMEBUFFER,Tt);const Bt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await CM(V,Bt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,mt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ce),V.deleteBuffer(mt),V.deleteSync(Bt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,W=null,re=0){const oe=Math.pow(2,-re),X=Math.floor(C.image.width*oe),Ce=Math.floor(C.image.height*oe),Le=W!==null?W.x:0,Ie=W!==null?W.y:0;ot.setTexture2D(C,0),V.copyTexSubImage2D(V.TEXTURE_2D,re,0,0,Le,Ie,X,Ce),ke.unbindTexture()};const es=V.createFramebuffer(),Yr=V.createFramebuffer();this.copyTextureToTexture=function(C,W,re=null,oe=null,X=0,Ce=null){Ce===null&&(X!==0?(Lr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ce=X,X=0):Ce=0);let Le,Ie,ze,nt,it,Ze,mt,Tt,Bt;const Ct=C.isCompressedTexture?C.mipmaps[Ce]:C.image;if(re!==null)Le=re.max.x-re.min.x,Ie=re.max.y-re.min.y,ze=re.isBox3?re.max.z-re.min.z:1,nt=re.min.x,it=re.min.y,Ze=re.isBox3?re.min.z:0;else{const Dn=Math.pow(2,-X);Le=Math.floor(Ct.width*Dn),Ie=Math.floor(Ct.height*Dn),C.isDataArrayTexture?ze=Ct.depth:C.isData3DTexture?ze=Math.floor(Ct.depth*Dn):ze=1,nt=0,it=0,Ze=0}oe!==null?(mt=oe.x,Tt=oe.y,Bt=oe.z):(mt=0,Tt=0,Bt=0);const rt=Ne.convert(W.format),$e=Ne.convert(W.type);let dn;W.isData3DTexture?(ot.setTexture3D(W,0),dn=V.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ot.setTexture2DArray(W,0),dn=V.TEXTURE_2D_ARRAY):(ot.setTexture2D(W,0),dn=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,W.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,W.unpackAlignment);const At=V.getParameter(V.UNPACK_ROW_LENGTH),Hn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Ei=V.getParameter(V.UNPACK_SKIP_PIXELS),Pn=V.getParameter(V.UNPACK_SKIP_ROWS),vn=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ct.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ct.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,nt),V.pixelStorei(V.UNPACK_SKIP_ROWS,it),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ze);const Ft=C.isDataArrayTexture||C.isData3DTexture,zn=W.isDataArrayTexture||W.isData3DTexture;if(C.isDepthTexture){const Dn=Qe.get(C),Qt=Qe.get(W),En=Qe.get(Dn.__renderTarget),zs=Qe.get(Qt.__renderTarget);ke.bindFramebuffer(V.READ_FRAMEBUFFER,En.__webglFramebuffer),ke.bindFramebuffer(V.DRAW_FRAMEBUFFER,zs.__webglFramebuffer);for(let jn=0;jn<ze;jn++)Ft&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Qe.get(C).__webglTexture,X,Ze+jn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Qe.get(W).__webglTexture,Ce,Bt+jn)),V.blitFramebuffer(nt,it,Le,Ie,mt,Tt,Le,Ie,V.DEPTH_BUFFER_BIT,V.NEAREST);ke.bindFramebuffer(V.READ_FRAMEBUFFER,null),ke.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(X!==0||C.isRenderTargetTexture||Qe.has(C)){const Dn=Qe.get(C),Qt=Qe.get(W);ke.bindFramebuffer(V.READ_FRAMEBUFFER,es),ke.bindFramebuffer(V.DRAW_FRAMEBUFFER,Yr);for(let En=0;En<ze;En++)Ft?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Dn.__webglTexture,X,Ze+En):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Dn.__webglTexture,X),zn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Qt.__webglTexture,Ce,Bt+En):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Qt.__webglTexture,Ce),X!==0?V.blitFramebuffer(nt,it,Le,Ie,mt,Tt,Le,Ie,V.COLOR_BUFFER_BIT,V.NEAREST):zn?V.copyTexSubImage3D(dn,Ce,mt,Tt,Bt+En,nt,it,Le,Ie):V.copyTexSubImage2D(dn,Ce,mt,Tt,nt,it,Le,Ie);ke.bindFramebuffer(V.READ_FRAMEBUFFER,null),ke.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else zn?C.isDataTexture||C.isData3DTexture?V.texSubImage3D(dn,Ce,mt,Tt,Bt,Le,Ie,ze,rt,$e,Ct.data):W.isCompressedArrayTexture?V.compressedTexSubImage3D(dn,Ce,mt,Tt,Bt,Le,Ie,ze,rt,Ct.data):V.texSubImage3D(dn,Ce,mt,Tt,Bt,Le,Ie,ze,rt,$e,Ct):C.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Ce,mt,Tt,Le,Ie,rt,$e,Ct.data):C.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Ce,mt,Tt,Ct.width,Ct.height,rt,Ct.data):V.texSubImage2D(V.TEXTURE_2D,Ce,mt,Tt,Le,Ie,rt,$e,Ct);V.pixelStorei(V.UNPACK_ROW_LENGTH,At),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Hn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Ei),V.pixelStorei(V.UNPACK_SKIP_ROWS,Pn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,vn),Ce===0&&W.generateMipmaps&&V.generateMipmap(dn),ke.unbindTexture()},this.copyTextureToTexture3D=function(C,W,re=null,oe=null,X=0){return Lr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,W,re,oe,X)},this.initRenderTarget=function(C){Qe.get(C).__webglFramebuffer===void 0&&ot.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ot.setTextureCube(C,0):C.isData3DTexture?ot.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ot.setTexture2DArray(C,0):ot.setTexture2D(C,0),ke.unbindTexture()},this.resetState=function(){B=0,O=0,q=null,ke.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return da}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),i.unpackColorSpace=Nt._getUnpackColorSpace()}}const X0={type:"change"},Kd={type:"start"},Hv={type:"end"},Uc=new Mv,q0=new Xa,WA=Math.cos(70*AM.DEG2RAD),mn=new te,Zn=2*Math.PI,kt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Hh=1e-6;class jv extends u1{constructor(e,i=null){super(e,i),this.state=kt.NONE,this.target=new te,this.cursor=new te,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Nr.ROTATE,MIDDLE:Nr.DOLLY,RIGHT:Nr.PAN},this.touches={ONE:Cr.ROTATE,TWO:Cr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new te,this._lastQuaternion=new Ns,this._lastTargetPosition=new te,this._quat=new Ns().setFromUnitVectors(e.up,new te(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new x0,this._sphericalDelta=new x0,this._scale=1,this._panOffset=new te,this._rotateStart=new ut,this._rotateEnd=new ut,this._rotateDelta=new ut,this._panStart=new ut,this._panEnd=new ut,this._panDelta=new ut,this._dollyStart=new ut,this._dollyEnd=new ut,this._dollyDelta=new ut,this._dollyDirection=new te,this._mouse=new ut,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ZA.bind(this),this._onPointerDown=YA.bind(this),this._onPointerUp=KA.bind(this),this._onContextMenu=i2.bind(this),this._onMouseWheel=$A.bind(this),this._onKeyDown=e2.bind(this),this._onTouchStart=t2.bind(this),this._onTouchMove=n2.bind(this),this._onMouseDown=QA.bind(this),this._onMouseMove=JA.bind(this),this._interceptControlDown=a2.bind(this),this._interceptControlUp=s2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(X0),this.update(),this.state=kt.NONE}update(e=null){const i=this.object.position;mn.copy(i).sub(this.target),mn.applyQuaternion(this._quat),this._spherical.setFromVector3(mn),this.autoRotate&&this.state===kt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(s)&&isFinite(l)&&(s<-Math.PI?s+=Zn:s>Math.PI&&(s-=Zn),l<-Math.PI?l+=Zn:l>Math.PI&&(l-=Zn),s<=l?this._spherical.theta=Math.max(s,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+l)/2?Math.max(s,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let u=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const d=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),u=d!=this._spherical.radius}if(mn.setFromSpherical(this._spherical),mn.applyQuaternion(this._quatInverse),i.copy(this.target).add(mn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let d=null;if(this.object.isPerspectiveCamera){const p=mn.length();d=this._clampDistance(p*this._scale);const m=p-d;this.object.position.addScaledVector(this._dollyDirection,m),this.object.updateMatrixWorld(),u=!!m}else if(this.object.isOrthographicCamera){const p=new te(this._mouse.x,this._mouse.y,0);p.unproject(this.object);const m=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),u=m!==this.object.zoom;const g=new te(this._mouse.x,this._mouse.y,0);g.unproject(this.object),this.object.position.sub(g).add(p),this.object.updateMatrixWorld(),d=mn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;d!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(d).add(this.object.position):(Uc.origin.copy(this.object.position),Uc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Uc.direction))<WA?this.object.lookAt(this.target):(q0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Uc.intersectPlane(q0,this.target))))}else if(this.object.isOrthographicCamera){const d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),d!==this.object.zoom&&(this.object.updateProjectionMatrix(),u=!0)}return this._scale=1,this._performCursorZoom=!1,u||this._lastPosition.distanceToSquared(this.object.position)>Hh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Hh||this._lastTargetPosition.distanceToSquared(this.target)>Hh?(this.dispatchEvent(X0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Zn/60*this.autoRotateSpeed*e:Zn/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){mn.setFromMatrixColumn(i,0),mn.multiplyScalar(-e),this._panOffset.add(mn)}_panUp(e,i){this.screenSpacePanning===!0?mn.setFromMatrixColumn(i,1):(mn.setFromMatrixColumn(i,0),mn.crossVectors(this.object.up,mn)),mn.multiplyScalar(e),this._panOffset.add(mn)}_pan(e,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;mn.copy(l).sub(this.target);let u=mn.length();u*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*u/s.clientHeight,this.object.matrix),this._panUp(2*i*u/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),l=e-s.left,u=i-s.top,d=s.width,p=s.height;this._mouse.x=l/d*2-1,this._mouse.y=-(u/p)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Zn*this._rotateDelta.x/i.clientHeight),this._rotateUp(Zn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._rotateStart.set(s,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panStart.set(s,l)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,u=Math.sqrt(s*s+l*l);this._dollyStart.set(0,u)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),l=.5*(e.pageX+s.x),u=.5*(e.pageY+s.y);this._rotateEnd.set(l,u)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Zn*this._rotateDelta.x/i.clientHeight),this._rotateUp(Zn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panEnd.set(s,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,u=Math.sqrt(s*s+l*l);this._dollyEnd.set(0,u),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const d=(e.pageX+i.x)*.5,p=(e.pageY+i.y)*.5;this._updateZoomParameters(d,p)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new ut,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function YA(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r)))}function ZA(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function KA(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Hv),this.state=kt.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function QA(r){let e;switch(r.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Nr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=kt.DOLLY;break;case Nr.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=kt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=kt.ROTATE}break;case Nr.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=kt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=kt.PAN}break;default:this.state=kt.NONE}this.state!==kt.NONE&&this.dispatchEvent(Kd)}function JA(r){switch(this.state){case kt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case kt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case kt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function $A(r){this.enabled===!1||this.enableZoom===!1||this.state!==kt.NONE||(r.preventDefault(),this.dispatchEvent(Kd),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(Hv))}function e2(r){this.enabled!==!1&&this._handleKeyDown(r)}function t2(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case Cr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(r),this.state=kt.TOUCH_ROTATE;break;case Cr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(r),this.state=kt.TOUCH_PAN;break;default:this.state=kt.NONE}break;case 2:switch(this.touches.TWO){case Cr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=kt.TOUCH_DOLLY_PAN;break;case Cr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=kt.TOUCH_DOLLY_ROTATE;break;default:this.state=kt.NONE}break;default:this.state=kt.NONE}this.state!==kt.NONE&&this.dispatchEvent(Kd)}function n2(r){switch(this._trackPointer(r),this.state){case kt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case kt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case kt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case kt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=kt.NONE}}function i2(r){this.enabled!==!1&&r.preventDefault()}function a2(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function s2(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function W0(r){const e=new Float32Array(r.vertices.flat()),i=new Uint32Array(r.faces.flat()),s=new Qa;return s.setAttribute("position",new yi(e,3)),s.setIndex(new yi(i,1)),s.computeVertexNormals(),s.computeBoundingBox(),s.computeBoundingSphere(),s}function r2({caseId:r,embedded:e=!1}){const i=Te.useRef(null),[s,l]=Te.useState(null),[u,d]=Te.useState(null),[p,m]=Te.useState(!1);Te.useEffect(()=>{let x=!0;return en.mesh(r).then(_=>x&&l(_)).catch(_=>x&&d(_ instanceof Error?_.message:"Could not load the 3D mesh.")),()=>{x=!1}},[r]),Te.useEffect(()=>{if(!s||!i.current)return;const x=i.current,_=new Nv;_.background=new St("#071421");const S=new _i(45,1,.1,1e4),M=new Fv({antialias:!0,alpha:!1});M.setPixelRatio(Math.min(window.devicePixelRatio,2)),M.outputColorSpace=Kn,x.appendChild(M.domElement);const R=new jv(S,M.domElement);R.enableDamping=!0,R.dampingFactor=.07,R.autoRotate=!0,R.autoRotateSpeed=.7,_.add(new r1(12445695,1056816,2.4));const w=new v0(16777215,3.2);w.position.set(1,1,2),_.add(w);const E=new v0(4708293,2);E.position.set(-2,.5,-1),_.add(E);const v=new Xo,I=[],U=[];if(s.brain){const J=W0(s.brain),ne=new m0({color:8435672,transparent:!0,opacity:.16,roughness:.5,metalness:0,side:Di,depthWrite:!1});v.add(new xi(J,ne)),I.push(J),U.push(ne)}if(s.tumour){const J=W0(s.tumour),ne=new m0({color:15749714,emissive:4657425,emissiveIntensity:.85,roughness:.28,metalness:.05,clearcoat:.5,side:Di});v.add(new xi(J,ne)),I.push(J),U.push(ne)}_.add(v);const D=new jr().setFromObject(v),j=D.getCenter(new te),B=D.getSize(new te);v.position.sub(j);const O=Math.max(B.x,B.y,B.z,1);S.position.set(O*1.2,O*.75,O*1.35),S.near=O/1e3,S.far=O*20,S.updateProjectionMatrix(),R.target.set(0,0,0),R.update();const q=()=>{const J=x.clientWidth,ne=x.clientHeight;M.setSize(J,ne,!1),S.aspect=J/Math.max(ne,1),S.updateProjectionMatrix()},N=new ResizeObserver(q);N.observe(x),q();let T=0;const P=()=>{R.update(),M.render(_,S),T=requestAnimationFrame(P)};return P(),()=>{cancelAnimationFrame(T),N.disconnect(),R.dispose(),I.forEach(J=>J.dispose()),U.forEach(J=>J.dispose()),M.dispose(),M.domElement.remove()}},[s,p]);const g=h.jsxs(h.Fragment,{children:[!s&&!u&&h.jsxs("div",{className:"viewer-loading",children:[h.jsx(Ls,{className:"spin",size:28})," Loading 3D mesh…"]}),u&&h.jsx("div",{className:"viewer-error",children:u}),s&&!s.tumour&&h.jsx("div",{className:"viewer-empty",children:"No connected tumour surface exceeded the threshold."}),h.jsx("div",{className:"mesh-canvas",ref:i}),s&&h.jsxs("div",{className:"mesh-legend",children:[s.brain&&h.jsxs("span",{children:[h.jsx("i",{className:"legend-brain"})," Brain boundary"]}),s.tumour&&h.jsxs("span",{children:[h.jsx("i",{className:"legend-tumour"})," Predicted tumour"]}),h.jsxs("small",{children:["Units: ",s.units]})]})]});return e?h.jsx("div",{className:"mesh-embedded",children:g}):h.jsxs("div",{className:p?"mesh-shell mesh-fullscreen":"mesh-shell",children:[h.jsxs("div",{className:"viewer-toolbar",children:[h.jsxs("div",{children:[h.jsx(AS,{size:17}),h.jsx("span",{children:"Interactive 3D surface"})]}),h.jsx("button",{className:"icon-button",onClick:()=>m(x=>!x),title:"Toggle fullscreen",children:h.jsx(tv,{size:18})})]}),g]})}const o2=`
precision highp float;

uniform mat4 modelMatrix;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform vec3 cameraPosition;

in vec3 position;
out vec3 vOrigin;
out vec3 vDirection;

void main() {
  vec4 localCamera = inverse(modelMatrix) * vec4(cameraPosition, 1.0);
  vOrigin = localCamera.xyz;
  vDirection = position - vOrigin;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,l2=`
precision highp float;
precision highp sampler3D;

in vec3 vOrigin;
in vec3 vDirection;
out vec4 outColor;

uniform sampler3D uMri;
uniform sampler3D uMask;
uniform float uWindowCenter;
uniform float uWindowWidth;
uniform float uTissueOpacity;
uniform float uTumourOpacity;
uniform float uStepSize;
uniform int uMode;
uniform vec3 uClip;

vec2 hitBox(vec3 origin, vec3 direction) {
  const vec3 boxMin = vec3(-0.5);
  const vec3 boxMax = vec3(0.5);
  vec3 inverseDirection = 1.0 / direction;
  vec3 tMin = (boxMin - origin) * inverseDirection;
  vec3 tMax = (boxMax - origin) * inverseDirection;
  vec3 t1 = min(tMin, tMax);
  vec3 t2 = max(tMin, tMax);
  float nearValue = max(max(t1.x, t1.y), t1.z);
  float farValue = min(min(t2.x, t2.y), t2.z);
  return vec2(nearValue, farValue);
}

float displayIntensity(float rawValue) {
  float halfWidth = max(uWindowWidth * 0.5, 0.01);
  float low = uWindowCenter - halfWidth;
  float high = uWindowCenter + halfWidth;
  return clamp((rawValue - low) / max(high - low, 0.01), 0.0, 1.0);
}

bool isVisible(vec3 p) {
  return p.x <= uClip.x && p.y <= uClip.y && p.z <= uClip.z;
}

void main() {
  vec3 rayDirection = normalize(vDirection);
  vec2 bounds = hitBox(vOrigin, rayDirection);
  if (bounds.x > bounds.y) discard;
  bounds.x = max(bounds.x, 0.0);

  float positionAlongRay = bounds.x;
  vec4 accumulated = vec4(0.0);
  float maximumIntensity = 0.0;
  float maximumTumour = 0.0;

  for (int stepIndex = 0; stepIndex < 384; stepIndex++) {
    if (positionAlongRay > bounds.y || accumulated.a > 0.985) break;

    vec3 localPosition = vOrigin + positionAlongRay * rayDirection;
    vec3 texturePosition = localPosition + vec3(0.5);

    if (isVisible(texturePosition)) {
      float rawMri = texture(uMri, texturePosition).r;
      float intensity = displayIntensity(rawMri);
      float tumour = texture(uMask, texturePosition).r;

      if (uMode == 2) {
        maximumIntensity = max(maximumIntensity, intensity);
        maximumTumour = max(maximumTumour, tumour);
      } else {
        float tissue = smoothstep(0.025, 1.0, intensity);
        float tissueAlpha = pow(tissue, 1.45) * uTissueOpacity * 0.055;
        vec3 sampleColor = vec3(pow(intensity, 0.88));
        float sampleAlpha = tissueAlpha;

        if (uMode == 3) {
          sampleAlpha = 0.0;
          sampleColor = vec3(0.0);
        }

        if ((uMode == 0 || uMode == 3) && tumour > 0.5) {
          vec3 tumourColor = mix(vec3(intensity), vec3(1.0, 0.16, 0.18), 0.84);
          sampleColor = tumourColor;
          sampleAlpha = max(sampleAlpha, uTumourOpacity * 0.12);
        }

        sampleAlpha *= (1.0 - accumulated.a);
        accumulated.rgb += sampleColor * sampleAlpha;
        accumulated.a += sampleAlpha;
      }
    }

    positionAlongRay += uStepSize;
  }

  if (uMode == 2) {
    vec3 mipColor = vec3(pow(maximumIntensity, 0.82));
    if (maximumTumour > 0.5) mipColor = mix(mipColor, vec3(1.0, 0.12, 0.15), 0.72);
    float mipAlpha = smoothstep(0.025, 0.25, maximumIntensity);
    outColor = vec4(mipColor, mipAlpha);
    if (mipAlpha < 0.01) discard;
    return;
  }

  if (accumulated.a < 0.01) discard;
  outColor = accumulated;
}
`;function Y0(r,e,i,s,l){const u=new Uint8Array(r.byteLength);u.set(r);const d=new Sv(u,e,i,s);return d.format=jd,d.type=Li,d.minFilter=l?vi:oi,d.magFilter=l?vi:oi,d.unpackAlignment=1,d.needsUpdate=!0,d}function c2({textures:r,mode:e,windowCenter:i,windowWidth:s,tissueOpacity:l,tumourOpacity:u,clipPlane:d,clipValue:p,autoRotate:m,resetToken:g}){const x=Te.useRef(null),_=Te.useRef(null),S=Te.useRef(null),M=Te.useRef(null),[R,w]=Te.useState(null),E=Te.useMemo(()=>{const v=new te(1,1,1);return d==="sagittal"&&(v.x=p),d==="coronal"&&(v.y=p),d==="axial"&&(v.z=p),v},[d,p]);return Te.useEffect(()=>{const v=_.current;v&&(v.uniforms.uMode.value=e==="overlay"?0:e==="mri"?1:e==="mip"?2:3,v.uniforms.uWindowCenter.value=i,v.uniforms.uWindowWidth.value=s,v.uniforms.uTissueOpacity.value=l,v.uniforms.uTumourOpacity.value=u,v.uniforms.uClip.value.copy(E))},[E,e,l,u,i,s]),Te.useEffect(()=>{S.current&&(S.current.autoRotate=m)},[m]),Te.useEffect(()=>{const v=M.current,I=S.current;!v||!I||(v.position.set(1.45,1,1.7),v.zoom=1,v.updateProjectionMatrix(),I.target.set(0,0,0),I.update())},[g]),Te.useEffect(()=>{if(!x.current)return;const v=x.current;w(null);const[I,U,D]=r.metadata.shape_dhw,j=D*U*I;if(r.mri.length!==j||r.mask.length!==j){w("The 3D texture size does not match its metadata.");return}const B=new Fv({antialias:!0,alpha:!1,powerPreference:"low-power"});B.setPixelRatio(Math.min(window.devicePixelRatio,1.35)),B.setClearColor(199442,1),B.outputColorSpace=Kn,v.appendChild(B.domElement);const O=B.getContext();if(typeof WebGL2RenderingContext>"u"||!(O instanceof WebGL2RenderingContext)){B.dispose(),B.domElement.remove(),w("This browser does not support WebGL 2 volume rendering. Use the Surface tab instead.");return}const q=new Nv,N=new Yd(-1.5,1.5,1.5,-1.5,.01,100);N.position.set(1.45,1,1.7),M.current=N;const T=new jv(N,B.domElement);T.enableDamping=!0,T.dampingFactor=.08,T.enablePan=!1,T.autoRotate=m,T.autoRotateSpeed=.65,T.minZoom=.7,T.maxZoom=3,S.current=T;const P=Y0(r.mri,D,U,I,!0),J=Y0(r.mask,D,U,I,!1),ne=Math.max(D,U,I),he=new n1({glslVersion:Dd,vertexShader:o2,fragmentShader:l2,side:Fn,transparent:!0,depthWrite:!1,uniforms:{uMri:{value:P},uMask:{value:J},uWindowCenter:{value:i},uWindowWidth:{value:s},uTissueOpacity:{value:l},uTumourOpacity:{value:u},uStepSize:{value:1.2/Math.max(ne,1)},uMode:{value:e==="overlay"?0:e==="mri"?1:e==="mip"?2:3},uClip:{value:E.clone()}}});_.current=he;const ge=new Vr(1,1,1),F=new xi(ge,he),Q=r.metadata.spacing_dhw_mm??[1,1,1],K=D*Q[2],Se=U*Q[1],Re=I*Q[0],L=Math.max(K,Se,Re,1);F.scale.set(K/L,Se/L,Re/L),q.add(F);const ie=()=>{const Ae=Math.max(v.clientWidth,1),Me=Math.max(v.clientHeight,1);B.setSize(Ae,Me,!1);const Pe=Ae/Me,Xe=1.25;N.left=-Xe*Pe,N.right=Xe*Pe,N.top=Xe,N.bottom=-Xe,N.updateProjectionMatrix()},xe=new ResizeObserver(ie);xe.observe(v),ie();let Z=0;const fe=()=>{T.update(),B.render(q,N),Z=requestAnimationFrame(fe)};return fe(),()=>{cancelAnimationFrame(Z),xe.disconnect(),T.dispose(),ge.dispose(),he.dispose(),P.dispose(),J.dispose(),B.dispose(),B.domElement.remove(),_.current=null,S.current=null,M.current=null}},[r]),h.jsx("div",{className:"volume-canvas",ref:x,children:R&&h.jsx("div",{className:"viewer-error volume-error",children:R})})}function u2({caseId:r,modality:e}){const[i,s]=Te.useState(null),[l,u]=Te.useState(null),[d,p]=Te.useState("overlay"),[m,g]=Te.useState(!1),[x,_]=Te.useState(.48),[S,M]=Te.useState(.92),[R,w]=Te.useState(.72),[E,v]=Te.useState(.9),[I,U]=Te.useState("none"),[D,j]=Te.useState(1),[B,O]=Te.useState(!1),[q,N]=Te.useState(0);Te.useEffect(()=>{let P=!0;return s(null),u(null),en.volumeMetadata(r,e).then(async J=>{const[ne,he]=await Promise.all([en.volumeData(J.mri_url),en.volumeData(J.mask_url)]);P&&s({metadata:J,mri:new Uint8Array(ne),mask:new Uint8Array(he)})}).catch(J=>{P&&u(J instanceof Error?J.message:"Could not load MRI volume data.")}),()=>{P=!1}},[r,e]);const T=P=>{U(P),j(P==="none"?1:.64)};return h.jsxs("div",{className:m?"volume-shell mesh-fullscreen":"volume-shell",children:[h.jsxs("div",{className:"viewer-toolbar volume-toolbar",children:[h.jsxs("div",{children:[h.jsx(wS,{size:17}),h.jsx("span",{children:"Interactive 3D MRI volume"})]}),h.jsxs("div",{className:"volume-toolbar-actions",children:[h.jsxs("div",{className:"mini-tabs volume-mode-tabs",children:[h.jsx("button",{className:d==="overlay"?"active":"",onClick:()=>p("overlay"),children:"MRI + tumour"}),h.jsx("button",{className:d==="mri"?"active":"",onClick:()=>p("mri"),children:"MRI only"}),h.jsx("button",{className:d==="mip"?"active":"",onClick:()=>p("mip"),children:"MIP"}),h.jsx("button",{className:d==="tumour"?"active":"",onClick:()=>p("tumour"),children:"Tumour"}),h.jsxs("button",{className:d==="surface"?"active":"",onClick:()=>p("surface"),children:[h.jsx($0,{size:13})," Surface"]})]}),h.jsx("button",{className:"icon-button",onClick:()=>O(P=>!P),title:"Toggle auto rotation",children:B?h.jsx(bS,{size:17}):h.jsx(TS,{size:17})}),h.jsx("button",{className:"icon-button",onClick:()=>N(P=>P+1),title:"Reset camera",children:h.jsx(RS,{size:17})}),h.jsx("button",{className:"icon-button",onClick:()=>g(P=>!P),title:"Toggle fullscreen",children:h.jsx(tv,{size:18})})]})]}),d==="surface"?h.jsx(r2,{caseId:r,embedded:!0}):h.jsxs(h.Fragment,{children:[h.jsxs("div",{className:"volume-stage",children:[!i&&!l&&h.jsxs("div",{className:"viewer-loading",children:[h.jsx(Ls,{className:"spin",size:28})," Preparing ",e," volume…"]}),l&&h.jsx("div",{className:"viewer-error",children:l}),i&&h.jsx(c2,{textures:i,mode:d,windowCenter:x,windowWidth:S,tissueOpacity:R,tumourOpacity:E,clipPlane:I,clipValue:D,autoRotate:B,resetToken:q}),i&&h.jsxs("div",{className:"volume-legend",children:[h.jsxs("span",{children:[h.jsx("i",{className:"legend-mri"})," ",e," MRI volume"]}),(d==="overlay"||d==="tumour"||d==="mip")&&h.jsxs("span",{children:[h.jsx("i",{className:"legend-tumour"})," Predicted tumour overlay"]}),h.jsxs("small",{children:[i.metadata.shape_dhw.join(" × ")," voxels · display-only rendering"]})]})]}),h.jsxs("div",{className:"volume-controls",children:[h.jsxs("div",{className:"volume-control-heading",children:[h.jsx(NS,{size:15}),h.jsx("span",{children:"Display controls"})]}),h.jsxs("label",{children:[h.jsxs("span",{children:["Window level ",h.jsx("strong",{children:Math.round(x*100)})]}),h.jsx("input",{type:"range",min:"0.1",max:"0.9",step:"0.01",value:x,onChange:P=>_(Number(P.target.value))})]}),h.jsxs("label",{children:[h.jsxs("span",{children:["Window width ",h.jsx("strong",{children:Math.round(S*100)})]}),h.jsx("input",{type:"range",min:"0.2",max:"1.4",step:"0.01",value:S,onChange:P=>M(Number(P.target.value))})]}),h.jsxs("label",{children:[h.jsxs("span",{children:["MRI opacity ",h.jsxs("strong",{children:[Math.round(R*100),"%"]})]}),h.jsx("input",{type:"range",min:"0.15",max:"1.25",step:"0.01",value:R,onChange:P=>w(Number(P.target.value))})]}),h.jsxs("label",{children:[h.jsxs("span",{children:["Tumour opacity ",h.jsxs("strong",{children:[Math.round(E*100),"%"]})]}),h.jsx("input",{type:"range",min:"0.15",max:"1",step:"0.01",value:E,onChange:P=>v(Number(P.target.value))})]}),h.jsxs("label",{className:"clip-control",children:[h.jsx("span",{children:"Clipping plane"}),h.jsxs("select",{value:I,onChange:P=>T(P.target.value),children:[h.jsx("option",{value:"none",children:"None"}),h.jsx("option",{value:"axial",children:"Axial"}),h.jsx("option",{value:"coronal",children:"Coronal"}),h.jsx("option",{value:"sagittal",children:"Sagittal"})]})]}),h.jsxs("label",{className:I==="none"?"clip-position disabled":"clip-position",children:[h.jsxs("span",{children:["Cut position ",h.jsxs("strong",{children:[Math.round(D*100),"%"]})]}),h.jsx("input",{disabled:I==="none",type:"range",min:"0.05",max:"1",step:"0.01",value:D,onChange:P=>j(Number(P.target.value))})]})]})]})]})}function On({label:r,value:e,helper:i,icon:s}){return h.jsxs("article",{className:"metric-card",children:[h.jsx("div",{className:"metric-icon",children:h.jsx(s,{size:20})}),h.jsxs("div",{children:[h.jsx("p",{className:"metric-label",children:r}),h.jsx("strong",{className:"metric-value",children:e}),i&&h.jsx("p",{className:"metric-helper",children:i})]})]})}const f2=[{id:"axial",label:"Axial"},{id:"coronal",label:"Coronal"},{id:"sagittal",label:"Sagittal"}],jh=[{id:"T1",label:"T1",description:"Anatomical"},{id:"T1CE",label:"T1CE",description:"Contrast enhanced"},{id:"T2",label:"T2",description:"Fluid sensitive"},{id:"FLAIR",label:"FLAIR",description:"Lesion sensitive"}];function h2({caseId:r,result:e,modality:i,onModalityChange:s}){const[l,u]=Te.useState("overlay"),[d,p]=Te.useState(.48),[m,g]=Te.useState({axial:e.visualization.recommended_slice.axial,coronal:e.visualization.recommended_slice.coronal,sagittal:e.visualization.recommended_slice.sagittal});Te.useEffect(()=>{g({axial:e.visualization.recommended_slice.axial,coronal:e.visualization.recommended_slice.coronal,sagittal:e.visualization.recommended_slice.sagittal})},[e.visualization.recommended_slice]);const x=jh.find(_=>_.id===i)??jh[3];return h.jsxs("div",{className:"clinical-slice-viewer",children:[h.jsxs("div",{className:"clinical-viewer-toolbar",children:[h.jsxs("div",{className:"modality-control",children:[h.jsx("label",{htmlFor:"mri-modality",children:"MRI sequence"}),h.jsx("select",{id:"mri-modality",value:i,onChange:_=>s(_.target.value),children:jh.map(_=>h.jsxs("option",{value:_.id,children:[_.label," — ",_.description]},_.id))})]}),h.jsxs("div",{className:"display-modes","aria-label":"Display mode",children:[h.jsxs("button",{className:l==="overlay"?"active":"",onClick:()=>u("overlay"),children:[h.jsx(qc,{size:15})," Overlay"]}),h.jsxs("button",{className:l==="mri"?"active":"",onClick:()=>u("mri"),children:[h.jsx(Dr,{size:15})," MRI only"]}),h.jsxs("button",{className:l==="heatmap"?"active":"",onClick:()=>u("heatmap"),children:[h.jsx(gS,{size:15})," Probability"]}),h.jsxs("button",{className:l==="mask"?"active":"",onClick:()=>u("mask"),children:[h.jsx(jc,{size:15})," Mask"]})]}),h.jsxs("label",{className:l==="overlay"?"overlay-opacity":"overlay-opacity disabled",children:[h.jsxs("span",{children:[l==="overlay"?h.jsx(jc,{size:14}):h.jsx(nv,{size:14})," Overlay ",Math.round(d*100),"%"]}),h.jsx("input",{type:"range",min:"0.15",max:"0.85",step:"0.01",disabled:l!=="overlay",value:d,onChange:_=>p(Number(_.target.value))})]})]}),h.jsxs("div",{className:"viewer-context-line",children:[h.jsx("span",{children:x.label}),h.jsxs("p",{children:[x.description," sequence · tumour prediction shown in red"]})]}),h.jsx("div",{className:"orthogonal-grid",children:f2.map(_=>h.jsx(d2,{caseId:r,plane:_.id,label:_.label,index:m[_.id],count:e.visualization.slice_counts[_.id],mode:l,modality:i,overlayOpacity:d,onIndexChange:S=>g(M=>({...M,[_.id]:S}))},_.id))})]})}function d2({caseId:r,plane:e,label:i,index:s,count:l,mode:u,modality:d,overlayOpacity:p,onIndexChange:m}){const[g,x]=Te.useState(!1),_=Math.min(s,Math.max(l-1,0)),S=Te.useMemo(()=>en.sliceUrl(r,e,_,u,d,p),[r,d,u,p,e,_]);return Te.useEffect(()=>x(!1),[S]),h.jsxs("article",{className:"orthogonal-card",children:[h.jsxs("header",{children:[h.jsx("strong",{children:i}),h.jsxs("span",{children:["Slice ",_+1," / ",l]})]}),h.jsxs("div",{className:g?"orthogonal-image loaded":"orthogonal-image",children:[!g&&h.jsxs("div",{className:"image-skeleton",children:["Loading ",i.toLowerCase()," view…"]}),h.jsx("img",{src:S,alt:`${i} ${d} MRI slice ${_+1}`,onLoad:()=>x(!0)}),h.jsx("i",{className:"crosshair horizontal"}),h.jsx("i",{className:"crosshair vertical"})]}),h.jsx("div",{className:"orthogonal-slider",children:h.jsx("input",{"aria-label":`${i} slice`,type:"range",min:0,max:Math.max(l-1,0),value:_,onChange:M=>m(Number(M.target.value))})})]})}function Hr({status:r}){return h.jsx("span",{className:`status-pill status-${r}`,children:r.replaceAll("_"," ")})}const Z0=[["upload_complete","Uploaded"],["validating","Validated"],["reconstructing","Reconstructed"],["preprocessing","Preprocessed"],["segmenting","Segmented"],["visualizing","Visualised"],["completed","Completed"]];function p2(r){return r===null?"Unavailable":r<.001?"<0.001 mL":`${r.toFixed(3)} mL`}function m2({record:r,onBack:e,onUpdated:i,canReview:s,user:l}){var E;const[u,d]=Te.useState(r.review_status||"pending"),[p,m]=Te.useState(r.review_note||""),[g,x]=Te.useState(!1),[_,S]=Te.useState(null),[M,R]=Te.useState("FLAIR");Te.useEffect(()=>{d(r.review_status||"pending"),m(r.review_note||"")},[r]);const w=async()=>{x(!0),S(null);try{const v=await en.reviewCase(r.id,{status:u,note:p.trim()});i(v)}catch(v){S(v instanceof Error?v.message:"Could not save the review.")}finally{x(!1)}};return h.jsxs("div",{className:"page-stack case-workspace",children:[h.jsxs("section",{className:"case-titlebar professional-titlebar",children:[h.jsxs("button",{className:"button ghost",onClick:e,children:[h.jsx(rS,{size:17})," Cases"]}),h.jsxs("div",{className:"case-title-copy",children:[h.jsxs("p",{className:"section-kicker",children:["Case ",r.id]}),h.jsx("h2",{children:r.label}),h.jsxs("span",{children:[new Date(r.created_at).toLocaleString()," · ",r.input_type.toUpperCase()]})]}),h.jsx(Hr,{status:r.status})]}),(r.status==="queued"||r.status==="processing")&&h.jsx(g2,{record:r}),r.status==="failed"&&h.jsxs("section",{className:"panel failed-panel",children:[h.jsx("div",{className:"failed-icon",children:h.jsx(Wa,{size:34})}),h.jsx("h3",{children:"Processing could not be completed"}),h.jsx("p",{children:r.error||"An unknown processing error occurred."}),h.jsx("div",{className:"inline-warning",children:"Confirm that T1, T1CE, T2 and FLAIR are aligned and belong to the same MRI examination."})]}),r.status==="completed"&&r.result&&h.jsxs(h.Fragment,{children:[h.jsxs("section",{className:"case-summary-strip",children:[h.jsx(On,{icon:fS,label:"Tumour voxels",value:r.result.segmentation.predicted_tumour_voxels.toLocaleString(),helper:`Mask threshold ${r.result.segmentation.threshold.toFixed(2)}`}),h.jsx(On,{icon:CS,label:"Estimated volume",value:p2(r.result.segmentation.predicted_tumour_volume_ml),helper:r.result.input.physical_volume_available?"Based on MRI voxel spacing":"Spacing metadata unavailable"}),h.jsx(On,{icon:Xc,label:"Mean probability",value:((E=r.result.segmentation.mean_probability_inside_mask)==null?void 0:E.toFixed(3))??"N/A",helper:"Inside the predicted mask"}),h.jsx(On,{icon:ev,label:"Processing time",value:`${r.result.processing.inference_seconds.toFixed(1)} s`,helper:`${r.result.processing.patch_count} 3D windows`})]}),h.jsxs("section",{className:"panel imaging-workspace-panel",children:[h.jsxs("div",{className:"panel-header compact-panel-header",children:[h.jsxs("div",{children:[h.jsx("p",{className:"section-kicker",children:"Multiplanar review"}),h.jsx("h3",{children:"MRI segmentation viewer"})]}),h.jsx("span",{className:"workspace-badge",children:"T1 · T1CE · T2 · FLAIR"})]}),h.jsx(h2,{caseId:r.id,result:r.result,modality:M,onModalityChange:R})]}),h.jsxs("section",{className:"panel volume-workspace-panel",children:[h.jsxs("div",{className:"panel-header compact-panel-header",children:[h.jsxs("div",{children:[h.jsx("p",{className:"section-kicker",children:"Volumetric review"}),h.jsx("h3",{children:"Interactive 3D brain and tumour"})]}),h.jsxs("span",{className:"workspace-badge",children:["Sequence: ",M]})]}),h.jsx(u2,{caseId:r.id,modality:M})]}),h.jsxs("section",{className:"two-column-grid clinical-details-grid",children:[h.jsxs("article",{className:"panel",children:[h.jsx("div",{className:"panel-header compact-panel-header",children:h.jsxs("div",{children:[h.jsx("p",{className:"section-kicker",children:"Evaluation"}),h.jsx("h3",{children:"Segmentation metrics"})]})}),r.result.metrics.case?h.jsxs("div",{className:"metric-table",children:[Object.entries(r.result.metrics.case).map(([v,I])=>h.jsxs("div",{children:[h.jsx("span",{children:v.replaceAll("_"," ")}),h.jsx("strong",{children:I.toFixed(4)})]},v)),h.jsxs("p",{className:"table-note",children:[h.jsx(ws,{size:16})," Calculated against the uploaded reference mask."]})]}):h.jsxs("div",{className:"metric-table",children:[h.jsxs("div",{children:[h.jsx("span",{children:"Dice"}),h.jsx("strong",{children:r.result.metrics.model_test.dice.toFixed(4)})]}),h.jsxs("div",{children:[h.jsx("span",{children:"IoU"}),h.jsx("strong",{children:r.result.metrics.model_test.iou.toFixed(4)})]}),h.jsxs("div",{children:[h.jsx("span",{children:"Sensitivity"}),h.jsx("strong",{children:r.result.metrics.model_test.sensitivity.toFixed(4)})]}),h.jsxs("div",{children:[h.jsx("span",{children:"Specificity"}),h.jsx("strong",{children:r.result.metrics.model_test.specificity.toFixed(4)})]}),h.jsxs("p",{className:"table-note warning-note",children:[h.jsx(Wa,{size:16})," Reference-mask metrics are available when ground truth is uploaded."]})]})]}),h.jsxs("article",{className:"panel",children:[h.jsx("div",{className:"panel-header compact-panel-header",children:h.jsxs("div",{children:[h.jsx("p",{className:"section-kicker",children:"Exports"}),h.jsx("h3",{children:"Case files"})]})}),h.jsx("div",{className:"artifact-list compact-artifacts",children:r.result.artifacts.map(v=>{const I=v.id==="report_pdf"?mS:v.id==="report_json"||v.id==="mesh"?dS:v.id==="package"?_S:j_;return h.jsxs("a",{className:"artifact-row",href:en.artifactUrl(r.id,v.id),download:!0,children:[h.jsx("span",{children:h.jsx(I,{size:18})}),h.jsxs("div",{children:[h.jsx("strong",{children:v.label}),h.jsx("small",{children:v.filename})]}),h.jsx(j_,{size:17})]},v.id)})})]})]}),h.jsxs("section",{className:"panel review-panel simplified-review-panel",children:[h.jsxs("div",{className:"panel-header compact-panel-header",children:[h.jsxs("div",{children:[h.jsxs("p",{className:"section-kicker",children:[h.jsx(k_,{size:16})," Review"]}),h.jsx("h3",{children:"Clinical review"})]}),h.jsx(Hr,{status:r.review_status})]}),s?h.jsxs(h.Fragment,{children:[h.jsxs("div",{className:"form-grid review-grid",children:[h.jsxs("label",{className:"field",children:[h.jsx("span",{children:"Status"}),h.jsxs("select",{value:u,onChange:v=>d(v.target.value),children:[h.jsx("option",{value:"pending",children:"Pending"}),h.jsx("option",{value:"approved",children:"Approved"}),h.jsx("option",{value:"manual_review",children:"Manual review required"}),h.jsx("option",{value:"rejected",children:"Rejected"})]})]}),h.jsxs("label",{className:"field",children:[h.jsx("span",{children:"Reviewer"}),h.jsx("input",{value:`${l.full_name} · ${l.email}`,readOnly:!0})]}),h.jsxs("label",{className:"field review-note-field",children:[h.jsx("span",{children:"Note"}),h.jsx("textarea",{value:p,onChange:v=>m(v.target.value),rows:3,placeholder:"Add observations or follow-up notes."})]})]}),_&&h.jsxs("div",{className:"error-banner",children:[h.jsx(Wa,{size:18})," ",_]}),h.jsxs("div",{className:"review-actions",children:[h.jsx("p",{children:"Saving updates the report and downloadable case package."}),h.jsxs("button",{className:"button primary",disabled:g,onClick:w,children:[g?h.jsx(Ls,{className:"spin",size:18}):h.jsx(k_,{size:18}),"Save review"]})]})]}):h.jsxs("div",{className:"role-readonly-note",children:[h.jsx(kh,{size:19}),h.jsxs("div",{children:[h.jsx("strong",{children:"Read-only access"}),h.jsx("p",{children:"This account can inspect results but cannot change the review status."})]})]})]}),h.jsxs("section",{className:"clinical-safety-note",children:[h.jsx(kh,{size:19}),h.jsx("span",{children:"Segmentation results require review by a qualified medical professional before clinical use."})]})]})]})}function g2({record:r}){const e=Math.max(0,Z0.findIndex(([i])=>i===r.stage));return h.jsxs("section",{className:"panel processing-panel",children:[h.jsxs("div",{className:"processing-head",children:[h.jsx("div",{className:"processing-orb",children:h.jsx(Ls,{className:"spin",size:34})}),h.jsxs("div",{children:[h.jsx("p",{className:"section-kicker",children:"Processing case"}),h.jsx("h3",{children:r.stage.replaceAll("_"," ")}),h.jsx("p",{children:"Keep the application open while the MRI volume is processed."})]}),h.jsxs("strong",{children:[r.progress,"%"]})]}),h.jsx("div",{className:"progress-track",children:h.jsx("span",{style:{width:`${r.progress}%`}})}),h.jsx("div",{className:"stage-track",children:Z0.map(([i,s],l)=>h.jsxs("div",{className:l<=e?"stage-node active":"stage-node",children:[h.jsx("span",{children:l<e?h.jsx(ws,{size:16}):l+1}),h.jsx("small",{children:s})]},i))}),r.events&&r.events.length>0&&h.jsxs("div",{className:"latest-event",children:[h.jsx(Dr,{size:17})," ",r.events[0].message]})]})}function _2({model:r,cases:e,onNavigate:i,onOpenCase:s,role:l}){const u=l==="radiologist"||l==="admin",d=e.filter(m=>m.status==="completed").length,p=e.filter(m=>m.status==="processing"||m.status==="queued").length;return h.jsxs("div",{className:"page-stack",children:[h.jsxs("section",{className:"professional-dashboard-hero",children:[h.jsxs("div",{children:[h.jsx("p",{className:"section-kicker",children:"MRI segmentation workspace"}),h.jsx("h2",{children:"Review multimodal MRI and 3D tumour segmentation."}),h.jsx("p",{children:"Process aligned T1, T1CE, T2 and FLAIR volumes, inspect the prediction across three anatomical planes, and export the reviewed result."})]}),h.jsxs("div",{className:"professional-dashboard-actions",children:[u?h.jsxs("button",{className:"button primary",onClick:()=>i("new-analysis"),children:[h.jsx(cS,{size:18})," New analysis"]}):h.jsxs("button",{className:"button primary",onClick:()=>i(l==="researcher_student"?"research":"history"),children:[h.jsx(fa,{size:18})," Open cases"]}),h.jsxs("button",{className:"button secondary",onClick:()=>i("history"),children:[h.jsx(fa,{size:18})," Case repository"]})]})]}),h.jsxs("section",{className:"metric-grid",children:[h.jsx(On,{icon:Xc,label:"Test Dice",value:r?r.test_metrics.dice.toFixed(4):"—",helper:r?`${r.test_metrics.test_cases} held-out cases`:"Loading model metadata"}),h.jsx(On,{icon:qc,label:"MRI sequences",value:"4",helper:"T1 · T1CE · T2 · FLAIR"}),h.jsx(On,{icon:ws,label:"Completed cases",value:String(d),helper:`${p} active`}),h.jsx(On,{icon:$0,label:"Inference patch",value:r?r.training_patch_dhw.join("×"):"96×128×128",helper:"Depth × height × width"})]}),h.jsxs("section",{className:"two-column-grid dashboard-lower-grid",children:[h.jsxs("article",{className:"panel",children:[h.jsx("div",{className:"panel-header compact-panel-header",children:h.jsxs("div",{children:[h.jsx("p",{className:"section-kicker",children:"Workflow"}),h.jsx("h3",{children:"Processing stages"})]})}),h.jsx("div",{className:"pipeline-list",children:[["01","Validate input","Confirm four aligned sequences and consistent geometry."],["02","Prepare volume","Reconstruct, normalize, crop and pad the MRI data."],["03","Segment","Run overlapping 3D inference and restore the output mask."],["04","Review","Inspect orthogonal slices and the interactive 3D rendering."],["05","Export","Save the mask, measurements, report and audit record."]].map(([m,g,x])=>h.jsxs("div",{className:"pipeline-step",children:[h.jsx("span",{children:m}),h.jsxs("div",{children:[h.jsx("strong",{children:g}),h.jsx("p",{children:x})]})]},m))})]}),h.jsxs("article",{className:"panel",children:[h.jsxs("div",{className:"panel-header compact-panel-header",children:[h.jsxs("div",{children:[h.jsx("p",{className:"section-kicker",children:"Recent activity"}),h.jsx("h3",{children:"Latest cases"})]}),h.jsx("button",{className:"text-button",onClick:()=>i("history"),children:"View all"})]}),e.length===0?h.jsxs("div",{className:"empty-state compact",children:[h.jsx(ev,{size:30}),h.jsx("strong",{children:"No cases yet"}),h.jsx("p",{children:"Cases available to this account will appear here."})]}):h.jsx("div",{className:"case-list",children:e.slice(0,6).map(m=>l==="researcher_student"?h.jsxs("div",{className:"case-row read-only",children:[h.jsx("div",{className:"case-icon",children:h.jsx(fa,{size:18})}),h.jsxs("div",{className:"case-main",children:[h.jsx("strong",{children:m.label}),h.jsx("span",{children:m.id})]}),h.jsx(Hr,{status:m.status})]},m.id):h.jsxs("button",{className:"case-row",onClick:()=>s(m.id),children:[h.jsx("div",{className:"case-icon",children:h.jsx(fa,{size:18})}),h.jsxs("div",{className:"case-main",children:[h.jsx("strong",{children:m.label}),h.jsxs("span",{children:[m.id," · ",new Date(m.created_at).toLocaleString()]})]}),h.jsx(Hr,{status:m.status})]},m.id))})]})]}),h.jsxs("section",{className:"clinical-safety-note",children:[h.jsx(fa,{size:19}),h.jsx("span",{children:"Predictions must be visually reviewed before they are used in any clinical decision."})]})]})}function v2({cases:r,onOpenCase:e,onDeleteCase:i,onRefresh:s,canDelete:l}){const[u,d]=Te.useState(""),[p,m]=Te.useState(null),g=Te.useMemo(()=>{const _=u.trim().toLowerCase();return _?r.filter(S=>S.id.includes(_)||S.label.toLowerCase().includes(_)||S.status.includes(_)):r},[r,u]),x=async _=>{if(window.confirm("Delete this local case, its outputs and audit records?")){m(_);try{await i(_)}finally{m(null)}}};return h.jsxs("div",{className:"page-stack",children:[h.jsxs("section",{className:"page-heading split-heading",children:[h.jsxs("div",{children:[h.jsxs("p",{className:"section-kicker",children:[h.jsx(fa,{size:17})," Case repository"]}),h.jsx("h2",{children:"Processed MRI cases"}),h.jsx("p",{children:"Open the cases available to your account. Upload and destructive actions depend on your assigned role."})]}),h.jsxs("button",{className:"button secondary",onClick:s,children:[h.jsx(Pd,{size:17})," Refresh"]})]}),h.jsxs("section",{className:"panel history-panel",children:[h.jsxs("div",{className:"history-toolbar",children:[h.jsxs("label",{className:"search-field",children:[h.jsx(DS,{size:18}),h.jsx("input",{value:u,onChange:_=>d(_.target.value),placeholder:"Search case ID, label or status"})]}),h.jsxs("span",{children:[g.length," case",g.length===1?"":"s"]})]}),g.length===0?h.jsxs("div",{className:"empty-state",children:[h.jsx(fa,{size:34}),h.jsx("strong",{children:"No matching cases"}),h.jsx("p",{children:"Start a new analysis or change the search text."})]}):h.jsx("div",{className:"table-wrap",children:h.jsxs("table",{className:"data-table",children:[h.jsx("thead",{children:h.jsxs("tr",{children:[h.jsx("th",{children:"Case"}),h.jsx("th",{children:"Input"}),h.jsx("th",{children:"Created"}),h.jsx("th",{children:"Progress"}),h.jsx("th",{children:"Review"}),h.jsx("th",{children:"Actions"})]})}),h.jsx("tbody",{children:g.map(_=>h.jsxs("tr",{children:[h.jsxs("td",{children:[h.jsx("strong",{children:_.label}),h.jsx("small",{children:_.id})]}),h.jsxs("td",{children:[h.jsx("span",{className:"input-tag",children:_.input_type}),h.jsx("small",{children:_.inference_profile})]}),h.jsxs("td",{children:[new Date(_.created_at).toLocaleDateString(),h.jsx("small",{children:new Date(_.created_at).toLocaleTimeString()})]}),h.jsxs("td",{children:[h.jsx(Hr,{status:_.status}),_.status==="processing"&&h.jsxs("small",{children:[_.progress,"% · ",_.stage]}),_.status==="failed"&&h.jsxs("small",{className:"error-text",children:[h.jsx(Wa,{size:13})," ",_.error]})]}),h.jsxs("td",{children:[h.jsx(Hr,{status:_.review_status}),h.jsx("small",{children:_.reviewer||"No reviewer"})]}),h.jsx("td",{children:h.jsxs("div",{className:"table-actions",children:[h.jsx("button",{className:"icon-button",onClick:()=>e(_.id),title:"Open case",children:h.jsx(jc,{size:17})}),l&&h.jsx("button",{className:"icon-button danger-button",disabled:_.status==="processing"||p===_.id,onClick:()=>x(_.id),title:"Delete case",children:h.jsx(LS,{size:17})})]})})]},_.id))})]})})]})]})}const Wo={admin:"Administrator",radiologist:"Radiologist",doctor_surgeon:"Doctor / Surgeon",researcher_student:"Researcher / Student"},x2={admin:"Full system oversight, account management, all cases and audit logs.",radiologist:"Upload MRI cases, run segmentation and clinically review owned cases.",doctor_surgeon:"Read completed cases and record a second clinical review.",researcher_student:"Read completed anonymised cases and aggregate model metrics."},y2=[{id:"dashboard",label:"Dashboard",icon:J0},{id:"new-analysis",label:"New analysis",icon:Gh,roles:["radiologist","admin"]},{id:"history",label:"Cases",icon:vS,roles:["radiologist","doctor_surgeon","admin"]},{id:"research",label:"Metrics",icon:Od,roles:["researcher_student","admin"]}],S2=[{id:"model",label:"Model information",icon:pS},{id:"users",label:"Users",icon:zd,roles:["admin"]},{id:"admin",label:"Audit log",icon:Hc,roles:["admin"]}];function M2({view:r,onNavigate:e,onSignOut:i,user:s,children:l,modelReady:u}){const[d,p]=Te.useState(!1),[m,g]=Te.useState(!1),x=w=>{e(w),p(!1)},_=async()=>{g(!0);try{await i()}finally{g(!1)}},S=y2.filter(w=>!w.roles||w.roles.includes(s.role)),M=S2.filter(w=>!w.roles||w.roles.includes(s.role)),R=s.full_name.split(" ").map(w=>w[0]).slice(0,2).join("").toUpperCase();return h.jsxs("div",{className:"clinical-app-shell",children:[h.jsxs("header",{className:"clinical-topbar",children:[h.jsx("button",{className:"icon-button clinical-mobile-menu",onClick:()=>p(!0),"aria-label":"Open navigation",children:h.jsx(ES,{size:21})}),h.jsxs("button",{className:"clinical-brand",onClick:()=>x("dashboard"),children:[h.jsx("span",{className:"clinical-brand-mark",children:h.jsx(Vh,{size:24})}),h.jsxs("span",{children:[h.jsx("strong",{children:"NeuroVista"}),h.jsx("small",{children:"Imaging Workstation"})]})]}),h.jsxs("nav",{className:d?"clinical-nav mobile-open":"clinical-nav","aria-label":"Primary navigation",children:[h.jsxs("div",{className:"clinical-mobile-nav-head",children:[h.jsx("strong",{children:"Navigation"}),h.jsx("button",{className:"icon-button",onClick:()=>p(!1),children:h.jsx(PS,{size:19})})]}),S.map(({id:w,label:E,icon:v})=>h.jsxs("button",{className:r===w?"clinical-nav-item active":"clinical-nav-item",onClick:()=>x(w),children:[h.jsx(v,{size:16}),h.jsx("span",{children:E})]},w)),h.jsx("div",{className:"clinical-nav-divider"}),M.map(({id:w,label:E,icon:v})=>h.jsxs("button",{className:r===w?"clinical-nav-item secondary active":"clinical-nav-item secondary",onClick:()=>x(w),children:[h.jsx(v,{size:16}),h.jsx("span",{children:E})]},w))]}),h.jsxs("div",{className:"clinical-account",children:[h.jsx("span",{className:u?"model-state online":"model-state",title:u?"Model ready":"Model unavailable"}),h.jsx("span",{className:"clinical-avatar",children:R}),h.jsxs("span",{className:"clinical-user-copy",children:[h.jsx("strong",{children:s.full_name}),h.jsx("small",{children:Wo[s.role]})]}),h.jsxs("button",{className:"button ghost compact-signout",disabled:m,onClick:()=>void _(),children:[h.jsx(MS,{size:16})," Sign out"]})]})]}),h.jsx("main",{className:"clinical-content",children:l}),d&&h.jsx("button",{className:"clinical-mobile-backdrop",onClick:()=>p(!1),"aria-label":"Close navigation"})]})}const E2=[{role:"radiologist",email:"radiologist@neurovista.local",password:"Radio123!",icon:Dr},{role:"doctor_surgeon",email:"doctor@neurovista.local",password:"Doctor123!",icon:US},{role:"researcher_student",email:"researcher@neurovista.local",password:"Research123!",icon:Od},{role:"admin",email:"admin@neurovista.local",password:"Admin123!",icon:zd}];function b2(){const{signIn:r}=rv(),[e,i]=Te.useState("radiologist@neurovista.local"),[s,l]=Te.useState("Radio123!"),[u,d]=Te.useState(!1),[p,m]=Te.useState(!1),[g,x]=Te.useState(null),_=async M=>{M.preventDefault(),m(!0),x(null);try{await r(e.trim(),s)}catch(R){x(R instanceof Error?R.message:"Sign in failed.")}finally{m(!1)}},S=M=>{i(M.email),l(M.password),x(null)};return h.jsxs("main",{className:"professional-login-page",children:[h.jsxs("section",{className:"professional-login-visual",children:[h.jsxs("div",{className:"professional-login-brand",children:[h.jsx("span",{children:h.jsx(Vh,{size:29})}),h.jsxs("div",{children:[h.jsx("strong",{children:"NeuroVista"}),h.jsx("small",{children:"Imaging Workstation"})]})]}),h.jsxs("div",{className:"professional-login-copy",children:[h.jsx("p",{children:"Multimodal MRI review"}),h.jsx("h1",{children:"Brain tumour segmentation in one focused workspace."}),h.jsx("span",{children:"Upload aligned T1, T1CE, T2 and FLAIR volumes, inspect the predicted region in three planes, and review the interactive 3D reconstruction."})]}),h.jsxs("div",{className:"login-volume-art","aria-hidden":"true",children:[h.jsx(Vh,{size:180,strokeWidth:.55}),h.jsx("i",{})]})]}),h.jsxs("section",{className:"professional-login-form-side",children:[h.jsxs("div",{className:"professional-login-card",children:[h.jsxs("div",{className:"professional-login-heading",children:[h.jsx("span",{children:h.jsx(iv,{size:20})}),h.jsxs("div",{children:[h.jsx("p",{children:"Secure access"}),h.jsx("h2",{children:"Sign in"})]})]}),h.jsxs("form",{onSubmit:_,className:"login-form",children:[h.jsxs("label",{className:"field",children:[h.jsx("span",{children:"Email address"}),h.jsx("input",{type:"email",autoComplete:"username",required:!0,value:e,onChange:M=>i(M.target.value)})]}),h.jsxs("label",{className:"field",children:[h.jsx("span",{children:"Password"}),h.jsxs("div",{className:"password-field",children:[h.jsx("input",{type:u?"text":"password",autoComplete:"current-password",required:!0,minLength:8,value:s,onChange:M=>l(M.target.value)}),h.jsx("button",{type:"button",onClick:()=>d(M=>!M),"aria-label":u?"Hide password":"Show password",children:u?h.jsx(nv,{size:17}):h.jsx(jc,{size:17})})]})]}),g&&h.jsx("div",{className:"login-error",children:g}),h.jsxs("button",{className:"button primary large login-submit",disabled:p,type:"submit",children:[h.jsx(SS,{size:18})," ",p?"Signing in…":"Sign in"]})]}),h.jsx("div",{className:"demo-divider",children:h.jsx("span",{children:"Demo accounts"})}),h.jsx("div",{className:"professional-account-grid",children:E2.map(M=>{const R=M.icon;return h.jsxs("button",{type:"button",className:e===M.email?"professional-account selected":"professional-account",onClick:()=>S(M),children:[h.jsx(R,{size:17}),h.jsx("span",{children:Wo[M.role]})]},M.role)})})]}),h.jsx("p",{className:"professional-login-footnote",children:"Access is controlled by user role and recorded in the audit log."})]})]})}function T2({model:r}){return r?h.jsxs("div",{className:"page-stack",children:[h.jsx("section",{className:"page-heading",children:h.jsxs("div",{children:[h.jsxs("p",{className:"section-kicker",children:[h.jsx(oS,{size:17})," Deployment model card"]}),h.jsx("h2",{children:r.model_name}),h.jsx("p",{children:r.architecture})]})}),h.jsxs("section",{className:"metric-grid",children:[h.jsx(On,{icon:Xc,label:"Test Dice",value:r.test_metrics.dice.toFixed(4),helper:`95% CI ${r.test_metrics.dice_95_ci[0].toFixed(4)}–${r.test_metrics.dice_95_ci[1].toFixed(4)}`}),h.jsx(On,{icon:qc,label:"Patch size",value:r.training_patch_dhw.join("×"),helper:"D × H × W"}),h.jsx(On,{icon:uS,label:"ONNX runtime",value:r.cpu_runtime_verified?"Verified":"Not verified",helper:"CPUExecutionProvider"}),h.jsx(On,{icon:Hc,label:"Held-out test cases",value:String(r.test_metrics.test_cases),helper:r.training_sources.join(" + ")})]}),h.jsxs("section",{className:"two-column-grid",children:[h.jsxs("article",{className:"panel",children:[h.jsx("div",{className:"panel-header",children:h.jsxs("div",{children:[h.jsx("p",{className:"section-kicker",children:"Contract"}),h.jsx("h3",{children:"Input and inference"})]})}),h.jsxs("div",{className:"definition-list",children:[h.jsxs("div",{children:[h.jsx("span",{children:"Model ID"}),h.jsx("strong",{children:r.model_id})]}),h.jsxs("div",{children:[h.jsx("span",{children:"Input tensor"}),h.jsx("strong",{children:r.input_shape.join(" × ")})]}),h.jsxs("div",{children:[h.jsx("span",{children:"Channel order"}),h.jsx("strong",{children:r.channel_order.map(e=>e.toUpperCase()).join(" · ")})]}),h.jsxs("div",{children:[h.jsx("span",{children:"Normalization"}),h.jsx("strong",{children:r.normalization})]}),h.jsxs("div",{children:[h.jsx("span",{children:"Sigmoid threshold"}),h.jsx("strong",{children:r.segmentation_threshold.toFixed(2)})]}),h.jsxs("div",{children:[h.jsx("span",{children:"Sliding-window overlap"}),h.jsxs("strong",{children:[Math.round(r.sliding_window_overlap*100),"%"]})]}),h.jsxs("div",{children:[h.jsx("span",{children:"Checkpoint epoch"}),h.jsx("strong",{children:r.checkpoint_epoch})]}),h.jsxs("div",{children:[h.jsx("span",{children:"Trainable parameters"}),h.jsx("strong",{children:r.trainable_parameters.toLocaleString()})]})]})]}),h.jsxs("article",{className:"panel",children:[h.jsx("div",{className:"panel-header",children:h.jsxs("div",{children:[h.jsx("p",{className:"section-kicker",children:"Measured performance"}),h.jsx("h3",{children:"Held-out test metrics"})]})}),h.jsxs("div",{className:"metric-table large-metric-table",children:[h.jsxs("div",{children:[h.jsx("span",{children:"Dice"}),h.jsx("strong",{children:r.test_metrics.dice.toFixed(4)})]}),h.jsxs("div",{children:[h.jsx("span",{children:"Intersection over Union"}),h.jsx("strong",{children:r.test_metrics.iou.toFixed(4)})]}),h.jsxs("div",{children:[h.jsx("span",{children:"Sensitivity"}),h.jsx("strong",{children:r.test_metrics.sensitivity.toFixed(4)})]}),h.jsxs("div",{children:[h.jsx("span",{children:"Specificity"}),h.jsx("strong",{children:r.test_metrics.specificity.toFixed(4)})]}),h.jsxs("div",{children:[h.jsx("span",{children:"Best validation Dice"}),h.jsx("strong",{children:r.best_validation_dice.toFixed(4)})]})]}),h.jsxs("div",{className:"info-strip",children:[h.jsx(ws,{size:17})," The uploaded ONNX graph uses opset 18 and has been loaded successfully with CPU ONNX Runtime."]})]})]}),h.jsxs("section",{className:"panel",children:[h.jsx("div",{className:"panel-header",children:h.jsxs("div",{children:[h.jsx("p",{className:"section-kicker",children:"Compatibility"}),h.jsx("h3",{children:"Deployment integration"})]})}),h.jsx("div",{className:"compatibility-grid",children:[["Volumetric context","The network consumes four 3D modalities together instead of processing isolated 2D slices."],["Attention-gated skips","Attention gates suppress background activations while retaining tumour-relevant encoder features."],["Locked preprocessing","The application reproduces non-zero z-score normalization, brain cropping, divisible padding and channel order."],["Patch-based deployment","Large volumes are divided into fixed ONNX windows, blended, thresholded and restored to original geometry."],["Human review","The output includes three orthogonal views, a 3D surface, downloadable masks and a recorded review decision."],["Traceability","Every case records its random ID, model version, processing stage, timestamps and exported artifacts."]].map(([e,i])=>h.jsxs("div",{className:"compatibility-card",children:[h.jsx(ws,{size:19}),h.jsxs("div",{children:[h.jsx("strong",{children:e}),h.jsx("p",{children:i})]})]},e))})]}),h.jsxs("section",{className:"disclaimer-banner danger",children:[h.jsx(kh,{size:22}),h.jsxs("div",{children:[h.jsx("strong",{children:"Medical-use limitation"}),h.jsx("p",{children:r.warning})]})]})]}):h.jsx("div",{className:"panel viewer-loading",children:"Loading model metadata…"})}function A2({cases:r,model:e}){const i=r.filter(p=>p.status==="completed"),s=i.filter(p=>{var m;return(m=p.result)==null?void 0:m.metrics.case}),l=i.map(p=>{var m;return(m=p.result)==null?void 0:m.segmentation.predicted_tumour_volume_ml}).filter(p=>typeof p=="number"),u=l.length?l.reduce((p,m)=>p+m,0)/l.length:null,d=s.length?s.reduce((p,m)=>{var g,x;return p+Number(((x=(g=m.result)==null?void 0:g.metrics.case)==null?void 0:x.dice)??0)},0)/s.length:null;return h.jsxs("div",{className:"page-stack",children:[h.jsxs("section",{className:"page-heading",children:[h.jsxs("p",{className:"section-kicker",children:[h.jsx(Od,{size:17})," Researcher / student workspace"]}),h.jsx("h2",{children:"Anonymised segmentation metrics"}),h.jsx("p",{children:"Review aggregate model and case-level measurements without upload, deletion or user-administration privileges."})]}),h.jsxs("section",{className:"metric-grid",children:[h.jsx(On,{icon:Xc,label:"Published test Dice",value:e?e.test_metrics.dice.toFixed(4):"—",helper:"Held-out BraTS 2021 test split"}),h.jsx(On,{icon:fa,label:"Completed visible cases",value:String(i.length),helper:`${s.length} include uploaded ground truth`}),h.jsx(On,{icon:J0,label:"Mean case Dice",value:d===null?"Not available":d.toFixed(4),helper:"Calculated only where ground truth exists"}),h.jsx(On,{icon:lS,label:"Mean tumour volume",value:u===null?"Not available":`${u.toFixed(2)} mL`,helper:`${l.length} cases with physical spacing`})]}),h.jsxs("section",{className:"panel",children:[h.jsx("div",{className:"panel-header",children:h.jsxs("div",{children:[h.jsxs("p",{className:"section-kicker",children:[h.jsx(ws,{size:16})," Model evaluation"]}),h.jsx("h3",{children:"Held-out benchmark"})]})}),e&&h.jsx("div",{className:"research-metric-table",children:[["Dice",e.test_metrics.dice],["IoU",e.test_metrics.iou],["Sensitivity",e.test_metrics.sensitivity],["Specificity",e.test_metrics.specificity]].map(([p,m])=>h.jsxs("div",{children:[h.jsx("span",{children:p}),h.jsx("strong",{children:Number(m).toFixed(4)}),h.jsx("div",{children:h.jsx("i",{style:{width:`${Math.min(100,Number(m)*100)}%`}})})]},String(p)))})]}),h.jsxs("section",{className:"panel",children:[h.jsx("div",{className:"panel-header",children:h.jsxs("div",{children:[h.jsx("p",{className:"section-kicker",children:"Visible research cases"}),h.jsx("h3",{children:"Case measurements"})]})}),i.length===0?h.jsxs("div",{className:"empty-state compact",children:[h.jsx(fa,{size:30}),h.jsx("strong",{children:"No completed cases"}),h.jsx("p",{children:"Completed anonymised cases will appear here."})]}):h.jsx("div",{className:"table-wrap",children:h.jsxs("table",{className:"data-table research-table",children:[h.jsx("thead",{children:h.jsxs("tr",{children:[h.jsx("th",{children:"Case"}),h.jsx("th",{children:"Tumour voxels"}),h.jsx("th",{children:"Volume"}),h.jsx("th",{children:"Case Dice"}),h.jsx("th",{children:"Review"})]})}),h.jsx("tbody",{children:i.map(p=>{var m,g,x,_;return h.jsxs("tr",{children:[h.jsxs("td",{children:[h.jsx("strong",{children:p.label}),h.jsx("small",{children:p.id})]}),h.jsx("td",{children:((m=p.result)==null?void 0:m.segmentation.predicted_tumour_voxels.toLocaleString())??"—"}),h.jsx("td",{children:((g=p.result)==null?void 0:g.segmentation.predicted_tumour_volume_ml)==null?"Spacing unavailable":`${p.result.segmentation.predicted_tumour_volume_ml.toFixed(3)} mL`}),h.jsx("td",{children:((_=(x=p.result)==null?void 0:x.metrics.case)==null?void 0:_.dice)==null?"No ground truth":Number(p.result.metrics.case.dice).toFixed(4)}),h.jsx("td",{children:p.review_status.replaceAll("_"," ")})]},p.id)})})]})})]})]})}const ko={t1:{title:"T1",description:"Anatomical T1-weighted volume"},t1ce:{title:"T1CE",description:"Contrast-enhanced T1 volume"},t2:{title:"T2",description:"T2-weighted volume"},flair:{title:"FLAIR",description:"Fluid-attenuated volume"}};function R2({onCreated:r}){const[e,i]=Te.useState("nifti"),[s,l]=Te.useState("Anonymous MRI case"),[u,d]=Te.useState("standard"),[p,m]=Te.useState({}),[g,x]=Te.useState(null),[_,S]=Te.useState(!1),[M,R]=Te.useState(null),w=Te.useMemo(()=>Object.keys(ko).every(D=>!!p[D]),[p]),E=D=>{i(D),m({}),x(null),R(null)},v=async()=>{if(!w){R("Select all four MRI modalities before starting the analysis.");return}S(!0),R(null);try{const D=new FormData;D.append("case_label",s.trim()||"Anonymous MRI case"),D.append("input_type",e),D.append("inference_profile",u),Object.keys(ko).forEach(B=>D.append(B,p[B])),g&&D.append("ground_truth",g);const j=await en.createCase(D);r(j)}catch(D){R(D instanceof Error?D.message:"Upload failed.")}finally{S(!1)}},I=e==="nifti"?".nii,.nii.gz":".zip",U=e==="nifti"?"One aligned 3D NIfTI file per modality.":e==="dicom"?"One ZIP archive containing one DICOM series per modality.":"One ZIP archive of naturally named PNG/JPG/TIFF slices per modality.";return h.jsxs("div",{className:"page-stack",children:[h.jsx("section",{className:"page-heading",children:h.jsxs("div",{children:[h.jsxs("p",{className:"section-kicker",children:[h.jsx(Dr,{size:17})," New MRI analysis"]}),h.jsx("h2",{children:"Upload an anonymised four-modality MRI case"}),h.jsx("p",{children:"The model expects the exact channel order T1, T1CE, T2 and FLAIR."})]})}),h.jsxs("section",{className:"panel upload-panel",children:[h.jsxs("div",{className:"form-section",children:[h.jsxs("div",{className:"form-section-title",children:[h.jsx("span",{children:"1"}),h.jsxs("div",{children:[h.jsx("h3",{children:"Case details"}),h.jsx("p",{children:"Use a technical case code, not a patient name."})]})]}),h.jsxs("div",{className:"form-grid two",children:[h.jsxs("label",{className:"field",children:[h.jsx("span",{children:"Anonymous case label"}),h.jsx("input",{value:s,onChange:D=>l(D.target.value),maxLength:100})]}),h.jsxs("label",{className:"field",children:[h.jsx("span",{children:"Inference profile"}),h.jsxs("select",{value:u,onChange:D=>d(D.target.value),children:[h.jsx("option",{value:"standard",children:"Standard · 50% overlap (model contract)"}),h.jsx("option",{value:"fast-preview",children:"Fast preview · no overlap"})]})]})]}),u==="fast-preview"&&h.jsxs("div",{className:"inline-warning",children:[h.jsx(Wa,{size:18})," Fast preview reduces processing time but does not follow the locked 50% overlap used for final output."]})]}),h.jsxs("div",{className:"form-section",children:[h.jsxs("div",{className:"form-section-title",children:[h.jsx("span",{children:"2"}),h.jsxs("div",{children:[h.jsx("h3",{children:"Input format"}),h.jsx("p",{children:"Select the source format used for all four modalities."})]})]}),h.jsxs("div",{className:"segmented-control format-control",children:[h.jsxs("button",{className:e==="nifti"?"active":"",onClick:()=>E("nifti"),children:[h.jsx(qc,{size:18})," NIfTI volumes"]}),h.jsxs("button",{className:e==="image-stack"?"active":"",onClick:()=>E("image-stack"),children:[h.jsx(hS,{size:18})," 2D slice ZIPs"]}),h.jsxs("button",{className:e==="dicom"?"active":"",onClick:()=>E("dicom"),children:[h.jsx(Dr,{size:18})," DICOM ZIPs"]})]}),h.jsxs("div",{className:"info-strip",children:[h.jsx(xS,{size:17})," ",U]})]}),h.jsxs("div",{className:"form-section",children:[h.jsxs("div",{className:"form-section-title",children:[h.jsx("span",{children:"3"}),h.jsxs("div",{children:[h.jsx("h3",{children:"Four registered modalities"}),h.jsx("p",{children:"Shapes and medical geometry must match."})]})]}),h.jsx("div",{className:"modality-grid",children:Object.keys(ko).map((D,j)=>{var B;return h.jsxs("label",{className:`file-card ${p[D]?"has-file":""}`,children:[h.jsx("input",{type:"file",accept:I,onChange:O=>{var N;const q=(N=O.target.files)==null?void 0:N[0];m(T=>({...T,[D]:q}))}}),h.jsxs("div",{className:"file-card-head",children:[h.jsxs("span",{className:"modality-number",children:["0",j+1]}),p[D]?h.jsx(ws,{size:20}):h.jsx(V_,{size:20})]}),h.jsx("strong",{children:ko[D].title}),h.jsx("p",{children:ko[D].description}),h.jsx("span",{className:"file-name",children:((B=p[D])==null?void 0:B.name)||`Choose ${e==="nifti"?"NIfTI":"ZIP"} file`})]},D)})})]}),e==="nifti"&&h.jsxs("div",{className:"form-section optional-section",children:[h.jsxs("div",{className:"form-section-title",children:[h.jsx("span",{children:"4"}),h.jsxs("div",{children:[h.jsx("h3",{children:"Optional ground-truth mask"}),h.jsx("p",{children:"Upload an independent label only when you need per-case Dice, IoU, sensitivity and specificity."})]})]}),h.jsxs("label",{className:"ground-truth-upload",children:[h.jsx("input",{type:"file",accept:".nii,.nii.gz",onChange:D=>{var j;return x(((j=D.target.files)==null?void 0:j[0])||null)}}),h.jsx(V_,{size:20}),h.jsxs("div",{children:[h.jsx("strong",{children:(g==null?void 0:g.name)||"Choose ground-truth NIfTI"}),h.jsx("span",{children:"Non-zero labels will be treated as whole tumour."})]})]})]}),h.jsxs("div",{className:"privacy-note",children:[h.jsx(iv,{size:20}),h.jsxs("div",{children:[h.jsx("strong",{children:"Local processing and auditability"}),h.jsx("p",{children:"Files stay in this local installation. The system stores a random case ID, processing stages, model version and exported results."})]})]}),M&&h.jsxs("div",{className:"error-banner",children:[h.jsx(Wa,{size:19})," ",M]}),h.jsxs("div",{className:"upload-actions",children:[h.jsxs("div",{className:"requirements-summary",children:[h.jsx("span",{className:w?"complete":"",children:w?"4/4 modalities selected":`${Object.keys(p).filter(D=>p[D]).length}/4 modalities selected`}),h.jsx("small",{children:"Large CPU cases can take several minutes."})]}),h.jsxs("button",{className:"button primary large",disabled:!w||_,onClick:v,children:[_?h.jsx(Ls,{className:"spin",size:19}):h.jsx(Dr,{size:19}),_?"Uploading case…":"Validate and run segmentation"]})]})]})]})}const K0=["radiologist","doctor_surgeon","researcher_student","admin"];function C2({currentUser:r}){const[e,i]=Te.useState([]),[s,l]=Te.useState(!0),[u,d]=Te.useState(null),[p,m]=Te.useState(!1),[g,x]=Te.useState(""),[_,S]=Te.useState(""),[M,R]=Te.useState(""),[w,E]=Te.useState("radiologist"),v=async()=>{l(!0),d(null);try{i(await en.users())}catch(j){d(j instanceof Error?j.message:"Could not load users.")}finally{l(!1)}};Te.useEffect(()=>{v()},[]);const I=async j=>{j.preventDefault(),m(!0),d(null);try{const B=await en.createUser({email:_,full_name:g,password:M,role:w});i(O=>[...O,B]),x(""),S(""),R(""),E("radiologist")}catch(B){d(B instanceof Error?B.message:"Could not create user.")}finally{m(!1)}},U=async(j,B)=>{d(null);try{const O=await en.updateUser(j,B);i(q=>q.map(N=>N.id===O.id?O:N))}catch(O){d(O instanceof Error?O.message:"Could not update user.")}},D=async j=>{const B=window.prompt(`Enter a new password for ${j.full_name} (minimum 8 characters):`);B&&(await U(j.id,{password:B}),window.alert("Password updated successfully."))};return h.jsxs("div",{className:"page-stack",children:[h.jsxs("section",{className:"page-heading split-heading",children:[h.jsxs("div",{children:[h.jsxs("p",{className:"section-kicker",children:[h.jsx(zd,{size:17})," Administrator only"]}),h.jsx("h2",{children:"User and role management"}),h.jsx("p",{children:"Create accounts and control exactly which capabilities each person receives."})]}),h.jsxs("button",{className:"button secondary",onClick:()=>void v(),children:[h.jsx(Pd,{size:17})," Refresh"]})]}),u&&h.jsxs("div",{className:"error-banner standalone",children:[h.jsx(Wa,{size:18})," ",u]}),h.jsxs("section",{className:"two-column-grid user-management-grid",children:[h.jsxs("article",{className:"panel",children:[h.jsx("div",{className:"panel-header",children:h.jsxs("div",{children:[h.jsxs("p",{className:"section-kicker",children:[h.jsx(Gh,{size:16})," New account"]}),h.jsx("h3",{children:"Create an authorised user"})]})}),h.jsxs("form",{className:"form-grid",onSubmit:I,children:[h.jsxs("label",{className:"field",children:[h.jsx("span",{children:"Full name"}),h.jsx("input",{required:!0,minLength:2,value:g,onChange:j=>x(j.target.value),placeholder:"e.g. Dr. Ahmed Hassan"})]}),h.jsxs("label",{className:"field",children:[h.jsx("span",{children:"Email address"}),h.jsx("input",{required:!0,type:"email",value:_,onChange:j=>S(j.target.value),placeholder:"user@hospital.org"})]}),h.jsxs("label",{className:"field",children:[h.jsx("span",{children:"Temporary password"}),h.jsx("input",{required:!0,type:"password",minLength:8,value:M,onChange:j=>R(j.target.value),placeholder:"At least 8 characters"})]}),h.jsxs("label",{className:"field",children:[h.jsx("span",{children:"System role"}),h.jsx("select",{value:w,onChange:j=>E(j.target.value),children:K0.map(j=>h.jsx("option",{value:j,children:Wo[j]},j))})]}),h.jsxs("div",{className:"role-permission-note",children:[h.jsx(av,{size:18}),h.jsxs("div",{children:[h.jsx("strong",{children:Wo[w]}),h.jsx("p",{children:x2[w]})]})]}),h.jsxs("button",{className:"button primary",type:"submit",disabled:p,children:[h.jsx(Gh,{size:17})," ",p?"Creating…":"Create account"]})]})]}),h.jsxs("article",{className:"panel users-panel",children:[h.jsx("div",{className:"panel-header",children:h.jsxs("div",{children:[h.jsxs("p",{className:"section-kicker",children:[h.jsx(X_,{size:16})," Directory"]}),h.jsxs("h3",{children:[e.length," registered account",e.length===1?"":"s"]})]})}),s?h.jsx("div",{className:"empty-state compact",children:"Loading users…"}):h.jsx("div",{className:"user-list",children:e.map(j=>h.jsxs("div",{className:"user-row",children:[h.jsx("div",{className:"user-avatar",children:j.full_name.split(" ").map(B=>B[0]).slice(0,2).join("").toUpperCase()}),h.jsxs("div",{className:"user-identity",children:[h.jsxs("strong",{children:[j.full_name,j.id===r.id&&h.jsx("em",{children:" You"})]}),h.jsx("span",{children:j.email}),h.jsxs("small",{children:["Last login: ",j.last_login_at?new Date(j.last_login_at).toLocaleString():"Never"]})]}),h.jsx("select",{value:j.role,disabled:j.id===r.id,onChange:B=>void U(j.id,{role:B.target.value}),children:K0.map(B=>h.jsx("option",{value:B,children:Wo[B]},B))}),h.jsx("button",{className:"icon-button",title:"Reset password",onClick:()=>void D(j),children:h.jsx(yS,{size:16})}),h.jsx("button",{className:j.is_active?"account-state active":"account-state inactive",disabled:j.id===r.id,onClick:()=>void U(j.id,{is_active:!j.is_active}),children:j.is_active?h.jsxs(h.Fragment,{children:[h.jsx(X_,{size:15})," Active"]}):h.jsxs(h.Fragment,{children:[h.jsx(OS,{size:15})," Disabled"]})})]},j.id))})]})]})]})}function w2(){const{user:r,ready:e,signOut:i}=rv();return e?r?h.jsx(D2,{user:r,onSignOut:i}):h.jsx(b2,{}):h.jsxs("div",{className:"app-loading",children:[h.jsx(Ls,{className:"spin",size:38}),h.jsx("strong",{children:"Starting NeuroVista 3D"}),h.jsx("span",{children:"Restoring the secure session…"})]})}function D2({user:r,onSignOut:e}){const[i,s]=Te.useState(r.role==="researcher_student"?"research":"dashboard"),[l,u]=Te.useState(null),[d,p]=Te.useState([]),[m,g]=Te.useState([]),[x,_]=Te.useState([]),[S,M]=Te.useState(null),[R,w]=Te.useState(!0),[E,v]=Te.useState(null),I=Te.useCallback(async()=>{try{const T=await en.cases();if(p(T),v(null),S){const P=T.find(J=>J.id===S.id);P&&M(J=>(J==null?void 0:J.id)===P.id?{...J,...P}:J)}}catch(T){v(T instanceof Error?T.message:"Could not load cases.")}},[S==null?void 0:S.id]),U=Te.useCallback(async()=>{if(r.role==="admin")try{const[T,P]=await Promise.all([en.logs(),en.audit()]);g(T),_(P)}catch(T){v(T instanceof Error?T.message:"Could not load audit logs.")}},[r.role]);Te.useEffect(()=>{Promise.all([en.model(),en.cases()]).then(([T,P])=>{u(T),p(P)}).catch(T=>v(T instanceof Error?T.message:"Application startup failed.")).finally(()=>w(!1))},[]),Te.useEffect(()=>{if(!d.some(J=>J.status==="queued"||J.status==="processing"))return;const P=window.setInterval(I,2500);return()=>window.clearInterval(P)},[d,I]),Te.useEffect(()=>{if(!S||S.status!=="queued"&&S.status!=="processing")return;const T=async()=>{try{const J=await en.case(S.id);M(J),p(ne=>ne.map(he=>he.id===J.id?J:he))}catch(J){v(J instanceof Error?J.message:"Could not refresh the case.")}};T();const P=window.setInterval(T,1800);return()=>window.clearInterval(P)},[S==null?void 0:S.id,S==null?void 0:S.status]);const D=T=>{M(null),s(T),T==="admin"&&U(),(T==="history"||T==="dashboard"||T==="research")&&I()},j=async T=>{try{M(await en.case(T))}catch(P){v(P instanceof Error?P.message:"Could not open the case.")}},B=async T=>{await en.deleteCase(T),p(P=>P.filter(J=>J.id!==T)),(S==null?void 0:S.id)===T&&M(null)},O=T=>{p(P=>[T,...P]),M(T)},q=T=>{M(T),p(P=>P.map(J=>J.id===T.id?T:J))};let N;return S?N=h.jsx(m2,{record:S,user:r,canReview:r.role!=="researcher_student",onBack:()=>{M(null),s("history"),I()},onUpdated:q}):i==="dashboard"?N=h.jsx(_2,{model:l,cases:d,role:r.role,onNavigate:D,onOpenCase:j}):i==="new-analysis"?N=h.jsx(R2,{onCreated:O}):i==="history"?N=h.jsx(v2,{cases:d,canDelete:r.role==="admin"||r.role==="radiologist",onOpenCase:j,onDeleteCase:B,onRefresh:()=>void I()}):i==="model"?N=h.jsx(T2,{model:l}):i==="research"?N=h.jsx(A2,{model:l,cases:d}):i==="users"?N=h.jsx(C2,{currentUser:r}):N=h.jsx(IS,{logs:m,audit:x,onRefresh:()=>void U()}),R?h.jsxs("div",{className:"app-loading",children:[h.jsx(Ls,{className:"spin",size:38}),h.jsx("strong",{children:"Opening your workspace"}),h.jsx("span",{children:"Loading the model contract and role-visible cases…"})]}):h.jsxs(M2,{view:i,onNavigate:D,onSignOut:e,user:r,modelReady:!!l,children:[E&&h.jsxs("div",{className:"global-error",children:[h.jsx(Wa,{size:18}),E,h.jsx("button",{onClick:()=>v(null),children:"Dismiss"})]}),N]})}nS.createRoot(document.getElementById("root")).render(h.jsx(Te.StrictMode,{children:h.jsx(zS,{children:h.jsx(w2,{})})}));
