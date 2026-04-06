(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const l of o.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&r(l)}).observe(document,{childList:!0,subtree:!0});function n(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(i){if(i.ep)return;i.ep=!0;const o=n(i);fetch(i.href,o)}})();function X0(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var ic={exports:{}},so={},oc={exports:{}},O={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wr=Symbol.for("react.element"),Z0=Symbol.for("react.portal"),J0=Symbol.for("react.fragment"),q0=Symbol.for("react.strict_mode"),ed=Symbol.for("react.profiler"),td=Symbol.for("react.provider"),nd=Symbol.for("react.context"),rd=Symbol.for("react.forward_ref"),id=Symbol.for("react.suspense"),od=Symbol.for("react.memo"),ld=Symbol.for("react.lazy"),Ss=Symbol.iterator;function ad(e){return e===null||typeof e!="object"?null:(e=Ss&&e[Ss]||e["@@iterator"],typeof e=="function"?e:null)}var lc={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ac=Object.assign,sc={};function Gn(e,t,n){this.props=e,this.context=t,this.refs=sc,this.updater=n||lc}Gn.prototype.isReactComponent={};Gn.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Gn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function uc(){}uc.prototype=Gn.prototype;function wa(e,t,n){this.props=e,this.context=t,this.refs=sc,this.updater=n||lc}var Sa=wa.prototype=new uc;Sa.constructor=wa;ac(Sa,Gn.prototype);Sa.isPureReactComponent=!0;var ks=Array.isArray,cc=Object.prototype.hasOwnProperty,ka={current:null},dc={key:!0,ref:!0,__self:!0,__source:!0};function fc(e,t,n){var r,i={},o=null,l=null;if(t!=null)for(r in t.ref!==void 0&&(l=t.ref),t.key!==void 0&&(o=""+t.key),t)cc.call(t,r)&&!dc.hasOwnProperty(r)&&(i[r]=t[r]);var a=arguments.length-2;if(a===1)i.children=n;else if(1<a){for(var s=Array(a),c=0;c<a;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in a=e.defaultProps,a)i[r]===void 0&&(i[r]=a[r]);return{$$typeof:Wr,type:e,key:o,ref:l,props:i,_owner:ka.current}}function sd(e,t){return{$$typeof:Wr,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Ca(e){return typeof e=="object"&&e!==null&&e.$$typeof===Wr}function ud(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Cs=/\/+/g;function Io(e,t){return typeof e=="object"&&e!==null&&e.key!=null?ud(""+e.key):t.toString(36)}function vi(e,t,n,r,i){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var l=!1;if(e===null)l=!0;else switch(o){case"string":case"number":l=!0;break;case"object":switch(e.$$typeof){case Wr:case Z0:l=!0}}if(l)return l=e,i=i(l),e=r===""?"."+Io(l,0):r,ks(i)?(n="",e!=null&&(n=e.replace(Cs,"$&/")+"/"),vi(i,t,n,"",function(c){return c})):i!=null&&(Ca(i)&&(i=sd(i,n+(!i.key||l&&l.key===i.key?"":(""+i.key).replace(Cs,"$&/")+"/")+e)),t.push(i)),1;if(l=0,r=r===""?".":r+":",ks(e))for(var a=0;a<e.length;a++){o=e[a];var s=r+Io(o,a);l+=vi(o,t,n,s,i)}else if(s=ad(e),typeof s=="function")for(e=s.call(e),a=0;!(o=e.next()).done;)o=o.value,s=r+Io(o,a++),l+=vi(o,t,n,s,i);else if(o==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return l}function Zr(e,t,n){if(e==null)return e;var r=[],i=0;return vi(e,r,"","",function(o){return t.call(n,o,i++)}),r}function cd(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var xe={current:null},yi={transition:null},dd={ReactCurrentDispatcher:xe,ReactCurrentBatchConfig:yi,ReactCurrentOwner:ka};function pc(){throw Error("act(...) is not supported in production builds of React.")}O.Children={map:Zr,forEach:function(e,t,n){Zr(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Zr(e,function(){t++}),t},toArray:function(e){return Zr(e,function(t){return t})||[]},only:function(e){if(!Ca(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};O.Component=Gn;O.Fragment=J0;O.Profiler=ed;O.PureComponent=wa;O.StrictMode=q0;O.Suspense=id;O.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=dd;O.act=pc;O.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=ac({},e.props),i=e.key,o=e.ref,l=e._owner;if(t!=null){if(t.ref!==void 0&&(o=t.ref,l=ka.current),t.key!==void 0&&(i=""+t.key),e.type&&e.type.defaultProps)var a=e.type.defaultProps;for(s in t)cc.call(t,s)&&!dc.hasOwnProperty(s)&&(r[s]=t[s]===void 0&&a!==void 0?a[s]:t[s])}var s=arguments.length-2;if(s===1)r.children=n;else if(1<s){a=Array(s);for(var c=0;c<s;c++)a[c]=arguments[c+2];r.children=a}return{$$typeof:Wr,type:e.type,key:i,ref:o,props:r,_owner:l}};O.createContext=function(e){return e={$$typeof:nd,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:td,_context:e},e.Consumer=e};O.createElement=fc;O.createFactory=function(e){var t=fc.bind(null,e);return t.type=e,t};O.createRef=function(){return{current:null}};O.forwardRef=function(e){return{$$typeof:rd,render:e}};O.isValidElement=Ca;O.lazy=function(e){return{$$typeof:ld,_payload:{_status:-1,_result:e},_init:cd}};O.memo=function(e,t){return{$$typeof:od,type:e,compare:t===void 0?null:t}};O.startTransition=function(e){var t=yi.transition;yi.transition={};try{e()}finally{yi.transition=t}};O.unstable_act=pc;O.useCallback=function(e,t){return xe.current.useCallback(e,t)};O.useContext=function(e){return xe.current.useContext(e)};O.useDebugValue=function(){};O.useDeferredValue=function(e){return xe.current.useDeferredValue(e)};O.useEffect=function(e,t){return xe.current.useEffect(e,t)};O.useId=function(){return xe.current.useId()};O.useImperativeHandle=function(e,t,n){return xe.current.useImperativeHandle(e,t,n)};O.useInsertionEffect=function(e,t){return xe.current.useInsertionEffect(e,t)};O.useLayoutEffect=function(e,t){return xe.current.useLayoutEffect(e,t)};O.useMemo=function(e,t){return xe.current.useMemo(e,t)};O.useReducer=function(e,t,n){return xe.current.useReducer(e,t,n)};O.useRef=function(e){return xe.current.useRef(e)};O.useState=function(e){return xe.current.useState(e)};O.useSyncExternalStore=function(e,t,n){return xe.current.useSyncExternalStore(e,t,n)};O.useTransition=function(){return xe.current.useTransition()};O.version="18.3.1";oc.exports=O;var Ce=oc.exports;const q=X0(Ce);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fd=Ce,pd=Symbol.for("react.element"),md=Symbol.for("react.fragment"),hd=Object.prototype.hasOwnProperty,gd=fd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,vd={key:!0,ref:!0,__self:!0,__source:!0};function mc(e,t,n){var r,i={},o=null,l=null;n!==void 0&&(o=""+n),t.key!==void 0&&(o=""+t.key),t.ref!==void 0&&(l=t.ref);for(r in t)hd.call(t,r)&&!vd.hasOwnProperty(r)&&(i[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)i[r]===void 0&&(i[r]=t[r]);return{$$typeof:pd,type:e,key:o,ref:l,props:i,_owner:gd.current}}so.Fragment=md;so.jsx=mc;so.jsxs=mc;ic.exports=so;var u=ic.exports,gl={},hc={exports:{}},Ne={},gc={exports:{}},vc={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t($,P){var T=$.length;$.push(P);e:for(;0<T;){var H=T-1>>>1,V=$[H];if(0<i(V,P))$[H]=P,$[T]=V,T=H;else break e}}function n($){return $.length===0?null:$[0]}function r($){if($.length===0)return null;var P=$[0],T=$.pop();if(T!==P){$[0]=T;e:for(var H=0,V=$.length,fn=V>>>1;H<fn;){var Je=2*(H+1)-1,Ut=$[Je],Me=Je+1,Ve=$[Me];if(0>i(Ut,T))Me<V&&0>i(Ve,Ut)?($[H]=Ve,$[Me]=T,H=Me):($[H]=Ut,$[Je]=T,H=Je);else if(Me<V&&0>i(Ve,T))$[H]=Ve,$[Me]=T,H=Me;else break e}}return P}function i($,P){var T=$.sortIndex-P.sortIndex;return T!==0?T:$.id-P.id}if(typeof performance=="object"&&typeof performance.now=="function"){var o=performance;e.unstable_now=function(){return o.now()}}else{var l=Date,a=l.now();e.unstable_now=function(){return l.now()-a}}var s=[],c=[],m=1,h=null,g=3,S=!1,w=!1,C=!1,I=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,d=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function p($){for(var P=n(c);P!==null;){if(P.callback===null)r(c);else if(P.startTime<=$)r(c),P.sortIndex=P.expirationTime,t(s,P);else break;P=n(c)}}function v($){if(C=!1,p($),!w)if(n(s)!==null)w=!0,Kn(j);else{var P=n(c);P!==null&&Vt(v,P.startTime-$)}}function j($,P){w=!1,C&&(C=!1,f(k),k=-1),S=!0;var T=g;try{for(p(P),h=n(s);h!==null&&(!(h.expirationTime>P)||$&&!M());){var H=h.callback;if(typeof H=="function"){h.callback=null,g=h.priorityLevel;var V=H(h.expirationTime<=P);P=e.unstable_now(),typeof V=="function"?h.callback=V:h===n(s)&&r(s),p(P)}else r(s);h=n(s)}if(h!==null)var fn=!0;else{var Je=n(c);Je!==null&&Vt(v,Je.startTime-P),fn=!1}return fn}finally{h=null,g=T,S=!1}}var z=!1,x=null,k=-1,D=5,L=-1;function M(){return!(e.unstable_now()-L<D)}function se(){if(x!==null){var $=e.unstable_now();L=$;var P=!0;try{P=x(!0,$)}finally{P?fe():(z=!1,x=null)}}else z=!1}var fe;if(typeof d=="function")fe=function(){d(se)};else if(typeof MessageChannel<"u"){var Ht=new MessageChannel,dn=Ht.port2;Ht.port1.onmessage=se,fe=function(){dn.postMessage(null)}}else fe=function(){I(se,0)};function Kn($){x=$,z||(z=!0,fe())}function Vt($,P){k=I(function(){$(e.unstable_now())},P)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function($){$.callback=null},e.unstable_continueExecution=function(){w||S||(w=!0,Kn(j))},e.unstable_forceFrameRate=function($){0>$||125<$?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):D=0<$?Math.floor(1e3/$):5},e.unstable_getCurrentPriorityLevel=function(){return g},e.unstable_getFirstCallbackNode=function(){return n(s)},e.unstable_next=function($){switch(g){case 1:case 2:case 3:var P=3;break;default:P=g}var T=g;g=P;try{return $()}finally{g=T}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function($,P){switch($){case 1:case 2:case 3:case 4:case 5:break;default:$=3}var T=g;g=$;try{return P()}finally{g=T}},e.unstable_scheduleCallback=function($,P,T){var H=e.unstable_now();switch(typeof T=="object"&&T!==null?(T=T.delay,T=typeof T=="number"&&0<T?H+T:H):T=H,$){case 1:var V=-1;break;case 2:V=250;break;case 5:V=1073741823;break;case 4:V=1e4;break;default:V=5e3}return V=T+V,$={id:m++,callback:P,priorityLevel:$,startTime:T,expirationTime:V,sortIndex:-1},T>H?($.sortIndex=T,t(c,$),n(s)===null&&$===n(c)&&(C?(f(k),k=-1):C=!0,Vt(v,T-H))):($.sortIndex=V,t(s,$),w||S||(w=!0,Kn(j))),$},e.unstable_shouldYield=M,e.unstable_wrapCallback=function($){var P=g;return function(){var T=g;g=P;try{return $.apply(this,arguments)}finally{g=T}}}})(vc);gc.exports=vc;var yd=gc.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xd=Ce,Ie=yd;function E(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var yc=new Set,Cr={};function un(e,t){Rn(e,t),Rn(e+"Capture",t)}function Rn(e,t){for(Cr[e]=t,e=0;e<t.length;e++)yc.add(t[e])}var ft=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),vl=Object.prototype.hasOwnProperty,wd=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,js={},zs={};function Sd(e){return vl.call(zs,e)?!0:vl.call(js,e)?!1:wd.test(e)?zs[e]=!0:(js[e]=!0,!1)}function kd(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Cd(e,t,n,r){if(t===null||typeof t>"u"||kd(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function we(e,t,n,r,i,o,l){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=o,this.removeEmptyString=l}var de={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){de[e]=new we(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];de[t]=new we(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){de[e]=new we(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){de[e]=new we(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){de[e]=new we(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){de[e]=new we(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){de[e]=new we(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){de[e]=new we(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){de[e]=new we(e,5,!1,e.toLowerCase(),null,!1,!1)});var ja=/[\-:]([a-z])/g;function za(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(ja,za);de[t]=new we(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(ja,za);de[t]=new we(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(ja,za);de[t]=new we(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){de[e]=new we(e,1,!1,e.toLowerCase(),null,!1,!1)});de.xlinkHref=new we("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){de[e]=new we(e,1,!1,e.toLowerCase(),null,!0,!0)});function Ea(e,t,n,r){var i=de.hasOwnProperty(t)?de[t]:null;(i!==null?i.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Cd(t,n,i,r)&&(n=null),r||i===null?Sd(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):i.mustUseProperty?e[i.propertyName]=n===null?i.type===3?!1:"":n:(t=i.attributeName,r=i.attributeNamespace,n===null?e.removeAttribute(t):(i=i.type,n=i===3||i===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var gt=xd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Jr=Symbol.for("react.element"),vn=Symbol.for("react.portal"),yn=Symbol.for("react.fragment"),$a=Symbol.for("react.strict_mode"),yl=Symbol.for("react.profiler"),xc=Symbol.for("react.provider"),wc=Symbol.for("react.context"),_a=Symbol.for("react.forward_ref"),xl=Symbol.for("react.suspense"),wl=Symbol.for("react.suspense_list"),Pa=Symbol.for("react.memo"),xt=Symbol.for("react.lazy"),Sc=Symbol.for("react.offscreen"),Es=Symbol.iterator;function Zn(e){return e===null||typeof e!="object"?null:(e=Es&&e[Es]||e["@@iterator"],typeof e=="function"?e:null)}var X=Object.assign,No;function or(e){if(No===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);No=t&&t[1]||""}return`
`+No+e}var To=!1;function Mo(e,t){if(!e||To)return"";To=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(c){var r=c}Reflect.construct(e,[],t)}else{try{t.call()}catch(c){r=c}e.call(t.prototype)}else{try{throw Error()}catch(c){r=c}e()}}catch(c){if(c&&r&&typeof c.stack=="string"){for(var i=c.stack.split(`
`),o=r.stack.split(`
`),l=i.length-1,a=o.length-1;1<=l&&0<=a&&i[l]!==o[a];)a--;for(;1<=l&&0<=a;l--,a--)if(i[l]!==o[a]){if(l!==1||a!==1)do if(l--,a--,0>a||i[l]!==o[a]){var s=`
`+i[l].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=l&&0<=a);break}}}finally{To=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?or(e):""}function jd(e){switch(e.tag){case 5:return or(e.type);case 16:return or("Lazy");case 13:return or("Suspense");case 19:return or("SuspenseList");case 0:case 2:case 15:return e=Mo(e.type,!1),e;case 11:return e=Mo(e.type.render,!1),e;case 1:return e=Mo(e.type,!0),e;default:return""}}function Sl(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case yn:return"Fragment";case vn:return"Portal";case yl:return"Profiler";case $a:return"StrictMode";case xl:return"Suspense";case wl:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case wc:return(e.displayName||"Context")+".Consumer";case xc:return(e._context.displayName||"Context")+".Provider";case _a:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Pa:return t=e.displayName||null,t!==null?t:Sl(e.type)||"Memo";case xt:t=e._payload,e=e._init;try{return Sl(e(t))}catch{}}return null}function zd(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Sl(t);case 8:return t===$a?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Dt(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function kc(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Ed(e){var t=kc(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(l){r=""+l,o.call(this,l)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(l){r=""+l},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function qr(e){e._valueTracker||(e._valueTracker=Ed(e))}function Cc(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=kc(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Mi(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function kl(e,t){var n=t.checked;return X({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function $s(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=Dt(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function jc(e,t){t=t.checked,t!=null&&Ea(e,"checked",t,!1)}function Cl(e,t){jc(e,t);var n=Dt(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?jl(e,t.type,n):t.hasOwnProperty("defaultValue")&&jl(e,t.type,Dt(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function _s(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function jl(e,t,n){(t!=="number"||Mi(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var lr=Array.isArray;function Pn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=""+Dt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function zl(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(E(91));return X({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Ps(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(E(92));if(lr(n)){if(1<n.length)throw Error(E(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:Dt(n)}}function zc(e,t){var n=Dt(t.value),r=Dt(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Ls(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Ec(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function El(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Ec(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var ei,$c=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,i){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,i)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(ei=ei||document.createElement("div"),ei.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=ei.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function jr(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var dr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},$d=["Webkit","ms","Moz","O"];Object.keys(dr).forEach(function(e){$d.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),dr[t]=dr[e]})});function _c(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||dr.hasOwnProperty(e)&&dr[e]?(""+t).trim():t+"px"}function Pc(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,i=_c(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,i):e[n]=i}}var _d=X({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function $l(e,t){if(t){if(_d[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(E(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(E(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(E(61))}if(t.style!=null&&typeof t.style!="object")throw Error(E(62))}}function _l(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pl=null;function La(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ll=null,Ln=null,In=null;function Is(e){if(e=br(e)){if(typeof Ll!="function")throw Error(E(280));var t=e.stateNode;t&&(t=mo(t),Ll(e.stateNode,e.type,t))}}function Lc(e){Ln?In?In.push(e):In=[e]:Ln=e}function Ic(){if(Ln){var e=Ln,t=In;if(In=Ln=null,Is(e),t)for(e=0;e<t.length;e++)Is(t[e])}}function Nc(e,t){return e(t)}function Tc(){}var Ro=!1;function Mc(e,t,n){if(Ro)return e(t,n);Ro=!0;try{return Nc(e,t,n)}finally{Ro=!1,(Ln!==null||In!==null)&&(Tc(),Ic())}}function zr(e,t){var n=e.stateNode;if(n===null)return null;var r=mo(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(E(231,t,typeof n));return n}var Il=!1;if(ft)try{var Jn={};Object.defineProperty(Jn,"passive",{get:function(){Il=!0}}),window.addEventListener("test",Jn,Jn),window.removeEventListener("test",Jn,Jn)}catch{Il=!1}function Pd(e,t,n,r,i,o,l,a,s){var c=Array.prototype.slice.call(arguments,3);try{t.apply(n,c)}catch(m){this.onError(m)}}var fr=!1,Ri=null,Di=!1,Nl=null,Ld={onError:function(e){fr=!0,Ri=e}};function Id(e,t,n,r,i,o,l,a,s){fr=!1,Ri=null,Pd.apply(Ld,arguments)}function Nd(e,t,n,r,i,o,l,a,s){if(Id.apply(this,arguments),fr){if(fr){var c=Ri;fr=!1,Ri=null}else throw Error(E(198));Di||(Di=!0,Nl=c)}}function cn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Rc(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ns(e){if(cn(e)!==e)throw Error(E(188))}function Td(e){var t=e.alternate;if(!t){if(t=cn(e),t===null)throw Error(E(188));return t!==e?null:e}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var o=i.alternate;if(o===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===n)return Ns(i),e;if(o===r)return Ns(i),t;o=o.sibling}throw Error(E(188))}if(n.return!==r.return)n=i,r=o;else{for(var l=!1,a=i.child;a;){if(a===n){l=!0,n=i,r=o;break}if(a===r){l=!0,r=i,n=o;break}a=a.sibling}if(!l){for(a=o.child;a;){if(a===n){l=!0,n=o,r=i;break}if(a===r){l=!0,r=o,n=i;break}a=a.sibling}if(!l)throw Error(E(189))}}if(n.alternate!==r)throw Error(E(190))}if(n.tag!==3)throw Error(E(188));return n.stateNode.current===n?e:t}function Dc(e){return e=Td(e),e!==null?Oc(e):null}function Oc(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Oc(e);if(t!==null)return t;e=e.sibling}return null}var Ac=Ie.unstable_scheduleCallback,Ts=Ie.unstable_cancelCallback,Md=Ie.unstable_shouldYield,Rd=Ie.unstable_requestPaint,J=Ie.unstable_now,Dd=Ie.unstable_getCurrentPriorityLevel,Ia=Ie.unstable_ImmediatePriority,Fc=Ie.unstable_UserBlockingPriority,Oi=Ie.unstable_NormalPriority,Od=Ie.unstable_LowPriority,Bc=Ie.unstable_IdlePriority,uo=null,nt=null;function Ad(e){if(nt&&typeof nt.onCommitFiberRoot=="function")try{nt.onCommitFiberRoot(uo,e,void 0,(e.current.flags&128)===128)}catch{}}var Ye=Math.clz32?Math.clz32:Hd,Fd=Math.log,Bd=Math.LN2;function Hd(e){return e>>>=0,e===0?32:31-(Fd(e)/Bd|0)|0}var ti=64,ni=4194304;function ar(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Ai(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,i=e.suspendedLanes,o=e.pingedLanes,l=n&268435455;if(l!==0){var a=l&~i;a!==0?r=ar(a):(o&=l,o!==0&&(r=ar(o)))}else l=n&~i,l!==0?r=ar(l):o!==0&&(r=ar(o));if(r===0)return 0;if(t!==0&&t!==r&&!(t&i)&&(i=r&-r,o=t&-t,i>=o||i===16&&(o&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Ye(t),i=1<<n,r|=e[n],t&=~i;return r}function Vd(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ud(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,o=e.pendingLanes;0<o;){var l=31-Ye(o),a=1<<l,s=i[l];s===-1?(!(a&n)||a&r)&&(i[l]=Vd(a,t)):s<=t&&(e.expiredLanes|=a),o&=~a}}function Tl(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Hc(){var e=ti;return ti<<=1,!(ti&4194240)&&(ti=64),e}function Do(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Gr(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Ye(t),e[t]=n}function Wd(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var i=31-Ye(n),o=1<<i;t[i]=0,r[i]=-1,e[i]=-1,n&=~o}}function Na(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ye(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}var B=0;function Vc(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Uc,Ta,Wc,Gc,Qc,Ml=!1,ri=[],Et=null,$t=null,_t=null,Er=new Map,$r=new Map,St=[],Gd="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ms(e,t){switch(e){case"focusin":case"focusout":Et=null;break;case"dragenter":case"dragleave":$t=null;break;case"mouseover":case"mouseout":_t=null;break;case"pointerover":case"pointerout":Er.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":$r.delete(t.pointerId)}}function qn(e,t,n,r,i,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[i]},t!==null&&(t=br(t),t!==null&&Ta(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Qd(e,t,n,r,i){switch(t){case"focusin":return Et=qn(Et,e,t,n,r,i),!0;case"dragenter":return $t=qn($t,e,t,n,r,i),!0;case"mouseover":return _t=qn(_t,e,t,n,r,i),!0;case"pointerover":var o=i.pointerId;return Er.set(o,qn(Er.get(o)||null,e,t,n,r,i)),!0;case"gotpointercapture":return o=i.pointerId,$r.set(o,qn($r.get(o)||null,e,t,n,r,i)),!0}return!1}function bc(e){var t=Yt(e.target);if(t!==null){var n=cn(t);if(n!==null){if(t=n.tag,t===13){if(t=Rc(n),t!==null){e.blockedOn=t,Qc(e.priority,function(){Wc(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function xi(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Rl(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Pl=r,n.target.dispatchEvent(r),Pl=null}else return t=br(n),t!==null&&Ta(t),e.blockedOn=n,!1;t.shift()}return!0}function Rs(e,t,n){xi(e)&&n.delete(t)}function bd(){Ml=!1,Et!==null&&xi(Et)&&(Et=null),$t!==null&&xi($t)&&($t=null),_t!==null&&xi(_t)&&(_t=null),Er.forEach(Rs),$r.forEach(Rs)}function er(e,t){e.blockedOn===t&&(e.blockedOn=null,Ml||(Ml=!0,Ie.unstable_scheduleCallback(Ie.unstable_NormalPriority,bd)))}function _r(e){function t(i){return er(i,e)}if(0<ri.length){er(ri[0],e);for(var n=1;n<ri.length;n++){var r=ri[n];r.blockedOn===e&&(r.blockedOn=null)}}for(Et!==null&&er(Et,e),$t!==null&&er($t,e),_t!==null&&er(_t,e),Er.forEach(t),$r.forEach(t),n=0;n<St.length;n++)r=St[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<St.length&&(n=St[0],n.blockedOn===null);)bc(n),n.blockedOn===null&&St.shift()}var Nn=gt.ReactCurrentBatchConfig,Fi=!0;function Yd(e,t,n,r){var i=B,o=Nn.transition;Nn.transition=null;try{B=1,Ma(e,t,n,r)}finally{B=i,Nn.transition=o}}function Kd(e,t,n,r){var i=B,o=Nn.transition;Nn.transition=null;try{B=4,Ma(e,t,n,r)}finally{B=i,Nn.transition=o}}function Ma(e,t,n,r){if(Fi){var i=Rl(e,t,n,r);if(i===null)Qo(e,t,r,Bi,n),Ms(e,r);else if(Qd(i,e,t,n,r))r.stopPropagation();else if(Ms(e,r),t&4&&-1<Gd.indexOf(e)){for(;i!==null;){var o=br(i);if(o!==null&&Uc(o),o=Rl(e,t,n,r),o===null&&Qo(e,t,r,Bi,n),o===i)break;i=o}i!==null&&r.stopPropagation()}else Qo(e,t,r,null,n)}}var Bi=null;function Rl(e,t,n,r){if(Bi=null,e=La(r),e=Yt(e),e!==null)if(t=cn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Rc(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Bi=e,null}function Yc(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Dd()){case Ia:return 1;case Fc:return 4;case Oi:case Od:return 16;case Bc:return 536870912;default:return 16}default:return 16}}var Ct=null,Ra=null,wi=null;function Kc(){if(wi)return wi;var e,t=Ra,n=t.length,r,i="value"in Ct?Ct.value:Ct.textContent,o=i.length;for(e=0;e<n&&t[e]===i[e];e++);var l=n-e;for(r=1;r<=l&&t[n-r]===i[o-r];r++);return wi=i.slice(e,1<r?1-r:void 0)}function Si(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ii(){return!0}function Ds(){return!1}function Te(e){function t(n,r,i,o,l){this._reactName=n,this._targetInst=i,this.type=r,this.nativeEvent=o,this.target=l,this.currentTarget=null;for(var a in e)e.hasOwnProperty(a)&&(n=e[a],this[a]=n?n(o):o[a]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?ii:Ds,this.isPropagationStopped=Ds,this}return X(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ii)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ii)},persist:function(){},isPersistent:ii}),t}var Qn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Da=Te(Qn),Qr=X({},Qn,{view:0,detail:0}),Xd=Te(Qr),Oo,Ao,tr,co=X({},Qr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Oa,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==tr&&(tr&&e.type==="mousemove"?(Oo=e.screenX-tr.screenX,Ao=e.screenY-tr.screenY):Ao=Oo=0,tr=e),Oo)},movementY:function(e){return"movementY"in e?e.movementY:Ao}}),Os=Te(co),Zd=X({},co,{dataTransfer:0}),Jd=Te(Zd),qd=X({},Qr,{relatedTarget:0}),Fo=Te(qd),ef=X({},Qn,{animationName:0,elapsedTime:0,pseudoElement:0}),tf=Te(ef),nf=X({},Qn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),rf=Te(nf),of=X({},Qn,{data:0}),As=Te(of),lf={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},af={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},sf={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function uf(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=sf[e])?!!t[e]:!1}function Oa(){return uf}var cf=X({},Qr,{key:function(e){if(e.key){var t=lf[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Si(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?af[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Oa,charCode:function(e){return e.type==="keypress"?Si(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Si(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),df=Te(cf),ff=X({},co,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Fs=Te(ff),pf=X({},Qr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Oa}),mf=Te(pf),hf=X({},Qn,{propertyName:0,elapsedTime:0,pseudoElement:0}),gf=Te(hf),vf=X({},co,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),yf=Te(vf),xf=[9,13,27,32],Aa=ft&&"CompositionEvent"in window,pr=null;ft&&"documentMode"in document&&(pr=document.documentMode);var wf=ft&&"TextEvent"in window&&!pr,Xc=ft&&(!Aa||pr&&8<pr&&11>=pr),Bs=" ",Hs=!1;function Zc(e,t){switch(e){case"keyup":return xf.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Jc(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var xn=!1;function Sf(e,t){switch(e){case"compositionend":return Jc(t);case"keypress":return t.which!==32?null:(Hs=!0,Bs);case"textInput":return e=t.data,e===Bs&&Hs?null:e;default:return null}}function kf(e,t){if(xn)return e==="compositionend"||!Aa&&Zc(e,t)?(e=Kc(),wi=Ra=Ct=null,xn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Xc&&t.locale!=="ko"?null:t.data;default:return null}}var Cf={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Vs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Cf[e.type]:t==="textarea"}function qc(e,t,n,r){Lc(r),t=Hi(t,"onChange"),0<t.length&&(n=new Da("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var mr=null,Pr=null;function jf(e){c1(e,0)}function fo(e){var t=kn(e);if(Cc(t))return e}function zf(e,t){if(e==="change")return t}var e1=!1;if(ft){var Bo;if(ft){var Ho="oninput"in document;if(!Ho){var Us=document.createElement("div");Us.setAttribute("oninput","return;"),Ho=typeof Us.oninput=="function"}Bo=Ho}else Bo=!1;e1=Bo&&(!document.documentMode||9<document.documentMode)}function Ws(){mr&&(mr.detachEvent("onpropertychange",t1),Pr=mr=null)}function t1(e){if(e.propertyName==="value"&&fo(Pr)){var t=[];qc(t,Pr,e,La(e)),Mc(jf,t)}}function Ef(e,t,n){e==="focusin"?(Ws(),mr=t,Pr=n,mr.attachEvent("onpropertychange",t1)):e==="focusout"&&Ws()}function $f(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return fo(Pr)}function _f(e,t){if(e==="click")return fo(t)}function Pf(e,t){if(e==="input"||e==="change")return fo(t)}function Lf(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Ze=typeof Object.is=="function"?Object.is:Lf;function Lr(e,t){if(Ze(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!vl.call(t,i)||!Ze(e[i],t[i]))return!1}return!0}function Gs(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Qs(e,t){var n=Gs(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Gs(n)}}function n1(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?n1(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function r1(){for(var e=window,t=Mi();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Mi(e.document)}return t}function Fa(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function If(e){var t=r1(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&n1(n.ownerDocument.documentElement,n)){if(r!==null&&Fa(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var i=n.textContent.length,o=Math.min(r.start,i);r=r.end===void 0?o:Math.min(r.end,i),!e.extend&&o>r&&(i=r,r=o,o=i),i=Qs(n,o);var l=Qs(n,r);i&&l&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==l.node||e.focusOffset!==l.offset)&&(t=t.createRange(),t.setStart(i.node,i.offset),e.removeAllRanges(),o>r?(e.addRange(t),e.extend(l.node,l.offset)):(t.setEnd(l.node,l.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Nf=ft&&"documentMode"in document&&11>=document.documentMode,wn=null,Dl=null,hr=null,Ol=!1;function bs(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ol||wn==null||wn!==Mi(r)||(r=wn,"selectionStart"in r&&Fa(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),hr&&Lr(hr,r)||(hr=r,r=Hi(Dl,"onSelect"),0<r.length&&(t=new Da("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=wn)))}function oi(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Sn={animationend:oi("Animation","AnimationEnd"),animationiteration:oi("Animation","AnimationIteration"),animationstart:oi("Animation","AnimationStart"),transitionend:oi("Transition","TransitionEnd")},Vo={},i1={};ft&&(i1=document.createElement("div").style,"AnimationEvent"in window||(delete Sn.animationend.animation,delete Sn.animationiteration.animation,delete Sn.animationstart.animation),"TransitionEvent"in window||delete Sn.transitionend.transition);function po(e){if(Vo[e])return Vo[e];if(!Sn[e])return e;var t=Sn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in i1)return Vo[e]=t[n];return e}var o1=po("animationend"),l1=po("animationiteration"),a1=po("animationstart"),s1=po("transitionend"),u1=new Map,Ys="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function At(e,t){u1.set(e,t),un(t,[e])}for(var Uo=0;Uo<Ys.length;Uo++){var Wo=Ys[Uo],Tf=Wo.toLowerCase(),Mf=Wo[0].toUpperCase()+Wo.slice(1);At(Tf,"on"+Mf)}At(o1,"onAnimationEnd");At(l1,"onAnimationIteration");At(a1,"onAnimationStart");At("dblclick","onDoubleClick");At("focusin","onFocus");At("focusout","onBlur");At(s1,"onTransitionEnd");Rn("onMouseEnter",["mouseout","mouseover"]);Rn("onMouseLeave",["mouseout","mouseover"]);Rn("onPointerEnter",["pointerout","pointerover"]);Rn("onPointerLeave",["pointerout","pointerover"]);un("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));un("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));un("onBeforeInput",["compositionend","keypress","textInput","paste"]);un("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));un("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));un("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var sr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Rf=new Set("cancel close invalid load scroll toggle".split(" ").concat(sr));function Ks(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Nd(r,t,void 0,e),e.currentTarget=null}function c1(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var o=void 0;if(t)for(var l=r.length-1;0<=l;l--){var a=r[l],s=a.instance,c=a.currentTarget;if(a=a.listener,s!==o&&i.isPropagationStopped())break e;Ks(i,a,c),o=s}else for(l=0;l<r.length;l++){if(a=r[l],s=a.instance,c=a.currentTarget,a=a.listener,s!==o&&i.isPropagationStopped())break e;Ks(i,a,c),o=s}}}if(Di)throw e=Nl,Di=!1,Nl=null,e}function W(e,t){var n=t[Vl];n===void 0&&(n=t[Vl]=new Set);var r=e+"__bubble";n.has(r)||(d1(t,e,2,!1),n.add(r))}function Go(e,t,n){var r=0;t&&(r|=4),d1(n,e,r,t)}var li="_reactListening"+Math.random().toString(36).slice(2);function Ir(e){if(!e[li]){e[li]=!0,yc.forEach(function(n){n!=="selectionchange"&&(Rf.has(n)||Go(n,!1,e),Go(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[li]||(t[li]=!0,Go("selectionchange",!1,t))}}function d1(e,t,n,r){switch(Yc(t)){case 1:var i=Yd;break;case 4:i=Kd;break;default:i=Ma}n=i.bind(null,t,n,e),i=void 0,!Il||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),r?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function Qo(e,t,n,r,i){var o=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var l=r.tag;if(l===3||l===4){var a=r.stateNode.containerInfo;if(a===i||a.nodeType===8&&a.parentNode===i)break;if(l===4)for(l=r.return;l!==null;){var s=l.tag;if((s===3||s===4)&&(s=l.stateNode.containerInfo,s===i||s.nodeType===8&&s.parentNode===i))return;l=l.return}for(;a!==null;){if(l=Yt(a),l===null)return;if(s=l.tag,s===5||s===6){r=o=l;continue e}a=a.parentNode}}r=r.return}Mc(function(){var c=o,m=La(n),h=[];e:{var g=u1.get(e);if(g!==void 0){var S=Da,w=e;switch(e){case"keypress":if(Si(n)===0)break e;case"keydown":case"keyup":S=df;break;case"focusin":w="focus",S=Fo;break;case"focusout":w="blur",S=Fo;break;case"beforeblur":case"afterblur":S=Fo;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":S=Os;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":S=Jd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":S=mf;break;case o1:case l1:case a1:S=tf;break;case s1:S=gf;break;case"scroll":S=Xd;break;case"wheel":S=yf;break;case"copy":case"cut":case"paste":S=rf;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":S=Fs}var C=(t&4)!==0,I=!C&&e==="scroll",f=C?g!==null?g+"Capture":null:g;C=[];for(var d=c,p;d!==null;){p=d;var v=p.stateNode;if(p.tag===5&&v!==null&&(p=v,f!==null&&(v=zr(d,f),v!=null&&C.push(Nr(d,v,p)))),I)break;d=d.return}0<C.length&&(g=new S(g,w,null,n,m),h.push({event:g,listeners:C}))}}if(!(t&7)){e:{if(g=e==="mouseover"||e==="pointerover",S=e==="mouseout"||e==="pointerout",g&&n!==Pl&&(w=n.relatedTarget||n.fromElement)&&(Yt(w)||w[pt]))break e;if((S||g)&&(g=m.window===m?m:(g=m.ownerDocument)?g.defaultView||g.parentWindow:window,S?(w=n.relatedTarget||n.toElement,S=c,w=w?Yt(w):null,w!==null&&(I=cn(w),w!==I||w.tag!==5&&w.tag!==6)&&(w=null)):(S=null,w=c),S!==w)){if(C=Os,v="onMouseLeave",f="onMouseEnter",d="mouse",(e==="pointerout"||e==="pointerover")&&(C=Fs,v="onPointerLeave",f="onPointerEnter",d="pointer"),I=S==null?g:kn(S),p=w==null?g:kn(w),g=new C(v,d+"leave",S,n,m),g.target=I,g.relatedTarget=p,v=null,Yt(m)===c&&(C=new C(f,d+"enter",w,n,m),C.target=p,C.relatedTarget=I,v=C),I=v,S&&w)t:{for(C=S,f=w,d=0,p=C;p;p=mn(p))d++;for(p=0,v=f;v;v=mn(v))p++;for(;0<d-p;)C=mn(C),d--;for(;0<p-d;)f=mn(f),p--;for(;d--;){if(C===f||f!==null&&C===f.alternate)break t;C=mn(C),f=mn(f)}C=null}else C=null;S!==null&&Xs(h,g,S,C,!1),w!==null&&I!==null&&Xs(h,I,w,C,!0)}}e:{if(g=c?kn(c):window,S=g.nodeName&&g.nodeName.toLowerCase(),S==="select"||S==="input"&&g.type==="file")var j=zf;else if(Vs(g))if(e1)j=Pf;else{j=$f;var z=Ef}else(S=g.nodeName)&&S.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(j=_f);if(j&&(j=j(e,c))){qc(h,j,n,m);break e}z&&z(e,g,c),e==="focusout"&&(z=g._wrapperState)&&z.controlled&&g.type==="number"&&jl(g,"number",g.value)}switch(z=c?kn(c):window,e){case"focusin":(Vs(z)||z.contentEditable==="true")&&(wn=z,Dl=c,hr=null);break;case"focusout":hr=Dl=wn=null;break;case"mousedown":Ol=!0;break;case"contextmenu":case"mouseup":case"dragend":Ol=!1,bs(h,n,m);break;case"selectionchange":if(Nf)break;case"keydown":case"keyup":bs(h,n,m)}var x;if(Aa)e:{switch(e){case"compositionstart":var k="onCompositionStart";break e;case"compositionend":k="onCompositionEnd";break e;case"compositionupdate":k="onCompositionUpdate";break e}k=void 0}else xn?Zc(e,n)&&(k="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(k="onCompositionStart");k&&(Xc&&n.locale!=="ko"&&(xn||k!=="onCompositionStart"?k==="onCompositionEnd"&&xn&&(x=Kc()):(Ct=m,Ra="value"in Ct?Ct.value:Ct.textContent,xn=!0)),z=Hi(c,k),0<z.length&&(k=new As(k,e,null,n,m),h.push({event:k,listeners:z}),x?k.data=x:(x=Jc(n),x!==null&&(k.data=x)))),(x=wf?Sf(e,n):kf(e,n))&&(c=Hi(c,"onBeforeInput"),0<c.length&&(m=new As("onBeforeInput","beforeinput",null,n,m),h.push({event:m,listeners:c}),m.data=x))}c1(h,t)})}function Nr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Hi(e,t){for(var n=t+"Capture",r=[];e!==null;){var i=e,o=i.stateNode;i.tag===5&&o!==null&&(i=o,o=zr(e,n),o!=null&&r.unshift(Nr(e,o,i)),o=zr(e,t),o!=null&&r.push(Nr(e,o,i))),e=e.return}return r}function mn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Xs(e,t,n,r,i){for(var o=t._reactName,l=[];n!==null&&n!==r;){var a=n,s=a.alternate,c=a.stateNode;if(s!==null&&s===r)break;a.tag===5&&c!==null&&(a=c,i?(s=zr(n,o),s!=null&&l.unshift(Nr(n,s,a))):i||(s=zr(n,o),s!=null&&l.push(Nr(n,s,a)))),n=n.return}l.length!==0&&e.push({event:t,listeners:l})}var Df=/\r\n?/g,Of=/\u0000|\uFFFD/g;function Zs(e){return(typeof e=="string"?e:""+e).replace(Df,`
`).replace(Of,"")}function ai(e,t,n){if(t=Zs(t),Zs(e)!==t&&n)throw Error(E(425))}function Vi(){}var Al=null,Fl=null;function Bl(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Hl=typeof setTimeout=="function"?setTimeout:void 0,Af=typeof clearTimeout=="function"?clearTimeout:void 0,Js=typeof Promise=="function"?Promise:void 0,Ff=typeof queueMicrotask=="function"?queueMicrotask:typeof Js<"u"?function(e){return Js.resolve(null).then(e).catch(Bf)}:Hl;function Bf(e){setTimeout(function(){throw e})}function bo(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(r===0){e.removeChild(i),_r(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=i}while(n);_r(t)}function Pt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function qs(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var bn=Math.random().toString(36).slice(2),tt="__reactFiber$"+bn,Tr="__reactProps$"+bn,pt="__reactContainer$"+bn,Vl="__reactEvents$"+bn,Hf="__reactListeners$"+bn,Vf="__reactHandles$"+bn;function Yt(e){var t=e[tt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[pt]||n[tt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=qs(e);e!==null;){if(n=e[tt])return n;e=qs(e)}return t}e=n,n=e.parentNode}return null}function br(e){return e=e[tt]||e[pt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function kn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(E(33))}function mo(e){return e[Tr]||null}var Ul=[],Cn=-1;function Ft(e){return{current:e}}function Q(e){0>Cn||(e.current=Ul[Cn],Ul[Cn]=null,Cn--)}function U(e,t){Cn++,Ul[Cn]=e.current,e.current=t}var Ot={},ge=Ft(Ot),je=Ft(!1),en=Ot;function Dn(e,t){var n=e.type.contextTypes;if(!n)return Ot;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var i={},o;for(o in n)i[o]=t[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=i),i}function ze(e){return e=e.childContextTypes,e!=null}function Ui(){Q(je),Q(ge)}function eu(e,t,n){if(ge.current!==Ot)throw Error(E(168));U(ge,t),U(je,n)}function f1(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var i in r)if(!(i in t))throw Error(E(108,zd(e)||"Unknown",i));return X({},n,r)}function Wi(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Ot,en=ge.current,U(ge,e),U(je,je.current),!0}function tu(e,t,n){var r=e.stateNode;if(!r)throw Error(E(169));n?(e=f1(e,t,en),r.__reactInternalMemoizedMergedChildContext=e,Q(je),Q(ge),U(ge,e)):Q(je),U(je,n)}var st=null,ho=!1,Yo=!1;function p1(e){st===null?st=[e]:st.push(e)}function Uf(e){ho=!0,p1(e)}function Bt(){if(!Yo&&st!==null){Yo=!0;var e=0,t=B;try{var n=st;for(B=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}st=null,ho=!1}catch(i){throw st!==null&&(st=st.slice(e+1)),Ac(Ia,Bt),i}finally{B=t,Yo=!1}}return null}var jn=[],zn=0,Gi=null,Qi=0,Re=[],De=0,tn=null,ut=1,ct="";function Wt(e,t){jn[zn++]=Qi,jn[zn++]=Gi,Gi=e,Qi=t}function m1(e,t,n){Re[De++]=ut,Re[De++]=ct,Re[De++]=tn,tn=e;var r=ut;e=ct;var i=32-Ye(r)-1;r&=~(1<<i),n+=1;var o=32-Ye(t)+i;if(30<o){var l=i-i%5;o=(r&(1<<l)-1).toString(32),r>>=l,i-=l,ut=1<<32-Ye(t)+i|n<<i|r,ct=o+e}else ut=1<<o|n<<i|r,ct=e}function Ba(e){e.return!==null&&(Wt(e,1),m1(e,1,0))}function Ha(e){for(;e===Gi;)Gi=jn[--zn],jn[zn]=null,Qi=jn[--zn],jn[zn]=null;for(;e===tn;)tn=Re[--De],Re[De]=null,ct=Re[--De],Re[De]=null,ut=Re[--De],Re[De]=null}var Le=null,Pe=null,b=!1,be=null;function h1(e,t){var n=Oe(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function nu(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Le=e,Pe=Pt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Le=e,Pe=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=tn!==null?{id:ut,overflow:ct}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Oe(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Le=e,Pe=null,!0):!1;default:return!1}}function Wl(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Gl(e){if(b){var t=Pe;if(t){var n=t;if(!nu(e,t)){if(Wl(e))throw Error(E(418));t=Pt(n.nextSibling);var r=Le;t&&nu(e,t)?h1(r,n):(e.flags=e.flags&-4097|2,b=!1,Le=e)}}else{if(Wl(e))throw Error(E(418));e.flags=e.flags&-4097|2,b=!1,Le=e}}}function ru(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Le=e}function si(e){if(e!==Le)return!1;if(!b)return ru(e),b=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Bl(e.type,e.memoizedProps)),t&&(t=Pe)){if(Wl(e))throw g1(),Error(E(418));for(;t;)h1(e,t),t=Pt(t.nextSibling)}if(ru(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(E(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){Pe=Pt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}Pe=null}}else Pe=Le?Pt(e.stateNode.nextSibling):null;return!0}function g1(){for(var e=Pe;e;)e=Pt(e.nextSibling)}function On(){Pe=Le=null,b=!1}function Va(e){be===null?be=[e]:be.push(e)}var Wf=gt.ReactCurrentBatchConfig;function nr(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(E(309));var r=n.stateNode}if(!r)throw Error(E(147,e));var i=r,o=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===o?t.ref:(t=function(l){var a=i.refs;l===null?delete a[o]:a[o]=l},t._stringRef=o,t)}if(typeof e!="string")throw Error(E(284));if(!n._owner)throw Error(E(290,e))}return e}function ui(e,t){throw e=Object.prototype.toString.call(t),Error(E(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function iu(e){var t=e._init;return t(e._payload)}function v1(e){function t(f,d){if(e){var p=f.deletions;p===null?(f.deletions=[d],f.flags|=16):p.push(d)}}function n(f,d){if(!e)return null;for(;d!==null;)t(f,d),d=d.sibling;return null}function r(f,d){for(f=new Map;d!==null;)d.key!==null?f.set(d.key,d):f.set(d.index,d),d=d.sibling;return f}function i(f,d){return f=Tt(f,d),f.index=0,f.sibling=null,f}function o(f,d,p){return f.index=p,e?(p=f.alternate,p!==null?(p=p.index,p<d?(f.flags|=2,d):p):(f.flags|=2,d)):(f.flags|=1048576,d)}function l(f){return e&&f.alternate===null&&(f.flags|=2),f}function a(f,d,p,v){return d===null||d.tag!==6?(d=tl(p,f.mode,v),d.return=f,d):(d=i(d,p),d.return=f,d)}function s(f,d,p,v){var j=p.type;return j===yn?m(f,d,p.props.children,v,p.key):d!==null&&(d.elementType===j||typeof j=="object"&&j!==null&&j.$$typeof===xt&&iu(j)===d.type)?(v=i(d,p.props),v.ref=nr(f,d,p),v.return=f,v):(v=_i(p.type,p.key,p.props,null,f.mode,v),v.ref=nr(f,d,p),v.return=f,v)}function c(f,d,p,v){return d===null||d.tag!==4||d.stateNode.containerInfo!==p.containerInfo||d.stateNode.implementation!==p.implementation?(d=nl(p,f.mode,v),d.return=f,d):(d=i(d,p.children||[]),d.return=f,d)}function m(f,d,p,v,j){return d===null||d.tag!==7?(d=qt(p,f.mode,v,j),d.return=f,d):(d=i(d,p),d.return=f,d)}function h(f,d,p){if(typeof d=="string"&&d!==""||typeof d=="number")return d=tl(""+d,f.mode,p),d.return=f,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case Jr:return p=_i(d.type,d.key,d.props,null,f.mode,p),p.ref=nr(f,null,d),p.return=f,p;case vn:return d=nl(d,f.mode,p),d.return=f,d;case xt:var v=d._init;return h(f,v(d._payload),p)}if(lr(d)||Zn(d))return d=qt(d,f.mode,p,null),d.return=f,d;ui(f,d)}return null}function g(f,d,p,v){var j=d!==null?d.key:null;if(typeof p=="string"&&p!==""||typeof p=="number")return j!==null?null:a(f,d,""+p,v);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Jr:return p.key===j?s(f,d,p,v):null;case vn:return p.key===j?c(f,d,p,v):null;case xt:return j=p._init,g(f,d,j(p._payload),v)}if(lr(p)||Zn(p))return j!==null?null:m(f,d,p,v,null);ui(f,p)}return null}function S(f,d,p,v,j){if(typeof v=="string"&&v!==""||typeof v=="number")return f=f.get(p)||null,a(d,f,""+v,j);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Jr:return f=f.get(v.key===null?p:v.key)||null,s(d,f,v,j);case vn:return f=f.get(v.key===null?p:v.key)||null,c(d,f,v,j);case xt:var z=v._init;return S(f,d,p,z(v._payload),j)}if(lr(v)||Zn(v))return f=f.get(p)||null,m(d,f,v,j,null);ui(d,v)}return null}function w(f,d,p,v){for(var j=null,z=null,x=d,k=d=0,D=null;x!==null&&k<p.length;k++){x.index>k?(D=x,x=null):D=x.sibling;var L=g(f,x,p[k],v);if(L===null){x===null&&(x=D);break}e&&x&&L.alternate===null&&t(f,x),d=o(L,d,k),z===null?j=L:z.sibling=L,z=L,x=D}if(k===p.length)return n(f,x),b&&Wt(f,k),j;if(x===null){for(;k<p.length;k++)x=h(f,p[k],v),x!==null&&(d=o(x,d,k),z===null?j=x:z.sibling=x,z=x);return b&&Wt(f,k),j}for(x=r(f,x);k<p.length;k++)D=S(x,f,k,p[k],v),D!==null&&(e&&D.alternate!==null&&x.delete(D.key===null?k:D.key),d=o(D,d,k),z===null?j=D:z.sibling=D,z=D);return e&&x.forEach(function(M){return t(f,M)}),b&&Wt(f,k),j}function C(f,d,p,v){var j=Zn(p);if(typeof j!="function")throw Error(E(150));if(p=j.call(p),p==null)throw Error(E(151));for(var z=j=null,x=d,k=d=0,D=null,L=p.next();x!==null&&!L.done;k++,L=p.next()){x.index>k?(D=x,x=null):D=x.sibling;var M=g(f,x,L.value,v);if(M===null){x===null&&(x=D);break}e&&x&&M.alternate===null&&t(f,x),d=o(M,d,k),z===null?j=M:z.sibling=M,z=M,x=D}if(L.done)return n(f,x),b&&Wt(f,k),j;if(x===null){for(;!L.done;k++,L=p.next())L=h(f,L.value,v),L!==null&&(d=o(L,d,k),z===null?j=L:z.sibling=L,z=L);return b&&Wt(f,k),j}for(x=r(f,x);!L.done;k++,L=p.next())L=S(x,f,k,L.value,v),L!==null&&(e&&L.alternate!==null&&x.delete(L.key===null?k:L.key),d=o(L,d,k),z===null?j=L:z.sibling=L,z=L);return e&&x.forEach(function(se){return t(f,se)}),b&&Wt(f,k),j}function I(f,d,p,v){if(typeof p=="object"&&p!==null&&p.type===yn&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case Jr:e:{for(var j=p.key,z=d;z!==null;){if(z.key===j){if(j=p.type,j===yn){if(z.tag===7){n(f,z.sibling),d=i(z,p.props.children),d.return=f,f=d;break e}}else if(z.elementType===j||typeof j=="object"&&j!==null&&j.$$typeof===xt&&iu(j)===z.type){n(f,z.sibling),d=i(z,p.props),d.ref=nr(f,z,p),d.return=f,f=d;break e}n(f,z);break}else t(f,z);z=z.sibling}p.type===yn?(d=qt(p.props.children,f.mode,v,p.key),d.return=f,f=d):(v=_i(p.type,p.key,p.props,null,f.mode,v),v.ref=nr(f,d,p),v.return=f,f=v)}return l(f);case vn:e:{for(z=p.key;d!==null;){if(d.key===z)if(d.tag===4&&d.stateNode.containerInfo===p.containerInfo&&d.stateNode.implementation===p.implementation){n(f,d.sibling),d=i(d,p.children||[]),d.return=f,f=d;break e}else{n(f,d);break}else t(f,d);d=d.sibling}d=nl(p,f.mode,v),d.return=f,f=d}return l(f);case xt:return z=p._init,I(f,d,z(p._payload),v)}if(lr(p))return w(f,d,p,v);if(Zn(p))return C(f,d,p,v);ui(f,p)}return typeof p=="string"&&p!==""||typeof p=="number"?(p=""+p,d!==null&&d.tag===6?(n(f,d.sibling),d=i(d,p),d.return=f,f=d):(n(f,d),d=tl(p,f.mode,v),d.return=f,f=d),l(f)):n(f,d)}return I}var An=v1(!0),y1=v1(!1),bi=Ft(null),Yi=null,En=null,Ua=null;function Wa(){Ua=En=Yi=null}function Ga(e){var t=bi.current;Q(bi),e._currentValue=t}function Ql(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Tn(e,t){Yi=e,Ua=En=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(ke=!0),e.firstContext=null)}function Fe(e){var t=e._currentValue;if(Ua!==e)if(e={context:e,memoizedValue:t,next:null},En===null){if(Yi===null)throw Error(E(308));En=e,Yi.dependencies={lanes:0,firstContext:e}}else En=En.next=e;return t}var Kt=null;function Qa(e){Kt===null?Kt=[e]:Kt.push(e)}function x1(e,t,n,r){var i=t.interleaved;return i===null?(n.next=n,Qa(t)):(n.next=i.next,i.next=n),t.interleaved=n,mt(e,r)}function mt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var wt=!1;function ba(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function w1(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function dt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Lt(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,A&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,mt(e,n)}return i=r.interleaved,i===null?(t.next=t,Qa(r)):(t.next=i.next,i.next=t),r.interleaved=t,mt(e,n)}function ki(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Na(e,n)}}function ou(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var l={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?i=o=l:o=o.next=l,n=n.next}while(n!==null);o===null?i=o=t:o=o.next=t}else i=o=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Ki(e,t,n,r){var i=e.updateQueue;wt=!1;var o=i.firstBaseUpdate,l=i.lastBaseUpdate,a=i.shared.pending;if(a!==null){i.shared.pending=null;var s=a,c=s.next;s.next=null,l===null?o=c:l.next=c,l=s;var m=e.alternate;m!==null&&(m=m.updateQueue,a=m.lastBaseUpdate,a!==l&&(a===null?m.firstBaseUpdate=c:a.next=c,m.lastBaseUpdate=s))}if(o!==null){var h=i.baseState;l=0,m=c=s=null,a=o;do{var g=a.lane,S=a.eventTime;if((r&g)===g){m!==null&&(m=m.next={eventTime:S,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var w=e,C=a;switch(g=t,S=n,C.tag){case 1:if(w=C.payload,typeof w=="function"){h=w.call(S,h,g);break e}h=w;break e;case 3:w.flags=w.flags&-65537|128;case 0:if(w=C.payload,g=typeof w=="function"?w.call(S,h,g):w,g==null)break e;h=X({},h,g);break e;case 2:wt=!0}}a.callback!==null&&a.lane!==0&&(e.flags|=64,g=i.effects,g===null?i.effects=[a]:g.push(a))}else S={eventTime:S,lane:g,tag:a.tag,payload:a.payload,callback:a.callback,next:null},m===null?(c=m=S,s=h):m=m.next=S,l|=g;if(a=a.next,a===null){if(a=i.shared.pending,a===null)break;g=a,a=g.next,g.next=null,i.lastBaseUpdate=g,i.shared.pending=null}}while(!0);if(m===null&&(s=h),i.baseState=s,i.firstBaseUpdate=c,i.lastBaseUpdate=m,t=i.shared.interleaved,t!==null){i=t;do l|=i.lane,i=i.next;while(i!==t)}else o===null&&(i.shared.lanes=0);rn|=l,e.lanes=l,e.memoizedState=h}}function lu(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],i=r.callback;if(i!==null){if(r.callback=null,r=n,typeof i!="function")throw Error(E(191,i));i.call(r)}}}var Yr={},rt=Ft(Yr),Mr=Ft(Yr),Rr=Ft(Yr);function Xt(e){if(e===Yr)throw Error(E(174));return e}function Ya(e,t){switch(U(Rr,t),U(Mr,e),U(rt,Yr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:El(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=El(t,e)}Q(rt),U(rt,t)}function Fn(){Q(rt),Q(Mr),Q(Rr)}function S1(e){Xt(Rr.current);var t=Xt(rt.current),n=El(t,e.type);t!==n&&(U(Mr,e),U(rt,n))}function Ka(e){Mr.current===e&&(Q(rt),Q(Mr))}var Y=Ft(0);function Xi(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ko=[];function Xa(){for(var e=0;e<Ko.length;e++)Ko[e]._workInProgressVersionPrimary=null;Ko.length=0}var Ci=gt.ReactCurrentDispatcher,Xo=gt.ReactCurrentBatchConfig,nn=0,K=null,ne=null,oe=null,Zi=!1,gr=!1,Dr=0,Gf=0;function pe(){throw Error(E(321))}function Za(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Ze(e[n],t[n]))return!1;return!0}function Ja(e,t,n,r,i,o){if(nn=o,K=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Ci.current=e===null||e.memoizedState===null?Kf:Xf,e=n(r,i),gr){o=0;do{if(gr=!1,Dr=0,25<=o)throw Error(E(301));o+=1,oe=ne=null,t.updateQueue=null,Ci.current=Zf,e=n(r,i)}while(gr)}if(Ci.current=Ji,t=ne!==null&&ne.next!==null,nn=0,oe=ne=K=null,Zi=!1,t)throw Error(E(300));return e}function qa(){var e=Dr!==0;return Dr=0,e}function et(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return oe===null?K.memoizedState=oe=e:oe=oe.next=e,oe}function Be(){if(ne===null){var e=K.alternate;e=e!==null?e.memoizedState:null}else e=ne.next;var t=oe===null?K.memoizedState:oe.next;if(t!==null)oe=t,ne=e;else{if(e===null)throw Error(E(310));ne=e,e={memoizedState:ne.memoizedState,baseState:ne.baseState,baseQueue:ne.baseQueue,queue:ne.queue,next:null},oe===null?K.memoizedState=oe=e:oe=oe.next=e}return oe}function Or(e,t){return typeof t=="function"?t(e):t}function Zo(e){var t=Be(),n=t.queue;if(n===null)throw Error(E(311));n.lastRenderedReducer=e;var r=ne,i=r.baseQueue,o=n.pending;if(o!==null){if(i!==null){var l=i.next;i.next=o.next,o.next=l}r.baseQueue=i=o,n.pending=null}if(i!==null){o=i.next,r=r.baseState;var a=l=null,s=null,c=o;do{var m=c.lane;if((nn&m)===m)s!==null&&(s=s.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:e(r,c.action);else{var h={lane:m,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};s===null?(a=s=h,l=r):s=s.next=h,K.lanes|=m,rn|=m}c=c.next}while(c!==null&&c!==o);s===null?l=r:s.next=a,Ze(r,t.memoizedState)||(ke=!0),t.memoizedState=r,t.baseState=l,t.baseQueue=s,n.lastRenderedState=r}if(e=n.interleaved,e!==null){i=e;do o=i.lane,K.lanes|=o,rn|=o,i=i.next;while(i!==e)}else i===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Jo(e){var t=Be(),n=t.queue;if(n===null)throw Error(E(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,o=t.memoizedState;if(i!==null){n.pending=null;var l=i=i.next;do o=e(o,l.action),l=l.next;while(l!==i);Ze(o,t.memoizedState)||(ke=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function k1(){}function C1(e,t){var n=K,r=Be(),i=t(),o=!Ze(r.memoizedState,i);if(o&&(r.memoizedState=i,ke=!0),r=r.queue,es(E1.bind(null,n,r,e),[e]),r.getSnapshot!==t||o||oe!==null&&oe.memoizedState.tag&1){if(n.flags|=2048,Ar(9,z1.bind(null,n,r,i,t),void 0,null),ae===null)throw Error(E(349));nn&30||j1(n,t,i)}return i}function j1(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=K.updateQueue,t===null?(t={lastEffect:null,stores:null},K.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function z1(e,t,n,r){t.value=n,t.getSnapshot=r,$1(t)&&_1(e)}function E1(e,t,n){return n(function(){$1(t)&&_1(e)})}function $1(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Ze(e,n)}catch{return!0}}function _1(e){var t=mt(e,1);t!==null&&Ke(t,e,1,-1)}function au(e){var t=et();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Or,lastRenderedState:e},t.queue=e,e=e.dispatch=Yf.bind(null,K,e),[t.memoizedState,e]}function Ar(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=K.updateQueue,t===null?(t={lastEffect:null,stores:null},K.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function P1(){return Be().memoizedState}function ji(e,t,n,r){var i=et();K.flags|=e,i.memoizedState=Ar(1|t,n,void 0,r===void 0?null:r)}function go(e,t,n,r){var i=Be();r=r===void 0?null:r;var o=void 0;if(ne!==null){var l=ne.memoizedState;if(o=l.destroy,r!==null&&Za(r,l.deps)){i.memoizedState=Ar(t,n,o,r);return}}K.flags|=e,i.memoizedState=Ar(1|t,n,o,r)}function su(e,t){return ji(8390656,8,e,t)}function es(e,t){return go(2048,8,e,t)}function L1(e,t){return go(4,2,e,t)}function I1(e,t){return go(4,4,e,t)}function N1(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function T1(e,t,n){return n=n!=null?n.concat([e]):null,go(4,4,N1.bind(null,t,e),n)}function ts(){}function M1(e,t){var n=Be();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Za(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function R1(e,t){var n=Be();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Za(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function D1(e,t,n){return nn&21?(Ze(n,t)||(n=Hc(),K.lanes|=n,rn|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,ke=!0),e.memoizedState=n)}function Qf(e,t){var n=B;B=n!==0&&4>n?n:4,e(!0);var r=Xo.transition;Xo.transition={};try{e(!1),t()}finally{B=n,Xo.transition=r}}function O1(){return Be().memoizedState}function bf(e,t,n){var r=Nt(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},A1(e))F1(t,n);else if(n=x1(e,t,n,r),n!==null){var i=ye();Ke(n,e,r,i),B1(n,t,r)}}function Yf(e,t,n){var r=Nt(e),i={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(A1(e))F1(t,i);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var l=t.lastRenderedState,a=o(l,n);if(i.hasEagerState=!0,i.eagerState=a,Ze(a,l)){var s=t.interleaved;s===null?(i.next=i,Qa(t)):(i.next=s.next,s.next=i),t.interleaved=i;return}}catch{}finally{}n=x1(e,t,i,r),n!==null&&(i=ye(),Ke(n,e,r,i),B1(n,t,r))}}function A1(e){var t=e.alternate;return e===K||t!==null&&t===K}function F1(e,t){gr=Zi=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function B1(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Na(e,n)}}var Ji={readContext:Fe,useCallback:pe,useContext:pe,useEffect:pe,useImperativeHandle:pe,useInsertionEffect:pe,useLayoutEffect:pe,useMemo:pe,useReducer:pe,useRef:pe,useState:pe,useDebugValue:pe,useDeferredValue:pe,useTransition:pe,useMutableSource:pe,useSyncExternalStore:pe,useId:pe,unstable_isNewReconciler:!1},Kf={readContext:Fe,useCallback:function(e,t){return et().memoizedState=[e,t===void 0?null:t],e},useContext:Fe,useEffect:su,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,ji(4194308,4,N1.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ji(4194308,4,e,t)},useInsertionEffect:function(e,t){return ji(4,2,e,t)},useMemo:function(e,t){var n=et();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=et();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=bf.bind(null,K,e),[r.memoizedState,e]},useRef:function(e){var t=et();return e={current:e},t.memoizedState=e},useState:au,useDebugValue:ts,useDeferredValue:function(e){return et().memoizedState=e},useTransition:function(){var e=au(!1),t=e[0];return e=Qf.bind(null,e[1]),et().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=K,i=et();if(b){if(n===void 0)throw Error(E(407));n=n()}else{if(n=t(),ae===null)throw Error(E(349));nn&30||j1(r,t,n)}i.memoizedState=n;var o={value:n,getSnapshot:t};return i.queue=o,su(E1.bind(null,r,o,e),[e]),r.flags|=2048,Ar(9,z1.bind(null,r,o,n,t),void 0,null),n},useId:function(){var e=et(),t=ae.identifierPrefix;if(b){var n=ct,r=ut;n=(r&~(1<<32-Ye(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Dr++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Gf++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Xf={readContext:Fe,useCallback:M1,useContext:Fe,useEffect:es,useImperativeHandle:T1,useInsertionEffect:L1,useLayoutEffect:I1,useMemo:R1,useReducer:Zo,useRef:P1,useState:function(){return Zo(Or)},useDebugValue:ts,useDeferredValue:function(e){var t=Be();return D1(t,ne.memoizedState,e)},useTransition:function(){var e=Zo(Or)[0],t=Be().memoizedState;return[e,t]},useMutableSource:k1,useSyncExternalStore:C1,useId:O1,unstable_isNewReconciler:!1},Zf={readContext:Fe,useCallback:M1,useContext:Fe,useEffect:es,useImperativeHandle:T1,useInsertionEffect:L1,useLayoutEffect:I1,useMemo:R1,useReducer:Jo,useRef:P1,useState:function(){return Jo(Or)},useDebugValue:ts,useDeferredValue:function(e){var t=Be();return ne===null?t.memoizedState=e:D1(t,ne.memoizedState,e)},useTransition:function(){var e=Jo(Or)[0],t=Be().memoizedState;return[e,t]},useMutableSource:k1,useSyncExternalStore:C1,useId:O1,unstable_isNewReconciler:!1};function We(e,t){if(e&&e.defaultProps){t=X({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function bl(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:X({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var vo={isMounted:function(e){return(e=e._reactInternals)?cn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=ye(),i=Nt(e),o=dt(r,i);o.payload=t,n!=null&&(o.callback=n),t=Lt(e,o,i),t!==null&&(Ke(t,e,i,r),ki(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=ye(),i=Nt(e),o=dt(r,i);o.tag=1,o.payload=t,n!=null&&(o.callback=n),t=Lt(e,o,i),t!==null&&(Ke(t,e,i,r),ki(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=ye(),r=Nt(e),i=dt(n,r);i.tag=2,t!=null&&(i.callback=t),t=Lt(e,i,r),t!==null&&(Ke(t,e,r,n),ki(t,e,r))}};function uu(e,t,n,r,i,o,l){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,l):t.prototype&&t.prototype.isPureReactComponent?!Lr(n,r)||!Lr(i,o):!0}function H1(e,t,n){var r=!1,i=Ot,o=t.contextType;return typeof o=="object"&&o!==null?o=Fe(o):(i=ze(t)?en:ge.current,r=t.contextTypes,o=(r=r!=null)?Dn(e,i):Ot),t=new t(n,o),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=vo,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=o),t}function cu(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&vo.enqueueReplaceState(t,t.state,null)}function Yl(e,t,n,r){var i=e.stateNode;i.props=n,i.state=e.memoizedState,i.refs={},ba(e);var o=t.contextType;typeof o=="object"&&o!==null?i.context=Fe(o):(o=ze(t)?en:ge.current,i.context=Dn(e,o)),i.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(bl(e,t,o,n),i.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(t=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),t!==i.state&&vo.enqueueReplaceState(i,i.state,null),Ki(e,n,i,r),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function Bn(e,t){try{var n="",r=t;do n+=jd(r),r=r.return;while(r);var i=n}catch(o){i=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:t,stack:i,digest:null}}function qo(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Kl(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Jf=typeof WeakMap=="function"?WeakMap:Map;function V1(e,t,n){n=dt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){eo||(eo=!0,oa=r),Kl(e,t)},n}function U1(e,t,n){n=dt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var i=t.value;n.payload=function(){return r(i)},n.callback=function(){Kl(e,t)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){Kl(e,t),typeof r!="function"&&(It===null?It=new Set([this]):It.add(this));var l=t.stack;this.componentDidCatch(t.value,{componentStack:l!==null?l:""})}),n}function du(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Jf;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(i.add(n),e=f2.bind(null,e,t,n),t.then(e,e))}function fu(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function pu(e,t,n,r,i){return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=dt(-1,1),t.tag=2,Lt(n,t,1))),n.lanes|=1),e)}var qf=gt.ReactCurrentOwner,ke=!1;function ve(e,t,n,r){t.child=e===null?y1(t,null,n,r):An(t,e.child,n,r)}function mu(e,t,n,r,i){n=n.render;var o=t.ref;return Tn(t,i),r=Ja(e,t,n,r,o,i),n=qa(),e!==null&&!ke?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,ht(e,t,i)):(b&&n&&Ba(t),t.flags|=1,ve(e,t,r,i),t.child)}function hu(e,t,n,r,i){if(e===null){var o=n.type;return typeof o=="function"&&!us(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=o,W1(e,t,o,r,i)):(e=_i(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!(e.lanes&i)){var l=o.memoizedProps;if(n=n.compare,n=n!==null?n:Lr,n(l,r)&&e.ref===t.ref)return ht(e,t,i)}return t.flags|=1,e=Tt(o,r),e.ref=t.ref,e.return=t,t.child=e}function W1(e,t,n,r,i){if(e!==null){var o=e.memoizedProps;if(Lr(o,r)&&e.ref===t.ref)if(ke=!1,t.pendingProps=r=o,(e.lanes&i)!==0)e.flags&131072&&(ke=!0);else return t.lanes=e.lanes,ht(e,t,i)}return Xl(e,t,n,r,i)}function G1(e,t,n){var r=t.pendingProps,i=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},U(_n,_e),_e|=n;else{if(!(n&1073741824))return e=o!==null?o.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,U(_n,_e),_e|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:n,U(_n,_e),_e|=r}else o!==null?(r=o.baseLanes|n,t.memoizedState=null):r=n,U(_n,_e),_e|=r;return ve(e,t,i,n),t.child}function Q1(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Xl(e,t,n,r,i){var o=ze(n)?en:ge.current;return o=Dn(t,o),Tn(t,i),n=Ja(e,t,n,r,o,i),r=qa(),e!==null&&!ke?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,ht(e,t,i)):(b&&r&&Ba(t),t.flags|=1,ve(e,t,n,i),t.child)}function gu(e,t,n,r,i){if(ze(n)){var o=!0;Wi(t)}else o=!1;if(Tn(t,i),t.stateNode===null)zi(e,t),H1(t,n,r),Yl(t,n,r,i),r=!0;else if(e===null){var l=t.stateNode,a=t.memoizedProps;l.props=a;var s=l.context,c=n.contextType;typeof c=="object"&&c!==null?c=Fe(c):(c=ze(n)?en:ge.current,c=Dn(t,c));var m=n.getDerivedStateFromProps,h=typeof m=="function"||typeof l.getSnapshotBeforeUpdate=="function";h||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(a!==r||s!==c)&&cu(t,l,r,c),wt=!1;var g=t.memoizedState;l.state=g,Ki(t,r,l,i),s=t.memoizedState,a!==r||g!==s||je.current||wt?(typeof m=="function"&&(bl(t,n,m,r),s=t.memoizedState),(a=wt||uu(t,n,a,r,g,s,c))?(h||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=s),l.props=r,l.state=s,l.context=c,r=a):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{l=t.stateNode,w1(e,t),a=t.memoizedProps,c=t.type===t.elementType?a:We(t.type,a),l.props=c,h=t.pendingProps,g=l.context,s=n.contextType,typeof s=="object"&&s!==null?s=Fe(s):(s=ze(n)?en:ge.current,s=Dn(t,s));var S=n.getDerivedStateFromProps;(m=typeof S=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(a!==h||g!==s)&&cu(t,l,r,s),wt=!1,g=t.memoizedState,l.state=g,Ki(t,r,l,i);var w=t.memoizedState;a!==h||g!==w||je.current||wt?(typeof S=="function"&&(bl(t,n,S,r),w=t.memoizedState),(c=wt||uu(t,n,c,r,g,w,s)||!1)?(m||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(r,w,s),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(r,w,s)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||a===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=w),l.props=r,l.state=w,l.context=s,r=c):(typeof l.componentDidUpdate!="function"||a===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),r=!1)}return Zl(e,t,n,r,o,i)}function Zl(e,t,n,r,i,o){Q1(e,t);var l=(t.flags&128)!==0;if(!r&&!l)return i&&tu(t,n,!1),ht(e,t,o);r=t.stateNode,qf.current=t;var a=l&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&l?(t.child=An(t,e.child,null,o),t.child=An(t,null,a,o)):ve(e,t,a,o),t.memoizedState=r.state,i&&tu(t,n,!0),t.child}function b1(e){var t=e.stateNode;t.pendingContext?eu(e,t.pendingContext,t.pendingContext!==t.context):t.context&&eu(e,t.context,!1),Ya(e,t.containerInfo)}function vu(e,t,n,r,i){return On(),Va(i),t.flags|=256,ve(e,t,n,r),t.child}var Jl={dehydrated:null,treeContext:null,retryLane:0};function ql(e){return{baseLanes:e,cachePool:null,transitions:null}}function Y1(e,t,n){var r=t.pendingProps,i=Y.current,o=!1,l=(t.flags&128)!==0,a;if((a=l)||(a=e!==null&&e.memoizedState===null?!1:(i&2)!==0),a?(o=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),U(Y,i&1),e===null)return Gl(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(l=r.children,e=r.fallback,o?(r=t.mode,o=t.child,l={mode:"hidden",children:l},!(r&1)&&o!==null?(o.childLanes=0,o.pendingProps=l):o=wo(l,r,0,null),e=qt(e,r,n,null),o.return=t,e.return=t,o.sibling=e,t.child=o,t.child.memoizedState=ql(n),t.memoizedState=Jl,e):ns(t,l));if(i=e.memoizedState,i!==null&&(a=i.dehydrated,a!==null))return e2(e,t,l,r,a,i,n);if(o){o=r.fallback,l=t.mode,i=e.child,a=i.sibling;var s={mode:"hidden",children:r.children};return!(l&1)&&t.child!==i?(r=t.child,r.childLanes=0,r.pendingProps=s,t.deletions=null):(r=Tt(i,s),r.subtreeFlags=i.subtreeFlags&14680064),a!==null?o=Tt(a,o):(o=qt(o,l,n,null),o.flags|=2),o.return=t,r.return=t,r.sibling=o,t.child=r,r=o,o=t.child,l=e.child.memoizedState,l=l===null?ql(n):{baseLanes:l.baseLanes|n,cachePool:null,transitions:l.transitions},o.memoizedState=l,o.childLanes=e.childLanes&~n,t.memoizedState=Jl,r}return o=e.child,e=o.sibling,r=Tt(o,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function ns(e,t){return t=wo({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function ci(e,t,n,r){return r!==null&&Va(r),An(t,e.child,null,n),e=ns(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function e2(e,t,n,r,i,o,l){if(n)return t.flags&256?(t.flags&=-257,r=qo(Error(E(422))),ci(e,t,l,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(o=r.fallback,i=t.mode,r=wo({mode:"visible",children:r.children},i,0,null),o=qt(o,i,l,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,t.mode&1&&An(t,e.child,null,l),t.child.memoizedState=ql(l),t.memoizedState=Jl,o);if(!(t.mode&1))return ci(e,t,l,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var a=r.dgst;return r=a,o=Error(E(419)),r=qo(o,r,void 0),ci(e,t,l,r)}if(a=(l&e.childLanes)!==0,ke||a){if(r=ae,r!==null){switch(l&-l){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(r.suspendedLanes|l)?0:i,i!==0&&i!==o.retryLane&&(o.retryLane=i,mt(e,i),Ke(r,e,i,-1))}return ss(),r=qo(Error(E(421))),ci(e,t,l,r)}return i.data==="$?"?(t.flags|=128,t.child=e.child,t=p2.bind(null,e),i._reactRetry=t,null):(e=o.treeContext,Pe=Pt(i.nextSibling),Le=t,b=!0,be=null,e!==null&&(Re[De++]=ut,Re[De++]=ct,Re[De++]=tn,ut=e.id,ct=e.overflow,tn=t),t=ns(t,r.children),t.flags|=4096,t)}function yu(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Ql(e.return,t,n)}function el(e,t,n,r,i){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i)}function K1(e,t,n){var r=t.pendingProps,i=r.revealOrder,o=r.tail;if(ve(e,t,r.children,n),r=Y.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&yu(e,n,t);else if(e.tag===19)yu(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(U(Y,r),!(t.mode&1))t.memoizedState=null;else switch(i){case"forwards":for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&Xi(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),el(t,!1,i,n,o);break;case"backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Xi(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}el(t,!0,n,null,o);break;case"together":el(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function zi(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function ht(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),rn|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(E(153));if(t.child!==null){for(e=t.child,n=Tt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Tt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function t2(e,t,n){switch(t.tag){case 3:b1(t),On();break;case 5:S1(t);break;case 1:ze(t.type)&&Wi(t);break;case 4:Ya(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,i=t.memoizedProps.value;U(bi,r._currentValue),r._currentValue=i;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(U(Y,Y.current&1),t.flags|=128,null):n&t.child.childLanes?Y1(e,t,n):(U(Y,Y.current&1),e=ht(e,t,n),e!==null?e.sibling:null);U(Y,Y.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return K1(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),U(Y,Y.current),r)break;return null;case 22:case 23:return t.lanes=0,G1(e,t,n)}return ht(e,t,n)}var X1,ea,Z1,J1;X1=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};ea=function(){};Z1=function(e,t,n,r){var i=e.memoizedProps;if(i!==r){e=t.stateNode,Xt(rt.current);var o=null;switch(n){case"input":i=kl(e,i),r=kl(e,r),o=[];break;case"select":i=X({},i,{value:void 0}),r=X({},r,{value:void 0}),o=[];break;case"textarea":i=zl(e,i),r=zl(e,r),o=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Vi)}$l(n,r);var l;n=null;for(c in i)if(!r.hasOwnProperty(c)&&i.hasOwnProperty(c)&&i[c]!=null)if(c==="style"){var a=i[c];for(l in a)a.hasOwnProperty(l)&&(n||(n={}),n[l]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Cr.hasOwnProperty(c)?o||(o=[]):(o=o||[]).push(c,null));for(c in r){var s=r[c];if(a=i!=null?i[c]:void 0,r.hasOwnProperty(c)&&s!==a&&(s!=null||a!=null))if(c==="style")if(a){for(l in a)!a.hasOwnProperty(l)||s&&s.hasOwnProperty(l)||(n||(n={}),n[l]="");for(l in s)s.hasOwnProperty(l)&&a[l]!==s[l]&&(n||(n={}),n[l]=s[l])}else n||(o||(o=[]),o.push(c,n)),n=s;else c==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,a=a?a.__html:void 0,s!=null&&a!==s&&(o=o||[]).push(c,s)):c==="children"?typeof s!="string"&&typeof s!="number"||(o=o||[]).push(c,""+s):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Cr.hasOwnProperty(c)?(s!=null&&c==="onScroll"&&W("scroll",e),o||a===s||(o=[])):(o=o||[]).push(c,s))}n&&(o=o||[]).push("style",n);var c=o;(t.updateQueue=c)&&(t.flags|=4)}};J1=function(e,t,n,r){n!==r&&(t.flags|=4)};function rr(e,t){if(!b)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function me(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function n2(e,t,n){var r=t.pendingProps;switch(Ha(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return me(t),null;case 1:return ze(t.type)&&Ui(),me(t),null;case 3:return r=t.stateNode,Fn(),Q(je),Q(ge),Xa(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(si(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,be!==null&&(sa(be),be=null))),ea(e,t),me(t),null;case 5:Ka(t);var i=Xt(Rr.current);if(n=t.type,e!==null&&t.stateNode!=null)Z1(e,t,n,r,i),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(E(166));return me(t),null}if(e=Xt(rt.current),si(t)){r=t.stateNode,n=t.type;var o=t.memoizedProps;switch(r[tt]=t,r[Tr]=o,e=(t.mode&1)!==0,n){case"dialog":W("cancel",r),W("close",r);break;case"iframe":case"object":case"embed":W("load",r);break;case"video":case"audio":for(i=0;i<sr.length;i++)W(sr[i],r);break;case"source":W("error",r);break;case"img":case"image":case"link":W("error",r),W("load",r);break;case"details":W("toggle",r);break;case"input":$s(r,o),W("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},W("invalid",r);break;case"textarea":Ps(r,o),W("invalid",r)}$l(n,o),i=null;for(var l in o)if(o.hasOwnProperty(l)){var a=o[l];l==="children"?typeof a=="string"?r.textContent!==a&&(o.suppressHydrationWarning!==!0&&ai(r.textContent,a,e),i=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(o.suppressHydrationWarning!==!0&&ai(r.textContent,a,e),i=["children",""+a]):Cr.hasOwnProperty(l)&&a!=null&&l==="onScroll"&&W("scroll",r)}switch(n){case"input":qr(r),_s(r,o,!0);break;case"textarea":qr(r),Ls(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=Vi)}r=i,t.updateQueue=r,r!==null&&(t.flags|=4)}else{l=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Ec(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=l.createElement(n,{is:r.is}):(e=l.createElement(n),n==="select"&&(l=e,r.multiple?l.multiple=!0:r.size&&(l.size=r.size))):e=l.createElementNS(e,n),e[tt]=t,e[Tr]=r,X1(e,t,!1,!1),t.stateNode=e;e:{switch(l=_l(n,r),n){case"dialog":W("cancel",e),W("close",e),i=r;break;case"iframe":case"object":case"embed":W("load",e),i=r;break;case"video":case"audio":for(i=0;i<sr.length;i++)W(sr[i],e);i=r;break;case"source":W("error",e),i=r;break;case"img":case"image":case"link":W("error",e),W("load",e),i=r;break;case"details":W("toggle",e),i=r;break;case"input":$s(e,r),i=kl(e,r),W("invalid",e);break;case"option":i=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},i=X({},r,{value:void 0}),W("invalid",e);break;case"textarea":Ps(e,r),i=zl(e,r),W("invalid",e);break;default:i=r}$l(n,i),a=i;for(o in a)if(a.hasOwnProperty(o)){var s=a[o];o==="style"?Pc(e,s):o==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&$c(e,s)):o==="children"?typeof s=="string"?(n!=="textarea"||s!=="")&&jr(e,s):typeof s=="number"&&jr(e,""+s):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(Cr.hasOwnProperty(o)?s!=null&&o==="onScroll"&&W("scroll",e):s!=null&&Ea(e,o,s,l))}switch(n){case"input":qr(e),_s(e,r,!1);break;case"textarea":qr(e),Ls(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Dt(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?Pn(e,!!r.multiple,o,!1):r.defaultValue!=null&&Pn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=Vi)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return me(t),null;case 6:if(e&&t.stateNode!=null)J1(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(E(166));if(n=Xt(Rr.current),Xt(rt.current),si(t)){if(r=t.stateNode,n=t.memoizedProps,r[tt]=t,(o=r.nodeValue!==n)&&(e=Le,e!==null))switch(e.tag){case 3:ai(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&ai(r.nodeValue,n,(e.mode&1)!==0)}o&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[tt]=t,t.stateNode=r}return me(t),null;case 13:if(Q(Y),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(b&&Pe!==null&&t.mode&1&&!(t.flags&128))g1(),On(),t.flags|=98560,o=!1;else if(o=si(t),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(E(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(E(317));o[tt]=t}else On(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;me(t),o=!1}else be!==null&&(sa(be),be=null),o=!0;if(!o)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||Y.current&1?ie===0&&(ie=3):ss())),t.updateQueue!==null&&(t.flags|=4),me(t),null);case 4:return Fn(),ea(e,t),e===null&&Ir(t.stateNode.containerInfo),me(t),null;case 10:return Ga(t.type._context),me(t),null;case 17:return ze(t.type)&&Ui(),me(t),null;case 19:if(Q(Y),o=t.memoizedState,o===null)return me(t),null;if(r=(t.flags&128)!==0,l=o.rendering,l===null)if(r)rr(o,!1);else{if(ie!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(l=Xi(e),l!==null){for(t.flags|=128,rr(o,!1),r=l.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)o=n,e=r,o.flags&=14680066,l=o.alternate,l===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=l.childLanes,o.lanes=l.lanes,o.child=l.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=l.memoizedProps,o.memoizedState=l.memoizedState,o.updateQueue=l.updateQueue,o.type=l.type,e=l.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return U(Y,Y.current&1|2),t.child}e=e.sibling}o.tail!==null&&J()>Hn&&(t.flags|=128,r=!0,rr(o,!1),t.lanes=4194304)}else{if(!r)if(e=Xi(l),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),rr(o,!0),o.tail===null&&o.tailMode==="hidden"&&!l.alternate&&!b)return me(t),null}else 2*J()-o.renderingStartTime>Hn&&n!==1073741824&&(t.flags|=128,r=!0,rr(o,!1),t.lanes=4194304);o.isBackwards?(l.sibling=t.child,t.child=l):(n=o.last,n!==null?n.sibling=l:t.child=l,o.last=l)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=J(),t.sibling=null,n=Y.current,U(Y,r?n&1|2:n&1),t):(me(t),null);case 22:case 23:return as(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?_e&1073741824&&(me(t),t.subtreeFlags&6&&(t.flags|=8192)):me(t),null;case 24:return null;case 25:return null}throw Error(E(156,t.tag))}function r2(e,t){switch(Ha(t),t.tag){case 1:return ze(t.type)&&Ui(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Fn(),Q(je),Q(ge),Xa(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Ka(t),null;case 13:if(Q(Y),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(E(340));On()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Q(Y),null;case 4:return Fn(),null;case 10:return Ga(t.type._context),null;case 22:case 23:return as(),null;case 24:return null;default:return null}}var di=!1,he=!1,i2=typeof WeakSet=="function"?WeakSet:Set,_=null;function $n(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Z(e,t,r)}else n.current=null}function ta(e,t,n){try{n()}catch(r){Z(e,t,r)}}var xu=!1;function o2(e,t){if(Al=Fi,e=r1(),Fa(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var i=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var l=0,a=-1,s=-1,c=0,m=0,h=e,g=null;t:for(;;){for(var S;h!==n||i!==0&&h.nodeType!==3||(a=l+i),h!==o||r!==0&&h.nodeType!==3||(s=l+r),h.nodeType===3&&(l+=h.nodeValue.length),(S=h.firstChild)!==null;)g=h,h=S;for(;;){if(h===e)break t;if(g===n&&++c===i&&(a=l),g===o&&++m===r&&(s=l),(S=h.nextSibling)!==null)break;h=g,g=h.parentNode}h=S}n=a===-1||s===-1?null:{start:a,end:s}}else n=null}n=n||{start:0,end:0}}else n=null;for(Fl={focusedElem:e,selectionRange:n},Fi=!1,_=t;_!==null;)if(t=_,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,_=e;else for(;_!==null;){t=_;try{var w=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(w!==null){var C=w.memoizedProps,I=w.memoizedState,f=t.stateNode,d=f.getSnapshotBeforeUpdate(t.elementType===t.type?C:We(t.type,C),I);f.__reactInternalSnapshotBeforeUpdate=d}break;case 3:var p=t.stateNode.containerInfo;p.nodeType===1?p.textContent="":p.nodeType===9&&p.documentElement&&p.removeChild(p.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(E(163))}}catch(v){Z(t,t.return,v)}if(e=t.sibling,e!==null){e.return=t.return,_=e;break}_=t.return}return w=xu,xu=!1,w}function vr(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&e)===e){var o=i.destroy;i.destroy=void 0,o!==void 0&&ta(t,n,o)}i=i.next}while(i!==r)}}function yo(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function na(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function q1(e){var t=e.alternate;t!==null&&(e.alternate=null,q1(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[tt],delete t[Tr],delete t[Vl],delete t[Hf],delete t[Vf])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function e0(e){return e.tag===5||e.tag===3||e.tag===4}function wu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||e0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ra(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Vi));else if(r!==4&&(e=e.child,e!==null))for(ra(e,t,n),e=e.sibling;e!==null;)ra(e,t,n),e=e.sibling}function ia(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(ia(e,t,n),e=e.sibling;e!==null;)ia(e,t,n),e=e.sibling}var ue=null,Ge=!1;function vt(e,t,n){for(n=n.child;n!==null;)t0(e,t,n),n=n.sibling}function t0(e,t,n){if(nt&&typeof nt.onCommitFiberUnmount=="function")try{nt.onCommitFiberUnmount(uo,n)}catch{}switch(n.tag){case 5:he||$n(n,t);case 6:var r=ue,i=Ge;ue=null,vt(e,t,n),ue=r,Ge=i,ue!==null&&(Ge?(e=ue,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):ue.removeChild(n.stateNode));break;case 18:ue!==null&&(Ge?(e=ue,n=n.stateNode,e.nodeType===8?bo(e.parentNode,n):e.nodeType===1&&bo(e,n),_r(e)):bo(ue,n.stateNode));break;case 4:r=ue,i=Ge,ue=n.stateNode.containerInfo,Ge=!0,vt(e,t,n),ue=r,Ge=i;break;case 0:case 11:case 14:case 15:if(!he&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var o=i,l=o.destroy;o=o.tag,l!==void 0&&(o&2||o&4)&&ta(n,t,l),i=i.next}while(i!==r)}vt(e,t,n);break;case 1:if(!he&&($n(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(a){Z(n,t,a)}vt(e,t,n);break;case 21:vt(e,t,n);break;case 22:n.mode&1?(he=(r=he)||n.memoizedState!==null,vt(e,t,n),he=r):vt(e,t,n);break;default:vt(e,t,n)}}function Su(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new i2),t.forEach(function(r){var i=m2.bind(null,e,r);n.has(r)||(n.add(r),r.then(i,i))})}}function Ue(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];try{var o=e,l=t,a=l;e:for(;a!==null;){switch(a.tag){case 5:ue=a.stateNode,Ge=!1;break e;case 3:ue=a.stateNode.containerInfo,Ge=!0;break e;case 4:ue=a.stateNode.containerInfo,Ge=!0;break e}a=a.return}if(ue===null)throw Error(E(160));t0(o,l,i),ue=null,Ge=!1;var s=i.alternate;s!==null&&(s.return=null),i.return=null}catch(c){Z(i,t,c)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)n0(t,e),t=t.sibling}function n0(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Ue(t,e),qe(e),r&4){try{vr(3,e,e.return),yo(3,e)}catch(C){Z(e,e.return,C)}try{vr(5,e,e.return)}catch(C){Z(e,e.return,C)}}break;case 1:Ue(t,e),qe(e),r&512&&n!==null&&$n(n,n.return);break;case 5:if(Ue(t,e),qe(e),r&512&&n!==null&&$n(n,n.return),e.flags&32){var i=e.stateNode;try{jr(i,"")}catch(C){Z(e,e.return,C)}}if(r&4&&(i=e.stateNode,i!=null)){var o=e.memoizedProps,l=n!==null?n.memoizedProps:o,a=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{a==="input"&&o.type==="radio"&&o.name!=null&&jc(i,o),_l(a,l);var c=_l(a,o);for(l=0;l<s.length;l+=2){var m=s[l],h=s[l+1];m==="style"?Pc(i,h):m==="dangerouslySetInnerHTML"?$c(i,h):m==="children"?jr(i,h):Ea(i,m,h,c)}switch(a){case"input":Cl(i,o);break;case"textarea":zc(i,o);break;case"select":var g=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!o.multiple;var S=o.value;S!=null?Pn(i,!!o.multiple,S,!1):g!==!!o.multiple&&(o.defaultValue!=null?Pn(i,!!o.multiple,o.defaultValue,!0):Pn(i,!!o.multiple,o.multiple?[]:"",!1))}i[Tr]=o}catch(C){Z(e,e.return,C)}}break;case 6:if(Ue(t,e),qe(e),r&4){if(e.stateNode===null)throw Error(E(162));i=e.stateNode,o=e.memoizedProps;try{i.nodeValue=o}catch(C){Z(e,e.return,C)}}break;case 3:if(Ue(t,e),qe(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{_r(t.containerInfo)}catch(C){Z(e,e.return,C)}break;case 4:Ue(t,e),qe(e);break;case 13:Ue(t,e),qe(e),i=e.child,i.flags&8192&&(o=i.memoizedState!==null,i.stateNode.isHidden=o,!o||i.alternate!==null&&i.alternate.memoizedState!==null||(os=J())),r&4&&Su(e);break;case 22:if(m=n!==null&&n.memoizedState!==null,e.mode&1?(he=(c=he)||m,Ue(t,e),he=c):Ue(t,e),qe(e),r&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!m&&e.mode&1)for(_=e,m=e.child;m!==null;){for(h=_=m;_!==null;){switch(g=_,S=g.child,g.tag){case 0:case 11:case 14:case 15:vr(4,g,g.return);break;case 1:$n(g,g.return);var w=g.stateNode;if(typeof w.componentWillUnmount=="function"){r=g,n=g.return;try{t=r,w.props=t.memoizedProps,w.state=t.memoizedState,w.componentWillUnmount()}catch(C){Z(r,n,C)}}break;case 5:$n(g,g.return);break;case 22:if(g.memoizedState!==null){Cu(h);continue}}S!==null?(S.return=g,_=S):Cu(h)}m=m.sibling}e:for(m=null,h=e;;){if(h.tag===5){if(m===null){m=h;try{i=h.stateNode,c?(o=i.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(a=h.stateNode,s=h.memoizedProps.style,l=s!=null&&s.hasOwnProperty("display")?s.display:null,a.style.display=_c("display",l))}catch(C){Z(e,e.return,C)}}}else if(h.tag===6){if(m===null)try{h.stateNode.nodeValue=c?"":h.memoizedProps}catch(C){Z(e,e.return,C)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===e)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===e)break e;for(;h.sibling===null;){if(h.return===null||h.return===e)break e;m===h&&(m=null),h=h.return}m===h&&(m=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Ue(t,e),qe(e),r&4&&Su(e);break;case 21:break;default:Ue(t,e),qe(e)}}function qe(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(e0(n)){var r=n;break e}n=n.return}throw Error(E(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(jr(i,""),r.flags&=-33);var o=wu(e);ia(e,o,i);break;case 3:case 4:var l=r.stateNode.containerInfo,a=wu(e);ra(e,a,l);break;default:throw Error(E(161))}}catch(s){Z(e,e.return,s)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function l2(e,t,n){_=e,r0(e)}function r0(e,t,n){for(var r=(e.mode&1)!==0;_!==null;){var i=_,o=i.child;if(i.tag===22&&r){var l=i.memoizedState!==null||di;if(!l){var a=i.alternate,s=a!==null&&a.memoizedState!==null||he;a=di;var c=he;if(di=l,(he=s)&&!c)for(_=i;_!==null;)l=_,s=l.child,l.tag===22&&l.memoizedState!==null?ju(i):s!==null?(s.return=l,_=s):ju(i);for(;o!==null;)_=o,r0(o),o=o.sibling;_=i,di=a,he=c}ku(e)}else i.subtreeFlags&8772&&o!==null?(o.return=i,_=o):ku(e)}}function ku(e){for(;_!==null;){var t=_;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:he||yo(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!he)if(n===null)r.componentDidMount();else{var i=t.elementType===t.type?n.memoizedProps:We(t.type,n.memoizedProps);r.componentDidUpdate(i,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;o!==null&&lu(t,o,r);break;case 3:var l=t.updateQueue;if(l!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}lu(t,l,n)}break;case 5:var a=t.stateNode;if(n===null&&t.flags&4){n=a;var s=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&n.focus();break;case"img":s.src&&(n.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var c=t.alternate;if(c!==null){var m=c.memoizedState;if(m!==null){var h=m.dehydrated;h!==null&&_r(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(E(163))}he||t.flags&512&&na(t)}catch(g){Z(t,t.return,g)}}if(t===e){_=null;break}if(n=t.sibling,n!==null){n.return=t.return,_=n;break}_=t.return}}function Cu(e){for(;_!==null;){var t=_;if(t===e){_=null;break}var n=t.sibling;if(n!==null){n.return=t.return,_=n;break}_=t.return}}function ju(e){for(;_!==null;){var t=_;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{yo(4,t)}catch(s){Z(t,n,s)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var i=t.return;try{r.componentDidMount()}catch(s){Z(t,i,s)}}var o=t.return;try{na(t)}catch(s){Z(t,o,s)}break;case 5:var l=t.return;try{na(t)}catch(s){Z(t,l,s)}}}catch(s){Z(t,t.return,s)}if(t===e){_=null;break}var a=t.sibling;if(a!==null){a.return=t.return,_=a;break}_=t.return}}var a2=Math.ceil,qi=gt.ReactCurrentDispatcher,rs=gt.ReactCurrentOwner,Ae=gt.ReactCurrentBatchConfig,A=0,ae=null,te=null,ce=0,_e=0,_n=Ft(0),ie=0,Fr=null,rn=0,xo=0,is=0,yr=null,Se=null,os=0,Hn=1/0,ot=null,eo=!1,oa=null,It=null,fi=!1,jt=null,to=0,xr=0,la=null,Ei=-1,$i=0;function ye(){return A&6?J():Ei!==-1?Ei:Ei=J()}function Nt(e){return e.mode&1?A&2&&ce!==0?ce&-ce:Wf.transition!==null?($i===0&&($i=Hc()),$i):(e=B,e!==0||(e=window.event,e=e===void 0?16:Yc(e.type)),e):1}function Ke(e,t,n,r){if(50<xr)throw xr=0,la=null,Error(E(185));Gr(e,n,r),(!(A&2)||e!==ae)&&(e===ae&&(!(A&2)&&(xo|=n),ie===4&&kt(e,ce)),Ee(e,r),n===1&&A===0&&!(t.mode&1)&&(Hn=J()+500,ho&&Bt()))}function Ee(e,t){var n=e.callbackNode;Ud(e,t);var r=Ai(e,e===ae?ce:0);if(r===0)n!==null&&Ts(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Ts(n),t===1)e.tag===0?Uf(zu.bind(null,e)):p1(zu.bind(null,e)),Ff(function(){!(A&6)&&Bt()}),n=null;else{switch(Vc(r)){case 1:n=Ia;break;case 4:n=Fc;break;case 16:n=Oi;break;case 536870912:n=Bc;break;default:n=Oi}n=d0(n,i0.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function i0(e,t){if(Ei=-1,$i=0,A&6)throw Error(E(327));var n=e.callbackNode;if(Mn()&&e.callbackNode!==n)return null;var r=Ai(e,e===ae?ce:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=no(e,r);else{t=r;var i=A;A|=2;var o=l0();(ae!==e||ce!==t)&&(ot=null,Hn=J()+500,Jt(e,t));do try{c2();break}catch(a){o0(e,a)}while(!0);Wa(),qi.current=o,A=i,te!==null?t=0:(ae=null,ce=0,t=ie)}if(t!==0){if(t===2&&(i=Tl(e),i!==0&&(r=i,t=aa(e,i))),t===1)throw n=Fr,Jt(e,0),kt(e,r),Ee(e,J()),n;if(t===6)kt(e,r);else{if(i=e.current.alternate,!(r&30)&&!s2(i)&&(t=no(e,r),t===2&&(o=Tl(e),o!==0&&(r=o,t=aa(e,o))),t===1))throw n=Fr,Jt(e,0),kt(e,r),Ee(e,J()),n;switch(e.finishedWork=i,e.finishedLanes=r,t){case 0:case 1:throw Error(E(345));case 2:Gt(e,Se,ot);break;case 3:if(kt(e,r),(r&130023424)===r&&(t=os+500-J(),10<t)){if(Ai(e,0)!==0)break;if(i=e.suspendedLanes,(i&r)!==r){ye(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=Hl(Gt.bind(null,e,Se,ot),t);break}Gt(e,Se,ot);break;case 4:if(kt(e,r),(r&4194240)===r)break;for(t=e.eventTimes,i=-1;0<r;){var l=31-Ye(r);o=1<<l,l=t[l],l>i&&(i=l),r&=~o}if(r=i,r=J()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*a2(r/1960))-r,10<r){e.timeoutHandle=Hl(Gt.bind(null,e,Se,ot),r);break}Gt(e,Se,ot);break;case 5:Gt(e,Se,ot);break;default:throw Error(E(329))}}}return Ee(e,J()),e.callbackNode===n?i0.bind(null,e):null}function aa(e,t){var n=yr;return e.current.memoizedState.isDehydrated&&(Jt(e,t).flags|=256),e=no(e,t),e!==2&&(t=Se,Se=n,t!==null&&sa(t)),e}function sa(e){Se===null?Se=e:Se.push.apply(Se,e)}function s2(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var i=n[r],o=i.getSnapshot;i=i.value;try{if(!Ze(o(),i))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function kt(e,t){for(t&=~is,t&=~xo,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Ye(t),r=1<<n;e[n]=-1,t&=~r}}function zu(e){if(A&6)throw Error(E(327));Mn();var t=Ai(e,0);if(!(t&1))return Ee(e,J()),null;var n=no(e,t);if(e.tag!==0&&n===2){var r=Tl(e);r!==0&&(t=r,n=aa(e,r))}if(n===1)throw n=Fr,Jt(e,0),kt(e,t),Ee(e,J()),n;if(n===6)throw Error(E(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Gt(e,Se,ot),Ee(e,J()),null}function ls(e,t){var n=A;A|=1;try{return e(t)}finally{A=n,A===0&&(Hn=J()+500,ho&&Bt())}}function on(e){jt!==null&&jt.tag===0&&!(A&6)&&Mn();var t=A;A|=1;var n=Ae.transition,r=B;try{if(Ae.transition=null,B=1,e)return e()}finally{B=r,Ae.transition=n,A=t,!(A&6)&&Bt()}}function as(){_e=_n.current,Q(_n)}function Jt(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Af(n)),te!==null)for(n=te.return;n!==null;){var r=n;switch(Ha(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Ui();break;case 3:Fn(),Q(je),Q(ge),Xa();break;case 5:Ka(r);break;case 4:Fn();break;case 13:Q(Y);break;case 19:Q(Y);break;case 10:Ga(r.type._context);break;case 22:case 23:as()}n=n.return}if(ae=e,te=e=Tt(e.current,null),ce=_e=t,ie=0,Fr=null,is=xo=rn=0,Se=yr=null,Kt!==null){for(t=0;t<Kt.length;t++)if(n=Kt[t],r=n.interleaved,r!==null){n.interleaved=null;var i=r.next,o=n.pending;if(o!==null){var l=o.next;o.next=i,r.next=l}n.pending=r}Kt=null}return e}function o0(e,t){do{var n=te;try{if(Wa(),Ci.current=Ji,Zi){for(var r=K.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}Zi=!1}if(nn=0,oe=ne=K=null,gr=!1,Dr=0,rs.current=null,n===null||n.return===null){ie=1,Fr=t,te=null;break}e:{var o=e,l=n.return,a=n,s=t;if(t=ce,a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var c=s,m=a,h=m.tag;if(!(m.mode&1)&&(h===0||h===11||h===15)){var g=m.alternate;g?(m.updateQueue=g.updateQueue,m.memoizedState=g.memoizedState,m.lanes=g.lanes):(m.updateQueue=null,m.memoizedState=null)}var S=fu(l);if(S!==null){S.flags&=-257,pu(S,l,a,o,t),S.mode&1&&du(o,c,t),t=S,s=c;var w=t.updateQueue;if(w===null){var C=new Set;C.add(s),t.updateQueue=C}else w.add(s);break e}else{if(!(t&1)){du(o,c,t),ss();break e}s=Error(E(426))}}else if(b&&a.mode&1){var I=fu(l);if(I!==null){!(I.flags&65536)&&(I.flags|=256),pu(I,l,a,o,t),Va(Bn(s,a));break e}}o=s=Bn(s,a),ie!==4&&(ie=2),yr===null?yr=[o]:yr.push(o),o=l;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var f=V1(o,s,t);ou(o,f);break e;case 1:a=s;var d=o.type,p=o.stateNode;if(!(o.flags&128)&&(typeof d.getDerivedStateFromError=="function"||p!==null&&typeof p.componentDidCatch=="function"&&(It===null||!It.has(p)))){o.flags|=65536,t&=-t,o.lanes|=t;var v=U1(o,a,t);ou(o,v);break e}}o=o.return}while(o!==null)}s0(n)}catch(j){t=j,te===n&&n!==null&&(te=n=n.return);continue}break}while(!0)}function l0(){var e=qi.current;return qi.current=Ji,e===null?Ji:e}function ss(){(ie===0||ie===3||ie===2)&&(ie=4),ae===null||!(rn&268435455)&&!(xo&268435455)||kt(ae,ce)}function no(e,t){var n=A;A|=2;var r=l0();(ae!==e||ce!==t)&&(ot=null,Jt(e,t));do try{u2();break}catch(i){o0(e,i)}while(!0);if(Wa(),A=n,qi.current=r,te!==null)throw Error(E(261));return ae=null,ce=0,ie}function u2(){for(;te!==null;)a0(te)}function c2(){for(;te!==null&&!Md();)a0(te)}function a0(e){var t=c0(e.alternate,e,_e);e.memoizedProps=e.pendingProps,t===null?s0(e):te=t,rs.current=null}function s0(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=r2(n,t),n!==null){n.flags&=32767,te=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ie=6,te=null;return}}else if(n=n2(n,t,_e),n!==null){te=n;return}if(t=t.sibling,t!==null){te=t;return}te=t=e}while(t!==null);ie===0&&(ie=5)}function Gt(e,t,n){var r=B,i=Ae.transition;try{Ae.transition=null,B=1,d2(e,t,n,r)}finally{Ae.transition=i,B=r}return null}function d2(e,t,n,r){do Mn();while(jt!==null);if(A&6)throw Error(E(327));n=e.finishedWork;var i=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(E(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(Wd(e,o),e===ae&&(te=ae=null,ce=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||fi||(fi=!0,d0(Oi,function(){return Mn(),null})),o=(n.flags&15990)!==0,n.subtreeFlags&15990||o){o=Ae.transition,Ae.transition=null;var l=B;B=1;var a=A;A|=4,rs.current=null,o2(e,n),n0(n,e),If(Fl),Fi=!!Al,Fl=Al=null,e.current=n,l2(n),Rd(),A=a,B=l,Ae.transition=o}else e.current=n;if(fi&&(fi=!1,jt=e,to=i),o=e.pendingLanes,o===0&&(It=null),Ad(n.stateNode),Ee(e,J()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)i=t[n],r(i.value,{componentStack:i.stack,digest:i.digest});if(eo)throw eo=!1,e=oa,oa=null,e;return to&1&&e.tag!==0&&Mn(),o=e.pendingLanes,o&1?e===la?xr++:(xr=0,la=e):xr=0,Bt(),null}function Mn(){if(jt!==null){var e=Vc(to),t=Ae.transition,n=B;try{if(Ae.transition=null,B=16>e?16:e,jt===null)var r=!1;else{if(e=jt,jt=null,to=0,A&6)throw Error(E(331));var i=A;for(A|=4,_=e.current;_!==null;){var o=_,l=o.child;if(_.flags&16){var a=o.deletions;if(a!==null){for(var s=0;s<a.length;s++){var c=a[s];for(_=c;_!==null;){var m=_;switch(m.tag){case 0:case 11:case 15:vr(8,m,o)}var h=m.child;if(h!==null)h.return=m,_=h;else for(;_!==null;){m=_;var g=m.sibling,S=m.return;if(q1(m),m===c){_=null;break}if(g!==null){g.return=S,_=g;break}_=S}}}var w=o.alternate;if(w!==null){var C=w.child;if(C!==null){w.child=null;do{var I=C.sibling;C.sibling=null,C=I}while(C!==null)}}_=o}}if(o.subtreeFlags&2064&&l!==null)l.return=o,_=l;else e:for(;_!==null;){if(o=_,o.flags&2048)switch(o.tag){case 0:case 11:case 15:vr(9,o,o.return)}var f=o.sibling;if(f!==null){f.return=o.return,_=f;break e}_=o.return}}var d=e.current;for(_=d;_!==null;){l=_;var p=l.child;if(l.subtreeFlags&2064&&p!==null)p.return=l,_=p;else e:for(l=d;_!==null;){if(a=_,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:yo(9,a)}}catch(j){Z(a,a.return,j)}if(a===l){_=null;break e}var v=a.sibling;if(v!==null){v.return=a.return,_=v;break e}_=a.return}}if(A=i,Bt(),nt&&typeof nt.onPostCommitFiberRoot=="function")try{nt.onPostCommitFiberRoot(uo,e)}catch{}r=!0}return r}finally{B=n,Ae.transition=t}}return!1}function Eu(e,t,n){t=Bn(n,t),t=V1(e,t,1),e=Lt(e,t,1),t=ye(),e!==null&&(Gr(e,1,t),Ee(e,t))}function Z(e,t,n){if(e.tag===3)Eu(e,e,n);else for(;t!==null;){if(t.tag===3){Eu(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(It===null||!It.has(r))){e=Bn(n,e),e=U1(t,e,1),t=Lt(t,e,1),e=ye(),t!==null&&(Gr(t,1,e),Ee(t,e));break}}t=t.return}}function f2(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=ye(),e.pingedLanes|=e.suspendedLanes&n,ae===e&&(ce&n)===n&&(ie===4||ie===3&&(ce&130023424)===ce&&500>J()-os?Jt(e,0):is|=n),Ee(e,t)}function u0(e,t){t===0&&(e.mode&1?(t=ni,ni<<=1,!(ni&130023424)&&(ni=4194304)):t=1);var n=ye();e=mt(e,t),e!==null&&(Gr(e,t,n),Ee(e,n))}function p2(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),u0(e,n)}function m2(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(E(314))}r!==null&&r.delete(t),u0(e,n)}var c0;c0=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||je.current)ke=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return ke=!1,t2(e,t,n);ke=!!(e.flags&131072)}else ke=!1,b&&t.flags&1048576&&m1(t,Qi,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;zi(e,t),e=t.pendingProps;var i=Dn(t,ge.current);Tn(t,n),i=Ja(null,t,r,e,i,n);var o=qa();return t.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,ze(r)?(o=!0,Wi(t)):o=!1,t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,ba(t),i.updater=vo,t.stateNode=i,i._reactInternals=t,Yl(t,r,e,n),t=Zl(null,t,r,!0,o,n)):(t.tag=0,b&&o&&Ba(t),ve(null,t,i,n),t=t.child),t;case 16:r=t.elementType;e:{switch(zi(e,t),e=t.pendingProps,i=r._init,r=i(r._payload),t.type=r,i=t.tag=g2(r),e=We(r,e),i){case 0:t=Xl(null,t,r,e,n);break e;case 1:t=gu(null,t,r,e,n);break e;case 11:t=mu(null,t,r,e,n);break e;case 14:t=hu(null,t,r,We(r.type,e),n);break e}throw Error(E(306,r,""))}return t;case 0:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:We(r,i),Xl(e,t,r,i,n);case 1:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:We(r,i),gu(e,t,r,i,n);case 3:e:{if(b1(t),e===null)throw Error(E(387));r=t.pendingProps,o=t.memoizedState,i=o.element,w1(e,t),Ki(t,r,null,n);var l=t.memoizedState;if(r=l.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:l.cache,pendingSuspenseBoundaries:l.pendingSuspenseBoundaries,transitions:l.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){i=Bn(Error(E(423)),t),t=vu(e,t,r,n,i);break e}else if(r!==i){i=Bn(Error(E(424)),t),t=vu(e,t,r,n,i);break e}else for(Pe=Pt(t.stateNode.containerInfo.firstChild),Le=t,b=!0,be=null,n=y1(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(On(),r===i){t=ht(e,t,n);break e}ve(e,t,r,n)}t=t.child}return t;case 5:return S1(t),e===null&&Gl(t),r=t.type,i=t.pendingProps,o=e!==null?e.memoizedProps:null,l=i.children,Bl(r,i)?l=null:o!==null&&Bl(r,o)&&(t.flags|=32),Q1(e,t),ve(e,t,l,n),t.child;case 6:return e===null&&Gl(t),null;case 13:return Y1(e,t,n);case 4:return Ya(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=An(t,null,r,n):ve(e,t,r,n),t.child;case 11:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:We(r,i),mu(e,t,r,i,n);case 7:return ve(e,t,t.pendingProps,n),t.child;case 8:return ve(e,t,t.pendingProps.children,n),t.child;case 12:return ve(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,i=t.pendingProps,o=t.memoizedProps,l=i.value,U(bi,r._currentValue),r._currentValue=l,o!==null)if(Ze(o.value,l)){if(o.children===i.children&&!je.current){t=ht(e,t,n);break e}}else for(o=t.child,o!==null&&(o.return=t);o!==null;){var a=o.dependencies;if(a!==null){l=o.child;for(var s=a.firstContext;s!==null;){if(s.context===r){if(o.tag===1){s=dt(-1,n&-n),s.tag=2;var c=o.updateQueue;if(c!==null){c=c.shared;var m=c.pending;m===null?s.next=s:(s.next=m.next,m.next=s),c.pending=s}}o.lanes|=n,s=o.alternate,s!==null&&(s.lanes|=n),Ql(o.return,n,t),a.lanes|=n;break}s=s.next}}else if(o.tag===10)l=o.type===t.type?null:o.child;else if(o.tag===18){if(l=o.return,l===null)throw Error(E(341));l.lanes|=n,a=l.alternate,a!==null&&(a.lanes|=n),Ql(l,n,t),l=o.sibling}else l=o.child;if(l!==null)l.return=o;else for(l=o;l!==null;){if(l===t){l=null;break}if(o=l.sibling,o!==null){o.return=l.return,l=o;break}l=l.return}o=l}ve(e,t,i.children,n),t=t.child}return t;case 9:return i=t.type,r=t.pendingProps.children,Tn(t,n),i=Fe(i),r=r(i),t.flags|=1,ve(e,t,r,n),t.child;case 14:return r=t.type,i=We(r,t.pendingProps),i=We(r.type,i),hu(e,t,r,i,n);case 15:return W1(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:We(r,i),zi(e,t),t.tag=1,ze(r)?(e=!0,Wi(t)):e=!1,Tn(t,n),H1(t,r,i),Yl(t,r,i,n),Zl(null,t,r,!0,e,n);case 19:return K1(e,t,n);case 22:return G1(e,t,n)}throw Error(E(156,t.tag))};function d0(e,t){return Ac(e,t)}function h2(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Oe(e,t,n,r){return new h2(e,t,n,r)}function us(e){return e=e.prototype,!(!e||!e.isReactComponent)}function g2(e){if(typeof e=="function")return us(e)?1:0;if(e!=null){if(e=e.$$typeof,e===_a)return 11;if(e===Pa)return 14}return 2}function Tt(e,t){var n=e.alternate;return n===null?(n=Oe(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function _i(e,t,n,r,i,o){var l=2;if(r=e,typeof e=="function")us(e)&&(l=1);else if(typeof e=="string")l=5;else e:switch(e){case yn:return qt(n.children,i,o,t);case $a:l=8,i|=8;break;case yl:return e=Oe(12,n,t,i|2),e.elementType=yl,e.lanes=o,e;case xl:return e=Oe(13,n,t,i),e.elementType=xl,e.lanes=o,e;case wl:return e=Oe(19,n,t,i),e.elementType=wl,e.lanes=o,e;case Sc:return wo(n,i,o,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case xc:l=10;break e;case wc:l=9;break e;case _a:l=11;break e;case Pa:l=14;break e;case xt:l=16,r=null;break e}throw Error(E(130,e==null?e:typeof e,""))}return t=Oe(l,n,t,i),t.elementType=e,t.type=r,t.lanes=o,t}function qt(e,t,n,r){return e=Oe(7,e,r,t),e.lanes=n,e}function wo(e,t,n,r){return e=Oe(22,e,r,t),e.elementType=Sc,e.lanes=n,e.stateNode={isHidden:!1},e}function tl(e,t,n){return e=Oe(6,e,null,t),e.lanes=n,e}function nl(e,t,n){return t=Oe(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function v2(e,t,n,r,i){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Do(0),this.expirationTimes=Do(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Do(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function cs(e,t,n,r,i,o,l,a,s){return e=new v2(e,t,n,a,s),t===1?(t=1,o===!0&&(t|=8)):t=0,o=Oe(3,null,null,t),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},ba(o),e}function y2(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:vn,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function f0(e){if(!e)return Ot;e=e._reactInternals;e:{if(cn(e)!==e||e.tag!==1)throw Error(E(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(ze(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(E(171))}if(e.tag===1){var n=e.type;if(ze(n))return f1(e,n,t)}return t}function p0(e,t,n,r,i,o,l,a,s){return e=cs(n,r,!0,e,i,o,l,a,s),e.context=f0(null),n=e.current,r=ye(),i=Nt(n),o=dt(r,i),o.callback=t??null,Lt(n,o,i),e.current.lanes=i,Gr(e,i,r),Ee(e,r),e}function So(e,t,n,r){var i=t.current,o=ye(),l=Nt(i);return n=f0(n),t.context===null?t.context=n:t.pendingContext=n,t=dt(o,l),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Lt(i,t,l),e!==null&&(Ke(e,i,l,o),ki(e,i,l)),l}function ro(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function $u(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ds(e,t){$u(e,t),(e=e.alternate)&&$u(e,t)}function x2(){return null}var m0=typeof reportError=="function"?reportError:function(e){console.error(e)};function fs(e){this._internalRoot=e}ko.prototype.render=fs.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(E(409));So(e,t,null,null)};ko.prototype.unmount=fs.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;on(function(){So(null,e,null,null)}),t[pt]=null}};function ko(e){this._internalRoot=e}ko.prototype.unstable_scheduleHydration=function(e){if(e){var t=Gc();e={blockedOn:null,target:e,priority:t};for(var n=0;n<St.length&&t!==0&&t<St[n].priority;n++);St.splice(n,0,e),n===0&&bc(e)}};function ps(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Co(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function _u(){}function w2(e,t,n,r,i){if(i){if(typeof r=="function"){var o=r;r=function(){var c=ro(l);o.call(c)}}var l=p0(t,r,e,0,null,!1,!1,"",_u);return e._reactRootContainer=l,e[pt]=l.current,Ir(e.nodeType===8?e.parentNode:e),on(),l}for(;i=e.lastChild;)e.removeChild(i);if(typeof r=="function"){var a=r;r=function(){var c=ro(s);a.call(c)}}var s=cs(e,0,!1,null,null,!1,!1,"",_u);return e._reactRootContainer=s,e[pt]=s.current,Ir(e.nodeType===8?e.parentNode:e),on(function(){So(t,s,n,r)}),s}function jo(e,t,n,r,i){var o=n._reactRootContainer;if(o){var l=o;if(typeof i=="function"){var a=i;i=function(){var s=ro(l);a.call(s)}}So(t,l,e,i)}else l=w2(n,t,e,i,r);return ro(l)}Uc=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=ar(t.pendingLanes);n!==0&&(Na(t,n|1),Ee(t,J()),!(A&6)&&(Hn=J()+500,Bt()))}break;case 13:on(function(){var r=mt(e,1);if(r!==null){var i=ye();Ke(r,e,1,i)}}),ds(e,1)}};Ta=function(e){if(e.tag===13){var t=mt(e,134217728);if(t!==null){var n=ye();Ke(t,e,134217728,n)}ds(e,134217728)}};Wc=function(e){if(e.tag===13){var t=Nt(e),n=mt(e,t);if(n!==null){var r=ye();Ke(n,e,t,r)}ds(e,t)}};Gc=function(){return B};Qc=function(e,t){var n=B;try{return B=e,t()}finally{B=n}};Ll=function(e,t,n){switch(t){case"input":if(Cl(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=mo(r);if(!i)throw Error(E(90));Cc(r),Cl(r,i)}}}break;case"textarea":zc(e,n);break;case"select":t=n.value,t!=null&&Pn(e,!!n.multiple,t,!1)}};Nc=ls;Tc=on;var S2={usingClientEntryPoint:!1,Events:[br,kn,mo,Lc,Ic,ls]},ir={findFiberByHostInstance:Yt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},k2={bundleType:ir.bundleType,version:ir.version,rendererPackageName:ir.rendererPackageName,rendererConfig:ir.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:gt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Dc(e),e===null?null:e.stateNode},findFiberByHostInstance:ir.findFiberByHostInstance||x2,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var pi=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!pi.isDisabled&&pi.supportsFiber)try{uo=pi.inject(k2),nt=pi}catch{}}Ne.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=S2;Ne.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ps(t))throw Error(E(200));return y2(e,t,null,n)};Ne.createRoot=function(e,t){if(!ps(e))throw Error(E(299));var n=!1,r="",i=m0;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=cs(e,1,!1,null,null,n,!1,r,i),e[pt]=t.current,Ir(e.nodeType===8?e.parentNode:e),new fs(t)};Ne.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(E(188)):(e=Object.keys(e).join(","),Error(E(268,e)));return e=Dc(t),e=e===null?null:e.stateNode,e};Ne.flushSync=function(e){return on(e)};Ne.hydrate=function(e,t,n){if(!Co(t))throw Error(E(200));return jo(null,e,t,!0,n)};Ne.hydrateRoot=function(e,t,n){if(!ps(e))throw Error(E(405));var r=n!=null&&n.hydratedSources||null,i=!1,o="",l=m0;if(n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(l=n.onRecoverableError)),t=p0(t,null,e,1,n??null,i,!1,o,l),e[pt]=t.current,Ir(e),r)for(e=0;e<r.length;e++)n=r[e],i=n._getVersion,i=i(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,i]:t.mutableSourceEagerHydrationData.push(n,i);return new ko(t)};Ne.render=function(e,t,n){if(!Co(t))throw Error(E(200));return jo(null,e,t,!1,n)};Ne.unmountComponentAtNode=function(e){if(!Co(e))throw Error(E(40));return e._reactRootContainer?(on(function(){jo(null,null,e,!1,function(){e._reactRootContainer=null,e[pt]=null})}),!0):!1};Ne.unstable_batchedUpdates=ls;Ne.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Co(n))throw Error(E(200));if(e==null||e._reactInternals===void 0)throw Error(E(38));return jo(e,t,n,!1,r)};Ne.version="18.3.1-next-f1338f8080-20240426";function h0(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(h0)}catch(e){console.error(e)}}h0(),hc.exports=Ne;var C2=hc.exports,Pu=C2;gl.createRoot=Pu.createRoot,gl.hydrateRoot=Pu.hydrateRoot;var le=function(){return le=Object.assign||function(t){for(var n,r=1,i=arguments.length;r<i;r++){n=arguments[r];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(t[o]=n[o])}return t},le.apply(this,arguments)};function Br(e,t,n){if(n||arguments.length===2)for(var r=0,i=t.length,o;r<i;r++)(o||!(r in t))&&(o||(o=Array.prototype.slice.call(t,0,r)),o[r]=t[r]);return e.concat(o||Array.prototype.slice.call(t))}var G="-ms-",wr="-moz-",F="-webkit-",g0="comm",zo="rule",ms="decl",j2="@import",z2="@namespace",v0="@keyframes",E2="@layer",y0=Math.abs,hs=String.fromCharCode,ua=Object.assign;function $2(e,t){return re(e,0)^45?(((t<<2^re(e,0))<<2^re(e,1))<<2^re(e,2))<<2^re(e,3):0}function x0(e){return e.trim()}function lt(e,t){return(e=t.exec(e))?e[0]:e}function R(e,t,n){return e.replace(t,n)}function Pi(e,t,n){return e.indexOf(t,n)}function re(e,t){return e.charCodeAt(t)|0}function ln(e,t,n){return e.slice(t,n)}function Qe(e){return e.length}function w0(e){return e.length}function ur(e,t){return t.push(e),e}function _2(e,t){return e.map(t).join("")}function Lu(e,t){return e.filter(function(n){return!lt(n,t)})}var Eo=1,Vn=1,S0=0,He=0,ee=0,Yn="";function $o(e,t,n,r,i,o,l,a){return{value:e,root:t,parent:n,type:r,props:i,children:o,line:Eo,column:Vn,length:l,return:"",siblings:a}}function yt(e,t){return ua($o("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},t)}function hn(e){for(;e.root;)e=yt(e.root,{children:[e]});ur(e,e.siblings)}function P2(){return ee}function L2(){return ee=He>0?re(Yn,--He):0,Vn--,ee===10&&(Vn=1,Eo--),ee}function Xe(){return ee=He<S0?re(Yn,He++):0,Vn++,ee===10&&(Vn=1,Eo++),ee}function zt(){return re(Yn,He)}function Li(){return He}function _o(e,t){return ln(Yn,e,t)}function Hr(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function I2(e){return Eo=Vn=1,S0=Qe(Yn=e),He=0,[]}function N2(e){return Yn="",e}function rl(e){return x0(_o(He-1,ca(e===91?e+2:e===40?e+1:e)))}function T2(e){for(;(ee=zt())&&ee<33;)Xe();return Hr(e)>2||Hr(ee)>3?"":" "}function M2(e,t){for(;--t&&Xe()&&!(ee<48||ee>102||ee>57&&ee<65||ee>70&&ee<97););return _o(e,Li()+(t<6&&zt()==32&&Xe()==32))}function ca(e){for(;Xe();)switch(ee){case e:return He;case 34:case 39:e!==34&&e!==39&&ca(ee);break;case 40:e===41&&ca(e);break;case 92:Xe();break}return He}function R2(e,t){for(;Xe()&&e+ee!==57;)if(e+ee===84&&zt()===47)break;return"/*"+_o(t,He-1)+"*"+hs(e===47?e:Xe())}function D2(e){for(;!Hr(zt());)Xe();return _o(e,He)}function O2(e){return N2(Ii("",null,null,null,[""],e=I2(e),0,[0],e))}function Ii(e,t,n,r,i,o,l,a,s){for(var c=0,m=0,h=l,g=0,S=0,w=0,C=1,I=1,f=1,d=0,p="",v=i,j=o,z=r,x=p;I;)switch(w=d,d=Xe()){case 40:if(w!=108&&re(x,h-1)==58){Pi(x+=R(rl(d),"&","&\f"),"&\f",y0(c?a[c-1]:0))!=-1&&(f=-1);break}case 34:case 39:case 91:x+=rl(d);break;case 9:case 10:case 13:case 32:x+=T2(w);break;case 92:x+=M2(Li()-1,7);continue;case 47:switch(zt()){case 42:case 47:ur(A2(R2(Xe(),Li()),t,n,s),s),(Hr(w||1)==5||Hr(zt()||1)==5)&&Qe(x)&&ln(x,-1,void 0)!==" "&&(x+=" ");break;default:x+="/"}break;case 123*C:a[c++]=Qe(x)*f;case 125*C:case 59:case 0:switch(d){case 0:case 125:I=0;case 59+m:f==-1&&(x=R(x,/\f/g,"")),S>0&&(Qe(x)-h||C===0&&w===47)&&ur(S>32?Nu(x+";",r,n,h-1,s):Nu(R(x," ","")+";",r,n,h-2,s),s);break;case 59:x+=";";default:if(ur(z=Iu(x,t,n,c,m,i,a,p,v=[],j=[],h,o),o),d===123)if(m===0)Ii(x,t,z,z,v,o,h,a,j);else{switch(g){case 99:if(re(x,3)===110)break;case 108:if(re(x,2)===97)break;default:m=0;case 100:case 109:case 115:}m?Ii(e,z,z,r&&ur(Iu(e,z,z,0,0,i,a,p,i,v=[],h,j),j),i,j,h,a,r?v:j):Ii(x,z,z,z,[""],j,0,a,j)}}c=m=S=0,C=f=1,p=x="",h=l;break;case 58:h=1+Qe(x),S=w;default:if(C<1){if(d==123)--C;else if(d==125&&C++==0&&L2()==125)continue}switch(x+=hs(d),d*C){case 38:f=m>0?1:(x+="\f",-1);break;case 44:a[c++]=(Qe(x)-1)*f,f=1;break;case 64:zt()===45&&(x+=rl(Xe())),g=zt(),m=h=Qe(p=x+=D2(Li())),d++;break;case 45:w===45&&Qe(x)==2&&(C=0)}}return o}function Iu(e,t,n,r,i,o,l,a,s,c,m,h){for(var g=i-1,S=i===0?o:[""],w=w0(S),C=0,I=0,f=0;C<r;++C)for(var d=0,p=ln(e,g+1,g=y0(I=l[C])),v=e;d<w;++d)(v=x0(I>0?S[d]+" "+p:R(p,/&\f/g,S[d])))&&(s[f++]=v);return $o(e,t,n,i===0?zo:a,s,c,m,h)}function A2(e,t,n,r){return $o(e,t,n,g0,hs(P2()),ln(e,2,-2),0,r)}function Nu(e,t,n,r,i){return $o(e,t,n,ms,ln(e,0,r),ln(e,r+1,-1),r,i)}function k0(e,t,n){switch($2(e,t)){case 5103:return F+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return F+e+e;case 4855:return F+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return wr+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return F+e+wr+e+G+e+e;case 5936:switch(re(e,t+11)){case 114:return F+e+G+R(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return F+e+G+R(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return F+e+G+R(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return F+e+G+e+e;case 6165:return F+e+G+"flex-"+e+e;case 5187:return F+e+R(e,/(\w+).+(:[^]+)/,F+"box-$1$2"+G+"flex-$1$2")+e;case 5443:return F+e+G+"flex-item-"+R(e,/flex-|-self/g,"")+(lt(e,/flex-|baseline/)?"":G+"grid-row-"+R(e,/flex-|-self/g,""))+e;case 4675:return F+e+G+"flex-line-pack"+R(e,/align-content|flex-|-self/g,"")+e;case 5548:return F+e+G+R(e,"shrink","negative")+e;case 5292:return F+e+G+R(e,"basis","preferred-size")+e;case 6060:return F+"box-"+R(e,"-grow","")+F+e+G+R(e,"grow","positive")+e;case 4554:return F+R(e,/([^-])(transform)/g,"$1"+F+"$2")+e;case 6187:return R(R(R(e,/(zoom-|grab)/,F+"$1"),/(image-set)/,F+"$1"),e,"")+e;case 5495:case 3959:return R(e,/(image-set\([^]*)/,F+"$1$`$1");case 4968:return R(R(e,/(.+:)(flex-)?(.*)/,F+"box-pack:$3"+G+"flex-pack:$3"),/space-between/,"justify")+F+e+e;case 4200:if(!lt(e,/flex-|baseline/))return G+"grid-column-align"+ln(e,t)+e;break;case 2592:case 3360:return G+R(e,"template-","")+e;case 4384:case 3616:return n&&n.some(function(r,i){return t=i,lt(r.props,/grid-\w+-end/)})?~Pi(e+(n=n[t].value),"span",0)?e:G+R(e,"-start","")+e+G+"grid-row-span:"+(~Pi(n,"span",0)?lt(n,/\d+/):+lt(n,/\d+/)-+lt(e,/\d+/))+";":G+R(e,"-start","")+e;case 4896:case 4128:return n&&n.some(function(r){return lt(r.props,/grid-\w+-start/)})?e:G+R(R(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return R(e,/(.+)-inline(.+)/,F+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Qe(e)-1-t>6)switch(re(e,t+1)){case 109:if(re(e,t+4)!==45)break;case 102:return R(e,/(.+:)(.+)-([^]+)/,"$1"+F+"$2-$3$1"+wr+(re(e,t+3)==108?"$3":"$2-$3"))+e;case 115:return~Pi(e,"stretch",0)?k0(R(e,"stretch","fill-available"),t,n)+e:e}break;case 5152:case 5920:return R(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(r,i,o,l,a,s,c){return G+i+":"+o+c+(l?G+i+"-span:"+(a?s:+s-+o)+c:"")+e});case 4949:if(re(e,t+6)===121)return R(e,":",":"+F)+e;break;case 6444:switch(re(e,re(e,14)===45?18:11)){case 120:return R(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+F+(re(e,14)===45?"inline-":"")+"box$3$1"+F+"$2$3$1"+G+"$2box$3")+e;case 100:return R(e,":",":"+G)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return R(e,"scroll-","scroll-snap-")+e}return e}function io(e,t){for(var n="",r=0;r<e.length;r++)n+=t(e[r],r,e,t)||"";return n}function F2(e,t,n,r){switch(e.type){case E2:if(e.children.length)break;case j2:case z2:case ms:return e.return=e.return||e.value;case g0:return"";case v0:return e.return=e.value+"{"+io(e.children,r)+"}";case zo:if(!Qe(e.value=e.props.join(",")))return""}return Qe(n=io(e.children,r))?e.return=e.value+"{"+n+"}":""}function B2(e){var t=w0(e);return function(n,r,i,o){for(var l="",a=0;a<t;a++)l+=e[a](n,r,i,o)||"";return l}}function H2(e){return function(t){t.root||(t=t.return)&&e(t)}}function V2(e,t,n,r){if(e.length>-1&&!e.return)switch(e.type){case ms:e.return=k0(e.value,e.length,n);return;case v0:return io([yt(e,{value:R(e.value,"@","@"+F)})],r);case zo:if(e.length)return _2(n=e.props,function(i){switch(lt(i,r=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":hn(yt(e,{props:[R(i,/:(read-\w+)/,":"+wr+"$1")]})),hn(yt(e,{props:[i]})),ua(e,{props:Lu(n,r)});break;case"::placeholder":hn(yt(e,{props:[R(i,/:(plac\w+)/,":"+F+"input-$1")]})),hn(yt(e,{props:[R(i,/:(plac\w+)/,":"+wr+"$1")]})),hn(yt(e,{props:[R(i,/:(plac\w+)/,G+"input-$1")]})),hn(yt(e,{props:[i]})),ua(e,{props:Lu(n,r)});break}return""})}}var U2={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1},$e={},Un=typeof process<"u"&&$e!==void 0&&($e.REACT_APP_SC_ATTR||$e.SC_ATTR)||"data-styled",C0="active",j0="data-styled-version",Po="6.3.11",gs=`/*!sc*/
`,Sr=typeof window<"u"&&typeof document<"u",W2=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:typeof process<"u"&&$e!==void 0&&$e.REACT_APP_SC_DISABLE_SPEEDY!==void 0&&$e.REACT_APP_SC_DISABLE_SPEEDY!==""?$e.REACT_APP_SC_DISABLE_SPEEDY!=="false"&&$e.REACT_APP_SC_DISABLE_SPEEDY:typeof process<"u"&&$e!==void 0&&$e.SC_DISABLE_SPEEDY!==void 0&&$e.SC_DISABLE_SPEEDY!==""&&$e.SC_DISABLE_SPEEDY!=="false"&&$e.SC_DISABLE_SPEEDY),G2={};function an(e){for(var t=[],n=1;n<arguments.length;n++)t[n-1]=arguments[n];return new Error("An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#".concat(e," for more information.").concat(t.length>0?" Args: ".concat(t.join(", ")):""))}var Ni=new Map,oo=new Map,Ti=1,cr=function(e){if(Ni.has(e))return Ni.get(e);for(;oo.has(Ti);)Ti++;var t=Ti++;return Ni.set(e,t),oo.set(t,e),t},Q2=function(e,t){Ti=t+1,Ni.set(e,t),oo.set(t,e)},vs=Object.freeze([]),Wn=Object.freeze({});function z0(e,t,n){return n===void 0&&(n=Wn),e.theme!==n.theme&&e.theme||t||n.theme}var E0=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]),b2=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,Y2=/(^-|-$)/g;function Tu(e){return e.replace(b2,"-").replace(Y2,"")}var K2=/(a)(d)/gi,Mu=function(e){return String.fromCharCode(e+(e>25?39:97))};function da(e){var t,n="";for(t=Math.abs(e);t>52;t=t/52|0)n=Mu(t%52)+n;return(Mu(t%52)+n).replace(K2,"$1-$2")}var il,Qt=function(e,t){for(var n=t.length;n;)e=33*e^t.charCodeAt(--n);return e},$0=function(e){return Qt(5381,e)};function _0(e){return da($0(e)>>>0)}function X2(e){return e.displayName||e.name||"Component"}function ol(e){return typeof e=="string"&&!0}var P0=typeof Symbol=="function"&&Symbol.for,L0=P0?Symbol.for("react.memo"):60115,Z2=P0?Symbol.for("react.forward_ref"):60112,J2={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},q2={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},I0={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},ep=((il={})[Z2]={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},il[L0]=I0,il);function Ru(e){return("type"in(t=e)&&t.type.$$typeof)===L0?I0:"$$typeof"in e?ep[e.$$typeof]:J2;var t}var tp=Object.defineProperty,np=Object.getOwnPropertyNames,Du=Object.getOwnPropertySymbols,rp=Object.getOwnPropertyDescriptor,ip=Object.getPrototypeOf,Ou=Object.prototype;function N0(e,t,n){if(typeof t!="string"){if(Ou){var r=ip(t);r&&r!==Ou&&N0(e,r,n)}var i=np(t);Du&&(i=i.concat(Du(t)));for(var o=Ru(e),l=Ru(t),a=0;a<i.length;++a){var s=i[a];if(!(s in q2||n&&n[s]||l&&s in l||o&&s in o)){var c=rp(t,s);try{tp(e,s,c)}catch{}}}}return e}function sn(e){return typeof e=="function"}function ys(e){return typeof e=="object"&&"styledComponentId"in e}function Zt(e,t){return e&&t?"".concat(e," ").concat(t):e||t||""}function fa(e,t){return e.join("")}function Vr(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function pa(e,t,n){if(n===void 0&&(n=!1),!n&&!Vr(e)&&!Array.isArray(e))return t;if(Array.isArray(t))for(var r=0;r<t.length;r++)e[r]=pa(e[r],t[r]);else if(Vr(t))for(var r in t)e[r]=pa(e[r],t[r]);return e}function xs(e,t){Object.defineProperty(e,"toString",{value:t})}var op=function(){function e(t){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=t,this._cGroup=0,this._cIndex=0}return e.prototype.indexOfGroup=function(t){if(t===this._cGroup)return this._cIndex;var n=this._cIndex;if(t>this._cGroup)for(var r=this._cGroup;r<t;r++)n+=this.groupSizes[r];else for(r=this._cGroup-1;r>=t;r--)n-=this.groupSizes[r];return this._cGroup=t,this._cIndex=n,n},e.prototype.insertRules=function(t,n){if(t>=this.groupSizes.length){for(var r=this.groupSizes,i=r.length,o=i;t>=o;)if((o<<=1)<0)throw an(16,"".concat(t));this.groupSizes=new Uint32Array(o),this.groupSizes.set(r),this.length=o;for(var l=i;l<o;l++)this.groupSizes[l]=0}for(var a=this.indexOfGroup(t+1),s=0,c=(l=0,n.length);l<c;l++)this.tag.insertRule(a,n[l])&&(this.groupSizes[t]++,a++,s++);s>0&&this._cGroup>t&&(this._cIndex+=s)},e.prototype.clearGroup=function(t){if(t<this.length){var n=this.groupSizes[t],r=this.indexOfGroup(t),i=r+n;this.groupSizes[t]=0;for(var o=r;o<i;o++)this.tag.deleteRule(r);n>0&&this._cGroup>t&&(this._cIndex-=n)}},e.prototype.getGroup=function(t){var n="";if(t>=this.length||this.groupSizes[t]===0)return n;for(var r=this.groupSizes[t],i=this.indexOfGroup(t),o=i+r,l=i;l<o;l++)n+=this.tag.getRule(l)+gs;return n},e}(),lp="style[".concat(Un,"][").concat(j0,'="').concat(Po,'"]'),ap=new RegExp("^".concat(Un,'\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)')),Au=function(e){return typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11},ma=function(e){if(!e)return document;if(Au(e))return e;if("getRootNode"in e){var t=e.getRootNode();if(Au(t))return t}return document},sp=function(e,t,n){for(var r,i=n.split(","),o=0,l=i.length;o<l;o++)(r=i[o])&&e.registerName(t,r)},up=function(e,t){for(var n,r=((n=t.textContent)!==null&&n!==void 0?n:"").split(gs),i=[],o=0,l=r.length;o<l;o++){var a=r[o].trim();if(a){var s=a.match(ap);if(s){var c=0|parseInt(s[1],10),m=s[2];c!==0&&(Q2(m,c),sp(e,m,s[3]),e.getTag().insertRules(c,i)),i.length=0}else i.push(a)}}},ll=function(e){for(var t=ma(e.options.target).querySelectorAll(lp),n=0,r=t.length;n<r;n++){var i=t[n];i&&i.getAttribute(Un)!==C0&&(up(e,i),i.parentNode&&i.parentNode.removeChild(i))}};function cp(){return typeof __webpack_nonce__<"u"?__webpack_nonce__:null}var T0=function(e){var t=document.head,n=e||t,r=document.createElement("style"),i=function(a){var s=Array.from(a.querySelectorAll("style[".concat(Un,"]")));return s[s.length-1]}(n),o=i!==void 0?i.nextSibling:null;r.setAttribute(Un,C0),r.setAttribute(j0,Po);var l=cp();return l&&r.setAttribute("nonce",l),n.insertBefore(r,o),r},dp=function(){function e(t){this.element=T0(t),this.element.appendChild(document.createTextNode("")),this.sheet=function(n){var r;if(n.sheet)return n.sheet;for(var i=(r=n.getRootNode().styleSheets)!==null&&r!==void 0?r:document.styleSheets,o=0,l=i.length;o<l;o++){var a=i[o];if(a.ownerNode===n)return a}throw an(17)}(this.element),this.length=0}return e.prototype.insertRule=function(t,n){try{return this.sheet.insertRule(n,t),this.length++,!0}catch{return!1}},e.prototype.deleteRule=function(t){this.sheet.deleteRule(t),this.length--},e.prototype.getRule=function(t){var n=this.sheet.cssRules[t];return n&&n.cssText?n.cssText:""},e}(),fp=function(){function e(t){this.element=T0(t),this.nodes=this.element.childNodes,this.length=0}return e.prototype.insertRule=function(t,n){if(t<=this.length&&t>=0){var r=document.createTextNode(n);return this.element.insertBefore(r,this.nodes[t]||null),this.length++,!0}return!1},e.prototype.deleteRule=function(t){this.element.removeChild(this.nodes[t]),this.length--},e.prototype.getRule=function(t){return t<this.length?this.nodes[t].textContent:""},e}(),pp=function(){function e(t){this.rules=[],this.length=0}return e.prototype.insertRule=function(t,n){return t<=this.length&&(t===this.length?this.rules.push(n):this.rules.splice(t,0,n),this.length++,!0)},e.prototype.deleteRule=function(t){this.rules.splice(t,1),this.length--},e.prototype.getRule=function(t){return t<this.length?this.rules[t]:""},e}(),Fu=Sr,mp={isServer:!Sr,useCSSOMInjection:!W2},lo=function(){function e(t,n,r){t===void 0&&(t=Wn),n===void 0&&(n={});var i=this;this.options=le(le({},mp),t),this.gs=n,this.names=new Map(r),this.server=!!t.isServer,!this.server&&Sr&&Fu&&(Fu=!1,ll(this)),xs(this,function(){return function(o){for(var l=o.getTag(),a=l.length,s="",c=function(h){var g=function(f){return oo.get(f)}(h);if(g===void 0)return"continue";var S=o.names.get(g);if(S===void 0||!S.size)return"continue";var w=l.getGroup(h);if(w.length===0)return"continue";var C=Un+".g"+h+'[id="'+g+'"]',I="";S.forEach(function(f){f.length>0&&(I+=f+",")}),s+=w+C+'{content:"'+I+'"}'+gs},m=0;m<a;m++)c(m);return s}(i)})}return e.registerId=function(t){return cr(t)},e.prototype.rehydrate=function(){!this.server&&Sr&&ll(this)},e.prototype.reconstructWithOptions=function(t,n){n===void 0&&(n=!0);var r=new e(le(le({},this.options),t),this.gs,n&&this.names||void 0);return!this.server&&Sr&&t.target!==this.options.target&&ma(this.options.target)!==ma(t.target)&&ll(r),r},e.prototype.allocateGSInstance=function(t){return this.gs[t]=(this.gs[t]||0)+1},e.prototype.getTag=function(){return this.tag||(this.tag=(t=function(n){var r=n.useCSSOMInjection,i=n.target;return n.isServer?new pp(i):r?new dp(i):new fp(i)}(this.options),new op(t)));var t},e.prototype.hasNameForId=function(t,n){var r,i;return(i=(r=this.names.get(t))===null||r===void 0?void 0:r.has(n))!==null&&i!==void 0&&i},e.prototype.registerName=function(t,n){cr(t);var r=this.names.get(t);r?r.add(n):this.names.set(t,new Set([n]))},e.prototype.insertRules=function(t,n,r){this.registerName(t,n),this.getTag().insertRules(cr(t),r)},e.prototype.clearNames=function(t){this.names.has(t)&&this.names.get(t).clear()},e.prototype.clearRules=function(t){this.getTag().clearGroup(cr(t)),this.clearNames(t)},e.prototype.clearTag=function(){this.tag=void 0},e}(),hp=/&/g,at=47,bt=42;function Bu(e){if(e.indexOf("}")===-1)return!1;for(var t=e.length,n=0,r=0,i=!1,o=0;o<t;o++){var l=e.charCodeAt(o);if(r!==0||i||l!==at||e.charCodeAt(o+1)!==bt)if(i)l===bt&&e.charCodeAt(o+1)===at&&(i=!1,o++);else if(l!==34&&l!==39||o!==0&&e.charCodeAt(o-1)===92){if(r===0){if(l===123)n++;else if(l===125&&--n<0)return!0}}else r===0?r=l:r===l&&(r=0);else i=!0,o++}return n!==0||r!==0}function M0(e,t){return e.map(function(n){return n.type==="rule"&&(n.value="".concat(t," ").concat(n.value),n.value=n.value.replaceAll(",",",".concat(t," ")),n.props=n.props.map(function(r){return"".concat(t," ").concat(r)})),Array.isArray(n.children)&&n.type!=="@keyframes"&&(n.children=M0(n.children,t)),n})}function gp(e){var t,n,r,i=Wn,o=i.options,l=o===void 0?Wn:o,a=i.plugins,s=a===void 0?vs:a,c=function(w,C,I){return I.startsWith(n)&&I.endsWith(n)&&I.replaceAll(n,"").length>0?".".concat(t):w},m=s.slice();m.push(function(w){w.type===zo&&w.value.includes("&")&&(r||(r=new RegExp("\\".concat(n,"\\b"),"g")),w.props[0]=w.props[0].replace(hp,n).replace(r,c))}),l.prefix&&m.push(V2),m.push(F2);var h=[],g=B2(m.concat(H2(function(w){return h.push(w)}))),S=function(w,C,I,f){C===void 0&&(C=""),I===void 0&&(I=""),f===void 0&&(f="&"),t=f,n=C,r=void 0;var d=function(v){if(!Bu(v))return v;for(var j=v.length,z="",x=0,k=0,D=0,L=!1,M=0;M<j;M++){var se=v.charCodeAt(M);if(D!==0||L||se!==at||v.charCodeAt(M+1)!==bt)if(L)se===bt&&v.charCodeAt(M+1)===at&&(L=!1,M++);else if(se!==34&&se!==39||M!==0&&v.charCodeAt(M-1)===92){if(D===0)if(se===123)k++;else if(se===125){if(--k<0){for(var fe=M+1;fe<j;){var Ht=v.charCodeAt(fe);if(Ht===59||Ht===10)break;fe++}fe<j&&v.charCodeAt(fe)===59&&fe++,k=0,M=fe-1,x=fe;continue}k===0&&(z+=v.substring(x,M+1),x=M+1)}else se===59&&k===0&&(z+=v.substring(x,M+1),x=M+1)}else D===0?D=se:D===se&&(D=0);else L=!0,M++}if(x<j){var dn=v.substring(x);Bu(dn)||(z+=dn)}return z}(function(v){if(v.indexOf("//")===-1)return v;for(var j=v.length,z=[],x=0,k=0,D=0,L=0;k<j;){var M=v.charCodeAt(k);if(M!==34&&M!==39||k!==0&&v.charCodeAt(k-1)===92)if(D===0)if(M===at&&k+1<j&&v.charCodeAt(k+1)===bt){for(k+=2;k+1<j&&(v.charCodeAt(k)!==bt||v.charCodeAt(k+1)!==at);)k++;k+=2}else if(M===40&&k>=3&&(32|v.charCodeAt(k-1))==108&&(32|v.charCodeAt(k-2))==114&&(32|v.charCodeAt(k-3))==117)L=1,k++;else if(L>0)M===41?L--:M===40&&L++,k++;else if(M===bt&&k+1<j&&v.charCodeAt(k+1)===at)k>x&&z.push(v.substring(x,k)),x=k+=2;else if(M===at&&k+1<j&&v.charCodeAt(k+1)===at){for(k>x&&z.push(v.substring(x,k));k<j&&v.charCodeAt(k)!==10;)k++;x=k}else k++;else k++;else D===0?D=M:D===M&&(D=0),k++}return x===0?v:(x<j&&z.push(v.substring(x)),z.join(""))}(w)),p=O2(I||C?"".concat(I," ").concat(C," { ").concat(d," }"):d);return l.namespace&&(p=M0(p,l.namespace)),h=[],io(p,g),h};return S.hash=s.length?s.reduce(function(w,C){return C.name||an(15),Qt(w,C.name)},5381).toString():"",S}var vp=new lo,ha=gp(),R0=q.createContext({shouldForwardProp:void 0,styleSheet:vp,stylis:ha});R0.Consumer;q.createContext(void 0);function ga(){return q.useContext(R0)}var yp=function(){function e(t,n){var r=this;this.inject=function(i,o){o===void 0&&(o=ha);var l=r.name+o.hash;i.hasNameForId(r.id,l)||i.insertRules(r.id,l,o(r.rules,l,"@keyframes"))},this.name=t,this.id="sc-keyframes-".concat(t),this.rules=n,xs(this,function(){throw an(12,String(r.name))})}return e.prototype.getName=function(t){return t===void 0&&(t=ha),this.name+t.hash},e}();function xp(e,t){return t==null||typeof t=="boolean"||t===""?"":typeof t!="number"||t===0||e in U2||e.startsWith("--")?String(t).trim():"".concat(t,"px")}var wp=function(e){return e>="A"&&e<="Z"};function Hu(e){for(var t="",n=0;n<e.length;n++){var r=e[n];if(n===1&&r==="-"&&e[0]==="-")return e;wp(r)?t+="-"+r.toLowerCase():t+=r}return t.startsWith("ms-")?"-"+t:t}var D0=function(e){return e==null||e===!1||e===""},O0=function(e){var t=[];for(var n in e){var r=e[n];e.hasOwnProperty(n)&&!D0(r)&&(Array.isArray(r)&&r.isCss||sn(r)?t.push("".concat(Hu(n),":"),r,";"):Vr(r)?t.push.apply(t,Br(Br(["".concat(n," {")],O0(r),!1),["}"],!1)):t.push("".concat(Hu(n),": ").concat(xp(n,r),";")))}return t};function Mt(e,t,n,r,i){if(i===void 0&&(i=[]),typeof e=="string")return e&&i.push(e),i;if(D0(e))return i;if(ys(e))return i.push(".".concat(e.styledComponentId)),i;if(sn(e)){if(!sn(l=e)||l.prototype&&l.prototype.isReactComponent||!t)return i.push(e),i;var o=e(t);return Mt(o,t,n,r,i)}var l;if(e instanceof yp)return n?(e.inject(n,r),i.push(e.getName(r))):i.push(e),i;if(Vr(e)){for(var a=O0(e),s=0;s<a.length;s++)i.push(a[s]);return i}if(!Array.isArray(e))return i.push(e.toString()),i;for(s=0;s<e.length;s++)Mt(e[s],t,n,r,i);return i}function A0(e){for(var t=0;t<e.length;t+=1){var n=e[t];if(sn(n)&&!ys(n))return!1}return!0}var Sp=$0(Po),kp=function(){function e(t,n,r){this.rules=t,this.staticRulesId="",this.isStatic=(r===void 0||r.isStatic)&&A0(t),this.componentId=n,this.baseHash=Qt(Sp,n),this.baseStyle=r,lo.registerId(n)}return e.prototype.generateAndInjectStyles=function(t,n,r){var i=this.baseStyle?this.baseStyle.generateAndInjectStyles(t,n,r).className:"";if(this.isStatic&&!r.hash)if(this.staticRulesId&&n.hasNameForId(this.componentId,this.staticRulesId))i=Zt(i,this.staticRulesId);else{var o=fa(Mt(this.rules,t,n,r)),l=da(Qt(this.baseHash,o)>>>0);if(!n.hasNameForId(this.componentId,l)){var a=r(o,".".concat(l),void 0,this.componentId);n.insertRules(this.componentId,l,a)}i=Zt(i,l),this.staticRulesId=l}else{for(var s=Qt(this.baseHash,r.hash),c="",m=0;m<this.rules.length;m++){var h=this.rules[m];if(typeof h=="string")c+=h;else if(h){var g=fa(Mt(h,t,n,r));s=Qt(Qt(s,String(m)),g),c+=g}}if(c){var S=da(s>>>0);if(!n.hasNameForId(this.componentId,S)){var w=r(c,".".concat(S),void 0,this.componentId);n.insertRules(this.componentId,S,w)}i=Zt(i,S)}}return{className:i,css:typeof window>"u"?n.getTag().getGroup(cr(this.componentId)):""}},e}(),Ur=q.createContext(void 0);Ur.Consumer;function Cp(e){var t=q.useContext(Ur),n=q.useMemo(function(){return function(r,i){if(!r)throw an(14);if(sn(r)){var o=r(i);return o}if(Array.isArray(r)||typeof r!="object")throw an(8);return i?le(le({},i),r):r}(e.theme,t)},[e.theme,t]);return e.children?q.createElement(Ur.Provider,{value:n},e.children):null}var al={};function jp(e,t,n){var r=ys(e),i=e,o=!ol(e),l=t.attrs,a=l===void 0?vs:l,s=t.componentId,c=s===void 0?function(v,j){var z=typeof v!="string"?"sc":Tu(v);al[z]=(al[z]||0)+1;var x="".concat(z,"-").concat(_0(Po+z+al[z]));return j?"".concat(j,"-").concat(x):x}(t.displayName,t.parentComponentId):s,m=t.displayName,h=m===void 0?function(v){return ol(v)?"styled.".concat(v):"Styled(".concat(X2(v),")")}(e):m,g=t.displayName&&t.componentId?"".concat(Tu(t.displayName),"-").concat(t.componentId):t.componentId||c,S=r&&i.attrs?i.attrs.concat(a).filter(Boolean):a,w=t.shouldForwardProp;if(r&&i.shouldForwardProp){var C=i.shouldForwardProp;if(t.shouldForwardProp){var I=t.shouldForwardProp;w=function(v,j){return C(v,j)&&I(v,j)}}else w=C}var f=new kp(n,g,r?i.componentStyle:void 0);function d(v,j){return function(z,x,k){var D=z.attrs,L=z.componentStyle,M=z.defaultProps,se=z.foldedComponentIds,fe=z.styledComponentId,Ht=z.target,dn=q.useContext(Ur),Kn=ga(),Vt=z.shouldForwardProp||Kn.shouldForwardProp,$=z0(x,dn,M)||Wn,P=function(Me,Ve,Kr){for(var Xn,it=le(le({},Ve),{className:void 0,theme:Kr}),Lo=0;Lo<Me.length;Lo+=1){var Xr=sn(Xn=Me[Lo])?Xn(it):Xn;for(var pn in Xr)pn==="className"?it.className=Zt(it.className,Xr[pn]):pn==="style"?it.style=le(le({},it.style),Xr[pn]):it[pn]=Xr[pn]}return"className"in Ve&&typeof Ve.className=="string"&&(it.className=Zt(it.className,Ve.className)),it}(D,x,$),T=P.as||Ht,H={};for(var V in P)P[V]===void 0||V[0]==="$"||V==="as"||V==="theme"&&P.theme===$||(V==="forwardedAs"?H.as=P.forwardedAs:Vt&&!Vt(V,T)||(H[V]=P[V]));var fn=function(Me,Ve){var Kr=ga(),Xn=Me.generateAndInjectStyles(Ve,Kr.styleSheet,Kr.stylis);return Xn}(L,P),Je=fn.className,Ut=Zt(se,fe);return Je&&(Ut+=" "+Je),P.className&&(Ut+=" "+P.className),H[ol(T)&&!E0.has(T)?"class":"className"]=Ut,k&&(H.ref=k),Ce.createElement(T,H)}(p,v,j)}d.displayName=h;var p=q.forwardRef(d);return p.attrs=S,p.componentStyle=f,p.displayName=h,p.shouldForwardProp=w,p.foldedComponentIds=r?Zt(i.foldedComponentIds,i.styledComponentId):"",p.styledComponentId=g,p.target=r?i.target:e,Object.defineProperty(p,"defaultProps",{get:function(){return this._foldedDefaultProps},set:function(v){this._foldedDefaultProps=r?function(j){for(var z=[],x=1;x<arguments.length;x++)z[x-1]=arguments[x];for(var k=0,D=z;k<D.length;k++)pa(j,D[k],!0);return j}({},i.defaultProps,v):v}}),xs(p,function(){return".".concat(p.styledComponentId)}),o&&N0(p,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),p}function Vu(e,t){for(var n=[e[0]],r=0,i=t.length;r<i;r+=1)n.push(t[r],e[r+1]);return n}var Uu=function(e){return Object.assign(e,{isCss:!0})};function F0(e){for(var t=[],n=1;n<arguments.length;n++)t[n-1]=arguments[n];if(sn(e)||Vr(e))return Uu(Mt(Vu(vs,Br([e],t,!0))));var r=e;return t.length===0&&r.length===1&&typeof r[0]=="string"?Mt(r):Uu(Mt(Vu(r,t)))}function va(e,t,n){if(n===void 0&&(n=Wn),!t)throw an(1,t);var r=function(i){for(var o=[],l=1;l<arguments.length;l++)o[l-1]=arguments[l];return e(t,n,F0.apply(void 0,Br([i],o,!1)))};return r.attrs=function(i){return va(e,t,le(le({},n),{attrs:Array.prototype.concat(n.attrs,i).filter(Boolean)}))},r.withConfig=function(i){return va(e,t,le(le({},n),i))},r}var B0=function(e){return va(jp,e)},y=B0;E0.forEach(function(e){y[e]=B0(e)});var zp=function(){function e(t,n){this.rules=t,this.componentId=n,this.isStatic=A0(t),lo.registerId(this.componentId+1)}return e.prototype.createStyles=function(t,n,r,i){var o=i(fa(Mt(this.rules,n,r,i)),""),l=this.componentId+t;r.insertRules(l,l,o)},e.prototype.removeStyles=function(t,n){n.clearRules(this.componentId+t)},e.prototype.renderStyles=function(t,n,r,i){t>2&&lo.registerId(this.componentId+t);var o=this.componentId+t;this.isStatic?r.hasNameForId(o,o)||this.createStyles(t,n,r,i):(this.removeStyles(t,r),this.createStyles(t,n,r,i))},e}();function Ep(e){for(var t=[],n=1;n<arguments.length;n++)t[n-1]=arguments[n];var r=F0.apply(void 0,Br([e],t,!1)),i="sc-global-".concat(_0(JSON.stringify(r))),o=new zp(r,i),l=new WeakMap,a=function(c){var m=ga(),h=q.useContext(Ur),g=l.get(m.styleSheet);return g===void 0&&(g=m.styleSheet.allocateGSInstance(i),l.set(m.styleSheet,g)),(typeof window>"u"||!m.styleSheet.server)&&s(g,c,m.styleSheet,h,m.stylis),q.useLayoutEffect(function(){return m.styleSheet.server||s(g,c,m.styleSheet,h,m.stylis),function(){var S;o.removeStyles(g,m.styleSheet),S=m.styleSheet.options.target,typeof document<"u"&&(S??document).querySelectorAll('style[data-styled-global="'.concat(i,'"]')).forEach(function(w){return w.remove()})}},[g,c,m.styleSheet,h,m.stylis]),null};function s(c,m,h,g,S){if(o.isStatic)o.renderStyles(c,G2,h,S);else{var w=le(le({},m),{theme:z0(m,g,a.defaultProps)});o.renderStyles(c,w,h,S)}}return q.memo(a)}var H0={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},Wu=q.createContext&&q.createContext(H0),Rt=function(){return Rt=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},Rt.apply(this,arguments)},$p=function(e,t){var n={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,r=Object.getOwnPropertySymbols(e);i<r.length;i++)t.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(e,r[i])&&(n[r[i]]=e[r[i]]);return n};function V0(e){return e&&e.map(function(t,n){return q.createElement(t.tag,Rt({key:n},t.attr),V0(t.child))})}function N(e){return function(t){return q.createElement(_p,Rt({attr:Rt({},e.attr)},t),V0(e.child))}}function _p(e){var t=function(n){var r=e.attr,i=e.size,o=e.title,l=$p(e,["attr","size","title"]),a=i||n.size||"1em",s;return n.className&&(s=n.className),e.className&&(s=(s?s+" ":"")+e.className),q.createElement("svg",Rt({stroke:"currentColor",fill:"currentColor",strokeWidth:"0"},n.attr,r,l,{className:s,style:Rt(Rt({color:e.color||n.color},n.style),e.style),height:a,width:a,xmlns:"http://www.w3.org/2000/svg"}),o&&q.createElement("title",null,o),e.children)};return Wu!==void 0?q.createElement(Wu.Consumer,null,function(n){return t(n)}):t(H0)}function Pp(e){return N({attr:{viewBox:"0 0 320 512"},child:[{tag:"path",attr:{d:"M311.9 260.8L160 353.6 8 260.8 160 0l151.9 260.8zM160 383.4L8 290.6 160 512l152-221.4-152 92.8z"}}]})(e)}function ao(e){return N({attr:{viewBox:"0 0 496 512"},child:[{tag:"path",attr:{d:"M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"}}]})(e)}function Lp(e){return N({attr:{viewBox:"0 0 384 512"},child:[{tag:"path",attr:{d:"M277.74 312.9c9.8-6.7 23.4-12.5 23.4-12.5s-38.7 7-77.2 10.2c-47.1 3.9-97.7 4.7-123.1 1.3-60.1-8 33-30.1 33-30.1s-36.1-2.4-80.6 19c-52.5 25.4 130 37 224.5 12.1zm-85.4-32.1c-19-42.7-83.1-80.2 0-145.8C296 53.2 242.84 0 242.84 0c21.5 84.5-75.6 110.1-110.7 162.6-23.9 35.9 11.7 74.4 60.2 118.2zm114.6-176.2c.1 0-175.2 43.8-91.5 140.2 24.7 28.4-6.5 54-6.5 54s62.7-32.4 33.9-72.9c-26.9-37.8-47.5-56.6 64.1-121.3zm-6.1 270.5a12.19 12.19 0 0 1-2 2.6c128.3-33.7 81.1-118.9 19.8-97.3a17.33 17.33 0 0 0-8.2 6.3 70.45 70.45 0 0 1 11-3c31-6.5 75.5 41.5-20.6 91.4zM348 437.4s14.5 11.9-15.9 21.2c-57.9 17.5-240.8 22.8-291.6.7-18.3-7.9 16-19 26.8-21.3 11.2-2.4 17.7-2 17.7-2-20.3-14.3-131.3 28.1-56.4 40.2C232.84 509.4 401 461.3 348 437.4zM124.44 396c-78.7 22 47.9 67.4 148.1 24.5a185.89 185.89 0 0 1-28.2-13.8c-44.7 8.5-65.4 9.1-106 4.5-33.5-3.8-13.9-15.2-13.9-15.2zm179.8 97.2c-78.7 14.8-175.8 13.1-233.3 3.6 0-.1 11.8 9.7 72.4 13.6 92.2 5.9 233.8-3.3 237.1-46.9 0 0-6.4 16.5-76.2 29.7zM260.64 353c-59.2 11.4-93.5 11.1-136.8 6.6-33.5-3.5-11.6-19.7-11.6-19.7-86.8 28.8 48.2 61.4 169.5 25.9a60.37 60.37 0 0 1-21.1-12.8z"}}]})(e)}function U0(e){return N({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"}}]})(e)}function Ip(e){return N({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M439.8 200.5c-7.7-30.9-22.3-54.2-53.4-54.2h-40.1v47.4c0 36.8-31.2 67.8-66.8 67.8H172.7c-29.2 0-53.4 25-53.4 54.3v101.8c0 29 25.2 46 53.4 54.3 33.8 9.9 66.3 11.7 106.8 0 26.9-7.8 53.4-23.5 53.4-54.3v-40.7H226.2v-13.6h160.2c31.1 0 42.6-21.7 53.4-54.2 11.2-33.5 10.7-65.7 0-108.6zM286.2 404c11.1 0 20.1 9.1 20.1 20.3 0 11.3-9 20.4-20.1 20.4-11 0-20.1-9.2-20.1-20.4.1-11.3 9.1-20.3 20.1-20.3zM167.8 248.1h106.8c29.7 0 53.4-24.5 53.4-54.3V91.9c0-29-24.4-50.7-53.4-55.6-35.8-5.9-74.7-5.6-106.8.1-45.2 8-53.4 24.7-53.4 55.6v40.7h106.9v13.6h-147c-31.1 0-58.3 18.7-66.8 54.2-9.8 40.7-10.2 66.1 0 108.6 7.6 31.6 25.7 54.2 56.8 54.2H101v-48.8c0-35.3 30.5-66.4 66.8-66.4zm-6.7-142.6c-11.1 0-20.1-9.1-20.1-20.3.1-11.3 9-20.4 20.1-20.4 11 0 20.1 9.2 20.1 20.4s-9 20.3-20.1 20.3z"}}]})(e)}function Np(e){return N({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M459.37 151.716c.325 4.548.325 9.097.325 13.645 0 138.72-105.583 298.558-298.558 298.558-59.452 0-114.68-17.219-161.137-47.106 8.447.974 16.568 1.299 25.34 1.299 49.055 0 94.213-16.568 130.274-44.832-46.132-.975-84.792-31.188-98.112-72.772 6.498.974 12.995 1.624 19.818 1.624 9.421 0 18.843-1.3 27.614-3.573-48.081-9.747-84.143-51.98-84.143-102.985v-1.299c13.969 7.797 30.214 12.67 47.431 13.319-28.264-18.843-46.781-51.005-46.781-87.391 0-19.492 5.197-37.36 14.294-52.954 51.655 63.675 129.3 105.258 216.365 109.807-1.624-7.797-2.599-15.918-2.599-24.04 0-57.828 46.782-104.934 104.934-104.934 30.213 0 57.502 12.67 76.67 33.137 23.715-4.548 46.456-13.32 66.599-25.34-7.798 24.366-24.366 44.833-46.132 57.827 21.117-2.273 41.584-8.122 60.426-16.243-14.292 20.791-32.161 39.308-52.628 54.253z"}}]})(e)}function Tp(e){return N({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M413.1 222.5l22.2 22.2c9.4 9.4 9.4 24.6 0 33.9L241 473c-9.4 9.4-24.6 9.4-33.9 0L12.7 278.6c-9.4-9.4-9.4-24.6 0-33.9l22.2-22.2c9.5-9.5 25-9.3 34.3.4L184 343.4V56c0-13.3 10.7-24 24-24h32c13.3 0 24 10.7 24 24v287.4l114.8-120.5c9.3-9.8 24.8-10 34.3-.4z"}}]})(e)}function Mp(e){return N({attr:{viewBox:"0 0 384 512"},child:[{tag:"path",attr:{d:"M97.12 362.63c-8.69-8.69-4.16-6.24-25.12-11.85-9.51-2.55-17.87-7.45-25.43-13.32L1.2 448.7c-4.39 10.77 3.81 22.47 15.43 22.03l52.69-2.01L105.56 507c8 8.44 22.04 5.81 26.43-4.96l52.05-127.62c-10.84 6.04-22.87 9.58-35.31 9.58-19.5 0-37.82-7.59-51.61-21.37zM382.8 448.7l-45.37-111.24c-7.56 5.88-15.92 10.77-25.43 13.32-21.07 5.64-16.45 3.18-25.12 11.85-13.79 13.78-32.12 21.37-51.62 21.37-12.44 0-24.47-3.55-35.31-9.58L252 502.04c4.39 10.77 18.44 13.4 26.43 4.96l36.25-38.28 52.69 2.01c11.62.44 19.82-11.27 15.43-22.03zM263 340c15.28-15.55 17.03-14.21 38.79-20.14 13.89-3.79 24.75-14.84 28.47-28.98 7.48-28.4 5.54-24.97 25.95-45.75 10.17-10.35 14.14-25.44 10.42-39.58-7.47-28.38-7.48-24.42 0-52.83 3.72-14.14-.25-29.23-10.42-39.58-20.41-20.78-18.47-17.36-25.95-45.75-3.72-14.14-14.58-25.19-28.47-28.98-27.88-7.61-24.52-5.62-44.95-26.41-10.17-10.35-25-14.4-38.89-10.61-27.87 7.6-23.98 7.61-51.9 0-13.89-3.79-28.72.25-38.89 10.61-20.41 20.78-17.05 18.8-44.94 26.41-13.89 3.79-24.75 14.84-28.47 28.98-7.47 28.39-5.54 24.97-25.95 45.75-10.17 10.35-14.15 25.44-10.42 39.58 7.47 28.36 7.48 24.4 0 52.82-3.72 14.14.25 29.23 10.42 39.59 20.41 20.78 18.47 17.35 25.95 45.75 3.72 14.14 14.58 25.19 28.47 28.98C104.6 325.96 106.27 325 121 340c13.23 13.47 33.84 15.88 49.74 5.82a39.676 39.676 0 0 1 42.53 0c15.89 10.06 36.5 7.65 49.73-5.82zM97.66 175.96c0-53.03 42.24-96.02 94.34-96.02s94.34 42.99 94.34 96.02-42.24 96.02-94.34 96.02-94.34-42.99-94.34-96.02z"}}]})(e)}function Rp(e){return N({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M16 132h416c8.837 0 16-7.163 16-16V76c0-8.837-7.163-16-16-16H16C7.163 60 0 67.163 0 76v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16z"}}]})(e)}function Dp(e){return N({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M208 0c-29.9 0-54.7 20.5-61.8 48.2-.8 0-1.4-.2-2.2-.2-35.3 0-64 28.7-64 64 0 4.8.6 9.5 1.7 14C52.5 138 32 166.6 32 200c0 12.6 3.2 24.3 8.3 34.9C16.3 248.7 0 274.3 0 304c0 33.3 20.4 61.9 49.4 73.9-.9 4.6-1.4 9.3-1.4 14.1 0 39.8 32.2 72 72 72 4.1 0 8.1-.5 12-1.2 9.6 28.5 36.2 49.2 68 49.2 39.8 0 72-32.2 72-72V64c0-35.3-28.7-64-64-64zm368 304c0-29.7-16.3-55.3-40.3-69.1 5.2-10.6 8.3-22.3 8.3-34.9 0-33.4-20.5-62-49.7-74 1-4.5 1.7-9.2 1.7-14 0-35.3-28.7-64-64-64-.8 0-1.5.2-2.2.2C422.7 20.5 397.9 0 368 0c-35.3 0-64 28.6-64 64v376c0 39.8 32.2 72 72 72 31.8 0 58.4-20.7 68-49.2 3.9.7 7.9 1.2 12 1.2 39.8 0 72-32.2 72-72 0-4.8-.5-9.5-1.4-14.1 29-12 49.4-40.6 49.4-73.9z"}}]})(e)}function Op(e){return N({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M320 336c0 8.84-7.16 16-16 16h-96c-8.84 0-16-7.16-16-16v-48H0v144c0 25.6 22.4 48 48 48h416c25.6 0 48-22.4 48-48V288H320v48zm144-208h-80V80c0-25.6-22.4-48-48-48H176c-25.6 0-48 22.4-48 48v48H48c-25.6 0-48 22.4-48 48v80h512v-80c0-25.6-22.4-48-48-48zm-144 0H192V96h128v32z"}}]})(e)}function Ap(e){return N({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M0 464c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V192H0v272zm320-196c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zm0 128c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zM192 268c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zm0 128c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zM64 268c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12H76c-6.6 0-12-5.4-12-12v-40zm0 128c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12H76c-6.6 0-12-5.4-12-12v-40zM400 64h-48V16c0-8.8-7.2-16-16-16h-32c-8.8 0-16 7.2-16 16v48H160V16c0-8.8-7.2-16-16-16h-32c-8.8 0-16 7.2-16 16v48H48C21.5 64 0 85.5 0 112v48h448v-48c0-26.5-21.5-48-48-48z"}}]})(e)}function Gu(e){return N({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M458.622 255.92l45.985-45.005c13.708-12.977 7.316-36.039-10.664-40.339l-62.65-15.99 17.661-62.015c4.991-17.838-11.829-34.663-29.661-29.671l-61.994 17.667-15.984-62.671C337.085.197 313.765-6.276 300.99 7.228L256 53.57 211.011 7.229c-12.63-13.351-36.047-7.234-40.325 10.668l-15.984 62.671-61.995-17.667C74.87 57.907 58.056 74.738 63.046 92.572l17.661 62.015-62.65 15.99C.069 174.878-6.31 197.944 7.392 210.915l45.985 45.005-45.985 45.004c-13.708 12.977-7.316 36.039 10.664 40.339l62.65 15.99-17.661 62.015c-4.991 17.838 11.829 34.663 29.661 29.671l61.994-17.667 15.984 62.671c4.439 18.575 27.696 24.018 40.325 10.668L256 458.61l44.989 46.001c12.5 13.488 35.987 7.486 40.325-10.668l15.984-62.671 61.994 17.667c17.836 4.994 34.651-11.837 29.661-29.671l-17.661-62.015 62.65-15.99c17.987-4.302 24.366-27.367 10.664-40.339l-45.984-45.004z"}}]})(e)}function kr(e){return N({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M278.9 511.5l-61-17.7c-6.4-1.8-10-8.5-8.2-14.9L346.2 8.7c1.8-6.4 8.5-10 14.9-8.2l61 17.7c6.4 1.8 10 8.5 8.2 14.9L293.8 503.3c-1.9 6.4-8.5 10.1-14.9 8.2zm-114-112.2l43.5-46.4c4.6-4.9 4.3-12.7-.8-17.2L117 256l90.6-79.7c5.1-4.5 5.5-12.3.8-17.2l-43.5-46.4c-4.5-4.8-12.1-5.1-17-.5L3.8 247.2c-5.1 4.7-5.1 12.8 0 17.5l144.1 135.1c4.9 4.6 12.5 4.4 17-.5zm327.2.6l144.1-135.1c5.1-4.7 5.1-12.8 0-17.5L492.1 112.1c-4.8-4.5-12.4-4.3-17 .5L431.6 159c-4.6 4.9-4.3 12.7.8 17.2L523 256l-90.6 79.7c-5.1 4.5-5.5 12.3-.8 17.2l43.5 46.4c4.5 4.9 12.1 5.1 17 .6z"}}]})(e)}function Fp(e){return N({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M416 192c0-88.4-93.1-160-208-160S0 103.6 0 192c0 34.3 14.1 65.9 38 92-13.4 30.2-35.5 54.2-35.8 54.5-2.2 2.3-2.8 5.7-1.5 8.7S4.8 352 8 352c36.6 0 66.9-12.3 88.7-25 32.2 15.7 70.3 25 111.3 25 114.9 0 208-71.6 208-160zm122 220c23.9-26 38-57.7 38-92 0-66.9-53.5-124.2-129.3-148.1.9 6.6 1.3 13.3 1.3 20.1 0 105.9-107.7 192-240 192-10.8 0-21.3-.8-31.7-1.9C207.8 439.6 281.8 480 368 480c41 0 79.1-9.2 111.3-25 21.8 12.7 52.1 25 88.7 25 3.2 0 6.1-1.9 7.3-4.8 1.3-2.9.7-6.3-1.5-8.7-.3-.3-22.4-24.2-35.8-54.5z"}}]})(e)}function ya(e){return N({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M216 0h80c13.3 0 24 10.7 24 24v168h87.7c17.8 0 26.7 21.5 14.1 34.1L269.7 378.3c-7.5 7.5-19.8 7.5-27.3 0L90.1 226.1c-12.6-12.6-3.7-34.1 14.1-34.1H192V24c0-13.3 10.7-24 24-24zm296 376v112c0 13.3-10.7 24-24 24H24c-13.3 0-24-10.7-24-24V376c0-13.3 10.7-24 24-24h146.7l49 49c20.1 20.1 52.5 20.1 72.6 0l49-49H488c13.3 0 24 10.7 24 24zm-124 88c0-11-9-20-20-20s-20 9-20 20 9 20 20 20 20-9 20-20zm64 0c0-11-9-20-20-20s-20 9-20 20 9 20 20 20 20-9 20-20z"}}]})(e)}function W0(e){return N({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z"}}]})(e)}function Qu(e){return N({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M432,320H400a16,16,0,0,0-16,16V448H64V128H208a16,16,0,0,0,16-16V80a16,16,0,0,0-16-16H48A48,48,0,0,0,0,112V464a48,48,0,0,0,48,48H400a48,48,0,0,0,48-48V336A16,16,0,0,0,432,320ZM488,0h-128c-21.37,0-32.05,25.91-17,41l35.73,35.73L135,320.37a24,24,0,0,0,0,34L157.67,377a24,24,0,0,0,34,0L435.28,133.32,471,169c15,15,41,4.5,41-17V24A24,24,0,0,0,488,0Z"}}]})(e)}function bu(e){return N({attr:{viewBox:"0 0 352 512"},child:[{tag:"path",attr:{d:"M96.06 454.35c.01 6.29 1.87 12.45 5.36 17.69l17.09 25.69a31.99 31.99 0 0 0 26.64 14.28h61.71a31.99 31.99 0 0 0 26.64-14.28l17.09-25.69a31.989 31.989 0 0 0 5.36-17.69l.04-38.35H96.01l.05 38.35zM0 176c0 44.37 16.45 84.85 43.56 115.78 16.52 18.85 42.36 58.23 52.21 91.45.04.26.07.52.11.78h160.24c.04-.26.07-.51.11-.78 9.85-33.22 35.69-72.6 52.21-91.45C335.55 260.85 352 220.37 352 176 352 78.61 272.91-.3 175.45 0 73.44.31 0 82.97 0 176zm176-80c-44.11 0-80 35.89-80 80 0 8.84-7.16 16-16 16s-16-7.16-16-16c0-61.76 50.24-112 112-112 8.84 0 16 7.16 16 16s-7.16 16-16 16z"}}]})(e)}function G0(e){return N({attr:{viewBox:"0 0 384 512"},child:[{tag:"path",attr:{d:"M172.268 501.67C26.97 291.031 0 269.413 0 192 0 85.961 85.961 0 192 0s192 85.961 192 192c0 77.413-26.97 99.031-172.268 309.67-9.535 13.774-29.93 13.773-39.464 0zM192 272c44.183 0 80-35.817 80-80s-35.817-80-80-80-80 35.817-80 80 35.817 80 80 80z"}}]})(e)}function Bp(e){return N({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M476 3.2L12.5 270.6c-18.1 10.4-15.8 35.6 2.2 43.2L121 358.4l287.3-253.2c5.5-4.9 13.3 2.6 8.6 8.3L176 407v80.5c0 23.6 28.5 32.9 42.5 15.8L282 426l124.6 52.2c14.2 6 30.4-2.9 33-18.2l72-432C515 7.8 493.3-6.8 476 3.2z"}}]})(e)}function Hp(e){return N({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M79.18 282.94a32.005 32.005 0 0 0-20.24 20.24L0 480l4.69 4.69 92.89-92.89c-.66-2.56-1.57-5.03-1.57-7.8 0-17.67 14.33-32 32-32s32 14.33 32 32-14.33 32-32 32c-2.77 0-5.24-.91-7.8-1.57l-92.89 92.89L32 512l176.82-58.94a31.983 31.983 0 0 0 20.24-20.24l33.07-84.07-98.88-98.88-84.07 33.07zM369.25 28.32L186.14 227.81l97.85 97.85 199.49-183.11C568.4 67.48 443.73-55.94 369.25 28.32z"}}]})(e)}function Vp(e){return N({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M493.4 24.6l-104-24c-11.3-2.6-22.9 3.3-27.5 13.9l-48 112c-4.2 9.8-1.4 21.3 6.9 28l60.6 49.6c-36 76.7-98.9 140.5-177.2 177.2l-49.6-60.6c-6.8-8.3-18.2-11.1-28-6.9l-112 48C3.9 366.5-2 378.1.6 389.4l24 104C27.1 504.2 36.7 512 48 512c256.1 0 464-207.5 464-464 0-11.2-7.7-20.9-18.6-23.4z"}}]})(e)}function Up(e){return N({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M384 320H256c-17.67 0-32 14.33-32 32v128c0 17.67 14.33 32 32 32h128c17.67 0 32-14.33 32-32V352c0-17.67-14.33-32-32-32zM192 32c0-17.67-14.33-32-32-32H32C14.33 0 0 14.33 0 32v128c0 17.67 14.33 32 32 32h95.72l73.16 128.04C211.98 300.98 232.4 288 256 288h.28L192 175.51V128h224V64H192V32zM608 0H480c-17.67 0-32 14.33-32 32v128c0 17.67 14.33 32 32 32h128c17.67 0 32-14.33 32-32V32c0-17.67-14.33-32-32-32z"}}]})(e)}function Wp(e){return N({attr:{viewBox:"0 0 352 512"},child:[{tag:"path",attr:{d:"M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z"}}]})(e)}function Yu(e){return N({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M501.1 395.7L384 278.6c-23.1-23.1-57.6-27.6-85.4-13.9L192 158.1V96L64 0 0 64l96 128h62.1l106.6 106.6c-13.6 27.8-9.2 62.3 13.9 85.4l117.1 117.1c14.6 14.6 38.2 14.6 52.7 0l52.7-52.7c14.5-14.6 14.5-38.2 0-52.7zM331.7 225c28.3 0 54.9 11 74.9 31l19.4 19.4c15.8-6.9 30.8-16.5 43.8-29.5 37.1-37.1 49.7-89.3 37.9-136.7-2.2-9-13.5-12.1-20.1-5.5l-74.4 74.4-67.9-11.3L334 98.9l74.4-74.4c6.6-6.6 3.4-17.9-5.7-20.2-47.4-11.7-99.6.9-136.6 37.9-28.5 28.5-41.9 66.1-41.2 103.6l82.1 82.1c8.1-1.9 16.5-2.9 24.7-2.9zm-103.9 82l-56.7-56.7L18.7 402.8c-25 25-25 65.5 0 90.5s65.5 25 90.5 0l123.6-123.6c-7.6-19.9-9.9-41.6-5-62.7zM64 472c-13.2 0-24-10.8-24-24 0-13.3 10.7-24 24-24s24 10.7 24 24c0 13.2-10.7 24-24 24z"}}]})(e)}function Gp(e){return N({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M319.4 320.6L224 416l-95.4-95.4C57.1 323.7 0 382.2 0 454.4v9.6c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48v-9.6c0-72.2-57.1-130.7-128.6-133.8zM13.6 79.8l6.4 1.5v58.4c-7 4.2-12 11.5-12 20.3 0 8.4 4.6 15.4 11.1 19.7L3.5 242c-1.7 6.9 2.1 14 7.6 14h41.8c5.5 0 9.3-7.1 7.6-14l-15.6-62.3C51.4 175.4 56 168.4 56 160c0-8.8-5-16.1-12-20.3V87.1l66 15.9c-8.6 17.2-14 36.4-14 57 0 70.7 57.3 128 128 128s128-57.3 128-128c0-20.6-5.3-39.8-14-57l96.3-23.2c18.2-4.4 18.2-27.1 0-31.5l-190.4-46c-13-3.1-26.7-3.1-39.7 0L13.6 48.2c-18.1 4.4-18.1 27.2 0 31.6z"}}]})(e)}function Qp(e){return N({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M96 224c35.3 0 64-28.7 64-64s-28.7-64-64-64-64 28.7-64 64 28.7 64 64 64zm448 0c35.3 0 64-28.7 64-64s-28.7-64-64-64-64 28.7-64 64 28.7 64 64 64zm32 32h-64c-17.6 0-33.5 7.1-45.1 18.6 40.3 22.1 68.9 62 75.1 109.4h66c17.7 0 32-14.3 32-32v-32c0-35.3-28.7-64-64-64zm-256 0c61.9 0 112-50.1 112-112S381.9 32 320 32 208 82.1 208 144s50.1 112 112 112zm76.8 32h-8.3c-20.8 10-43.9 16-68.5 16s-47.6-6-68.5-16h-8.3C179.6 288 128 339.6 128 403.2V432c0 26.5 21.5 48 48 48h288c26.5 0 48-21.5 48-48v-28.8c0-63.6-51.6-115.2-115.2-115.2zm-223.7-13.4C161.5 263.1 145.6 256 128 256H64c-35.3 0-64 28.7-64 64v32c0 17.7 14.3 32 32 32h65.9c6.3-47.4 34.9-87.3 75.2-109.4z"}}]})(e)}const bp=({activeSection:e,setActiveSection:t,toggleTheme:n,theme:r})=>{const[i,o]=Ce.useState(!1),[l,a]=Ce.useState(!1);Ce.useEffect(()=>{const m=()=>{o(window.scrollY>50)};return window.addEventListener("scroll",m),()=>window.removeEventListener("scroll",m)},[]);const s=["home","about","experience","projects","skills","contact"],c=m=>{var h;t(m),a(!1),(h=document.getElementById(m))==null||h.scrollIntoView({behavior:"smooth"})};return u.jsxs(Yp,{$scrolled:i,children:[u.jsxs(Kp,{children:[u.jsx(Xp,{href:"#home",onClick:()=>c("home"),children:"GK"}),u.jsx(Zp,{children:s.map(m=>u.jsx(Q0,{$active:e===m,onClick:()=>c(m),children:m.charAt(0).toUpperCase()+m.slice(1)},m))}),u.jsxs(Jp,{children:[u.jsx(qp,{onClick:n,children:r==="light"?"🌙":"☀️"}),u.jsx(e4,{onClick:()=>a(!l),children:l?u.jsx(Wp,{}):u.jsx(Rp,{})})]})]}),l&&u.jsx(t4,{children:s.map(m=>u.jsx(n4,{$active:e===m,onClick:()=>c(m),children:m.charAt(0).toUpperCase()+m.slice(1)},m))})]})},Yp=y.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: ${e=>e.$scrolled?e.theme.cardBg:"transparent"};
  backdrop-filter: ${e=>e.$scrolled?"blur(10px)":"none"};
  transition: all 0.3s ease;
  box-shadow: ${e=>e.$scrolled?`0 2px 10px ${e.theme.shadow}`:"none"};
`,Kp=y.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
`,Xp=y.a`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${e=>e.theme.primary};
  text-decoration: none;
  cursor: pointer;
  border: 2px solid ${e=>e.theme.primary};
  padding: 0.3rem 0.8rem;
  border-radius: 8px;
  transition: all 0.3s ease;

  &:hover {
    background: ${e=>e.theme.primary};
    color: white;
  }
`,Zp=y.div`
  display: flex;
  gap: 2rem;
  
  @media (max-width: 768px) {
    display: none;
  }
`,Q0=y.button`
  background: none;
  border: none;
  color: ${e=>e.$active?e.theme.primary:e.theme.text};
  font-size: 1rem;
  font-weight: ${e=>e.$active?"600":"400"};
  cursor: pointer;
  padding: 0.5rem;
  transition: color 0.3s ease;
  position: relative;

  &:hover {
    color: ${e=>e.theme.primary};
  }

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: ${e=>e.$active?"100%":"0"};
    height: 2px;
    background: ${e=>e.theme.primary};
    transition: width 0.3s ease;
  }

  &:hover::after {
    width: 100%;
  }
`,Jp=y.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`,qp=y.button`
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 50%;
  transition: background 0.3s ease;

  &:hover {
    background: ${e=>e.theme.border};
  }
`,e4=y.button`
  display: none;
  background: none;
  border: none;
  font-size: 1.5rem;
  color: ${e=>e.theme.text};
  cursor: pointer;

  @media (max-width: 768px) {
    display: block;
  }
`,t4=y.div`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: ${e=>e.theme.cardBg};
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  box-shadow: 0 4px 10px ${e=>e.theme.shadow};
  animation: slideDown 0.3s ease;

  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`,n4=y(Q0)`
  width: 100%;
  text-align: left;
  padding: 1rem;
`,r4=()=>u.jsx(i4,{id:"home",children:u.jsxs(o4,{children:[u.jsxs(l4,{children:[u.jsx(a4,{children:"Hello, I'm"}),u.jsx(s4,{children:"Gautam Kumar"}),u.jsx(u4,{children:"Computer Science Student | Blockchain & AI Enthusiast"}),u.jsx(c4,{children:"Passionate about blockchain, AI, and using technology to solve real problems. I have software development experience and aim to create meaningful impact through innovative tech solutions while working collaboratively toward bigger goals."}),u.jsxs(d4,{children:[u.jsx(f4,{href:"#contact",children:"Hire Me"}),u.jsx(p4,{href:"#projects",children:"View Projects"})]}),u.jsxs(m4,{children:[u.jsx(mi,{href:"https://github.com/yourusername",target:"_blank",rel:"noopener noreferrer",children:u.jsx(ao,{})}),u.jsx(mi,{href:"https://www.linkedin.com/in/gautam-kumar-242426328",target:"_blank",rel:"noopener noreferrer",children:u.jsx(U0,{})}),u.jsx(mi,{href:"https://twitter.com/yourhandle",target:"_blank",rel:"noopener noreferrer",children:u.jsx(Np,{})}),u.jsx(mi,{href:"mailto:gautam.kumar@email.com",children:u.jsx(W0,{})})]})]}),u.jsxs(h4,{href:"#about",children:[u.jsx(Tp,{}),u.jsx("span",{children:"Scroll Down"})]})]})}),i4=y.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 6rem 0 4rem;
`,o4=y.div`
  width: 100%;
  position: relative;
`,l4=y.div`
  max-width: 800px;
`,a4=y.span`
  display: block;
  font-size: 1.5rem;
  color: ${e=>e.theme.primary};
  margin-bottom: 1rem;
  animation: fadeInUp 0.5s ease;

  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`,s4=y.h1`
  font-size: 4rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: ${e=>e.theme.text};
  animation: fadeInUp 0.5s ease 0.2s both;

  @media (max-width: 768px) {
    font-size: 3rem;
  }
`,u4=y.h2`
  font-size: 2rem;
  font-weight: 500;
  color: ${e=>e.theme.textSecondary};
  margin-bottom: 1.5rem;
  animation: fadeInUp 0.5s ease 0.4s both;
`,c4=y.p`
  font-size: 1.2rem;
  line-height: 1.8;
  color: ${e=>e.theme.textSecondary};
  margin-bottom: 2.5rem;
  max-width: 600px;
  animation: fadeInUp 0.5s ease 0.6s both;
`,d4=y.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 3rem;
  animation: fadeInUp 0.5s ease 0.8s both;

  @media (max-width: 480px) {
    flex-direction: column;
  }
`,b0=y.a`
  display: inline-block;
  padding: 1rem 2rem;
  border-radius: 5px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  text-align: center;
  cursor: pointer;
`,f4=y(b0)`
  background: ${e=>e.theme.primary};
  color: white;

  &:hover {
    background: ${e=>e.theme.hover};
    transform: translateY(-2px);
    box-shadow: 0 5px 15px ${e=>e.theme.primary}40;
  }
`,p4=y(b0)`
  background: transparent;
  color: ${e=>e.theme.primary};
  border: 2px solid ${e=>e.theme.primary};

  &:hover {
    background: ${e=>e.theme.primary};
    color: white;
    transform: translateY(-2px);
  }
`,m4=y.div`
  display: flex;
  gap: 1.5rem;
  animation: fadeInUp 0.5s ease 1s both;
`,mi=y.a`
  color: ${e=>e.theme.text};
  font-size: 1.8rem;
  transition: all 0.3s ease;

  &:hover {
    color: ${e=>e.theme.primary};
    transform: translateY(-3px);
  }
`,h4=y.a`
  position: absolute;
  bottom: -2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  color: ${e=>e.theme.textSecondary};
  text-decoration: none;
  font-size: 0.9rem;
  animation: bounce 2s infinite;
  cursor: pointer;

  @keyframes bounce {
    0%, 20%, 50%, 80%, 100% {
      transform: translateX(-50%) translateY(0);
    }
    40% {
      transform: translateX(-50%) translateY(-10px);
    }
    60% {
      transform: translateX(-50%) translateY(-5px);
    }
  }

  svg {
    font-size: 1.5rem;
  }
`,g4=()=>{const e=[{icon:u.jsx(Gp,{}),number:"B.Tech",label:"Computer Science"},{icon:u.jsx(Up,{}),number:"4+",label:"Projects Completed"},{icon:u.jsx(Mp,{}),number:"ML/AI",label:"Certified Intern"}];return u.jsx(v4,{id:"about",children:u.jsxs(y4,{children:[u.jsx(x4,{children:"About Me"}),u.jsxs(w4,{children:[u.jsx(S4,{children:u.jsx(k4,{children:u.jsx(C4,{src:"/photo/GG.png",alt:"Gautam Kumar"})})}),u.jsxs(j4,{children:[u.jsx(z4,{children:"I'm Gautam Kumar, a passionate Computer Science student"}),u.jsx(Ku,{children:"I'm a Computer Science student at Centurion University in Tech & Management, passionate about blockchain, AI, and using technology to solve real problems. With software development experience, I aim to create meaningful impact through innovative tech solutions."}),u.jsx(Ku,{children:"My journey in tech is driven by curiosity and the desire to build solutions that matter. I love working collaboratively on challenging problems and am constantly learning new technologies to expand my skill set."}),u.jsxs(E4,{children:[u.jsx($4,{children:"Education"}),u.jsxs(sl,{children:[u.jsx(ul,{children:"Expected 2027"}),u.jsx(cl,{children:"Bachelor of Technology - Centurion University In Tech & Management"})]}),u.jsxs(sl,{children:[u.jsx(ul,{children:"2023"}),u.jsx(cl,{children:"Higher Secondary - INTER SCIENCE COLLEGE, HAZARIBAGH"})]}),u.jsxs(sl,{children:[u.jsx(ul,{children:"2021"}),u.jsx(cl,{children:"Matriculation - ST.ANN'S SCHOOL, KAITHA, RAMGARH"})]})]}),u.jsx(_4,{children:e.map((t,n)=>u.jsxs(P4,{children:[u.jsx(L4,{children:t.icon}),u.jsx(I4,{children:t.number}),u.jsx(N4,{children:t.label})]},n))}),u.jsxs(T4,{href:"/resume.pdf",download:!0,children:[u.jsx(ya,{})," Download Resume"]})]})]})]})})},v4=y.section`
  padding: 6rem 0;
  min-height: 100vh;
  display: flex;
  align-items: center;
`,y4=y.div`
  width: 100%;
`,x4=y.h2`
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 4rem;
  color: ${e=>e.theme.text};
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 3px;
    background: ${e=>e.theme.primary};
  }
`,w4=y.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 4rem;
  align-items: center;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`,S4=y.div`
  display: flex;
  justify-content: center;
`,k4=y.div`
  width: 100%;
  max-width: 400px;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 10px 30px ${e=>e.theme.shadow};
`,C4=y.img`
  width: 100%;
  height: auto;
  display: block;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }
`,j4=y.div``,z4=y.h3`
  font-size: 1.8rem;
  margin-bottom: 1.5rem;
  color: ${e=>e.theme.primary};
`,Ku=y.p`
  font-size: 1.1rem;
  line-height: 1.8;
  color: ${e=>e.theme.textSecondary};
  margin-bottom: 1.5rem;
`,E4=y.div`
  margin: 2rem 0;
  padding: 1.5rem;
  background: ${e=>e.theme.cardBg};
  border-radius: 10px;
`,$4=y.h4`
  font-size: 1.3rem;
  color: ${e=>e.theme.primary};
  margin-bottom: 1rem;
`,sl=y.div`
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid ${e=>e.theme.border};
  
  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
`,ul=y.span`
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background: ${e=>e.theme.primary}20;
  color: ${e=>e.theme.primary};
  border-radius: 15px;
  font-size: 0.85rem;
  margin-bottom: 0.5rem;
`,cl=y.p`
  color: ${e=>e.theme.text};
  font-weight: 500;
`,_4=y.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  margin: 3rem 0;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`,P4=y.div`
  text-align: center;
  padding: 1.5rem;
  background: ${e=>e.theme.cardBg};
  border-radius: 10px;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`,L4=y.div`
  font-size: 2rem;
  color: ${e=>e.theme.primary};
  margin-bottom: 1rem;
`,I4=y.div`
  font-size: 2rem;
  font-weight: 700;
  color: ${e=>e.theme.text};
  margin-bottom: 0.5rem;
`,N4=y.div`
  color: ${e=>e.theme.textSecondary};
  font-size: 0.9rem;
`,T4=y.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  background: ${e=>e.theme.primary};
  color: white;
  text-decoration: none;
  border-radius: 5px;
  font-weight: 600;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    background: ${e=>e.theme.hover};
    transform: translateY(-2px);
    box-shadow: 0 5px 15px ${e=>e.theme.primary}40;
  }
`;function M4(e){return N({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"title",attr:{},child:[]},{tag:"path",attr:{d:"M16.5921 9.1962s-.354-3.298-3.627-3.39c-3.2741-.09-4.9552 2.474-4.9552 6.14 0 3.6651 1.858 6.5972 5.0451 6.5972 3.184 0 3.5381-3.665 3.5381-3.665l6.1041.365s.36 3.31-2.196 5.836c-2.552 2.5241-5.6901 2.9371-7.8762 2.9201-2.19-.017-5.2261.034-8.1602-2.97-2.938-3.0101-3.436-5.9302-3.436-8.8002 0-2.8701.556-6.6702 4.047-9.5502C7.444.72 9.849 0 12.254 0c10.0422 0 10.7172 9.2602 10.7172 9.2602z"}}]})(e)}function R4(e){return N({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"title",attr:{},child:[]},{tag:"path",attr:{d:"M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z"}}]})(e)}function D4(e){return N({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"title",attr:{},child:[]},{tag:"path",attr:{d:"M24 18.588a1.529 1.529 0 01-1.895-.72l-3.45-4.771-.5-.667-4.003 5.444a1.466 1.466 0 01-1.802.708l5.158-6.92-4.798-6.251a1.595 1.595 0 011.9.666l3.576 4.83 3.596-4.81a1.435 1.435 0 011.788-.668L21.708 7.9l-2.522 3.283a.666.666 0 000 .994l4.804 6.412zM.002 11.576l.42-2.075c1.154-4.103 5.858-5.81 9.094-3.27 1.895 1.489 2.368 3.597 2.275 5.973H1.116C.943 16.447 4.005 19.009 7.92 17.7a4.078 4.078 0 002.582-2.876c.207-.666.548-.78 1.174-.588a5.417 5.417 0 01-2.589 3.957 6.272 6.272 0 01-7.306-.933 6.575 6.575 0 01-1.64-3.858c0-.235-.08-.455-.134-.666A88.33 88.33 0 010 11.577zm1.127-.286h9.654c-.06-3.076-2.001-5.258-4.59-5.278-2.882-.04-4.944 2.094-5.071 5.264z"}}]})(e)}function O4(e){return N({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"title",attr:{},child:[]},{tag:"path",attr:{d:"M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187"}}]})(e)}function A4(e){return N({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"title",attr:{},child:[]},{tag:"path",attr:{d:"M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z"}}]})(e)}function Y0(e){return N({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"title",attr:{},child:[]},{tag:"path",attr:{d:"M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"}}]})(e)}function F4(e){return N({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"title",attr:{},child:[]},{tag:"path",attr:{d:"M13.325 0c-.907 1.116-2.442 2.302-.768 4.814.558.628.838 1.953.768 2.372 0 0 2.512-1.464.977-4.116-.907-1.395-1.326-2.582-.977-3.07zm-2.79 2.582c-.628.767-1.605 1.535-.489 3.279.35.349.489 1.256.489 1.535 0 0 1.673-.978.627-2.792-.628-.907-.906-1.743-.627-2.022zm-5.094 6a.699.699 0 0 0-.697.698c0 2.372.349 10.535 3.837 14.512.14.139.28.208.489.208h5.86c.21 0 .35-.069.489-.208 3.488-3.908 3.837-12.07 3.837-14.512a.7.7 0 0 0-.698-.699H12zm2.023 2.163h9.21c.349 0 .697.278.697.697 0 1.953-.348 7.465-2.72 10.326-.21.14-.35.208-.559.208H9.976a.633.633 0 0 1-.488-.208c-2.372-2.79-2.652-8.373-2.722-10.326 0-.35.28-.697.698-.697zm8.792 4.744s-.071.627-1.745 1.255c-2.303.837-6.348.28-6.348.28.349 1.465.906 2.86 1.743 3.907.07.14.28.209.419.209h3.489c.14 0 .279-.07.418-.209 1.186-1.395 1.745-3.558 2.024-5.442z"}}]})(e)}function B4(e){return N({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"title",attr:{},child:[]},{tag:"path",attr:{d:"M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0111.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 003.639-8.464c.01-.814-.103-1.662-.197-2.218zm-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z"}}]})(e)}function H4(e){return N({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"title",attr:{},child:[]},{tag:"path",attr:{d:"M16.405 5.501c-.115 0-.193.014-.274.033v.013h.014c.054.104.146.18.214.273.054.107.1.214.154.32l.014-.015c.094-.066.14-.172.14-.333-.04-.047-.046-.094-.08-.14-.04-.067-.126-.1-.18-.153zM5.77 18.695h-.927a50.854 50.854 0 00-.27-4.41h-.008l-1.41 4.41H2.45l-1.4-4.41h-.01a72.892 72.892 0 00-.195 4.41H0c.055-1.966.192-3.81.41-5.53h1.15l1.335 4.064h.008l1.347-4.064h1.095c.242 2.015.384 3.86.428 5.53zm4.017-4.08c-.378 2.045-.876 3.533-1.492 4.46-.482.716-1.01 1.073-1.583 1.073-.153 0-.34-.046-.566-.138v-.494c.11.017.24.026.386.026.268 0 .483-.075.647-.222.197-.18.295-.382.295-.605 0-.155-.077-.47-.23-.944L6.23 14.615h.91l.727 2.36c.164.536.233.91.205 1.123.4-1.064.678-2.227.835-3.483zm12.325 4.08h-2.63v-5.53h.885v4.85h1.745zm-3.32.135l-1.016-.5c.09-.076.177-.158.255-.25.433-.506.648-1.258.648-2.253 0-1.83-.718-2.746-2.155-2.746-.704 0-1.254.232-1.65.697-.43.508-.646 1.256-.646 2.245 0 .972.19 1.686.574 2.14.35.41.877.615 1.583.615.264 0 .506-.033.725-.098l1.325.772.36-.622zM15.5 17.588c-.225-.36-.337-.94-.337-1.736 0-1.393.424-2.09 1.27-2.09.443 0 .77.167.977.5.224.362.336.936.336 1.723 0 1.404-.424 2.108-1.27 2.108-.445 0-.77-.167-.978-.5zm-1.658-.425c0 .47-.172.856-.516 1.156-.344.3-.803.45-1.384.45-.543 0-1.064-.172-1.573-.515l.237-.476c.438.22.833.328 1.19.328.332 0 .593-.073.783-.22a.754.754 0 00.3-.615c0-.33-.23-.61-.648-.845-.388-.213-1.163-.657-1.163-.657-.422-.307-.632-.636-.632-1.177 0-.45.157-.81.47-1.085.315-.278.72-.415 1.22-.415.512 0 .98.136 1.4.41l-.213.476a2.726 2.726 0 00-1.064-.23c-.283 0-.502.068-.654.206a.685.685 0 00-.248.524c0 .328.234.61.666.85.393.215 1.187.67 1.187.67.433.305.648.63.648 1.168zm9.382-5.852c-.535-.014-.95.04-1.297.188-.1.04-.26.04-.274.167.055.053.063.14.11.214.08.134.218.313.346.407.14.11.28.216.427.31.26.16.555.255.81.416.145.094.293.213.44.313.073.05.12.14.214.172v-.02c-.046-.06-.06-.147-.105-.214-.067-.067-.134-.127-.2-.193a3.223 3.223 0 00-.695-.675c-.214-.146-.682-.35-.77-.595l-.013-.014c.146-.013.32-.066.46-.106.227-.06.435-.047.67-.106.106-.027.213-.06.32-.094v-.06c-.12-.12-.21-.283-.334-.395a8.867 8.867 0 00-1.104-.823c-.21-.134-.476-.22-.697-.334-.08-.04-.214-.06-.26-.127-.12-.146-.19-.34-.275-.514a17.69 17.69 0 01-.547-1.163c-.12-.262-.193-.523-.34-.763-.69-1.137-1.437-1.826-2.586-2.5-.247-.14-.543-.2-.856-.274-.167-.008-.334-.02-.5-.027-.11-.047-.216-.174-.31-.235-.38-.24-1.364-.76-1.644-.072-.18.434.267.862.422 1.082.115.153.26.328.34.5.047.116.06.235.107.356.106.294.207.622.347.897.073.14.153.287.247.413.054.073.146.107.167.227-.094.136-.1.334-.154.5-.24.757-.146 1.693.194 2.25.107.166.362.534.703.393.3-.12.234-.5.32-.835.02-.08.007-.133.048-.187v.015c.094.188.188.367.274.555.206.328.566.668.867.895.16.12.287.328.487.402v-.02h-.015c-.043-.058-.1-.086-.154-.133a3.445 3.445 0 01-.35-.4 8.76 8.76 0 01-.747-1.218c-.11-.21-.202-.436-.29-.643-.04-.08-.04-.2-.107-.24-.1.146-.247.273-.32.453-.127.288-.14.642-.188 1.01-.027.007-.014 0-.027.014-.214-.052-.287-.274-.367-.46-.2-.475-.233-1.238-.06-1.785.047-.14.247-.582.167-.716-.042-.127-.174-.2-.247-.303a2.478 2.478 0 01-.24-.427c-.16-.374-.24-.788-.414-1.162-.08-.173-.22-.354-.334-.513-.127-.18-.267-.307-.368-.52-.033-.073-.08-.194-.027-.274.014-.054.042-.075.094-.09.088-.072.335.022.422.062.247.1.455.194.662.334.094.066.195.193.315.226h.14c.214.047.455.014.655.073.355.114.675.28.962.46a5.953 5.953 0 012.085 2.286c.08.154.115.295.188.455.14.33.313.663.455.982.14.315.275.636.476.897.1.14.502.213.682.286.133.06.34.115.46.188.23.14.454.3.67.454.11.076.443.243.463.378z"}}]})(e)}function V4(e){return N({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"title",attr:{},child:[]},{tag:"path",attr:{d:"M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z"}}]})(e)}function U4(e){return N({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"title",attr:{},child:[]},{tag:"path",attr:{d:"M11.8992.8525C8.735.8525 6.17 3.4175 6.17 6.5817c0 2.102 1.1321 3.9398 2.8198 4.9366l1.6412-2.7849c.0411-.0699.0176-.1593-.0495-.2048-.6233-.4227-1.0328-1.137-1.0328-1.947 0-1.298 1.0524-2.3504 2.3505-2.3504 1.2981 0 2.3505 1.0524 2.3505 2.3505 0 .8098-.4095 1.5242-1.0328 1.947-.0671.0454-.0907.1348-.0495.2047l1.6414 2.785c1.6878-.9969 2.8199-2.8346 2.8199-4.9367 0-3.1642-2.5653-5.7292-5.7295-5.7292zm-6.17 10.8366C2.565 11.6891 0 14.2541 0 17.4183c0 3.1642 2.565 5.7292 5.7292 5.7292 3.1798 0 5.8074-2.6995 5.7275-5.8762H8.2313c-.0847 0-.1513.0717-.1519.1564-.0082 1.266-1.0644 2.3411-2.3502 2.3411-1.2981 0-2.3505-1.0524-2.3505-2.3505 0-1.2982 1.0524-2.3505 2.3505-2.3505.34 0 .663.0724.9547.2022.0713.0318.1566.0077.1962-.0595l1.6464-2.7935c-.8273-.4636-1.7815-.7279-2.7973-.7279zm15.4424.7614l-1.6366 2.7878c-.041.07-.0172.1594.05.2048.624.4217 1.0348 1.1354 1.0363 1.9452.0022 1.298-1.0483 2.352-2.3465 2.3542-1.298.0023-2.3523-1.0482-2.3545-2.3462-.0015-.8098.4068-1.5248 1.0294-1.9486.067-.0457.0905-.1353.0492-.2051l-1.6464-2.7818c-1.6859.9998-2.8146 2.8394-2.811 4.9415.0056 3.1641 2.575 5.7248 5.7393 5.7192 3.1641-.0054 5.7246-2.575 5.7192-5.7392-.0037-2.1022-1.139-3.938-2.8284-4.9318z"}}]})(e)}function W4(e){return N({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"title",attr:{},child:[]},{tag:"path",attr:{d:"M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z"}}]})(e)}function G4(e){return N({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"title",attr:{},child:[]},{tag:"path",attr:{d:"M4.409 6.608L7.981.255l3.572 6.353H4.409zM8.411 0l3.569 6.348L15.552 0H8.411zm4.036 17.392l3.572 6.354 3.575-6.354h-7.147zm-.608-10.284h-7.43l3.715 6.605 3.715-6.605zm.428-.25h7.428L15.982.255l-3.715 6.603zM15.589 24l-3.569-6.349L8.448 24h7.141zm-3.856-6.858H4.306l3.712 6.603 3.715-6.603zm.428-.25h7.433l-3.718-6.605-3.715 6.605z"}}]})(e)}function Q4(e){return N({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"title",attr:{},child:[]},{tag:"path",attr:{d:"M1.292 5.856L11.54 0v24l-4.095-2.378V7.603l-6.168 3.564.015-5.31zm21.43 5.311l-.014-5.31L12.46 0v24l4.095-2.378V14.87l3.092 1.788-.018-4.618-3.074-1.756V7.603l6.168 3.564z"}}]})(e)}function b4(e){return N({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"title",attr:{},child:[]},{tag:"path",attr:{d:"M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z"}}]})(e)}function Y4(e){return N({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"title",attr:{},child:[]},{tag:"path",attr:{d:"M.889.775S0 1.29 0 2.315V7.44s0 3.079 2.666 4.618c.817.472 1.384.508 1.777.334.394.628.96 1.246 1.778 1.718 2.666 1.54 2.668-1.539 2.668-1.539V7.447c0-1.027.888-1.539.888-1.539l3.557-2.054s.89-.514 1.777 0c.89.513 0 1.027 0 1.027L11.56 6.934l1.775 1.025 3.559-2.055c.052-.03.912-.495 1.773.002.89.514 0 1.026 0 1.026l-3.555 2.054s-.888.514-.888 1.54v5.124s0 1.028-.889.514c-.89-.513-.89-1.539-.89-1.539l-1.778-1.027s.001 3.08 2.668 4.619c2.667 1.539 2.666-1.54 2.666-1.54v-5.126c0-1.026.889-1.537.889-1.537l4.445-2.569s1.776-1.025-.889-2.564c-.819-.474-1.552-.704-2.177-.797-.164-.357-.565-.776-1.377-1.24-2.667-1.523-5.332-.016-5.332-.016L8.004 4.881s-.89.514-.89 1.539v5.125s0 1.027-.89.514c-.889-.514-.89-1.54-.89-1.54V5.396c0-.064.003-.127.01-.188.097-.902.879-1.353.879-1.353L4.445 2.828l-.004.002c-.052.03-.884.544-.884 1.537v5.125s-.002 1.027-.891.514c-.89-.514-.889-1.54-.889-1.54V3.343c0-1.026.889-1.54.889-1.54L.889.776zm9.78 8.735v2.053l1.778 1.025v-2.053L10.67 9.51zm8.442 2.183c-.666.005-1.332.389-1.332 1.909 0 3.039 2.666 4.619 2.666 4.619l.889.513s.89.514.89 1.54-.89.513-.89.513l-3.555-2.053v2.053l3.555 2.053S24 24.379 24 21.3c0-3.077-1.777-4.105-1.777-4.105l-1.778-1.025s-.888-.514-.888-1.54c0-1.028.888-.515.888-.515L24 16.168v-2.053l-3.555-2.05s-.667-.376-1.334-.372Z"}}]})(e)}const K4=()=>{const[e,t]=Ce.useState("all"),n=[{title:"Crypto Payment System (Hardhat 3 Beta)",description:"A blockchain-based payment system built with Hardhat 3 Beta, featuring smart contracts for secure cryptocurrency transactions. Includes Foundry-compatible Solidity unit tests, TypeScript integration tests with Mocha & Ethers.js, and deployment configurations for Sepolia testnet.",image:"https://images.unsplash.com/photo-1639762681485-074b7f938ba0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",technologies:["Hardhat 3 Beta","Solidity","Ethers.js","TypeScript","Mocha","Foundry","Sepolia Testnet","Smart Contracts"],category:"blockchain",date:"02/2026",githubLink:"https://github.com/Gautam-37/crypto-payment-system",features:["Foundry-compatible Solidity unit tests","TypeScript integration tests with Mocha","Ignition deployment module for Sepolia","Local OP mainnet simulation support","Secure payment processing with smart contracts"]},{title:"Email Spam Detection ML Model",description:"Developed a machine learning model that can detect whether an email is spam or ham using advanced classification algorithms.",image:"https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",technologies:["Python","Machine Learning","NLP","Scikit-learn"],category:"ml",date:"05/31/2024",githubLink:"https://github.com/Gautam-37/spam-detection"},{title:"Bank Management System",description:"UI-based Java application that monitors every transaction and updates it in the database in real-time.",image:"https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",technologies:["Java","MySQL","Swing","JDBC"],category:"desktop",date:"05/31/2024",githubLink:"https://github.com/Gautam-37/bank-management"},{title:"Real-Time Sign Language Detection",description:"Using different libraries and datasets to detect and interpret sign language gestures in real-time.",image:"https://images.unsplash.com/photo-1589254065878-42c9da997008?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",technologies:["Python","TensorFlow","OpenCV","MediaPipe"],category:"ml",date:"05/31/2025",githubLink:"https://github.com/Gautam-37/sign-language-detection"},{title:"FitPro System",description:"Fitness application for fitness lovers that monitors steps, exercises, and provides workout recommendations.",image:"https://images.unsplash.com/photo-1461896836934-ffe607ba8211?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",technologies:["Python","Flask","React","MongoDB"],category:"web",date:"05/31/2025",githubLink:"https://github.com/Gautam-37/fitpro"}],r=[{label:"All",value:"all"},{label:"Blockchain",value:"blockchain"},{label:"Machine Learning",value:"ml"},{label:"Desktop Apps",value:"desktop"},{label:"Web Apps",value:"web"}],i=e==="all"?n:n.filter(l=>l.category===e),o=l=>{const a=l.toLowerCase();return a.includes("solidity")?u.jsx(G4,{}):a.includes("typescript")?u.jsx(b4,{}):a.includes("mocha")?u.jsx(F4,{}):a.includes("ethers")||a.includes("ethereum")?u.jsx(Pp,{}):a.includes("web3")?u.jsx(Y4,{}):a.includes("smart contract")?u.jsx(kr,{}):a.includes("hardhat")?u.jsx(Yu,{}):a.includes("foundry")?u.jsx(Yu,{}):a.includes("python")?u.jsx(kr,{}):a.includes("javascript")?u.jsx(Y0,{}):a.includes("react")?u.jsx(kr,{}):a.includes("machine learning")?u.jsx(Dp,{}):null};return u.jsx(X4,{id:"projects",children:u.jsxs(Z4,{children:[u.jsx(J4,{children:"My Projects"}),u.jsx(q4,{children:"Real-world solutions I've built"}),u.jsx(em,{children:r.map(l=>u.jsx(tm,{$active:e===l.value,onClick:()=>t(l.value),children:l.label},l.value))}),u.jsx(nm,{children:i.map((l,a)=>u.jsxs(ws,{children:[u.jsxs(rm,{children:[u.jsx(im,{src:l.image,alt:l.title}),u.jsx(om,{children:u.jsx(lm,{children:u.jsx(am,{href:l.githubLink,target:"_blank",rel:"noopener noreferrer",children:u.jsx(ao,{})})})}),u.jsx(sm,{children:l.date})]}),u.jsxs(um,{children:[u.jsx(cm,{children:l.title}),u.jsx(dm,{children:l.description}),l.features&&u.jsxs(fm,{children:[u.jsx(pm,{children:"✨ Key Features:"}),l.features.map((s,c)=>u.jsx(mm,{children:s},c))]}),u.jsx(hm,{children:l.technologies.map((s,c)=>{const m=o(s);return u.jsxs(gm,{children:[m&&u.jsx(vm,{children:m}),s]},c)})}),u.jsx(ym,{children:u.jsxs(xm,{href:l.githubLink,target:"_blank",rel:"noopener noreferrer",children:[u.jsx(ao,{})," View Code"]})})]})]},a))})]})})},X4=y.section`
  padding: 6rem 0;
  min-height: 100vh;
`,Z4=y.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`,J4=y.h2`
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 1rem;
  color: ${e=>e.theme.text};
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 3px;
    background: ${e=>e.theme.primary};
  }
