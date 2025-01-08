/*!
 * All material copyright ESRI, All Rights Reserved, unless otherwise specified.
 * See https://github.com/Esri/calcite-design-system/blob/dev/LICENSE.md for details.
 * v3.0.0-next.69
*/
import{a as Z}from"./DUPYGNKL.js";import{a as j}from"./J4IXZ5YF.js";import{I as C,d as w,e as y,f as g,v as z,y as $}from"./DBURUFYJ.js";function S(s,i,n){let a=i[0]-s[0],h=n[0]-i[0],l=i[1]-s[1],o=n[1]-i[1],r=l/(a||h<0&&0),e=o/(h||a<0&&0),t=(r*h+e*a)/(a+h);return(Math.sign(r)+Math.sign(e))*Math.min(Math.abs(r),Math.abs(e),.5*Math.abs(t))||0}function G(s,i,n){let a=i[0]-s[0],h=i[1]-s[1];return a?(3*h/a-n)/2:n}function O(s,i,n,a,h){let[l,o]=s,[r,e]=i,t=(r-l)/3,c=h([l+t,o+t*n]).join(","),d=h([r-t,e-t*a]).join(","),p=h([r,e]).join(",");return`C ${c} ${d} ${p}`}function E({width:s,height:i,min:n,max:a}){let h=a[0]-n[0],l=a[1]-n[1];return o=>{let r=(o[0]-n[0])/h*s,e=i-o[1]/l*i;return[r,e]}}function R(s){let[i,n]=s[0],a=[i,n],h=[i,n];return s.reduce(({min:l,max:o},[r,e])=>({min:[Math.min(l[0],r),Math.min(l[1],e)],max:[Math.max(o[0],r),Math.max(o[1],e)]}),{min:a,max:h})}function q({data:s,min:i,max:n,t:a}){if(s.length===0)return"";let[h,l]=a(s[0]),[o,r]=a(i),[e]=a(n),t,c,d,p=s.reduce((v,x,m)=>{if(c=s[m-2],d=s[m-1],m>1){let u=S(c,d,x),k=t===void 0?G(c,d,u):t,b=O(c,d,k,u,a);return t=u,`${v} ${b}`}return v},`M ${o},${r} L ${o},${l} L ${h},${l}`),M=s[s.length-1],f=O(d,M,t,G(d,M,t),a);return`${p} ${f} L ${e},${r} Z`}var H=w`:host{display:block;block-size:100%}.svg{fill:currentColor;stroke:transparent;margin:0;display:block;block-size:100%;inline-size:100%;padding:0}.svg .graph-path--highlight{fill:var(--calcite-color-brand);opacity:.5}:host([hidden]){display:none}[hidden]{display:none}`,L=class extends z{constructor(){super(...arguments),this.graphId=`calcite-graph-${j()}`,this.resizeObserver=Z("resize",()=>this.requestUpdate()),this.data=[]}static{this.properties={colorStops:0,data:0,highlightMax:9,highlightMin:9,max:11,min:11}}static{this.styles=H}connectedCallback(){super.connectedCallback(),this.resizeObserver?.observe(this.el)}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver?.disconnect()}render(){let{data:i,colorStops:n,el:a,highlightMax:h,highlightMin:l,min:o,max:r}=this,e=this.graphId,{clientHeight:t,clientWidth:c}=a;if(!i||i.length===0)return y`<svg aria-hidden=true class="svg" height=${t??$} preserveAspectRatio=none viewBox=${`0 0 ${c} ${t}`} width=${c??$}></svg>`;let{min:d,max:p}=R(i),M=d,f=p;(o<d[0]||o>d[0])&&(M=[o,0]),(r>p[0]||r<p[0])&&(f=[r,p[1]]);let v=E({min:M,max:f,width:c,height:t}),[x]=v([l,f[1]]),[m]=v([h,f[1]]),u=q({data:i,min:d,max:p,t:v}),k=n?`url(#linear-gradient-${e})`:void 0;return y`<svg aria-hidden=true class="svg" height=${t??$} preserveAspectRatio=none viewBox=${`0 0 ${c} ${t}`} width=${c??$}>${n?g`<defs><linearGradient .id=${`linear-gradient-${e}`} x1=0 x2=1 y1=0 y2=0>${n.map(({offset:b,color:A,opacity:B})=>g`<stop offset=${`${b*100}%`} stop-color=${A??$} stop-opacity=${B??$} />`)}</linearGradient></defs>`:null}${l!==void 0?[g`<mask height=100% .id=${`${e}1`} width=100% x=0% y=0%><path d=${`
            M 0,0
            L ${x-1},0
            L ${x-1},${t}
            L 0,${t}
            Z
          `} fill=white /></mask>`,g`<mask height=100% .id=${`${e}2`} width=100% x=0% y=0%><path d=${`
            M ${x+1},0
            L ${m-1},0
            L ${m-1},${t}
            L ${x+1}, ${t}
            Z
          `} fill=white /></mask>`,g`<mask height=100% .id=${`${e}3`} width=100% x=0% y=0%><path d=${`
                M ${m+1},0
                L ${c},0
                L ${c},${t}
                L ${m+1}, ${t}
                Z
              `} fill=white /></mask>`,g`<path class="graph-path" d=${u??$} fill=${k??$} mask=${`url(#${e}1)`} />`,g`<path class="graph-path--highlight" d=${u??$} fill=${k??$} mask=${`url(#${e}2)`} />`,g`<path class="graph-path" d=${u??$} fill=${k??$} mask=${`url(#${e}3)`} />`]:g`<path class="graph-path" d=${u??$} fill=${k??$} />`}</svg>`}};C("calcite-graph",L);export{L as Graph};
