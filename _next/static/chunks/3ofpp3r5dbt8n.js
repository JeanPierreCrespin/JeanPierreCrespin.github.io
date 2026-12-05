(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,56873,e=>{"use strict";var t=e.i(96037);function a(e,t,...n){return(globalThis.__HF_VIRTUAL_TIME__?.originalSetTimeout??setTimeout)(e,t,...n)}function n(e){(globalThis.__HF_VIRTUAL_TIME__?.originalClearTimeout??clearTimeout)(e??void 0)}var i="data-fx-chain",r=(i.slice(5),(e="frequency",t="Frequency",a=1e3,n=20,i=2e4)=>({kind:"number",key:e,label:t,unit:"Hz",min:n,max:i,step:1,default:a,scale:"log",automatable:!0})),s=(e=.707,t="Bandwidth: higher is narrower.")=>({kind:"number",key:"q",label:"Q",unit:"",min:.1,max:20,step:.01,default:e,scale:"log",automatable:!0,hint:t}),o=(e=-40,t=40,a=0)=>({kind:"number",key:"gain",label:"Gain",unit:"dB",min:e,max:t,step:.1,default:a,automatable:!0}),l={kind:"enum",key:"poles",label:"Slope",options:[{value:"1",label:"6 dB/oct"},{value:"2",label:"12 dB/oct"}],default:"2",hint:"Two poles is the usual biquad; one pole is gentler."},u=[{id:"gain",label:"Gain",group:"dynamics",description:"Raise or lower the whole signal. Automate it to duck under something else.",params:[o(-60,12,0)],web:"gain-node"},{id:"peaking",label:"Peaking EQ",group:"filter",description:"Boost or cut a band, leaving everything either side alone.",params:[r("frequency","Frequency",1e3),o(-40,40,0),s(1)],web:"biquad-peaking"},{id:"lowshelf",label:"Low Shelf",group:"filter",description:"Lift or drop everything below the corner frequency.",params:[r("frequency","Frequency",200,20,2e3),o(-40,40,0)],web:"biquad-lowshelf"},{id:"highshelf",label:"High Shelf",group:"filter",description:"Lift or drop everything above the corner frequency.",params:[r("frequency","Frequency",4e3,500,2e4),o(-40,40,0)],web:"biquad-highshelf"},{id:"highpass",label:"High-pass",group:"filter",description:"Remove low frequencies: the usual fix for rumble on a voice.",params:[r("frequency","Cutoff",300,20,2e4),s(.707),l],web:"biquad-highpass"},{id:"lowpass",label:"Low-pass",group:"filter",description:"Remove high frequencies, which darkens or muffles a track.",params:[r("frequency","Cutoff",8e3,100,2e4),s(.707),l],web:"biquad-lowpass"},{id:"compressor",label:"Compressor",group:"dynamics",description:"Pull loud parts down so the quiet ones can come up.",params:[{kind:"number",key:"threshold",label:"Threshold",unit:"dB",min:-60,max:0,step:.5,default:-24,hint:"Level above which the compressor starts working."},{kind:"number",key:"ratio",label:"Ratio",unit:":1",min:1,max:20,step:.1,default:4},{kind:"number",key:"attack",label:"Attack",unit:"ms",min:.01,max:2e3,step:.1,default:20,scale:"log"},{kind:"number",key:"release",label:"Release",unit:"ms",min:.01,max:9e3,step:1,default:250,scale:"log"},{kind:"number",key:"knee",label:"Knee",unit:"",min:1,max:8,step:.01,default:2.83,hint:"1 is a hard corner; higher eases into it."},{kind:"number",key:"makeup",label:"Makeup",unit:"dB",min:0,max:36,step:.1,default:0},{kind:"number",key:"mix",label:"Mix",unit:"",min:0,max:1,step:.01,default:1,hint:"Below 1 blends the dry signal back in."}],web:"worklet-compressor"},{id:"limiter",label:"Limiter",group:"dynamics",description:"Peak limiter that follows the signal's level. It has no lookahead, so a fast peak or an inter-sample peak can pass the ceiling; use the true-peak limiter for a delivery limit.",params:[{kind:"number",key:"limit",label:"Ceiling",unit:"dB",min:-24,max:0,step:.1,default:-1},{kind:"number",key:"attack",label:"Attack",unit:"ms",min:.1,max:80,step:.1,default:5},{kind:"number",key:"release",label:"Release",unit:"ms",min:1,max:8e3,step:1,default:50,scale:"log"},{kind:"number",key:"level_out",label:"Output",unit:"dB",min:-24,max:24,step:.1,default:0}],web:"worklet-limiter"},{id:"truepeak",label:"True-peak limiter",group:"dynamics",description:"Lookahead limiter that holds a 4x estimate of the inter-sample peak at a dBTP ceiling; full-band noise can land up to about 1.7 dB above it. Adds lookahead plus about 0.3 ms of latency.",params:[{kind:"number",key:"ceiling",label:"Ceiling",unit:"dBTP",min:-24,max:0,step:.1,default:-1,hint:"Target true peak, measured on a 4x oversampled signal. Dense full-band sound can end up to about 1.7 dB above it."},{kind:"number",key:"lookahead",label:"Lookahead",unit:"ms",min:.5,max:10,step:.1,default:3,hint:"How far ahead the gain starts falling. Longer is smoother and adds the same latency."},{kind:"number",key:"release",label:"Release",unit:"ms",min:10,max:2e3,step:1,default:80,scale:"log"}],web:"worklet-truepeak"},{id:"gate",label:"Noise Gate",group:"dynamics",description:"Silence the track when it drops below the threshold.",params:[{kind:"number",key:"threshold",label:"Threshold",unit:"dB",min:-80,max:0,step:.5,default:-35},{kind:"number",key:"range",label:"Range",unit:"dB",min:-80,max:0,step:.5,default:-24,hint:"How far down the gate pulls when closed."},{kind:"number",key:"ratio",label:"Ratio",unit:":1",min:1,max:20,step:.1,default:10},{kind:"number",key:"attack",label:"Attack",unit:"ms",min:.01,max:9e3,step:.1,default:1,scale:"log"},{kind:"number",key:"release",label:"Release",unit:"ms",min:.01,max:9e3,step:1,default:100,scale:"log"},{kind:"number",key:"knee",label:"Knee",unit:"",min:1,max:8,step:.01,default:2.83}],web:"worklet-gate"},{id:"saturate",label:"Saturation",group:"nonlinear",description:"Soft-clip the waveform for warmth or outright distortion.",params:[{kind:"enum",key:"type",label:"Curve",options:[{value:"tanh",label:"Tanh"},{value:"atan",label:"Arctan"},{value:"cubic",label:"Cubic"},{value:"exp",label:"Exponential"},{value:"alg",label:"Algebraic"},{value:"quintic",label:"Quintic"},{value:"sin",label:"Sine"},{value:"erf",label:"Error function"},{value:"hard",label:"Hard clip"}],default:"tanh"},{kind:"number",key:"threshold",label:"Threshold",unit:"dB",min:-40,max:0,step:.1,default:-6},{kind:"number",key:"output",automatable:!0,label:"Output",unit:"dB",min:-24,max:24,step:.1,default:0},{kind:"number",key:"oversample",label:"Oversample",unit:"x",min:1,max:8,step:1,default:4,hint:"Higher costs more but keeps aliasing down."}],web:"waveshaper"},{id:"bitcrush",label:"Bitcrush",group:"nonlinear",description:"Drop bit depth and sample rate for a lo-fi, digital sound.",params:[{kind:"number",key:"bits",label:"Bit depth",unit:"bit",min:1,max:32,step:.1,default:8},{kind:"number",key:"samples",label:"Sample hold",unit:"x",min:1,max:250,step:1,default:1,hint:"Repeats each sample N times, a crude downsample."},{kind:"number",key:"mix",label:"Mix",unit:"",min:0,max:1,step:.01,default:1}],web:"worklet-bitcrush"},{id:"pitchshift",label:"Pitch shift",group:"time",description:"Shifts pitch up or down without changing playback speed. Adds ~50 ms of latency.",params:[{kind:"number",key:"semitones",label:"Semitones",unit:"st",min:-12,max:12,step:1,default:0},{kind:"number",key:"mix",label:"Mix",unit:"",min:0,max:1,step:.01,default:1}],web:"worklet-pitchshift"},{id:"delay",label:"Delay",group:"time",description:"Repeating echoes behind the dry signal.",params:[{kind:"number",key:"time",automatable:!0,label:"Time",unit:"ms",min:1,max:5e3,step:1,default:250,scale:"log"},{kind:"number",key:"feedback",automatable:!0,label:"Feedback",unit:"",min:.01,max:.95,step:.01,default:.35},{kind:"number",key:"mix",automatable:!0,label:"Mix",unit:"",min:0,max:1,step:.01,default:.4}],web:"delay-feedback"},{id:"chorus",label:"Chorus",group:"time",description:"Detuned copies of the signal for width and thickness.",params:[{kind:"number",key:"delay",automatable:!0,label:"Delay",unit:"ms",min:1,max:100,step:.1,default:7},{kind:"number",key:"depth",automatable:!0,label:"Depth",unit:"ms",min:0,max:10,step:.01,default:2},{kind:"number",key:"speed",automatable:!0,label:"Rate",unit:"Hz",min:.01,max:10,step:.01,default:1},{kind:"number",key:"mix",automatable:!0,label:"Mix",unit:"",min:0,max:1,step:.01,default:.5}],web:"chorus-lfo"},{id:"phaser",label:"Phaser",group:"time",description:"Sweeping notches moving through the spectrum.",params:[{kind:"number",key:"in_gain",automatable:!0,label:"Input",unit:"",min:0,max:1,step:.01,default:.4},{kind:"number",key:"out_gain",automatable:!0,label:"Output",unit:"",min:0,max:2,step:.01,default:.74},{kind:"number",key:"delay",label:"Delay",unit:"ms",min:.1,max:5,step:.1,default:3},{kind:"number",key:"decay",label:"Decay",unit:"",min:0,max:.99,step:.01,default:.4},{kind:"number",key:"speed",automatable:!0,label:"Rate",unit:"Hz",min:.1,max:2,step:.01,default:.5},{kind:"enum",key:"type",label:"Waveform",options:[{value:"0",label:"Triangular"},{value:"1",label:"Sinusoidal"}],default:"0"}],web:"allpass-phaser"},{id:"reverb",label:"Reverb",group:"time",description:"Room tail. Both ends convolve the same generated impulse, so preview matches render.",params:[{kind:"number",key:"size",label:"Room size",unit:"",min:.05,max:1,step:.01,default:.7},{kind:"number",key:"damping",label:"Damping",unit:"",min:0,max:1,step:.01,default:.5,hint:"Higher rolls the top off the tail faster."},{kind:"number",key:"wet",automatable:!0,label:"Wet",unit:"",min:0,max:1,step:.01,default:.35},{kind:"number",key:"dry",automatable:!0,label:"Dry",unit:"",min:0,max:1,step:.01,default:.7}],web:"convolver"}],c=new Map(u.map(e=>[e.id,e]));function h(e,t){let a=c.get(e);if(!a)return{};let n={};for(let e of a.params){let a=t?.[e.key];if("enum"===e.kind){let t=e.options.some(e=>e.value===a);n[e.key]=t?a:e.default;continue}let i="number"==typeof a?a:"string"==typeof a&&""!==a.trim()?Number(a):0/0;n[e.key]=Number.isFinite(i)?Math.min(e.max,Math.max(e.min,i)):e.default}return n}u.map(e=>e.id);var d=class extends Error{constructor(e){super(e),this.name="AudioFxChainError"}};function p(e){return e.nodes.filter(e=>!1!==e.enabled)}function m(e,t){if("object"!=typeof e||null===e)throw new d(`Node ${t} is not an object.`);if("string"!=typeof e.type||!c.has(e.type))throw new d(`Node ${t} has unknown effect type: ${String(e.type)}`);var a={type:e.type,id:f(e.id),fromCarve:g(e.fromCarve),fromPreset:f(e.fromPreset),label:f(e.label),fromEq:f(e.fromEq),fromLeveller:g(e.fromLeveller),presetAmount:function(e){if(!("number"!=typeof e||!Number.isFinite(e)))return Math.min(1,Math.max(0,e))}(e.presetAmount),enabled:!1!==e.enabled,params:h(e.type,e.params??void 0)};for(let e of Object.keys(a))void 0===a[e]&&delete a[e];return a}function f(e){return"string"==typeof e&&e?e:void 0}function g(e){return!0===e||void 0}function b(e){return Number.isFinite(e)?Math.max(0,Math.min(3.9810717055349722,e)):1}var y="data-automation",v=(y.slice(5),class extends Error{constructor(e){super(e),this.name="AudioAutomationError"}}),_="volume",w="rate";function k(e){if(e===_)return{kind:"volume"};if(e===w)return{kind:"rate"};let t=e.split(".");if(3===t.length&&"fx"===t[0]&&t[1]===x){let e=t[2];return e?{kind:"preset",presetId:e}:null}if(3!==t.length||"fx"!==t[0])return null;let[,a,n]=t;return a&&n?{kind:"fx",nodeId:a,param:n}:null}var x="preset",M={min:0,max:1,step:.01,unit:"",label:"Amount",scale:"linear",default:1},A={min:0,max:3.9810717055349722,step:.01,unit:"",label:"Volume",scale:"linear",default:1};function S(e){return!!e.curve||void 0!==e.viaX&&void 0!==e.viaY}function T(e,t,a=!1){let n=b(t),i=b(n*e);return a&&n>0?i/n:i}var R={min:t.c,max:t.d,step:.05,unit:"x",label:"Speed",scale:"log",default:1};function G(e,t){var a;let n=k(e);if(!n)return null;if("volume"===n.kind)return A;if("rate"===n.kind)return R;if("preset"===n.kind)return t?.nodes.some(e=>e.fromPreset===n.presetId)?{...M,label:`${n.presetId} \xb7 Amount`}:null;let i=t?.nodes.find(e=>e.id===n.nodeId);if(!i)return null;let r=(a=i.type,c.get(a)),s=r?.params.find(e=>e.key===n.param);return s&&"number"===s.kind?{min:s.min,max:s.max,step:s.step,unit:s.unit,label:`${r?.label??i.type} \xb7 ${s.label}`,scale:"log"===s.scale&&s.min>0?"log":"linear",default:s.default}:null}function C(e){if("number"==typeof e)return Number.isFinite(e)?e:null;if("string"==typeof e&&""!==e.trim()){let t=Number(e);return Number.isFinite(t)?t:null}return null}function P(e,t){let a=C(e),n=C(t);if(null===a||null===n)return null;let i=e=>Math.min(.999,Math.max(.001,e)),r=i(a),s=i(n);return 1e-6>Math.abs(r-s)?null:{x:r,y:s}}function N(e,t){let a=e.map(e=>{var a;let n,i,r,s,o;return n=C(e?.t),i=C(e?.v),null===n||null===i?null:{t:Math.max(0,n),v:t?Math.min(t.max,Math.max(t.min,i)):i,...(a=e,s=null===(r=C(a?.curve))||0===r?0:Math.min(1,Math.max(-1,r)),o=P(a?.viaX,a?.viaY),{...s?{curve:s}:{},...o?{viaX:o.x,viaY:o.y}:{}})}}).filter(e=>null!==e).sort((e,t)=>e.t-t.t),n=[];for(let e of a)n.length>0&&n[n.length-1].t===e.t?n[n.length-1]=e:n.push(e);return n.slice(0,512)}function E(e){let t;try{t=JSON.parse(e)}catch(e){throw new v(`Automation is not valid JSON: ${e.message}`)}if("object"!=typeof t||null===t)throw new v("Automation must be a JSON object.");let a=t;if(1!==a.version)throw new v(`Unsupported automation version: ${String(a.version)}`);if(!Array.isArray(a.lanes))throw new v("Automation is missing a `lanes` array.");return function(e){let t=[];for(let a of e.lanes){if(!k(a.target))continue;let e=a.target===_?A:a.target===w?R:null,n=N(a.points??[],e);n.length>0&&t.push({target:a.target,points:n})}return{version:1,lanes:t}}({version:1,lanes:a.lanes.map((e,t)=>{if("object"!=typeof e||null===e)throw new v(`Lane ${t} is not an object.`);if("string"!=typeof e.target||!k(e.target))throw new v(`Lane ${t} has an unreadable target: ${String(e.target)}`);if(!Array.isArray(e.points))throw new v(`Lane ${t} is missing a \`points\` array.`);return{target:e.target,points:e.points}})})}function D(e,t,a="linear"){var n,i,r,s,o;let l,u=e.points;if(0===u.length)return 0;let c=u[0];if(t<=c.t)return c.v;let h=u[u.length-1];if(t>=h.t)return h.v;let d=0,p=u.length-1;for(;p-d>1;){let e=d+p>>1;u[e].t<=t?d=e:p=e}let m=u[d],f=u[p],g=f.t-m.t;return g<=0?f.v:(r=m.v,s=f.v,n=(t-m.t)/g,o=(l=P(m.viaX,m.viaY))?function(e,t,a){let n,i,r,{cx:s,cy:o,w:l}=(r=Math.min(1e6,Math.max(1,(n=t-.5)>0?n/(.999-t):n<0?-n/(t-(1-.999)):0,(i=a-.5)>0?i/(.999-a):i<0?-i/(a-(1-.999)):0)),{cx:t+n/r,cy:a+i/r,w:r}),u=2-2*l,c=function(e,t,a){if(1e-12>Math.abs(e))return 1e-12>Math.abs(t)?a:-a/t;let n=Math.sqrt(Math.max(0,t*t-4*e*a)),i=(-t+n)/(2*e),r=(-t-n)/(2*e),s=e=>e>=-1e-9&&e<=1+1e-9;return s(i)?Math.min(1,Math.max(0,i)):s(r)?Math.min(1,Math.max(0,r)):a}(e*u-1+2*l*s,-e*u-2*l*s,e),h=1-c,d=h*h+2*l*c*h+c*c;return d>0?(2*l*o*c*h+c*c)/d:e}(Math.min(1,Math.max(0,n)),l.x,l.y):(i=m.curve)?Math.pow(n,Math.pow(2,2*i)):n,"log"===a&&r>0&&s>0?Math.exp(Math.log(r)+(Math.log(s)-Math.log(r))*o):r+(s-r)*o)}var q=e=>e;function I(e){for(let t of e)t.param.cancelScheduledValues(0)}function L(e){for(let t of e){let e=t.param.value;I([t]),t.param.value=e}}function B(e,t,a,n){if(0!==t.points.length)for(let r of e){if(I([r]),function(e){return e.points.length<=1||e.points.every(t=>t.v===e.points[0].v)}(t)){let e=(r.map??q)(t.points[0].v);r.param.setValueAtTime(e,n.scheduledAt);continue}var i=r.param;for(let e of function(e,t,a,n){let i=[];for(let r=0;r+1<e.points.length;r+=1)i.push(...function(e,t,a,n,i){let{scheduledAt:r,elapsed:s,rate:o}=n,l=i??q,u=e=>r+(e-s)/o,c=e.points[t],h=e.points[t+1],d=u(h.t),p=Math.max(r,u(c.t));if(d<=p)return[];let m=Math.max(c.t,s),f=S(c)||"linear"!==a||i?function(e,t,a,n,i="linear"){let r=Math.max(2,Math.floor(n)),s=new Float32Array(r),o=a-t;for(let a=0;a<r;a+=1)s[a]=D(e,t+o*a/(r-1),i);return s}(e,m,h.t,Math.min(4096,Math.max(8,Math.ceil((d-p)*100))),a):[D(e,m,a),h.v],g=f.length-1;return Array.from(f,(e,t)=>({kind:0===t?"set":"ramp",time:t===g?d:p+(d-p)*t/g,value:l(e)}))}(e,r,t,a,n));let r=i[0];return(!r||r.time>a.scheduledAt)&&i.unshift({kind:"set",time:a.scheduledAt,value:(n??q)(D(e,a.elapsed,t))}),i}(t,a,n,r.map))"set"===e.kind?i.setValueAtTime(e.value,e.time):i.linearRampToValueAtTime(e.value,e.time)}}var F=`
const dbToLin = (db) => Math.pow(10, db / 20);

/**
 * One-pole envelope followers, one per channel.
 *
 * Per channel matters: the followers advance once per sample, so a single shared
 * follower stepped once per channel per sample. On stereo that ran a 20 ms attack
 * as 10 ms, and gave the right channel a gain computed from an envelope that had
 * already traversed the left, so the two channels ducked by different amounts
 * from the same input and the image pumped.
 */
class EnvBank {
  constructor(attackMs, releaseMs) { this.set(attackMs, releaseMs); this.values = []; }
  set(attackMs, releaseMs) {
    this.a = Math.exp(-1 / (sampleRate * Math.max(1e-5, attackMs / 1000)));
    this.r = Math.exp(-1 / (sampleRate * Math.max(1e-5, releaseMs / 1000)));
  }
  push(ch, x) {
    const prev = this.values[ch] ?? 0;
    const m = Math.abs(x);
    const c = m > prev ? this.a : this.r;
    const next = m + c * (prev - m);
    this.values[ch] = next;
    return next;
  }
}

/** Soft-knee gain computer in dB, matching acompressor's shape. */
function kneeGain(envDb, thresholdDb, ratio, kneeDb) {
  const over = envDb - thresholdDb;
  if (kneeDb > 0 && over > -kneeDb && over < kneeDb) {
    const t = (over + kneeDb) / (2 * kneeDb);
    return -((1 - 1 / ratio) * kneeDb * t * t);
  }
  return over > 0 ? -(over * (1 - 1 / ratio)) : 0;
}

// log10/exp per sample is the single most expensive thing a dynamics processor
// can do on the audio thread, and every sample below the knee needs neither:
// its gain is exactly unity. Comparing envelopes in the linear domain lets the
// quiet majority of samples skip the transcendentals entirely.
const LN10_OVER_20 = Math.LN10 / 20;
const dbToLinFast = (db) => Math.exp(db * LN10_OVER_20);

class HfCompressor extends AudioWorkletProcessor {
  constructor(o) {
    super();
    this.p = o.processorOptions || {};
    this.env = new EnvBank(this.p.attack ?? 20, this.p.release ?? 250);
    this.port.onmessage = (e) => {
      if (e.data && e.data.__hfDispose) { this.dead = true; return; }
      this.p = { ...this.p, ...e.data };
      this.env.set(this.p.attack ?? 20, this.p.release ?? 250);
    };
  }
  process(inputs, outputs) {
    if (this.dead) return false;
    const i = inputs[0], o = outputs[0];
    if (!i || !i.length) return true;
    const p = this.p;
    const makeup = dbToLin(p.makeup ?? 0);
    const mix = p.mix ?? 1;
    // Knee is expressed as a ratio in FFmpeg; convert to dB width.
    const kneeDb = 20 * Math.log10(Math.max(1.0001, p.knee ?? 2.83));
    const thresholdDb = p.threshold ?? -24;
    const ratio = p.ratio ?? 4;
    // Below this the gain computer returns unity, so the sample needs no
    // logarithm at all.
    const kneeStartLin = dbToLin(thresholdDb - kneeDb);
    const dry = 1 - mix;
    for (let ch = 0; ch < i.length; ch++) {
      const inp = i[ch], out = o[ch];
      for (let n = 0; n < inp.length; n++) {
        const x = inp[n];
        // Per-channel follower, and the sub-knee shortcut: below the knee the
        // gain is exactly unity, so the sample needs no logarithm at all.
        const env = this.env.push(ch, x);
        if (env <= kneeStartLin) {
          out[n] = x * makeup * mix + x * dry;
          continue;
        }
        const envDb = 20 * Math.log10(env);
        const g = dbToLinFast(kneeGain(envDb, thresholdDb, ratio, kneeDb));
        out[n] = x * g * makeup * mix + x * dry;
      }
    }
    return true;
  }
}
registerProcessor("hf-compressor", HfCompressor);

class HfLimiter extends AudioWorkletProcessor {
  constructor(o) {
    super();
    this.p = o.processorOptions || {};
    this.env = new EnvBank(this.p.attack ?? 5, this.p.release ?? 50);
    this.port.onmessage = (e) => {
      if (e.data && e.data.__hfDispose) { this.dead = true; return; }
      this.p = { ...this.p, ...e.data };
      this.env.set(this.p.attack ?? 5, this.p.release ?? 50);
    };
  }
  process(inputs, outputs) {
    if (this.dead) return false;
    const i = inputs[0], o = outputs[0];
    if (!i || !i.length) return true;
    const ceiling = dbToLin(this.p.limit ?? -1);
    const outGain = dbToLin(this.p.level_out ?? 0);
    for (let ch = 0; ch < i.length; ch++) {
      const inp = i[ch], out = o[ch];
      for (let n = 0; n < inp.length; n++) {
        const x = inp[n];
        const env = this.env.push(ch, x);
        // Only ever attenuate: a limiter that can raise level is a compressor.
        const g = env > ceiling ? ceiling / env : 1;
        out[n] = x * g * outGain;
      }
    }
    return true;
  }
}
registerProcessor("hf-limiter", HfLimiter);

class HfGate extends AudioWorkletProcessor {
  constructor(o) {
    super();
    this.p = o.processorOptions || {};
    this.env = new EnvBank(this.p.attack ?? 1, this.p.release ?? 100);
    this.gains = [];
    this.port.onmessage = (e) => {
      if (e.data && e.data.__hfDispose) { this.dead = true; return; }
      this.p = { ...this.p, ...e.data };
      this.env.set(this.p.attack ?? 1, this.p.release ?? 100);
    };
  }
  process(inputs, outputs) {
    if (this.dead) return false;
    const i = inputs[0], o = outputs[0];
    if (!i || !i.length) return true;
    const p = this.p;
    const threshold = dbToLin(p.threshold ?? -35);
    const floor = dbToLin(p.range ?? -24);
    const ratio = p.ratio ?? 10;
    // Knee is declared in the registry as a ratio, like the compressor's; a
    // hard threshold ignored it and chattered on material sitting right at the
    // gate point.
    const kneeDb = 20 * Math.log10(Math.max(1.0001, p.knee ?? 2.83));
    const kneeLin = dbToLin((p.threshold ?? -35) + kneeDb);
    for (let ch = 0; ch < i.length; ch++) {
      const inp = i[ch], out = o[ch];
      for (let n = 0; n < inp.length; n++) {
        const x = inp[n];
        const env = this.env.push(ch, x);
        let target = 1;
        // Above the threshold the gate is fully open; skip the pow entirely.
        if (env < threshold) {
          const under = env > 1e-9 ? threshold / env : 1e9;
          target = Math.max(floor, 1 / Math.pow(under, ratio - 1));
          if (!isFinite(target)) target = floor;
        }
        // Smooth toward the target so the gate does not click on every sample.
        const held = this.gains[ch] ?? 1;
        const c = target < held ? this.env.r : this.env.a;
        const smoothed = target + c * (held - target);
        this.gains[ch] = smoothed;
        out[n] = x * smoothed;
      }
    }
    return true;
  }
}
registerProcessor("hf-gate", HfGate);

class HfBitcrush extends AudioWorkletProcessor {
  constructor(o) {
    super();
    this.p = o.processorOptions || {};
    this.holds = [];
    this.held = [];
    this.start = Math.round((this.p.__hfElapsed ?? 0) * sampleRate);
    this.port.onmessage = (e) => {
      if (e.data && e.data.__hfDispose) { this.dead = true; return; }
      this.p = { ...this.p, ...e.data };
    };
  }
  process(inputs, outputs) {
    if (this.dead) return false;
    const i = inputs[0], o = outputs[0];
    if (!i || !i.length) return true;
    const p = this.p;
    const levels = Math.pow(2, (p.bits ?? 8) - 1);
    const step = Math.max(1, Math.round(p.samples ?? 1));
    const mix = p.mix ?? 1;
    for (let ch = 0; ch < i.length; ch++) {
      const inp = i[ch], out = o[ch];
      // Primed from the input: a counter seeded mid-hold would otherwise play 0 until it wraps.
      if (this.held[ch] === undefined) this.held[ch] = Math.round(inp[0] * levels) / levels;
      // The hold counter runs from the file's first sample, so a node built part-way in starts where it would be.
      if (this.holds[ch] === undefined) this.holds[ch] = this.start % step;
      for (let n = 0; n < inp.length; n++) {
        // Per channel: advancing one shared counter only on the last channel
        // left every earlier channel either unheld or frozen for a whole
        // 128-sample quantum, clicking once a block.
        if (this.holds[ch] === 0) this.held[ch] = Math.round(inp[n] * levels) / levels;
        out[n] = this.held[ch] * mix + inp[n] * (1 - mix);
        this.holds[ch] = (this.holds[ch] + 1) % step;
      }
    }
    return true;
  }
}
registerProcessor("hf-bitcrush", HfBitcrush);

/** Linear-interpolated read, \`delaySamples\` behind the write head. */
function readTap(ring, write, delaySamples) {
  const len = ring.length;
  const pos = (write - 1 - delaySamples + len) % len;
  const i0 = Math.floor(pos);
  const frac = pos - i0;
  const i1 = (i0 + 1) % len;
  return ring[i0] * (1 - frac) + ring[i1] * frac;
}

/** Equal-power-ish crossfade, zero at a tap's reset point, which hides the splice. */
function xfade(phase) {
  return Math.sin(Math.PI * phase);
}

/**
 * Dual-tap granular delay line: two read taps 180\xb0 apart in a 100 ms grain,
 * each sweeping at a speed relative to the write head that shifts pitch
 * without changing duration. One tap is always fading in as the other fades
 * out, which hides the splice each tap makes when it wraps.
 *
 * write/phase are block-level state, advanced once per SAMPLE across all
 * channels together (not once per channel). Advancing them inside the
 * per-channel loop would move the tap 2x/4x too fast on a stereo/quad input.
 */
class HfPitchshift extends AudioWorkletProcessor {
  constructor(o) {
    super();
    this.p = o.processorOptions || {};
    this.grain = Math.round(sampleRate * 0.1);
    this.buf = [];
    this.write = 0;
    // The taps sweep at a constant rate from the start of the file, so a node built
    // part-way in joins the sweep where it would already be.
    const ratio0 = Math.pow(2, Math.max(-12, Math.min(12, this.p.semitones ?? 0)) / 12);
    const turns = (this.p.__hfElapsed ?? 0) * sampleRate * ((1 - ratio0) / this.grain);
    this.phase = turns - Math.floor(turns);
    // Samples written so far, capped at one grain. The taps read up to a grain
    // behind the write head, so until this fills they would read the ring's
    // zeros, so the head of every clip came out attenuated or silent.
    this.filled = 0;
    // How much of the wet (pitch-shifted) path is currently in the output, and
    // where it is heading. Crossing between dry and wet is a ~50 ms jump in the
    // signal, so it is RAMPED rather than switched: a hard swap either way is a
    // click. Ramping in both directions is also what lets a node return to true
    // bypass at semitones 0. A one-way latch left preview stuck with the delay
    // that the render, building a fresh node from the attribute, does not have.
    this.wet = 0;
    this.wetTarget = 0;
    // ~15 ms one-pole, short enough to feel immediate on a slider drag and long
    // enough that the splice is inaudible.
    this.wetCoef = Math.exp(-1 / (sampleRate * 0.015));
    this.port.onmessage = (e) => {
      if (e.data && e.data.__hfDispose) { this.dead = true; return; }
      this.p = { ...this.p, ...e.data };
    };
  }
  process(inputs, outputs) {
    if (this.dead) return false;
    const i = inputs[0], o = outputs[0];
    if (!i || !i.length) return true;
    const p = this.p;
    const semitones = Math.max(-12, Math.min(12, p.semitones ?? 0));
    const mix = Math.max(0, Math.min(1, p.mix ?? 1));
    const grain = this.grain;
    const ringLen = grain * 2;
    const n = i[0] ? i[0].length : 0;
    for (let ch = 0; ch < i.length; ch++) {
      if (!this.buf[ch]) this.buf[ch] = new Float32Array(ringLen);
    }

    // Nothing to shift, or mixed fully out. The grain delay is ~grain/2
    // whatever the ratio, so at semitones=0 this degenerated into a pure 50 ms
    // delay of the signal, while the copy for that exact setting reads
    // "Unchanged pitch".
    this.wetTarget = semitones === 0 ? 0 : mix;

    // Fully dry AND settled: take the cheap transparent path. The ring keeps
    // filling, so a later shift does not start cold.
    if (this.wetTarget === 0 && this.wet < 1e-4) {
      this.wet = 0;
      let w = this.write;
      for (let s = 0; s < n; s++) {
        for (let ch = 0; ch < i.length; ch++) {
          const x = i[ch][s];
          this.buf[ch][w] = x;
          o[ch][s] = x;
        }
        w = (w + 1) % ringLen;
      }
      this.write = w;
      this.filled = Math.min(grain, this.filled + n);
      return true;
    }

    const ratio = Math.pow(2, semitones / 12);
    const inc = (1 - ratio) / grain;
    let write = this.write, phase = this.phase, filled = this.filled, wetNow = this.wet;
    const target = this.wetTarget, coef = this.wetCoef;
    for (let s = 0; s < n; s++) {
      phase += inc;
      phase -= Math.floor(phase);
      const phaseB = (phase + 0.5) % 1;
      const gA = xfade(phase), gB = xfade(phaseB);
      // Ramp the wet path in as the ring fills rather than reading zeros:
      // 100 ms of unshifted audio at the head of a clip beats 50 ms of silence.
      const warm = filled >= grain ? 1 : filled / grain;
      wetNow = target + coef * (wetNow - target);
      const wetMix = wetNow * warm;
      for (let ch = 0; ch < i.length; ch++) {
        const ring = this.buf[ch];
        const inp = i[ch], out = o[ch];
        const x = inp[s];
        ring[write] = x;
        const wet =
          readTap(ring, write, phase * grain) * gA + readTap(ring, write, phaseB * grain) * gB;
        out[s] = x * (1 - wetMix) + wet * wetMix;
      }
      write = (write + 1) % ringLen;
      if (filled < grain) filled++;
    }
    this.write = write;
    this.phase = phase;
    this.filled = filled;
    this.wet = wetNow;
    return true;
  }
}
registerProcessor("hf-pitchshift", HfPitchshift);

const TP_OS = 4;
const TP_HALF = 64;
const TP_BRANCH = 33;
const TP_DELAY = 16;

function besselI0(x) {
  let sum = 1, term = 1;
  for (let k = 1; k < 40; k++) {
    term *= (x / (2 * k)) * (x / (2 * k));
    sum += term;
  }
  return sum;
}

/** Kaiser-windowed sinc, one array per polyphase branch, newest tap first. */
function tpBranches() {
  const beta = 6;
  const norm = besselI0(beta);
  const branches = [];
  for (let p = 0; p < TP_OS; p++) {
    const taps = new Float64Array(TP_BRANCH);
    let sum = 0;
    for (let j = 0; j < TP_BRANCH; j++) {
      const k = p + TP_OS * j;
      if (k > 2 * TP_HALF) continue;
      const t = (k - TP_HALF) / TP_OS;
      const sinc = t === 0 ? 1 : Math.sin(Math.PI * t) / (Math.PI * t);
      const r = (k - TP_HALF) / TP_HALF;
      taps[j] = sinc * (besselI0(beta * Math.sqrt(Math.max(0, 1 - r * r))) / norm);
      sum += taps[j];
    }
    // Unity gain at DC on every branch, so a steady level reads as itself.
    for (let j = 0; j < TP_BRANCH; j++) taps[j] /= sum;
    branches.push(taps);
  }
  return branches;
}

class HfTruePeak extends AudioWorkletProcessor {
  constructor(o) {
    super();
    this.p = o.processorOptions || {};
    this.look = Math.max(1, Math.round((this.p.lookahead ?? 3) * sampleRate / 1000));
    this.delayLen = this.look + TP_DELAY;
    this.branches = tpBranches();
    this.setLevels();
    this.clear();
    this.port.onmessage = (e) => {
      if (e.data && e.data.__hfDispose) { this.dead = true; return; }
      if (e.data && e.data.__hfReset) { this.clear(); return; }
      this.p = { ...this.p, ...e.data };
      this.setLevels();
    };
  }
  /** Back to the state of a fresh processor: no audio in the delay line, no gain reduction. */
  clear() {
    this.ch = [];
    this.rel = 1;
    this.dqIdx = new Int32Array(this.look + 2);
    this.dqVal = new Float64Array(this.look + 2);
    this.dqHead = 0;
    this.dqTail = 0;
    this.t = 0;
    this.avgRing = new Float64Array(this.look + 1).fill(1);
    this.avgPos = 0;
    this.avgSum = this.look + 1;
  }
  setLevels() {
    this.ceiling = Math.pow(10, (this.p.ceiling ?? -1) / 20);
    this.relCoef = 1 - Math.exp(-1 / (sampleRate * Math.max(1e-4, (this.p.release ?? 80) / 1000)));
  }
  channel(c) {
    if (!this.ch[c]) {
      this.ch[c] = {
        delay: new Float32Array(this.delayLen),
        w: 0,
        hist: new Float32Array(TP_BRANCH * 2),
        pos: 0,
      };
    }
    return this.ch[c];
  }
  /** Largest interpolated magnitude across channels for the newest sample. */
  peak(chans, inputs, n) {
    let peak = 0;
    for (let c = 0; c < chans; c++) {
      const s = this.channel(c);
      const x = inputs[c][n];
      s.pos = (s.pos + 1) % TP_BRANCH;
      s.hist[s.pos] = x;
      s.hist[s.pos + TP_BRANCH] = x;
      const base = s.pos + TP_BRANCH;
      for (let p = 0; p < TP_OS; p++) {
        const taps = this.branches[p];
        let acc = 0;
        for (let j = 0; j < TP_BRANCH; j++) acc += taps[j] * s.hist[base - j];
        const a = acc < 0 ? -acc : acc;
        if (a > peak) peak = a;
      }
    }
    return peak;
  }
  /** Windowed minimum of the required gain over the last look + 1 values. */
  windowMin(v) {
    const cap = this.dqIdx.length;
    while (this.dqTail !== this.dqHead && this.dqVal[(this.dqTail + cap - 1) % cap] >= v) {
      this.dqTail = (this.dqTail + cap - 1) % cap;
    }
    this.dqIdx[this.dqTail] = this.t;
    this.dqVal[this.dqTail] = v;
    this.dqTail = (this.dqTail + 1) % cap;
    while (this.dqIdx[this.dqHead] <= this.t - (this.look + 1)) {
      this.dqHead = (this.dqHead + 1) % cap;
    }
    this.t++;
    return this.dqVal[this.dqHead];
  }
  process(inputs, outputs) {
    if (this.dead) return false;
    const i = inputs[0], o = outputs[0];
    if (!i || !i.length) return true;
    const chans = i.length;
    const frames = i[0].length;
    for (let n = 0; n < frames; n++) {
      const peak = this.peak(chans, i, n);
      const need = peak > this.ceiling ? this.ceiling / peak : 1;
      const m = this.windowMin(need);
      this.avgSum += m - this.avgRing[this.avgPos];
      this.avgRing[this.avgPos] = m;
      this.avgPos = (this.avgPos + 1) % this.avgRing.length;
      const target = Math.min(1, this.avgSum / this.avgRing.length);
      const released = this.rel + (1 - this.rel) * this.relCoef;
      this.rel = released < target ? released : target;
      if (target >= 1 && this.rel > 0.9999999) this.rel = 1;
      for (let c = 0; c < chans; c++) {
        const s = this.channel(c);
        o[c][n] = s.delay[s.w] * this.rel;
        s.delay[s.w] = i[c][n];
        s.w = (s.w + 1) % this.delayLen;
      }
    }
    return true;
  }
}
registerProcessor("hf-truepeak", HfTruePeak);
`,O=new WeakMap,H=new WeakSet,$=e=>"number"==typeof e?e:Number(e??0),j=e=>e/1e3;function V(e,t,a,n){let i=Math.max(1,Math.round(e.sampleRate)),r=e.createBuffer(1,i,e.sampleRate),s=r.getChannelData(0);for(let e=0;e<i;e++){let a=e/i;s[e]="sine"===t?Math.sin(2*Math.PI*a):4*Math.abs((a+.75)%1-.5)-1}let o=e.createBufferSource();o.buffer=r,o.loop=!0,o.playbackRate.value=a;let l=(n*a%1+1)%1*(i/e.sampleRate);return o.start("number"==typeof e.currentTime?e.currentTime:0,l),o}function U(e){try{e.stop()}catch{}e.disconnect()}function W(e,t){return[{param:e},{param:t,map:e=>1-e}]}function z(e,t,a){e.gain.value=a,t.gain.value=1-a}function K(e,t,a){return{input:e,output:e,update:t,automation:a,dispose:()=>e.disconnect()}}var Q=new Set(["peaking","highpass","lowpass"]),Y=e=>Math.pow(10,e/20);function J(e,t){return(a,n)=>{let i=a.createBiquadFilter();i.type=e;let r=e=>{i.frequency.value=$(e.frequency),void 0!==e.q&&(i.Q.value=$(e.q)),t&&(i.gain.value=$(e.gain))};return r(n),K(i,r,{frequency:[{param:i.frequency}],...Q.has(e)?{q:[{param:i.Q}]}:{},...t?{gain:[{param:i.gain}]}:{}})}}function X(e,t=!1){return(a,n,i)=>{let r=new AudioWorkletNode(a,e,{processorOptions:{...n,__hfElapsed:i}});return{input:r,output:r,update:e=>r.port.postMessage({...e}),...t?{reset:()=>r.port.postMessage({__hfReset:!0})}:{},dispose:()=>{r.port.postMessage({__hfDispose:!0}),r.disconnect()}}}}var Z={tanh:Math.tanh,atan:e=>2/Math.PI*Math.atan(Math.PI/2*e),cubic:e=>Math.abs(e)>=1?Math.sign(e):e-e**3/3,exp:e=>Math.sign(e)*(1-Math.exp(-Math.abs(e))),alg:e=>e/Math.sqrt(1+e*e),quintic:e=>Math.abs(e)>=1?Math.sign(e):e-e**5/5,sin:e=>Math.abs(e)>=1?Math.sign(e):Math.sin(Math.PI/2*e),erf:e=>Math.tanh(1.20211*e),hard:e=>Math.max(-1,Math.min(1,e))},ee={"gain-node":(e,t)=>{let a=e.createGain(),n=e=>{a.gain.value=Y($(e.gain))};return n(t),K(a,n,{gain:[{param:a.gain,map:Y}]})},"biquad-peaking":J("peaking",!0),"biquad-lowshelf":J("lowshelf",!0),"biquad-highshelf":J("highshelf",!0),"biquad-highpass":J("highpass",!1),"biquad-lowpass":J("lowpass",!1),"worklet-compressor":X("hf-compressor"),"worklet-limiter":X("hf-limiter"),"worklet-truepeak":X("hf-truepeak",!0),"worklet-gate":X("hf-gate"),"worklet-bitcrush":X("hf-bitcrush"),"worklet-pitchshift":X("hf-pitchshift"),waveshaper:(e,t)=>{let a=e.createWaveShaper(),n=e.createGain(),i=e.createGain();n.connect(a).connect(i);let r=e=>{let t=Z[String(e.type)]??Math.tanh,n=Math.pow(10,$(e.threshold)/20),r=new Float32Array(8192);for(let e=0;e<8192;e++){let a=e/8191*2-1;r[e]=t(a/Math.max(1e-6,n))*n}a.curve=r,a.oversample=$(e.oversample)>=4?"4x":$(e.oversample)>=2?"2x":"none",i.gain.value=Math.pow(10,$(e.output)/20)};return r(t),{input:n,output:i,update:r,automation:{output:[{param:i.gain,map:e=>Math.pow(10,e/20)}]},dispose:()=>{n.disconnect(),a.disconnect(),i.disconnect()}}},"delay-feedback":(e,t)=>{let a=e.createGain(),n=e.createGain(),i=e.createDelay(5),r=e.createGain(),s=e.createGain(),o=e.createGain();a.connect(i),i.connect(r),r.connect(i),i.connect(s).connect(n),a.connect(o).connect(n);let l=e=>{i.delayTime.value=Math.min(5,$(e.time)/1e3),r.gain.value=$(e.feedback),z(s,o,$(e.mix))};return l(t),{input:a,output:n,update:l,automation:{time:[{param:i.delayTime,map:e=>Math.min(5,j(e))}],feedback:[{param:r.gain}],mix:W(s.gain,o.gain)},dispose:()=>[a,n,i,r,s,o].forEach(e=>e.disconnect())}},"chorus-lfo":(e,t,a)=>{let n=e.createGain(),i=e.createGain(),r=e.createDelay(.5),s=V(e,"sine",$(t.speed),a),o=e.createGain(),l=e.createGain(),u=e.createGain();s.connect(o).connect(r.delayTime),n.connect(r).connect(l).connect(i),n.connect(u).connect(i);let c=e=>{r.delayTime.value=$(e.delay)/1e3,o.gain.value=$(e.depth)/1e3,s.playbackRate.value=$(e.speed),z(l,u,$(e.mix))};return c(t),{input:n,output:i,update:c,automation:{delay:[{param:r.delayTime,map:j}],depth:[{param:o.gain,map:j}],speed:[{param:s.playbackRate}],mix:W(l.gain,u.gain)},dispose:()=>{U(s),[n,i,r,o,l,u].forEach(e=>e.disconnect())}}},"allpass-phaser":(e,t,a)=>{let n=e.createGain(),i=e.createGain(),r=e.createGain(),s=e.createGain(),o=V(e,"1"===String(t.type)?"sine":"triangle",$(t.speed),a),l=e.createGain(),u=e.createGain(),c=e.createGain(),h=[];n.connect(r);let d=r;for(let t=0;t<6;t++){let t=e.createBiquadFilter();t.type="allpass",t.Q.value=.7071,l.connect(t.frequency),d.connect(t),d=t,h.push(t)}o.connect(l),d.connect(u).connect(s),r.connect(c).connect(s),s.connect(i);let p=e=>{let t=1e3/Math.max(.1,$(e.delay));for(let e of h)e.frequency.value=t;l.gain.value=t*$(e.decay),o.playbackRate.value=$(e.speed),r.gain.value=$(e.in_gain),s.gain.value=$(e.out_gain),u.gain.value=1,c.gain.value=1};return p(t),{input:n,output:i,update:p,automation:{speed:[{param:o.playbackRate}],in_gain:[{param:r.gain}],out_gain:[{param:s.gain}]},dispose:()=>{U(o),[n,i,r,s,l,u,c,...h].forEach(e=>e.disconnect())}}},convolver:(e,t)=>{let a=e.createGain(),n=e.createGain(),i=e.createConvolver(),r=e.createGain(),s=e.createGain();i.normalize=!1,a.connect(i).connect(r).connect(n),a.connect(s).connect(n);let o="",l=t=>{let a=`${$(t.size)}:${$(t.damping)}`;if(a!==o){let n=function(e,t,a){let n=Math.max(1,Math.floor(e*(.6+2.6*Math.max(0,Math.min(1,t))))),i=new Float32Array(n),r=0x9e3779b1*Math.round(1e3*t)+40503*Math.round(1e3*a)>>>0,s=()=>(r=1664525*r+0x3c6ef35f>>>0)/0xffffffff*2-1,o=Math.max(.001,1-Math.max(0,Math.min(1,a))),l=0,u=0;for(let e=0;e<n;e++){let t=(l+=o*(s()-l))*Math.pow(1-e/n,2.5);i[e]=t,u+=t*t}let c=Math.sqrt(u);if(c>0)for(let e=0;e<n;e++)i[e]=(i[e]??0)/c;return i}(e.sampleRate,$(t.size),$(t.damping)),r=e.createBuffer(1,n.length,e.sampleRate);r.getChannelData(0).set(n),i.buffer=r,o=a}r.gain.value=$(t.wet),s.gain.value=$(t.dry)};return l(t),{input:a,output:n,update:l,automation:{wet:[{param:r.gain}],dry:[{param:s.gain}]},dispose:()=>[a,n,i,r,s].forEach(e=>e.disconnect())}}};function et(e){let t=[];for(let a of e){let e=a.fromPreset,n=t.at(-1);if(n&&n.preset===e)n.nodes.push(a);else{let n="number"==typeof a.presetAmount?a.presetAmount:1;t.push({...e?{preset:e}:{},amount:Math.min(1,Math.max(0,n)),nodes:[a]})}}return t}function ea(e){return p(e).map(e=>{let t=h(e.type,e.params),a=void 0!==t.poles?`:${t.poles}`:"",n="1"===String(t.poles)?`@${t.frequency}`:"",i="phaser"===e.type?`~${t.type}`:"",r=e.fromPreset?`%${e.fromPreset}`:"",s="truepeak"===e.type?`^${t.lookahead}`:"";return`${e.type}${a}${n}${i}${s}${r}`}).join("|")}var en={version:1,nodes:[]},ei={version:1,lanes:[]};function er(e,t,a=y){let n=(a&&"function"==typeof e.getAttribute?e.getAttribute(a):null)??"";if(!n)return ei;try{return function(e,t){let a=[];for(let n of e.lanes){let e=G(n.target,t);if(!e)continue;let i=N(n.points,e);i.length>0&&a.push({target:n.target,points:i})}return{version:1,lanes:a}}(E(n),t)}catch{return ei}}function es(e){let t=("function"==typeof e.getAttribute?e.getAttribute(i):null)??"";if(!t)return{chain:en,raw:""};try{return{chain:function(e){let t;try{t=JSON.parse(e)}catch(e){throw new d(`Chain file is not valid JSON: ${e.message}`)}if("object"!=typeof t||null===t)throw new d("Chain file must be a JSON object.");let a=t;if(1!==a.version)throw new d(`Unsupported chain version: ${String(a.version)}`);if(!Array.isArray(a.nodes))throw new d("Chain file is missing a `nodes` array.");return{version:1,nodes:a.nodes.map(m)}}(t),raw:t}}catch{return{chain:en,raw:""}}}function eo(e,t,a){let n=t.lanes.find(e=>e.target===_)??null;if(!n)return[];let i=function(e,t,a=!1){let n=[],i=e.points,r=b(t);for(let s=0;s<i.length;s+=1){let o=i[s],l=i[s+1];if(!(void 0!==l&&(r*o.v-3.9810717055349722)*(r*l.v-3.9810717055349722)<0)){n.push({...o,v:T(o.v,t,a)});continue}if(n.push({t:o.t,v:T(o.v,t,a)}),S(o)){let i=Math.min(4096,Math.max(2,Math.ceil(30*(l.t-o.t))));for(let r=1;r<i;r+=1){let s=o.t+(l.t-o.t)*r/i;n.push({t:s,v:T(D(e,s),t,a)})}}else{let e=o.t+(3.9810717055349722/r-o.v)/(l.v-o.v)*(l.t-o.t);n.push({t:e,v:T(3.9810717055349722/r,r,a)})}}return n}(n,e.gain?.()??1,e.gainAhead);return B([{param:e.param}],{...n,points:i},A.scale,a),[{param:e.param}]}function el(e,t,a,n,r,s={automation:y},o){let{chain:l}=es(t),u=null,d=[],m=!1,f=0,g=(i,r)=>{if(0===i.nodes.length)return void a.connect(n);if(i.nodes.some(e=>{var t;return(t=e.type,c.get(t))?.web.startsWith("worklet-")??!1})&&!H.has(e)){let i;a.connect(n);let r=++f;((i=O.get(e))||(i=(async()=>{if(!e.audioWorklet)throw Error("AudioWorklet is unavailable: the page needs a secure context (https, localhost or file://)");let t=`data:text/javascript;base64,${btoa(String.fromCharCode(...new TextEncoder().encode(F)))}`;await e.audioWorklet.addModule(t),H.add(e)})().catch(t=>{throw O.delete(e),t}),O.set(e,i)),i).then(()=>{m||r!==f||x(es(t).chain)}).catch(()=>{});return}try{let t=function(e,t,a=0){let n=e.createGain(),i=e.createGain(),r=[],s=[],o=et(p(t)),l=n;for(let t of o){let n=null;if(t.preset){let a=e.createGain(),i=e.createGain(),r=e.createGain(),s=e.createGain();r.gain.value=t.amount,i.gain.value=1-t.amount,l.connect(a),a.connect(i).connect(s),n={entry:a,wet:r,dry:i,join:s},l=a}for(let n of t.nodes){let t=function(e,t,a,n=0){let i=c.get(t);if(!i)throw Error(`Unknown effect type: ${t}`);let r=h(t,a);if(("highpass"===t||"lowpass"===t)&&"1"===String(r.poles))return((e,a)=>{let n=Math.tan(Math.PI*$(a.frequency)/e.sampleRate);return K("highpass"===t?e.createIIRFilter([1/(1+n),-1/(1+n)],[1,(n-1)/(n+1)]):e.createIIRFilter([n/(1+n),n/(1+n)],[1,(n-1)/(n+1)]),()=>{})})(e,r,n);let s=ee[i.web];if(!s)throw Error(`No Web Audio builder for ${i.web}`);return s(e,r,n)}(e,n.type,n.params??{},a);l.connect(t.input),l=t.output,r.push({...n.id?{id:n.id}:{},type:n.type,handle:t})}n&&t.preset&&(l.connect(n.wet).connect(n.join),s.push({id:t.preset,...n}),l=n.join)}l.connect(i);let u=ea(t),d={};for(let e of s)(d[e.id]??=[]).push(...W(e.wet.gain,e.dry.gain));return{input:n,output:i,presets:d,nodes:r,update(e){if(ea(e)!==u)return!1;p(e).forEach((e,t)=>{let a=r[t];a&&(a.handle.update(h(e.type,e.params)),void 0===e.id?delete a.id:a.id=e.id)});let t=0;for(let a of et(p(e))){if(!a.preset)continue;let e=s[t++];e&&e.id===a.preset&&(e.wet.gain.value=a.amount,e.dry.gain.value=1-a.amount)}return!0},reset(){for(let{handle:e}of r)e.reset?.()},dispose(){for(let{handle:e}of r)e.dispose();for(let{entry:e,wet:t,dry:a,join:n}of s)e.disconnect(),t.disconnect(),a.disconnect(),n.disconnect();n.disconnect(),i.disconnect()}}}(e,i,r);a.connect(t.input),t.output.connect(n),u=t}catch{a.connect(n)}},v=(e,a)=>{if(!a){d=[];return}let n=er(t,e,s.automation),i=u?function(e,t,a,n,i){let r=new Map(a.filter(e=>e.id).map(e=>[e.id,e.handle])),s=[];for(let a of e.lanes){let e=k(a.target);if(!e)continue;let o="preset"===e.kind?i?.[e.presetId]:"fx"===e.kind?r.get(e.nodeId)?.automation?.[e.param]:void 0;if(!o||0===o.length)continue;let l=G(a.target,t);l&&(B(o,a,l.scale,n),s.push(...o))}return s}(n,e,u.nodes,a,u.presets):[],r=o?eo(o,n,a):[];o&&0===r.length&&d.some(e=>e.param===o.param)&&(I([o]),o.param.setValueAtTime(o.gainAhead?1:b(o.gain?.()??1),a.scheduledAt)),d=[...i,...r]},_=r?{...r}:null;g(l,_?.elapsed??0),v(l,_);let w=()=>{if(!_)return null;let t="number"==typeof e.currentTime?e.currentTime:_.scheduledAt;return{scheduledAt:t,elapsed:_.elapsed+(t-_.scheduledAt)*_.rate,rate:_.rate}},x=e=>{let t=w();L(d),(()=>{try{u?(a.disconnect(u.input),u.output.disconnect(n),u.dispose()):a.disconnect(n)}catch{}u=null})(),g(e,t?.elapsed??0),v(e,t)},M=null;"u">typeof MutationObserver&&"number"==typeof t?.nodeType&&(M=new MutationObserver(()=>{var e;let a,n=es(t);d.length>0&&I(d),u&&u.update(n.chain)?(e=n.chain,(a=w())&&(L(d),v(e,a))):x(n.chain)})).observe(t,{attributes:!0,attributeFilter:[i,...s.automation?[s.automation]:[],...o?.gain?["data-volume"]:[]]});let A=e=>{m||(w()&&L(d),_={...e},v(es(t).chain,_))};return{reanchor:e=>{m||(u?.reset(),A(e))},retime:A,setRate:e=>{let a=w();m||!a||!Number.isFinite(e)||e<=0||e===a.rate||(_={...a,rate:e},L(d),v(es(t).chain,_))},dispose:()=>{m=!0,M?.disconnect(),d.length>0&&L(d),u?.dispose()}}}var eu="data-hf-render-id",ec="hf-audio-group",eh="data-audio-group";function ed(e){let t=e?.getAttribute("data-volume"),a=t?parseFloat(t):1;return Number.isFinite(a)?a:1}function ep(){return globalThis}function em(e,t){if(typeof window>"u")return;let a=ep(),n=a.__hf?.onSwallowed;if(n)try{n({label:e,error:t})}catch(e){}(a.__hfDebug||a.__HYPERFRAMES_DEBUG)&&console.debug(`[hyperframes] ${e} swallowed:`,t)}var ef="http://www.w3.org/1999/xhtml";function eg(e){return null!=e&&1===e.nodeType}function eb(e,t){return eg(e)&&e.namespaceURI===ef&&e.localName===t}function ey(e){return eb(e,"video")}function ev(e){return eb(e,"audio")}var e_=String.raw`(?:[A-Za-z0-9_-]|[^\x00-\x7f]|\\[0-9a-f]{1,6} |\\[^0-9a-f\n\r\f])+`,ew=String.raw`"(?:[^"\\\n\r\f]|\\\\|\\"|\\a |\\d |\\c )+"`;RegExp(`^\\.(?!-?[0-9]|-$)${e_}$`),RegExp(`^\\[data-(?:composition-id|hf-group)=${ew}\\]$`);var ek=new Map;new FinalizationRegistry(e=>{ek.get(e)?.deref()||ek.delete(e)});var ex="runtime_media_load_failed",eM=["seconds-time","rational-fps","seek-keep-playing","composition-manifest-v1","runtime-data","play-range","announce-timeline"],eA=new Set(["ready","state","stage-size"]),eS=!1,eT=crypto.randomUUID?.()??String(performance.timeOrigin);function eR(e){if(!((eS||="u">typeof document&&null!==document.querySelector('meta[name="hyperframes-preview-for-another-site"]'))&&!eA.has(e.type)))try{let t,a,n,i,r,s={protocolVersion:1,capabilities:eM,fps:(a=1e-6>Math.abs(1001*(Number.isFinite(30),t=30)-Math.round(1001*t)),n=Number.isInteger(t)?1:a?1001:1e6,r=function(e,t){let a=Math.abs(e),n=Math.abs(t);for(;0!==n;){let e=a%n;a=n,n=e}return a||1}(i=Math.round(t*n),n),{numerator:i/r,denominator:n/r})};window.parent.postMessage({...e,...s,documentId:eT},"*")}catch(e){em("bridge.postMessage",e)}}function eG(e){return"number"==typeof e&&Number.isFinite(e)}function eC(e,t){return null==e?t:eG(e)?e:null}function eP(e){return"string"==typeof e&&e.length<=1e3}function eN(e){return null==e||eP(e)}function eE(e,t,a){let n=e??null;(null===n||eP(n)||!("object"!=typeof n||Array.isArray(n))&&eN(n.id)&&eN(n.hfId)&&eN(n.selector)&&(null==n.selectorIndex||eG(n.selectorIndex)))&&a(n,t??null)}new Map(Object.entries({play:(e,t)=>{if(null==e.playSeq)return t.onPlay();eG(e.playSeq)&&Number.isInteger(e.playSeq)&&!(e.playSeq<1)&&t.onPlay(e.playSeq)},pause:(e,t)=>t.onPause(),"stop-media":(e,t)=>t.onStopMedia(),seek:(e,t)=>{let a=function(e,t){var a;if(null!=e.timeSeconds)return eG(e.timeSeconds)?Math.max(0,e.timeSeconds):null;let n=eC(e.frame,0);return null===n?null:Math.max(0,n)/(("object"!=typeof(a=e.fps)||null===a||!Number.isFinite(a.numerator)||!Number.isFinite(a.denominator)||(a.numerator??0)<=0||(a.denominator??0)<=0?null:Number(a.numerator)/Number(a.denominator))??t.getCanonicalFps())}(e,t);null!==a&&t.onSeek(a,"drag"===e.seekMode?"drag":"commit")},tick:(e,t)=>t.onTick(),"set-muted":(e,t)=>t.onSetMuted(!0===e.muted),"set-volume":(e,t)=>{let a=eC(e.volume,1);null!==a&&t.onSetVolume(Math.max(0,Math.min(1,a)))},"set-media-output-muted":(e,t)=>t.onSetMediaOutputMuted(!0===e.muted),"set-native-media-sync-disabled":(e,t)=>t.onSetNativeMediaSyncDisabled(!0===e.disabled),"set-web-audio-media-disabled":(e,t)=>t.onSetWebAudioMediaDisabled(!0===e.disabled),"set-parent-audio":(e,t)=>{let a=e.clips;(function(e,t=1e3){return Array.isArray(e)&&null===function(e,t=1e3){if(e.length>t)return{reason:"length",length:e.length};for(let t=0;t<e.length;t++)if(!(t in e))return{reason:"hole",length:e.length};return null}(e,t)})(a)&&a.every(e=>"string"==typeof e&&e.length<=8192)&&t.onSetParentAudio?.(a)},"audio-clock":(e,t)=>{if(null===e.time)return t.onAudioClock?.(null);let{time:a,rate:n,at:i}=e;eG(a)&&eG(n)&&eG(i)&&!(n<=0)&&t.onAudioClock?.({time:Math.max(0,a),rate:n,at:i})},"set-playback-rate":(e,t)=>{let a=eC(e.playbackRate,1);null!==a&&t.onSetPlaybackRate(a)},"set-idle-heartbeat":(e,t)=>t.onSetIdleHeartbeat(!0===e.slow),"set-display-scale":(e,t)=>{eG(e.scale)&&e.scale>0&&t.onSetDisplayScale?.(e.scale)},"set-preview-quality":(e,t)=>{eG(e.level)&&t.onSetPreviewQuality?.(e.level)},"set-copies-ahead":(e,t)=>t.onSetCopiesAhead?.(!0===e.on),"retry-preview-copies":(e,t)=>t.onRetryPreviewCopies?.(),"request-preview-facts":(e,t)=>t.onRequestPreviewFacts?.(),"announce-timeline":(e,t)=>t.onAnnounceTimeline?.(),"set-root-duration":(e,t)=>{let a=eC(e.durationSeconds,0);null!==a&&t.onSetRootDuration(a)},"set-play-range":(e,t)=>{let a=eC(e.startSeconds,0),n=e.endSeconds??null;null!==a&&(null===n||eG(n))&&t.onSetPlayRange(a,n)},"set-color-grading":(e,t)=>eE(e.target,e.grading,t.onSetColorGrading),"set-color-grading-compare":(e,t)=>eE(e.target,e.compare,t.onSetColorGradingCompare),"enable-pick-mode":(e,t)=>t.onEnablePickMode(),"disable-pick-mode":(e,t)=>t.onDisablePickMode(),"flash-elements":e=>{var t,n;let i,r;return i=!Array.isArray(n=(t=e).selectors)||n.length>100?null:n.every(eP)?n:null,r=eC(t.duration,800),void(!i||null===r||r<=0||r>5e3||function(e,t){if(!document.getElementById("__hf-flash-styles")){let e=document.createElement("style");e.id="__hf-flash-styles",e.textContent=eD,document.head.appendChild(e)}for(let n of e)try{document.querySelectorAll(n).forEach(e=>{eg(e)&&(e.namespaceURI===ef||"http://www.w3.org/2000/svg"===e.namespaceURI)&&e.style.setProperty("--hf-flash-duration",`${t}ms`),e.classList.add("__hf-flash"),a(()=>e.classList.remove("__hf-flash"),t)})}catch(e){em("bridge.flashElements.querySelector",e)}}(i,r))},"scrub-audio":function(e,t){let a=e.target??null;if(null===a||!("object"!=typeof a||Array.isArray(a))&&eP(a.id)&&eN(a.hfId)&&eN(a.domId)&&eN(a.sourceFile)){if(null===e.time)return t.onScrubAudio?.(a,null,0);eG(e.time)&&eG(e.volume)&&t.onScrubAudio?.(a,Math.max(0,e.time),Math.max(0,Math.min(1,e.volume)))}},"set-runtime-data":(e,t)=>{"string"==typeof e.channel&&t.onSetRuntimeData?.(e.channel,e.payload,e.requestId)},"clear-runtime-data":(e,t)=>{"string"==typeof e.channel&&t.onClearRuntimeData?.(e.channel,e.requestId)}}));var eD=`
  .__hf-flash {
    outline: 2px solid rgba(59, 130, 246, 0.6) !important;
    outline-offset: 2px !important;
    animation: __hf-flash-pulse var(--hf-flash-duration, 800ms) ease-out forwards !important;
  }
  @keyframes __hf-flash-pulse {
    0% { outline-color: rgba(59, 130, 246, 0.8); }
    100% { outline-color: transparent; }
  }
`,eq=new WeakMap,eI=new WeakMap;function eL(e){let t;return eq.has(e)?eq.get(e)??null:void 0!==(t=eI.get(e))&&t.written===e.getAttribute("src")?eI.get(e).authored:e.getAttribute("src")}var eB=new WeakMap,eF=new Map,eO=new WeakMap;function eH(e){let t=eO.get(e);return t||(t=function(e){let t=e.points,a=t[0].v,n=t[t.length-1].v,i=[0],r=[0],s=t=>{let a=i[i.length-1];if(t<=a)return;let n=D(e,a,"log");i.push(t),r.push(r[r.length-1]+(n+D(e,t,"log"))/2*(t-a))};s(Math.max(0,t[0].t));for(let e=1;e<t.length;e+=1){let a=t[e-1].t,n=t[e].t;if(!(n<=0))for(let e=1;e<=48;e+=1)s(Math.max(a,0)+(n-a)*e/48)}return{ts:Float64Array.from(i),ss:Float64Array.from(r),firstRate:a,lastRate:n}}(e),eO.set(e,t)),t}function e$(e){return"number"!=typeof e&&e.points.length>0}function ej(e,t,a){let n=0,i=e.length-1;for(;i-n>1;){let t=n+i>>1;e[t]<=a?n=t:i=t}return t[n]+(t[i]-t[n])*(a-e[n])/(e[i]-e[n])}function eV(e){return(0,t.e)(t=>e.getAttribute(t),ey(e)||ev(e)?e.defaultPlaybackRate:1)}function eU(e){var t,a;return t=e.getAttribute("data-automation"),a=eV(e),(t?function(e,t=_){let a=`${t}\0${e}`,n=eF.get(a);if(void 0!==n)return n;let i=null;try{i=E(e).lanes.find(e=>e.target===t)??null}catch{i=null}return eF.size>64&&eF.clear(),eF.set(a,i),i}(t,w):null)??a}var eW="data-fade-in",ez="data-fade-out";function eK(e){return Number.isFinite(e)&&e>0?e:0}function eQ(e){return null==e||""===e?0:eK(Number.parseFloat(e))}function eY(e,t){let a=eK(e.fadeIn),n=eK(e.fadeOut);if(!Number.isFinite(t)||t<=0)return{fadeIn:a,fadeOut:n};let i=a+n;if(i<=t)return{fadeIn:a,fadeOut:n};let r=t/i;return{fadeIn:a*r,fadeOut:n*r}}function eJ(e){return!Number.isFinite(e)||e<0?0:e>1?1:e}eW.slice(5),ez.slice(5),Object.freeze({fadeIn:0,fadeOut:0});var eX={exposure:0,contrast:0,highlights:0,shadows:0,whites:0,blacks:0,temperature:0,tint:0,vibrance:0,saturation:0},eZ={vignette:0,vignetteMidpoint:.5,vignetteRoundness:0,vignetteFeather:.65,grain:0,grainSize:.25,grainRoughness:.5},e0={blur:0,pixelate:0,chromaBleed:0,tapeDamage:0,tapeTracking:0,tapeNoise:1,tapeSpeed:.5,filmArtifacts:0,halftone:0,halftoneSize:0,twoInkPrint:0,twoInkPrintSize:0,ascii:0,asciiSize:5/76,asciiInvert:0,asciiStyle:0,asciiColor:1,asciiRotation:0,dither:0,ditherSize:0,bloom:0,bloomRadius:8,monoScreen:0,monoScreenSize:0,monoScreenAngle:0,monoScreenSpread:0,monoScreenShape:0,monoScreenInvert:0,scanlines:0,scanlineCount:0,scanlineSoftness:0,chromaticAberration:0,chromaticAngle:0,crtCurvature:0,digitalGlitch:0,digitalGlitchColorSplit:0,digitalGlitchLineTear:0,digitalGlitchPixelate:0,digitalGlitchBlockAmount:0,digitalGlitchBlockDisplacement:0,digitalGlitchBlockOpacity:0,digitalGlitchSpeed:0,engraving:0,engravingSpacing:7/17,engravingMinThickness:.2,engravingMaxThickness:3.2/7,engravingAngle:.25,engravingContrast:7/15,engravingSharpness:.59,engravingWave:.2,engravingWaveFrequency:2/9,crosshatch:0,crosshatchSpacing:.28,crosshatchThickness:.25,crosshatchAngle:.25,crosshatchContrast:1/3,crosshatchEdges:.5,crosshatchLineWeight:0,crosshatchWave:.33,crosshatchWaveFrequency:2/9,kuwahara:0,kuwaharaRadius:1/7,kuwaharaSharpness:5/16,kuwaharaSaturation:.5},e1={exposure:.03,contrast:-.12,highlights:-.1,shadows:.16,whites:-.04,blacks:.08,temperature:.13,vibrance:-.08,saturation:-.08},e2={vignette:.18};function e5(e,t,a={},n={},i={},r=1){return{id:e,label:t,intensity:r,adjust:{...eX,...a},details:{...eZ,...n},effects:{...e0,...i}}}var e3=[e5("neutral","Neutral"),e5("warm-daylight","Warm Daylight",{exposure:.06,contrast:.07,highlights:-.06,shadows:.08,temperature:.18,saturation:.08}),e5("clean-studio","Clean Studio",{contrast:.08,highlights:-.08,shadows:.06,temperature:-.08,tint:.03,saturation:.04}),e5("skin-soft","Skin Soft",{exposure:.04,contrast:-.03,highlights:-.12,shadows:.12,temperature:.08,tint:.02,saturation:.04}),e5("food-pop","Food Pop",{exposure:.06,contrast:.1,shadows:.06,temperature:.14,vibrance:.1,saturation:.18}),e5("night-lift","Night Lift",{exposure:.08,contrast:.08,highlights:-.18,shadows:.2,blacks:-.08,saturation:.04},{vignette:.12}),e5("muted-editorial","Muted Editorial",{exposure:-.02,contrast:.08,highlights:-.08,shadows:.06,blacks:-.05,temperature:-.03,saturation:-.12},{vignette:.1}),e5("vintage-wash","Vintage Wash",e1,e2),e5("mono-clean","Mono Clean",{contrast:.12,highlights:-.04,shadows:.04,blacks:-.08,saturation:-1}),e5("mono-fade","Mono Fade",{contrast:-.04,highlights:-.06,shadows:.1,blacks:.12,saturation:-1},{vignette:.08}),e5("soft-boost","Soft Boost",{exposure:.06,contrast:-.04,highlights:-.14,shadows:.16,vibrance:.08,saturation:.1}),e5("bright-pop","Bright Pop",{exposure:.12,contrast:.12,whites:.08,blacks:-.04,vibrance:.08,saturation:.14}),e5("deep-contrast","Deep Contrast",{exposure:-.03,contrast:.2,highlights:-.08,shadows:-.08,blacks:-.12,saturation:.06}),e5("creator-camcorder","Creator Camcorder",{contrast:.08,highlights:-.05,shadows:.02,whites:.03,blacks:-.04,temperature:-.03,tint:-.015,vibrance:-.03,saturation:-.06},{vignette:.06,grain:.08,grainSize:.18,grainRoughness:.58},{chromaBleed:.55},.72),e5("vhs-playback","VHS Playback",{contrast:-.04,saturation:-.08},{grain:.16,grainSize:.12,grainRoughness:.72},{tapeDamage:.82,tapeTracking:.85,tapeNoise:.3,tapeSpeed:.5,chromaBleed:.5,chromaticAberration:.18,scanlines:.35,scanlineCount:.17,scanlineSoftness:1,digitalGlitch:.32,digitalGlitchLineTear:.08,digitalGlitchSpeed:.5}),e5("home-movie-8mm","8mm Home Movie",e1,{...e2,vignette:.28,vignetteMidpoint:.54,vignetteFeather:.72,grain:.34,grainSize:.18,grainRoughness:.72},{filmArtifacts:.62},.72),e5("editorial-halftone","Editorial Halftone",{contrast:.04,saturation:.04},{},{halftone:.94,halftoneSize:.36}),e5("two-ink-print","Two-Ink Print",{contrast:.08,highlights:-.06,shadows:.04},{},{twoInkPrint:1,twoInkPrintSize:.42})];new Map(e3.map(e=>[e.id,e]));var e4=["blur","pixelate","chromaBleed","tapeDamage","filmArtifacts","halftone","twoInkPrint","ascii","dither","bloom","monoScreen","scanlines","chromaticAberration","crtCurvature","digitalGlitch","engraving","crosshatch","kuwahara"],e8=e3.filter(e=>e4.some(t=>e.effects[t]>1e-4));e3.filter(e=>!e8.includes(e));var e9=Reflect.apply,e6=Object.getPrototypeOf,e7=Object.getOwnPropertyDescriptor,te="u">typeof MessageChannel?MessageChannel:null;function tt(e,t,a){for(let n=e;n;n=e6(n)){let e=e7(n,t)?.[a];if(e)return e}return null}function ta(e,t,a){return t?e9(t,e,[]):e7(e,a)?.value}(()=>{if(te)try{let e=new te,t=e6(e),a=tt(t,"port1","get"),n=tt(t,"port2","get"),i=e6(ta(e,a,"port1")),r=tt(i,"onmessage","set"),s="u">typeof MessageEvent?MessageEvent.prototype:null,o=tt(s,"data","get");if(!r)return null;let l={proto:i,post:i.postMessage,close:i.close,setOnMessage:r,port1:a,port2:n,eventData:o,eventProto:s};return e9(l.close,ta(e,a,"port1"),[]),e9(l.close,ta(e,n,"port2"),[]),l}catch{return null}})(),Map.prototype.get,Map.prototype.set,Map.prototype.has,Map.prototype.delete,Map.prototype.clear,Map.prototype.forEach,tt(Map.prototype,"size","get");var tn=new Map,ti=new Map;window.parent,window;new Promise(e=>e);var tr=new WeakMap;function ts(e,t,a,n=null){if(window.__HF_EXPORT_RENDER_SEEK_CONFIG||ey(e)&&function(e){let t,a=(t=e.getAttribute(eu)||e.id||null)?`__render_frame_${t}__`:null,n=a?document.getElementById(a):null;if(!n)return null;let i=e.nextElementSibling;for(;i&&i.id!==a;)i=i.nextElementSibling;return eb(i??=n,"img")?i:null}(e))return;let i=tr.get(e)??new Set;if(i.has(t))return;i.add(t),tr.set(e,i);let r=eL(e)??"";eR({source:"hf-preview",type:"diagnostic",code:ex,details:{asset:r,elementId:e.id||null,kind:e.tagName.toLowerCase(),stage:t,code:a,bytes:n,extension:function(e){let t=e.currentSrc||e.getAttribute("src")||"";try{return/\.([a-z0-9]{1,5})$/i.exec(new URL(t,document.baseURI).pathname)?.[1]?.toLowerCase()??null}catch{return null}}(e)}}),console.info(`[hyperframes] ${ex}: "${r}" failed at ${t}${null===a?"":` (${a})`}.`)}function to(e,t){e.getFloatTimeDomainData(t);let a=0;for(let e=0;e<t.length;e++)a=Math.max(a,Math.abs(t[e]??0));return a}function tl(e,t){let a=e.createGain();a.channelCount=2,a.channelCountMode="explicit";let n=e.createChannelSplitter(2),i=e.createAnalyser(),r=e.createAnalyser();i.fftSize=r.fftSize=2048,t.connect(a),a.connect(n),n.connect(i,0),n.connect(r,1);let s=new Float32Array(new ArrayBuffer(8192)),o=new Float32Array(new ArrayBuffer(8192));return{read:()=>({l:to(i,s),r:to(r,o)}),dispose:()=>{try{t.disconnect(a),a.disconnect(),n.disconnect()}catch{}}}}var tu="runtime_web_audio_bypass";function tc(e,t){return"function"==typeof e.getAttribute?e.getAttribute(t):null}function th(e,t){return null!==tc(e,t)}function td(e){for(let t of function(e){let t="string"==typeof e.currentSrc?e.currentSrc:"";if(t)return[t];let a=tc(e,"src");if(a)return[a];if("function"!=typeof e.querySelectorAll)return[];let n=[];for(let t of Array.from(e.querySelectorAll("source"))){let e=t.getAttribute("src");e&&n.push(e)}return n}(e)){let a=function(e,t){var a;if(typeof window>"u")return null;let n=function(e,t){let a;try{a=new URL(e,"string"==typeof t.baseURI&&t.baseURI?t.baseURI:"u">typeof document?document.baseURI:"")}catch{return null}return"http:"!==a.protocol&&"https:"!==a.protocol?null:a}(e,t);if(!n)return null;let i="string"==typeof window.origin?window.origin:window.location.origin,r="null"===i;return!r&&n.origin===i||th(a=t,"crossorigin")||null!=a.crossOrigin?null:r?"opaque_document_origin":"cross_origin_no_cors"}(t,e);if(a)return{kind:"decode-only",reason:a,asset:t}}return{kind:"web-audio"}}var tp=new WeakSet,tm={cross_origin_no_cors:"cross-origin media without a `crossorigin` opt-in is silent through createMediaElementSource (Web Audio spec); using native playback instead",opaque_document_origin:"this document's security origin is opaque (a sandbox without `allow-same-origin`), so no media is same-origin with it and createMediaElementSource would be silent (Web Audio spec); using native playback instead"},tf={cross_origin_no_cors:"proxy or download the asset to a same-origin URL to keep it.",opaque_document_origin:"add `allow-same-origin` to the sandbox, or serve the asset with a `crossorigin` attribute and an `Access-Control-Allow-Origin` of `null` or `*`, to keep it."};function tg(e,t){let a,n;if("web-audio"===t.kind||"u">typeof window&&window.__HF_EXPORT_RENDER_SEEK_CONFIG||tp.has(e))return;let r=(a=[],th(e,i)&&a.push("fx-chain"),th(e,y)&&a.push("automation"),th(e,eh)&&a.push("audio-group"),Number.isFinite(n=Number.parseFloat(tc(e,"data-volume")??""))&&n>1&&a.push("above-unity-gain"),a);tp.add(e),eR({source:"hf-preview",type:"diagnostic",code:tu,details:{asset:t.asset,reason:t.reason,lostProcessing:r,note:tm[t.reason]}});let s=r.length>0?` Native playback cannot reproduce: ${r.join(", ")}. Fix: ${tf[t.reason]}`:"";console.info(`[hyperframes] ${tu}: "${t.asset}" (${t.reason}): Web Audio capture withheld; the track plays through native HTMLMediaElement output.${s}`)}var tb=class extends Error{constructor(e){super("This clip is too long to decode here."),this.seconds=e,this.name="AudioTooLong"}seconds},ty=2097152;async function tv(e,t){let i=void 0!==t&&Number.isFinite(t)&&t>0?t:await (typeof document>"u"?Promise.resolve(null):new Promise(t=>{let i=document.createElement("audio");i.preload="metadata";let r=a(()=>s(null),1e4),s=e=>{n(r),i.onloadedmetadata=i.onerror=null,i.removeAttribute("src"),i.load(),t(e)};i.onloadedmetadata=()=>s(Number.isFinite(i.duration)?i.duration:null),i.onerror=()=>s(null),i.src=e,i.load()}));if(null===i)return"unread";if(768e3*i>0x60000000)throw new tb(i);return"read"}var t_={automation:null};function tw(e){return!Number.isFinite(e)||e<=0?1:e}function tk(e,t,a,n,i,r){let s=e.createGain();s.connect(n);let o=e.createGain(),l=function(e,t,a,n,i){let r=eY({fadeIn:eQ(t.getAttribute(eW)),fadeOut:eQ(t.getAttribute(ez))},i);if(r.fadeIn<=0&&r.fadeOut<=0||r.fadeOut>0&&!Number.isFinite(i))return null;let s=e.createGain(),o=s.gain,l=e=>(function(e,t,a){if(!Number.isFinite(e))return 1;let{fadeIn:n,fadeOut:i}=eY(a,t),r=1;return n>0&&(r*=eJ(e/n)),i>0&&Number.isFinite(t)&&(r*=eJ((t-e)/i)),r})(e,i,r),u=e=>{let t=Math.max(n,e.elapsed),a=t=>e.scheduledAt+Math.max(0,t-e.elapsed)/e.rate;if(o.value=l(t),o.setValueAtTime(l(t),a(t)),r.fadeIn>t&&o.linearRampToValueAtTime(l(r.fadeIn),a(r.fadeIn)),r.fadeOut>0){let e=i-r.fadeOut;e>t&&e>r.fadeIn&&o.setValueAtTime(l(e),a(e)),o.linearRampToValueAtTime(0,a(i))}};return u(a),{node:s,rebook:e=>{o.cancelScheduledValues(0),u(e)}}}(e,t,i,r.from,r.clipDuration);return l&&a.connect(l.node),(l?.node??a).connect(o),{fx:el(e,t,o,s,i,void 0,{param:s.gain,gain:()=>ed(t),gainAhead:!0}),laneNode:s,clipGainNode:o,fades:l}}function tx(e){return"buffer"===e.sourceKind}var tM=e=>{let t=e.currentSrc||e.getAttribute("src");if(!t)return null;try{let e=new URL(new URL(t,document.baseURI).href);return e.hash="",e.href}catch{return t}},tA=["seeked","error","emptied","abort"],tS=["playing","seeked","ratechange"],tT=class{_fetchInit;_fetches=new AbortController;_busDocument;_givenContext;_ctx=null;_bufferCache=new Map;_decoding=new Map;_pendingDecodeBytes=new Map;_failedSrcs=new Set;_mediaElementSources=new WeakMap;_handedOver=new Set;_activeSources=[];_masterGain=null;_busOut=null;_master=null;_monitorGain=null;_masterVolume=1;_masterMuted=!1;_groups=new Map;_metering=!1;_masterTap=null;_groupTaps=new Map;_rateAnchorCtx=0;_rateAnchorComp=0;_rate=1;_paused=!0;_playGeneration=0;_playingCaptured=new Set;_suspendPending=!1;_restTimer=null;async init(){return this.open()}constructor(e={}){this._fetchInit=e.fetchInit??{},this._busDocument=e.busDocument,this._givenContext=e.context??null}open(){if(this._ctx)return!0;try{return this._ctx=this._givenContext??new AudioContext,this._givenContext=null,this._ctx.onstatechange=()=>this.rest(),this._masterGain=this._ctx.createGain(),this._busOut=this._ctx.createGain(),this._monitorGain=this._ctx.createGain(),this._masterGain.connect(this._busOut),this._busOut.connect(this._monitorGain),this._monitorGain.connect(this._ctx.destination),this.applyMasterGain(),this._metering&&this.attachMasterTap(),!0}catch{return!1}}async wake(){this._ctx&&("running"!==this._ctx.state||this._suspendPending)&&(this._suspendPending=!1,await this._ctx.resume())}rest(){null!==this._restTimer&&n(this._restTimer),this._restTimer=null,!this._ctx||"running"!==this._ctx.state||this._suspendPending||(this._restTimer=a(()=>{this._restTimer=null,this.suspendIfIdle()},1e4))}suspendIfIdle(){for(let e of this._playingCaptured)e.paused&&this._playingCaptured.delete(e);!this._ctx||!this._paused||this._suspendPending||this._playingCaptured.size>0||(this._suspendPending=!0,this._ctx.suspend().catch(e=>{this._suspendPending=!1,em("webAudioTransport.suspend",e)}))}get context(){return this._ctx}getTime(){return!this._ctx||this._paused?-1:this._rateAnchorComp+(this._ctx.currentTime-this._rateAnchorCtx)*this._rate}releaseDecodedExcept(e){let t=new Set(e.map(tM));for(let e of[...this._bufferCache.keys()])t.has(e)||this._bufferCache.delete(e)}decodeAudioElement(e){let t=tM(e);if(!t)return Promise.resolve(null);let a=this._decoding.get(t);if(a)return a;this._pendingDecodeBytes.set(t,this.estimateDecodedBytes(e.duration));let n=this.fetchAndDecode(t,e).finally(()=>{this._decoding.delete(t),this._pendingDecodeBytes.delete(t)});return this._decoding.set(t,n),n}fitsDecodeBudget(e){let t=tM(e);return!!t&&(!!(this._bufferCache.has(t)||this._decoding.has(t))||!!Number.isFinite(e.duration)&&this.decodedBytes()+this.estimateDecodedBytes(e.duration)<=0x10000000)}estimateDecodedBytes(e){let t=this._ctx?.sampleRate??48e3;return Number.isFinite(e)?e*t*8:0}decodedBytes(){let e=0;for(let t of this._bufferCache.values())e+=t.length*t.numberOfChannels*4;for(let t of this._pendingDecodeBytes.values())e+=t;return e}async mayDecode(e,t){if(this._failedSrcs.has(e))return null;try{return await tv(e,t.duration)}catch(t){if(!(t instanceof tb))throw t;return this._failedSrcs.add(e),null}}async fetchBytes(e,t,a){if(a.aborted)return null;try{let n=await fetch(e,{cache:"no-store",...this._fetchInit,signal:a});return a.aborted?null:n.ok?await n.arrayBuffer():(em("webAudioTransport.fetch",Error(`${n.status} ${e}`)),ts(t,"fetch",n.status),null)}catch(e){return em("webAudioTransport.fetch",e),a.aborted||ts(t,"fetch",null),null}}async fetchAndDecode(e,t){if(this._bufferCache.has(e))return this._bufferCache.get(e);let{signal:a}=this._fetches;if(!this._ctx)return null;let n=await this.mayDecode(e,t);if(!n)return null;let i=await this.fetchBytes(e,t,a);return i?"unread"!==n||i.byteLength<=ty?this.decode(e,t,i,a):(this._failedSrcs.add(e),null):null}async decode(e,t,a,n){if(!this._ctx)return null;try{let i=await this._ctx.decodeAudioData(a);return n.aborted?null:Number.isFinite(t.duration)&&t.duration-i.duration>.25?(this._failedSrcs.add(e),null):(this._bufferCache.set(e,i),i)}catch(i){return em("webAudioTransport.decode",i),n.aborted||(this._failedSrcs.add(e),ts(t,"decode",null,a.byteLength)),null}}startGeneration(){return this._playGeneration+=1,this._playGeneration}currentGeneration(){return this._playGeneration}acquireMediaElementSource(e){let t=this._mediaElementSources.get(e);if(t){let a=td(e);if("web-audio"!==a.kind){try{t.disconnect()}catch{}return this._mediaElementSources.delete(e),tg(e,a),null}return t}if(!this._ctx)return null;let a=td(e);if("web-audio"!==a.kind)return tg(e,a),null;let n=this._ctx.createMediaElementSource(e);this._mediaElementSources.set(e,n),e.paused||this._playingCaptured.add(e),e.addEventListener("play",()=>{this._playingCaptured.add(e),this.wake()});let i=()=>{this._playingCaptured.delete(e),this.rest()};return e.addEventListener("pause",i),e.addEventListener("emptied",i),n}async scheduleMediaElementPlayback(e,t,a,n,i,r,s=1,o=1/0){if(!this._ctx||!this._masterGain||r!==this._playGeneration)return null;try{if(await this.wake(),r!==this._playGeneration)return null;let l=this.acquireMediaElementSource(e);if(!l)return null;l.disconnect();let u=tw(s),c=this._ctx.createGain();c.gain.value=i;let h=this._ctx.currentTime,d=n-t;c.connect(this.resolveDestination(e,h,n,u)??this._masterGain);let p=this._ctx.createGain();l.connect(p);let{fx:m,laneNode:f,clipGainNode:g,fades:b}=tk(this._ctx,e,p,c,{scheduledAt:h,elapsed:d,rate:u},{from:Math.max(d,0),clipDuration:o});this._rate=u,this._rateAnchorCtx=h,this._rateAnchorComp=n;let y={fx:m,fades:b,dipNode:p,el:e,sourceNode:l,sourceKind:"media-element",gainNode:c,laneNode:f,clipGainNode:g,compositionStart:t,mediaStart:a,scheduledAt:h,priorMuted:e.muted,priorVolume:e.volume,mediaPlaybackRate:eV(e),bounded:!1,unfollow:this.followElement(e,t,a,m,b)};return e.volume=1,this._activeSources.push(y),this._paused=!1,y}catch(e){return em("webAudioTransport.mediaElementSource",e),null}}followElement(e,t,a,n,i){let r=()=>{if(e.paused||!this._ctx)return;let r=eU(e),s=e.currentTime-a,o=e.duration-a;if(e.loop&&o>0){let e=function(e,t){if("number"==typeof e)return t*e;if(!e$(e))return t;let{ts:a,ss:n,firstRate:i,lastRate:r}=eH(e),s=a.length-1;return t<=0?t*i:t>=a[s]?n[s]+(t-a[s])*r:ej(a,n,t)}(r,this.getTime()-t);s+=Math.round((e-s)/o)*o}let l=function(e,t){if("number"==typeof e)return t/e;if(!e$(e))return t;let{ts:a,ss:n,firstRate:i,lastRate:r}=eH(e),s=a.length-1;return t<=0?t/i:t>=n[s]?a[s]+(t-n[s])/r:ej(n,a,t)}(r,s),u=e.playbackRate/("number"==typeof r?r:e$(r)?D(r,l,"log"):1);if(!(u>0)||!Number.isFinite(l))return;let c={scheduledAt:this._ctx.currentTime,elapsed:l,rate:u};n?.retime(c),i?.rebook(c)};for(let t of tS)e.addEventListener(t,r);return()=>{for(let t of tS)e.removeEventListener(t,r)}}seekUnderDip(e,t){let n=this._activeSources.find(t=>t.el===e&&"media-element"===t.sourceKind),i=this._ctx;if(!i||!n?.dipNode)return!1;if(n.dipping)return!0;n.dipping=!0;let r=n.dipNode.gain,s=e=>{let t=i.currentTime;r.cancelScheduledValues(t),r.setValueAtTime(r.value,t),r.linearRampToValueAtTime(e,t+.015)},o=()=>{for(let t of tA)e.removeEventListener(t,o);n.dipping=!1,s(1)};return s(0),a(()=>{if(this._activeSources.includes(n)){for(let t of tA)e.addEventListener(t,o);try{e.currentTime=t+.015*e.playbackRate+1e-5}catch(e){em("webAudioTransport.seekUnderDip",e),o()}}},15),!0}groupInput(e,t,a){let n=this._groups.get(e);if(n){if(n.generation!==this._playGeneration)try{n.reanchor(a),n.generation=this._playGeneration}catch(e){em("webAudioTransport.groupReanchor",e)}return n.input}if(!this._ctx||!this._masterGain)return null;let i=this._ctx.createGain(),r=this._ctx.createGain();r.connect(this._masterGain);let s=()=>(function(e,t){let a=Array.from(e?.querySelectorAll?.(`${ec}[${eu}]`)??[]).find(e=>e.getAttribute(eu)===t);if(a)return a;let n=e?.getElementById(t)??null;return n&&n.tagName?.toLowerCase()===ec?n:null})(t,e),o=s(),l=this._ctx.createGain();l.gain.value=+!o?.hasAttribute("data-hidden"),l.connect(r);let u=this._ctx.createGain();u.gain.value=b(ed(o)),u.connect(l);let c={param:u.gain,gain:()=>ed(s())},h=el(this._ctx,o??{getAttribute:()=>null},i,u,a,void 0,o?c:void 0);return this._groups.set(e,{input:i,output:r,isPresent:()=>null!==s(),fader:u,muteGain:l,fx:h,generation:this._playGeneration,reanchor:e=>{I([{param:u.gain}]);let t=s();u.gain.value=b(ed(t)),l.gain.value=+!t?.hasAttribute("data-hidden"),h?.reanchor(e),t&&t!==o&&eo(c,er(t,es(t).chain),e)},dispose:()=>{try{h?.dispose(),i.disconnect(),u.disconnect(),l.disconnect(),r.disconnect()}catch{}}}),this.attachGroupTap(e,r),i}startMetering(){for(let[e,t]of(this._metering=!0,this.attachMasterTap(),this._groups))this.attachGroupTap(e,t.output)}stopMetering(){for(let e of(this._metering=!1,this._masterTap?.dispose(),this._masterTap=null,this._groupTaps.values()))e.dispose();this._groupTaps.clear()}readLevels(){let e={};for(let[t,a]of this._groupTaps)this._groups.get(t)?.isPresent()&&(e[t]=a.read());return{master:this._masterTap?.read()??{l:0,r:0},groups:e}}attachMasterTap(){this._ctx&&this._masterGain&&!this._masterTap&&(this._masterTap=tl(this._ctx,this._busOut??this._masterGain))}attachGroupTap(e,t){this._metering&&this._ctx&&!this._groupTaps.has(e)&&this._groupTaps.set(e,tl(this._ctx,t))}setGroupMuted(e,t){let a=this._groups.get(e);if(a)try{a.muteGain.gain.value=+!t}catch(e){em("webAudioTransport.setGroupMuted",e)}}ensureMasterBus(e,t){let a;if(!this._ctx||!this._masterGain||!this._busOut)return;if(this._master){if(this._master.generation===this._playGeneration)return;try{this._master.fx?.reanchor(t),this._master.generation=this._playGeneration}catch(e){em("webAudioTransport.masterReanchor",e)}return}let n=(a=e.querySelector("[data-composition-id]"))&&!a.parentElement?.closest("[data-composition-id]")?a:null;if(!n)return;this._masterGain.disconnect(this._busOut);let i=el(this._ctx,n,this._masterGain,this._busOut,t,t_);this._master={fx:i,generation:this._playGeneration}}resolveDestination(e,t,a,n){var i;if(!this._masterGain)return null;let r={scheduledAt:t,elapsed:a,rate:n},s=void 0===this._busDocument?e.ownerDocument:this._busDocument;if(!s)return this._masterGain;this.ensureMasterBus(s,r);let o="string"==typeof e.tagName&&"function"==typeof e.getAttribute&&("audio"===(i=e).tagName.toLowerCase()||"function"==typeof i.hasAttribute&&function(e){if("video"!==e.tagName.toLowerCase()||e.hasAttribute("muted"))return!1;let t=e.getAttribute("data-has-audio");return null===t||"true"===t}(i))&&e.getAttribute(eh)||null;return o?this.groupInput(o,s,r)??this._masterGain:this._masterGain}handleSourceEnded(e,t,a,n){let i=this._activeSources.indexOf(t);if(-1!==i){this._activeSources.splice(i,1),a.muted=n;try{e.disconnect(),t.fx?.dispose(),t.fades?.node.disconnect(),t.clipGainNode.disconnect(),t.laneNode.disconnect(),t.gainNode.disconnect()}catch{}0===this._activeSources.length&&(this._paused=!0)}}async schedulePlayback(e,t,a,n,i,r,s,o=1,l=1/0,u=a){if(!this._ctx||!this._masterGain||s!==this._playGeneration)return null;try{if(await this.wake(),s!==this._playGeneration)return null;let c=i(),h=tw(o),d=eV(e),p=this._ctx.createBufferSource();p.buffer=t,p.playbackRate.value=h*d;let m=function(e){if(Number.isFinite(e.duration))return e.duration;let t=eB.get(e);return void 0!==t&&t.src===e.src?t.seconds:0/0}(e),f=Number.isFinite(m)?m:t.duration;e.loop&&f>n&&(p.loop=!0,p.loopStart=n,p.loopEnd=f);let g=this._ctx.createGain();g.gain.value=r;let b=c-a,y=this._ctx.currentTime;g.connect(this.resolveDestination(e,y,c,h)??this._masterGain);let v=u-a,{fx:_,laneNode:w,clipGainNode:k,fades:x}=tk(this._ctx,e,p,g,{scheduledAt:y,elapsed:b,rate:h},{from:Math.max(b,v,0),clipDuration:l});if(this._rate=h,this._rateAnchorCtx=y,this._rateAnchorComp=c,!function(e,t){let{elapsed:a,mediaStart:n,scheduledAt:i,globalRate:r,mediaRate:s,clipDuration:o,headCut:l}=t,u=Number.isFinite(o)&&o>0,c=Math.max(a,l,0),h=(o-c)*s;if(u&&h<=0)return!1;let d=c>a?i+(c-a)/r:0,p=c*s+n;return e.loop&&(p=e.loopStart+(p-e.loopStart)%(e.loopEnd-e.loopStart)),u?e.start(d,p,h):e.start(d,p),!0}(p,{elapsed:b,mediaStart:n,scheduledAt:y,globalRate:h,mediaRate:d,clipDuration:l,headCut:v}))return p.disconnect(),_?.dispose(),x?.node.disconnect(),k.disconnect(),w.disconnect(),g.disconnect(),null;let M=e.muted;e.muted=!0,M||e.paused||!ep().__hfDebug||console.debug("[hyperframes] webAudioTransport claimed fallback-playing element:",e.currentSrc||e.getAttribute("src")||"");let A={fx:_,fades:x,el:e,sourceNode:p,sourceKind:"buffer",gainNode:g,laneNode:w,clipGainNode:k,compositionStart:a,mediaStart:n,scheduledAt:y,priorMuted:M,priorVolume:e.volume,mediaPlaybackRate:d,bounded:Number.isFinite(l)&&l>0};return this._activeSources.push(A),this._paused=!1,p.addEventListener("ended",()=>this.handleSourceEnded(p,A,e,M)),A}catch(e){return em("webAudioTransport.schedule",e),null}}releaseRouted(e){let t=this._activeSources.find(t=>t.el===e&&"media-element"===t.sourceKind);t&&(this._activeSources.splice(this._activeSources.indexOf(t),1),this.dispose(t,!1),this._handedOver.add(e))}hasHandedOverSources(){return this._activeSources.some(e=>tx(e)&&this._handedOver.has(e.el))}setRate(e){let t=tw(e);if(t===this._rate)return!1;for(let e of(this._ctx&&!this._paused&&(this._rateAnchorComp=this.getTime(),this._rateAnchorCtx=this._ctx.currentTime),this._rate=t,this._activeSources))if(tx(e))try{e.sourceNode.playbackRate.value=t*e.mediaPlaybackRate,e.fx?.setRate(t),this._ctx&&!this._paused&&e.fades?.rebook({scheduledAt:this._ctx.currentTime,elapsed:this.getTime()-e.compositionStart,rate:t})}catch(e){em("webAudioTransport.setRate",e)}return this.setBusRate(t),!0}setBusRate(e){for(let t of[...this._groups.values(),...this._master?[this._master]:[]])try{t.fx?.setRate(e)}catch(e){em("webAudioTransport.setRate.bus",e)}}hasBoundedActiveSources(){return this._activeSources.some(e=>tx(e)&&e.bounded)}stopAll(){for(let e of this._activeSources)this.dispose(e);this._activeSources=[],this.reconnectHandedOver(),this._paused=!0,this._playGeneration+=1,this.rest()}reconnectHandedOver(){for(let e of this._handedOver)try{this._ctx&&this._mediaElementSources.get(e)?.connect(this._ctx.destination)}catch(e){em("webAudioTransport.reconnectHandedOver",e)}this._handedOver.clear()}releaseDetached(){this._activeSources=this._activeSources.filter(e=>!!e.el.isConnected||(this.dispose(e,!1),!1))}dispose(e,t=!0){e.unfollow?.();try{tx(e)&&e.sourceNode.stop(),e.sourceNode.disconnect(),e.fx?.dispose(),e.fades?.node.disconnect(),e.dipNode?.disconnect(),e.clipGainNode.disconnect(),e.laneNode.disconnect(),e.gainNode.disconnect()}catch{}tx(e)?e.el.muted=e.priorMuted:(e.el.volume=e.priorVolume,this._ctx&&t&&e.sourceNode.connect(this._ctx.destination))}setVolume(e){this._masterVolume=Math.max(0,Math.min(1,e)),this.applyMasterGain()}setElementVolume(e,t,a=1,n=t){for(let i of this._activeSources)if(i.el===e)try{"media-element"===i.sourceKind&&(i.el.volume=1),i.gainNode.gain.value=b(i.fades?n:t),i.clipGainNode.gain.value=b(a)}catch(e){em("webAudioTransport.setElementVolume",e)}}setMuted(e){this._masterMuted=e,this.applyMasterGain()}applyMasterGain(){this._monitorGain&&(this._monitorGain.gain.value=this._masterMuted?0:this._masterVolume)}ownsClock(){return!this._paused&&this._activeSources.some(tx)}ownsElement(e){return!this._paused&&this._activeSources.some(t=>t.el===e&&tx(t))}routesElement(e){return!this._paused&&this._activeSources.some(t=>t.el===e)}destroy(){for(let e of(this._fetches.abort(),this._fetches=new AbortController,this.stopAll(),this.stopMetering(),this._groups.values()))e.dispose();if(this._groups.clear(),this._master?.fx?.dispose(),this._master=null,this._bufferCache.clear(),this._failedSrcs.clear(),this._mediaElementSources=new WeakMap,this._playingCaptured.clear(),this._suspendPending=!1,null!==this._restTimer&&n(this._restTimer),this._restTimer=null,this._ctx)try{this._ctx.close()}catch{}this._ctx=null,this._masterGain=null,this._busOut=null,this._monitorGain=null,this._masterVolume=1,this._masterMuted=!1}},tR={method:"GET",credentials:"same-origin",redirect:"error"},tG=["data-audio-group"],tC=["pointerdown","touchend","keydown"],tP=class{constructor(e){this._host=e}_host;_transport=null;_clockTimer=null;_unlock=null;postClaims(){let e=this._host.copies().flatMap(e=>e.claimed&&e.listedKey?[e.listedKey]:[]);this._host.sendControl("set-parent-audio",{clips:e})}play(){if(1!==this._host.getPlaybackRate())return this.release();let e=this._open();if(!e)return;e.context?.state!=="running"&&(e.context?.resume().catch(()=>{}),this._armUnlock(e)),e.stopAll();let t=e.currentGeneration();for(let a of this._host.copies())this._start(e,a,t)}pause(){this._transport?.stopAll(),this._stopClock()}release(){this.pause();let e=this._host.copies().filter(e=>e.claimed);for(let t of e)t.claimed=!1;e.length>0&&this.postClaims()}setRate(e){1!==e&&this.release()}setVolume(e){this._transport?.setVolume(e)}setMuted(e){this._transport?.setMuted(e)}reset(){this.pause(),this._disarmUnlock()}destroy(){this.reset(),this._transport?.destroy(),this._transport=null}_open(){return this._transport??=new tT({fetchInit:tR,busDocument:null,context:this._host.takeTapContext?.()??void 0}),this._transport.open()?(this._transport.setVolume(this._host.getVolume()),this._transport.setMuted(this._host.getMuted()),this._transport):null}async _start(e,t,a){if(!await tN(e,t)||a!==e.currentGeneration())return;let n=await e.decodeAudioElement(t.el);if(!n||a!==e.currentGeneration()||this._host.isPaused())return;let i=Number.parseFloat(t.el.getAttribute("data-volume")??"");await e.schedulePlayback(t.el,n,t.start,t.mediaStart,()=>this._time(e),Number.isFinite(i)?i:1,a,1,t.duration)&&(this._claim(t),this._startClock(e))}_claim(e){e.claimed||(e.claimed=!0,e.el.pause(),this.postClaims())}_time(e){let t=e.getTime();return t>=0?t:this._host.getCurrentTime()}_startClock(e){this._postClock(e),this._clockTimer??=setInterval(()=>this._postClock(e),250)}_postClock(e){let t=e.getTime();if(t<0)return;let a=performance.timeOrigin+performance.now();this._host.sendControl("audio-clock",{time:t,rate:this._host.getPlaybackRate(),at:a})}_stopClock(){null!==this._clockTimer&&clearInterval(this._clockTimer),null!==this._clockTimer&&this._host.sendControl("audio-clock",{time:null}),this._clockTimer=null}_armUnlock(e){if(this._unlock)return;let t=()=>{this._disarmUnlock(),e.context?.resume().catch(()=>{})};for(let e of tC)document.addEventListener(e,t,{capture:!0});this._unlock=t}_disarmUnlock(){let e=this._unlock;if(e){for(let t of tC)document.removeEventListener(t,e,{capture:!0});this._unlock=null}}};async function tN(e,t){var a;let{el:n}=t;return!(!t.listedKey||t.mastered||"AUDIO"!==n.tagName||!function(e){try{return new URL(e).origin===location.origin}catch{return!1}}(n.src)||tG.some(e=>n.hasAttribute(e)))&&(n.readyState<HTMLMediaElement.HAVE_METADATA&&await (a=n,new Promise(e=>{let t=()=>{clearTimeout(n),a.removeEventListener("loadedmetadata",t),a.removeEventListener("error",t),e()},n=setTimeout(t,5e3);a.addEventListener("loadedmetadata",t),a.addEventListener("error",t)})),await function(e){let t;try{t=new URL(e,document.baseURI).href}catch{return Promise.resolve(null)}let a=tn.get(t);if(a)return a;let n=(async()=>{let e=new AbortController;try{let a=await fetch(t,{headers:{Range:"bytes=0-0"},signal:e.signal}),n=/\/(\d+)$/.exec(a.headers.get("content-range")??"")?.[1]??(200===a.status?a.headers.get("content-length"):null);return null===n?null:(ti.set(t,Number(n)),Number(n))}catch{return null}finally{e.abort()}})();return tn.set(t,n),n}(n.src),function(){let{userAgent:e}=navigator;return/AppleWebKit/.test(e)&&!/Chrom(e|ium)\/|Edg\/|Android/.test(e)}()&&ev(n)&&!function(e){let t=eL(e);if(!t)return!1;try{return(ti.get(new URL(t,document.baseURI).href)??0)>=0x2000000}catch{return!1}}(n)&&e.fitsDecodeBudget(n)&&"number"==typeof eU(n)&&1===eV(n))}e.s(["ParentAudio",0,tP])}]);