`,q4=y.p`
  text-align: center;
  color: ${e=>e.theme.textSecondary};
  margin-bottom: 3rem;
  font-size: 1.1rem;
`,em=y.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 3rem;
  flex-wrap: wrap;
`,tm=y.button`
  padding: 0.5rem 1.5rem;
  border: 2px solid ${e=>e.$active?e.theme.primary:e.theme.border};
  background: ${e=>e.$active?e.theme.primary:"transparent"};
  color: ${e=>e.$active?"white":e.theme.text};
  border-radius: 25px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;

  &:hover {
    border-color: ${e=>e.theme.primary};
    transform: translateY(-2px);
  }
`,nm=y.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`,ws=y.div`
  background: ${e=>e.theme.cardBg};
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 5px 15px ${e=>e.theme.shadow};
  transition: transform 0.3s ease;
  height: 100%;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-5px);
  }
`,rm=y.div`
  position: relative;
  overflow: hidden;
  aspect-ratio: 16/9;
`,im=y.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;

  ${ws}:hover & {
    transform: scale(1.1);
  }
`,om=y.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;

  ${ws}:hover & {
    opacity: 1;
  }
`,lm=y.div`
  display: flex;
  gap: 1.5rem;
`,am=y.a`
  color: white;
  font-size: 1.5rem;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.2);
    color: ${e=>e.theme.primary};
  }
`,sm=y.span`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: ${e=>e.theme.primary};
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
  font-size: 0.8rem;
  z-index: 2;
`,um=y.div`
  padding: 1.5rem;
  flex: 1;
  display: flex;
  flex-direction: column;
`,cm=y.h3`
  font-size: 1.3rem;
  margin-bottom: 1rem;
  color: ${e=>e.theme.text};
`,dm=y.p`
  color: ${e=>e.theme.textSecondary};
  line-height: 1.6;
  margin-bottom: 1rem;
  font-size: 0.95rem;
`,fm=y.div`
  margin: 1rem 0;
  padding: 1rem;
  background: ${e=>e.theme.background};
  border-radius: 8px;
  border-left: 3px solid ${e=>e.theme.primary};
`,pm=y.h4`
  font-size: 1rem;
  color: ${e=>e.theme.primary};
  margin-bottom: 0.75rem;
  font-weight: 600;
`,mm=y.li`
  color: ${e=>e.theme.textSecondary};
  font-size: 0.9rem;
  line-height: 1.6;
  list-style: none;
  margin-bottom: 0.5rem;
  padding-left: 0.5rem;
  position: relative;

  &::before {
    content: "→";
    color: ${e=>e.theme.primary};
    margin-right: 0.5rem;
  }
`,hm=y.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 1rem 0;
`,gm=y.span`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.25rem 0.75rem;
  background: ${e=>e.theme.background};
  color: ${e=>e.theme.textSecondary};
  border-radius: 15px;
  font-size: 0.8rem;
  border: 1px solid ${e=>e.theme.border};
  transition: all 0.3s ease;

  &:hover {
    border-color: ${e=>e.theme.primary};
    transform: translateY(-2px);
  }
`,vm=y.span`
  display: inline-flex;
  align-items: center;
  color: ${e=>e.theme.primary};
  font-size: 0.9rem;
`,ym=y.div`
  display: flex;
  gap: 1rem;
  margin-top: auto;
  padding-top: 1rem;
`,xm=y.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: ${e=>e.theme.primary};
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;
  padding: 0.5rem 1rem;
  border-radius: 5px;
  background: ${e=>e.theme.background};

  &:hover {
    color: white;
    background: ${e=>e.theme.primary};
    transform: translateY(-2px);
    box-shadow: 0 5px 15px ${e=>e.theme.primary}40;
  }
`,wm=()=>{const e=[{title:"Programming Languages",skills:[{name:"Java",icon:u.jsx(Lp,{}),level:85},{name:"C",icon:u.jsx(M4,{}),level:80},{name:"Python",icon:u.jsx(Ip,{}),level:85}]},{title:"Web Technologies",skills:[{name:"HTML",icon:u.jsx(A4,{}),level:85},{name:"CSS",icon:u.jsx(R4,{}),level:80},{name:"JavaScript",icon:u.jsx(Y0,{}),level:75}]},{title:"Database",skills:[{name:"MySQL",icon:u.jsx(H4,{}),level:75},{name:"MongoDB",icon:u.jsx(B4,{}),level:70}]},{title:"Frameworks & Tools",skills:[{name:"React",icon:u.jsx(W4,{}),level:70},{name:"Node.js",icon:u.jsx(V4,{}),level:65},{name:"Express",icon:u.jsx(D4,{}),level:65},{name:"Git",icon:u.jsx(O4,{}),level:75}]},{title:"Machine Learning",skills:[{name:"TensorFlow",icon:u.jsx(Q4,{}),level:70},{name:"OpenCV",icon:u.jsx(U4,{}),level:65},{name:"Scikit-learn",icon:u.jsx(kr,{}),level:75}]},{title:"Soft Skills",skills:[{name:"Communication",icon:u.jsx(Fp,{}),level:90},{name:"Problem-solving",icon:u.jsx(kr,{}),level:90},{name:"Adaptability",icon:u.jsx(bu,{}),level:85},{name:"Writing",icon:u.jsx(Hp,{}),level:80},{name:"Teamwork",icon:u.jsx(Qp,{}),level:90},{name:"Innovation",icon:u.jsx(bu,{}),level:85}]}];return u.jsx(Sm,{id:"skills",children:u.jsxs(km,{children:[u.jsx(Cm,{children:"My Skills"}),u.jsx(jm,{children:"Technologies and tools I work with"}),u.jsx(zm,{children:e.map((t,n)=>u.jsxs(Em,{children:[u.jsx($m,{children:t.title}),u.jsx(_m,{children:t.skills.map((r,i)=>u.jsxs(Pm,{children:[u.jsxs(Lm,{children:[u.jsx(Im,{children:r.icon}),u.jsx(Nm,{children:r.name})]}),u.jsxs(Tm,{children:[u.jsx(Mm,{$level:r.level}),u.jsxs(Rm,{children:[r.level,"%"]})]})]},i))})]},n))})]})})},Sm=y.section`
  padding: 6rem 0;
  min-height: 100vh;
  background: ${e=>e.theme.background};
`,km=y.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`,Cm=y.h2`
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 1rem;
  color: ${e=>e.theme.text};
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 3px;
    background: ${e=>e.theme.primary};
  }
`,jm=y.p`
  text-align: center;
  color: ${e=>e.theme.textSecondary};
  margin-bottom: 4rem;
  font-size: 1.1rem;
`,zm=y.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`,Em=y.div`
  background: ${e=>e.theme.cardBg};
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px ${e=>e.theme.shadow};
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`,$m=y.h3`
  font-size: 1.5rem;
  margin-bottom: 2rem;
  color: ${e=>e.theme.primary};
  text-align: center;
  padding-bottom: 1rem;
  border-bottom: 2px solid ${e=>e.theme.border};
`,_m=y.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`,Pm=y.div`
  width: 100%;
`,Lm=y.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.5rem;
`,Im=y.span`
  font-size: 1.5rem;
  color: ${e=>e.theme.primary};
  display: flex;
  align-items: center;
`,Nm=y.span`
  font-weight: 500;
  color: ${e=>e.theme.text};
  font-size: 1rem;
`,Tm=y.div`
  position: relative;
  width: 100%;
  height: 8px;
  background: ${e=>e.theme.border};
  border-radius: 4px;
  overflow: hidden;
`,Mm=y.div`
  width: ${e=>e.$level}%;
  height: 100%;
  background: linear-gradient(90deg, ${e=>e.theme.primary}, ${e=>e.theme.secondary});
  border-radius: 4px;
  transition: width 1s ease-in-out;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    width: 4px;
    height: 100%;
    background: white;
    opacity: 0.3;
  }
`,Rm=y.span`
  position: absolute;
  right: 0;
  top: -20px;
  font-size: 0.8rem;
  color: ${e=>e.theme.textSecondary};
  font-weight: 500;
`,Dm=()=>{const e=[{title:"Web Development Intern",company:"SkillCraft Technology",location:"Remote",period:"08/01/2025 - 08/31/2025",description:"Completed a web development internship with remarkable learning and growth. Was challenged, inspired, and grew personally and professionally in a supportive and enriching environment.",technologies:["Web Development","HTML","CSS","JavaScript","React","Frontend Development"],achievements:["Successfully completed 1-month intensive internship program","Worked on challenging web development projects","Grew personally and professionally in supportive environment"],certificate:{title:"Web Development Internship Certificate",issuer:"SkillCraft Technology",date:"August 2025",id:"SKILLCRAFT-WD-2025-08",file:"/certificates/WhatsApp Image 2026-02-28 at 14.03.50.jpeg"}},{title:"Web Development Intern",company:"InternPe",location:"Remote",period:"09/15/2025 - 10/12/2025",description:"Completed a web development internship gaining practical knowledge and sharpening skills in web technologies. Worked on meaningful projects and contributed to the company's efforts in an excellent learning environment.",technologies:["Web Development","HTML","CSS","JavaScript","React","Frontend Development"],achievements:["Successfully completed 4-week intensive internship program","Worked on real-world web development projects","Gained hands-on experience with modern web technologies"],certificate:{title:"Web Development Internship Certificate",issuer:"InternPe",date:"October 2025",id:"INTERNPE-WD-2025-1012",file:"/certificates/Screenshot 2026-02-28 140606.png"}},{title:"AI & ML Intern",company:"ARDENT",location:"Remote",period:"05/2025 - 06/2025",description:"Worked on machine learning projects and gained hands-on experience in AI technologies and their practical applications.",technologies:["Python","Machine Learning","Data Analysis","AI Models"],achievements:["Developed machine learning models for real-world applications","Gained practical experience in AI technologies","Worked on data analysis and model optimization"],certificates:[{title:"AI & ML Internship Certificate - Page 1",file:"/certificates/Screenshot 2026-02-28 133808.png"},{title:"AI & ML Internship Certificate - Page 2",file:"/certificates/Screenshot 2026-02-28 133839.png"}],certificateDetails:{issuer:"ARDENT",date:"June 2025",id:"ARDENT-AI-2025-001"}}];return u.jsx(Om,{id:"experience",children:u.jsxs(Am,{children:[u.jsx(Fm,{children:"Experience"}),u.jsx(Bm,{children:"My professional journey and internships"}),u.jsx(Hm,{children:e.map((t,n)=>u.jsxs(xa,{children:[u.jsx(Vm,{children:u.jsx(Op,{})}),u.jsxs(Um,{children:[u.jsxs(Wm,{children:[u.jsx(Gm,{children:t.title}),u.jsx(Qm,{children:t.company})]}),u.jsxs(bm,{children:[u.jsxs(Xu,{children:[u.jsx(Ap,{})," ",t.period]}),u.jsxs(Xu,{children:[u.jsx(G0,{})," ",t.location]})]}),u.jsx(Ym,{children:t.description}),t.achievements&&u.jsxs(Km,{children:[u.jsx(Xm,{children:"✨ Key Achievements:"}),t.achievements.map((r,i)=>u.jsx(Zm,{children:r},i))]}),u.jsx(Jm,{children:t.technologies.map((r,i)=>u.jsx(qm,{children:r},i))}),(t.company==="SkillCraft Technology"||t.company==="InternPe")&&t.certificate&&u.jsxs(Zu,{children:[u.jsxs(Ju,{children:[u.jsx(Gu,{}),u.jsx(qu,{children:"Internship Certificate"})]}),u.jsxs(ec,{children:[u.jsxs(gn,{children:[u.jsx("strong",{children:"Issuer:"})," ",t.certificate.issuer]}),u.jsxs(gn,{children:[u.jsx("strong",{children:"Date:"})," ",t.certificate.date]}),u.jsxs(gn,{children:[u.jsx("strong",{children:"ID:"})," ",t.certificate.id]})]}),u.jsxs(tc,{children:[u.jsxs(nc,{href:t.certificate.file,target:"_blank",rel:"noopener noreferrer",children:[u.jsx(Qu,{})," View Certificate"]}),u.jsxs(rc,{href:t.certificate.file,download:`${t.company.toLowerCase().replace(/\s+/g,"-")}-certificate.jpg`,children:[u.jsx(ya,{})," Download Certificate"]})]})]}),t.company==="ARDENT"&&t.certificates&&u.jsxs(Zu,{children:[u.jsxs(Ju,{children:[u.jsx(Gu,{}),u.jsx(qu,{children:"Internship Certificate"})]}),u.jsxs(ec,{children:[u.jsxs(gn,{children:[u.jsx("strong",{children:"Issuer:"})," ",t.certificateDetails.issuer]}),u.jsxs(gn,{children:[u.jsx("strong",{children:"Date:"})," ",t.certificateDetails.date]}),u.jsxs(gn,{children:[u.jsx("strong",{children:"ID:"})," ",t.certificateDetails.id]})]}),u.jsx(tc,{children:t.certificates.map((r,i)=>u.jsxs(q.Fragment,{children:[u.jsxs(nc,{href:r.file,target:"_blank",rel:"noopener noreferrer",children:[u.jsx(Qu,{})," View Page ",i+1]}),u.jsxs(rc,{href:r.file,download:`ardent-certificate-page-${i+1}.png`,children:[u.jsx(ya,{})," Download Page ",i+1]})]},i))})]})]})]},n))}),u.jsxs(eh,{children:[u.jsx(th,{children:"My Internship Announcements"}),u.jsxs(nh,{children:[u.jsxs(dl,{children:[u.jsx(fl,{children:"“"}),u.jsx(pl,{children:"I'm thrilled to share a major milestone: I've officially completed my Web Development internship at SkillCraft Technology! This experience has been a remarkable journey of learning and growth. I've been challenged, inspired, and have grown so much both personally and professionally."}),u.jsxs(ml,{children:[u.jsx("strong",{children:"SkillCraft Technology"}),u.jsx("span",{children:"Aug 2025"})]})]}),u.jsxs(dl,{children:[u.jsx(fl,{children:"“"}),u.jsx(pl,{children:"I'm thrilled to announce that I've successfully completed my internship in Web Development at InternPe! It was an incredibly valuable experience that allowed me to gain practical knowledge and sharpen my skills in the domain."}),u.jsxs(ml,{children:[u.jsx("strong",{children:"InternPe"}),u.jsx("span",{children:"Sep-Oct 2025"})]})]}),u.jsxs(dl,{children:[u.jsx(fl,{children:"“"}),u.jsx(pl,{children:"Completed my AI & ML Internship at ARDENT! Gained hands-on experience in machine learning projects and AI technologies. Grateful for the opportunity to work on meaningful projects."}),u.jsxs(ml,{children:[u.jsx("strong",{children:"ARDENT"}),u.jsx("span",{children:"May-Jun 2025"})]})]})]})]})]})})},Om=y.section`
  padding: 6rem 0;
  min-height: 100vh;
`,Am=y.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`,Fm=y.h2`
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 1rem;
  color: ${e=>e.theme.text};
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 3px;
    background: ${e=>e.theme.primary};
  }
`,Bm=y.p`
  text-align: center;
  color: ${e=>e.theme.textSecondary};
  margin-bottom: 4rem;
  font-size: 1.1rem;
`,Hm=y.div`
  position: relative;
  max-width: 800px;
  margin: 0 auto;

  &::before {
    content: '';
    position: absolute;
    left: 20px;
    top: 0;
    bottom: 0;
    width: 2px;
    background: ${e=>e.theme.primary};

    @media (min-width: 768px) {
      left: 50%;
      transform: translateX(-50%);
    }
  }
`,xa=y.div`
  position: relative;
  margin-bottom: 3rem;
  display: flex;
  align-items: flex-start;

  @media (min-width: 768px) {
    justify-content: ${e=>e.index%2===0?"flex-start":"flex-end"};
  }
`,Vm=y.div`
  position: absolute;
  left: 10px;
  width: 40px;
  height: 40px;
  background: ${e=>e.theme.primary};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  z-index: 1;

  @media (min-width: 768px) {
    left: 50%;
    transform: translateX(-50%);
  }
`,Um=y.div`
  width: calc(100% - 60px);
  margin-left: 60px;
  background: ${e=>e.theme.cardBg};
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px ${e=>e.theme.shadow};

  @media (min-width: 768px) {
    width: calc(50% - 40px);
    margin-left: 0;
    
    ${xa}:nth-child(odd) & {
      margin-right: auto;
    }
    
    ${xa}:nth-child(even) & {
      margin-left: auto;
    }
  }
`,Wm=y.div`
  margin-bottom: 1rem;
`,Gm=y.h3`
  font-size: 1.3rem;
  color: ${e=>e.theme.primary};
  margin-bottom: 0.25rem;
`,Qm=y.h4`
  font-size: 1.1rem;
  color: ${e=>e.theme.text};
  font-weight: 500;
`,bm=y.div`
  display: flex;
  gap: 1.5rem;
  margin-bottom: 1rem;
  color: ${e=>e.theme.textSecondary};
  font-size: 0.9rem;
  flex-wrap: wrap;
`,Xu=y.span`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`,Ym=y.p`
  color: ${e=>e.theme.textSecondary};
  line-height: 1.6;
  margin-bottom: 1rem;
`,Km=y.div`
  margin: 1rem 0;
  padding: 1rem;
  background: ${e=>e.theme.background};
  border-radius: 8px;
`,Xm=y.h4`
  font-size: 1rem;
  color: ${e=>e.theme.primary};
  margin-bottom: 0.75rem;
`,Zm=y.li`
  color: ${e=>e.theme.textSecondary};
  font-size: 0.95rem;
  line-height: 1.6;
  list-style: none;
  margin-bottom: 0.5rem;
  padding-left: 1.5rem;
  position: relative;

  &::before {
    content: "✓";
    color: ${e=>e.theme.primary};
    position: absolute;
    left: 0;
    font-weight: bold;
  }
`,Jm=y.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 1.5rem 0;
`,qm=y.span`
  padding: 0.25rem 0.75rem;
  background: ${e=>e.theme.background};
  color: ${e=>e.theme.primary};
  border-radius: 15px;
  font-size: 0.8rem;
  border: 1px solid ${e=>e.theme.primary};
`,Zu=y.div`
  margin-top: 1.5rem;
  padding: 1.5rem;
  background: ${e=>e.theme.background};
  border-radius: 10px;
  border-left: 4px solid ${e=>e.theme.primary};
  box-shadow: 0 2px 8px ${e=>e.theme.shadow};
`,Ju=y.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
  color: ${e=>e.theme.primary};
  font-weight: 600;

  svg {
    font-size: 1.3rem;
  }
`,qu=y.span`
  font-size: 1.1rem;
`,ec=y.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
  padding: 1rem;
  background: ${e=>e.theme.cardBg};
  border-radius: 8px;
`,gn=y.div`
  color: ${e=>e.theme.text};
  font-size: 0.95rem;

  strong {
    color: ${e=>e.theme.primary};
    margin-right: 0.5rem;
  }
`,tc=y.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
`,nc=y.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1.2rem;
  background: ${e=>e.theme.primary}10;
  color: ${e=>e.theme.primary};
  border: 1px solid ${e=>e.theme.primary};
  border-radius: 5px;
  font-size: 0.9rem;
  cursor: pointer;
  text-decoration: none;
  transition: all 0.3s ease;

  &:hover {
    background: ${e=>e.theme.primary};
    color: white;
    transform: translateY(-2px);
  }
`,rc=y.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1.2rem;
  background: ${e=>e.theme.primary};
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 0.9rem;
  cursor: pointer;
  text-decoration: none;
  transition: all 0.3s ease;

  &:hover {
    background: ${e=>e.theme.hover};
    transform: translateY(-2px);
    box-shadow: 0 4px 10px ${e=>e.theme.primary}40;
  }
`,eh=y.div`
  margin-top: 4rem;
  padding: 2rem;
  background: ${e=>e.theme.cardBg};
  border-radius: 10px;
  box-shadow: 0 5px 15px ${e=>e.theme.shadow};
`,th=y.h3`
  font-size: 1.5rem;
  text-align: center;
  margin-bottom: 2rem;
  color: ${e=>e.theme.primary};
`,nh=y.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
`,dl=y.div`
  background: ${e=>e.theme.background};
  padding: 1.5rem;
  border-radius: 8px;
  position: relative;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`,fl=y.span`
  font-size: 3rem;
  color: ${e=>e.theme.primary};
  opacity: 0.2;
  position: absolute;
  top: -5px;
  left: 10px;
  font-family: serif;
`,pl=y.p`
  color: ${e=>e.theme.text};
  font-size: 0.95rem;
  line-height: 1.6;
  margin-bottom: 1rem;
  font-style: italic;
  position: relative;
  z-index: 1;
`,ml=y.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: ${e=>e.theme.textSecondary};
  font-size: 0.85rem;
  border-top: 1px solid ${e=>e.theme.border};
  padding-top: 0.75rem;

  strong {
    color: ${e=>e.theme.primary};
  }
`,rh=()=>{const[e,t]=Ce.useState({name:"",email:"",subject:"",message:""}),[n,r]=Ce.useState(!1),[i,o]=Ce.useState(null),l=c=>{t({...e,[c.target.name]:c.target.value})},a=async c=>{c.preventDefault(),r(!0),setTimeout(()=>{r(!1),o("success"),t({name:"",email:"",subject:"",message:""}),setTimeout(()=>o(null),5e3)},2e3)},s=[{icon:u.jsx(W0,{}),label:"Email",value:"gautamkarprajapati@email.com",link:"mailto:gautamkarprajapati@email.com"},{icon:u.jsx(U0,{}),label:"LinkedIn",value:"Gautam Kumar",link:"https://www.linkedin.com/in/gautam-kumar-242426328"},{icon:u.jsx(ao,{}),label:"GitHub",value:"github.com/Gautam-37",link:"https://github.com/Gautam-37"},{icon:u.jsx(Vp,{}),label:"Phone",value:"+91 8851112144",link:"tel:+91 8851112144"},{icon:u.jsx(G0,{}),label:"Location",value:"Ramgarh, Jharkhand, India",link:"#"}];return u.jsx(ih,{id:"contact",children:u.jsxs(oh,{children:[u.jsx(lh,{children:"Get In Touch"}),u.jsx(ah,{children:"Let's work together on your next project"}),u.jsxs(sh,{children:[u.jsxs(uh,{children:[u.jsx(ch,{children:"Let's Connect!"}),u.jsx(dh,{children:"I'm always interested in hearing about new opportunities, collaborations, or just having a chat about tech. Feel free to reach out through any of these channels."}),u.jsx(fh,{children:s.map((c,m)=>u.jsxs(K0,{children:[u.jsx(ph,{children:c.icon}),u.jsxs(mh,{children:[u.jsx(hh,{children:c.label}),u.jsx(gh,{href:c.link,target:"_blank",rel:"noopener noreferrer",children:c.value})]})]},m))})]}),u.jsxs(vh,{onSubmit:a,children:[u.jsxs(hi,{children:[u.jsx(gi,{htmlFor:"name",children:"Your Name"}),u.jsx(hl,{type:"text",id:"name",name:"name",value:e.name,onChange:l,required:!0,placeholder:"John Doe"})]}),u.jsxs(hi,{children:[u.jsx(gi,{htmlFor:"email",children:"Your Email"}),u.jsx(hl,{type:"email",id:"email",name:"email",value:e.email,onChange:l,required:!0,placeholder:"john@example.com"})]}),u.jsxs(hi,{children:[u.jsx(gi,{htmlFor:"subject",children:"Subject"}),u.jsx(hl,{type:"text",id:"subject",name:"subject",value:e.subject,onChange:l,required:!0,placeholder:"Project Inquiry"})]}),u.jsxs(hi,{children:[u.jsx(gi,{htmlFor:"message",children:"Message"}),u.jsx(yh,{id:"message",name:"message",value:e.message,onChange:l,required:!0,placeholder:"Tell me about your project...",rows:"5"})]}),u.jsx(xh,{type:"submit",disabled:n,children:n?"Sending...":u.jsxs(u.Fragment,{children:["Send Message ",u.jsx(Bp,{})]})}),i==="success"&&u.jsx(wh,{children:"Message sent successfully! I'll get back to you soon."})]})]})]})})},ih=y.section`
  padding: 6rem 0;
  min-height: 100vh;
  background: ${e=>e.theme.background};
`,oh=y.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`,lh=y.h2`
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 1rem;
  color: ${e=>e.theme.text};
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 3px;
    background: ${e=>e.theme.primary};
  }
`,ah=y.p`
  text-align: center;
  color: ${e=>e.theme.textSecondary};
  margin-bottom: 4rem;
  font-size: 1.1rem;
`,sh=y.div`
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 4rem;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`,uh=y.div`
  background: ${e=>e.theme.cardBg};
  padding: 3rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px ${e=>e.theme.shadow};
`,ch=y.h3`
  font-size: 1.8rem;
  margin-bottom: 1.5rem;
  color: ${e=>e.theme.primary};
`,dh=y.p`
  color: ${e=>e.theme.textSecondary};
  line-height: 1.8;
  margin-bottom: 2.5rem;
`,fh=y.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`,K0=y.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.5rem;
  border-radius: 8px;
  transition: background 0.3s ease;

  &:hover {
    background: ${e=>e.theme.background};
  }
`,ph=y.div`
  width: 50px;
  height: 50px;
  background: ${e=>e.theme.background};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${e=>e.theme.primary};
  font-size: 1.2rem;
  transition: all 0.3s ease;

  ${K0}:hover & {
    background: ${e=>e.theme.primary};
    color: white;
    transform: scale(1.1);
  }
`,mh=y.div`
  flex: 1;
`,hh=y.div`
  font-size: 0.9rem;
  color: ${e=>e.theme.textSecondary};
  margin-bottom: 0.25rem;
`,gh=y.a`
  font-size: 1.1rem;
  color: ${e=>e.theme.text};
  text-decoration: none;
  transition: color 0.3s ease;
  word-break: break-word;

  &:hover {
    color: ${e=>e.theme.primary};
  }
`,vh=y.form`
  background: ${e=>e.theme.cardBg};
  padding: 3rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px ${e=>e.theme.shadow};
`,hi=y.div`
  margin-bottom: 1.5rem;
`,gi=y.label`
  display: block;
  margin-bottom: 0.5rem;
  color: ${e=>e.theme.text};
  font-weight: 500;
`,hl=y.input`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid ${e=>e.theme.border};
  border-radius: 5px;
  background: ${e=>e.theme.background};
  color: ${e=>e.theme.text};
  font-size: 1rem;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: ${e=>e.theme.primary};
    box-shadow: 0 0 0 3px ${e=>e.theme.primary}20;
  }

  &::placeholder {
    color: ${e=>e.theme.textSecondary};
    opacity: 0.5;
  }
`,yh=y.textarea`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid ${e=>e.theme.border};
  border-radius: 5px;
  background: ${e=>e.theme.background};
  color: ${e=>e.theme.text};
  font-size: 1rem;
  resize: vertical;
  min-height: 120px;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: ${e=>e.theme.primary};
    box-shadow: 0 0 0 3px ${e=>e.theme.primary}20;
  }

  &::placeholder {
    color: ${e=>e.theme.textSecondary};
    opacity: 0.5;
  }
`,xh=y.button`
  width: 100%;
  padding: 1rem;
  background: ${e=>e.theme.primary};
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.3s ease;

  &:hover:not(:disabled) {
    background: ${e=>e.theme.hover};
    transform: translateY(-2px);
    box-shadow: 0 5px 15px ${e=>e.theme.primary}40;
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }

  svg {
    font-size: 1.1rem;
    transition: transform 0.3s ease;
  }

  &:hover:not(:disabled) svg {
    transform: translateX(5px);
  }
`,wh=y.div`
  margin-top: 1rem;
  padding: 1rem;
  background: #00b894;
  color: white;
  border-radius: 5px;
  text-align: center;
  animation: slideIn 0.3s ease;

  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`,Sh=Ep`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: ${e=>e.theme.background};
    color: ${e=>e.theme.text};
    transition: all 0.3s ease;
    overflow-x: hidden;
  }

  ::-webkit-scrollbar {
    width: 10px;
  }

  ::-webkit-scrollbar-track {
    background: ${e=>e.theme.background};
  }

  ::-webkit-scrollbar-thumb {
    background: ${e=>e.theme.primary};
    border-radius: 5px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: ${e=>e.theme.hover};
  }

  /* Smooth section transitions */
  section {
    opacity: 0;
    transform: translateY(20px);
    animation: fadeInUp 0.6s ease forwards;
    min-height: 100vh;
    padding: 6rem 0;
    scroll-margin-top: 4rem;
  }

  @keyframes fadeInUp {
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Responsive typography */
  @media (max-width: 768px) {
    html {
      font-size: 14px;
    }
    
    section {
      padding: 4rem 0;
    }
  }

  @media (max-width: 480px) {
    html {
      font-size: 12px;
    }
  }

  /* Selection color */
  ::selection {
    background: ${e=>e.theme.primary};
    color: white;
  }

  /* Focus outline for accessibility */
  :focus {
    outline: 2px solid ${e=>e.theme.primary};
    outline-offset: 2px;
  }

  /* Remove outline for mouse users */
  :focus:not(:focus-visible) {
    outline: none;
  }

  /* Smooth transitions for interactive elements */
  button, a {
    transition: all 0.3s ease;
  }
`,kh={background:"#ffffff",text:"#2d3436",textSecondary:"#636e72",primary:"#2563eb",secondary:"#7c3aed",cardBg:"#f8fafc",border:"#e2e8f0",shadow:"rgba(0, 0, 0, 0.1)",hover:"#3b82f6"},Ch={background:"#0f172a",text:"#f1f5f9",textSecondary:"#94a3b8",primary:"#3b82f6",secondary:"#8b5cf6",cardBg:"#1e293b",border:"#334155",shadow:"rgba(0, 0, 0, 0.3)",hover:"#2563eb"};function jh(){const[e,t]=Ce.useState("light"),[n,r]=Ce.useState("home"),i=()=>{t(o=>o==="light"?"dark":"light")};return Ce.useEffect(()=>{const o=()=>{const l=["home","about","experience","projects","skills","contact"],a=window.scrollY+100;for(const s of l){const c=document.getElementById(s);if(c){const{offsetTop:m,offsetHeight:h}=c;if(a>=m&&a<m+h){r(s);break}}}};return window.addEventListener("scroll",o),()=>window.removeEventListener("scroll",o)},[]),u.jsxs(Cp,{theme:e==="light"?kh:Ch,children:[u.jsx(Sh,{}),u.jsxs(zh,{children:[u.jsx(bp,{activeSection:n,setActiveSection:r,toggleTheme:i,theme:e}),u.jsxs(Eh,{children:[u.jsx(r4,{}),u.jsx(g4,{}),u.jsx(Dm,{}),u.jsx(K4,{}),u.jsx(wm,{}),u.jsx(rh,{})]})]})]})}const zh=y.div`
  min-height: 100vh;
  background: ${e=>e.theme.background};
  color: ${e=>e.theme.text};
  transition: all 0.3s ease;
`,Eh=y.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`;gl.createRoot(document.getElementById("root")).render(u.jsx(q.StrictMode,{children:u.jsx(jh,{})}));
//# sourceMappingURL=index-0YvqcLvD.js.map
