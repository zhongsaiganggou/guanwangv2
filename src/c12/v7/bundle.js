(()=>{var ts="zs-param@2.0-joint";var Sl=10.7639104167,ut={length:{min:5,max:200},width:{min:5,max:120},eaveHeight:{min:3,max:30},slopeDeg:{min:1,max:30},bayTarget:{min:5,max:9},purlinSpacing:{min:1,max:2},girtSpacing:{min:1,max:2},panelWidth:{min:.8,max:1.2},braceEveryN:{min:1,max:10}},Vs=["factory","warehouse"],Hs=["single-skin","double-skin","sandwich"],kt={bayTargetDefault:6,spanLocked:1,warningSpan:36,gableOverhang:.3,roofOverhang:.4,tieLines:3,roofBracePerBay:4},ga=1e-6;function Et(i){return typeof i=="number"&&Number.isFinite(i)}function Ml(i){return JSON.parse(JSON.stringify(i))}function _a(i,e){if(Array.isArray(i)||Array.isArray(e))return e===void 0?i:Ml(e);if(i&&e&&typeof i=="object"&&typeof e=="object"){let t=Ml(i);for(let n of Object.keys(e))t[n]=_a(i[n],e[n]);return t}return e===void 0?i:e}function es(i,e,t){return Math.min(t,Math.max(e,i))}function Jt(i){return Math.round(i*1e4)/1e4}function ks(i){return Math.ceil(i-ga)}function ns(i={}){return _a({schemaVersion:ts,locale:"zh",units:{storage:"m",display:"metric"},project:{name:"\u4E2D\u8D5B\u94A2\u7ED3\u6784\u65B9\u6848",code:"ZS-DEMO-0001",revision:"V1.0",date:"2026-12-17"},building:{use:"factory",length:60,width:30,eaveHeight:8},roof:{form:"gable",slopeDeg:5},structure:{bayTarget:6,spans:1,maxSpan:36,purlinSpacing:1.5,girtSpacing:1.5,braceEveryN:4},envelope:{panelWidth:1,roofColor:"#4d6f9f",wallColor:"#e2e7ee",cladding:"single-skin",roofOverhang:.4,gableOverhang:.3,gutter:!0,downspoutSpacing:12,roofThicknessMm:.5,wallThicknessMm:.5},openings:{rollerDoorCount:1,personDoor:!0,windowBand:!0,canopy:!1,doors:[{id:"M1",type:"rolling",wall:"front",offset:3,width:4,height:4,qty:1},{id:"M2",type:"personnel",wall:"front",offset:12,width:1,height:2.1,qty:1}],windows:[{id:"C1",type:"window",wall:"left",offset:3,width:1.5,height:1.2,sill:1.2,qty:3},{id:"C2",type:"window",wall:"right",offset:3,width:1.5,height:1.2,sill:1.2,qty:3},{id:"C3",type:"window",wall:"back",offset:6,width:1.5,height:1.2,sill:1.2,qty:2}],skylights:[]},crane:{enabled:!1,tonnage:0},extras:{mezzanine:!1,office:!1,canopy:{enabled:!1,width:3,depth:2,qty:1},ventilatorQty:0}},i)}function sn(i={}){let e=i||{};e.dims&&!e.building&&(e=Au(e));let t=_a(ns(),e),n=[],s=[];Vs.includes(t.building.use)||(n.push({path:"building.use",code:"E_INVALID_USE",message:`use must be one of ${Vs.join("/")}`}),t.building.use="factory");for(let l of["length","width","eaveHeight"]){let c=t.building[l];Et(c)?(c<ut[l].min||c>ut[l].max)&&(n.push({path:`building.${l}`,code:"E_OUT_OF_RANGE",message:`${l}=${c} outside ${ut[l].min}..${ut[l].max} m`}),t.building[l]=es(c,ut[l].min,ut[l].max)):(n.push({path:`building.${l}`,code:"E_NOT_NUMBER",message:`${l} must be a finite number`}),t.building[l]=ns().building[l])}(!Et(t.roof.slopeDeg)||t.roof.slopeDeg<ut.slopeDeg.min||t.roof.slopeDeg>ut.slopeDeg.max)&&(n.push({path:"roof.slopeDeg",code:"E_OUT_OF_RANGE",message:"roof slope outside allowed range"}),t.roof.slopeDeg=es(Et(t.roof.slopeDeg)?t.roof.slopeDeg:5,ut.slopeDeg.min,ut.slopeDeg.max)),t.roof.form!=="gable"&&(n.push({path:"roof.form",code:"E_NOT_IMPLEMENTED",message:"phase-1 only supports gable roof"}),s.push("\u5355\u5761\u5C4B\u9762\u4E3A\u9884\u7559\u6269\u5C55\u70B9\uFF0C\u672C\u7248\u6309\u53CC\u5761\u51FA\u56FE / mono roof reserved, gable used"),t.roof.form="gable");for(let[l,c]of Object.entries({bayTarget:ut.bayTarget,purlinSpacing:ut.purlinSpacing,girtSpacing:ut.girtSpacing,braceEveryN:ut.braceEveryN})){let h=t.structure[l];(!Et(h)||h<c.min||h>c.max)&&(n.push({path:`structure.${l}`,code:"E_OUT_OF_RANGE",message:`${l} outside ${c.min}..${c.max}`}),t.structure[l]=es(Et(h)?h:c.min,c.min,c.max))}t.structure.spans!==1&&(s.push("\u591A\u8DE8\u4E3A\u9884\u7559\u6269\u5C55\u70B9\uFF1A\u5F53\u524D\u7248\u672C\u9501\u5B9A\u5355\u8DE8\uFF083D/\u56FE\u7EB8/BOM \u540C\u53E3\u5F84\uFF09 / multi-span reserved, single span locked for now"),t.structure.spans=1),t.building.width>kt.warningSpan&&s.push(`\u8DE8\u5EA6 ${Jt(t.building.width)} m > ${kt.warningSpan} m\uFF0C\u95E8\u5F0F\u521A\u67B6\u53EF\u884C\u6027\u987B\u7ED3\u6784\u5DE5\u7A0B\u5E08\u590D\u6838 / span ${Jt(t.building.width)} m > ${kt.warningSpan} m, needs structural review by engineer`),(!Et(t.envelope.panelWidth)||t.envelope.panelWidth<ut.panelWidth.min||t.envelope.panelWidth>ut.panelWidth.max)&&(n.push({path:"envelope.panelWidth",code:"E_OUT_OF_RANGE",message:"panelWidth outside allowed range"}),t.envelope.panelWidth=es(Et(t.envelope.panelWidth)?t.envelope.panelWidth:1,ut.panelWidth.min,ut.panelWidth.max)),Hs.includes(t.envelope.cladding)||(n.push({path:"envelope.cladding",code:"E_INVALID_CLADDING",message:`cladding must be one of ${Hs.join("/")}`}),t.envelope.cladding="single-skin");let r=t.openings.rollerDoorCount;(!Et(r)||r<0||r>4||!Number.isInteger(r))&&(n.push({path:"openings.rollerDoorCount",code:"E_OUT_OF_RANGE",message:"rollerDoorCount must be integer 0..4"}),t.openings.rollerDoorCount=es(Math.round(Et(r)?r:1),0,4));let o=t.building.width,a=t.building.length;for(let l of[...t.openings.doors,...t.openings.windows]){let c=l.wall==="front"||l.wall==="back"?a:o;(!Et(l.width)||l.width<=0)&&n.push({path:`openings.${l.id}`,code:"E_INVALID_WIDTH",message:`${l.id}: width invalid`}),(!Et(l.height)||l.height<=0)&&n.push({path:`openings.${l.id}`,code:"E_INVALID_HEIGHT",message:`${l.id}: height invalid`}),Et(l.offset)&&Et(l.width)&&(l.offset<0||l.offset+l.width>c+ga)&&n.push({path:`openings.${l.id}`,code:"E_OUT_OF_WALL",message:`${l.id}: \u6D1E\u53E3\u8D85\u51FA\u5899\u957F / opening outside wall ${c} m`}),Et(l.height)&&l.height>t.building.eaveHeight+ga&&n.push({path:`openings.${l.id}`,code:"E_ABOVE_EAVE",message:`${l.id}: \u6D1E\u9AD8\u8D85\u8FC7\u6A90\u53E3\u9AD8 / above eave`})}return["metric","imperial"].includes(t.units.display)||(n.push({path:"units.display",code:"E_INVALID_UNIT",message:"units.display must be metric|imperial"}),t.units.display="metric"),t.schemaVersion=ts,t.units.storage="m",{ok:n.length===0,params:t,errors:n,warnings:s}}function Au(i){let e=i.dims||{},t=i.structure||{},n={building:{use:i.project&&(i.project.buildingType||i.project.usage)||i.building?.use||"factory",length:e.length??60,width:e.width??30,eaveHeight:e.eaveHeight??8},roof:{form:i.roof&&i.roof.form||(e.roofType==="mono"?"mono":"gable"),slopeDeg:Et(i.roof&&i.roof.slopeDeg)?i.roof.slopeDeg:Et(e.roofSlopeDeg)?e.roofSlopeDeg:5},structure:{bayTarget:Et(t.bayTarget)?t.bayTarget:Et(t.baySpacingTarget)?t.baySpacingTarget:kt.bayTargetDefault,spans:1,purlinSpacing:t.purlinSpacing??1.5,girtSpacing:t.girtSpacing??1.5,braceEveryN:t.braceEveryN??4},openings:{}};if(i.project&&(n.project=i.project),i.units&&(n.units=i.units),(e.roofOverhang!=null||e.gableOverhang!=null)&&(n.envelope={roofOverhang:e.roofOverhang??kt.roofOverhang,gableOverhang:e.gableOverhang??kt.gableOverhang}),i.envelope){n.envelope=n.envelope||{},i.envelope.gutter!=null&&(n.envelope.gutter=i.envelope.gutter),i.envelope.downspoutSpacing!=null&&(n.envelope.downspoutSpacing=i.envelope.downspoutSpacing),i.envelope.cladding&&(n.envelope.cladding=i.envelope.cladding),i.envelope.roofColor&&(n.envelope.roofColor=i.envelope.roofColor),i.envelope.wallColor&&(n.envelope.wallColor=i.envelope.wallColor);let s=i.envelope.wall&&i.envelope.wall.material;s&&(n.envelope.cladding=s==="single-skin"?"single-skin":s==="double-skin"?"double-skin":"sandwich"),i.envelope.roof&&i.envelope.roof.color&&(n.envelope.roofColor=i.envelope.roof.color),i.envelope.wall&&i.envelope.wall.color&&(n.envelope.wallColor=i.envelope.wall.color)}return i.openings&&(i.openings.doors&&(n.openings.doors=i.openings.doors),i.openings.windows&&(n.openings.windows=i.openings.windows),i.openings.skylights&&(n.openings.skylights=i.openings.skylights)),i.extras&&(n.extras=i.extras),i.crane&&(n.crane=i.crane),n}function _i(i){let t=(i&&i.building&&i.schemaVersion===ts?{params:i}:sn(i)).params||i,n=t.building.length,s=t.building.width,r=t.building.eaveHeight,o=t.roof.slopeDeg,a=o*Math.PI/180,l=Math.cos(a),c=Math.tan(a),h=t.envelope.roofOverhang,d=t.envelope.gableOverhang,f=Math.max(1,Math.round(n/t.structure.bayTarget)),p=n/f,g=f+1,y=kt.spanLocked,m=g*(y+1),u=Array.from({length:g},(pe,oe)=>Jt(oe*p)),w=Array.from({length:g},(pe,oe)=>String(oe+1)),x=["A","B"],T=s/2*c,N=r+T,R=(s/2+h)/l,E=o,z=.5*s*T,b=2*z,M=R*(n+2*d),B=2*M,Y=ks(R/t.structure.purlinSpacing)+1,ne=2*Y-1,L=n+2*d,k=ne*L,$=ks(r/t.structure.girtSpacing)+1,Q=$*4,J=2*(n+s),Z=$*J,te=[];for(let pe=1;pe<=f;pe++)(pe===1||pe===f||(pe-1)%t.structure.braceEveryN===0)&&te.push(pe);let se=te.length*2,ue=se*2,q=Math.sqrt(p*p+r*r),re=te.length*kt.roofBracePerBay,de=Math.sqrt(p*p+R*R),xe=kt.tieLines,_e=xe*n,Ee=J*r+b,Re=t.openings.doors.reduce((pe,oe)=>pe+oe.width*oe.height*(oe.qty||1),0),Me=t.openings.windows.reduce((pe,oe)=>pe+oe.width*oe.height*(oe.qty||1),0),Ce=(t.openings.skylights||[]).reduce((pe,oe)=>pe+oe.width*oe.length*(oe.qty||1),0),C=Re+Me,le=Math.max(0,Ee-C),K=n+2*d,A=t.envelope.gutter?2*n:0,V=Math.max(2,ks(n/t.envelope.downspoutSpacing)+1)*2,H=V*r,v=t.extras.canopy&&t.extras.canopy.enabled?t.extras.canopy.width*t.extras.canopy.depth*t.extras.canopy.qty:0,_=Math.max(1,Math.ceil(n/t.envelope.panelWidth)),U=Math.max(1,Math.ceil(n/t.envelope.panelWidth)),j=Math.max(1,Math.ceil(s/t.envelope.panelWidth)),ee=n*s*r+n*.5*s*T,ie=[{index:0,z0:0,z1:Jt(s),width:Jt(s),half:Jt(s/2),ridgeZ:Jt(s/2),rise:Jt(T),ridgeHeight:Jt(N),axisLeft:"a",axisRight:"b"}];return{schemaVersion:ts,length:n,width:s,eaveHeight:r,area:n*s,footprintArea:n*s,perimeter:J,volume:ee,bay:p,bays:f,frames:g,spans:y,columns:m,axisNumbers:w,axisLetters:x,slopeDeg:o,slopeAngleDeg:E,slopePercent:c*100,rise:T,ridgeHeight:N,slopeLength:R,roofArea:B,roofAreaPerSlope:M,gableAreaEach:z,gableAreaTotal:b,wallGrossArea:Ee,wallArea:Ee,openingsArea:C,doorsArea:Re,windowsArea:Me,skylightArea:Ce,wallPanelArea:le,purlin:{rowsPerSlope:Y,lines:ne,length:k,spacing:t.structure.purlinSpacing,pieceLength:L},girt:{rows:$,pieces:Q,length:Z,spacing:t.structure.girtSpacing},brace:{bays:te,planes:se,diagonals:ue,diagonalLength:q},roofBrace:{diagonals:re,diagonalLength:de,perBay:kt.roofBracePerBay},tie:{lines:xe,length:_e},ridgeLength:K,gutterLength:A,downspoutCount:V,downspoutLength:H,canopyArea:v,openingRows:Ru(t),purlinProjectedRows:Cu(t,l),grid:{bays:f,baySpacing:p,frameCount:g,frameXs:u,axisLabels:w},spanCount:y,spanWidth:Jt(s),spans_list:ie,columnLineAxes:["a","b"],columnLineZ:[0,Jt(s)],internalColumnLines:0,columnLineCount:2,purlinsPerSlope:Y,purlinLines:ne,ridgeLines:1,girtRows:$,roofPanelSegments:_,wallPanelSegmentsLong:U,wallPanelSegmentsShort:j,girtLevels:Array.from({length:$},(pe,oe)=>Jt(Math.min(r,oe*t.structure.girtSpacing)))}}function El(i){return Object.assign(i,{spans:i.spans_list})}function Ru(i){let e=[];for(let t of i.openings.doors)for(let n=0;n<(t.qty||1);n++)e.push({...t,index:n+1,kind:"door",wallLength:t.wall==="front"||t.wall==="back"?i.building.length:i.building.width,from:t.offset+n*(t.width+.5)});for(let t of i.openings.windows)for(let n=0;n<(t.qty||1);n++)e.push({...t,index:n+1,kind:"window",wallLength:t.wall==="front"||t.wall==="back"?i.building.length:i.building.width,from:t.offset+n*(t.width+1),sill:t.sill??1});return e}function Cu(i,e){let t=i.building.width,n=i.envelope.roofOverhang,s=(t/2+n)/e,r=ks(s/i.structure.purlinSpacing)+1,o=[];for(let a=0;a<r;a++){let l=a*i.structure.purlinSpacing,c=t/2-l*e;if(c<-n-1e-6)break;o.push(+c.toFixed(6))}return o}var ve={column:{h:.36,w:.24},rafter:{h:.42,w:.22},ridgePlate:{h:.46,w:.03},purlin:{h:.16,w:.06},girt:{h:.14,w:.05},brace:{r:.035},tie:{r:.03},gutter:{h:.22,w:.3},panelT:.045,doorT:.07,glassT:.03};var xa=4.2;var wl=4.6;function Qe(i){return Math.round(i*1e4)/1e4}function Ie(i,e,t){return[Qe(i),Qe(e),Qe(t)]}function ya(i){return{colorKey:"steel",selectable:!0,...i,a:i.a?i.a.map(Qe):void 0,b:i.b?i.b.map(Qe):void 0}}function Gs(i,e){let{length:t,width:n,eaveHeight:s}=i.building,{rise:r,ridgeHeight:o,slopeLength:a,grid:l,purlinsPerSlope:c,girtRows:h,roofPanelSegments:d}=e,f=n/2,p=e.spans&&e.spans.length?e.spans:[{index:0,z0:0,z1:n,width:n,half:f,ridgeZ:f,rise:r,ridgeHeight:o,axisLeft:"a",axisRight:"b"}],g=p.length,y=e.columnLineAxes||(g===1?["a","b"]:["a","c","b"]),m=e.columnLineZ||[0,...p.map(A=>A.z1)],u=Qe(ve.column.w/2+ve.panelT/2+.04),w=Math.atan2(r,f),x=Qe(ve.rafter.h/2+ve.panelT/2+.04),T=Qe(x*Math.cos(w)),N=Qe(x*Math.sin(w)),R=[],E=new Map,z=0;function b(A,P){if(E.has(A))return E.get(A);let V={id:A,group:P.group,element:P.element,axis:P.axis,subElement:P.subElement||null,selectable:P.selectable!==!1,modes:P.modes||["build","explode","inside"],explode:P.explode,instances:0,geometryKey:P.geometryKey,dims:P.dims||null,basisKey:P.basisKey||"",basisValue:P.basisValue??null};return E.set(A,V),V}function M(A,P){let V=b(A.id,A);V.instances+=1,R.push(ya({partId:V.id,group:V.group,element:V.element,subElement:V.subElement,axis:V.axis,geometryKey:V.geometryKey,phase:A.phase||"frame",order:z++,explode:V.explode,...P}))}let B=[0,0,-2.6],Y=[0,0,2.6];for(let A=0;A<=l.bays;A++){let P=l.frameXs[A],V=String(A+1).padStart(2,"0");for(let H=0;H<=g;H++){let v=m[H],_=y[H],U=H===0||H===g;M({id:`zs-frame-column-${_}${V}`,group:"frame",element:"column",axis:_,subElement:U?null:"pendulum",geometryKey:"ibeam",dims:U?{...ve.column,length:s,kind:"H \u578B\u94A2\u67F1\uFF08\u793A\u610F\u622A\u9762\uFF09"}:{...ve.column,length:s,kind:"\u5185\u67F1 / \u6447\u6446\u67F1\uFF08\u4E0A\u4E0B\u7AEF\u94F0\u63A5\uFF0C\u793A\u610F\u622A\u9762\uFF09"},explode:U?_==="a"?B:Y:[0,1.25,0],basisKey:U?"baySpacing":"spanRule",basisValue:Qe(U?l.baySpacing:e.spanWidth||n),phase:"frame"},{a:[P,0,v],b:[P,s,v],w:ve.column.w,h:ve.column.h,colorKey:U?"steel":"pendulum"})}for(let H of p){let v=H.index===0?"":`s${H.index+1}`,_=Qe(Math.hypot(H.width/2,H.rise));M({id:`zs-frame-rafter-${v}a${V}`,group:"frame",element:"rafter",axis:H.axisLeft,geometryKey:"ibeam",dims:{...ve.rafter,length:_,kind:"H \u578B\u94A2\u659C\u6881\uFF08\u793A\u610F\u622A\u9762\uFF09"},explode:[0,2.2,-1.2],basisKey:"slopeLength",basisValue:_,phase:"frame"},{a:Ie(P,s,H.z0),b:Ie(P,H.ridgeHeight,H.ridgeZ),w:ve.rafter.w,h:ve.rafter.h,colorKey:"steel",dirHint:1}),M({id:`zs-frame-rafter-${v}b${V}`,group:"frame",element:"rafter",axis:H.axisRight,geometryKey:"ibeam",dims:{...ve.rafter,length:_,kind:"H \u578B\u94A2\u659C\u6881\uFF08\u793A\u610F\u622A\u9762\uFF09"},explode:[0,2.2,1.2],basisKey:"slopeLength",basisValue:_,phase:"frame"},{a:Ie(P,H.ridgeHeight,H.ridgeZ),b:Ie(P,s,H.z1),w:ve.rafter.w,h:ve.rafter.h,colorKey:"steel",dirHint:-1}),M({id:`zs-frame-ridge-${v}${V}`,group:"frame",element:"ridge",axis:V,geometryKey:"plate",dims:{h:ve.ridgePlate.h,w:ve.ridgePlate.w,length:1.2,kind:"\u5C4B\u810A\u62FC\u63A5\u8282\u70B9\u677F"},explode:[0,3,0],basisKey:"ridgeLines",basisValue:g,phase:"frame"},{a:Ie(P,H.ridgeHeight-.1,H.ridgeZ-.6),b:Ie(P,H.ridgeHeight-.1,H.ridgeZ+.6),w:.035,h:ve.ridgePlate.h,colorKey:"steel"})}for(let H of["a","b"]){let v=H==="a"?p[0]:p[g-1],_=H==="a"?0:n,U=Ie(P,s-1.25,_),j=Math.min(.9,1.25/Math.max(.3,a)),ee=Ie(P,s+j*v.rise,H==="a"?j*v.half:n-j*v.half);M({id:`zs-bracing-knee-${H}${V}`,group:"bracing",element:"brace",subElement:"knee",axis:H,geometryKey:"rod",dims:{r:.09,kind:"\u67F1\u9876\u9685\u6491\uFF08\u793A\u610F\uFF09"},explode:[0,1.2,H==="a"?-1.6:1.6],basisKey:"frameCount",basisValue:l.frameCount,phase:"frame"},{a:U,b:ee,w:.09,h:.09,colorKey:"steel"})}}let ne=i.envelope.gableOverhang??.3,L=Qe(t+2*ne),k=1;for(let A of p)for(let P of["a","b"]){let V=P==="a"?c:c-1;for(let H=0;H<V;H++){let v=c===1?1:H/(c-1),_=s+v*A.rise,U=P==="a"?A.z0+v*A.width:A.z1-v*A.width,j=`r${String(k++).padStart(2,"0")}`;M({id:`zs-purlin-purlin-${j}`,group:"purlin",element:"purlin",axis:P==="a"?A.axisLeft:A.axisRight,geometryKey:"plate",dims:{h:ve.purlin.h,w:ve.purlin.w,length:L,kind:"\u5C4B\u9762\u6AA9\u6761 C/Z\uFF08\u793A\u610F\uFF09"},explode:[0,4.2,0],basisKey:"purlinSpacing",basisValue:i.structure.purlinSpacing,phase:"frame"},{a:Ie(-ne,_,U),b:Ie(t+ne,_,U),w:ve.purlin.w,h:ve.purlin.h,colorKey:"purlin"})}}let $=e.girtLevels||Array.from({length:h},(A,P)=>Qe(Math.min(s,P*i.structure.girtSpacing))),Q=1;for(let A of $){for(let P of["a","b"]){let V=P==="a"?0-u:n+u;M({id:`zs-purlin-purlin-w${String(Q++).padStart(2,"0")}`,group:"purlin",element:"purlin",axis:P,subElement:"wallgirt",geometryKey:"plate",dims:{h:ve.girt.h,w:ve.girt.w,length:Qe(t+2*ne),kind:"\u5899\u9762\u5899\u6881\uFF08\u793A\u610F\uFF09"},explode:[0,1.6,P==="a"?-2.2:2.2],basisKey:"girtSpacing",basisValue:i.structure.girtSpacing,phase:"frame"},{a:Ie(-ne,A,V),b:Ie(t+ne,A,V),w:ve.girt.w,h:ve.girt.h,colorKey:"purlin"})}for(let P of["1","n"]){let V=P==="1"?0-u:t+u;M({id:`zs-purlin-purlin-x${P}${String(Q++).padStart(2,"0")}`,group:"purlin",element:"purlin",axis:P,subElement:"wallgirt",geometryKey:"plate",dims:{h:ve.girt.h,w:ve.girt.w,length:Qe(n+2*ne),kind:"\u5C71\u5899\u5899\u6881\uFF08\u793A\u610F\uFF09"},explode:[P==="1"?-2.2:2.2,1.6,0],basisKey:"girtSpacing",basisValue:i.structure.girtSpacing,phase:"frame"},{a:Ie(V,A,-ne),b:Ie(V,A,n+ne),w:ve.girt.w,h:ve.girt.h,colorKey:"purlin"})}}let J=e.brace&&e.brace.bays?e.brace.bays:[];for(let A of J){let P=A-1,V=l.frameXs[P],H=l.frameXs[P+1];for(let v of["a","b"]){let _=v==="a"?0:n;M({id:`zs-bracing-brace-${v}${String(P+1).padStart(2,"0")}`,group:"bracing",element:"brace",axis:v,geometryKey:"rod",dims:{r:ve.brace.r,kind:"\u67F1\u95F4\u4EA4\u53C9\u652F\u6491\uFF08\u793A\u610F\uFF09"},explode:[0,0,v==="a"?-3.2:3.2],basisKey:"braceEveryN",basisValue:i.structure.braceEveryN,phase:"frame"},{a:Ie(V,.25,_),b:Ie(H,s-.25,_),w:ve.brace.r,h:ve.brace.r,colorKey:"bracing"}),M({id:`zs-bracing-brace-${v}${String(P+1).padStart(2,"0")}y`,group:"bracing",element:"brace",axis:v,geometryKey:"rod",dims:{r:ve.brace.r,kind:"\u67F1\u95F4\u4EA4\u53C9\u652F\u6491\uFF08\u793A\u610F\uFF09"},explode:[0,0,v==="a"?-3.2:3.2],basisKey:"braceEveryN",basisValue:i.structure.braceEveryN,phase:"frame"},{a:Ie(V,s-.25,_),b:Ie(H,.25,_),w:ve.brace.r,h:ve.brace.r,colorKey:"bracing"})}for(let v of["a","b"]){let _=v==="a"?0:n,U=n/2,j=s+.1,ee=o+.1;M({id:`zs-bracing-roofbrace-${v}${String(P+1).padStart(2,"0")}`,group:"bracing",element:"brace",subElement:"roofbrace",axis:v,geometryKey:"rod",dims:{r:ve.brace.r,kind:"\u5C4B\u9762\u6C34\u5E73\u652F\u6491\uFF08\u793A\u610F\uFF09"},explode:[0,5,v==="a"?-1.2:1.2],basisKey:"braceEveryN",basisValue:i.structure.braceEveryN,phase:"frame"},{a:Ie(V,j,_),b:Ie(H,ee,U),w:ve.brace.r,h:ve.brace.r,colorKey:"bracing"}),M({id:`zs-bracing-roofbrace-${v}${String(P+1).padStart(2,"0")}y`,group:"bracing",element:"brace",subElement:"roofbrace",axis:v,geometryKey:"rod",dims:{r:ve.brace.r,kind:"\u5C4B\u9762\u6C34\u5E73\u652F\u6491\uFF08\u793A\u610F\uFF09"},explode:[0,5,v==="a"?-1.2:1.2],basisKey:"braceEveryN",basisValue:i.structure.braceEveryN,phase:"frame"},{a:Ie(V,ee,U),b:Ie(H,j,_),w:ve.brace.r,h:ve.brace.r,colorKey:"bracing"})}}for(let A of["a","b"]){let P=A==="a"?0:n;M({id:`zs-bracing-tie-${A}`,group:"bracing",element:"brace",subElement:"tie",axis:A,geometryKey:"rod",dims:{r:ve.tie.r,length:t,kind:"\u6A90\u53E3\u7CFB\u6746"},explode:[0,1,A==="a"?-1.8:1.8],basisKey:"tieLines",basisValue:e.tie.lines,phase:"frame"},{a:Ie(0,s-.15,P),b:Ie(t,s-.15,P),w:ve.tie.r,h:ve.tie.r,colorKey:"bracing"})}M({id:"zs-bracing-tie-ridge",group:"bracing",element:"brace",subElement:"tie",axis:"ridge",geometryKey:"rod",dims:{r:ve.tie.r,length:t,kind:"\u5C4B\u810A\u7CFB\u6746"},explode:[0,1,0],basisKey:"tieLines",basisValue:e.tie.lines,phase:"frame"},{a:Ie(0,o-.15,n/2),b:Ie(t,o-.15,n/2),w:ve.tie.r,h:ve.tie.r,colorKey:"bracing"});let Z=t/d;for(let A of p){let P=A.index===0?"":`s${A.index+1}`;for(let V of["a","b"]){let H=V==="a"?A.z0-N:A.z1+N,v=V==="a"?A.ridgeZ-N:A.ridgeZ+N,_=s+T,U=A.ridgeHeight+T;for(let j=0;j<d;j++){let ee=j*Z,ie=(j+1)*Z;M({id:`zs-envelope-roofpanel-${P}${V}`,group:"envelope",element:"roofpanel",axis:V==="a"?A.axisLeft:A.axisRight,geometryKey:"plate",dims:{length:Qe(Math.hypot(A.width/2,A.rise)),w:Qe(Z),h:ve.panelT,kind:"\u5C4B\u9762\u677F\uFF08\u6309\u677F\u5BBD\u5206\u6BB5\uFF09"},explode:[0,5.4,V==="a"?-1.4:1.4],basisKey:"roofPanelSegments",basisValue:d,phase:"envelope"},{a:Ie((ee+ie)/2,_,H),b:Ie((ee+ie)/2,U,v),w:Z,h:ve.panelT,colorKey:"roof",panel:!0})}}}for(let A of["1","n"]){let P=A==="1"?0-u:t+u;for(let V of p){let H=V.index===0?"":`s${V.index+1}`,v=`zs-envelope-gable-${A}${H}`;b(v,{group:"envelope",element:"wallpanel",axis:A,geometryKey:"gable",dims:{rise:Qe(V.rise),width:Qe(V.width),h:ve.panelT,kind:"\u5C71\u5899\u4E09\u89D2\u56F4\u62A4\u677F"},explode:[A==="1"?-5.4:5.4,0,0],basisKey:"gableAreaEach",basisValue:Qe(e.gableAreaEach),phase:"envelope"}),R.push(ya({partId:v,group:"envelope",element:"wallpanel",subElement:"gable",axis:A,geometryKey:"gable",phase:"envelope",order:z++,explode:[A==="1"?-5.4:5.4,0,0],colorKey:"wall",origin:Ie(P,s,V.z0),size:[.05,Qe(V.rise),Qe(V.width)],panel:!0})),E.get(v).instances+=1}}let te=e.wallPanelSegmentsShort,se=n/te;for(let A of["a","b"]){let P=A==="a"?0-u:t+u;for(let V=0;V<te;V++){let H=V*se;M({id:`zs-envelope-wallpanel-${A}`,group:"envelope",element:"wallpanel",axis:A,geometryKey:"plate",dims:{length:Qe(se),h:s,w:ve.panelT,kind:"\u5899\u9762\u677F\uFF08\u6309\u677F\u5BBD\u5206\u6BB5\uFF09"},explode:[A==="a"?-5.4:5.4,0,0],basisKey:"wallPanelSegmentsShort",basisValue:te,phase:"envelope"},{a:Ie(P,s/2,H),b:Ie(P,s/2,H+se),w:ve.panelT,h:s,colorKey:"wall",panel:!0})}}let ue=e.wallPanelSegmentsLong,q=t/ue;for(let A of["1","n"]){let P=A==="1"?0-u:n+u;for(let V=0;V<ue;V++){let H=V*q;M({id:`zs-envelope-wallpanel-x${A}`,group:"envelope",element:"wallpanel",axis:A,geometryKey:"plate",dims:{length:Qe(q),h:s,w:ve.panelT,kind:"\u5C71\u5899\u5899\u9762\u677F\uFF08\u6309\u677F\u5BBD\u5206\u6BB5\uFF09"},explode:[A==="1"?-5.4:5.4,0,0],basisKey:"wallPanelSegmentsLong",basisValue:ue,phase:"envelope"},{a:Ie(H,s/2,P),b:Ie(H+q,s/2,P),w:ve.panelT,h:s,colorKey:"wall",panel:!0})}}if(i.roof.skylight)for(let A of p){let P=A.index===0?"":`s${A.index+1}`;for(let V of["a","b"]){let v=s+.5*A.rise+T,_=V==="a"?A.z0+.5*A.width-N:A.z1-.5*A.width+N;M({id:`zs-envelope-skylight-${P}${V}`,group:"envelope",element:"roofpanel",subElement:"skylight",axis:V==="a"?A.axisLeft:A.axisRight,geometryKey:"plate",dims:{length:t,w:.9,h:.03,kind:"\u5C4B\u9762\u91C7\u5149\u5E26"},explode:[0,6.2,V==="a"?-1.4:1.4],basisKey:"skylight",basisValue:g,phase:"envelope"},{a:Ie(0,v+.05,_),b:Ie(t,v+.05,_),w:.9,h:.03,colorKey:"glass",panel:!0})}}if(i.envelope.gutter){for(let A of["a","b"]){let P=A==="a"?0-u-.12:n+u+.12;M({id:`zs-envelope-gutter-${A}`,group:"envelope",element:"roofpanel",subElement:"gutter",axis:A,geometryKey:"plate",dims:{length:t,h:ve.gutter.h,w:ve.gutter.w,kind:"\u6A90\u53E3\u5929\u6C9F"},explode:[0,2.4,A==="a"?-2.4:2.4],basisKey:"perimeter",basisValue:Qe(e.perimeter),phase:"complete"},{a:Ie(0,s+T-.1,P),b:Ie(t,s+T-.1,P),w:ve.gutter.w,h:ve.gutter.h,colorKey:"trim"})}for(let A=1;A<g;A++){let P=m[A],V=y[A];M({id:`zs-envelope-gutter-${V}01`,group:"envelope",element:"roofpanel",subElement:"gutter",axis:V,geometryKey:"plate",dims:{length:t,h:ve.gutter.h,w:.7,kind:"\u5185\u5929\u6C9F\uFF08\u8C37\u7EBF\uFF0C\u591A\u8DE8\uFF09"},explode:[0,2.4,0],basisKey:"spanRule",basisValue:g,phase:"complete"},{a:Ie(0,s+T-.1,P),b:Ie(t,s+T-.1,P),w:.7,h:ve.gutter.h,colorKey:"trim"})}}i.envelope.gutter&&i.envelope.downspoutSpacing&&[[0-u,0-u],[t+u,0-u],[0-u,n+u],[t+u,n+u]].forEach(([P,V],H)=>{M({id:`zs-envelope-downspout-${String(H+1).padStart(2,"0")}`,group:"envelope",element:"roofpanel",subElement:"downspout",axis:"1",geometryKey:"rod",dims:{length:s,r:.07,kind:"\u843D\u6C34\u7BA1"},explode:[P===0?-1.4:1.4,0,V===0?-1.4:1.4],basisKey:"corners",basisValue:4,phase:"complete"},{a:Ie(P,s+T,V),b:Ie(P,.05,V),w:.07,h:.07,colorKey:"trim"})});function re(A){return A==="back"?{axis:"n",fixed:n+u+.045,along:"x"}:A==="left"?{axis:"a",fixed:0-u-.045,along:"z"}:A==="right"?{axis:"b",fixed:t+u+.045,along:"z"}:{axis:"1",fixed:0-u-.045,along:"x"}}function de(A,P,V,H,v){let _=(v||0)+H/2;return A.along==="x"?{a:Ie(P,_,A.fixed),b:Ie(P+V,_,A.fixed),w:ve.doorT,h:H}:{a:Ie(A.fixed,_,P),b:Ie(A.fixed,_,P+V),w:ve.doorT,h:H}}let xe=[];for(let A of i.openings.doors){let P=re(A.wall),V=A.qty||1;for(let H=0;H<V;H++){let v=A.offset+H*(A.width+.8);A.wall==="front"&&xe.push([v,v+A.width]),M({id:`zs-opening-door-${String(A.id).toLowerCase().replace(/[^a-z0-9]/g,"")}${String(H+1).padStart(2,"0")}`,group:"opening",element:"door",axis:P.axis,geometryKey:"plate",dims:{width:A.width,height:A.height,h:ve.doorT,kind:A.type==="rolling"?"\u5377\u5E18\u95E8\uFF08\u6D1E\u53E3\u6309\u5BBD\u5EA6\u6263\u9664\u5899\u677F\uFF09":"\u4EBA\u884C\u95E8"},explode:[0,1.6,A.wall==="front"?-4.2:4.2],basisKey:`openings.${A.id}.qty`,basisValue:V,phase:"complete",colorKey:"door"},{...de(P,v,A.width,A.height),colorKey:"door",opening:A.type==="rolling"?"roller":"person"})}}let _e=[];if(xe.length>0){let A=t/e.wallPanelSegmentsLong;for(let P=0;P<e.wallPanelSegmentsLong;P++){let V=P*A,H=V+A;for(let[v,_]of xe)if(V>=v-.001&&H<=_+.001){_e.push([V,H]);break}}}for(let A of i.openings.windows){let P=re(A.wall),V=A.qty||1;for(let H=0;H<V;H++){let v=A.offset+H*(A.width+1);M({id:`zs-opening-window-${String(A.id).toLowerCase().replace(/[^a-z0-9]/g,"")}${String(H+1).padStart(2,"0")}`,group:"opening",element:"window",axis:P.axis,geometryKey:"plate",dims:{width:A.width,height:A.height,h:ve.glassT,kind:"\u7A97\uFF08\u793A\u610F\u4F4D\u7F6E\uFF09"},explode:[P.along==="x"?0:A.wall==="left"?-4.6:4.6,0,P.along==="x"?A.wall==="front"?-4.6:4.6:0],basisKey:`openings.${A.id}.qty`,basisValue:V,phase:"complete",colorKey:"glass"},{...de(P,v,A.width,A.height,A.sill??1),w:ve.glassT,colorKey:"glass",opening:"window"})}}let Ee=i.extras&&i.extras.canopy;if(Ee&&Ee.enabled){let A=Ee.width??3,P=Ee.depth??2,V=Math.max(0,(xe.length?xe[0][0]:t/2)-.8),H=Math.min(t,(xe.length?xe[0][1]:t/2)+.8);M({id:"zs-opening-canopy-01",group:"opening",element:"door",subElement:"canopy",axis:"1",geometryKey:"plate",dims:{length:Qe(H-V),depth:P,h:.09,kind:"\u95E8\u6D1E\u96E8\u68DA"},explode:[0,2.2,-5.2],basisKey:"extras.canopy.qty",basisValue:Ee.qty??1,phase:"complete",colorKey:"trim"},{a:Ie(V,wl,0-u-P),b:Ie(H,wl,0-u-P),w:P,h:.09,colorKey:"trim"})}let Re=[];for(let A=0;A<=l.bays;A++){let P=l.frameXs[A];for(let V of[0,n])for(let H of[-.14,.14])Re.push({partId:"zs-fastener-bolt-c01",group:"fastener",element:"bolt",geometryKey:"bolt",phase:"complete",order:z++,explode:[0,.5,V===0?-2.2:2.2],a:Ie(P+H,.02,V),b:Ie(P+H,.16,V),w:.05,h:.05,colorKey:"bolt"})}b("zs-fastener-bolt-c01",{group:"fastener",element:"bolt",axis:"c",geometryKey:"bolt",dims:{r:.05,kind:"\u67F1\u811A\u87BA\u6813\uFF08\u89C6\u89C9\u793A\u610F\uFF0C\u6570\u91CF\u4E0D\u4F5C\u4E3A\u91C7\u8D2D\u4F9D\u636E\uFF09"},explode:[0,.5,0],basisKey:"visualOnly",basisValue:Re.length,phase:"complete"});for(let A of Re)R.push(ya(A)),E.get("zs-fastener-bolt-c01").instances+=1;let Me=new Set(_e.map(A=>A[0].toFixed(3))),Ce=R.map(A=>{if(A.group!=="envelope"||A.element!=="wallpanel"||A.subElement==="gable"||A.axis!=="1"||!A.panel)return A;let P=Number(A.a[0]).toFixed(3);if(!Me.has(P))return A;let V=s-xa;return V<=.05?null:(A.a[1]=Qe(xa+V/2),A.b[1]=Qe(xa+V/2),A.h=Qe(V),A.cut="door-header",A)}).filter(Boolean),C=new Map;for(let A of Ce)C.set(A.partId,(C.get(A.partId)||0)+1);for(let A of E.values())A.instances=C.get(A.id)||0;for(let[A,P]of[...E.entries()])P.instances===0&&E.delete(A);let le=[...E.values()],K=Pu(le,Ce);return{parts:le,members:Ce,stats:K}}function Pu(i,e){let t={},n={};for(let r of i)t[r.element]=(t[r.element]||0)+r.instances,n[r.group]=(n[r.group]||0)+r.instances;let s=0;for(let r of e)r.opening==="roller"&&s++;return{partCount:i.length,memberInstances:e.length,byElement:t,byGroup:n,rollerDoors:s,trianglesEstimate:Lu(e)}}function Lu(i){let e=0;for(let t of i)t.geometryKey==="ibeam"?e+=44:t.geometryKey==="plate"?e+=12:t.geometryKey==="rod"?e+=20:t.geometryKey==="gable"?e+=8:t.geometryKey==="bolt"&&(e+=20);return e+200}var Yo="160";var Iu=0,Tl=1,Du=2;var ah=1,Ko=2,Tn=3,Wn=0,Gt=1,ln=2;var Vn=0,ki=1,Al=2,Rl=3,Cl=4,Nu=5,ti=100,Uu=101,Ou=102,Pl=103,Ll=104,Fu=200,Bu=201,zu=202,ku=203,no=204,io=205,Vu=206,Hu=207,Gu=208,Wu=209,$u=210,Xu=211,qu=212,Zu=213,Yu=214,Ku=0,Ju=1,ju=2,xr=3,Qu=4,ed=5,td=6,nd=7,oh=0,id=1,sd=2,Hn=0,rd=1,ad=2,od=3,ld=4,cd=5,hd=6;var lh=300,Gi=301,Wi=302,so=303,ro=304,jr=306,ao=1e3,cn=1001,oo=1002,Ot=1003,Il=1004;var va=1005;var Qt=1006,ud=1007;var ms=1008;var Gn=1009,dd=1010,fd=1011,Jo=1012,ch=1013,zn=1014,kn=1015,gs=1016,hh=1017,uh=1018,ii=1020,pd=1021,hn=1023,md=1024,gd=1025,si=1026,$i=1027,_d=1028,dh=1029,xd=1030,fh=1031,ph=1033,ba=33776,Ma=33777,Sa=33778,Ea=33779,Dl=35840,Nl=35841,Ul=35842,Ol=35843,mh=36196,Fl=37492,Bl=37496,zl=37808,kl=37809,Vl=37810,Hl=37811,Gl=37812,Wl=37813,$l=37814,Xl=37815,ql=37816,Zl=37817,Yl=37818,Kl=37819,Jl=37820,jl=37821,wa=36492,Ql=36494,ec=36495,yd=36283,tc=36284,nc=36285,ic=36286;var yr=2300,vr=2301,Ta=2302,sc=2400,rc=2401,ac=2402;var gh=3e3,ri=3001,vd=3200,bd=3201,_h=0,Md=1,en="",yt="srgb",Cn="srgb-linear",jo="display-p3",Qr="display-p3-linear",br="linear",ot="srgb",Mr="rec709",Sr="p3";var xi=7680;var oc=519,Sd=512,Ed=513,wd=514,xh=515,Td=516,Ad=517,Rd=518,Cd=519,lc=35044,yh=35048;var cc="300 es",lo=1035,Rn=2e3,Er=2001,$n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Aa=Math.PI/180,co=180/Math.PI;function Zi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ct[i&255]+Ct[i>>8&255]+Ct[i>>16&255]+Ct[i>>24&255]+"-"+Ct[e&255]+Ct[e>>8&255]+"-"+Ct[e>>16&15|64]+Ct[e>>24&255]+"-"+Ct[t&63|128]+Ct[t>>8&255]+"-"+Ct[t>>16&255]+Ct[t>>24&255]+Ct[n&255]+Ct[n>>8&255]+Ct[n>>16&255]+Ct[n>>24&255]).toLowerCase()}function Lt(i,e,t){return Math.max(e,Math.min(t,i))}function Pd(i,e){return(i%e+e)%e}function Ra(i,e,t){return(1-t)*i+t*e}function hc(i){return(i&i-1)===0&&i!==0}function ho(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function is(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Vt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var fe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],p=n[5],g=n[8],y=s[0],m=s[3],u=s[6],w=s[1],x=s[4],T=s[7],N=s[2],R=s[5],E=s[8];return r[0]=o*y+a*w+l*N,r[3]=o*m+a*x+l*R,r[6]=o*u+a*T+l*E,r[1]=c*y+h*w+d*N,r[4]=c*m+h*x+d*R,r[7]=c*u+h*T+d*E,r[2]=f*y+p*w+g*N,r[5]=f*m+p*x+g*R,r[8]=f*u+p*T+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,f=a*l-h*r,p=c*r-o*l,g=t*d+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*c-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=f*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ca.makeScale(e,t)),this}rotate(e){return this.premultiply(Ca.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ca.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ca=new Ze;function vh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ld(){let i=wr("canvas");return i.style.display="block",i}var uc={};function hs(i){i in uc||(uc[i]=!0,console.warn(i))}var dc=new Ze().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),fc=new Ze().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ws={[Cn]:{transfer:br,primaries:Mr,toReference:i=>i,fromReference:i=>i},[yt]:{transfer:ot,primaries:Mr,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Qr]:{transfer:br,primaries:Sr,toReference:i=>i.applyMatrix3(fc),fromReference:i=>i.applyMatrix3(dc)},[jo]:{transfer:ot,primaries:Sr,toReference:i=>i.convertSRGBToLinear().applyMatrix3(fc),fromReference:i=>i.applyMatrix3(dc).convertLinearToSRGB()}},Id=new Set([Cn,Qr]),nt={enabled:!0,_workingColorSpace:Cn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Id.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Ws[e].toReference,s=Ws[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Ws[i].primaries},getTransfer:function(i){return i===en?br:Ws[i].transfer}};function Vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var yi,Tr=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{yi===void 0&&(yi=wr("canvas")),yi.width=e.width,yi.height=e.height;let n=yi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=yi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vi(t[n]/255)*255):t[n]=Vi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dd=0,Ar=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Zi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(La(s[o].image)):r.push(La(s[o]))}else r=La(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function La(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Tr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Nd=0,un=class i extends $n{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=cn,s=cn,r=Qt,o=ms,a=hn,l=Gn,c=i.DEFAULT_ANISOTROPY,h=en){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Zi(),this.name="",this.source=new Ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(hs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ri?yt:en),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ao:e.x=e.x-Math.floor(e.x);break;case cn:e.x=e.x<0?0:1;break;case oo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ao:e.y=e.y-Math.floor(e.y);break;case cn:e.y=e.y<0?0:1;break;case oo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return hs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===yt?ri:gh}set encoding(e){hs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===ri?yt:en}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=lh;un.DEFAULT_ANISOTROPY=1;var Tt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],g=l[9],y=l[2],m=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,T=(p+1)/2,N=(u+1)/2,R=(h+f)/4,E=(d+y)/4,z=(g+m)/4;return x>T&&x>N?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=R/n,r=E/n):T>N?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=R/s,r=z/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=E/r,s=z/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(d-y)/w,this.z=(f-h)/w,this.w=Math.acos((c+p+u-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uo=class extends $n{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(hs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ri?yt:en),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new un(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ar(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends uo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Rr=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fo=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=y;return}if(d!==y||l!==f||c!==p||h!==g){let m=1-a,u=l*f+c*p+h*g+d*y,w=u>=0?1:-1,x=1-u*u;if(x>Number.EPSILON){let N=Math.sqrt(x),R=Math.atan2(N,u*w);m=Math.sin(m*R)/N,a=Math.sin(a*R)/N}let T=a*w;if(l=l*m+f*T,c=c*m+p*T,h=h*m+g*T,d=d*m+y*T,m===1-a){let N=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=N,c*=N,h*=N,d*=N}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*d+l*p-c*f,e[t+1]=l*g+h*f+c*d-a*p,e[t+2]=c*g+h*p+a*f-l*d,e[t+3]=h*g-a*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"YXZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"ZXY":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"ZYX":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"YZX":this._x=f*h*d+c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d-f*p*g;break;case"XZY":this._x=f*h*d-c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+a+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ia.copy(this).projectOnVector(e),this.sub(Ia)}reflect(e){return this.sub(Ia.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ia=new D,pc=new xn,Ln=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,rn):rn.fromBufferAttribute(r,o),rn.applyMatrix4(e.matrixWorld),this.expandByPoint(rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$s.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$s.copy(n.boundingBox)),$s.applyMatrix4(e.matrixWorld),this.union($s)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,rn),rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ss),Xs.subVectors(this.max,ss),vi.subVectors(e.a,ss),bi.subVectors(e.b,ss),Mi.subVectors(e.c,ss),Nn.subVectors(bi,vi),Un.subVectors(Mi,bi),Kn.subVectors(vi,Mi);let t=[0,-Nn.z,Nn.y,0,-Un.z,Un.y,0,-Kn.z,Kn.y,Nn.z,0,-Nn.x,Un.z,0,-Un.x,Kn.z,0,-Kn.x,-Nn.y,Nn.x,0,-Un.y,Un.x,0,-Kn.y,Kn.x,0];return!Da(t,vi,bi,Mi,Xs)||(t=[1,0,0,0,1,0,0,0,1],!Da(t,vi,bi,Mi,Xs))?!1:(qs.crossVectors(Nn,Un),t=[qs.x,qs.y,qs.z],Da(t,vi,bi,Mi,Xs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},bn=[new D,new D,new D,new D,new D,new D,new D,new D],rn=new D,$s=new Ln,vi=new D,bi=new D,Mi=new D,Nn=new D,Un=new D,Kn=new D,ss=new D,Xs=new D,qs=new D,Jn=new D;function Da(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Jn.fromArray(i,r);let a=s.x*Math.abs(Jn.x)+s.y*Math.abs(Jn.y)+s.z*Math.abs(Jn.z),l=e.dot(Jn),c=t.dot(Jn),h=n.dot(Jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ud=new Ln,rs=new D,Na=new D,Xn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ud.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rs.subVectors(e,this.center);let t=rs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(rs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Na.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rs.copy(e.center).add(Na)),this.expandByPoint(rs.copy(e.center).sub(Na))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Mn=new D,Ua=new D,Zs=new D,On=new D,Oa=new D,Ys=new D,Fa=new D,_s=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mn.copy(this.origin).addScaledVector(this.direction,t),Mn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ua.copy(e).add(t).multiplyScalar(.5),Zs.copy(t).sub(e).normalize(),On.copy(this.origin).sub(Ua);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Zs),a=On.dot(this.direction),l=-On.dot(Zs),c=On.lengthSq(),h=Math.abs(1-o*o),d,f,p,g;if(h>0)if(d=o*l-a,f=o*a-l,g=r*h,d>=0)if(f>=-g)if(f<=g){let y=1/h;d*=y,f*=y,p=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ua).addScaledVector(Zs,f),p}intersectSphere(e,t){Mn.subVectors(e.center,this.origin);let n=Mn.dot(this.direction),s=Mn.dot(Mn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Mn)!==null}intersectTriangle(e,t,n,s,r){Oa.subVectors(t,e),Ys.subVectors(n,e),Fa.crossVectors(Oa,Ys);let o=this.direction.dot(Fa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;On.subVectors(this.origin,e);let l=a*this.direction.dot(Ys.crossVectors(On,Ys));if(l<0)return null;let c=a*this.direction.dot(Oa.cross(On));if(c<0||l+c>o)return null;let h=-a*On.dot(Fa);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lt=class i{constructor(e,t,n,s,r,o,a,l,c,h,d,f,p,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,d,f,p,g,y,m)}set(e,t,n,s,r,o,a,l,c,h,d,f,p,g,y,m){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=g,u[11]=y,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Si.setFromMatrixColumn(e,0).length(),r=1/Si.setFromMatrixColumn(e,1).length(),o=1/Si.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=o*h,p=o*d,g=a*h,y=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,p=l*d,g=c*h,y=c*d;t[0]=f+y*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,p=l*d,g=c*h,y=c*d;t[0]=f-y*a,t[4]=-o*d,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,p=o*d,g=a*h,y=a*d;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+y,t[1]=l*d,t[5]=y*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=y-f*d,t[8]=g*d+p,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*d+g,t[10]=f-y*d}else if(e.order==="XZY"){let f=o*l,p=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+y,t[5]=o*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=a*h,t[10]=y*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Od,e,Fd)}lookAt(e,t,n){let s=this.elements;return qt.subVectors(e,t),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),Fn.crossVectors(n,qt),Fn.lengthSq()===0&&(Math.abs(n.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),Fn.crossVectors(n,qt)),Fn.normalize(),Ks.crossVectors(qt,Fn),s[0]=Fn.x,s[4]=Ks.x,s[8]=qt.x,s[1]=Fn.y,s[5]=Ks.y,s[9]=qt.y,s[2]=Fn.z,s[6]=Ks.z,s[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],p=n[13],g=n[2],y=n[6],m=n[10],u=n[14],w=n[3],x=n[7],T=n[11],N=n[15],R=s[0],E=s[4],z=s[8],b=s[12],M=s[1],B=s[5],Y=s[9],ne=s[13],L=s[2],k=s[6],$=s[10],Q=s[14],J=s[3],Z=s[7],te=s[11],se=s[15];return r[0]=o*R+a*M+l*L+c*J,r[4]=o*E+a*B+l*k+c*Z,r[8]=o*z+a*Y+l*$+c*te,r[12]=o*b+a*ne+l*Q+c*se,r[1]=h*R+d*M+f*L+p*J,r[5]=h*E+d*B+f*k+p*Z,r[9]=h*z+d*Y+f*$+p*te,r[13]=h*b+d*ne+f*Q+p*se,r[2]=g*R+y*M+m*L+u*J,r[6]=g*E+y*B+m*k+u*Z,r[10]=g*z+y*Y+m*$+u*te,r[14]=g*b+y*ne+m*Q+u*se,r[3]=w*R+x*M+T*L+N*J,r[7]=w*E+x*B+T*k+N*Z,r[11]=w*z+x*Y+T*$+N*te,r[15]=w*b+x*ne+T*Q+N*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],p=e[14],g=e[3],y=e[7],m=e[11],u=e[15];return g*(+r*l*d-s*c*d-r*a*f+n*c*f+s*a*p-n*l*p)+y*(+t*l*p-t*c*f+r*o*f-s*o*p+s*c*h-r*l*h)+m*(+t*c*d-t*a*p-r*o*d+n*o*p+r*a*h-n*c*h)+u*(-s*a*h-t*l*d+t*a*f+s*o*d-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],p=e[11],g=e[12],y=e[13],m=e[14],u=e[15],w=d*m*c-y*f*c+y*l*p-a*m*p-d*l*u+a*f*u,x=g*f*c-h*m*c-g*l*p+o*m*p+h*l*u-o*f*u,T=h*y*c-g*d*c+g*a*p-o*y*p-h*a*u+o*d*u,N=g*d*l-h*y*l-g*a*f+o*y*f+h*a*m-o*d*m,R=t*w+n*x+s*T+r*N;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/R;return e[0]=w*E,e[1]=(y*f*r-d*m*r-y*s*p+n*m*p+d*s*u-n*f*u)*E,e[2]=(a*m*r-y*l*r+y*s*c-n*m*c-a*s*u+n*l*u)*E,e[3]=(d*l*r-a*f*r-d*s*c+n*f*c+a*s*p-n*l*p)*E,e[4]=x*E,e[5]=(h*m*r-g*f*r+g*s*p-t*m*p-h*s*u+t*f*u)*E,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*u-t*l*u)*E,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*p+t*l*p)*E,e[8]=T*E,e[9]=(g*d*r-h*y*r-g*n*p+t*y*p+h*n*u-t*d*u)*E,e[10]=(o*y*r-g*a*r+g*n*c-t*y*c-o*n*u+t*a*u)*E,e[11]=(h*a*r-o*d*r-h*n*c+t*d*c+o*n*p-t*a*p)*E,e[12]=N*E,e[13]=(h*y*s-g*d*s+g*n*f-t*y*f-h*n*m+t*d*m)*E,e[14]=(g*a*s-o*y*s-g*n*l+t*y*l+o*n*m-t*a*m)*E,e[15]=(o*d*s-h*a*s+h*n*l-t*d*l-o*n*f+t*a*f)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,f=r*c,p=r*h,g=r*d,y=o*h,m=o*d,u=a*d,w=l*c,x=l*h,T=l*d,N=n.x,R=n.y,E=n.z;return s[0]=(1-(y+u))*N,s[1]=(p+T)*N,s[2]=(g-x)*N,s[3]=0,s[4]=(p-T)*R,s[5]=(1-(f+u))*R,s[6]=(m+w)*R,s[7]=0,s[8]=(g+x)*E,s[9]=(m-w)*E,s[10]=(1-(f+y))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Si.set(s[0],s[1],s[2]).length(),o=Si.set(s[4],s[5],s[6]).length(),a=Si.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],an.copy(this);let c=1/r,h=1/o,d=1/a;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=h,an.elements[5]*=h,an.elements[6]*=h,an.elements[8]*=d,an.elements[9]*=d,an.elements[10]*=d,t.setFromRotationMatrix(an),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Rn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,g;if(a===Rn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Er)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Rn){let l=this.elements,c=1/(t-e),h=1/(n-s),d=1/(o-r),f=(t+e)*c,p=(n+s)*h,g,y;if(a===Rn)g=(o+r)*d,y=-2*d;else if(a===Er)g=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Si=new D,an=new lt,Od=new D(0,0,0),Fd=new D(1,1,1),Fn=new D,Ks=new D,qt=new D,mc=new lt,gc=new xn,Cr=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gc.setFromEuler(this),this.setFromQuaternion(gc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cr.DEFAULT_ORDER="XYZ";var xs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bd=0,_c=new D,Ei=new xn,Sn=new lt,Js=new D,as=new D,zd=new D,kd=new xn,xc=new D(1,0,0),yc=new D(0,1,0),vc=new D(0,0,1),Vd={type:"added"},Hd={type:"removed"},It=class i extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Cr,n=new xn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new Ze}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.premultiply(Ei),this}rotateX(e){return this.rotateOnAxis(xc,e)}rotateY(e){return this.rotateOnAxis(yc,e)}rotateZ(e){return this.rotateOnAxis(vc,e)}translateOnAxis(e,t){return _c.copy(e).applyQuaternion(this.quaternion),this.position.add(_c.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xc,e)}translateY(e){return this.translateOnAxis(yc,e)}translateZ(e){return this.translateOnAxis(vc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Js.copy(e):Js.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(as,Js,this.up):Sn.lookAt(Js,as,this.up),this.quaternion.setFromRotationMatrix(Sn),s&&(Sn.extractRotation(s.matrixWorld),Ei.setFromRotationMatrix(Sn),this.quaternion.premultiply(Ei.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Vd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hd)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,e,zd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,kd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};It.DEFAULT_UP=new D(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var on=new D,En=new D,Ba=new D,wn=new D,wi=new D,Ti=new D,bc=new D,za=new D,ka=new D,Va=new D,js=!1,Ui=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),on.subVectors(e,t),s.cross(on);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){on.subVectors(s,t),En.subVectors(n,t),Ba.subVectors(e,t);let o=on.dot(on),a=on.dot(En),l=on.dot(Ba),c=En.dot(En),h=En.dot(Ba),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getUV(e,t,n,s,r,o,a,l){return js===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),js=!0),this.getInterpolation(e,t,n,s,r,o,a,l)}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wn.x),l.addScaledVector(o,wn.y),l.addScaledVector(a,wn.z),l)}static isFrontFacing(e,t,n,s){return on.subVectors(n,t),En.subVectors(e,t),on.cross(En).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return on.subVectors(this.c,this.b),En.subVectors(this.a,this.b),on.cross(En).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return js===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),js=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;wi.subVectors(s,n),Ti.subVectors(r,n),za.subVectors(e,n);let l=wi.dot(za),c=Ti.dot(za);if(l<=0&&c<=0)return t.copy(n);ka.subVectors(e,s);let h=wi.dot(ka),d=Ti.dot(ka);if(h>=0&&d<=h)return t.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(wi,o);Va.subVectors(e,r);let p=wi.dot(Va),g=Ti.dot(Va);if(g>=0&&p<=g)return t.copy(r);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Ti,a);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return bc.subVectors(r,s),a=(d-h)/(d-h+(p-g)),t.copy(s).addScaledVector(bc,a);let u=1/(m+y+f);return o=y*u,a=f*u,t.copy(n).addScaledVector(wi,o).addScaledVector(Ti,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},Qs={h:0,s:0,l:0};function Ha(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=Pd(e,1),t=Lt(t,0,1),n=Lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ha(o,r,e+1/3),this.g=Ha(o,r,e),this.b=Ha(o,r,e-1/3)}return nt.toWorkingColorSpace(this,s),this}setStyle(e,t=yt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=bh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=Pa(e.r),this.g=Pa(e.g),this.b=Pa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return nt.fromWorkingColorSpace(Pt.copy(this),e),Math.round(Lt(Pt.r*255,0,255))*65536+Math.round(Lt(Pt.g*255,0,255))*256+Math.round(Lt(Pt.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(Pt.copy(this),t);let n=Pt.r,s=Pt.g,r=Pt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=yt){nt.fromWorkingColorSpace(Pt.copy(this),e);let t=Pt.r,n=Pt.g,s=Pt.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bn),this.setHSL(Bn.h+e,Bn.s+t,Bn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bn),e.getHSL(Qs);let n=Ra(Bn.h,Qs.h,t),s=Ra(Bn.s,Qs.s,t),r=Ra(Bn.l,Qs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pt=new Be;Be.NAMES=bh;var Gd=0,qn=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=ki,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=no,this.blendDst=io,this.blendEquation=ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xi,this.stencilZFail=xi,this.stencilZPass=xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ki&&(n.blending=this.blending),this.side!==Wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==no&&(n.blendSrc=this.blendSrc),this.blendDst!==io&&(n.blendDst=this.blendDst),this.blendEquation!==ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Pr=class extends qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var _t=new D,er=new fe,Bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=lc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)er.fromBufferAttribute(this,t),er.applyMatrix3(e),this.setXY(t,er.x,er.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=is(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=is(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=is(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=is(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=is(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),s=Vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),s=Vt(s,this.array),r=Vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==lc&&(e.usage=this.usage),e}};var Lr=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ir=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var zt=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Wd=0,jt=new lt,Ga=new It,Ai=new D,Zt=new Ln,os=new Ln,wt=new D,Wt=class i extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vh(e)?Ir:Lr)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jt.makeRotationFromQuaternion(e),this.applyMatrix4(jt),this}rotateX(e){return jt.makeRotationX(e),this.applyMatrix4(jt),this}rotateY(e){return jt.makeRotationY(e),this.applyMatrix4(jt),this}rotateZ(e){return jt.makeRotationZ(e),this.applyMatrix4(jt),this}translate(e,t,n){return jt.makeTranslation(e,t,n),this.applyMatrix4(jt),this}scale(e,t,n){return jt.makeScale(e,t,n),this.applyMatrix4(jt),this}lookAt(e){return Ga.lookAt(e),Ga.updateMatrix(),this.applyMatrix4(Ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ai).negate(),this.translate(Ai.x,Ai.y,Ai.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new zt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Zt.setFromBufferAttribute(r),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,Zt.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Zt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];os.setFromBufferAttribute(a),this.morphTargetsRelative?(wt.addVectors(Zt.min,os.min),Zt.expandByPoint(wt),wt.addVectors(Zt.max,os.max),Zt.expandByPoint(wt)):(Zt.expandByPoint(os.min),Zt.expandByPoint(os.max))}Zt.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)wt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(wt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)wt.fromBufferAttribute(a,c),l&&(Ai.fromBufferAttribute(e,c),wt.add(Ai)),s=Math.max(s,n.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let M=0;M<a;M++)c[M]=new D,h[M]=new D;let d=new D,f=new D,p=new D,g=new fe,y=new fe,m=new fe,u=new D,w=new D;function x(M,B,Y){d.fromArray(s,M*3),f.fromArray(s,B*3),p.fromArray(s,Y*3),g.fromArray(o,M*2),y.fromArray(o,B*2),m.fromArray(o,Y*2),f.sub(d),p.sub(d),y.sub(g),m.sub(g);let ne=1/(y.x*m.y-m.x*y.y);isFinite(ne)&&(u.copy(f).multiplyScalar(m.y).addScaledVector(p,-y.y).multiplyScalar(ne),w.copy(p).multiplyScalar(y.x).addScaledVector(f,-m.x).multiplyScalar(ne),c[M].add(u),c[B].add(u),c[Y].add(u),h[M].add(w),h[B].add(w),h[Y].add(w))}let T=this.groups;T.length===0&&(T=[{start:0,count:n.length}]);for(let M=0,B=T.length;M<B;++M){let Y=T[M],ne=Y.start,L=Y.count;for(let k=ne,$=ne+L;k<$;k+=3)x(n[k+0],n[k+1],n[k+2])}let N=new D,R=new D,E=new D,z=new D;function b(M){E.fromArray(r,M*3),z.copy(E);let B=c[M];N.copy(B),N.sub(E.multiplyScalar(E.dot(B))).normalize(),R.crossVectors(z,B);let ne=R.dot(h[M])<0?-1:1;l[M*4]=N.x,l[M*4+1]=N.y,l[M*4+2]=N.z,l[M*4+3]=ne}for(let M=0,B=T.length;M<B;++M){let Y=T[M],ne=Y.start,L=Y.count;for(let k=ne,$=ne+L;k<$;k+=3)b(n[k+0]),b(n[k+1]),b(n[k+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,d=new D;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let u=0;u<h;u++)f[g++]=c[p++]}return new Bt(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mc=new lt,jn=new _s,tr=new Xn,Sc=new D,Ri=new D,Ci=new D,Pi=new D,Wa=new D,nr=new D,ir=new fe,sr=new fe,rr=new fe,Ec=new D,wc=new D,Tc=new D,ar=new D,or=new D,Ht=class extends It{constructor(e=new Wt,t=new Pr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){nr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Wa.fromBufferAttribute(d,e),o?nr.addScaledVector(Wa,h):nr.addScaledVector(Wa.sub(t),h))}t.add(nr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tr.copy(n.boundingSphere),tr.applyMatrix4(r),jn.copy(e.ray).recast(e.near),!(tr.containsPoint(jn.origin)===!1&&(jn.intersectSphere(tr,Sc)===null||jn.origin.distanceToSquared(Sc)>(e.far-e.near)**2))&&(Mc.copy(r).invert(),jn.copy(e.ray).applyMatrix4(Mc),!(n.boundingBox!==null&&jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,jn)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],u=o[m.materialIndex],w=Math.max(m.start,p.start),x=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let T=w,N=x;T<N;T+=3){let R=a.getX(T),E=a.getX(T+1),z=a.getX(T+2);s=lr(this,u,e,n,c,h,d,R,E,z),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=g,u=y;m<u;m+=3){let w=a.getX(m),x=a.getX(m+1),T=a.getX(m+2);s=lr(this,o,e,n,c,h,d,w,x,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],u=o[m.materialIndex],w=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let T=w,N=x;T<N;T+=3){let R=T,E=T+1,z=T+2;s=lr(this,u,e,n,c,h,d,R,E,z),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=g,u=y;m<u;m+=3){let w=m,x=m+1,T=m+2;s=lr(this,o,e,n,c,h,d,w,x,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function $d(i,e,t,n,s,r,o,a){let l;if(e.side===Gt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Wn,a),l===null)return null;or.copy(a),or.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(or);return c<t.near||c>t.far?null:{distance:c,point:or.clone(),object:i}}function lr(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ri),i.getVertexPosition(l,Ci),i.getVertexPosition(c,Pi);let h=$d(i,e,t,n,Ri,Ci,Pi,ar);if(h){s&&(ir.fromBufferAttribute(s,a),sr.fromBufferAttribute(s,l),rr.fromBufferAttribute(s,c),h.uv=Ui.getInterpolation(ar,Ri,Ci,Pi,ir,sr,rr,new fe)),r&&(ir.fromBufferAttribute(r,a),sr.fromBufferAttribute(r,l),rr.fromBufferAttribute(r,c),h.uv1=Ui.getInterpolation(ar,Ri,Ci,Pi,ir,sr,rr,new fe),h.uv2=h.uv1),o&&(Ec.fromBufferAttribute(o,a),wc.fromBufferAttribute(o,l),Tc.fromBufferAttribute(o,c),h.normal=Ui.getInterpolation(ar,Ri,Ci,Pi,Ec,wc,Tc,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};Ui.getNormal(Ri,Ci,Pi,d.normal),h.face=d}return h}var ai=class i extends Wt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(d,2));function g(y,m,u,w,x,T,N,R,E,z,b){let M=T/E,B=N/z,Y=T/2,ne=N/2,L=R/2,k=E+1,$=z+1,Q=0,J=0,Z=new D;for(let te=0;te<$;te++){let se=te*B-ne;for(let ue=0;ue<k;ue++){let q=ue*M-Y;Z[y]=q*w,Z[m]=se*x,Z[u]=L,c.push(Z.x,Z.y,Z.z),Z[y]=0,Z[m]=0,Z[u]=R>0?1:-1,h.push(Z.x,Z.y,Z.z),d.push(ue/E),d.push(1-te/z),Q+=1}}for(let te=0;te<z;te++)for(let se=0;se<E;se++){let ue=f+se+k*te,q=f+se+k*(te+1),re=f+(se+1)+k*(te+1),de=f+(se+1)+k*te;l.push(ue,q,de),l.push(q,re,de),J+=6}a.addGroup(p,J,b),p+=J,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Xi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ut(i){let e={};for(let t=0;t<i.length;t++){let n=Xi(i[t]);for(let s in n)e[s]=n[s]}return e}function Xd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Mh(i){return i.getRenderTarget()===null?i.outputColorSpace:nt.workingColorSpace}var qd={clone:Xi,merge:Ut},Zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zd,this.fragmentShader=Yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xi(e.uniforms),this.uniformsGroups=Xd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Dr=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Rn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ft=class extends Dr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=co*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return co*2*Math.atan(Math.tan(Aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Aa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Li=-90,Ii=1,po=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ft(Li,Ii,e,t);s.layers=this.layers,this.add(s);let r=new Ft(Li,Ii,e,t);r.layers=this.layers,this.add(r);let o=new Ft(Li,Ii,e,t);o.layers=this.layers,this.add(o);let a=new Ft(Li,Ii,e,t);a.layers=this.layers,this.add(a);let l=new Ft(Li,Ii,e,t);l.layers=this.layers,this.add(l);let c=new Ft(Li,Ii,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Nr=class extends un{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Gi,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mo=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(hs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===ri?yt:en),this.texture=new Nr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Qt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ai(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:Vn});r.uniforms.tEquirect.value=t;let o=new Ht(s,r),a=t.minFilter;return t.minFilter===ms&&(t.minFilter=Qt),new po(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},$a=new D,Kd=new D,Jd=new Ze,An=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=$a.subVectors(n,t).cross(Kd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta($a),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Jd.getNormalMatrix(e),s=this.coplanarPoint($a).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qn=new Xn,cr=new D,ys=class{constructor(e=new An,t=new An,n=new An,s=new An,r=new An,o=new An){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Rn){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],p=s[8],g=s[9],y=s[10],m=s[11],u=s[12],w=s[13],x=s[14],T=s[15];if(n[0].setComponents(l-r,f-c,m-p,T-u).normalize(),n[1].setComponents(l+r,f+c,m+p,T+u).normalize(),n[2].setComponents(l+o,f+h,m+g,T+w).normalize(),n[3].setComponents(l-o,f-h,m-g,T-w).normalize(),n[4].setComponents(l-a,f-d,m-y,T-x).normalize(),t===Rn)n[5].setComponents(l+a,f+d,m+y,T+x).normalize();else if(t===Er)n[5].setComponents(a,d,y,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(e){return Qn.center.set(0,0,0),Qn.radius=.7071067811865476,Qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(cr.x=s.normal.x>0?e.max.x:e.min.x,cr.y=s.normal.y>0?e.max.y:e.min.y,cr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(cr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Sh(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function jd(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,h){let d=c.array,f=c.usage,p=d.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,d,f),c.onUploadCallback();let y;if(d instanceof Float32Array)y=i.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)y=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)y=i.SHORT;else if(d instanceof Uint32Array)y=i.UNSIGNED_INT;else if(d instanceof Int32Array)y=i.INT;else if(d instanceof Int8Array)y=i.BYTE;else if(d instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:y,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,h,d){let f=h.array,p=h._updateRange,g=h.updateRanges;if(i.bindBuffer(d,c),p.count===-1&&g.length===0&&i.bufferSubData(d,0,f),g.length!==0){for(let y=0,m=g.length;y<m;y++){let u=g[y];t?i.bufferSubData(d,u.start*f.BYTES_PER_ELEMENT,f,u.start,u.count):i.bufferSubData(d,u.start*f.BYTES_PER_ELEMENT,f.subarray(u.start,u.start+u.count))}h.clearUpdateRanges()}p.count!==-1&&(t?i.bufferSubData(d,p.offset*f.BYTES_PER_ELEMENT,f,p.offset,p.count):i.bufferSubData(d,p.offset*f.BYTES_PER_ELEMENT,f.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let d=n.get(c);if(d===void 0)n.set(c,s(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,c,h),d.version=c.version}}return{get:o,remove:a,update:l}}var vs=class i extends Wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=e/a,f=t/l,p=[],g=[],y=[],m=[];for(let u=0;u<h;u++){let w=u*f-o;for(let x=0;x<c;x++){let T=x*d-r;g.push(T,-w,0),y.push(0,0,1),m.push(x/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let w=0;w<a;w++){let x=w+c*u,T=w+c*(u+1),N=w+1+c*(u+1),R=w+1+c*u;p.push(x,T,R),p.push(T,N,R)}this.setIndex(p),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(y,3)),this.setAttribute("uv",new zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Qd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ef=`#ifdef USE_ALPHAHASH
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
#endif`,tf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,rf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,af=`#ifdef USE_AOMAP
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
#endif`,of=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lf=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,cf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,hf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,df=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ff=`#ifdef USE_IRIDESCENCE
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
#endif`,pf=`#ifdef USE_BUMPMAP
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
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Mf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Sf=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Ef=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wf=`vec3 transformedNormal = objectNormal;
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
#endif`,Tf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lf=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,If=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Df=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nf=`#ifdef USE_ENVMAP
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
#endif`,Uf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Of=`#ifdef USE_ENVMAP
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
#endif`,Ff=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vf=`#ifdef USE_GRADIENTMAP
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
}`,Hf=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Gf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xf=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,qf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Zf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jf=`PhysicalMaterial material;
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
#endif`,Qf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,ep=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,tp=`#if defined( RE_IndirectDiffuse )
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
#endif`,np=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ip=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,ap=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hp=`#if defined( USE_POINTS_UV )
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
#endif`,up=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,mp=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,gp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,_p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mp=`#ifdef USE_NORMALMAP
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
#endif`,Sp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ep=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ap=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Cp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ip=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Np=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Op=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Fp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,zp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kp=`#ifdef USE_SKINNING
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
#endif`,Vp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hp=`#ifdef USE_SKINNING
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
#endif`,Gp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$p=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xp=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,qp=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Zp=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,em=`uniform sampler2D t2D;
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`#include <common>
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
}`,am=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,om=`#define DISTANCE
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
}`,lm=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fm=`#include <common>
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
}`,pm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,mm=`#define LAMBERT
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
}`,gm=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,_m=`#define MATCAP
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
}`,xm=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ym=`#define NORMAL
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
}`,vm=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bm=`#define PHONG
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
}`,Mm=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Sm=`#define STANDARD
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
}`,Em=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,wm=`#define TOON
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
}`,Tm=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Am=`uniform float size;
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
}`,Rm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Cm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Pm=`uniform vec3 color;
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
}`,Lm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Im=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,We={alphahash_fragment:Qd,alphahash_pars_fragment:ef,alphamap_fragment:tf,alphamap_pars_fragment:nf,alphatest_fragment:sf,alphatest_pars_fragment:rf,aomap_fragment:af,aomap_pars_fragment:of,batching_pars_vertex:lf,batching_vertex:cf,begin_vertex:hf,beginnormal_vertex:uf,bsdfs:df,iridescence_fragment:ff,bumpmap_pars_fragment:pf,clipping_planes_fragment:mf,clipping_planes_pars_fragment:gf,clipping_planes_pars_vertex:_f,clipping_planes_vertex:xf,color_fragment:yf,color_pars_fragment:vf,color_pars_vertex:bf,color_vertex:Mf,common:Sf,cube_uv_reflection_fragment:Ef,defaultnormal_vertex:wf,displacementmap_pars_vertex:Tf,displacementmap_vertex:Af,emissivemap_fragment:Rf,emissivemap_pars_fragment:Cf,colorspace_fragment:Pf,colorspace_pars_fragment:Lf,envmap_fragment:If,envmap_common_pars_fragment:Df,envmap_pars_fragment:Nf,envmap_pars_vertex:Uf,envmap_physical_pars_fragment:qf,envmap_vertex:Of,fog_vertex:Ff,fog_pars_vertex:Bf,fog_fragment:zf,fog_pars_fragment:kf,gradientmap_pars_fragment:Vf,lightmap_fragment:Hf,lightmap_pars_fragment:Gf,lights_lambert_fragment:Wf,lights_lambert_pars_fragment:$f,lights_pars_begin:Xf,lights_toon_fragment:Zf,lights_toon_pars_fragment:Yf,lights_phong_fragment:Kf,lights_phong_pars_fragment:Jf,lights_physical_fragment:jf,lights_physical_pars_fragment:Qf,lights_fragment_begin:ep,lights_fragment_maps:tp,lights_fragment_end:np,logdepthbuf_fragment:ip,logdepthbuf_pars_fragment:sp,logdepthbuf_pars_vertex:rp,logdepthbuf_vertex:ap,map_fragment:op,map_pars_fragment:lp,map_particle_fragment:cp,map_particle_pars_fragment:hp,metalnessmap_fragment:up,metalnessmap_pars_fragment:dp,morphcolor_vertex:fp,morphnormal_vertex:pp,morphtarget_pars_vertex:mp,morphtarget_vertex:gp,normal_fragment_begin:_p,normal_fragment_maps:xp,normal_pars_fragment:yp,normal_pars_vertex:vp,normal_vertex:bp,normalmap_pars_fragment:Mp,clearcoat_normal_fragment_begin:Sp,clearcoat_normal_fragment_maps:Ep,clearcoat_pars_fragment:wp,iridescence_pars_fragment:Tp,opaque_fragment:Ap,packing:Rp,premultiplied_alpha_fragment:Cp,project_vertex:Pp,dithering_fragment:Lp,dithering_pars_fragment:Ip,roughnessmap_fragment:Dp,roughnessmap_pars_fragment:Np,shadowmap_pars_fragment:Up,shadowmap_pars_vertex:Op,shadowmap_vertex:Fp,shadowmask_pars_fragment:Bp,skinbase_vertex:zp,skinning_pars_vertex:kp,skinning_vertex:Vp,skinnormal_vertex:Hp,specularmap_fragment:Gp,specularmap_pars_fragment:Wp,tonemapping_fragment:$p,tonemapping_pars_fragment:Xp,transmission_fragment:qp,transmission_pars_fragment:Zp,uv_pars_fragment:Yp,uv_pars_vertex:Kp,uv_vertex:Jp,worldpos_vertex:jp,background_vert:Qp,background_frag:em,backgroundCube_vert:tm,backgroundCube_frag:nm,cube_vert:im,cube_frag:sm,depth_vert:rm,depth_frag:am,distanceRGBA_vert:om,distanceRGBA_frag:lm,equirect_vert:cm,equirect_frag:hm,linedashed_vert:um,linedashed_frag:dm,meshbasic_vert:fm,meshbasic_frag:pm,meshlambert_vert:mm,meshlambert_frag:gm,meshmatcap_vert:_m,meshmatcap_frag:xm,meshnormal_vert:ym,meshnormal_frag:vm,meshphong_vert:bm,meshphong_frag:Mm,meshphysical_vert:Sm,meshphysical_frag:Em,meshtoon_vert:wm,meshtoon_frag:Tm,points_vert:Am,points_frag:Rm,shadow_vert:Cm,shadow_frag:Pm,sprite_vert:Lm,sprite_frag:Im},he={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},_n={basic:{uniforms:Ut([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Ut([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Be(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Ut([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Ut([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Ut([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Be(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Ut([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Ut([he.points,he.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Ut([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Ut([he.common,he.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Ut([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Ut([he.sprite,he.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Ut([he.common,he.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Ut([he.lights,he.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};_n.physical={uniforms:Ut([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var hr={r:0,b:0,g:0};function Dm(i,e,t,n,s,r,o){let a=new Be(0),l=r===!0?0:1,c,h,d=null,f=0,p=null;function g(m,u){let w=!1,x=u.isScene===!0?u.background:null;x&&x.isTexture&&(x=(u.backgroundBlurriness>0?t:e).get(x)),x===null?y(a,l):x&&x.isColor&&(y(x,1),w=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||w)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),x&&(x.isCubeTexture||x.mapping===jr)?(h===void 0&&(h=new Ht(new ai(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Xi(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,h.material.toneMapped=nt.getTransfer(x.colorSpace)!==ot,(d!==x||f!==x.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=x,f=x.version,p=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ht(new vs(2,2),new In({name:"BackgroundMaterial",uniforms:Xi(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,c.material.toneMapped=nt.getTransfer(x.colorSpace)!==ot,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||f!==x.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=x,f=x.version,p=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function y(m,u){m.getRGB(hr,Mh(i)),n.buffers.color.setClear(hr.r,hr.g,hr.b,u,o)}return{getClearColor:function(){return a},setClearColor:function(m,u=1){a.set(m),l=u,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,y(a,l)},render:g}}function Nm(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=m(null),c=l,h=!1;function d(L,k,$,Q,J){let Z=!1;if(o){let te=y(Q,$,k);c!==te&&(c=te,p(c.object)),Z=u(L,Q,$,J),Z&&w(L,Q,$,J)}else{let te=k.wireframe===!0;(c.geometry!==Q.id||c.program!==$.id||c.wireframe!==te)&&(c.geometry=Q.id,c.program=$.id,c.wireframe=te,Z=!0)}J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),(Z||h)&&(h=!1,z(L,k,$,Q),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function p(L){return n.isWebGL2?i.bindVertexArray(L):r.bindVertexArrayOES(L)}function g(L){return n.isWebGL2?i.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function y(L,k,$){let Q=$.wireframe===!0,J=a[L.id];J===void 0&&(J={},a[L.id]=J);let Z=J[k.id];Z===void 0&&(Z={},J[k.id]=Z);let te=Z[Q];return te===void 0&&(te=m(f()),Z[Q]=te),te}function m(L){let k=[],$=[],Q=[];for(let J=0;J<s;J++)k[J]=0,$[J]=0,Q[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:$,attributeDivisors:Q,object:L,attributes:{},index:null}}function u(L,k,$,Q){let J=c.attributes,Z=k.attributes,te=0,se=$.getAttributes();for(let ue in se)if(se[ue].location>=0){let re=J[ue],de=Z[ue];if(de===void 0&&(ue==="instanceMatrix"&&L.instanceMatrix&&(de=L.instanceMatrix),ue==="instanceColor"&&L.instanceColor&&(de=L.instanceColor)),re===void 0||re.attribute!==de||de&&re.data!==de.data)return!0;te++}return c.attributesNum!==te||c.index!==Q}function w(L,k,$,Q){let J={},Z=k.attributes,te=0,se=$.getAttributes();for(let ue in se)if(se[ue].location>=0){let re=Z[ue];re===void 0&&(ue==="instanceMatrix"&&L.instanceMatrix&&(re=L.instanceMatrix),ue==="instanceColor"&&L.instanceColor&&(re=L.instanceColor));let de={};de.attribute=re,re&&re.data&&(de.data=re.data),J[ue]=de,te++}c.attributes=J,c.attributesNum=te,c.index=Q}function x(){let L=c.newAttributes;for(let k=0,$=L.length;k<$;k++)L[k]=0}function T(L){N(L,0)}function N(L,k){let $=c.newAttributes,Q=c.enabledAttributes,J=c.attributeDivisors;$[L]=1,Q[L]===0&&(i.enableVertexAttribArray(L),Q[L]=1),J[L]!==k&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,k),J[L]=k)}function R(){let L=c.newAttributes,k=c.enabledAttributes;for(let $=0,Q=k.length;$<Q;$++)k[$]!==L[$]&&(i.disableVertexAttribArray($),k[$]=0)}function E(L,k,$,Q,J,Z,te){te===!0?i.vertexAttribIPointer(L,k,$,J,Z):i.vertexAttribPointer(L,k,$,Q,J,Z)}function z(L,k,$,Q){if(n.isWebGL2===!1&&(L.isInstancedMesh||Q.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();let J=Q.attributes,Z=$.getAttributes(),te=k.defaultAttributeValues;for(let se in Z){let ue=Z[se];if(ue.location>=0){let q=J[se];if(q===void 0&&(se==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),se==="instanceColor"&&L.instanceColor&&(q=L.instanceColor)),q!==void 0){let re=q.normalized,de=q.itemSize,xe=t.get(q);if(xe===void 0)continue;let _e=xe.buffer,Ee=xe.type,Re=xe.bytesPerElement,Me=n.isWebGL2===!0&&(Ee===i.INT||Ee===i.UNSIGNED_INT||q.gpuType===ch);if(q.isInterleavedBufferAttribute){let Ce=q.data,C=Ce.stride,le=q.offset;if(Ce.isInstancedInterleavedBuffer){for(let K=0;K<ue.locationSize;K++)N(ue.location+K,Ce.meshPerAttribute);L.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let K=0;K<ue.locationSize;K++)T(ue.location+K);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let K=0;K<ue.locationSize;K++)E(ue.location+K,de/ue.locationSize,Ee,re,C*Re,(le+de/ue.locationSize*K)*Re,Me)}else{if(q.isInstancedBufferAttribute){for(let Ce=0;Ce<ue.locationSize;Ce++)N(ue.location+Ce,q.meshPerAttribute);L.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Ce=0;Ce<ue.locationSize;Ce++)T(ue.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let Ce=0;Ce<ue.locationSize;Ce++)E(ue.location+Ce,de/ue.locationSize,Ee,re,de*Re,de/ue.locationSize*Ce*Re,Me)}}else if(te!==void 0){let re=te[se];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(ue.location,re);break;case 3:i.vertexAttrib3fv(ue.location,re);break;case 4:i.vertexAttrib4fv(ue.location,re);break;default:i.vertexAttrib1fv(ue.location,re)}}}}R()}function b(){Y();for(let L in a){let k=a[L];for(let $ in k){let Q=k[$];for(let J in Q)g(Q[J].object),delete Q[J];delete k[$]}delete a[L]}}function M(L){if(a[L.id]===void 0)return;let k=a[L.id];for(let $ in k){let Q=k[$];for(let J in Q)g(Q[J].object),delete Q[J];delete k[$]}delete a[L.id]}function B(L){for(let k in a){let $=a[k];if($[L.id]===void 0)continue;let Q=$[L.id];for(let J in Q)g(Q[J].object),delete Q[J];delete $[L.id]}}function Y(){ne(),h=!0,c!==l&&(c=l,p(c.object))}function ne(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:Y,resetDefaultState:ne,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:B,initAttributes:x,enableAttribute:T,disableUnusedAttributes:R}}function Um(i,e,t,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,d){i.drawArrays(r,h,d),t.update(d,r,1)}function l(h,d,f){if(f===0)return;let p,g;if(s)p=i,g="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,h,d,f),t.update(d,r,f)}function c(h,d,f){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<f;g++)this.render(h[g],d[g]);else{p.multiDrawArraysWEBGL(r,h,0,d,0,f);let g=0;for(let y=0;y<f;y++)g+=d[y];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Om(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),u=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=f>0,T=o||e.has("OES_texture_float"),N=x&&T,R=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:g,maxAttributes:y,maxVertexUniforms:m,maxVaryings:u,maxFragmentUniforms:w,vertexTextures:x,floatFragmentTextures:T,floatVertexTextures:N,maxSamples:R}}function Fm(i){let e=this,t=null,n=0,s=!1,r=!1,o=new An,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,p){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,x=w*4,T=u.clippingState||null;l.value=T,T=h(g,f,x,p);for(let N=0;N!==x;++N)T[N]=t[N];u.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,p,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let u=p+y*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<u)&&(m=new Float32Array(u));for(let x=0,T=p;x!==y;++x,T+=4)o.copy(d[x]).applyMatrix4(w,a),o.normal.toArray(m,T),m[T+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function Bm(i){let e=new WeakMap;function t(o,a){return a===so?o.mapping=Gi:a===ro&&(o.mapping=Wi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===so||a===ro)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new mo(l.height/2);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ur=class extends Dr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Oi=4,Ac=[.125,.215,.35,.446,.526,.582],ni=20,Xa=new Ur,Rc=new Be,qa=null,Za=0,Ya=0,ei=(1+Math.sqrt(5))/2,Di=1/ei,Cc=[new D(1,1,1),new D(-1,1,1),new D(1,1,-1),new D(-1,1,-1),new D(0,ei,Di),new D(0,ei,-Di),new D(Di,0,ei),new D(-Di,0,ei),new D(ei,Di,0),new D(-ei,Di,0)],Or=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){qa=this._renderer.getRenderTarget(),Za=this._renderer.getActiveCubeFace(),Ya=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ic(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qa,Za,Ya),e.scissorTest=!1,ur(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Gi||e.mapping===Wi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qa=this._renderer.getRenderTarget(),Za=this._renderer.getActiveCubeFace(),Ya=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:gs,format:hn,colorSpace:Cn,depthBuffer:!1},s=Pc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zm(r)),this._blurMaterial=km(r,e,t)}return s}_compileMaterial(e){let t=new Ht(this._lodPlanes[0],e);this._renderer.compile(t,Xa)}_sceneToCubeUV(e,t,n,s){let a=new Ft(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Rc),h.toneMapping=Hn,h.autoClear=!1;let p=new Pr({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),g=new Ht(new ai,p),y=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,y=!0):(p.color.copy(Rc),y=!0);for(let u=0;u<6;u++){let w=u%3;w===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):w===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));let x=this._cubeSize;ur(s,w*x,u>2?x:0,x,x),h.setRenderTarget(s),y&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Gi||e.mapping===Wi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ic()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ht(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;ur(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Xa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Cc[(s-1)%Cc.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Ht(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ni-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):ni;m>ni&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ni}`);let u=[],w=0;for(let E=0;E<ni;++E){let z=E/y,b=Math.exp(-z*z/2);u.push(b),E===0?w+=b:E<m&&(w+=2*b)}for(let E=0;E<u.length;E++)u[E]=u[E]/w;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;let T=this._sizeLods[s],N=3*T*(s>x-Oi?s-x+Oi:0),R=4*(this._cubeSize-T);ur(t,N,R,3*T,2*T),l.setRenderTarget(t),l.render(d,Xa)}};function zm(i){let e=[],t=[],n=[],s=i,r=i-Oi+1+Ac.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Oi?l=Ac[o-i+Oi-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,y=3,m=2,u=1,w=new Float32Array(y*g*p),x=new Float32Array(m*g*p),T=new Float32Array(u*g*p);for(let R=0;R<p;R++){let E=R%3*2/3-1,z=R>2?0:-1,b=[E,z,0,E+2/3,z,0,E+2/3,z+1,0,E,z,0,E+2/3,z+1,0,E,z+1,0];w.set(b,y*g*R),x.set(f,m*g*R);let M=[R,R,R,R,R,R];T.set(M,u*g*R)}let N=new Wt;N.setAttribute("position",new Bt(w,y)),N.setAttribute("uv",new Bt(x,m)),N.setAttribute("faceIndex",new Bt(T,u)),e.push(N),s>Oi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Pc(i,e,t){let n=new Pn(i,e,t);return n.texture.mapping=jr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ur(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function km(i,e,t){let n=new Float32Array(ni),s=new D(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:ni,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Lc(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Ic(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Qo(){return`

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
	`}function Vm(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===so||l===ro,h=l===Gi||l===Wi;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=e.get(a);return t===null&&(t=new Or(i)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),e.set(a,d),d.texture}else{if(e.has(a))return e.get(a).texture;{let d=a.image;if(c&&d&&d.height>0||h&&d&&s(d)){t===null&&(t=new Or(i));let f=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Hm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Gm(i,e,t,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let y=f.morphAttributes[g];for(let m=0,u=y.length;m<u;m++)e.remove(y[m])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(d){let f=d.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let p=d.morphAttributes;for(let g in p){let y=p[g];for(let m=0,u=y.length;m<u;m++)e.update(y[m],i.ARRAY_BUFFER)}}function c(d){let f=[],p=d.index,g=d.attributes.position,y=0;if(p!==null){let w=p.array;y=p.version;for(let x=0,T=w.length;x<T;x+=3){let N=w[x+0],R=w[x+1],E=w[x+2];f.push(N,R,R,E,E,N)}}else if(g!==void 0){let w=g.array;y=g.version;for(let x=0,T=w.length/3-1;x<T;x+=3){let N=x+0,R=x+1,E=x+2;f.push(N,R,R,E,E,N)}}else return;let m=new(vh(f)?Ir:Lr)(f,1);m.version=y;let u=r.get(d);u&&e.remove(u),r.set(d,m)}function h(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Wm(i,e,t,n){let s=n.isWebGL2,r;function o(p){r=p}let a,l;function c(p){a=p.type,l=p.bytesPerElement}function h(p,g){i.drawElements(r,g,a,p*l),t.update(g,r,1)}function d(p,g,y){if(y===0)return;let m,u;if(s)m=i,u="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[u](r,g,a,p*l,y),t.update(g,r,y)}function f(p,g,y){if(y===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<y;u++)this.render(p[u]/l,g[u]);else{m.multiDrawElementsWEBGL(r,g,0,a,p,0,y);let u=0;for(let w=0;w<y;w++)u+=g[w];t.update(u,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=d,this.renderMultiDraw=f}function $m(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Xm(i,e){return i[0]-e[0]}function qm(i,e){return Math.abs(e[1])-Math.abs(i[1])}function Zm(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,o=new Tt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,d){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=p!==void 0?p.length:0,y=r.get(h);if(y===void 0||y.count!==g){let L=function(){Y.dispose(),r.delete(h),h.removeEventListener("dispose",L)};y!==void 0&&y.texture.dispose();let w=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,T=h.morphAttributes.color!==void 0,N=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],E=h.morphAttributes.color||[],z=0;w===!0&&(z=1),x===!0&&(z=2),T===!0&&(z=3);let b=h.attributes.position.count*z,M=1;b>e.maxTextureSize&&(M=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let B=new Float32Array(b*M*4*g),Y=new Rr(B,b,M,g);Y.type=kn,Y.needsUpdate=!0;let ne=z*4;for(let k=0;k<g;k++){let $=N[k],Q=R[k],J=E[k],Z=b*M*4*k;for(let te=0;te<$.count;te++){let se=te*ne;w===!0&&(o.fromBufferAttribute($,te),B[Z+se+0]=o.x,B[Z+se+1]=o.y,B[Z+se+2]=o.z,B[Z+se+3]=0),x===!0&&(o.fromBufferAttribute(Q,te),B[Z+se+4]=o.x,B[Z+se+5]=o.y,B[Z+se+6]=o.z,B[Z+se+7]=0),T===!0&&(o.fromBufferAttribute(J,te),B[Z+se+8]=o.x,B[Z+se+9]=o.y,B[Z+se+10]=o.z,B[Z+se+11]=J.itemSize===4?o.w:1)}}y={count:g,texture:Y,size:new fe(b,M)},r.set(h,y),h.addEventListener("dispose",L)}let m=0;for(let w=0;w<f.length;w++)m+=f[w];let u=h.morphTargetsRelative?1:1-m;d.getUniforms().setValue(i,"morphTargetBaseInfluence",u),d.getUniforms().setValue(i,"morphTargetInfluences",f),d.getUniforms().setValue(i,"morphTargetsTexture",y.texture,t),d.getUniforms().setValue(i,"morphTargetsTextureSize",y.size)}else{let p=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==p){g=[];for(let x=0;x<p;x++)g[x]=[x,0];n[h.id]=g}for(let x=0;x<p;x++){let T=g[x];T[0]=x,T[1]=f[x]}g.sort(qm);for(let x=0;x<8;x++)x<p&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(Xm);let y=h.morphAttributes.position,m=h.morphAttributes.normal,u=0;for(let x=0;x<8;x++){let T=a[x],N=T[0],R=T[1];N!==Number.MAX_SAFE_INTEGER&&R?(y&&h.getAttribute("morphTarget"+x)!==y[N]&&h.setAttribute("morphTarget"+x,y[N]),m&&h.getAttribute("morphNormal"+x)!==m[N]&&h.setAttribute("morphNormal"+x,m[N]),s[x]=R,u+=R):(y&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let w=h.morphTargetsRelative?1:1-u;d.getUniforms().setValue(i,"morphTargetBaseInfluence",w),d.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function Ym(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Fr=class extends un{constructor(e,t,n,s,r,o,a,l,c,h){if(h=h!==void 0?h:si,h!==si&&h!==$i)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===si&&(n=zn),n===void 0&&h===$i&&(n=ii),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Ot,this.minFilter=l!==void 0?l:Ot,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Eh=new un,wh=new Fr(1,1);wh.compareFunction=xh;var Th=new Rr,Ah=new fo,Rh=new Nr,Dc=[],Nc=[],Uc=new Float32Array(16),Oc=new Float32Array(9),Fc=new Float32Array(4);function Yi(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Dc[s];if(r===void 0&&(r=new Float32Array(s),Dc[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ea(i,e){let t=Nc[e];t===void 0&&(t=new Int32Array(e),Nc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Km(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2fv(this.addr,e),bt(t,e)}}function jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vt(t,e))return;i.uniform3fv(this.addr,e),bt(t,e)}}function Qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4fv(this.addr,e),bt(t,e)}}function eg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(vt(t,n))return;Fc.set(n),i.uniformMatrix2fv(this.addr,!1,Fc),bt(t,n)}}function tg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(vt(t,n))return;Oc.set(n),i.uniformMatrix3fv(this.addr,!1,Oc),bt(t,n)}}function ng(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(vt(t,n))return;Uc.set(n),i.uniformMatrix4fv(this.addr,!1,Uc),bt(t,n)}}function ig(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2iv(this.addr,e),bt(t,e)}}function rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3iv(this.addr,e),bt(t,e)}}function ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4iv(this.addr,e),bt(t,e)}}function og(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2uiv(this.addr,e),bt(t,e)}}function cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3uiv(this.addr,e),bt(t,e)}}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4uiv(this.addr,e),bt(t,e)}}function ug(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?wh:Eh;t.setTexture2D(e||r,s)}function dg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ah,s)}function fg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Rh,s)}function pg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Th,s)}function mg(i){switch(i){case 5126:return Km;case 35664:return Jm;case 35665:return jm;case 35666:return Qm;case 35674:return eg;case 35675:return tg;case 35676:return ng;case 5124:case 35670:return ig;case 35667:case 35671:return sg;case 35668:case 35672:return rg;case 35669:case 35673:return ag;case 5125:return og;case 36294:return lg;case 36295:return cg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return dg;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return pg}}function gg(i,e){i.uniform1fv(this.addr,e)}function _g(i,e){let t=Yi(e,this.size,2);i.uniform2fv(this.addr,t)}function xg(i,e){let t=Yi(e,this.size,3);i.uniform3fv(this.addr,t)}function yg(i,e){let t=Yi(e,this.size,4);i.uniform4fv(this.addr,t)}function vg(i,e){let t=Yi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function bg(i,e){let t=Yi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Mg(i,e){let t=Yi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Sg(i,e){i.uniform1iv(this.addr,e)}function Eg(i,e){i.uniform2iv(this.addr,e)}function wg(i,e){i.uniform3iv(this.addr,e)}function Tg(i,e){i.uniform4iv(this.addr,e)}function Ag(i,e){i.uniform1uiv(this.addr,e)}function Rg(i,e){i.uniform2uiv(this.addr,e)}function Cg(i,e){i.uniform3uiv(this.addr,e)}function Pg(i,e){i.uniform4uiv(this.addr,e)}function Lg(i,e,t){let n=this.cache,s=e.length,r=ea(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Eh,r[o])}function Ig(i,e,t){let n=this.cache,s=e.length,r=ea(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ah,r[o])}function Dg(i,e,t){let n=this.cache,s=e.length,r=ea(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Rh,r[o])}function Ng(i,e,t){let n=this.cache,s=e.length,r=ea(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Th,r[o])}function Ug(i){switch(i){case 5126:return gg;case 35664:return _g;case 35665:return xg;case 35666:return yg;case 35674:return vg;case 35675:return bg;case 35676:return Mg;case 5124:case 35670:return Sg;case 35667:case 35671:return Eg;case 35668:case 35672:return wg;case 35669:case 35673:return Tg;case 5125:return Ag;case 36294:return Rg;case 36295:return Cg;case 36296:return Pg;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Ng}}var go=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mg(t.type)}},_o=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ug(t.type)}},xo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ka=/(\w+)(\])?(\[|\.)?/g;function Bc(i,e){i.seq.push(e),i.map[e.id]=e}function Og(i,e,t){let n=i.name,s=n.length;for(Ka.lastIndex=0;;){let r=Ka.exec(n),o=Ka.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Bc(t,c===void 0?new go(a,i,e):new _o(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new xo(a),Bc(t,d)),t=d}}}var Hi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Og(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function zc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Fg=37297,Bg=0;function zg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function kg(i){let e=nt.getPrimaries(nt.workingColorSpace),t=nt.getPrimaries(i),n;switch(e===t?n="":e===Sr&&t===Mr?n="LinearDisplayP3ToLinearSRGB":e===Mr&&t===Sr&&(n="LinearSRGBToLinearDisplayP3"),i){case Cn:case Qr:return[n,"LinearTransferOETF"];case yt:case jo:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function kc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+zg(i.getShaderSource(e),o)}else return s}function Vg(i,e){let t=kg(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Hg(i,e){let t;switch(e){case rd:t="Linear";break;case ad:t="Reinhard";break;case od:t="OptimizedCineon";break;case ld:t="ACESFilmic";break;case hd:t="AgX";break;case cd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Gg(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Fi).join(`
`)}function Wg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Fi).join(`
`)}function $g(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Xg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Fi(i){return i!==""}function Vc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function yo(i){return i.replace(qg,Yg)}var Zg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Yg(i,e){let t=We[e];if(t===void 0){let n=Zg.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return yo(t)}var Kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gc(i){return i.replace(Kg,Jg)}function Jg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wc(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function jg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ah?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ko?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Tn&&(e="SHADOWMAP_TYPE_VSM"),e}function Qg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Gi:case Wi:e="ENVMAP_TYPE_CUBE";break;case jr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function e0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Wi:e="ENVMAP_MODE_REFRACTION";break}return e}function t0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case oh:e="ENVMAP_BLENDING_MULTIPLY";break;case id:e="ENVMAP_BLENDING_MIX";break;case sd:e="ENVMAP_BLENDING_ADD";break}return e}function n0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function i0(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=jg(t),c=Qg(t),h=e0(t),d=t0(t),f=n0(t),p=t.isWebGL2?"":Gg(t),g=Wg(t),y=$g(r),m=s.createProgram(),u,w,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Fi).join(`
`),u.length>0&&(u+=`
`),w=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Fi).join(`
`),w.length>0&&(w+=`
`)):(u=[Wc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fi).join(`
`),w=[p,Wc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hn?"#define TONE_MAPPING":"",t.toneMapping!==Hn?We.tonemapping_pars_fragment:"",t.toneMapping!==Hn?Hg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Vg("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fi).join(`
`)),o=yo(o),o=Vc(o,t),o=Hc(o,t),a=yo(a),a=Vc(a,t),a=Hc(a,t),o=Gc(o),a=Gc(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,u=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,w=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+w);let T=x+u+o,N=x+w+a,R=zc(s,s.VERTEX_SHADER,T),E=zc(s,s.FRAGMENT_SHADER,N);s.attachShader(m,R),s.attachShader(m,E),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function z(Y){if(i.debug.checkShaderErrors){let ne=s.getProgramInfoLog(m).trim(),L=s.getShaderInfoLog(R).trim(),k=s.getShaderInfoLog(E).trim(),$=!0,Q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,R,E);else{let J=kc(s,R,"vertex"),Z=kc(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+ne+`
`+J+`
`+Z)}else ne!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ne):(L===""||k==="")&&(Q=!1);Q&&(Y.diagnostics={runnable:$,programLog:ne,vertexShader:{log:L,prefix:u},fragmentShader:{log:k,prefix:w}})}s.deleteShader(R),s.deleteShader(E),b=new Hi(s,m),M=Xg(s,m)}let b;this.getUniforms=function(){return b===void 0&&z(this),b};let M;this.getAttributes=function(){return M===void 0&&z(this),M};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(m,Fg)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Bg++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=R,this.fragmentShader=E,this}var s0=0,vo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bo(e),t.set(e,n)),n}},bo=class{constructor(e){this.id=s0++,this.code=e,this.usedTimes=0}};function r0(i,e,t,n,s,r,o){let a=new xs,l=new vo,c=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return b===0?"uv":`uv${b}`}function m(b,M,B,Y,ne){let L=Y.fog,k=ne.geometry,$=b.isMeshStandardMaterial?Y.environment:null,Q=(b.isMeshStandardMaterial?t:e).get(b.envMap||$),J=Q&&Q.mapping===jr?Q.image.height:null,Z=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let te=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,se=te!==void 0?te.length:0,ue=0;k.morphAttributes.position!==void 0&&(ue=1),k.morphAttributes.normal!==void 0&&(ue=2),k.morphAttributes.color!==void 0&&(ue=3);let q,re,de,xe;if(Z){let Dt=_n[Z];q=Dt.vertexShader,re=Dt.fragmentShader}else q=b.vertexShader,re=b.fragmentShader,l.update(b),de=l.getVertexShaderID(b),xe=l.getFragmentShaderID(b);let _e=i.getRenderTarget(),Ee=ne.isInstancedMesh===!0,Re=ne.isBatchedMesh===!0,Me=!!b.map,Ce=!!b.matcap,C=!!Q,le=!!b.aoMap,K=!!b.lightMap,A=!!b.bumpMap,P=!!b.normalMap,V=!!b.displacementMap,H=!!b.emissiveMap,v=!!b.metalnessMap,_=!!b.roughnessMap,U=b.anisotropy>0,j=b.clearcoat>0,ee=b.iridescence>0,ie=b.sheen>0,pe=b.transmission>0,oe=U&&!!b.anisotropyMap,be=j&&!!b.clearcoatMap,Pe=j&&!!b.clearcoatNormalMap,Ve=j&&!!b.clearcoatRoughnessMap,ae=ee&&!!b.iridescenceMap,je=ee&&!!b.iridescenceThicknessMap,Ye=ie&&!!b.sheenColorMap,Fe=ie&&!!b.sheenRoughnessMap,Ae=!!b.specularMap,Se=!!b.specularColorMap,Ge=!!b.specularIntensityMap,tt=pe&&!!b.transmissionMap,ft=pe&&!!b.thicknessMap,Xe=!!b.gradientMap,ce=!!b.alphaMap,I=b.alphaTest>0,me=!!b.alphaHash,ge=!!b.extensions,Ue=!!k.attributes.uv1,Le=!!k.attributes.uv2,st=!!k.attributes.uv3,rt=Hn;return b.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(rt=i.toneMapping),{isWebGL2:h,shaderID:Z,shaderType:b.type,shaderName:b.name,vertexShader:q,fragmentShader:re,defines:b.defines,customVertexShaderID:de,customFragmentShaderID:xe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Re,instancing:Ee,instancingColor:Ee&&ne.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:_e===null?i.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Cn,map:Me,matcap:Ce,envMap:C,envMapMode:C&&Q.mapping,envMapCubeUVHeight:J,aoMap:le,lightMap:K,bumpMap:A,normalMap:P,displacementMap:f&&V,emissiveMap:H,normalMapObjectSpace:P&&b.normalMapType===Md,normalMapTangentSpace:P&&b.normalMapType===_h,metalnessMap:v,roughnessMap:_,anisotropy:U,anisotropyMap:oe,clearcoat:j,clearcoatMap:be,clearcoatNormalMap:Pe,clearcoatRoughnessMap:Ve,iridescence:ee,iridescenceMap:ae,iridescenceThicknessMap:je,sheen:ie,sheenColorMap:Ye,sheenRoughnessMap:Fe,specularMap:Ae,specularColorMap:Se,specularIntensityMap:Ge,transmission:pe,transmissionMap:tt,thicknessMap:ft,gradientMap:Xe,opaque:b.transparent===!1&&b.blending===ki,alphaMap:ce,alphaTest:I,alphaHash:me,combine:b.combine,mapUv:Me&&y(b.map.channel),aoMapUv:le&&y(b.aoMap.channel),lightMapUv:K&&y(b.lightMap.channel),bumpMapUv:A&&y(b.bumpMap.channel),normalMapUv:P&&y(b.normalMap.channel),displacementMapUv:V&&y(b.displacementMap.channel),emissiveMapUv:H&&y(b.emissiveMap.channel),metalnessMapUv:v&&y(b.metalnessMap.channel),roughnessMapUv:_&&y(b.roughnessMap.channel),anisotropyMapUv:oe&&y(b.anisotropyMap.channel),clearcoatMapUv:be&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:Pe&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ve&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:je&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ye&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&y(b.sheenRoughnessMap.channel),specularMapUv:Ae&&y(b.specularMap.channel),specularColorMapUv:Se&&y(b.specularColorMap.channel),specularIntensityMapUv:Ge&&y(b.specularIntensityMap.channel),transmissionMapUv:tt&&y(b.transmissionMap.channel),thicknessMapUv:ft&&y(b.thicknessMap.channel),alphaMapUv:ce&&y(b.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(P||U),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,vertexUv1s:Ue,vertexUv2s:Le,vertexUv3s:st,pointsUvs:ne.isPoints===!0&&!!k.attributes.uv&&(Me||ce),fog:!!L,useFog:b.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:ne.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:ue,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Me&&b.map.isVideoTexture===!0&&nt.getTransfer(b.map.colorSpace)===ot,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ln,flipSided:b.side===Gt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:ge&&b.extensions.derivatives===!0,extensionFragDepth:ge&&b.extensions.fragDepth===!0,extensionDrawBuffers:ge&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:ge&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ge&&b.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function u(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let B in b.defines)M.push(B),M.push(b.defines[B]);return b.isRawShaderMaterial===!1&&(w(M,b),x(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function w(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function x(b,M){a.disableAll(),M.isWebGL2&&a.enable(0),M.supportsVertexTextures&&a.enable(1),M.instancing&&a.enable(2),M.instancingColor&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.skinning&&a.enable(4),M.morphTargets&&a.enable(5),M.morphNormals&&a.enable(6),M.morphColors&&a.enable(7),M.premultipliedAlpha&&a.enable(8),M.shadowMapEnabled&&a.enable(9),M.useLegacyLights&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),b.push(a.mask)}function T(b){let M=g[b.type],B;if(M){let Y=_n[M];B=qd.clone(Y.uniforms)}else B=b.uniforms;return B}function N(b,M){let B;for(let Y=0,ne=c.length;Y<ne;Y++){let L=c[Y];if(L.cacheKey===M){B=L,++B.usedTimes;break}}return B===void 0&&(B=new i0(i,M,b,r),c.push(B)),B}function R(b){if(--b.usedTimes===0){let M=c.indexOf(b);c[M]=c[c.length-1],c.pop(),b.destroy()}}function E(b){l.remove(b)}function z(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:T,acquireProgram:N,releaseProgram:R,releaseShaderCache:E,programs:c,dispose:z}}function a0(){let i=new WeakMap;function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function t(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function o0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function $c(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xc(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,f,p,g,y,m){let u=i[e];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:y,group:m},i[e]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=y,u.group=m),e++,u}function a(d,f,p,g,y,m){let u=o(d,f,p,g,y,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):t.push(u)}function l(d,f,p,g,y,m){let u=o(d,f,p,g,y,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):t.unshift(u)}function c(d,f){t.length>1&&t.sort(d||o0),n.length>1&&n.sort(f||$c),s.length>1&&s.sort(f||$c)}function h(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function l0(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Xc,i.set(n,[o])):s>=r.length?(o=new Xc,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function c0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Be};break;case"SpotLight":t={position:new D,direction:new D,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function h0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var u0=0;function d0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function f0(i,e){let t=new c0,n=h0(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new D);let r=new D,o=new lt,a=new lt;function l(h,d){let f=0,p=0,g=0;for(let Y=0;Y<9;Y++)s.probe[Y].set(0,0,0);let y=0,m=0,u=0,w=0,x=0,T=0,N=0,R=0,E=0,z=0,b=0;h.sort(d0);let M=d===!0?Math.PI:1;for(let Y=0,ne=h.length;Y<ne;Y++){let L=h[Y],k=L.color,$=L.intensity,Q=L.distance,J=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=k.r*$*M,p+=k.g*$*M,g+=k.b*$*M;else if(L.isLightProbe){for(let Z=0;Z<9;Z++)s.probe[Z].addScaledVector(L.sh.coefficients[Z],$);b++}else if(L.isDirectionalLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity*M),L.castShadow){let te=L.shadow,se=n.get(L);se.shadowBias=te.bias,se.shadowNormalBias=te.normalBias,se.shadowRadius=te.radius,se.shadowMapSize=te.mapSize,s.directionalShadow[y]=se,s.directionalShadowMap[y]=J,s.directionalShadowMatrix[y]=L.shadow.matrix,T++}s.directional[y]=Z,y++}else if(L.isSpotLight){let Z=t.get(L);Z.position.setFromMatrixPosition(L.matrixWorld),Z.color.copy(k).multiplyScalar($*M),Z.distance=Q,Z.coneCos=Math.cos(L.angle),Z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Z.decay=L.decay,s.spot[u]=Z;let te=L.shadow;if(L.map&&(s.spotLightMap[E]=L.map,E++,te.updateMatrices(L),L.castShadow&&z++),s.spotLightMatrix[u]=te.matrix,L.castShadow){let se=n.get(L);se.shadowBias=te.bias,se.shadowNormalBias=te.normalBias,se.shadowRadius=te.radius,se.shadowMapSize=te.mapSize,s.spotShadow[u]=se,s.spotShadowMap[u]=J,R++}u++}else if(L.isRectAreaLight){let Z=t.get(L);Z.color.copy(k).multiplyScalar($),Z.halfWidth.set(L.width*.5,0,0),Z.halfHeight.set(0,L.height*.5,0),s.rectArea[w]=Z,w++}else if(L.isPointLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity*M),Z.distance=L.distance,Z.decay=L.decay,L.castShadow){let te=L.shadow,se=n.get(L);se.shadowBias=te.bias,se.shadowNormalBias=te.normalBias,se.shadowRadius=te.radius,se.shadowMapSize=te.mapSize,se.shadowCameraNear=te.camera.near,se.shadowCameraFar=te.camera.far,s.pointShadow[m]=se,s.pointShadowMap[m]=J,s.pointShadowMatrix[m]=L.shadow.matrix,N++}s.point[m]=Z,m++}else if(L.isHemisphereLight){let Z=t.get(L);Z.skyColor.copy(L.color).multiplyScalar($*M),Z.groundColor.copy(L.groundColor).multiplyScalar($*M),s.hemi[x]=Z,x++}}w>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=he.LTC_FLOAT_1,s.rectAreaLTC2=he.LTC_FLOAT_2):(s.rectAreaLTC1=he.LTC_HALF_1,s.rectAreaLTC2=he.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=he.LTC_FLOAT_1,s.rectAreaLTC2=he.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=he.LTC_HALF_1,s.rectAreaLTC2=he.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=p,s.ambient[2]=g;let B=s.hash;(B.directionalLength!==y||B.pointLength!==m||B.spotLength!==u||B.rectAreaLength!==w||B.hemiLength!==x||B.numDirectionalShadows!==T||B.numPointShadows!==N||B.numSpotShadows!==R||B.numSpotMaps!==E||B.numLightProbes!==b)&&(s.directional.length=y,s.spot.length=u,s.rectArea.length=w,s.point.length=m,s.hemi.length=x,s.directionalShadow.length=T,s.directionalShadowMap.length=T,s.pointShadow.length=N,s.pointShadowMap.length=N,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=T,s.pointShadowMatrix.length=N,s.spotLightMatrix.length=R+E-z,s.spotLightMap.length=E,s.numSpotLightShadowsWithMaps=z,s.numLightProbes=b,B.directionalLength=y,B.pointLength=m,B.spotLength=u,B.rectAreaLength=w,B.hemiLength=x,B.numDirectionalShadows=T,B.numPointShadows=N,B.numSpotShadows=R,B.numSpotMaps=E,B.numLightProbes=b,s.version=u0++)}function c(h,d){let f=0,p=0,g=0,y=0,m=0,u=d.matrixWorldInverse;for(let w=0,x=h.length;w<x;w++){let T=h[w];if(T.isDirectionalLight){let N=s.directional[f];N.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),N.direction.sub(r),N.direction.transformDirection(u),f++}else if(T.isSpotLight){let N=s.spot[g];N.position.setFromMatrixPosition(T.matrixWorld),N.position.applyMatrix4(u),N.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),N.direction.sub(r),N.direction.transformDirection(u),g++}else if(T.isRectAreaLight){let N=s.rectArea[y];N.position.setFromMatrixPosition(T.matrixWorld),N.position.applyMatrix4(u),a.identity(),o.copy(T.matrixWorld),o.premultiply(u),a.extractRotation(o),N.halfWidth.set(T.width*.5,0,0),N.halfHeight.set(0,T.height*.5,0),N.halfWidth.applyMatrix4(a),N.halfHeight.applyMatrix4(a),y++}else if(T.isPointLight){let N=s.point[p];N.position.setFromMatrixPosition(T.matrixWorld),N.position.applyMatrix4(u),p++}else if(T.isHemisphereLight){let N=s.hemi[m];N.direction.setFromMatrixPosition(T.matrixWorld),N.direction.transformDirection(u),m++}}}return{setup:l,setupView:c,state:s}}function qc(i,e){let t=new f0(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function o(d){n.push(d)}function a(d){s.push(d)}function l(d){t.setup(n,d)}function c(d){t.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function p0(i,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),l;return a===void 0?(l=new qc(i,e),t.set(r,[l])):o>=a.length?(l=new qc(i,e),a.push(l)):l=a[o],l}function s(){t=new WeakMap}return{get:n,dispose:s}}var Mo=class extends qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},So=class extends qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},m0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g0=`uniform sampler2D shadow_pass;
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
}`;function _0(i,e,t){let n=new ys,s=new fe,r=new fe,o=new Tt,a=new Mo({depthPacking:bd}),l=new So,c={},h=t.maxTextureSize,d={[Wn]:Gt,[Gt]:Wn,[ln]:ln},f=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:m0,fragmentShader:g0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Wt;g.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ht(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ah;let u=this.type;this.render=function(R,E,z){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Vn),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let ne=u!==Tn&&this.type===Tn,L=u===Tn&&this.type!==Tn;for(let k=0,$=R.length;k<$;k++){let Q=R[k],J=Q.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let Z=J.getFrameExtents();if(s.multiply(Z),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,J.mapSize.y=r.y)),J.map===null||ne===!0||L===!0){let se=this.type!==Tn?{minFilter:Ot,magFilter:Ot}:{};J.map!==null&&J.map.dispose(),J.map=new Pn(s.x,s.y,se),J.map.texture.name=Q.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();let te=J.getViewportCount();for(let se=0;se<te;se++){let ue=J.getViewport(se);o.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),Y.viewport(o),J.updateMatrices(Q,se),n=J.getFrustum(),T(E,z,J.camera,Q,this.type)}J.isPointLightShadow!==!0&&this.type===Tn&&w(J,z),J.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(b,M,B)};function w(R,E){let z=e.update(y);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Pn(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(E,null,z,f,y,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(E,null,z,p,y,null)}function x(R,E,z,b){let M=null,B=z.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(B!==void 0)M=B;else if(M=z.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let Y=M.uuid,ne=E.uuid,L=c[Y];L===void 0&&(L={},c[Y]=L);let k=L[ne];k===void 0&&(k=M.clone(),L[ne]=k,E.addEventListener("dispose",N)),M=k}if(M.visible=E.visible,M.wireframe=E.wireframe,b===Tn?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:d[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,z.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let Y=i.properties.get(M);Y.light=z}return M}function T(R,E,z,b,M){if(R.visible===!1)return;if(R.layers.test(E.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===Tn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,R.matrixWorld);let ne=e.update(R),L=R.material;if(Array.isArray(L)){let k=ne.groups;for(let $=0,Q=k.length;$<Q;$++){let J=k[$],Z=L[J.materialIndex];if(Z&&Z.visible){let te=x(R,Z,b,M);R.onBeforeShadow(i,R,E,z,ne,te,J),i.renderBufferDirect(z,null,ne,te,R,J),R.onAfterShadow(i,R,E,z,ne,te,J)}}}else if(L.visible){let k=x(R,L,b,M);R.onBeforeShadow(i,R,E,z,ne,k,null),i.renderBufferDirect(z,null,ne,k,R,null),R.onAfterShadow(i,R,E,z,ne,k,null)}}let Y=R.children;for(let ne=0,L=Y.length;ne<L;ne++)T(Y[ne],E,z,b,M)}function N(R){R.target.removeEventListener("dispose",N);for(let z in c){let b=c[z],M=R.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}function x0(i,e,t){let n=t.isWebGL2;function s(){let I=!1,me=new Tt,ge=null,Ue=new Tt(0,0,0,0);return{setMask:function(Le){ge!==Le&&!I&&(i.colorMask(Le,Le,Le,Le),ge=Le)},setLocked:function(Le){I=Le},setClear:function(Le,st,rt,Mt,Dt){Dt===!0&&(Le*=Mt,st*=Mt,rt*=Mt),me.set(Le,st,rt,Mt),Ue.equals(me)===!1&&(i.clearColor(Le,st,rt,Mt),Ue.copy(me))},reset:function(){I=!1,ge=null,Ue.set(-1,0,0,0)}}}function r(){let I=!1,me=null,ge=null,Ue=null;return{setTest:function(Le){Le?Re(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(Le){me!==Le&&!I&&(i.depthMask(Le),me=Le)},setFunc:function(Le){if(ge!==Le){switch(Le){case Ku:i.depthFunc(i.NEVER);break;case Ju:i.depthFunc(i.ALWAYS);break;case ju:i.depthFunc(i.LESS);break;case xr:i.depthFunc(i.LEQUAL);break;case Qu:i.depthFunc(i.EQUAL);break;case ed:i.depthFunc(i.GEQUAL);break;case td:i.depthFunc(i.GREATER);break;case nd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=Le}},setLocked:function(Le){I=Le},setClear:function(Le){Ue!==Le&&(i.clearDepth(Le),Ue=Le)},reset:function(){I=!1,me=null,ge=null,Ue=null}}}function o(){let I=!1,me=null,ge=null,Ue=null,Le=null,st=null,rt=null,Mt=null,Dt=null;return{setTest:function(at){I||(at?Re(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(at){me!==at&&!I&&(i.stencilMask(at),me=at)},setFunc:function(at,Nt,gn){(ge!==at||Ue!==Nt||Le!==gn)&&(i.stencilFunc(at,Nt,gn),ge=at,Ue=Nt,Le=gn)},setOp:function(at,Nt,gn){(st!==at||rt!==Nt||Mt!==gn)&&(i.stencilOp(at,Nt,gn),st=at,rt=Nt,Mt=gn)},setLocked:function(at){I=at},setClear:function(at){Dt!==at&&(i.clearStencil(at),Dt=at)},reset:function(){I=!1,me=null,ge=null,Ue=null,Le=null,st=null,rt=null,Mt=null,Dt=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,d=new WeakMap,f={},p={},g=new WeakMap,y=[],m=null,u=!1,w=null,x=null,T=null,N=null,R=null,E=null,z=null,b=new Be(0,0,0),M=0,B=!1,Y=null,ne=null,L=null,k=null,$=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,Z=0,te=i.getParameter(i.VERSION);te.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(te)[1]),J=Z>=1):te.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),J=Z>=2);let se=null,ue={},q=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),de=new Tt().fromArray(q),xe=new Tt().fromArray(re);function _e(I,me,ge,Ue){let Le=new Uint8Array(4),st=i.createTexture();i.bindTexture(I,st),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let rt=0;rt<ge;rt++)n&&(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)?i.texImage3D(me,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,Le):i.texImage2D(me+rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Le);return st}let Ee={};Ee[i.TEXTURE_2D]=_e(i.TEXTURE_2D,i.TEXTURE_2D,1),Ee[i.TEXTURE_CUBE_MAP]=_e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ee[i.TEXTURE_2D_ARRAY]=_e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ee[i.TEXTURE_3D]=_e(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Re(i.DEPTH_TEST),l.setFunc(xr),H(!1),v(Tl),Re(i.CULL_FACE),P(Vn);function Re(I){f[I]!==!0&&(i.enable(I),f[I]=!0)}function Me(I){f[I]!==!1&&(i.disable(I),f[I]=!1)}function Ce(I,me){return p[I]!==me?(i.bindFramebuffer(I,me),p[I]=me,n&&(I===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=me),I===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=me)),!0):!1}function C(I,me){let ge=y,Ue=!1;if(I)if(ge=g.get(me),ge===void 0&&(ge=[],g.set(me,ge)),I.isWebGLMultipleRenderTargets){let Le=I.texture;if(ge.length!==Le.length||ge[0]!==i.COLOR_ATTACHMENT0){for(let st=0,rt=Le.length;st<rt;st++)ge[st]=i.COLOR_ATTACHMENT0+st;ge.length=Le.length,Ue=!0}}else ge[0]!==i.COLOR_ATTACHMENT0&&(ge[0]=i.COLOR_ATTACHMENT0,Ue=!0);else ge[0]!==i.BACK&&(ge[0]=i.BACK,Ue=!0);Ue&&(t.isWebGL2?i.drawBuffers(ge):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ge))}function le(I){return m!==I?(i.useProgram(I),m=I,!0):!1}let K={[ti]:i.FUNC_ADD,[Uu]:i.FUNC_SUBTRACT,[Ou]:i.FUNC_REVERSE_SUBTRACT};if(n)K[Pl]=i.MIN,K[Ll]=i.MAX;else{let I=e.get("EXT_blend_minmax");I!==null&&(K[Pl]=I.MIN_EXT,K[Ll]=I.MAX_EXT)}let A={[Fu]:i.ZERO,[Bu]:i.ONE,[zu]:i.SRC_COLOR,[no]:i.SRC_ALPHA,[$u]:i.SRC_ALPHA_SATURATE,[Gu]:i.DST_COLOR,[Vu]:i.DST_ALPHA,[ku]:i.ONE_MINUS_SRC_COLOR,[io]:i.ONE_MINUS_SRC_ALPHA,[Wu]:i.ONE_MINUS_DST_COLOR,[Hu]:i.ONE_MINUS_DST_ALPHA,[Xu]:i.CONSTANT_COLOR,[qu]:i.ONE_MINUS_CONSTANT_COLOR,[Zu]:i.CONSTANT_ALPHA,[Yu]:i.ONE_MINUS_CONSTANT_ALPHA};function P(I,me,ge,Ue,Le,st,rt,Mt,Dt,at){if(I===Vn){u===!0&&(Me(i.BLEND),u=!1);return}if(u===!1&&(Re(i.BLEND),u=!0),I!==Nu){if(I!==w||at!==B){if((x!==ti||R!==ti)&&(i.blendEquation(i.FUNC_ADD),x=ti,R=ti),at)switch(I){case ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Al:i.blendFunc(i.ONE,i.ONE);break;case Rl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Al:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Rl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}T=null,N=null,E=null,z=null,b.set(0,0,0),M=0,w=I,B=at}return}Le=Le||me,st=st||ge,rt=rt||Ue,(me!==x||Le!==R)&&(i.blendEquationSeparate(K[me],K[Le]),x=me,R=Le),(ge!==T||Ue!==N||st!==E||rt!==z)&&(i.blendFuncSeparate(A[ge],A[Ue],A[st],A[rt]),T=ge,N=Ue,E=st,z=rt),(Mt.equals(b)===!1||Dt!==M)&&(i.blendColor(Mt.r,Mt.g,Mt.b,Dt),b.copy(Mt),M=Dt),w=I,B=!1}function V(I,me){I.side===ln?Me(i.CULL_FACE):Re(i.CULL_FACE);let ge=I.side===Gt;me&&(ge=!ge),H(ge),I.blending===ki&&I.transparent===!1?P(Vn):P(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),l.setFunc(I.depthFunc),l.setTest(I.depthTest),l.setMask(I.depthWrite),a.setMask(I.colorWrite);let Ue=I.stencilWrite;c.setTest(Ue),Ue&&(c.setMask(I.stencilWriteMask),c.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),c.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),U(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Re(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function H(I){Y!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),Y=I)}function v(I){I!==Iu?(Re(i.CULL_FACE),I!==ne&&(I===Tl?i.cullFace(i.BACK):I===Du?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),ne=I}function _(I){I!==L&&(J&&i.lineWidth(I),L=I)}function U(I,me,ge){I?(Re(i.POLYGON_OFFSET_FILL),(k!==me||$!==ge)&&(i.polygonOffset(me,ge),k=me,$=ge)):Me(i.POLYGON_OFFSET_FILL)}function j(I){I?Re(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function ee(I){I===void 0&&(I=i.TEXTURE0+Q-1),se!==I&&(i.activeTexture(I),se=I)}function ie(I,me,ge){ge===void 0&&(se===null?ge=i.TEXTURE0+Q-1:ge=se);let Ue=ue[ge];Ue===void 0&&(Ue={type:void 0,texture:void 0},ue[ge]=Ue),(Ue.type!==I||Ue.texture!==me)&&(se!==ge&&(i.activeTexture(ge),se=ge),i.bindTexture(I,me||Ee[I]),Ue.type=I,Ue.texture=me)}function pe(){let I=ue[se];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function oe(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function be(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Pe(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ve(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ae(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function je(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ye(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Fe(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ae(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Se(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ge(I){de.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),de.copy(I))}function tt(I){xe.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),xe.copy(I))}function ft(I,me){let ge=d.get(me);ge===void 0&&(ge=new WeakMap,d.set(me,ge));let Ue=ge.get(I);Ue===void 0&&(Ue=i.getUniformBlockIndex(me,I.name),ge.set(I,Ue))}function Xe(I,me){let Ue=d.get(me).get(I);h.get(me)!==Ue&&(i.uniformBlockBinding(me,Ue,I.__bindingPointIndex),h.set(me,Ue))}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},se=null,ue={},p={},g=new WeakMap,y=[],m=null,u=!1,w=null,x=null,T=null,N=null,R=null,E=null,z=null,b=new Be(0,0,0),M=0,B=!1,Y=null,ne=null,L=null,k=null,$=null,de.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Re,disable:Me,bindFramebuffer:Ce,drawBuffers:C,useProgram:le,setBlending:P,setMaterial:V,setFlipSided:H,setCullFace:v,setLineWidth:_,setPolygonOffset:U,setScissorTest:j,activeTexture:ee,bindTexture:ie,unbindTexture:pe,compressedTexImage2D:oe,compressedTexImage3D:be,texImage2D:Ae,texImage3D:Se,updateUBOMapping:ft,uniformBlockBinding:Xe,texStorage2D:Ye,texStorage3D:Fe,texSubImage2D:Pe,texSubImage3D:Ve,compressedTexSubImage2D:ae,compressedTexSubImage3D:je,scissor:Ge,viewport:tt,reset:ce}}function y0(i,e,t,n,s,r,o){let a=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(v,_){return p?new OffscreenCanvas(v,_):wr("canvas")}function y(v,_,U,j){let ee=1;if((v.width>j||v.height>j)&&(ee=j/Math.max(v.width,v.height)),ee<1||_===!0)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap){let ie=_?ho:Math.floor,pe=ie(ee*v.width),oe=ie(ee*v.height);d===void 0&&(d=g(pe,oe));let be=U?g(pe,oe):d;return be.width=pe,be.height=oe,be.getContext("2d").drawImage(v,0,0,pe,oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+v.width+"x"+v.height+") to ("+pe+"x"+oe+")."),be}else return"data"in v&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+v.width+"x"+v.height+")."),v;return v}function m(v){return hc(v.width)&&hc(v.height)}function u(v){return a?!1:v.wrapS!==cn||v.wrapT!==cn||v.minFilter!==Ot&&v.minFilter!==Qt}function w(v,_){return v.generateMipmaps&&_&&v.minFilter!==Ot&&v.minFilter!==Qt}function x(v){i.generateMipmap(v)}function T(v,_,U,j,ee=!1){if(a===!1)return _;if(v!==null){if(i[v]!==void 0)return i[v];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let ie=_;if(_===i.RED&&(U===i.FLOAT&&(ie=i.R32F),U===i.HALF_FLOAT&&(ie=i.R16F),U===i.UNSIGNED_BYTE&&(ie=i.R8)),_===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(ie=i.R8UI),U===i.UNSIGNED_SHORT&&(ie=i.R16UI),U===i.UNSIGNED_INT&&(ie=i.R32UI),U===i.BYTE&&(ie=i.R8I),U===i.SHORT&&(ie=i.R16I),U===i.INT&&(ie=i.R32I)),_===i.RG&&(U===i.FLOAT&&(ie=i.RG32F),U===i.HALF_FLOAT&&(ie=i.RG16F),U===i.UNSIGNED_BYTE&&(ie=i.RG8)),_===i.RGBA){let pe=ee?br:nt.getTransfer(j);U===i.FLOAT&&(ie=i.RGBA32F),U===i.HALF_FLOAT&&(ie=i.RGBA16F),U===i.UNSIGNED_BYTE&&(ie=pe===ot?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function N(v,_,U){return w(v,U)===!0||v.isFramebufferTexture&&v.minFilter!==Ot&&v.minFilter!==Qt?Math.log2(Math.max(_.width,_.height))+1:v.mipmaps!==void 0&&v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?_.mipmaps.length:1}function R(v){return v===Ot||v===Il||v===va?i.NEAREST:i.LINEAR}function E(v){let _=v.target;_.removeEventListener("dispose",E),b(_),_.isVideoTexture&&h.delete(_)}function z(v){let _=v.target;_.removeEventListener("dispose",z),B(_)}function b(v){let _=n.get(v);if(_.__webglInit===void 0)return;let U=v.source,j=f.get(U);if(j){let ee=j[_.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&M(v),Object.keys(j).length===0&&f.delete(U)}n.remove(v)}function M(v){let _=n.get(v);i.deleteTexture(_.__webglTexture);let U=v.source,j=f.get(U);delete j[_.__cacheKey],o.memory.textures--}function B(v){let _=v.texture,U=n.get(v),j=n.get(_);if(j.__webglTexture!==void 0&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),v.depthTexture&&v.depthTexture.dispose(),v.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(U.__webglFramebuffer[ee]))for(let ie=0;ie<U.__webglFramebuffer[ee].length;ie++)i.deleteFramebuffer(U.__webglFramebuffer[ee][ie]);else i.deleteFramebuffer(U.__webglFramebuffer[ee]);U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer[ee])}else{if(Array.isArray(U.__webglFramebuffer))for(let ee=0;ee<U.__webglFramebuffer.length;ee++)i.deleteFramebuffer(U.__webglFramebuffer[ee]);else i.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&i.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let ee=0;ee<U.__webglColorRenderbuffer.length;ee++)U.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(U.__webglColorRenderbuffer[ee]);U.__webglDepthRenderbuffer&&i.deleteRenderbuffer(U.__webglDepthRenderbuffer)}if(v.isWebGLMultipleRenderTargets)for(let ee=0,ie=_.length;ee<ie;ee++){let pe=n.get(_[ee]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),o.memory.textures--),n.remove(_[ee])}n.remove(_),n.remove(v)}let Y=0;function ne(){Y=0}function L(){let v=Y;return v>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+v+" texture units while this GPU supports only "+s.maxTextures),Y+=1,v}function k(v){let _=[];return _.push(v.wrapS),_.push(v.wrapT),_.push(v.wrapR||0),_.push(v.magFilter),_.push(v.minFilter),_.push(v.anisotropy),_.push(v.internalFormat),_.push(v.format),_.push(v.type),_.push(v.generateMipmaps),_.push(v.premultiplyAlpha),_.push(v.flipY),_.push(v.unpackAlignment),_.push(v.colorSpace),_.join()}function $(v,_){let U=n.get(v);if(v.isVideoTexture&&V(v),v.isRenderTargetTexture===!1&&v.version>0&&U.__version!==v.version){let j=v.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{de(U,v,_);return}}t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+_)}function Q(v,_){let U=n.get(v);if(v.version>0&&U.__version!==v.version){de(U,v,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+_)}function J(v,_){let U=n.get(v);if(v.version>0&&U.__version!==v.version){de(U,v,_);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+_)}function Z(v,_){let U=n.get(v);if(v.version>0&&U.__version!==v.version){xe(U,v,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+_)}let te={[ao]:i.REPEAT,[cn]:i.CLAMP_TO_EDGE,[oo]:i.MIRRORED_REPEAT},se={[Ot]:i.NEAREST,[Il]:i.NEAREST_MIPMAP_NEAREST,[va]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[ud]:i.LINEAR_MIPMAP_NEAREST,[ms]:i.LINEAR_MIPMAP_LINEAR},ue={[Sd]:i.NEVER,[Cd]:i.ALWAYS,[Ed]:i.LESS,[xh]:i.LEQUAL,[wd]:i.EQUAL,[Rd]:i.GEQUAL,[Td]:i.GREATER,[Ad]:i.NOTEQUAL};function q(v,_,U){if(U?(i.texParameteri(v,i.TEXTURE_WRAP_S,te[_.wrapS]),i.texParameteri(v,i.TEXTURE_WRAP_T,te[_.wrapT]),(v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY)&&i.texParameteri(v,i.TEXTURE_WRAP_R,te[_.wrapR]),i.texParameteri(v,i.TEXTURE_MAG_FILTER,se[_.magFilter]),i.texParameteri(v,i.TEXTURE_MIN_FILTER,se[_.minFilter])):(i.texParameteri(v,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(v,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY)&&i.texParameteri(v,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(_.wrapS!==cn||_.wrapT!==cn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(v,i.TEXTURE_MAG_FILTER,R(_.magFilter)),i.texParameteri(v,i.TEXTURE_MIN_FILTER,R(_.minFilter)),_.minFilter!==Ot&&_.minFilter!==Qt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),_.compareFunction&&(i.texParameteri(v,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(v,i.TEXTURE_COMPARE_FUNC,ue[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let j=e.get("EXT_texture_filter_anisotropic");if(_.magFilter===Ot||_.minFilter!==va&&_.minFilter!==ms||_.type===kn&&e.has("OES_texture_float_linear")===!1||a===!1&&_.type===gs&&e.has("OES_texture_half_float_linear")===!1)return;(_.anisotropy>1||n.get(_).__currentAnisotropy)&&(i.texParameterf(v,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy)}}function re(v,_){let U=!1;v.__webglInit===void 0&&(v.__webglInit=!0,_.addEventListener("dispose",E));let j=_.source,ee=f.get(j);ee===void 0&&(ee={},f.set(j,ee));let ie=k(_);if(ie!==v.__cacheKey){ee[ie]===void 0&&(ee[ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,U=!0),ee[ie].usedTimes++;let pe=ee[v.__cacheKey];pe!==void 0&&(ee[v.__cacheKey].usedTimes--,pe.usedTimes===0&&M(_)),v.__cacheKey=ie,v.__webglTexture=ee[ie].texture}return U}function de(v,_,U){let j=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(j=i.TEXTURE_3D);let ee=re(v,_),ie=_.source;t.bindTexture(j,v.__webglTexture,i.TEXTURE0+U);let pe=n.get(ie);if(ie.version!==pe.__version||ee===!0){t.activeTexture(i.TEXTURE0+U);let oe=nt.getPrimaries(nt.workingColorSpace),be=_.colorSpace===en?null:nt.getPrimaries(_.colorSpace),Pe=_.colorSpace===en||oe===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let Ve=u(_)&&m(_.image)===!1,ae=y(_.image,Ve,!1,s.maxTextureSize);ae=H(_,ae);let je=m(ae)||a,Ye=r.convert(_.format,_.colorSpace),Fe=r.convert(_.type),Ae=T(_.internalFormat,Ye,Fe,_.colorSpace,_.isVideoTexture);q(j,_,je);let Se,Ge=_.mipmaps,tt=a&&_.isVideoTexture!==!0&&Ae!==mh,ft=pe.__version===void 0||ee===!0,Xe=N(_,ae,je);if(_.isDepthTexture)Ae=i.DEPTH_COMPONENT,a?_.type===kn?Ae=i.DEPTH_COMPONENT32F:_.type===zn?Ae=i.DEPTH_COMPONENT24:_.type===ii?Ae=i.DEPTH24_STENCIL8:Ae=i.DEPTH_COMPONENT16:_.type===kn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),_.format===si&&Ae===i.DEPTH_COMPONENT&&_.type!==Jo&&_.type!==zn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),_.type=zn,Fe=r.convert(_.type)),_.format===$i&&Ae===i.DEPTH_COMPONENT&&(Ae=i.DEPTH_STENCIL,_.type!==ii&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),_.type=ii,Fe=r.convert(_.type))),ft&&(tt?t.texStorage2D(i.TEXTURE_2D,1,Ae,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,Ae,ae.width,ae.height,0,Ye,Fe,null));else if(_.isDataTexture)if(Ge.length>0&&je){tt&&ft&&t.texStorage2D(i.TEXTURE_2D,Xe,Ae,Ge[0].width,Ge[0].height);for(let ce=0,I=Ge.length;ce<I;ce++)Se=Ge[ce],tt?t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Se.width,Se.height,Ye,Fe,Se.data):t.texImage2D(i.TEXTURE_2D,ce,Ae,Se.width,Se.height,0,Ye,Fe,Se.data);_.generateMipmaps=!1}else tt?(ft&&t.texStorage2D(i.TEXTURE_2D,Xe,Ae,ae.width,ae.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae.width,ae.height,Ye,Fe,ae.data)):t.texImage2D(i.TEXTURE_2D,0,Ae,ae.width,ae.height,0,Ye,Fe,ae.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){tt&&ft&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,Ae,Ge[0].width,Ge[0].height,ae.depth);for(let ce=0,I=Ge.length;ce<I;ce++)Se=Ge[ce],_.format!==hn?Ye!==null?tt?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,Se.width,Se.height,ae.depth,Ye,Se.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,Ae,Se.width,Se.height,ae.depth,0,Se.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,Se.width,Se.height,ae.depth,Ye,Fe,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,Ae,Se.width,Se.height,ae.depth,0,Ye,Fe,Se.data)}else{tt&&ft&&t.texStorage2D(i.TEXTURE_2D,Xe,Ae,Ge[0].width,Ge[0].height);for(let ce=0,I=Ge.length;ce<I;ce++)Se=Ge[ce],_.format!==hn?Ye!==null?tt?t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,Se.width,Se.height,Ye,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,Ae,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Se.width,Se.height,Ye,Fe,Se.data):t.texImage2D(i.TEXTURE_2D,ce,Ae,Se.width,Se.height,0,Ye,Fe,Se.data)}else if(_.isDataArrayTexture)tt?(ft&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,Ae,ae.width,ae.height,ae.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Ye,Fe,ae.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,ae.width,ae.height,ae.depth,0,Ye,Fe,ae.data);else if(_.isData3DTexture)tt?(ft&&t.texStorage3D(i.TEXTURE_3D,Xe,Ae,ae.width,ae.height,ae.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Ye,Fe,ae.data)):t.texImage3D(i.TEXTURE_3D,0,Ae,ae.width,ae.height,ae.depth,0,Ye,Fe,ae.data);else if(_.isFramebufferTexture){if(ft)if(tt)t.texStorage2D(i.TEXTURE_2D,Xe,Ae,ae.width,ae.height);else{let ce=ae.width,I=ae.height;for(let me=0;me<Xe;me++)t.texImage2D(i.TEXTURE_2D,me,Ae,ce,I,0,Ye,Fe,null),ce>>=1,I>>=1}}else if(Ge.length>0&&je){tt&&ft&&t.texStorage2D(i.TEXTURE_2D,Xe,Ae,Ge[0].width,Ge[0].height);for(let ce=0,I=Ge.length;ce<I;ce++)Se=Ge[ce],tt?t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Ye,Fe,Se):t.texImage2D(i.TEXTURE_2D,ce,Ae,Ye,Fe,Se);_.generateMipmaps=!1}else tt?(ft&&t.texStorage2D(i.TEXTURE_2D,Xe,Ae,ae.width,ae.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ye,Fe,ae)):t.texImage2D(i.TEXTURE_2D,0,Ae,Ye,Fe,ae);w(_,je)&&x(j),pe.__version=ie.version,_.onUpdate&&_.onUpdate(_)}v.__version=_.version}function xe(v,_,U){if(_.image.length!==6)return;let j=re(v,_),ee=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,v.__webglTexture,i.TEXTURE0+U);let ie=n.get(ee);if(ee.version!==ie.__version||j===!0){t.activeTexture(i.TEXTURE0+U);let pe=nt.getPrimaries(nt.workingColorSpace),oe=_.colorSpace===en?null:nt.getPrimaries(_.colorSpace),be=_.colorSpace===en||pe===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Pe=_.isCompressedTexture||_.image[0].isCompressedTexture,Ve=_.image[0]&&_.image[0].isDataTexture,ae=[];for(let ce=0;ce<6;ce++)!Pe&&!Ve?ae[ce]=y(_.image[ce],!1,!0,s.maxCubemapSize):ae[ce]=Ve?_.image[ce].image:_.image[ce],ae[ce]=H(_,ae[ce]);let je=ae[0],Ye=m(je)||a,Fe=r.convert(_.format,_.colorSpace),Ae=r.convert(_.type),Se=T(_.internalFormat,Fe,Ae,_.colorSpace),Ge=a&&_.isVideoTexture!==!0,tt=ie.__version===void 0||j===!0,ft=N(_,je,Ye);q(i.TEXTURE_CUBE_MAP,_,Ye);let Xe;if(Pe){Ge&&tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ft,Se,je.width,je.height);for(let ce=0;ce<6;ce++){Xe=ae[ce].mipmaps;for(let I=0;I<Xe.length;I++){let me=Xe[I];_.format!==hn?Fe!==null?Ge?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I,0,0,me.width,me.height,Fe,me.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I,Se,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I,0,0,me.width,me.height,Fe,Ae,me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I,Se,me.width,me.height,0,Fe,Ae,me.data)}}}else{Xe=_.mipmaps,Ge&&tt&&(Xe.length>0&&ft++,t.texStorage2D(i.TEXTURE_CUBE_MAP,ft,Se,ae[0].width,ae[0].height));for(let ce=0;ce<6;ce++)if(Ve){Ge?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ae[ce].width,ae[ce].height,Fe,Ae,ae[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Se,ae[ce].width,ae[ce].height,0,Fe,Ae,ae[ce].data);for(let I=0;I<Xe.length;I++){let ge=Xe[I].image[ce].image;Ge?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I+1,0,0,ge.width,ge.height,Fe,Ae,ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I+1,Se,ge.width,ge.height,0,Fe,Ae,ge.data)}}else{Ge?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Fe,Ae,ae[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Se,Fe,Ae,ae[ce]);for(let I=0;I<Xe.length;I++){let me=Xe[I];Ge?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I+1,0,0,Fe,Ae,me.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I+1,Se,Fe,Ae,me.image[ce])}}}w(_,Ye)&&x(i.TEXTURE_CUBE_MAP),ie.__version=ee.version,_.onUpdate&&_.onUpdate(_)}v.__version=_.version}function _e(v,_,U,j,ee,ie){let pe=r.convert(U.format,U.colorSpace),oe=r.convert(U.type),be=T(U.internalFormat,pe,oe,U.colorSpace);if(!n.get(_).__hasExternalTextures){let Ve=Math.max(1,_.width>>ie),ae=Math.max(1,_.height>>ie);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,ie,be,Ve,ae,_.depth,0,pe,oe,null):t.texImage2D(ee,ie,be,Ve,ae,0,pe,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,v),P(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,ee,n.get(U).__webglTexture,0,A(_)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,ee,n.get(U).__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(v,_,U){if(i.bindRenderbuffer(i.RENDERBUFFER,v),_.depthBuffer&&!_.stencilBuffer){let j=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(U||P(_)){let ee=_.depthTexture;ee&&ee.isDepthTexture&&(ee.type===kn?j=i.DEPTH_COMPONENT32F:ee.type===zn&&(j=i.DEPTH_COMPONENT24));let ie=A(_);P(_)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,j,_.width,_.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,j,_.width,_.height)}else i.renderbufferStorage(i.RENDERBUFFER,j,_.width,_.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,v)}else if(_.depthBuffer&&_.stencilBuffer){let j=A(_);U&&P(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,j,i.DEPTH24_STENCIL8,_.width,_.height):P(_)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j,i.DEPTH24_STENCIL8,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,v)}else{let j=_.isWebGLMultipleRenderTargets===!0?_.texture:[_.texture];for(let ee=0;ee<j.length;ee++){let ie=j[ee],pe=r.convert(ie.format,ie.colorSpace),oe=r.convert(ie.type),be=T(ie.internalFormat,pe,oe,ie.colorSpace),Pe=A(_);U&&P(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,be,_.width,_.height):P(_)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe,be,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,be,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(v,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,v),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(_.depthTexture).__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),$(_.depthTexture,0);let j=n.get(_.depthTexture).__webglTexture,ee=A(_);if(_.depthTexture.format===si)P(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(_.depthTexture.format===$i)P(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Me(v){let _=n.get(v),U=v.isWebGLCubeRenderTarget===!0;if(v.depthTexture&&!_.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");Re(_.__webglFramebuffer,v)}else if(U){_.__webglDepthbuffer=[];for(let j=0;j<6;j++)t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[j]),_.__webglDepthbuffer[j]=i.createRenderbuffer(),Ee(_.__webglDepthbuffer[j],v,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer=i.createRenderbuffer(),Ee(_.__webglDepthbuffer,v,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(v,_,U){let j=n.get(v);_!==void 0&&_e(j.__webglFramebuffer,v,v.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Me(v)}function C(v){let _=v.texture,U=n.get(v),j=n.get(_);v.addEventListener("dispose",z),v.isWebGLMultipleRenderTargets!==!0&&(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=_.version,o.memory.textures++);let ee=v.isWebGLCubeRenderTarget===!0,ie=v.isWebGLMultipleRenderTargets===!0,pe=m(v)||a;if(ee){U.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(a&&_.mipmaps&&_.mipmaps.length>0){U.__webglFramebuffer[oe]=[];for(let be=0;be<_.mipmaps.length;be++)U.__webglFramebuffer[oe][be]=i.createFramebuffer()}else U.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(a&&_.mipmaps&&_.mipmaps.length>0){U.__webglFramebuffer=[];for(let oe=0;oe<_.mipmaps.length;oe++)U.__webglFramebuffer[oe]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(ie)if(s.drawBuffers){let oe=v.texture;for(let be=0,Pe=oe.length;be<Pe;be++){let Ve=n.get(oe[be]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&v.samples>0&&P(v)===!1){let oe=ie?_:[_];U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let be=0;be<oe.length;be++){let Pe=oe[be];U.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[be]);let Ve=r.convert(Pe.format,Pe.colorSpace),ae=r.convert(Pe.type),je=T(Pe.internalFormat,Ve,ae,Pe.colorSpace,v.isXRRenderTarget===!0),Ye=A(v);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye,je,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,U.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),v.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),Ee(U.__webglDepthRenderbuffer,v,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),q(i.TEXTURE_CUBE_MAP,_,pe);for(let oe=0;oe<6;oe++)if(a&&_.mipmaps&&_.mipmaps.length>0)for(let be=0;be<_.mipmaps.length;be++)_e(U.__webglFramebuffer[oe][be],v,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be);else _e(U.__webglFramebuffer[oe],v,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);w(_,pe)&&x(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ie){let oe=v.texture;for(let be=0,Pe=oe.length;be<Pe;be++){let Ve=oe[be],ae=n.get(Ve);t.bindTexture(i.TEXTURE_2D,ae.__webglTexture),q(i.TEXTURE_2D,Ve,pe),_e(U.__webglFramebuffer,v,Ve,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,0),w(Ve,pe)&&x(i.TEXTURE_2D)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(a?oe=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(oe,j.__webglTexture),q(oe,_,pe),a&&_.mipmaps&&_.mipmaps.length>0)for(let be=0;be<_.mipmaps.length;be++)_e(U.__webglFramebuffer[be],v,_,i.COLOR_ATTACHMENT0,oe,be);else _e(U.__webglFramebuffer,v,_,i.COLOR_ATTACHMENT0,oe,0);w(_,pe)&&x(oe),t.unbindTexture()}v.depthBuffer&&Me(v)}function le(v){let _=m(v)||a,U=v.isWebGLMultipleRenderTargets===!0?v.texture:[v.texture];for(let j=0,ee=U.length;j<ee;j++){let ie=U[j];if(w(ie,_)){let pe=v.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,oe=n.get(ie).__webglTexture;t.bindTexture(pe,oe),x(pe),t.unbindTexture()}}}function K(v){if(a&&v.samples>0&&P(v)===!1){let _=v.isWebGLMultipleRenderTargets?v.texture:[v.texture],U=v.width,j=v.height,ee=i.COLOR_BUFFER_BIT,ie=[],pe=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=n.get(v),be=v.isWebGLMultipleRenderTargets===!0;if(be)for(let Pe=0;Pe<_.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let Pe=0;Pe<_.length;Pe++){ie.push(i.COLOR_ATTACHMENT0+Pe),v.depthBuffer&&ie.push(pe);let Ve=oe.__ignoreDepthValues!==void 0?oe.__ignoreDepthValues:!1;if(Ve===!1&&(v.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),v.stencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),be&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,oe.__webglColorRenderbuffer[Pe]),Ve===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[pe]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[pe])),be){let ae=n.get(_[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,U,j,0,0,U,j,ee,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ie)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let Pe=0;Pe<_.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,oe.__webglColorRenderbuffer[Pe]);let Ve=n.get(_[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,Ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}}function A(v){return Math.min(s.maxSamples,v.samples)}function P(v){let _=n.get(v);return a&&v.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function V(v){let _=o.render.frame;h.get(v)!==_&&(h.set(v,_),v.update())}function H(v,_){let U=v.colorSpace,j=v.format,ee=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||v.format===lo||U!==Cn&&U!==en&&(nt.getTransfer(U)===ot?a===!1?e.has("EXT_sRGB")===!0&&j===hn?(v.format=lo,v.minFilter=Qt,v.generateMipmaps=!1):_=Tr.sRGBToLinear(_):(j!==hn||ee!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),_}this.allocateTextureUnit=L,this.resetTextureUnits=ne,this.setTexture2D=$,this.setTexture2DArray=Q,this.setTexture3D=J,this.setTextureCube=Z,this.rebindTextures=Ce,this.setupRenderTarget=C,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=P}function v0(i,e,t){let n=t.isWebGL2;function s(r,o=en){let a,l=nt.getTransfer(o);if(r===Gn)return i.UNSIGNED_BYTE;if(r===hh)return i.UNSIGNED_SHORT_4_4_4_4;if(r===uh)return i.UNSIGNED_SHORT_5_5_5_1;if(r===dd)return i.BYTE;if(r===fd)return i.SHORT;if(r===Jo)return i.UNSIGNED_SHORT;if(r===ch)return i.INT;if(r===zn)return i.UNSIGNED_INT;if(r===kn)return i.FLOAT;if(r===gs)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===pd)return i.ALPHA;if(r===hn)return i.RGBA;if(r===md)return i.LUMINANCE;if(r===gd)return i.LUMINANCE_ALPHA;if(r===si)return i.DEPTH_COMPONENT;if(r===$i)return i.DEPTH_STENCIL;if(r===lo)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===_d)return i.RED;if(r===dh)return i.RED_INTEGER;if(r===xd)return i.RG;if(r===fh)return i.RG_INTEGER;if(r===ph)return i.RGBA_INTEGER;if(r===ba||r===Ma||r===Sa||r===Ea)if(l===ot)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===ba)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ma)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Sa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ea)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===ba)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ma)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Sa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ea)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Dl||r===Nl||r===Ul||r===Ol)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Dl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Nl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ul)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ol)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===mh)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Fl||r===Bl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Fl)return l===ot?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Bl)return l===ot?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===zl||r===kl||r===Vl||r===Hl||r===Gl||r===Wl||r===$l||r===Xl||r===ql||r===Zl||r===Yl||r===Kl||r===Jl||r===jl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===zl)return l===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===kl)return l===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Vl)return l===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Hl)return l===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Gl)return l===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Wl)return l===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===$l)return l===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Xl)return l===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ql)return l===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Zl)return l===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Yl)return l===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Kl)return l===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Jl)return l===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===jl)return l===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===wa||r===Ql||r===ec)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===wa)return l===ot?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ql)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ec)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===yd||r===tc||r===nc||r===ic)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===wa)return a.COMPRESSED_RED_RGTC1_EXT;if(r===tc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===nc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ic)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ii?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Eo=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Bi=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},b0={type:"move"},us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),u=this._getHandJoint(c,y);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(b0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wo=class extends $n{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,g=null,y=t.getContextAttributes(),m=null,u=null,w=[],x=[],T=new fe,N=null,R=new Ft;R.layers.enable(1),R.viewport=new Tt;let E=new Ft;E.layers.enable(2),E.viewport=new Tt;let z=[R,E],b=new Eo;b.layers.enable(1),b.layers.enable(2);let M=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let re=w[q];return re===void 0&&(re=new us,w[q]=re),re.getTargetRaySpace()},this.getControllerGrip=function(q){let re=w[q];return re===void 0&&(re=new us,w[q]=re),re.getGripSpace()},this.getHand=function(q){let re=w[q];return re===void 0&&(re=new us,w[q]=re),re.getHandSpace()};function Y(q){let re=x.indexOf(q.inputSource);if(re===-1)return;let de=w[re];de!==void 0&&(de.update(q.inputSource,q.frame,c||o),de.dispatchEvent({type:q.type,data:q.inputSource}))}function ne(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",ne),s.removeEventListener("inputsourceschange",L);for(let q=0;q<w.length;q++){let re=x[q];re!==null&&(x[q]=null,w[q].disconnect(re))}M=null,B=null,e.setRenderTarget(m),p=null,f=null,d=null,s=null,u=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(N),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",ne),s.addEventListener("inputsourceschange",L),y.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(T),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let re={antialias:s.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),u=new Pn(p.framebufferWidth,p.framebufferHeight,{format:hn,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let re=null,de=null,xe=null;y.depth&&(xe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=y.stencil?$i:si,de=y.stencil?ii:zn);let _e={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(_e),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),u=new Pn(f.textureWidth,f.textureHeight,{format:hn,type:Gn,depthTexture:new Fr(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0});let Ee=e.properties.get(u);Ee.__ignoreDepthValues=f.ignoreDepthValues}u.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ue.setContext(s),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function L(q){for(let re=0;re<q.removed.length;re++){let de=q.removed[re],xe=x.indexOf(de);xe>=0&&(x[xe]=null,w[xe].disconnect(de))}for(let re=0;re<q.added.length;re++){let de=q.added[re],xe=x.indexOf(de);if(xe===-1){for(let Ee=0;Ee<w.length;Ee++)if(Ee>=x.length){x.push(de),xe=Ee;break}else if(x[Ee]===null){x[Ee]=de,xe=Ee;break}if(xe===-1)break}let _e=w[xe];_e&&_e.connect(de)}}let k=new D,$=new D;function Q(q,re,de){k.setFromMatrixPosition(re.matrixWorld),$.setFromMatrixPosition(de.matrixWorld);let xe=k.distanceTo($),_e=re.projectionMatrix.elements,Ee=de.projectionMatrix.elements,Re=_e[14]/(_e[10]-1),Me=_e[14]/(_e[10]+1),Ce=(_e[9]+1)/_e[5],C=(_e[9]-1)/_e[5],le=(_e[8]-1)/_e[0],K=(Ee[8]+1)/Ee[0],A=Re*le,P=Re*K,V=xe/(-le+K),H=V*-le;re.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(H),q.translateZ(V),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert();let v=Re+V,_=Me+V,U=A-H,j=P+(xe-H),ee=Ce*Me/_*v,ie=C*Me/_*v;q.projectionMatrix.makePerspective(U,j,ee,ie,v,_),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}function J(q,re){re===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(re.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;b.near=E.near=R.near=q.near,b.far=E.far=R.far=q.far,(M!==b.near||B!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),M=b.near,B=b.far);let re=q.parent,de=b.cameras;J(b,re);for(let xe=0;xe<de.length;xe++)J(de[xe],re);de.length===2?Q(b,R,E):b.projectionMatrix.copy(R.projectionMatrix),Z(q,b,re)};function Z(q,re,de){de===null?q.matrix.copy(re.matrixWorld):(q.matrix.copy(de.matrixWorld),q.matrix.invert(),q.matrix.multiply(re.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(re.projectionMatrix),q.projectionMatrixInverse.copy(re.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=co*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)};let te=null;function se(q,re){if(h=re.getViewerPose(c||o),g=re,h!==null){let de=h.views;p!==null&&(e.setRenderTargetFramebuffer(u,p.framebuffer),e.setRenderTarget(u));let xe=!1;de.length!==b.cameras.length&&(b.cameras.length=0,xe=!0);for(let _e=0;_e<de.length;_e++){let Ee=de[_e],Re=null;if(p!==null)Re=p.getViewport(Ee);else{let Ce=d.getViewSubImage(f,Ee);Re=Ce.viewport,_e===0&&(e.setRenderTargetTextures(u,Ce.colorTexture,f.ignoreDepthValues?void 0:Ce.depthStencilTexture),e.setRenderTarget(u))}let Me=z[_e];Me===void 0&&(Me=new Ft,Me.layers.enable(_e),Me.viewport=new Tt,z[_e]=Me),Me.matrix.fromArray(Ee.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(Ee.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(Re.x,Re.y,Re.width,Re.height),_e===0&&(b.matrix.copy(Me.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),xe===!0&&b.cameras.push(Me)}}for(let de=0;de<w.length;de++){let xe=x[de],_e=w[de];xe!==null&&_e!==void 0&&_e.update(xe,re,c||o)}te&&te(q,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}let ue=new Sh;ue.setAnimationLoop(se),this.setAnimationLoop=function(q){te=q},this.dispose=function(){}}};function M0(i,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Mh(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,w,x,T){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,T)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),y(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,w,x):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Gt&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Gt&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let w=e.get(u).envMap;if(w&&(m.envMap.value=w,m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap){m.lightMap.value=u.lightMap;let x=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=u.lightMapIntensity*x,t(u.lightMap,m.lightMapTransform)}u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,w,x){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*w,m.scale.value=x*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),e.get(u).envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,w){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Gt&&m.clearcoatNormalScale.value.negate())),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function y(m,u){let w=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function S0(i,e,t,n){let s={},r={},o=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(w,x){let T=x.program;n.uniformBlockBinding(w,T)}function c(w,x){let T=s[w.id];T===void 0&&(g(w),T=h(w),s[w.id]=T,w.addEventListener("dispose",m));let N=x.program;n.updateUBOMapping(w,N);let R=e.render.frame;r[w.id]!==R&&(f(w),r[w.id]=R)}function h(w){let x=d();w.__bindingPointIndex=x;let T=i.createBuffer(),N=w.__size,R=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,N,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,T),T}function d(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let x=s[w.id],T=w.uniforms,N=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let R=0,E=T.length;R<E;R++){let z=Array.isArray(T[R])?T[R]:[T[R]];for(let b=0,M=z.length;b<M;b++){let B=z[b];if(p(B,R,b,N)===!0){let Y=B.__offset,ne=Array.isArray(B.value)?B.value:[B.value],L=0;for(let k=0;k<ne.length;k++){let $=ne[k],Q=y($);typeof $=="number"||typeof $=="boolean"?(B.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,Y+L,B.__data)):$.isMatrix3?(B.__data[0]=$.elements[0],B.__data[1]=$.elements[1],B.__data[2]=$.elements[2],B.__data[3]=0,B.__data[4]=$.elements[3],B.__data[5]=$.elements[4],B.__data[6]=$.elements[5],B.__data[7]=0,B.__data[8]=$.elements[6],B.__data[9]=$.elements[7],B.__data[10]=$.elements[8],B.__data[11]=0):($.toArray(B.__data,L),L+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,B.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,x,T,N){let R=w.value,E=x+"_"+T;if(N[E]===void 0)return typeof R=="number"||typeof R=="boolean"?N[E]=R:N[E]=R.clone(),!0;{let z=N[E];if(typeof R=="number"||typeof R=="boolean"){if(z!==R)return N[E]=R,!0}else if(z.equals(R)===!1)return z.copy(R),!0}return!1}function g(w){let x=w.uniforms,T=0,N=16;for(let E=0,z=x.length;E<z;E++){let b=Array.isArray(x[E])?x[E]:[x[E]];for(let M=0,B=b.length;M<B;M++){let Y=b[M],ne=Array.isArray(Y.value)?Y.value:[Y.value];for(let L=0,k=ne.length;L<k;L++){let $=ne[L],Q=y($),J=T%N;J!==0&&N-J<Q.boundary&&(T+=N-J),Y.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=T,T+=Q.storage}}}let R=T%N;return R>0&&(T+=N-R),w.__size=T,w.__cache={},this}function y(w){let x={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(x.boundary=4,x.storage=4):w.isVector2?(x.boundary=8,x.storage=8):w.isVector3||w.isColor?(x.boundary=16,x.storage=12):w.isVector4?(x.boundary=16,x.storage=16):w.isMatrix3?(x.boundary=48,x.storage=48):w.isMatrix4?(x.boundary=64,x.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),x}function m(w){let x=w.target;x.removeEventListener("dispose",m);let T=o.indexOf(x.__bindingPointIndex);o.splice(T,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function u(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}var bs=class{constructor(e={}){let{canvas:t=Ld(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let p=new Uint32Array(4),g=new Int32Array(4),y=null,m=null,u=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=yt,this._useLegacyLights=!1,this.toneMapping=Hn,this.toneMappingExposure=1;let x=this,T=!1,N=0,R=0,E=null,z=-1,b=null,M=new Tt,B=new Tt,Y=null,ne=new Be(0),L=0,k=t.width,$=t.height,Q=1,J=null,Z=null,te=new Tt(0,0,k,$),se=new Tt(0,0,k,$),ue=!1,q=new ys,re=!1,de=!1,xe=null,_e=new lt,Ee=new fe,Re=new D,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ce(){return E===null?Q:1}let C=n;function le(S,O){for(let W=0;W<S.length;W++){let X=S[W],G=t.getContext(X,O);if(G!==null)return G}return null}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Yo}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",I,!1),t.addEventListener("webglcontextcreationerror",me,!1),C===null){let O=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&O.shift(),C=le(O,S),C===null)throw le(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&C instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),C.getShaderPrecisionFormat===void 0&&(C.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let K,A,P,V,H,v,_,U,j,ee,ie,pe,oe,be,Pe,Ve,ae,je,Ye,Fe,Ae,Se,Ge,tt;function ft(){K=new Hm(C),A=new Om(C,K,e),K.init(A),Se=new v0(C,K,A),P=new x0(C,K,A),V=new $m(C),H=new a0,v=new y0(C,K,P,H,A,Se,V),_=new Bm(x),U=new Vm(x),j=new jd(C,A),Ge=new Nm(C,K,j,A),ee=new Gm(C,j,V,Ge),ie=new Ym(C,ee,j,V),Ye=new Zm(C,A,v),Ve=new Fm(H),pe=new r0(x,_,U,K,A,Ge,Ve),oe=new M0(x,H),be=new l0,Pe=new p0(K,A),je=new Dm(x,_,U,P,ie,f,l),ae=new _0(x,ie,A),tt=new S0(C,V,A,P),Fe=new Um(C,K,V,A),Ae=new Wm(C,K,V,A),V.programs=pe.programs,x.capabilities=A,x.extensions=K,x.properties=H,x.renderLists=be,x.shadowMap=ae,x.state=P,x.info=V}ft();let Xe=new wo(x,C);this.xr=Xe,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let S=K.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=K.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(S){S!==void 0&&(Q=S,this.setSize(k,$,!1))},this.getSize=function(S){return S.set(k,$)},this.setSize=function(S,O,W=!0){if(Xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=S,$=O,t.width=Math.floor(S*Q),t.height=Math.floor(O*Q),W===!0&&(t.style.width=S+"px",t.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(k*Q,$*Q).floor()},this.setDrawingBufferSize=function(S,O,W){k=S,$=O,Q=W,t.width=Math.floor(S*W),t.height=Math.floor(O*W),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(M)},this.getViewport=function(S){return S.copy(te)},this.setViewport=function(S,O,W,X){S.isVector4?te.set(S.x,S.y,S.z,S.w):te.set(S,O,W,X),P.viewport(M.copy(te).multiplyScalar(Q).floor())},this.getScissor=function(S){return S.copy(se)},this.setScissor=function(S,O,W,X){S.isVector4?se.set(S.x,S.y,S.z,S.w):se.set(S,O,W,X),P.scissor(B.copy(se).multiplyScalar(Q).floor())},this.getScissorTest=function(){return ue},this.setScissorTest=function(S){P.setScissorTest(ue=S)},this.setOpaqueSort=function(S){J=S},this.setTransparentSort=function(S){Z=S},this.getClearColor=function(S){return S.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor.apply(je,arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha.apply(je,arguments)},this.clear=function(S=!0,O=!0,W=!0){let X=0;if(S){let G=!1;if(E!==null){let ye=E.texture.format;G=ye===ph||ye===fh||ye===dh}if(G){let ye=E.texture.type,we=ye===Gn||ye===zn||ye===Jo||ye===ii||ye===hh||ye===uh,De=je.getClearColor(),Oe=je.getClearAlpha(),$e=De.r,ze=De.g,He=De.b;we?(p[0]=$e,p[1]=ze,p[2]=He,p[3]=Oe,C.clearBufferuiv(C.COLOR,0,p)):(g[0]=$e,g[1]=ze,g[2]=He,g[3]=Oe,C.clearBufferiv(C.COLOR,0,g))}else X|=C.COLOR_BUFFER_BIT}O&&(X|=C.DEPTH_BUFFER_BIT),W&&(X|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",I,!1),t.removeEventListener("webglcontextcreationerror",me,!1),be.dispose(),Pe.dispose(),H.dispose(),_.dispose(),U.dispose(),ie.dispose(),Ge.dispose(),tt.dispose(),pe.dispose(),Xe.dispose(),Xe.removeEventListener("sessionstart",Dt),Xe.removeEventListener("sessionend",at),xe&&(xe.dispose(),xe=null),Nt.stop()};function ce(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function I(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let S=V.autoReset,O=ae.enabled,W=ae.autoUpdate,X=ae.needsUpdate,G=ae.type;ft(),V.autoReset=S,ae.enabled=O,ae.autoUpdate=W,ae.needsUpdate=X,ae.type=G}function me(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ge(S){let O=S.target;O.removeEventListener("dispose",ge),Ue(O)}function Ue(S){Le(S),H.remove(S)}function Le(S){let O=H.get(S).programs;O!==void 0&&(O.forEach(function(W){pe.releaseProgram(W)}),S.isShaderMaterial&&pe.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,W,X,G,ye){O===null&&(O=Me);let we=G.isMesh&&G.matrixWorld.determinant()<0,De=Su(S,O,W,X,G);P.setMaterial(X,we);let Oe=W.index,$e=1;if(X.wireframe===!0){if(Oe=ee.getWireframeAttribute(W),Oe===void 0)return;$e=2}let ze=W.drawRange,He=W.attributes.position,gt=ze.start*$e,Xt=(ze.start+ze.count)*$e;ye!==null&&(gt=Math.max(gt,ye.start*$e),Xt=Math.min(Xt,(ye.start+ye.count)*$e)),Oe!==null?(gt=Math.max(gt,0),Xt=Math.min(Xt,Oe.count)):He!=null&&(gt=Math.max(gt,0),Xt=Math.min(Xt,He.count));let St=Xt-gt;if(St<0||St===1/0)return;Ge.setup(G,X,De,W,Oe);let vn,ht=Fe;if(Oe!==null&&(vn=j.get(Oe),ht=Ae,ht.setIndex(vn)),G.isMesh)X.wireframe===!0?(P.setLineWidth(X.wireframeLinewidth*Ce()),ht.setMode(C.LINES)):ht.setMode(C.TRIANGLES);else if(G.isLine){let qe=X.linewidth;qe===void 0&&(qe=1),P.setLineWidth(qe*Ce()),G.isLineSegments?ht.setMode(C.LINES):G.isLineLoop?ht.setMode(C.LINE_LOOP):ht.setMode(C.LINE_STRIP)}else G.isPoints?ht.setMode(C.POINTS):G.isSprite&&ht.setMode(C.TRIANGLES);if(G.isBatchedMesh)ht.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)ht.renderInstances(gt,St,G.count);else if(W.isInstancedBufferGeometry){let qe=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,da=Math.min(W.instanceCount,qe);ht.renderInstances(gt,St,da)}else ht.render(gt,St)};function st(S,O,W){S.transparent===!0&&S.side===ln&&S.forceSinglePass===!1?(S.side=Gt,S.needsUpdate=!0,zs(S,O,W),S.side=Wn,S.needsUpdate=!0,zs(S,O,W),S.side=ln):zs(S,O,W)}this.compile=function(S,O,W=null){W===null&&(W=S),m=Pe.get(W),m.init(),w.push(m),W.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),S!==W&&S.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights(x._useLegacyLights);let X=new Set;return S.traverse(function(G){let ye=G.material;if(ye)if(Array.isArray(ye))for(let we=0;we<ye.length;we++){let De=ye[we];st(De,W,G),X.add(De)}else st(ye,W,G),X.add(ye)}),w.pop(),m=null,X},this.compileAsync=function(S,O,W=null){let X=this.compile(S,O,W);return new Promise(G=>{function ye(){if(X.forEach(function(we){H.get(we).currentProgram.isReady()&&X.delete(we)}),X.size===0){G(S);return}setTimeout(ye,10)}K.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let rt=null;function Mt(S){rt&&rt(S)}function Dt(){Nt.stop()}function at(){Nt.start()}let Nt=new Sh;Nt.setAnimationLoop(Mt),typeof self<"u"&&Nt.setContext(self),this.setAnimationLoop=function(S){rt=S,Xe.setAnimationLoop(S),S===null?Nt.stop():Nt.start()},Xe.addEventListener("sessionstart",Dt),Xe.addEventListener("sessionend",at),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Xe.enabled===!0&&Xe.isPresenting===!0&&(Xe.cameraAutoUpdate===!0&&Xe.updateCamera(O),O=Xe.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,O,E),m=Pe.get(S,w.length),m.init(),w.push(m),_e.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),q.setFromProjectionMatrix(_e),de=this.localClippingEnabled,re=Ve.init(this.clippingPlanes,de),y=be.get(S,u.length),y.init(),u.push(y),gn(S,O,0,x.sortObjects),y.finish(),x.sortObjects===!0&&y.sort(J,Z),this.info.render.frame++,re===!0&&Ve.beginShadows();let W=m.state.shadowsArray;if(ae.render(W,S,O),re===!0&&Ve.endShadows(),this.info.autoReset===!0&&this.info.reset(),je.render(y,S),m.setupLights(x._useLegacyLights),O.isArrayCamera){let X=O.cameras;for(let G=0,ye=X.length;G<ye;G++){let we=X[G];gl(y,S,we,we.viewport)}}else gl(y,S,O);E!==null&&(v.updateMultisampleRenderTarget(E),v.updateRenderTargetMipmap(E)),S.isScene===!0&&S.onAfterRender(x,S,O),Ge.resetDefaultState(),z=-1,b=null,w.pop(),w.length>0?m=w[w.length-1]:m=null,u.pop(),u.length>0?y=u[u.length-1]:y=null};function gn(S,O,W,X){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||q.intersectsSprite(S)){X&&Re.setFromMatrixPosition(S.matrixWorld).applyMatrix4(_e);let we=ie.update(S),De=S.material;De.visible&&y.push(S,we,De,W,Re.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||q.intersectsObject(S))){let we=ie.update(S),De=S.material;if(X&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Re.copy(S.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Re.copy(we.boundingSphere.center)),Re.applyMatrix4(S.matrixWorld).applyMatrix4(_e)),Array.isArray(De)){let Oe=we.groups;for(let $e=0,ze=Oe.length;$e<ze;$e++){let He=Oe[$e],gt=De[He.materialIndex];gt&&gt.visible&&y.push(S,we,gt,W,Re.z,He)}}else De.visible&&y.push(S,we,De,W,Re.z,null)}}let ye=S.children;for(let we=0,De=ye.length;we<De;we++)gn(ye[we],O,W,X)}function gl(S,O,W,X){let G=S.opaque,ye=S.transmissive,we=S.transparent;m.setupLightsView(W),re===!0&&Ve.setGlobalState(x.clippingPlanes,W),ye.length>0&&Mu(G,ye,O,W),X&&P.viewport(M.copy(X)),G.length>0&&Bs(G,O,W),ye.length>0&&Bs(ye,O,W),we.length>0&&Bs(we,O,W),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function Mu(S,O,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;let ye=A.isWebGL2;xe===null&&(xe=new Pn(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")?gs:Gn,minFilter:ms,samples:ye?4:0})),x.getDrawingBufferSize(Ee),ye?xe.setSize(Ee.x,Ee.y):xe.setSize(ho(Ee.x),ho(Ee.y));let we=x.getRenderTarget();x.setRenderTarget(xe),x.getClearColor(ne),L=x.getClearAlpha(),L<1&&x.setClearColor(16777215,.5),x.clear();let De=x.toneMapping;x.toneMapping=Hn,Bs(S,W,X),v.updateMultisampleRenderTarget(xe),v.updateRenderTargetMipmap(xe);let Oe=!1;for(let $e=0,ze=O.length;$e<ze;$e++){let He=O[$e],gt=He.object,Xt=He.geometry,St=He.material,vn=He.group;if(St.side===ln&&gt.layers.test(X.layers)){let ht=St.side;St.side=Gt,St.needsUpdate=!0,_l(gt,W,X,Xt,St,vn),St.side=ht,St.needsUpdate=!0,Oe=!0}}Oe===!0&&(v.updateMultisampleRenderTarget(xe),v.updateRenderTargetMipmap(xe)),x.setRenderTarget(we),x.setClearColor(ne,L),x.toneMapping=De}function Bs(S,O,W){let X=O.isScene===!0?O.overrideMaterial:null;for(let G=0,ye=S.length;G<ye;G++){let we=S[G],De=we.object,Oe=we.geometry,$e=X===null?we.material:X,ze=we.group;De.layers.test(W.layers)&&_l(De,O,W,Oe,$e,ze)}}function _l(S,O,W,X,G,ye){S.onBeforeRender(x,O,W,X,G,ye),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(x,O,W,X,S,ye),G.transparent===!0&&G.side===ln&&G.forceSinglePass===!1?(G.side=Gt,G.needsUpdate=!0,x.renderBufferDirect(W,O,X,G,S,ye),G.side=Wn,G.needsUpdate=!0,x.renderBufferDirect(W,O,X,G,S,ye),G.side=ln):x.renderBufferDirect(W,O,X,G,S,ye),S.onAfterRender(x,O,W,X,G,ye)}function zs(S,O,W){O.isScene!==!0&&(O=Me);let X=H.get(S),G=m.state.lights,ye=m.state.shadowsArray,we=G.state.version,De=pe.getParameters(S,G.state,ye,O,W),Oe=pe.getProgramCacheKey(De),$e=X.programs;X.environment=S.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(S.isMeshStandardMaterial?U:_).get(S.envMap||X.environment),$e===void 0&&(S.addEventListener("dispose",ge),$e=new Map,X.programs=$e);let ze=$e.get(Oe);if(ze!==void 0){if(X.currentProgram===ze&&X.lightsStateVersion===we)return yl(S,De),ze}else De.uniforms=pe.getUniforms(S),S.onBuild(W,De,x),S.onBeforeCompile(De,x),ze=pe.acquireProgram(De,Oe),$e.set(Oe,ze),X.uniforms=De.uniforms;let He=X.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(He.clippingPlanes=Ve.uniform),yl(S,De),X.needsLights=wu(S),X.lightsStateVersion=we,X.needsLights&&(He.ambientLightColor.value=G.state.ambient,He.lightProbe.value=G.state.probe,He.directionalLights.value=G.state.directional,He.directionalLightShadows.value=G.state.directionalShadow,He.spotLights.value=G.state.spot,He.spotLightShadows.value=G.state.spotShadow,He.rectAreaLights.value=G.state.rectArea,He.ltc_1.value=G.state.rectAreaLTC1,He.ltc_2.value=G.state.rectAreaLTC2,He.pointLights.value=G.state.point,He.pointLightShadows.value=G.state.pointShadow,He.hemisphereLights.value=G.state.hemi,He.directionalShadowMap.value=G.state.directionalShadowMap,He.directionalShadowMatrix.value=G.state.directionalShadowMatrix,He.spotShadowMap.value=G.state.spotShadowMap,He.spotLightMatrix.value=G.state.spotLightMatrix,He.spotLightMap.value=G.state.spotLightMap,He.pointShadowMap.value=G.state.pointShadowMap,He.pointShadowMatrix.value=G.state.pointShadowMatrix),X.currentProgram=ze,X.uniformsList=null,ze}function xl(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=Hi.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function yl(S,O){let W=H.get(S);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function Su(S,O,W,X,G){O.isScene!==!0&&(O=Me),v.resetTextureUnits();let ye=O.fog,we=X.isMeshStandardMaterial?O.environment:null,De=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Cn,Oe=(X.isMeshStandardMaterial?U:_).get(X.envMap||we),$e=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ze=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),He=!!W.morphAttributes.position,gt=!!W.morphAttributes.normal,Xt=!!W.morphAttributes.color,St=Hn;X.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(St=x.toneMapping);let vn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ht=vn!==void 0?vn.length:0,qe=H.get(X),da=m.state.lights;if(re===!0&&(de===!0||S!==b)){let Kt=S===b&&X.id===z;Ve.setState(X,S,Kt)}let pt=!1;X.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==da.state.version||qe.outputColorSpace!==De||G.isBatchedMesh&&qe.batching===!1||!G.isBatchedMesh&&qe.batching===!0||G.isInstancedMesh&&qe.instancing===!1||!G.isInstancedMesh&&qe.instancing===!0||G.isSkinnedMesh&&qe.skinning===!1||!G.isSkinnedMesh&&qe.skinning===!0||G.isInstancedMesh&&qe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&qe.instancingColor===!1&&G.instanceColor!==null||qe.envMap!==Oe||X.fog===!0&&qe.fog!==ye||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Ve.numPlanes||qe.numIntersection!==Ve.numIntersection)||qe.vertexAlphas!==$e||qe.vertexTangents!==ze||qe.morphTargets!==He||qe.morphNormals!==gt||qe.morphColors!==Xt||qe.toneMapping!==St||A.isWebGL2===!0&&qe.morphTargetsCount!==ht)&&(pt=!0):(pt=!0,qe.__version=X.version);let Zn=qe.currentProgram;pt===!0&&(Zn=zs(X,O,G));let vl=!1,Qi=!1,fa=!1,Rt=Zn.getUniforms(),Yn=qe.uniforms;if(P.useProgram(Zn.program)&&(vl=!0,Qi=!0,fa=!0),X.id!==z&&(z=X.id,Qi=!0),vl||b!==S){Rt.setValue(C,"projectionMatrix",S.projectionMatrix),Rt.setValue(C,"viewMatrix",S.matrixWorldInverse);let Kt=Rt.map.cameraPosition;Kt!==void 0&&Kt.setValue(C,Re.setFromMatrixPosition(S.matrixWorld)),A.logarithmicDepthBuffer&&Rt.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Rt.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,Qi=!0,fa=!0)}if(G.isSkinnedMesh){Rt.setOptional(C,G,"bindMatrix"),Rt.setOptional(C,G,"bindMatrixInverse");let Kt=G.skeleton;Kt&&(A.floatVertexTextures?(Kt.boneTexture===null&&Kt.computeBoneTexture(),Rt.setValue(C,"boneTexture",Kt.boneTexture,v)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}G.isBatchedMesh&&(Rt.setOptional(C,G,"batchingTexture"),Rt.setValue(C,"batchingTexture",G._matricesTexture,v));let pa=W.morphAttributes;if((pa.position!==void 0||pa.normal!==void 0||pa.color!==void 0&&A.isWebGL2===!0)&&Ye.update(G,W,Zn),(Qi||qe.receiveShadow!==G.receiveShadow)&&(qe.receiveShadow=G.receiveShadow,Rt.setValue(C,"receiveShadow",G.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Yn.envMap.value=Oe,Yn.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),Qi&&(Rt.setValue(C,"toneMappingExposure",x.toneMappingExposure),qe.needsLights&&Eu(Yn,fa),ye&&X.fog===!0&&oe.refreshFogUniforms(Yn,ye),oe.refreshMaterialUniforms(Yn,X,Q,$,xe),Hi.upload(C,xl(qe),Yn,v)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Hi.upload(C,xl(qe),Yn,v),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Rt.setValue(C,"center",G.center),Rt.setValue(C,"modelViewMatrix",G.modelViewMatrix),Rt.setValue(C,"normalMatrix",G.normalMatrix),Rt.setValue(C,"modelMatrix",G.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Kt=X.uniformsGroups;for(let ma=0,Tu=Kt.length;ma<Tu;ma++)if(A.isWebGL2){let bl=Kt[ma];tt.update(bl,Zn),tt.bind(bl,Zn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Zn}function Eu(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function wu(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(S,O,W){H.get(S.texture).__webglTexture=O,H.get(S.depthTexture).__webglTexture=W;let X=H.get(S);X.__hasExternalTextures=!0,X.__hasExternalTextures&&(X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||K.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,O){let W=H.get(S);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,W=0){E=S,N=O,R=W;let X=!0,G=null,ye=!1,we=!1;if(S){let Oe=H.get(S);Oe.__useDefaultFramebuffer!==void 0?(P.bindFramebuffer(C.FRAMEBUFFER,null),X=!1):Oe.__webglFramebuffer===void 0?v.setupRenderTarget(S):Oe.__hasExternalTextures&&v.rebindTextures(S,H.get(S.texture).__webglTexture,H.get(S.depthTexture).__webglTexture);let $e=S.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(we=!0);let ze=H.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ze[O])?G=ze[O][W]:G=ze[O],ye=!0):A.isWebGL2&&S.samples>0&&v.useMultisampledRTT(S)===!1?G=H.get(S).__webglMultisampledFramebuffer:Array.isArray(ze)?G=ze[W]:G=ze,M.copy(S.viewport),B.copy(S.scissor),Y=S.scissorTest}else M.copy(te).multiplyScalar(Q).floor(),B.copy(se).multiplyScalar(Q).floor(),Y=ue;if(P.bindFramebuffer(C.FRAMEBUFFER,G)&&A.drawBuffers&&X&&P.drawBuffers(S,G),P.viewport(M),P.scissor(B),P.setScissorTest(Y),ye){let Oe=H.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+O,Oe.__webglTexture,W)}else if(we){let Oe=H.get(S.texture),$e=O||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Oe.__webglTexture,W||0,$e)}z=-1},this.readRenderTargetPixels=function(S,O,W,X,G,ye,we){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=H.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&we!==void 0&&(De=De[we]),De){P.bindFramebuffer(C.FRAMEBUFFER,De);try{let Oe=S.texture,$e=Oe.format,ze=Oe.type;if($e!==hn&&Se.convert($e)!==C.getParameter(C.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let He=ze===gs&&(K.has("EXT_color_buffer_half_float")||A.isWebGL2&&K.has("EXT_color_buffer_float"));if(ze!==Gn&&Se.convert(ze)!==C.getParameter(C.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ze===kn&&(A.isWebGL2||K.has("OES_texture_float")||K.has("WEBGL_color_buffer_float")))&&!He){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-X&&W>=0&&W<=S.height-G&&C.readPixels(O,W,X,G,Se.convert($e),Se.convert(ze),ye)}finally{let Oe=E!==null?H.get(E).__webglFramebuffer:null;P.bindFramebuffer(C.FRAMEBUFFER,Oe)}}},this.copyFramebufferToTexture=function(S,O,W=0){let X=Math.pow(2,-W),G=Math.floor(O.image.width*X),ye=Math.floor(O.image.height*X);v.setTexture2D(O,0),C.copyTexSubImage2D(C.TEXTURE_2D,W,0,0,S.x,S.y,G,ye),P.unbindTexture()},this.copyTextureToTexture=function(S,O,W,X=0){let G=O.image.width,ye=O.image.height,we=Se.convert(W.format),De=Se.convert(W.type);v.setTexture2D(W,0),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,W.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,W.unpackAlignment),O.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,X,S.x,S.y,G,ye,we,De,O.image.data):O.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,X,S.x,S.y,O.mipmaps[0].width,O.mipmaps[0].height,we,O.mipmaps[0].data):C.texSubImage2D(C.TEXTURE_2D,X,S.x,S.y,we,De,O.image),X===0&&W.generateMipmaps&&C.generateMipmap(C.TEXTURE_2D),P.unbindTexture()},this.copyTextureToTexture3D=function(S,O,W,X,G=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ye=S.max.x-S.min.x+1,we=S.max.y-S.min.y+1,De=S.max.z-S.min.z+1,Oe=Se.convert(X.format),$e=Se.convert(X.type),ze;if(X.isData3DTexture)v.setTexture3D(X,0),ze=C.TEXTURE_3D;else if(X.isDataArrayTexture||X.isCompressedArrayTexture)v.setTexture2DArray(X,0),ze=C.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,X.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,X.unpackAlignment);let He=C.getParameter(C.UNPACK_ROW_LENGTH),gt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Xt=C.getParameter(C.UNPACK_SKIP_PIXELS),St=C.getParameter(C.UNPACK_SKIP_ROWS),vn=C.getParameter(C.UNPACK_SKIP_IMAGES),ht=W.isCompressedTexture?W.mipmaps[G]:W.image;C.pixelStorei(C.UNPACK_ROW_LENGTH,ht.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ht.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,S.min.x),C.pixelStorei(C.UNPACK_SKIP_ROWS,S.min.y),C.pixelStorei(C.UNPACK_SKIP_IMAGES,S.min.z),W.isDataTexture||W.isData3DTexture?C.texSubImage3D(ze,G,O.x,O.y,O.z,ye,we,De,Oe,$e,ht.data):W.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),C.compressedTexSubImage3D(ze,G,O.x,O.y,O.z,ye,we,De,Oe,ht.data)):C.texSubImage3D(ze,G,O.x,O.y,O.z,ye,we,De,Oe,$e,ht),C.pixelStorei(C.UNPACK_ROW_LENGTH,He),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,gt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Xt),C.pixelStorei(C.UNPACK_SKIP_ROWS,St),C.pixelStorei(C.UNPACK_SKIP_IMAGES,vn),G===0&&X.generateMipmaps&&C.generateMipmap(ze),P.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?v.setTextureCube(S,0):S.isData3DTexture?v.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?v.setTexture2DArray(S,0):v.setTexture2D(S,0),P.unbindTexture()},this.resetState=function(){N=0,R=0,E=null,P.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===jo?"display-p3":"srgb",t.unpackColorSpace=nt.workingColorSpace===Qr?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===yt?ri:gh}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===ri?yt:Cn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},To=class extends bs{};To.prototype.isWebGL1Renderer=!0;var Br=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var zr=class extends Bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ni=new lt,Zc=new lt,dr=[],Yc=new Ln,E0=new lt,ls=new Ht,cs=new Xn,kr=class extends Ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zr(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,E0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ni),Yc.copy(e.boundingBox).applyMatrix4(Ni),this.boundingBox.union(Yc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ni),cs.copy(e.boundingSphere).applyMatrix4(Ni),this.boundingSphere.union(cs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ls.geometry=this.geometry,ls.material=this.material,ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cs.copy(this.boundingSphere),cs.applyMatrix4(n),e.ray.intersectsSphere(cs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ni),Zc.multiplyMatrices(n,Ni),ls.matrixWorld=Zc,ls.raycast(e,dr);for(let o=0,a=dr.length;o<a;o++){let l=dr[o];l.instanceId=r,l.object=this,t.push(l)}dr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new zr(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ms=class extends qn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Kc=new D,Jc=new D,jc=new lt,Ja=new _s,fr=new Xn,Vr=class extends It{constructor(e=new Wt,t=new Ms){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Kc.fromBufferAttribute(t,s-1),Jc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Kc.distanceTo(Jc);e.setAttribute("lineDistance",new zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fr.copy(n.boundingSphere),fr.applyMatrix4(s),fr.radius+=r,e.ray.intersectsSphere(fr)===!1)return;jc.copy(s).invert(),Ja.copy(e.ray).applyMatrix4(jc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new D,h=new D,d=new D,f=new D,p=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let u=Math.max(0,o.start),w=Math.min(g.count,o.start+o.count);for(let x=u,T=w-1;x<T;x+=p){let N=g.getX(x),R=g.getX(x+1);if(c.fromBufferAttribute(m,N),h.fromBufferAttribute(m,R),Ja.distanceSqToSegment(c,h,f,d)>l)continue;f.applyMatrix4(this.matrixWorld);let z=e.ray.origin.distanceTo(f);z<e.near||z>e.far||t.push({distance:z,point:d.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let u=Math.max(0,o.start),w=Math.min(m.count,o.start+o.count);for(let x=u,T=w-1;x<T;x+=p){if(c.fromBufferAttribute(m,x),h.fromBufferAttribute(m,x+1),Ja.distanceSqToSegment(c,h,f,d)>l)continue;f.applyMatrix4(this.matrixWorld);let R=e.ray.origin.distanceTo(f);R<e.near||R>e.far||t.push({distance:R,point:d.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};var tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new fe:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new D,s=[],r=[],o=[],a=new D,l=new lt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Lt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Lt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ss=class extends tn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let n=t||new fe,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*d+this.aX,c=f*d+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ao=class extends Ss{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function el(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var pr=new D,ja=new el,Qa=new el,eo=new el,Ro=class extends tn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(pr.subVectors(s[0],s[1]).add(s[0]),c=pr);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(pr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=pr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),ja.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,y,m),Qa.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,y,m),eo.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(ja.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Qa.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),eo.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(ja.calc(l),Qa.calc(l),eo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Qc(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function w0(i,e){let t=1-i;return t*t*e}function T0(i,e){return 2*(1-i)*i*e}function A0(i,e){return i*i*e}function ds(i,e,t,n){return w0(i,e)+T0(i,t)+A0(i,n)}function R0(i,e){let t=1-i;return t*t*t*e}function C0(i,e){let t=1-i;return 3*t*t*i*e}function P0(i,e){return 3*(1-i)*i*i*e}function L0(i,e){return i*i*i*e}function fs(i,e,t,n,s){return R0(i,e)+C0(i,t)+P0(i,n)+L0(i,s)}var Hr=class extends tn{constructor(e=new fe,t=new fe,n=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new fe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fs(e,s.x,r.x,o.x,a.x),fs(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Co=class extends tn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fs(e,s.x,r.x,o.x,a.x),fs(e,s.y,r.y,o.y,a.y),fs(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gr=class extends tn{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Po=class extends tn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wr=class extends tn{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ds(e,s.x,r.x,o.x),ds(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lo=class extends tn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ds(e,s.x,r.x,o.x),ds(e,s.y,r.y,o.y),ds(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$r=class extends tn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Qc(a,l.x,c.x,h.x,d.x),Qc(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new fe().fromArray(s))}return this}},Io=Object.freeze({__proto__:null,ArcCurve:Ao,CatmullRomCurve3:Ro,CubicBezierCurve:Hr,CubicBezierCurve3:Co,EllipseCurve:Ss,LineCurve:Gr,LineCurve3:Po,QuadraticBezierCurve:Wr,QuadraticBezierCurve3:Lo,SplineCurve:$r}),Do=class extends tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Io[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Io[s.type]().fromJSON(s))}return this}},Xr=class extends Do{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Gr(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Wr(this.currentPoint.clone(),new fe(e,t),new fe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Hr(this.currentPoint.clone(),new fe(e,t),new fe(n,s),new fe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new $r(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Ss(e,t,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Es=class i extends Wt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],p=[],g=0,y=[],m=n/2,u=0;w(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new zt(d,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(p,2));function w(){let T=new D,N=new D,R=0,E=(t-e)/n;for(let z=0;z<=r;z++){let b=[],M=z/r,B=M*(t-e)+e;for(let Y=0;Y<=s;Y++){let ne=Y/s,L=ne*l+a,k=Math.sin(L),$=Math.cos(L);N.x=B*k,N.y=-M*n+m,N.z=B*$,d.push(N.x,N.y,N.z),T.set(k,E,$).normalize(),f.push(T.x,T.y,T.z),p.push(ne,1-M),b.push(g++)}y.push(b)}for(let z=0;z<s;z++)for(let b=0;b<r;b++){let M=y[b][z],B=y[b+1][z],Y=y[b+1][z+1],ne=y[b][z+1];h.push(M,B,ne),h.push(B,Y,ne),R+=6}c.addGroup(u,R,0),u+=R}function x(T){let N=g,R=new fe,E=new D,z=0,b=T===!0?e:t,M=T===!0?1:-1;for(let Y=1;Y<=s;Y++)d.push(0,m*M,0),f.push(0,M,0),p.push(.5,.5),g++;let B=g;for(let Y=0;Y<=s;Y++){let L=Y/s*l+a,k=Math.cos(L),$=Math.sin(L);E.x=b*$,E.y=m*M,E.z=b*k,d.push(E.x,E.y,E.z),f.push(0,M,0),R.x=k*.5+.5,R.y=$*.5*M+.5,p.push(R.x,R.y),g++}for(let Y=0;Y<s;Y++){let ne=N+Y,L=B+Y;T===!0?h.push(L,L+1,ne):h.push(L+1,L,ne),z+=3}c.addGroup(u,z,T===!0?1:2),u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ws=class extends Xr{constructor(e){super(e),this.uuid=Zi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Xr().fromJSON(s))}return this}},I0={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ch(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,f,p;if(n&&(r=F0(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let g=t;g<s;g+=t)d=i[g],f=i[g+1],d<a&&(a=d),f<l&&(l=f),d>c&&(c=d),f>h&&(h=f);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return Ts(r,o,t,a,l,p,0),o}};function Ch(i,e,t,n,s){let r,o;if(s===Z0(i,e,t,n)>0)for(r=e;r<t;r+=n)o=eh(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=eh(r,i[r],i[r+1],o);return o&&ta(o,o.next)&&(Rs(o),o=o.next),o}function oi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ta(t,t.next)||dt(t.prev,t,t.next)===0)){if(Rs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ts(i,e,t,n,s,r,o){if(!i)return;!o&&r&&H0(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?N0(i,n,s,r):D0(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Rs(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=U0(oi(i),e,t),Ts(i,e,t,n,s,r,2)):o===2&&O0(i,e,t,n,s,r):Ts(oi(i),e,t,n,s,r,1);break}}}function D0(i){let e=i.prev,t=i,n=i.next;if(dt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=p&&zi(s,a,r,l,o,c,g.x,g.y)&&dt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function N0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(dt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,f=o.y,p=a<l?a<c?a:c:l<c?l:c,g=h<d?h<f?h:f:d<f?d:f,y=a>l?a>c?a:c:l>c?l:c,m=h>d?h>f?h:f:d>f?d:f,u=No(p,g,e,t,n),w=No(y,m,e,t,n),x=i.prevZ,T=i.nextZ;for(;x&&x.z>=u&&T&&T.z<=w;){if(x.x>=p&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&zi(a,h,l,d,c,f,x.x,x.y)&&dt(x.prev,x,x.next)>=0||(x=x.prevZ,T.x>=p&&T.x<=y&&T.y>=g&&T.y<=m&&T!==s&&T!==o&&zi(a,h,l,d,c,f,T.x,T.y)&&dt(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;x&&x.z>=u;){if(x.x>=p&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&zi(a,h,l,d,c,f,x.x,x.y)&&dt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;T&&T.z<=w;){if(T.x>=p&&T.x<=y&&T.y>=g&&T.y<=m&&T!==s&&T!==o&&zi(a,h,l,d,c,f,T.x,T.y)&&dt(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function U0(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!ta(s,r)&&Ph(s,n,n.next,r)&&As(s,r)&&As(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Rs(n),Rs(n.next),n=i=r),n=n.next}while(n!==i);return oi(n)}function O0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$0(o,a)){let l=Lh(o,a);o=oi(o,o.next),l=oi(l,l.next),Ts(o,e,t,n,s,r,0),Ts(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function F0(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Ch(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(W0(c));for(s.sort(B0),r=0;r<s.length;r++)t=z0(s[r],t);return t}function B0(i,e){return i.x-e.x}function z0(i,e){let t=k0(i,e);if(!t)return e;let n=Lh(t,i);return oi(n,n.next),oi(t,t.next)}function k0(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,d;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&zi(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(d=Math.abs(o-t.y)/(r-t.x),As(t,i)&&(d<h||d===h&&(t.x>s.x||t.x===s.x&&V0(s,t)))&&(s=t,h=d)),t=t.next;while(t!==a);return s}function V0(i,e){return dt(i.prev,i,e.prev)<0&&dt(e.next,i,i.next)<0}function H0(i,e,t,n){let s=i;do s.z===0&&(s.z=No(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,G0(s)}function G0(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function No(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function W0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function zi(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function $0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!X0(i,e)&&(As(i,e)&&As(e,i)&&q0(i,e)&&(dt(i.prev,i,e.prev)||dt(i,e.prev,e))||ta(i,e)&&dt(i.prev,i,i.next)>0&&dt(e.prev,e,e.next)>0)}function dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ta(i,e){return i.x===e.x&&i.y===e.y}function Ph(i,e,t,n){let s=gr(dt(i,e,t)),r=gr(dt(i,e,n)),o=gr(dt(t,n,i)),a=gr(dt(t,n,e));return!!(s!==r&&o!==a||s===0&&mr(i,t,e)||r===0&&mr(i,n,e)||o===0&&mr(t,i,n)||a===0&&mr(t,e,n))}function mr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function gr(i){return i>0?1:i<0?-1:0}function X0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ph(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function As(i,e){return dt(i.prev,i,i.next)<0?dt(i,e,i.next)>=0&&dt(i,i.prev,e)>=0:dt(i,e,i.prev)<0||dt(i,i.next,e)<0}function q0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Lh(i,e){let t=new Uo(i.i,i.x,i.y),n=new Uo(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function eh(i,e,t,n){let s=new Uo(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Rs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Uo(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Z0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ps=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];th(e),nh(n,e);let o=e.length;t.forEach(th);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,nh(n,t[l]);let a=I0.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function th(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function nh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var qr=class i extends Wt{constructor(e=new ws([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new zt(s,3)),this.setAttribute("uv",new zt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,u=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:Y0,x,T=!1,N,R,E,z;u&&(x=u.getSpacedPoints(h),T=!0,f=!1,N=u.computeFrenetFrames(h,!1),R=new D,E=new D,z=new D),f||(m=0,p=0,g=0,y=0);let b=a.extractPoints(c),M=b.shape,B=b.holes;if(!ps.isClockWise(M)){M=M.reverse();for(let C=0,le=B.length;C<le;C++){let K=B[C];ps.isClockWise(K)&&(B[C]=K.reverse())}}let ne=ps.triangulateShape(M,B),L=M;for(let C=0,le=B.length;C<le;C++){let K=B[C];M=M.concat(K)}function k(C,le,K){return le||console.error("THREE.ExtrudeGeometry: vec does not exist"),C.clone().addScaledVector(le,K)}let $=M.length,Q=ne.length;function J(C,le,K){let A,P,V,H=C.x-le.x,v=C.y-le.y,_=K.x-C.x,U=K.y-C.y,j=H*H+v*v,ee=H*U-v*_;if(Math.abs(ee)>Number.EPSILON){let ie=Math.sqrt(j),pe=Math.sqrt(_*_+U*U),oe=le.x-v/ie,be=le.y+H/ie,Pe=K.x-U/pe,Ve=K.y+_/pe,ae=((Pe-oe)*U-(Ve-be)*_)/(H*U-v*_);A=oe+H*ae-C.x,P=be+v*ae-C.y;let je=A*A+P*P;if(je<=2)return new fe(A,P);V=Math.sqrt(je/2)}else{let ie=!1;H>Number.EPSILON?_>Number.EPSILON&&(ie=!0):H<-Number.EPSILON?_<-Number.EPSILON&&(ie=!0):Math.sign(v)===Math.sign(U)&&(ie=!0),ie?(A=-v,P=H,V=Math.sqrt(j)):(A=H,P=v,V=Math.sqrt(j/2))}return new fe(A/V,P/V)}let Z=[];for(let C=0,le=L.length,K=le-1,A=C+1;C<le;C++,K++,A++)K===le&&(K=0),A===le&&(A=0),Z[C]=J(L[C],L[K],L[A]);let te=[],se,ue=Z.concat();for(let C=0,le=B.length;C<le;C++){let K=B[C];se=[];for(let A=0,P=K.length,V=P-1,H=A+1;A<P;A++,V++,H++)V===P&&(V=0),H===P&&(H=0),se[A]=J(K[A],K[V],K[H]);te.push(se),ue=ue.concat(se)}for(let C=0;C<m;C++){let le=C/m,K=p*Math.cos(le*Math.PI/2),A=g*Math.sin(le*Math.PI/2)+y;for(let P=0,V=L.length;P<V;P++){let H=k(L[P],Z[P],A);_e(H.x,H.y,-K)}for(let P=0,V=B.length;P<V;P++){let H=B[P];se=te[P];for(let v=0,_=H.length;v<_;v++){let U=k(H[v],se[v],A);_e(U.x,U.y,-K)}}}let q=g+y;for(let C=0;C<$;C++){let le=f?k(M[C],ue[C],q):M[C];T?(E.copy(N.normals[0]).multiplyScalar(le.x),R.copy(N.binormals[0]).multiplyScalar(le.y),z.copy(x[0]).add(E).add(R),_e(z.x,z.y,z.z)):_e(le.x,le.y,0)}for(let C=1;C<=h;C++)for(let le=0;le<$;le++){let K=f?k(M[le],ue[le],q):M[le];T?(E.copy(N.normals[C]).multiplyScalar(K.x),R.copy(N.binormals[C]).multiplyScalar(K.y),z.copy(x[C]).add(E).add(R),_e(z.x,z.y,z.z)):_e(K.x,K.y,d/h*C)}for(let C=m-1;C>=0;C--){let le=C/m,K=p*Math.cos(le*Math.PI/2),A=g*Math.sin(le*Math.PI/2)+y;for(let P=0,V=L.length;P<V;P++){let H=k(L[P],Z[P],A);_e(H.x,H.y,d+K)}for(let P=0,V=B.length;P<V;P++){let H=B[P];se=te[P];for(let v=0,_=H.length;v<_;v++){let U=k(H[v],se[v],A);T?_e(U.x,U.y+x[h-1].y,x[h-1].x+K):_e(U.x,U.y,d+K)}}}re(),de();function re(){let C=s.length/3;if(f){let le=0,K=$*le;for(let A=0;A<Q;A++){let P=ne[A];Ee(P[2]+K,P[1]+K,P[0]+K)}le=h+m*2,K=$*le;for(let A=0;A<Q;A++){let P=ne[A];Ee(P[0]+K,P[1]+K,P[2]+K)}}else{for(let le=0;le<Q;le++){let K=ne[le];Ee(K[2],K[1],K[0])}for(let le=0;le<Q;le++){let K=ne[le];Ee(K[0]+$*h,K[1]+$*h,K[2]+$*h)}}n.addGroup(C,s.length/3-C,0)}function de(){let C=s.length/3,le=0;xe(L,le),le+=L.length;for(let K=0,A=B.length;K<A;K++){let P=B[K];xe(P,le),le+=P.length}n.addGroup(C,s.length/3-C,1)}function xe(C,le){let K=C.length;for(;--K>=0;){let A=K,P=K-1;P<0&&(P=C.length-1);for(let V=0,H=h+m*2;V<H;V++){let v=$*V,_=$*(V+1),U=le+A+v,j=le+P+v,ee=le+P+_,ie=le+A+_;Re(U,j,ee,ie)}}}function _e(C,le,K){l.push(C),l.push(le),l.push(K)}function Ee(C,le,K){Me(C),Me(le),Me(K);let A=s.length/3,P=w.generateTopUV(n,s,A-3,A-2,A-1);Ce(P[0]),Ce(P[1]),Ce(P[2])}function Re(C,le,K,A){Me(C),Me(le),Me(A),Me(le),Me(K),Me(A);let P=s.length/3,V=w.generateSideWallUV(n,s,P-6,P-3,P-2,P-1);Ce(V[0]),Ce(V[1]),Ce(V[3]),Ce(V[1]),Ce(V[2]),Ce(V[3])}function Me(C){s.push(l[C*3+0]),s.push(l[C*3+1]),s.push(l[C*3+2])}function Ce(C){r.push(C.x),r.push(C.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return K0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Io[s.type]().fromJSON(s)),new i(n,e.options)}},Y0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new fe(r,o),new fe(a,l),new fe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],f=e[s*3],p=e[s*3+1],g=e[s*3+2],y=e[r*3],m=e[r*3+1],u=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new fe(o,1-l),new fe(c,1-d),new fe(f,1-g),new fe(y,1-u)]:[new fe(a,1-l),new fe(h,1-d),new fe(p,1-g),new fe(m,1-u)]}};function K0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Cs=class extends qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_h,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function _r(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function J0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var qi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Oo=class extends qi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sc,endingEnd:sc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case rc:r=e,a=2*t-n;break;case ac:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case rc:o=e,l=2*n-t;break;case ac:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),y=g*g,m=y*g,u=-f*m+2*f*y-f*g,w=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,x=(-1-p)*m+(1.5+p)*y+.5*g,T=p*m-p*y;for(let N=0;N!==a;++N)r[N]=u*o[h+N]+w*o[c+N]+x*o[l+N]+T*o[d+N];return r}},Fo=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},Bo=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_r(t,this.TimeBufferType),this.values=_r(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_r(e.times,Array),values:_r(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case yr:t=this.InterpolantFactoryMethodDiscrete;break;case vr:t=this.InterpolantFactoryMethodLinear;break;case Ta:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yr;case this.InterpolantFactoryMethodLinear:return vr;case this.InterpolantFactoryMethodSmooth:return Ta}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&J0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ta,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,f=d-n,p=d+n;for(let g=0;g!==n;++g){let y=t[d+g];if(y!==t[f+g]||y!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[d+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=vr;var li=class extends dn{};li.prototype.ValueTypeName="bool";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=yr;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends dn{};zo.prototype.ValueTypeName="color";var ko=class extends dn{};ko.prototype.ValueTypeName="number";var Vo=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)xn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ps=class extends dn{InterpolantFactoryMethodLinear(e){return new Vo(this.times,this.values,this.getValueSize(),e)}};Ps.prototype.ValueTypeName="quaternion";Ps.prototype.DefaultInterpolation=vr;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ci=class extends dn{};ci.prototype.ValueTypeName="string";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=yr;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends dn{};Ho.prototype.ValueTypeName="vector";var Go=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},j0=new Go,Wo=class{constructor(e){this.manager=e!==void 0?e:j0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zr=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Yr=class extends Zr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},to=new lt,ih=new D,sh=new D,$o=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ys,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ih.setFromMatrixPosition(e.matrixWorld),t.position.copy(ih),sh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sh),t.updateMatrixWorld(),to.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(to),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(to)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Xo=class extends $o{constructor(){super(new Ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kr=class extends Zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new Xo}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var tl="\\[\\]\\.:\\/",Q0=new RegExp("["+tl+"]","g"),nl="[^"+tl+"]",e_="[^"+tl.replace("\\.","")+"]",t_=/((?:WC+[\/:])*)/.source.replace("WC",nl),n_=/(WCOD+)?/.source.replace("WCOD",e_),i_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nl),s_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nl),r_=new RegExp("^"+t_+n_+i_+s_+"$"),a_=["material","materials","bones","map"],qo=class{constructor(e,t,n){let s=n||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Q0,"")}static parseTrackName(e){let t=r_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);a_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=qo;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tx=new Float32Array(1);var Jr=class{constructor(e,t,n=0,s=1/0){this.ray=new _s(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new xs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Zo(e,this,n,t),n.sort(rh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Zo(e[s],this,n,t);return n.sort(rh),n}};function rh(i,e){return i.distance-e.distance}function Zo(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let s=i.children;for(let r=0,o=s.length;r<o;r++)Zo(s[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yo);function Ih(i){return El(_i(i))}function Dh(i){let e=i&&i.building?i:sn(i).params,t=JSON.stringify([e.building.use,e.building.length,e.building.width,e.building.eaveHeight,e.roof.form,e.roof.slopeDeg,e.structure.bayTarget,e.structure.spans,e.structure.purlinSpacing,e.structure.girtSpacing,e.structure.braceEveryN,e.envelope.panelWidth,e.envelope.roofOverhang,e.envelope.gableOverhang,e.envelope.gutter,e.envelope.cladding,e.extras.canopy&&e.extras.canopy.enabled]),n=2166136261;for(let s=0;s<t.length;s++)n^=t.charCodeAt(s),n=Math.imul(n,16777619);return`p${(n>>>0).toString(16)}`}var l_=Object.freeze({E_ENV_NO_WEBGL:"E_ENV_NO_WEBGL",E_CONTAINER_ZERO:"E_CONTAINER_ZERO",E_ENGINE_LOAD_FAILED:"E_ENGINE_LOAD_FAILED",E_ASSET_FAILED:"E_ASSET_FAILED",E_FIRST_FRAME_TIMEOUT:"E_FIRST_FRAME_TIMEOUT",E_CONTEXT_LOST:"E_CONTEXT_LOST",E_OUT_OF_MEMORY:"E_OUT_OF_MEMORY",E_DUPLICATE_INSTANCE:"E_DUPLICATE_INSTANCE",E_DISPOSED:"E_DISPOSED",E_INVALID_ARG:"E_INVALID_ARG",E_INVALID_PART:"E_INVALID_PART",E_UNSUPPORTED_VIEWPOINT:"E_UNSUPPORTED_VIEWPOINT"}),mt=class extends Error{constructor(e,t,n){super(t),this.name="C12Error",this.code=e,this.detail=n}};function na(){let i=typeof navigator<"u"?navigator:{},e=i.connection||i.mozConnection||i.webkitConnection||{},t=0;try{if(typeof document<"u"&&typeof document.createElement=="function"){let h=document.createElement("canvas"),d=h.getContext("webgl2");if(d)t=2,d.getExtension("WEBGL_lose_context")?.loseContext?.();else{let f=h.getContext("webgl");f&&(t=1,f.getExtension("WEBGL_lose_context")?.loseContext?.())}}}catch{t=0}let n=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)").matches:!1,s=i.hardwareConcurrency??null,r=i.deviceMemory??null,o=!!e.saveData,a=e.effectiveType??null,l="high";if(typeof window<"u"){let h=window.innerWidth<900,d=s!==null&&s<=4||r!==null&&r<=4;(h||d)&&(l="mid"),h&&d&&(l="low"),(o||a==="slow-2g"||a==="2g")&&(l="low")}let c=t>0;return{supported:c,webgl:t,tier:l,reducedMotion:n,hardwareConcurrency:s,deviceMemory:r,saveData:o,effectiveType:a,reason:c?void 0:"no-webgl"}}var il="1.0.0",Nh={site:[0,.16],frame:[.16,.55],envelope:[.55,.86],complete:[.86,1]},c_=250,Ki={steel:10135218,pendulum:7306636,purlin:11055805,roof:5074847,wall:14870510,glass:9422568,door:3555404,gutter:12174027,bolt:13148474,ground:14673121,site:8359839},px=new Set(Object.keys(Ki)),sa={"outside-hero":{kind:"outside",bearing:32,pitch:15,zoom:.95,label:"\u900F\u89C6\u603B\u89C8"},"outside-front":{kind:"outside",bearing:0,pitch:6,zoom:.92,label:"1 \u8F74\u6B63\u89C6"},"outside-plan":{kind:"outside",bearing:24,pitch:62,zoom:.86,label:"\u9AD8\u4F4D\u4FEF\u77B0"},"inside-entry":{kind:"inside",eye:[.09,.42,.5],yaw:84,label:"\u5165\u53E3\u5185\u4FA7"},"inside-midspan":{kind:"inside",eye:[.5,.42,.5],yaw:84,label:"\u8DE8\u4E2D\u5185\u4FA7"},"inside-bay":{kind:"inside",eye:[.3,.42,.18],yaw:58,label:"\u67F1\u5217\u5185\u4FA7"}},h_=["build","explode","inside"],u_=["both","frame","shell","hidden"],Uh=Math.PI/3,Oh=Math.PI/9,d_=1e-6,sl=new D,f_=new D,p_=new D,rl=new lt,ia=new xn,m_=new D,mx=new Be;function Ls(i){return new D(i[0],i[1],i[2])}function hi(i){return i*Math.PI/180}function ui(i,e,t){return Math.min(t,Math.max(e,i))}function g_(){let i=new ai(1,1,1),e=new Es(.5,.5,1,8,1);e.rotateZ(-Math.PI/2);let t=new Es(.5,.5,1,8,1),n=new ws,s=.5,r=.15,o=.05;n.moveTo(-s,-.5),n.lineTo(s,-.5),n.lineTo(s,-.5+r),n.lineTo(o,-.5+r),n.lineTo(o,.5-r),n.lineTo(s,.5-r),n.lineTo(s,.5),n.lineTo(-s,.5),n.lineTo(-s,.5-r),n.lineTo(-o,.5-r),n.lineTo(-o,-.5+r),n.lineTo(-s,-.5+r),n.closePath();let a=new qr(n,{depth:1,bevelEnabled:!1,steps:1});a.translate(0,0,-.5),a.rotateY(Math.PI/2),a.computeVertexNormals();let l=new Float32Array([0,0,0,0,0,1,0,1,.5,1,0,0,1,0,1,1,1,.5]),c=[0,2,1,3,4,5,0,1,4,0,4,3,1,2,5,1,5,4,2,0,3,2,3,5],h=new Wt;return h.setAttribute("position",new Bt(l,3)),h.setIndex(c),h.computeVertexNormals(),{plate:i,rod:e,bolt:t,ibeam:a,gable:h}}function Fh(i,e){let t=m_,n=rl;if(i.geometryKey==="gable"){let s=Ls(i.origin||[0,0,0]),r=i.size||[.05,1,1],o=s[0]>1e-6?-r[0]:r[0];n.makeRotationY(0),t.set(o,r[1],r[2]),n.compose(s,ia.set(0,0,0,1),t)}else if(i.geometryKey==="bolt"){let s=Ls(i.a),r=Ls(i.b),o=s.distanceTo(r),a=(i.w||.05)*2;n.compose(sl.addVectors(s,r).multiplyScalar(.5),ia.set(0,0,0,1),t.set(a,o,a))}else{let s=Ls(i.a),r=Ls(i.b),o=sl.subVectors(r,s),a=o.length()||d_,l=o.normalize(),c=f_.crossVectors(l,new D(0,1,0));c.lengthSq()<1e-8&&c.set(0,0,1),c.normalize();let h=p_.crossVectors(c,l).normalize();rl.makeBasis(l,h,c),ia.setFromRotationMatrix(rl);let d=i.h||.05,f=i.w||.05,p=i.geometryKey==="rod";t.set(a,p?f*2:d,p?f*2:f),n.compose(sl.addVectors(s,r).multiplyScalar(.5),ia,t)}return e>0&&i.explode&&(n.elements[12]+=i.explode[0]*e,n.elements[13]+=i.explode[1]*e,n.elements[14]+=i.explode[2]*e),n}var Is=null,al=class{constructor(){this._mounted=!1,this._disposed=!1,this._container=null,this._renderer=null,this._scene=null,this._camera=null,this._geoms=null,this._groupMap=new Map,this._materials=new Map,this._ground=null,this._site=null,this._params=null,this._derived=null,this._structure=null,this._hash="",this._partIndex=new Map,this._colors={roof:Ki.roof,wall:Ki.wall},this._listeners=new Map,this._tier="high",this._dprCap=2,this._reduced=!1,this._state={mounted:!1,mode:"build",progress:0,phase:"site",selectedPartId:null,viewpoint:"outside-hero",quality:"high",paused:!1,reducedMotion:!1,visibility:"both",explode:0,fallback:!1},this._cam={kind:"outside",bearing:hi(32),pitch:hi(15),dist:70,target:[0,0,0]},this._inside={yaw:0,pitch:0},this._transition=null,this._explodeAnim=null,this._buildAnim=null,this._raf=0,this._rafCount=0,this._frameTimes=[],this._fps=0,this._stats={calls:0,triangles:0},this._dirtyMatrix=!0,this._matrixFactor=0,this._offscreen=!1,this._io=null,this._onVis=null,this._onCtxLost=null,this._onCtxRestored=null,this._onResize=null,this._pointer=null,this._zeroTimer=0,this._tick=this._tick.bind(this)}on(e,t){if(typeof t!="function")throw new mt("E_INVALID_ARG","on(type, cb) \u9700\u8981\u51FD\u6570");return this._listeners.has(e)||this._listeners.set(e,new Set),this._listeners.get(e).add(t),this}off(e,t){let n=this._listeners.get(e);return n&&(t?n.delete(t):n.clear()),this}_emit(e,t){let n=this._listeners.get(e);if(n)for(let s of Array.from(n))try{s(t)}catch(r){e!=="error"&&this._emit("error",{code:"E_INVALID_ARG",message:"listener \u5F02\u5E38",detail:String(r)})}}mount(e,t={}){if(this._disposed)throw new mt("E_DISPOSED","\u5B9E\u4F8B\u5DF2\u9500\u6BC1");if(this._mounted)throw new mt("E_DUPLICATE_INSTANCE","\u5355\u9875\u9762\u53EA\u5141\u8BB8\u4E00\u4E2A\u573A\u666F\u5B9E\u4F8B");if(!e||typeof e.appendChild!="function")throw new mt("E_INVALID_ARG","mount \u9700\u8981\u5BB9\u5668 DOM");let n=na(),s=t.tier||n.tier;if(this._tier=s,this._dprCap=s==="high"?2:s==="mid"?1.5:1,this._reduced=!!(t.reducedMotion??n.reducedMotion),this._state.reducedMotion=this._reduced,this._state.quality=s,!n.supported)throw this._state.fallback=!0,this._emit("fallback",{reason:"no-webgl",message:"\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u5207\u6362\u9759\u6001\u56FE\u7EB8\u89C6\u56FE"}),new mt("E_ENV_NO_WEBGL","\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301 WebGL");let r=Math.max(1,e.clientWidth||0),o=Math.max(1,e.clientHeight||0),a;try{a=new bs({antialias:s!=="low",alpha:!1,powerPreference:s==="high"?"high-performance":"default",preserveDrawingBuffer:!1})}catch(l){throw this._state.fallback=!0,this._emit("fallback",{reason:"init-failed",message:"\u6E32\u67D3\u5668\u521D\u59CB\u5316\u5931\u8D25"}),new mt("E_ENGINE_LOAD_FAILED","\u6E32\u67D3\u5668\u521D\u59CB\u5316\u5931\u8D25",String(l))}return a.setPixelRatio(Math.min(window.devicePixelRatio||1,this._dprCap)),a.setSize(r,o,!1),a.outputColorSpace=yt,a.shadowMap.enabled=s==="high",a.shadowMap.type=Ko,a.domElement.style.width="100%",a.domElement.style.height="100%",a.domElement.style.display="block",a.domElement.style.touchAction="none",a.domElement.setAttribute("aria-label","\u4E2D\u8D5B\u94A2\u6784\u95E8\u5F0F\u521A\u67B6\u4E09\u7EF4\u53C2\u6570\u6A21\u578B"),a.domElement.setAttribute("role","img"),this._renderer=a,this._container=e,e.appendChild(a.domElement),this._scene=new Br,this._scene.background=new Be(15659765),this._camera=new Ft(45,r/o,.4,900),this._geoms=g_(),this._buildLights(),this._params=sn(t.params||this._params||{}).params,this._rebuild(t.reason||"mount"),this.mountViewpoint=t.viewpoint||"outside-hero",this._applyViewpointImmediate(this.mountViewpoint),this._bindEvents(),this._mounted=!0,this._state.mounted=!0,this._state.paused=!1,this._state.mode==="build"&&(this._state.progress=1,this._revealAll()),this._renderOnceNow(),this._emit("qualityChange",{tier:s,dpr:a.getPixelRatio(),shadows:a.shadowMap.enabled,reason:"init"}),this._emit("ready",{apiVersion:il,params:this._params,hash:this._hash}),(r<=1||o<=1)&&this._startZeroSizeWatch(),this}_buildLights(){let e=new Yr(16777215,12174284,2.1);this._scene.add(e);let t=new Kr(16777215,2);if(t.position.set(-40,70,-34),t.target.position.set(30,0,15),this._tier==="high"){t.castShadow=!0,t.shadow.mapSize.set(2048,2048);let n=90;t.shadow.camera.left=-n,t.shadow.camera.right=n,t.shadow.camera.top=n,t.shadow.camera.bottom=-n,t.shadow.camera.near=1,t.shadow.camera.far=260,t.shadow.bias=-6e-4,t.shadow.normalBias=.06}this._scene.add(t),this._scene.add(t.target),this._sun=t}_material(e){let t=this._materials.get(e);if(t)return t;let n=e==="roof"?this._colors.roof:e==="wall"?this._colors.wall:Ki[e]??10066329,s=e==="glass",r=e==="steel"||e==="purlin"||e==="pendulum",o=new Cs({color:n,roughness:r?.55:.86,metalness:r?.45:.05,side:ln,transparent:s,opacity:s?.42:1,depthWrite:!s});return e==="glass"&&(o.emissive=new Be(1785170)),this._materials.set(e,o),o}_rebuild(e){let t=sn(this._params);if(!t.ok)throw new mt("E_INVALID_ARG","\u53C2\u6570\u4E0D\u5408\u6CD5",t.errors);this._params=t.params,this._derived=Ih(this._params),this._structure=Gs(this._params,this._derived),this._hash=Dh(this._params),this._partIndex=new Map(this._structure.parts.map(n=>[n.id,n])),this._state.selectedPartId&&!this._partIndex.has(this._state.selectedPartId)&&(this._state.selectedPartId=null),this._buildGraph(),this._layoutGround(),this._state.mode==="build"&&this._reveal(),this._rebuildCount=(this._rebuildCount||0)+1,this._lastReason=e||"init"}_clearGraph(){for(let e of this._groupMap.values())this._scene.remove(e.mesh),e.mesh.dispose();this._groupMap.clear()}_buildGraph(){this._clearGraph();let e=this._structure.members,t=new Map;for(let s of e){let r=Nh[s.phase]?s.phase:"frame";t.has(r)||t.set(r,[]),t.get(r).push(s)}for(let[s,r]of t){r.sort((c,h)=>c.order-h.order);let[o,a]=Nh[s],l=(a-o)/Math.max(1,r.length);r.forEach((c,h)=>{c._at=o+l*(h+1)})}let n=new Map;for(let s of e){let r=`${s.geometryKey}|${s.colorKey}`;n.has(r)||n.set(r,[]),n.get(r).push(s)}for(let[s,r]of n){r.sort((g,y)=>g._at-y._at||g.order-y.order);let[o,a]=s.split("|"),l=this._geoms[o]||this._geoms.plate,c=this._material(a),h=new kr(l,c,r.length);h.name=`inst:${s}`,h.frustumCulled=!1,h.matrixAutoUpdate=!1,h.count=0,h.instanceMatrix.setUsage(yh);let d=new Set(["frame","purlin","bracing","fastener"]),f=r.every(g=>d.has(g.group))?"frame":"shell";h.castShadow=this._tier==="high"&&f==="frame",h.receiveShadow=!1,h.userData.key=s,h.userData.visClass=f,h.userData.colorKey=a;let p=new Be(16777215);for(let g=0;g<r.length;g++)h.setMatrixAt(g,Fh(r[g],0)),h.setColorAt(g,p);this._scene.add(h),this._groupMap.set(s,{key:s,mesh:h,members:r,visClass:f,colorKey:a})}this._dirtyMatrix=!0,this._applyVisibility(),this._applyColors()}_layoutGround(){let{length:e,width:t}=this._params.building,n=new D(e/2,0,t/2);this._ground||(this._ground=new Ht(new vs(1,1),new Cs({color:Ki.ground,roughness:.96,metalness:0})),this._ground.rotation.x=-Math.PI/2,this._ground.receiveShadow=this._tier==="high",this._scene.add(this._ground));let s=e+Math.max(24,t*.9),r=t+Math.max(24,t*.9);this._ground.scale.set(s,r,1),this._ground.position.set(e/2,-.02,t/2);let o=[],a=2.6;if(o.push(new D(-a,.03,-a),new D(e+a,.03,-a)),o.push(new D(e+a,.03,t+a),new D(-a,.03,t+a)),o.push(new D(-a,.03,-a)),this._site)this._site.geometry.dispose(),this._site.geometry=new Wt().setFromPoints(o);else{let l=new Wt().setFromPoints(o);this._site=new Vr(l,new Ms({color:Ki.site,transparent:!0,opacity:.85})),this._scene.add(this._site)}this._sceneCenter=n}_applyVisibility(){let e=this._state.visibility;for(let t of this._groupMap.values())e==="hidden"?t.mesh.visible=!1:e==="both"?t.mesh.visible=!0:e==="frame"?t.mesh.visible=t.visClass==="frame":t.mesh.visible=t.visClass==="shell";this._site&&(this._site.visible=e!=="hidden"),this._ground&&(this._ground.visible=!0),this._requestRender()}_applyColors(){let e=this._materials.get("roof"),t=this._materials.get("wall");e&&e.color.set(this._colors.roof),t&&t.color.set(this._colors.wall);for(let n of this._groupMap.values())(n.colorKey==="roof"||n.colorKey==="wall")&&n.mesh.material.color.set(this._colors[n.colorKey]);this._requestRender()}_reveal(){let e=this._state.progress;for(let t of this._groupMap.values()){let n=0;for(let s=0;s<t.members.length&&t.members[s]._at<=e+1e-9;s++)n++;t.mesh.count=n}this._site&&(this._site.visible=this._state.visibility!=="hidden"&&e>0),this._requestRender()}_revealAll(){for(let e of this._groupMap.values())e.mesh.count=e.members.length}_applyExplode(e){let t=ui(e,0,1.6);this._matrixFactor=t;for(let n of this._groupMap.values()){t===0&&this._forceZeroWrite;for(let s=0;s<n.members.length;s++)n.mesh.setMatrixAt(s,Fh(n.members[s],t));n.mesh.instanceMatrix.needsUpdate=!0}this._requestRender()}_applySelectionColor(){let e=this._state.selectedPartId,t=new Be(16747069),n=new Be(16777215);for(let s of this._groupMap.values()){for(let r=0;r<s.members.length;r++){let o=s.members[r];s.mesh.setColorAt(r,e&&o.partId===e?t:n)}s.mesh.instanceColor&&(s.mesh.instanceColor.needsUpdate=!0)}this._requestRender()}_siteDims(){let{length:e,width:t,eaveHeight:n}=this._params.building;return{L:e,W:t,H:n}}_resolveView(e){let t=sa[e];if(!t)return null;let{L:n,W:s,H:r}=this._siteDims();if(t.kind==="outside"){let c=[n/2,r*.52,s/2],h=hi(t.bearing),d=hi(t.pitch),f=(Math.max(n,s*1.35)*.8+18)*t.zoom,p=Math.cos(d),g=[c[0]-Math.sin(h)*p*f,c[1]+Math.sin(d)*f,c[2]-Math.cos(h)*p*f];return{id:e,kind:"outside",pos:g,look:c,bearing:h,pitch:d,dist:f,target:c}}let o=[n*t.eye[0],Math.min(1.72,r*.45),s*t.eye[2]],a=hi(t.yaw),l=[Math.sin(a),0,Math.cos(a)];return{id:e,kind:"inside",pos:o,look:[o[0]+l[0],o[1],o[2]+l[2]],eye:o,yaw:a}}_applyCamParams(e){e.kind==="outside"?this._cam={kind:"outside",target:e.target.slice(),bearing:e.bearing,pitch:e.pitch,dist:e.dist,id:e.id}:(this._cam={kind:"inside",eye:e.eye.slice(),yaw:e.yaw,id:e.id},this._inside.yaw=0,this._inside.pitch=0),this._state.viewpoint=e.id}_applyViewpointImmediate(e){let t=this._resolveView(e);if(!t)throw new mt("E_UNSUPPORTED_VIEWPOINT",`\u672A\u77E5\u89C2\u5BDF\u70B9 ${e}`,{id:e});return this._transition=null,this._applyCamParams(t),this._applyCamera(),this._requestRender(),t}_ease(e){return e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2}_transitionTo(e){let t=this._resolveView(e);if(!t)throw new mt("E_UNSUPPORTED_VIEWPOINT",`\u672A\u77E5\u89C2\u5BDF\u70B9 ${e}`,{id:e});let n=this._reduced?0:620,s=this._camera.position.clone(),r=(this._lookPoint||new D).clone(),o=new D(...t.pos),a=new D(...t.look);if(n===0){this._applyCamParams(t),this._applyCamera(),this._emit("viewpointChange",{viewpoint:e,reason:"user"}),this._requestRender();return}this._transition={id:e,fromPos:s,toPos:o,fromLook:r,toLook:a,t0:performance.now(),dur:n,ease:l=>this._ease(l),view:t},this._requestRender()}_applyCamera(){if(!this._camera)return;let e=this._cam;if(e.kind==="outside"){let t=Math.cos(e.pitch),n=new D(e.target[0],e.target[1],e.target[2]);this._camera.position.set(n.x+Math.sin(e.bearing)*t*e.dist,n.y+Math.sin(e.pitch)*e.dist,n.z+Math.cos(e.bearing)*t*e.dist),this._camera.lookAt(n),this._lookPoint=n}else{let t=new D(e.eye[0],e.eye[1],e.eye[2]),n=e.yaw+this._inside.yaw,s=this._inside.pitch,r=new D(Math.sin(n)*Math.cos(s),Math.sin(s),Math.cos(n)*Math.cos(s));this._camera.position.copy(t);let o=t.clone().add(r);this._camera.lookAt(o),this._lookPoint=o}}_requestRender(){!this._mounted||this._state.paused||this._offscreen||this._disposed||typeof document<"u"&&document.hidden||this._raf||(this._raf=requestAnimationFrame(this._tick))}_tick(e){if(this._raf=0,!this._mounted||this._state.paused||this._disposed)return;this._rafCount++;let t=performance.now();this._fpsFrames=(this._fpsFrames||0)+1,this._fpsWindowStart?t-this._fpsWindowStart>=1e3&&(this._fps=this._fpsFrames*1e3/(t-this._fpsWindowStart),this._fpsFrames=0,this._fpsWindowStart=t):this._fpsWindowStart=t;let n=!1;if(this._buildAnim){let s=this._buildAnim;this._offscreen||typeof document<"u"&&document.hidden?s.last=null:(s.last!=null&&(s.acc+=Math.min(c_,Math.max(0,t-s.last))),s.last=t);let r=Math.min(1,s.acc/s.dur),o=s.from+(1-s.from)*this._ease(r);this._setProgress(o),r>=1?(this._buildAnim=null,this._emit("buildComplete",{progress:1})):n=!0}if(this._explodeAnim){let s=this._explodeAnim,r=Math.min(1,(t-s.t0)/s.dur),o=s.from+(s.to-s.from)*this._ease(r);this._state.explode=o,this._applyExplode(o),r>=1?this._explodeAnim=null:n=!0}if(this._transition){let s=this._transition,r=this._ease(Math.min(1,(t-s.t0)/s.dur));if(this._camera.position.lerpVectors(s.fromPos,s.toPos,r),this._lookPoint=new D().lerpVectors(s.fromLook,s.toLook,r),this._camera.lookAt(this._lookPoint),r>=1){let o=s.view;this._transition=null,this._applyCamParams(o),this._applyCamera(),this._emit("viewpointChange",{viewpoint:s.id,reason:"user"})}else n=!0}else this._buildAnim||this._applyCamera();if(this._renderer&&this._scene&&this._camera){this._renderer.render(this._scene,this._camera);let s=this._renderer.info;this._stats={calls:s.render.calls,triangles:s.render.triangles}}n&&!this._offscreen&&(this._raf=requestAnimationFrame(this._tick))}_renderOnceNow(){this._renderer&&(this._applyCamera(),this._renderer.render(this._scene,this._camera),this._stats={calls:this._renderer.info.render.calls,triangles:this._renderer.info.render.triangles})}_startZeroSizeWatch(){let e=performance.now(),t=()=>{if(!this._mounted||this._disposed)return;let n=this._container.clientWidth||0,s=this._container.clientHeight||0;if(n>1&&s>1){this._resize(n,s),this._zeroTimer=0;return}if(performance.now()-e>3e3){this._zeroTimer=0,this._state.fallback=!0,this._emit("fallback",{reason:"container-zero",message:"\u5BB9\u5668\u5C3A\u5BF8\u4E3A 0\uFF0C\u5DF2\u5207\u6362\u9759\u6001\u89C6\u56FE"}),this._emit("error",{code:"E_CONTAINER_ZERO",message:"\u5BB9\u5668\u5C3A\u5BF8\u4E3A 0"});return}this._zeroTimer=requestAnimationFrame(t)};this._zeroTimer=requestAnimationFrame(t)}_resize(e,t){this._renderer&&(this._renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this._dprCap)),this._renderer.setSize(e,t,!1),this._camera.aspect=e/Math.max(1,t),this._camera.updateProjectionMatrix(),this._requestRender())}_bindEvents(){let e=this._renderer.domElement;this._onResize=()=>{if(!this._container)return;let o=this._container.clientWidth||0,a=this._container.clientHeight||0;o<1||a<1||this._resize(o,a)},typeof ResizeObserver<"u"?(this._ro=new ResizeObserver(this._onResize),this._ro.observe(this._container)):window.addEventListener("resize",this._onResize),typeof IntersectionObserver<"u"&&(this._io=new IntersectionObserver(o=>{let a=o[0];this._offscreen=!a.isIntersecting,this._offscreen?(this._buildAnim&&!this._buildPauseAt&&(this._buildPauseAt=performance.now()),this._buildAnim&&(this._buildAnim.last=null),this._raf&&(cancelAnimationFrame(this._raf),this._raf=0)):(this._buildPauseAt=0,this._requestRender()),this._emit("visibilityChange",{visible:!this._offscreen})},{threshold:.05}),this._io.observe(this._container)),this._onVis=()=>{document.hidden?(this._buildAnim&&(this._buildAnim.last=null),this._raf&&(cancelAnimationFrame(this._raf),this._raf=0)):this._requestRender()},document.addEventListener("visibilitychange",this._onVis);let t=o=>{if(!(o.button!==void 0&&o.button!==0)){this._pointer={x:o.clientX,y:o.clientY,moved:0,id:o.pointerId},this._transition=null;try{e.setPointerCapture(o.pointerId)}catch{}}},n=o=>{let a=this._pointer;if(!a)return;let l=o.clientX-a.x,c=o.clientY-a.y;a.x=o.clientX,a.y=o.clientY,a.moved+=Math.abs(l)+Math.abs(c),!(a.moved<3)&&(this._cam.kind==="outside"?(this._cam.bearing+=l*.0052,this._cam.pitch=ui(this._cam.pitch+c*.0042,hi(4),hi(84))):(this._inside.yaw=ui(this._inside.yaw-l*.0032,-Uh,Uh),this._inside.pitch=ui(this._inside.pitch-c*.0026,-Oh,Oh)),this._emit("cameraChange",{kind:this._cam.kind,viewpoint:this._state.viewpoint}),this._requestRender())},s=o=>{let a=this._pointer;this._pointer=null;try{e.releasePointerCapture(o.pointerId)}catch{}a&&a.moved<6&&this._pick(o)},r=o=>{if(this._cam.kind!=="outside")return;o.preventDefault();let a=Math.exp(o.deltaY*.0012),{L:l,W:c}=this._siteDims();this._cam.dist=ui(this._cam.dist*a,Math.max(l,c)*.16,Math.max(l,c)*3.2+160),this._emit("cameraChange",{kind:"outside",viewpoint:this._state.viewpoint}),this._requestRender()};e.addEventListener("pointerdown",t),e.addEventListener("pointermove",n),e.addEventListener("pointerup",s),e.addEventListener("pointercancel",()=>{this._pointer=null}),e.addEventListener("wheel",r,{passive:!1}),this._onCtxLost=o=>{o.preventDefault(),this._emit("error",{code:"E_CONTEXT_LOST",message:"WebGL \u4E0A\u4E0B\u6587\u4E22\u5931"}),this._emit("fallback",{reason:"context-lost",message:"\u6E32\u67D3\u4E0A\u4E0B\u6587\u4E22\u5931\uFF0C\u5DF2\u5207\u6362\u9759\u6001\u89C6\u56FE"})},this._onCtxRestored=()=>this._requestRender(),e.addEventListener("webglcontextlost",this._onCtxLost,!1),e.addEventListener("webglcontextrestored",this._onCtxRestored,!1),this._handlers={down:t,move:n,up:s,wheel:r}}_pick(e){if(!this._camera)return;let t=this._renderer.domElement.getBoundingClientRect(),n=new fe((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),s=new Jr;s.setFromCamera(n,this._camera);let r=[];for(let a of this._groupMap.values())a.mesh.visible&&a.mesh.count>0&&r.push(a.mesh);let o=s.intersectObjects(r,!1);if(o.length){let a=o[0],l=a.object.userData.key,c=this._groupMap.get(l),h=c&&c.members[a.instanceId];this.selectPart(h?h.partId:null),this._emit("partProject",{partId:h?h.partId:null,x:e.clientX-t.left,y:e.clientY-t.top})}else this.selectPart(null),this._emit("partProject",{partId:null,x:e.clientX-t.left,y:e.clientY-t.top})}interruptBuild(){return this._buildAnim?(this._buildAnim=null,this._buildPauseAt=0,this._setProgress(1),this._requestRender(),!0):(this._buildPauseAt=0,!1)}setMode(e){if(this._assertMounted(),!h_.includes(e))throw new mt("E_INVALID_ARG",`\u672A\u77E5\u6A21\u5F0F ${e}`,{mode:e});if(e!==this._state.mode&&this.interruptBuild(),e===this._state.mode)return this.getState();let t=this._state.mode;return e==="inside"?(this._applyViewpointImmediate("inside-entry"),this._emit("viewpointChange",{viewpoint:"inside-entry",reason:"mode"})):t==="inside"&&(this._applyViewpointImmediate("outside-hero"),this._emit("viewpointChange",{viewpoint:"outside-hero",reason:"mode"})),this._state.mode=e,e==="explode"?this._animateExplode(1):e==="build"?(this._animateExplode(0),this._state.progress=1,this._revealAll()):(this._animateExplode(0),this._revealAll()),this._emit("modeChange",{mode:e,previous:t,viewpoint:this._state.viewpoint}),this._requestRender(),this.getState()}_animateExplode(e){let t=this._state.explode||0;if(this._reduced||Math.abs(e-t)<.02){this._state.explode=e,this._applyExplode(e),this._emit("progressChange",{progress:this._state.progress,phase:this._state.phase,explode:e});return}this._explodeAnim={from:t,to:e,t0:performance.now(),dur:560},this._requestRender()}setExplode(e){this._assertMounted();let t=ui(Number(e)||0,0,1);return this._explodeAnim=null,this._state.explode=t,this._applyExplode(t),t}setProgress(e){return this._assertMounted(),this._buildAnim=null,this._setProgress(ui(Number(e)||0,0,1)),this._state.progress}_setProgress(e){let t=this._state.phase;this._state.progress=e,this._state.phase=e>=.86?"complete":e>=.55?"envelope":e>=.16?"frame":"site",this._reveal(),this._emit("progressChange",{progress:e,phase:this._state.phase,phaseChanged:t!==this._state.phase})}playBuild(){this._assertMounted(),this._state.mode!=="build"&&this.setMode("build"),this._buildPauseAt=0,this._setProgress(0);let e=this._reduced?0:9e3;return e===0?this._setProgress(1):this._buildAnim={t0:performance.now(),dur:e,from:0,acc:0,last:null},this._requestRender(),this._emit("buildStart",{duration:e}),e}selectPart(e){if(this._assertMounted(),e!=null&&!this._partIndex.has(e))throw new mt("E_INVALID_PART",`\u672A\u77E5\u6784\u4EF6 ${e}`,{partId:e});let t=e??null;this._state.selectedPartId=t,this._applySelectionColor();let n=t?this._partIndex.get(t):null;return this._emit("partSelect",{partId:t,part:n,reason:"user"}),n}projectPart(e){if(this._assertMounted(),!this._partIndex.has(e))throw new mt("E_INVALID_PART",`\u672A\u77E5\u6784\u4EF6 ${e}`,{partId:e});let t=this._structure.members.find(r=>r.partId===e);if(!t)return null;let n=t.geometryKey==="gable"?new D(t.origin[0],t.origin[1]+(t.size?.[1]||1)/2,t.origin[2]+(t.size?.[2]||1)/2):new D((t.a[0]+t.b[0])/2,(t.a[1]+t.b[1])/2,(t.a[2]+t.b[2])/2);n.project(this._camera);let s=this._renderer.domElement.getBoundingClientRect();return{partId:e,x:(n.x+1)*.5*s.width,y:(-n.y+1)*.5*s.height,visible:n.z>-1&&n.z<1}}goToViewpoint(e){this._assertMounted(),this.interruptBuild();let t=sa[e];if(!t)throw new mt("E_UNSUPPORTED_VIEWPOINT",`\u672A\u77E5\u89C2\u5BDF\u70B9 ${e}`,{id:e});if(t.kind==="inside"&&this._state.mode!=="inside")throw new mt("E_UNSUPPORTED_VIEWPOINT","\u5185\u90E8\u89C2\u5BDF\u70B9\u4EC5\u5728 inside \u6A21\u5F0F\u4E0B\u53EF\u7528",{id:e,mode:this._state.mode});if(t.kind==="outside"&&this._state.mode==="inside")throw new mt("E_UNSUPPORTED_VIEWPOINT","\u5185\u90E8\u6A21\u5F0F\u8BF7\u5148\u9000\u51FA\u518D\u5207\u5916\u90E8\u89C2\u5BDF\u70B9",{id:e,mode:this._state.mode});return this._transitionTo(e),this._state.viewpoint=e,e}resetView(e="all"){return this._assertMounted(),(e==="camera"||e==="all")&&(this._applyViewpointImmediate(this._state.mode==="inside"?"inside-entry":"outside-hero"),this._emit("viewpointChange",{viewpoint:this._state.viewpoint,reason:"reset"})),(e==="selection"||e==="all")&&this.selectPart(null),this._requestRender(),this.getState()}setVisibility(e){if(this._assertMounted(),this.interruptBuild(),!u_.includes(e))throw new mt("E_INVALID_ARG",`\u672A\u77E5\u53EF\u89C1\u6027 ${e}`,{v:e});return this._state.visibility=e,this._applyVisibility(),e}setColors(e={}){this._assertMounted();for(let t of["roof","wall"])if(e[t]!=null){let n=new Be(e[t]);this._colors[t]=n.getHex()}return this._applyColors(),{...this._colors}}setParams(e,t={}){this._assertMounted();let n=Bh(this._params,e||{}),s=sn(n),r={hash:this._hash,stats:this._structure?this._structure.stats:null};if(this._params=n,this._rebuild(t.reason||"setParams"),r.hash===this._hash)return{changed:!1,hash:this._hash,params:this._params,stats:this._structure.stats};this._state.mode!=="inside"&&this._refit(),this._applyExplode(this._state.explode||0),this._reveal();let o={hash:this._hash,params:this._params,derived:this._derived,stats:this._structure.stats,previous:r.stats,errors:s.errors,reason:t.reason||"setParams"};return this._emit("structureChange",o),this._requestRender(),o}_refit(){let{L:e,W:t,H:n}=this._siteDims();if(this._cam.kind!=="outside")return;let s=(Math.max(e,t*1.35)*.8+18)*(sa[this._state.viewpoint]?.zoom||.95);this._cam.target=[e/2,n*.52,t/2],this._cam.dist=s,this._applyCamera()}setReducedMotion(e){if(this._reduced=!!e,this._state.reducedMotion=this._reduced,this._reduced){if(this._buildAnim&&(this._buildAnim=null,this._setProgress(1)),this._explodeAnim){let t=this._explodeAnim.to;this._explodeAnim=null,this._state.explode=t,this._applyExplode(t)}if(this._transition){let t=this._transition;this._transition=null,this._applyCamParams(t.view),this._applyCamera(),this._emit("viewpointChange",{viewpoint:t.id,reason:"reduced-motion"})}}return this._requestRender(),this._reduced}pause(){return this._state.paused=!0,this._raf&&(cancelAnimationFrame(this._raf),this._raf=0),this._state.paused}resume(){return this._state.paused=!1,this._requestRender(),!0}getState(){let e=this._state;return Object.freeze({mounted:e.mounted,mode:e.mode,progress:e.progress,phase:e.phase,selectedPartId:e.selectedPartId,viewpoint:e.viewpoint,quality:e.quality,paused:e.paused,reducedMotion:e.reducedMotion,visibility:e.visibility,explode:e.explode,fallback:e.fallback,hash:this._hash,apiVersion:il})}getDiagnostics(){let e=this._renderer,t=e?e.info:null;return{apiVersion:il,hash:this._hash,tier:this._tier,dpr:e?e.getPixelRatio():0,shadows:!!(e&&e.shadowMap.enabled),fps:Math.round(this._fps*10)/10,rafTotal:this._rafCount,rafPending:!!this._raf,renderCalls:this._stats.calls,triangles:this._stats.triangles,memory:t?{geometries:t.memory.geometries,textures:t.memory.textures}:null,instances:Array.from(this._groupMap.values()).reduce((n,s)=>n+s.members.length,0),groups:this._groupMap.size,drawBudget:{calls:this._stats.calls,limitMid:40,limitHigh:70},parts:this._partIndex.size,derived:this._derived?{frames:this._derived.frames,columns:this._derived.columns}:null,members:this._structure?this._structure.members.length:0,stats:this._structure?this._structure.stats:null,rebuilds:this._rebuildCount||0,offscreen:this._offscreen,heap:typeof performance<"u"&&performance.memory?performance.memory.usedJSHeapSize:null}}_assertMounted(){if(this._disposed)throw new mt("E_DISPOSED","\u5B9E\u4F8B\u5DF2\u9500\u6BC1");if(!this._mounted)throw new mt("E_INVALID_ARG","\u573A\u666F\u5C1A\u672A mount")}dispose(){if(this._disposed)return!0;this._disposed=!0,this._mounted=!1,this._state.mounted=!1,this._raf&&cancelAnimationFrame(this._raf),this._zeroTimer&&cancelAnimationFrame(this._zeroTimer),this._raf=0,this._zeroTimer=0,this._ro&&this._ro.disconnect(),this._io&&this._io.disconnect(),this._onVis&&document.removeEventListener("visibilitychange",this._onVis),this._onResize&&window.removeEventListener("resize",this._onResize);let e=this._renderer?this._renderer.domElement:null;e&&(this._handlers&&(e.removeEventListener("pointerdown",this._handlers.down),e.removeEventListener("pointermove",this._handlers.move),e.removeEventListener("pointerup",this._handlers.up),e.removeEventListener("wheel",this._handlers.wheel)),this._onCtxLost&&e.removeEventListener("webglcontextlost",this._onCtxLost),this._onCtxRestored&&e.removeEventListener("webglcontextrestored",this._onCtxRestored));for(let t of this._groupMap.values())this._scene.remove(t.mesh),t.mesh.dispose();if(this._groupMap.clear(),this._ground&&(this._scene.remove(this._ground),this._ground.geometry.dispose(),this._ground.material.dispose()),this._site&&(this._scene.remove(this._site),this._site.geometry.dispose(),this._site.material.dispose()),this._sun&&this._sun.shadow&&this._sun.shadow.map&&this._sun.shadow.map.dispose(),this._geoms){for(let t of Object.values(this._geoms))t.dispose();this._geoms=null}for(let t of this._materials.values())t.dispose();return this._materials.clear(),this._renderer&&(this._renderer.dispose(),this._renderer.forceContextLoss?.(),e&&e.parentNode&&e.parentNode.removeChild(e)),this._renderer=null,this._scene=null,this._camera=null,this._container=null,this._listeners.clear(),Is===this&&(Is=null),!0}};function Bh(i,e){let t=Array.isArray(i)?i.slice():{...i};for(let[n,s]of Object.entries(e||{}))s&&typeof s=="object"&&!Array.isArray(s)&&i&&typeof i[n]=="object"&&!Array.isArray(i[n])?t[n]=Bh(i[n],s):t[n]=s;return t}function zh(i={}){if(Is&&!Is._disposed)throw new mt("E_DUPLICATE_INSTANCE","\u5DF2\u5B58\u5728\u672A\u9500\u6BC1\u7684\u573A\u666F\u5B9E\u4F8B");let e=new al;return Is=e,i.container&&e.mount(i.container,i),e}var gx=Object.fromEntries(Object.entries(sa).map(([i,e])=>[i,{kind:e.kind,label:e.label}]));var et={GEOMETRIC:"GEOMETRIC",ENGINEER_REVIEW:"ENGINEER_REVIEW"};var __={"single-skin":["\u5355\u5C42\u5F69\u94A2\u677F","Single-skin steel sheet"],"double-skin":["\u53CC\u5C42\u5F69\u94A2\u677F","Double-skin steel sheet"],sandwich:["\u5939\u82AF\u677F","Sandwich panel"],none:["\u65E0","None"]};function ra(i,e="zh"){let t=__[i];return t?e==="en"?t[1]:t[0]:String(i)}var kh={STEEL:{zh:"\u4E3B\u4F53\u94A2\u7ED3\u6784",en:"Main steel structure"},ENVELOPE:{zh:"\u56F4\u62A4\u6750\u6599",en:"Envelope / cladding"},FITOUT:{zh:"\u914D\u5957\u6750\u6599",en:"Accessories"}},ke=i=>Math.round(i*100)/100,aa=(i,e,t)=>`${i} ${i===1?e:t}`;function it(i){return{id:i.id,nameZh:i.nameZh,nameEn:i.nameEn,catZh:kh[i.cat].zh,catEn:kh[i.cat].en,cat:i.cat,unitZh:i.unitZh,unitEn:i.unitEn,qty:i.qty===null||i.qty===void 0?null:Number.isInteger(i.qty)?i.qty:ke(i.qty),state:i.state,basisZh:i.basisZh,basisEn:i.basisEn,noteZh:i.noteZh||"",noteEn:i.noteEn||"",hintZh:i.hintZh||"",hintEn:i.hintEn||""}}function Gh(i,e){let t=[],n=e.length,s=e.width,r=e.eaveHeight;t.push(it({id:"A01",cat:"STEEL",nameZh:"\u94A2\u67F1",nameEn:"Steel column",unitZh:"\u6839",unitEn:"pcs",qty:e.columns,state:et.GEOMETRIC,basisZh:`\u6980\u6570 ${e.frames} \xD7 \u6BCF\u6980\u67F1\u6570 ${e.spans+1}\uFF08${e.spans} \u8DE8\uFF0C${e.bays} \u4E2A\u67F1\u8DDD\u5747\u5206 ${n} m\uFF0C\u67F1\u8DDD ${ke(e.bay)} m\uFF09`,basisEn:`${aa(e.frames,"frame","frames")} \xD7 ${aa(e.spans+1,"column","columns")} per frame (${aa(e.spans,"span","spans")}, ${aa(e.bays,"bay","bays")} dividing ${n} m evenly, bay spacing ${ke(e.bay)} m)`,noteZh:"\u4E0D\u542B\u67F1\u622A\u9762\u4E0E\u5355\u91CD\uFF0C\u89C1 A12",noteEn:"Section & weight excluded, see A12"})),t.push(it({id:"A02",cat:"STEEL",nameZh:"\u521A\u67B6\u659C\u6881\uFF08\u6309\u6980\uFF09",nameEn:"Portal rafter (per frame)",unitZh:"\u6980",unitEn:"frames",qty:e.frames,state:et.GEOMETRIC,basisZh:`\u6BCF\u6980\u4E00\u5957\u53CC\u5761\u659C\u6881\uFF1B\u6980\u6570 = \u67F1\u8DDD\u6570 ${e.bays} + 1`,basisEn:`One gable rafter set per frame; frames = ${e.bays} bays + 1`,noteZh:`\u6881\u6BB5\u6570 ${e.frames*2} \u6BB5\uFF08\u6BCF\u6980 2 \u6BB5\uFF09\uFF0C\u5355\u6BB5\u957F\u5EA6 = \u5355\u5761\u5C55\u5F00\u957F ${ke(e.slopeLength)} m`,noteEn:`${e.frames*2} rafter segments (2 per frame), each \u2248 ${ke(e.slopeLength)} m slope length`})),t.push(it({id:"A03",cat:"STEEL",nameZh:"\u5C4B\u9762\u6AA9\u6761",nameEn:"Roof purlin",unitZh:"\u6839",unitEn:"pcs",qty:e.purlin.lines,state:et.GEOMETRIC,basisZh:`\u6CBF\u5761\u6BCF ${e.purlin.spacing} m \u4E00\u9053\uFF1A\u5355\u5761 ${e.purlin.rowsPerSlope} \u9053\uFF0C\u4E24\u5761\u5171\u7528\u5C4B\u810A\u4E00\u9053 \u2192 ${e.purlin.rowsPerSlope}\xD72-1 = ${e.purlin.lines} \u6839\uFF1B\u5355\u6839\u957F = L + 2\xD7\u5C71\u5899\u6311\u51FA = ${ke(n+2*i.dims.gableOverhang)} m`,basisEn:`Rows at ${e.purlin.spacing} m along slope: ${e.purlin.rowsPerSlope} per slope, ridge shared \u2192 ${e.purlin.rowsPerSlope}\xD72-1 = ${e.purlin.lines} lines; each ${ke(n+2*i.dims.gableOverhang)} m`,noteZh:`\u6AA9\u6761\u603B\u957F ${ke(e.purlin.length)} m`,noteEn:`Total length ${ke(e.purlin.length)} m`})),t.push(it({id:"A04",cat:"STEEL",nameZh:"\u5899\u9762\u6AA9\u6761\uFF08\u5899\u6881\uFF09",nameEn:"Wall girt",unitZh:"\u6839",unitEn:"pcs",qty:e.girt.pieces,state:et.GEOMETRIC,basisZh:`\u6CBF\u9AD8\u6BCF ${e.girt.spacing} m \u4E00\u9053\uFF1A${e.girt.rows} \u9053 \xD7 \u56DB\u9762\u5899 = ${e.girt.rows}\xD74 = ${e.girt.pieces} \u6839\uFF1B\u603B\u957F = \u9053\u6570 \xD7 \u5468\u957F ${ke(e.perimeter)} m = ${ke(e.girt.length)} m`,basisEn:`Rows at ${e.girt.spacing} m: ${e.girt.rows} rows \xD7 4 walls = ${e.girt.pieces}; total = ${ke(e.girt.length)} m along ${ke(e.perimeter)} m perimeter`})),t.push(it({id:"A05",cat:"STEEL",nameZh:"\u67F1\u95F4\u652F\u6491\uFF08\u659C\u6746\uFF09",nameEn:"Column bracing (diagonal)",unitZh:"\u6839",unitEn:"pcs",qty:e.brace.diagonals,state:et.GEOMETRIC,basisZh:`\u652F\u6491\u8DE8 ${e.brace.bays.join("/")}\uFF08\u7AEF\u8DE8 + \u6BCF\u9694 ${i.structure.braceEveryN} \u8DE8\uFF09\xD7 \u4E24\u4FA7\u67F1\u5217 \xD7 \u6BCF\u5904 X \u6491 2 \u6839 = ${e.brace.bays.length}\xD72\xD72 = ${e.brace.diagonals} \u6839\uFF1B\u5355\u6839\u957F \u221A(\u67F1\u8DDD\xB2+\u6A90\u9AD8\xB2) = ${ke(e.brace.diagonalLength)} m`,basisEn:`Braced bays ${e.brace.bays.map(h=>`No.${h}`).join(" & ")} \xD7 2 side planes \xD7 2 diagonals = ${e.brace.diagonals}; each ${ke(e.brace.diagonalLength)} m`,noteZh:`\u603B\u957F ${ke(e.brace.diagonals*e.brace.diagonalLength)} m`,noteEn:`Total ${ke(e.brace.diagonals*e.brace.diagonalLength)} m`})),t.push(it({id:"A06",cat:"STEEL",nameZh:"\u5C4B\u9762\u6C34\u5E73\u652F\u6491\uFF08\u659C\u6746\uFF09",nameEn:"Roof bracing (diagonal)",unitZh:"\u6839",unitEn:"pcs",qty:e.roofBrace.diagonals,state:et.GEOMETRIC,basisZh:`\u652F\u6491\u8DE8\u6240\u5728\u6980\u95F4 \xD7 \u4E24\u5761 \xD7 \u6BCF\u5904 2 \u6839 = ${e.brace.bays.length}\xD72\xD72 = ${e.roofBrace.diagonals} \u6839\uFF1B\u5355\u6839\u957F \u221A(\u67F1\u8DDD\xB2+\u5355\u5761\u5C55\u5F00\u957F\xB2) = ${ke(e.roofBrace.diagonalLength)} m`,basisEn:`${e.brace.bays.length} braced bays \xD7 2 slopes \xD7 2 = ${e.roofBrace.diagonals}; each ${ke(e.roofBrace.diagonalLength)} m`})),t.push(it({id:"A07",cat:"STEEL",nameZh:"\u7CFB\u6746",nameEn:"Tie rod / strut",unitZh:"\u6839",unitEn:"pcs",qty:e.tie.lines,state:et.GEOMETRIC,basisZh:`\u6A90\u53E3 2 \u9053 + \u5C4B\u810A 1 \u9053\uFF0C\u6CBF\u5168\u957F ${n} m\uFF1A${e.tie.lines} \u6839\uFF0C\u603B\u957F ${ke(e.tie.length)} m`,basisEn:`2 eave lines + 1 ridge line along ${n} m: ${e.tie.lines} pcs, total ${ke(e.tie.length)} m`})),t.push(it({id:"A08",cat:"STEEL",nameZh:"\u8FDE\u63A5\u677F / \u8282\u70B9\u677F",nameEn:"Connection plate",unitZh:"\u5757",unitEn:"pcs",qty:null,state:et.ENGINEER_REVIEW,basisZh:"\u6570\u91CF\u53D6\u51B3\u4E8E\u8282\u70B9\u8BBE\u8BA1\u4E0E\u62FC\u63A5\u4F4D\u7F6E\uFF0C\u51E0\u4F55\u65E0\u6CD5\u552F\u4E00\u786E\u5B9A",basisEn:"Quantity depends on joint design; not derivable from geometry",noteZh:"\u5F85\u5DE5\u7A0B\u5E08\u786E\u8BA4",noteEn:"TBC by engineer",hintZh:`\u53C2\u8003\uFF1A\u6881\u67F1\u8282\u70B9\u7EA6 ${e.frames*2} \u5904\u3001\u5C4B\u810A ${e.frames} \u5904\u3001\u67F1\u811A ${e.columns} \u5904`,hintEn:`Ref: ~${e.frames*2} knee joints, ${e.frames} ridge joints, ${e.columns} bases`})),t.push(it({id:"A09",cat:"STEEL",nameZh:"\u9AD8\u5F3A\u87BA\u6813",nameEn:"High-strength bolt",unitZh:"\u5957",unitEn:"sets",qty:null,state:et.ENGINEER_REVIEW,basisZh:"\u87BA\u6813\u89C4\u683C\u3001\u7B49\u7EA7\u3001\u6BCF\u8282\u70B9\u6570\u91CF\u987B\u6309\u8282\u70B9\u8BBE\u8BA1\u4E0E\u53D7\u529B\u786E\u5B9A\uFF0C\u7981\u6B62\u6309\u7ECF\u9A8C\u5957\u6570",basisEn:"Grade and count per joint require joint design and forces; rule-of-thumb quantities are not permitted",noteZh:"\u5F85\u5DE5\u7A0B\u5E08\u786E\u8BA4",noteEn:"TBC by engineer"})),t.push(it({id:"A10",cat:"STEEL",nameZh:"\u666E\u901A\u87BA\u6813",nameEn:"Ordinary bolt",unitZh:"\u5957",unitEn:"sets",qty:null,state:et.ENGINEER_REVIEW,basisZh:"\u6AA9\u6761/\u5899\u6881\u8FDE\u63A5\u87BA\u6813\u6570\u91CF\u53D6\u51B3\u4E8E\u8FDE\u63A5\u6784\u9020\u4E0E\u95F4\u8DDD\uFF0C\u987B\u5DE5\u7A0B\u5E08\u786E\u8BA4",basisEn:"Purlin/girt fastener count depends on connection detailing",noteZh:"\u5F85\u5DE5\u7A0B\u5E08\u786E\u8BA4",noteEn:"TBC by engineer",hintZh:`\u53C2\u8003\uFF1A\u6AA9\u6761 ${e.purlin.lines} \u6839\u3001\u5899\u6881 ${e.girt.pieces} \u6839\xD7\u6BCF\u6839\u8FDE\u63A5\u70B9\u6570\uFF08\u672A\u5B9A\uFF09`,hintEn:`Ref: ${e.purlin.lines} purlins, ${e.girt.pieces} girts \xD7 fasteners per span (undefined)`})),t.push(it({id:"A11",cat:"STEEL",nameZh:"\u5730\u811A\u87BA\u6813",nameEn:"Anchor bolt",unitZh:"\u5957",unitEn:"sets",qty:null,state:et.ENGINEER_REVIEW,basisZh:"\u67F1\u811A\u6570\u91CF\u51E0\u4F55\u53EF\u63A8\uFF08"+e.columns+" \u4E2A\uFF09\uFF0C\u4F46\u6BCF\u67F1\u811A\u87BA\u6813\u6570\u91CF\u4E0E\u89C4\u683C\u987B\u6309\u67F1\u811A\u8282\u70B9\u53CA\u57FA\u7840\u8BBE\u8BA1\u786E\u5B9A",basisEn:`${e.columns} column bases are known; bolts per base require base-plate and foundation design`,noteZh:"\u5F85\u5DE5\u7A0B\u5E08\u786E\u8BA4",noteEn:"TBC by engineer"})),t.push(it({id:"A12",cat:"STEEL",nameZh:"\u4E3B\u4F53\u94A2\u7ED3\u6784\u94A2\u6750\u91CD\u91CF",nameEn:"Main steel weight (t)",unitZh:"t",unitEn:"t",qty:null,state:et.ENGINEER_REVIEW,basisZh:"\u91CD\u91CF = \u03A3(\u6784\u4EF6\u957F\u5EA6\xD7\u622A\u9762\u5355\u4F4D\u91CD\u91CF)\uFF0C\u622A\u9762\u9009\u578B\u987B\u7ED3\u6784\u8BA1\u7B97\u540E\u786E\u5B9A\uFF0C\u672C\u6A21\u5757\u4E0D\u9884\u8BBE\u89C4\u683C",basisEn:"Weight = \u03A3(length \xD7 unit mass); sections require structural design, not preset here",noteZh:"\u5F85\u5DE5\u7A0B\u5E08\u786E\u8BA4\uFF08\u9700\u622A\u9762\u9009\u578B\uFF09",noteEn:"TBC by engineer (sections required)"})),t.push(it({id:"B01",cat:"ENVELOPE",nameZh:"\u5C4B\u9762\u677F",nameEn:"Roof panel",unitZh:"m\xB2",unitEn:"m\xB2",qty:e.roofArea,state:et.GEOMETRIC,basisZh:`\u4E24\u5761\u5C55\u5F00\uFF1A2 \xD7 \u5355\u5761\u5C55\u5F00\u957F ${ke(e.slopeLength)} \xD7 (L + 2\xD7\u5C71\u5899\u6311\u51FA) = 2\xD7${ke(e.slopeLength)}\xD7${ke(n+2*i.dims.gableOverhang)}`,basisEn:`2 slopes: 2 \xD7 ${ke(e.slopeLength)} m \xD7 ${ke(n+2*i.dims.gableOverhang)} m`,noteZh:"\u4E0D\u542B\u642D\u63A5\u4E0E\u635F\u8017\uFF08\u5F85\u5DE5\u827A\u786E\u8BA4\uFF09",noteEn:"Excludes laps and waste"})),t.push(it({id:"B02",cat:"ENVELOPE",nameZh:"\u5899\u9762\u677F\uFF08\u6263\u9664\u6D1E\u53E3\uFF09",nameEn:"Wall panel (net of openings)",unitZh:"m\xB2",unitEn:"m\xB2",qty:e.wallPanelArea,state:et.GEOMETRIC,basisZh:`\u6BDB\u9762\u79EF = \u5468\u957F ${ke(e.perimeter)}\xD7\u6A90\u9AD8 ${r} + \u5C71\u5899\u4E09\u89D2 ${ke(e.gableAreaTotal)} = ${ke(e.wallGrossArea)}\uFF1B\u6263\u6D1E\u53E3 ${ke(e.openingsArea)} \u2192 ${ke(e.wallPanelArea)}`,basisEn:`Gross = ${ke(e.perimeter)}\xD7${r} + gables ${ke(e.gableAreaTotal)} = ${ke(e.wallGrossArea)}; minus openings ${ke(e.openingsArea)} \u2192 ${ke(e.wallPanelArea)}`,noteZh:"\u4E0D\u542B\u642D\u63A5\u4E0E\u635F\u8017",noteEn:"Excludes laps and waste"}));let o=i.envelope.wall.material!=="single-skin"||i.envelope.roof.material!=="single-skin";t.push(it({id:"B03",cat:"ENVELOPE",nameZh:"\u4FDD\u6E29\u6750\u6599",nameEn:"Insulation",unitZh:"m\xB2",unitEn:"m\xB2",qty:o?e.roofArea+e.wallPanelArea:0,state:et.GEOMETRIC,basisZh:o?"\u4FDD\u6E29\u6309\u5939\u82AF\u677F\u914D\u7F6E\uFF0C\u9762\u79EF = \u5C4B\u9762\u677F + \u5899\u9762\u677F\uFF08\u540C\u4E00\u5757\u677F\u5185\u4FDD\u6E29\uFF09":"\u5F53\u524D\u9009\u578B\u4E3A\u5355\u5C42\u5F69\u94A2\u677F\uFF0C\u65E0\u72EC\u7ACB\u4FDD\u6E29\u5C42\uFF1B\u5982\u9009\u5939\u82AF\u677F\u5219\u540C\u5C4B\u9762\u677F+\u5899\u9762\u677F\u9762\u79EF",basisEn:o?"Sandwich panel: insulation area = roof + wall panel area":"Single-skin selected: no separate insulation layer; if a sandwich panel is chosen, area = roof + wall panel area",noteZh:o?"\u539A\u5EA6/\u5BB9\u91CD\u5F85\u5DE5\u7A0B\u5E08\u786E\u8BA4":"\u672A\u9009\u7528\u4FDD\u6E29\u7CFB\u7EDF",noteEn:o?"Thickness/density TBC":"Not selected"})),t.push(it({id:"B04",cat:"ENVELOPE",nameZh:"\u91C7\u5149\u677F / \u91C7\u5149\u5E26",nameEn:"Skylight panel",unitZh:"m\xB2",unitEn:"m\xB2",qty:e.skylightArea,state:et.GEOMETRIC,basisZh:`\u6309\u914D\u7F6E\u91C7\u5149\u5E26\uFF1A\u03A3(\u5BBD\xD7\u957F\xD7\u6570\u91CF) = ${e.skylightArea===0?"0\uFF08\u672A\u914D\u7F6E\uFF09":ke(e.skylightArea)}`,basisEn:`\u03A3(width\xD7length\xD7qty) = ${e.skylightArea===0?"0 (not configured)":ke(e.skylightArea)}`})),t.push(it({id:"B05",cat:"ENVELOPE",nameZh:"\u5C4B\u810A\u677F",nameEn:"Ridge cap",unitZh:"m",unitEn:"m",qty:e.ridgeLength,state:et.GEOMETRIC,basisZh:`\u5C4B\u810A\u901A\u957F = L + 2\xD7\u5C71\u5899\u6311\u51FA = ${n} + ${2*i.dims.gableOverhang} = ${ke(e.ridgeLength)} m`,basisEn:`L + 2\xD7gable overhang = ${n} + ${2*i.dims.gableOverhang} = ${ke(e.ridgeLength)} m`})),t.push(it({id:"B06",cat:"ENVELOPE",nameZh:"\u5305\u8FB9\u6536\u8FB9",nameEn:"Flashing / trim",unitZh:"m",unitEn:"m",qty:null,state:et.ENGINEER_REVIEW,basisZh:"\u957F\u5EA6\u53D6\u51B3\u4E8E\u6A90\u53E3\u3001\u5C71\u5899\u3001\u8F6C\u89D2\u7684\u7EC6\u90E8\u505A\u6CD5\u4E0E\u642D\u63A5\u6536\u53E3\u65B9\u5F0F\uFF0C\u987B\u6309\u8BE6\u56FE\u9010\u6BB5\u5C55\u5F00\uFF0C\u51E0\u4F55\u65E0\u6CD5\u552F\u4E00\u786E\u5B9A",basisEn:"Length depends on eave, rake and corner detailing and laps; requires shop detailing",noteZh:"\u5F85\u5DE5\u7A0B\u5E08\u786E\u8BA4",noteEn:"TBC by engineer"})),t.push(it({id:"B07",cat:"ENVELOPE",nameZh:"\u5929\u6C9F",nameEn:"Gutter",unitZh:"m",unitEn:"m",qty:e.gutterLength,state:et.GEOMETRIC,basisZh:i.envelope.gutter?"\u4E24\u4FA7\u6A90\u53E3\u901A\u957F\uFF1A2\xD7L":"\u672A\u914D\u7F6E\u5929\u6C9F",basisEn:i.envelope.gutter?"Both eaves: 2\xD7L":"Not configured"})),t.push(it({id:"B08",cat:"ENVELOPE",nameZh:"\u843D\u6C34\u7BA1",nameEn:"Downspout",unitZh:"\u6839",unitEn:"pcs",qty:null,state:et.ENGINEER_REVIEW,basisZh:"\u6839\u6570\u4E0E\u5355\u6839\u957F\u5EA6\u53D6\u51B3\u4E8E\u6C47\u6C34\u9762\u79EF\u3001\u5F53\u5730\u964D\u96E8\u5F3A\u5EA6\u4E0E\u5929\u6C9F\u5206\u6BB5\u505A\u6CD5\uFF0C\u987B\u5DE5\u7A0B\u5E08\u6309\u6392\u6C34\u8BBE\u8BA1\u786E\u5B9A",basisEn:"Drop count and length depend on catchment area, local rainfall intensity and gutter layout",noteZh:"\u5F85\u5DE5\u7A0B\u5E08\u786E\u8BA4",noteEn:"TBC by engineer"})),t.push(it({id:"B09",cat:"ENVELOPE",nameZh:"\u5BC6\u5C01\u6750\u6599",nameEn:"Sealant",unitZh:"m",unitEn:"m",qty:null,state:et.ENGINEER_REVIEW,basisZh:"\u7528\u91CF\u53D6\u51B3\u4E8E\u677F\u7F1D\u9053\u6570\u3001\u6536\u53E3\u8282\u70B9\u505A\u6CD5\u4E0E\u5BC6\u5C01\u80F6\u89C4\u683C\uFF0C\u4E0D\u6309\u9762\u79EF\u7CFB\u6570\u6298\u7B97",basisEn:"Quantity depends on joint runs, sealant type and detailing; no area coefficient used",noteZh:"\u5F85\u5DE5\u7A0B\u5E08\u786E\u8BA4",noteEn:"TBC by engineer"})),t.push(it({id:"B10",cat:"ENVELOPE",nameZh:"\u81EA\u653B\u87BA\u9489",nameEn:"Self-drilling screw",unitZh:"\u9897",unitEn:"pcs",qty:null,state:et.ENGINEER_REVIEW,basisZh:"\u6570\u91CF\u53D6\u51B3\u4E8E\u677F\u578B\u3001\u6AA9\u6761\u4E0E\u5899\u6881\u95F4\u8DDD\u3001\u6BCF\u6CE2\u8FDE\u63A5\u70B9\u5E03\u7F6E\uFF0C\u987B\u5DE5\u7A0B\u5E08\u6309\u56F4\u62A4\u8BE6\u56FE\u786E\u5B9A",basisEn:"Count depends on panel profile, purlin/girt spacing and fixings per rib",noteZh:"\u5F85\u5DE5\u7A0B\u5E08\u786E\u8BA4",noteEn:"TBC by engineer"}));let a=i.openings.doors.map((h,d)=>it({id:`C0${d+1}`,cat:"FITOUT",nameZh:Vh(h.type,"zh"),nameEn:Vh(h.type,"en"),unitZh:"\u6A18",unitEn:"pcs",qty:h.qty||1,state:et.GEOMETRIC,basisZh:`\u5BA2\u6237\u914D\u7F6E\uFF1A${h.width}\xD7${h.height} m\uFF0C\u4F4D\u4E8E${oa(h.wall,"zh")}\uFF0C\u8DDD\u5899\u7AEF ${h.offset} m`,basisEn:`Customer-configured: ${h.width}\xD7${h.height} m on ${oa(h.wall,"en")}, ${h.offset} m from wall end`}));t.push(...a);let l=i.openings.windows.map((h,d)=>it({id:`C1${d}`,cat:"FITOUT",nameZh:Hh(h.type,"zh"),nameEn:Hh(h.type,"en"),unitZh:"\u6A18",unitEn:"pcs",qty:h.qty||1,state:et.GEOMETRIC,basisZh:`\u5BA2\u6237\u914D\u7F6E\uFF1A${h.width}\xD7${h.height} m\uFF0C\u7A97\u53F0 ${h.sill} m\uFF0C\u4F4D\u4E8E${oa(h.wall,"zh")}`,basisEn:`Customer-configured: ${h.width}\xD7${h.height} m, sill ${h.sill} m on ${oa(h.wall,"en")}`}));t.push(...l),i.extras.canopy.enabled&&t.push(it({id:"C20",cat:"FITOUT",nameZh:"\u96E8\u68DA",nameEn:"Canopy",unitZh:"\u5957",unitEn:"sets",qty:i.extras.canopy.qty,state:et.GEOMETRIC,basisZh:`\u5BA2\u6237\u914D\u7F6E\uFF1A${i.extras.canopy.width}\xD7${i.extras.canopy.depth} m \xD7 ${i.extras.canopy.qty} \u5957\uFF0C\u6295\u5F71\u9762\u79EF ${ke(e.canopyArea)} m\xB2`,basisEn:`Customer-configured: ${i.extras.canopy.width}\xD7${i.extras.canopy.depth} m \xD7 ${i.extras.canopy.qty}; area ${ke(e.canopyArea)} m\xB2`})),i.extras.ventilatorQty>0&&t.push(it({id:"C21",cat:"FITOUT",nameZh:"\u901A\u98CE\u5668",nameEn:"Ventilator",unitZh:"\u53F0",unitEn:"pcs",qty:i.extras.ventilatorQty,state:et.GEOMETRIC,basisZh:"\u5BA2\u6237\u914D\u7F6E\u6570\u91CF",basisEn:"Configured quantity"})),i.crane.enabled&&t.push(it({id:"C22",cat:"FITOUT",nameZh:"\u540A\u8F66\u6881 / \u725B\u817F / \u8F68\u9053",nameEn:"Crane beam / bracket / rail",unitZh:"\u5957",unitEn:"sets",qty:null,state:et.ENGINEER_REVIEW,basisZh:`\u767B\u8BB0\u9700\u6C42 ${i.crane.tonnage} t\uFF1B\u540A\u8F66\u6881\u9009\u578B\u3001\u725B\u817F\u8282\u70B9\u4E0E\u8F68\u9053\u957F\u5EA6\u9700\u7ED3\u6784\u8BA1\u7B97\u786E\u5B9A`,basisEn:`Demand ${i.crane.tonnage} t; beam selection, bracket and rail length require structural design`,noteZh:"\u5F85\u5DE5\u7A0B\u5E08\u786E\u8BA4",noteEn:"TBC by engineer"})),(i.extras.mezzanine||i.extras.office)&&t.push(it({id:"C23",cat:"FITOUT",nameZh:"\u5939\u5C42 / \u529E\u516C\u533A\u94A2\u7ED3\u6784",nameEn:"Mezzanine / office steel",unitZh:"\u5957",unitEn:"sets",qty:null,state:et.ENGINEER_REVIEW,basisZh:"\u5939\u5C42/\u529E\u516C\u533A\u5E03\u5C40\u4E0E\u6881\u677F\u4F53\u7CFB\u672A\u5B9A\uFF0C\u987B\u5EFA\u7B51\u4E0E\u7ED3\u6784\u5171\u540C\u786E\u8BA4",basisEn:"Mezzanine/office layout and framing not defined",noteZh:"\u5F85\u5DE5\u7A0B\u5E08\u786E\u8BA4",noteEn:"TBC by engineer"}));let c={GEOMETRIC:0,ENGINEER_REVIEW:0};for(let h of t)c[h.state]+=1;return{rows:t,byState:c,note:"ENGINEER_REVIEW \u884C\u4E00\u5F8B\u4E0D\u7ED9\u6570\u91CF\u3001\u4E0D\u7ED9\u7ECF\u9A8C\u7CFB\u6570\uFF0C\u754C\u9762\u4E0E\u5BFC\u51FA\u7EDF\u4E00\u663E\u793A\u300C\u5F85\u5DE5\u7A0B\u5E08\u786E\u8BA4\u300D\u3002"}}function Vh(i,e){return({rolling:["\u5377\u5E18\u95E8","Rolling shutter door"],sliding:["\u63A8\u62C9\u95E8","Sliding door"],personnel:["\u4EBA\u884C\u95E8","Personnel door"]}[i]||["\u95E8","Door"])[e==="en"?1:0]}function Hh(i,e){return({window:["\u666E\u901A\u7A97","Window"],strip:["\u6761\u5F62\u7A97","Strip window"],skylight:["\u91C7\u5149\u5E26","Skylight band"]}[i]||["\u7A97","Window"])[e==="en"?1:0]}function oa(i,e){return({front:["\u6B63\u7ACB\u9762\uFF08\u524D\u5899\uFF09","Front wall"],back:["\u80CC\u7ACB\u9762\uFF08\u540E\u5899\uFF09","Back wall"],left:["\u5DE6\u5C71\u5899","Left gable wall"],right:["\u53F3\u5C71\u5899","Right gable wall"]}[i]||["\u5899","Wall"])[e==="en"?1:0]}var di="#1f2937";var xt="#0f62fe",fi="#ffffff";function nn(i,e=2){return(Math.abs(i)<1e-9?0:i).toFixed(e).replace(/\.?0+$/,"")||"0"}var Ke={line:(i,e,t,n,s=.05,r=null)=>({t:"line",x1:i,y1:e,x2:t,y2:n,w:s,dash:r}),rect:(i,e,t,n,s=.08,r=null,o=null)=>({t:"rect",x:i,y:e,w:t,h:n,sw:s,fill:r,dash:o}),poly:(i,e=.05,t=null)=>({t:"poly",pts:i,w:e,dash:t}),circle:(i,e,t,n=.05,s=null)=>({t:"circle",cx:i,cy:e,r:t,w:n,fill:s}),text:(i,e,t,n,s={})=>({t:"text",x:i,y:e,s:t,size:n,anchor:s.anchor||"middle",weight:s.weight||"normal",color:s.color||di,rot:s.rot||0,baseline:s.baseline||"middle"}),dimH:(i,e,t,n,s)=>[{t:"line",x1:i,y1:t,x2:e,y2:t,w:.03,color:xt},{t:"line",x1:i-.18,y1:t-.3,x2:i+.18,y2:t+.3,w:.03,color:xt},{t:"line",x1:e-.18,y1:t-.3,x2:e+.18,y2:t+.3,w:.03,color:xt},{t:"text",x:(i+e)/2,y:t+.55,s:n,size:s,anchor:"middle",color:xt}],dimV:(i,e,t,n,s)=>[{t:"line",x1:t,y1:i,x2:t,y2:e,w:.03,color:xt},{t:"line",x1:t-.3,y1:i,x2:t+.3,y2:i,w:.03,color:xt},{t:"line",x1:t-.3,y1:e,x2:t+.3,y2:e,w:.03,color:xt},{t:"text",x:t-.5,y:(i+e)/2,s:n,size:s,anchor:"end",color:xt}]};function x_(i){return String(i).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ds(i){let e=i.vb,t=-(e.y0+e.h),n=[];n.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${e.x0} ${t} ${e.w} ${e.h}" width="100%" height="100%" font-family="Helvetica, Arial, 'Noto Sans SC', sans-serif">`),n.push(`<rect x="${e.x0}" y="${t}" width="${e.w}" height="${e.h}" fill="${fi}"/>`);for(let s of i.prims)if(s.t==="line")n.push(`<line x1="${s.x1}" y1="${-s.y1}" x2="${s.x2}" y2="${-s.y2}" stroke="${s.color||di}" stroke-width="${s.w}" ${s.dash?`stroke-dasharray="${s.dash}"`:""}/>`);else if(s.t==="rect")n.push(`<rect x="${s.x}" y="${-(s.y+s.h)}" width="${s.w}" height="${s.h}" stroke="${s.color||di}" stroke-width="${s.sw}" fill="${s.fill||"none"}" ${s.dash?`stroke-dasharray="${s.dash}"`:""}/>`);else if(s.t==="poly"){let r=s.pts.map(([o,a])=>`${o},${-a}`).join(" ");n.push(`<polyline points="${r}" stroke="${s.color||di}" stroke-width="${s.w}" fill="none" ${s.dash?`stroke-dasharray="${s.dash}"`:""}/>`)}else if(s.t==="circle")n.push(`<circle cx="${s.cx}" cy="${-s.cy}" r="${s.r}" stroke="${s.color||di}" stroke-width="${s.w}" fill="${s.fill||"none"}"/>`);else if(s.t==="text"){let r=s.rot?` transform="rotate(${-s.rot} ${s.x} ${-s.y})"`:"";n.push(`<text x="${s.x}" y="${-s.y}" font-size="${s.size}" fill="${s.color||di}" font-weight="${s.weight}" text-anchor="${s.anchor}" dominant-baseline="${s.baseline}"${r}>${x_(s.s)}</text>`)}return n.push("</svg>"),n.join("")}function ol(i){let e=[],t=(s,r)=>e.push(String(s),String(r));t(0,"SECTION"),t(2,"HEADER"),t(9,"$ACADVER"),t(1,"AC1009"),t(9,"$INSUNITS"),t(70,6),t(9,"$EXTMIN"),t(10,i.vb.x0),t(20,i.vb.y0),t(30,0),t(9,"$EXTMAX"),t(10,i.vb.x0+i.vb.w),t(20,i.vb.y0+i.vb.h),t(30,0),t(0,"ENDSEC"),t(0,"SECTION"),t(2,"ENTITIES");let n=(s,r,o,a)=>{t(0,"LINE"),t(8,"0"),t(10,s),t(20,r),t(30,0),t(11,o),t(21,a),t(31,0)};for(let s of i.prims)if(s.t==="line")n(s.x1,s.y1,s.x2,s.y2);else if(s.t==="rect")n(s.x,s.y,s.x+s.w,s.y),n(s.x+s.w,s.y,s.x+s.w,s.y+s.h),n(s.x+s.w,s.y+s.h,s.x,s.y+s.h),n(s.x,s.y+s.h,s.x,s.y);else if(s.t==="poly")for(let r=1;r<s.pts.length;r++)n(s.pts[r-1][0],s.pts[r-1][1],s.pts[r][0],s.pts[r][1]);else if(s.t==="circle"){let o=null;for(let a=0;a<=24;a++){let l=2*Math.PI*a/24,c=[s.cx+s.r*Math.cos(l),s.cy+s.r*Math.sin(l)];o&&n(o[0],o[1],c[0],c[1]),o=c}}else s.t==="text"&&(t(0,"TEXT"),t(8,"0"),t(10,s.x),t(20,s.y),t(30,0),t(40,s.size),t(1,s.s.replace(/\n/g," ")),s.anchor==="middle"?(t(72,1),t(11,s.x),t(21,s.y),t(31,0)):s.anchor==="end"&&(t(72,2),t(11,s.x),t(21,s.y),t(31,0)),s.rot&&t(50,-s.rot));return t(0,"ENDSEC"),t(0,"EOF"),e.join(`\r
`)}function fn(i,e,t,n,s,r,o,a){let l=t!=="en",c=[],h=g=>n+r*g,d=5,f=o/d;c.push({t:"rect",x:n,y:s,w:r,h:o,sw:.06,fill:null});for(let g=1;g<d;g++)c.push({t:"line",x1:n,y1:s+g*f,x2:n+r,y2:s+g*f,w:.02});c.push({t:"line",x1:h(.62),y1:s,x2:h(.62),y2:s+o,w:.02});let p=(g,y,m,u={})=>c.push({t:"text",x:h(g),y:s+o-y*f,s:m,size:u.size||a,anchor:"start",weight:u.weight||"normal",color:u.color||di});return p(.02,.7,"\u4E2D\u8D5B\u94A2\u6784 ZhongSai Steel",{weight:"bold",size:a*.62}),p(.02,1.75,`${l?"\u9879\u76EE":"Project"}: ${l?i.project.name:"ZhongSai steel structure scheme"}`,{size:a*.8}),p(.02,2.75,`${l?"\u9879\u76EE\u7F16\u53F7":"Project No."}: ${i.project.code}`,{size:a*.8}),p(.02,3.75,`${l?"\u7C7B\u578B":"Type"}: ${l?i.project.buildingType==="factory"?"\u5355\u5C42\u94A2\u7ED3\u6784\u5382\u623F":"\u5355\u5C42\u94A2\u7ED3\u6784\u4ED3\u5E93":i.project.buildingType==="factory"?"Single-storey steel factory":"Single-storey steel warehouse"}`,{size:a*.8}),p(.02,4.75,`${l?"\u5EFA\u7B51\u9762\u79EF":"GFA"}: ${nn(e.area,2)} m\xB2  \xB7  ${l?"\u6A90\u9AD8":"Eave"} ${nn(e.eaveHeight,2)} m`,{size:a*.85}),p(.64,.75,`${l?e.titleZh:e.titleEn}`,{weight:"bold",size:a*.98}),p(.64,1.9,`${l?"\u7248\u672C":"Rev."}: ${i.project.revision}   ${l?"\u65E5\u671F":"Date"}: ${i.project.date}`,{size:a*.85}),p(.64,3,`${l?"\u6BD4\u4F8B":"Scale"}: 1:100 (${l?"\u793A\u610F":"indicative"})   ${l?"\u5355\u4F4D":"Unit"}: m`,{size:a*.85}),p(.64,4.2,l?"\u521D\u6B65\u65B9\u6848\u56FE \xB7 \u4EC5\u4F9B\u65B9\u6848\u6C9F\u901A":"Preliminary scheme \xB7 discussion only",{size:a*.85,color:xt}),p(.64,4.78,l?"\u9700\u5DE5\u7A0B\u5E08\u590D\u6838\u540E\u65B9\u53EF\u53E6\u884C\u51FA\u56FE":"Engineer review required before issue for construction",{size:a*.8,color:xt}),c}function pn(i,e,t,n,s){return[{t:"circle",cx:i,cy:e,r:n,w:.05},{t:"text",x:i,y:e,s:t,size:s,anchor:"middle"}]}function Wh(i,e,t){return[{t:"poly",pts:[[i,e+t],[i-t*.35,e],[i,e+t*.25],[i+t*.35,e]],w:.06},{t:"text",x:i,y:e+t*1.28,s:"N",size:t*.55,anchor:"middle",weight:"bold"}]}function la(i,e,t,n,s=!1){return[{t:"poly",pts:s?[[i,e],[i-1.2,e],[i-.6,e+.6],[i,e]]:[[i,e],[i-1.2,e],[i-.6,e-.6],[i,e]],w:.04},{t:"text",x:i-.75,y:e+(s?1:-1),s:t,size:n,anchor:"middle"}]}function yn(i,e,t,n,s,r){return{id:i,titleZh:e,titleEn:t,vb:n,prims:s,meta:r}}function y_(i,e,t,n){let s=e==="front"||e==="back",r=e==="front"?0:e==="back"?n:null,o=e==="left"?0:e==="right"?t:null;return s?[i.from,r,i.from+i.width,r,"h"]:[o,i.from,o,i.from+i.width,"v"]}function $h(i,e,t){let n=m=>nn(m,2),s=e.length,r=e.width,o=Math.min(2.6,Math.max(.8,Math.max(s,r)/45)),a=o,l=[];l.push({t:"rect",x:0,y:0,w:s,h:r,sw:.3,fill:null});let c=[];for(let m=0;m<e.frames;m++)c.push(m*e.bay);let h="0.9 0.5 0.15 0.5",d=(m,u,w,x)=>l.push({t:"line",x1:m,y1:u,x2:w,y2:x,w:.04,dash:h});for(let m of c)m<=.01||m>=s-.01?(d(m,-2.5,m,-.2),d(m,r+.2,m,r+2.5)):l.push({t:"line",x1:m,y1:0,x2:m,y2:r,w:.04,dash:h});d(-2.5,0,-.2,0),d(s+.2,0,s+2.5,0),d(-2.5,r,-.2,r),d(s+.2,r,s+2.5,r),c.forEach((m,u)=>l.push(...pn(m,r+3.6,String(u+1),.85*Math.min(o,1.4),a*.9))),l.push(...pn(-4.4,0,e.axisLetters[0],.85*Math.min(o,1.4),a*.9)),l.push(...pn(-4.4,r,e.axisLetters[e.axisLetters.length-1],.85*Math.min(o,1.4),a*.9));for(let m of c)for(let u of[0,r])l.push({t:"rect",x:m-.25,y:u-.25,w:.5,h:.5,sw:.06,fill:"#374151"});for(let m of e.openingRows){let[u,w,x,T,N]=y_(m,m.wall,s,r);if(N==="h"?l.push({t:"line",x1:u,y1:w,x2:x,y2:T,w:.5,color:fi}):l.push({t:"line",x1:u,y1:w,x2:x,y2:T,w:.5,color:fi}),m.kind==="window")for(let R of[-.12,0,.12])N==="h"?l.push({t:"line",x1:u,y1:w+R,x2:x,y2:w+R,w:.04}):l.push({t:"line",x1:u+R,y1:w,x2:u+R,y2:T,w:.04});else{let R=m.width;if(N==="h"){let E=u,z=w===0?1:-1;l.push({t:"line",x1:E,y1:w,x2:E,y2:w+z*R,w:.05});let b=[];for(let M=0;M<=12;M++){let B=Math.PI/2*(M/12);b.push([E+R*Math.sin(B),w+z*R*(1-Math.cos(B))])}l.push({t:"poly",pts:b,w:.04,dash:"0.4 0.3"}),l.push({t:"text",x:(u+x)/2,y:w+z*(R+1),s:`${m.id} ${n(m.width)}\xD7${n(m.height)}`,size:a*.8,anchor:"middle"})}else{let E=w,z=u===0?1:-1;l.push({t:"line",x1:u,y1:E,x2:u+z*R,y2:E,w:.05});let b=[];for(let M=0;M<=12;M++){let B=Math.PI/2*(M/12);b.push([u+z*R*(1-Math.cos(B)),E+R*Math.sin(B)])}l.push({t:"poly",pts:b,w:.04,dash:"0.4 0.3"}),l.push({t:"text",x:u+z*(R+1.6),y:(w+T)/2,s:`${m.id} ${n(m.width)}\xD7${n(m.height)}`,size:a*.8,anchor:"middle"})}}m.kind==="window"&&(N==="h"?l.push({t:"text",x:(u+x)/2,y:w===0?-1.2:r+1.2,s:`${m.id}`,size:a*.7,anchor:"middle"}):l.push({t:"text",x:u===0?-1.3:s+1.3,y:(w+T)/2,s:`${m.id}`,size:a*.7,anchor:"middle"}))}if(l.push(...Ke.dimH(0,s,-6.2,`L = ${n(s)} m`,a*.95)),l.push(...Ke.dimV(0,r,-6.6,`W = ${n(r)} m`,a*.95)),e.bays<=10)for(let m=0;m<e.frames-1;m++)l.push(...Ke.dimH(m*e.bay,(m+1)*e.bay,r+6,n(e.bay),a*.72));else l.push(...Ke.dimH(0,s,r+6,`${e.bays} \xD7 ${n(e.bay)} = ${n(s)} m`,a*.85));l.push(Ke.text(s/2,r/2+a*1.2,(t==="en"?"GFA ":"\u5EFA\u7B51\u9762\u79EF ")+`${n(e.area)} m\xB2`,a*1.5,{weight:"bold"})),l.push(Ke.text(s/2,r/2-a*.9,t==="en"?"Preliminary scheme - not for construction":"\u521D\u6B65\u65B9\u6848\u56FE \xB7 \u4E0D\u5F97\u7528\u4E8E\u65BD\u5DE5",a*.85,{color:xt})),l.push(...Wh(s+4,r+6,2.2*Math.min(o,1.3))),(t==="en"?[`Plan ${n(s)} \xD7 ${n(r)} m`,`Eave height ${n(e.eaveHeight)} m, roof slope ${n(e.slopePercent)}% (${n(e.slopeDeg)}\xB0)`,`Bays: ${e.bays} \xD7 ${n(e.bay)} m`,`${e.frames} frames, ${e.columns} columns`,"Purlins at "+n(e.purlin.spacing)+" m along slope"]:[`\u5E73\u9762\u5C3A\u5BF8 ${n(s)} \xD7 ${n(r)} m`,`\u6A90\u53E3\u9AD8\u5EA6 ${n(e.eaveHeight)} m\uFF0C\u5C4B\u9762\u5761\u5EA6 ${n(e.slopePercent)}%\uFF08${n(e.slopeDeg)}\xB0\uFF09`,`\u67F1\u8DDD ${e.bays} \u8DE8 \xD7 ${n(e.bay)} m`,`${e.frames} \u6980\u521A\u67B6\uFF0C${e.columns} \u6839\u94A2\u67F1`,`\u6AA9\u6761\u6CBF\u5761\u95F4\u8DDD ${n(e.purlin.spacing)} m`]).forEach((m,u)=>l.push(Ke.text(0,r+8.2+u*a*1.25,m,a*.78,{anchor:"start"})));let p=Math.min(Math.max(s*.55,24),40),g=Math.max(-2,(s-p)/2);l.push(...fn(i,{titleZh:"\u5EFA\u7B51\u5E73\u9762\u56FE",titleEn:"Ground Floor Plan",area:e.area,eaveHeight:e.eaveHeight},t,g,-22.5,p,11.5,a*.85));let y={x0:-8.5,y0:-23.5,w:s+17,h:r+14+23.5};return yn("plan","\u5EFA\u7B51\u5E73\u9762\u56FE","Ground Floor Plan",y,l,{area:e.area})}var v_={front:["\u6B63\u7ACB\u9762\u56FE","Front Elevation"],back:["\u80CC\u7ACB\u9762\u56FE","Back Elevation"],left:["\u5DE6\u7ACB\u9762\u56FE","Left Elevation (gable)"],right:["\u53F3\u7ACB\u9762\u56FE","Right Elevation (gable)"]};function Ns(i,e,t,n){let s=E=>nn(E,2),r=e.length,o=e.width,a=e.eaveHeight,l=e.ridgeHeight,c=t==="front"||t==="back",h=c?r:o,f=Math.min(2.6,Math.max(.8,Math.max(h,l)/40)),p=f,g=[],y=e.openingRows.filter(E=>E.wall===t);if(g.push({t:"line",x1:-3,y1:0,x2:h+3,y2:0,w:.22}),g.push({t:"rect",x:0,y:0,w:h,h:a,sw:.12,fill:null}),c){g.push({t:"line",x1:0,y1:a,x2:h,y2:a,w:.14}),g.push({t:"line",x1:0,y1:l,x2:h,y2:l,w:.14}),g.push({t:"line",x1:0,y1:a,x2:0,y2:l,w:.08}),g.push({t:"line",x1:h,y1:a,x2:h,y2:l,w:.08});for(let E=3;E<h-.5;E+=3)g.push({t:"line",x1:E,y1:a,x2:E,y2:l,w:.02,color:"#9ca3af"});g.push(Ke.text(h/2,l+p*1.3,(n==="en"?"Ridge line":"\u5C4B\u810A\u7EBF")+`  +${s(l)} m`,p*.85,{anchor:"middle"})),g.push(Ke.text(h/2,l+p*2.6,(n==="en"?"Roof slope ":"\u5C4B\u9762\u5761\u5EA6 ")+`i=${s(e.slopePercent)}%`,p*.8,{color:xt}))}else g.push({t:"line",x1:0,y1:a,x2:h,y2:a,w:.12}),g.push({t:"poly",pts:[[0,a],[h/2,l],[h,a]],w:.14}),g.push({t:"line",x1:0,y1:0,x2:0,y2:a,w:.1}),g.push({t:"line",x1:h,y1:0,x2:h,y2:a,w:.1}),g.push(Ke.text(h/2-p*.9,a+(l-a)*.45,`i=${s(e.slopePercent)}%`,p*.8,{color:xt,anchor:"end"})),g.push(...la(h/2,l,`${s(l)}`,p*.75,!0));for(let E of y){let z=E.from,b=E.kind==="window"?E.sill??1:0;if(g.push({t:"rect",x:z,y:b,w:E.width,h:E.height,sw:.06,fill:null}),E.kind==="window")g.push({t:"line",x1:z,y1:b+E.height/2,x2:z+E.width,y2:b+E.height/2,w:.02,color:"#6b7280"}),g.push(Ke.text(z+E.width/2,b+E.height+p*.55,E.id,p*.6,{anchor:"middle"}));else{for(let M=1;M<5;M++)g.push({t:"line",x1:z+.05,y1:b+E.height*M/5,x2:z+E.width-.05,y2:b+E.height*M/5,w:.02,color:"#6b7280"});g.push(Ke.text(z+E.width/2,E.height+p*.9,`${E.id} ${s(E.width)}\xD7${s(E.height)}`,p*.62,{anchor:"middle"}))}}g.push(...Ke.dimV(0,a,-3.4,`H = ${s(a)}`,p*.9)),g.push(...Ke.dimV(a,l,h+3.4,`+${s(e.rise)}`,p*.8)),g.push(...Ke.dimH(0,h,-3,`${c?"L":"W"} = ${s(h)} m`,p*.95));let m=.7*Math.min(f,1.3),u=(E,z)=>{g.push({t:"line",x1:E,y1:0,x2:E,y2:-4.6+m,w:.03,color:"#9ca3af",dash:"0.6 0.4"}),g.push(...pn(E,-4.6,z,m,p*.75))};if(c)for(let E=0;E<e.frames;E++)u(E*e.bay,String(E+1));else u(0,e.axisLetters[0]),u(h,e.axisLetters[e.axisLetters.length-1]);(n==="en"?[`Eave ${s(a)} m / Ridge ${s(l)} m`,`Rise ${s(e.rise)} m (slope ${s(e.slopePercent)}%)`,`Wall: ${ra(i.envelope.wall.material,"en")}`,`Openings on this wall: ${y.length}`]:[`\u6A90\u53E3 ${s(a)} m / \u5C4B\u810A ${s(l)} m`,`\u5761\u9AD8 ${s(e.rise)} m\uFF08\u5761\u5EA6 ${s(e.slopePercent)}%\uFF09`,`\u5899\u9762\u6750\u8D28\uFF1A${ra(i.envelope.wall.material,"zh")}`,`\u672C\u7ACB\u9762\u6D1E\u53E3 ${y.length} \u5904`]).forEach((E,z)=>g.push(Ke.text(0,l+4.6+z*p*1.3,E,p*.78,{anchor:"start"})));let[x,T]=v_[t],N={titleZh:x,titleEn:T,area:e.area,eaveHeight:a},R;if(c){let E=Math.min(Math.max(h*.55,24),40),z=Math.max(-2,(h-E)/2);g.push(...fn(i,N,n,z,-19.5,E,11,p*.85)),R={x0:-9,y0:-20.5,w:h+18,h:l+14+20.5}}else{let z=h+4;g.push(...fn(i,N,n,z,-1,26,11,p*.85)),R={x0:-7,y0:-8,w:z+26+7+1,h:l+9+8}}return yn(`elev-${t}`,x,T,R,g,{wall:t})}function Xh(i,e,t,n,s){let r=n?1:-1;return[{t:"line",x1:i,y1:e,x2:i,y2:e+r*t,w:.09,color:xt},{t:"poly",pts:[[i-s,e+r*(t-s*1.6)],[i,e+r*t],[i+s,e+r*(t-s*1.6)]],w:.08}]}function qh(i,e,t){let n=m=>nn(m,2),s=e.length,r=e.width,o=i.dims.roofOverhang,a=i.dims.gableOverhang,c=Math.min(2.4,Math.max(.8,Math.max(s,r)/45)),h=[];h.push({t:"rect",x:0,y:0,w:s,h:r,sw:.06,fill:null,dash:"0.6 0.4"}),h.push({t:"rect",x:-a,y:-o,w:s+2*a,h:r+2*o,sw:.1,fill:null}),h.push({t:"line",x1:-a,y1:r/2,x2:s+a,y2:r/2,w:.14,dash:"1.2 0.4"}),h.push(Ke.text(s+a+1,r/2+.2,t==="en"?"Ridge":"\u5C4B\u810A",c*.8,{anchor:"start"}));let d=e.purlinProjectedRows;for(let m of d){h.push({t:"line",x1:-a,y1:m,x2:s+a,y2:m,w:.03,color:"#6b7280",dash:"0.5 0.35"});let u=r-m;Math.abs(u-m)>.15&&h.push({t:"line",x1:-a,y1:u,x2:s+a,y2:u,w:.03,color:"#6b7280",dash:"0.5 0.35"})}for(let m of[s*.22,s*.78])h.push(...Xh(m,-o+.4,Math.max(1.6,r/2-1),!0,c*.7)),h.push(...Xh(m,r+o-.4,Math.max(1.6,r/2-1),!1,c*.7));if(h.push(Ke.text(s/2,r/2+c*2.2,(t==="en"?"Slope ":"\u5761\u5EA6 ")+`i=${n(e.slopePercent)}%`,c*.85,{color:xt})),i.envelope.gutter){h.push({t:"line",x1:0,y1:0,x2:s,y2:0,w:.16}),h.push({t:"line",x1:0,y1:r,x2:s,y2:r,w:.16}),h.push(Ke.text(s/2,-1.3,t==="en"?"Gutter (both eaves)":"\u5929\u6C9F\uFF08\u4E24\u4FA7\u6A90\u53E3\uFF09",c*.75,{anchor:"middle"}));let m=Math.max(2,Math.ceil(s/i.envelope.downspoutSpacing)+1);for(let u=0;u<m;u++){let w=s*u/(m-1);h.push({t:"circle",cx:w,cy:0,r:.22,w:.06,fill:fi}),h.push({t:"circle",cx:w,cy:r,r:.22,w:.06,fill:fi})}}(i.openings.skylights||[]).forEach((m,u)=>{let w=m.qty||1;for(let x=0;x<w;x++){let T=s*((x+.5)/w)-m.length/2,N=r/2-m.width/2;h.push({t:"rect",x:T,y:N,w:m.length,h:m.width,sw:.06,fill:"rgba(15,98,254,0.12)"})}}),h.push(...Ke.dimH(-a,s+a,-3.4,`L = ${n(s)} m`,c*.95)),h.push(...Ke.dimV(-o,r+o,-4.6,`W = ${n(r)} m`,c*.9)),h.push(Ke.text(s/2,r/2-c*2.2,(t==="en"?"Roof area (developed) ":"\u5C4B\u9762\u5C55\u5F00\u9762\u79EF ")+`${n(e.roofArea)} m\xB2`,c*1.2,{weight:"bold"}));let p=Math.min(Math.max(s*.55,24),40),g=Math.max(-2,(s-p)/2);h.push(...fn(i,{titleZh:"\u5C4B\u9762\u5E73\u9762\u56FE",titleEn:"Roof Plan",area:e.area,eaveHeight:e.eaveHeight},t,g,-18,p,11,c*.85));let y={x0:-10,y0:-19,w:s+20,h:r+10+19};return yn("roof","\u5C4B\u9762\u5E73\u9762\u56FE","Roof Plan",y,h,{roofArea:e.roofArea})}function Zh(i,e,t){let n=m=>nn(m,2),s=e.width,r=e.eaveHeight,o=e.ridgeHeight,l=Math.min(2.4,Math.max(.8,Math.max(s,o)/40)),c=[];c.push({t:"line",x1:-3.5,y1:0,x2:s+3.5,y2:0,w:.2}),c.push({t:"rect",x:-.3,y:0,w:.6,h:r,sw:.06,fill:"#6b7280"}),c.push({t:"rect",x:s-.3,y:0,w:.6,h:r,sw:.06,fill:"#6b7280"}),c.push({t:"line",x1:0,y1:r,x2:s/2,y2:o,w:.16}),c.push({t:"line",x1:s,y1:r,x2:s/2,y2:o,w:.16});let h=[],d=Math.cos(e.slopeDeg*Math.PI/180),f=e.slopeLength;for(let m=0;m<e.purlin.rowsPerSlope;m++){let u=m*e.purlin.spacing,w=Math.min(1,u/(f||1));h.push([s/2*w,o-(o-r)*w])}h.forEach(([m,u])=>{c.push({t:"circle",cx:m,cy:u,r:.12,w:.04,fill:"#fff"}),c.push({t:"circle",cx:s-m,cy:u,r:.12,w:.04,fill:"#fff"})}),c.push(Ke.text(s/2+l*3.2,o+l*.9,t==="en"?`Purlins @ ${n(e.purlin.spacing)} m`:`\u6AA9\u6761 @ ${n(e.purlin.spacing)} m`,l*.8,{anchor:"start"})),c.push(...Ke.dimH(0,s,-3.2,`W = ${n(s)} m`,l*.95)),c.push(...Ke.dimV(0,r,-2.2,`H = ${n(r)}`,l*.9)),c.push(...Ke.dimV(r,o,s+2.2,`+${n(e.rise)}`,l*.8)),c.push(...la(s/2,o,`${n(o)}`,l*.75,!0)),c.push(Ke.text(s/2,r*.5,t==="en"?"Schematic only":"\u5256\u9762\u793A\u610F",l*.95,{color:xt})),c.push(Ke.text(0,-4.8,t==="en"?`Portal frame section, slope ${n(e.slopePercent)}%`:`\u95E8\u5F0F\u521A\u67B6\u5256\u9762\uFF0C\u5761\u5EA6 ${n(e.slopePercent)}%`,l*.8,{anchor:"start"}));let p=Math.min(Math.max(s*.55,24),40),g=Math.max(-2,(s-p)/2);c.push(...fn(i,{titleZh:"\u5EFA\u7B51\u5256\u9762\u793A\u610F",titleEn:"Section (schematic)",area:e.area,eaveHeight:r},t,g,-18,p,11,l*.85));let y={x0:-9,y0:-19,w:s+18,h:o+12+19};return yn("section","\u5EFA\u7B51\u5256\u9762\u793A\u610F","Section (schematic)",y,c,{})}function Yh(i,e,t){let n=p=>nn(p,2),s=e.length,r=e.width,o=Math.min(2.4,Math.max(.8,Math.max(s,r)/45)),a=o,l=[];for(let p=0;p<e.frames;p++){let g=p*e.bay;l.push({t:"line",x1:g,y1:-2.5,x2:g,y2:r+2.5,w:.05,dash:"1.0 0.4 0.2 0.4"}),l.push(...pn(g,r+3.4,String(p+1),.75*Math.min(o,1.3),a*.85)),l.push(...pn(g,-3.4,String(p+1),.75*Math.min(o,1.3),a*.85))}let c=[0,r];c.forEach((p,g)=>{l.push({t:"line",x1:-2.5,y1:p,x2:s+2.5,y2:p,w:.05,dash:"1.0 0.4 0.2 0.4"}),l.push(...pn(-3.6,p,e.axisLetters[g],.75*Math.min(o,1.3),a*.85)),l.push(...pn(s+3.6,p,e.axisLetters[g],.75*Math.min(o,1.3),a*.85))});for(let p=0;p<e.frames;p++)for(let g of c)l.push({t:"circle",cx:p*e.bay,cy:g,r:.28,w:.05,fill:"#374151"});for(let p=0;p<e.frames-1;p++)l.push(...Ke.dimH(p*e.bay,(p+1)*e.bay,-6.8,n(e.bay),a*.72));l.push(...Ke.dimH(0,s,r+5.6,`L = ${n(s)} m`,a*.95)),l.push(...Ke.dimV(0,r,-6.6,`W = ${n(r)} m`,a*.95)),l.push(Ke.text(s/2,r/2,t==="en"?`Grid ${e.frames} \xD7 ${e.spans+1} axes`:`\u8F74\u7F51 ${e.frames} \u8F74 \xD7 ${e.spans+1} \u8F74`,a*1.1,{weight:"bold"}));let h=Math.min(Math.max(s*.55,24),40),d=Math.max(-2,(s-h)/2);l.push(...fn(i,{titleZh:"\u7ED3\u6784\u8F74\u7F51\u793A\u610F",titleEn:"Structural grid (schematic)",area:e.area,eaveHeight:e.eaveHeight},t,d,-19.5,h,11,a*.85));let f={x0:-10,y0:-20.5,w:s+20,h:r+10+20.5};return yn("grid","\u7ED3\u6784\u8F74\u7F51\u793A\u610F","Structural grid (schematic)",f,l,{})}function Kh(i,e,t="zh"){return[$h(i,e,t),Ns(i,e,"front",t),Ns(i,e,"back",t),Ns(i,e,"left",t),Ns(i,e,"right",t),qh(i,e,t),Zh(i,e,t),Yh(i,e,t)]}function b_(i){return{version:"zs-param@2.0-joint",project:{...i.project,country:"CN",buildingType:i.building.use,usage:i.building.use},units:{system:i.units.display==="imperial"?"imperial":"metric"},dims:{length:i.building.length,width:i.building.width,eaveHeight:i.building.eaveHeight,roofType:i.roof.form==="mono"?"mono":"gable",roofSlopeDeg:i.roof.slopeDeg,roofOverhang:i.envelope.roofOverhang,gableOverhang:i.envelope.gableOverhang},structure:{spans:i.structure.spans,baySpacingTarget:i.structure.bayTarget,purlinSpacing:i.structure.purlinSpacing,girtSpacing:i.structure.girtSpacing,braceEveryN:i.structure.braceEveryN},envelope:{roof:{material:i.envelope.cladding,thicknessMm:i.envelope.roofThicknessMm,color:i.envelope.roofColor},wall:{material:i.envelope.cladding,thicknessMm:i.envelope.wallThicknessMm,color:i.envelope.wallColor},gutter:i.envelope.gutter,downspoutSpacing:i.envelope.downspoutSpacing},openings:{doors:i.openings.doors,windows:i.openings.windows,skylights:i.openings.skylights||[]},crane:i.crane,extras:i.extras}}function M_(i){return`${i.path}: ${i.message}`}function Jh(i,e="zh"){let t=sn(i),n=b_(t.params),s={ok:t.ok,errors:t.errors.map(M_),warnings:t.warnings.slice()};if(!t.ok)return{params:n,validation:s,derived:null,bom:null,sheets:[]};let r=_i(t.params);r.modelVersion="zs-param@2.0-joint";let o=Gh(n,r),a=Kh(n,r,e);return{params:n,validation:s,derived:r,bom:o,sheets:a,core:t.params}}var jh={zh:{"brand.tag":"\u53C2\u6570\u5316\u5EFA\u7B51\u8BBE\u8BA1 / Parametric Building Design","brand.joint":"\u53C2\u6570\u5316\u65B9\u6848 \xB7 3D / \u56FE\u7EB8 / BOM \u540C\u6E90","brand.warn":"\u521D\u6B65\u65B9\u6848\u56FE \xB7 \u4E0D\u5F97\u7528\u4E8E\u65BD\u5DE5","panel.title":"\u5EFA\u7B51\u53C2\u6570","panel.open":"\u53C2\u6570\u8BBE\u7F6E","panel.close":"\u6536\u8D77\u53C2\u6570","meta.title":"\u4E2D\u8D5B\u94A2\u6784 \xB7 \u53C2\u6570\u5316\u914D\u7F6E\u5668\uFF083D / \u56FE\u7EB8 / BOM \u540C\u6E90\uFF09","meta.desc":"\u540C\u4E00\u53C2\u6570\u6E90\u9A71\u52A8\u7684\u95E8\u5F0F\u521A\u67B6\u914D\u7F6E\u5668\uFF1A3D \u5B9E\u65F6\u91CD\u5EFA\u30018 \u7C7B\u56FE\u7EB8\u91CD\u751F\u6210\u3001BOM \u884C\u6570\u968F\u53C2\u6570\u540C\u6B65\u3002","unit.door":"\u6A18","unit.metric":"m / \u516C\u5236","unit.imperial":"ft / \u82F1\u5236","aria.panel":"\u5EFA\u7B51\u53C2\u6570","aria.mode":"\u6A21\u5F0F","aria.view":"\u89C6\u89D2","aria.vis":"\u663E\u793A","aria.consistency":"\u4E09\u5904\u4E00\u81F4\u6821\u9A8C","panel.sub":"\u6539\u4EFB\u4E00\u53C2\u6570 \u2192 3D / \u56FE\u7EB8 / BOM \u540C\u6E90\u8054\u52A8","panel.note":"\u53C2\u6570\u4E3A\u51E0\u4F55\u8F93\u5165\uFF0C\u4E0D\u542B\u622A\u9762\u9009\u578B\u4E0E\u7ED3\u6784\u8BA1\u7B97\uFF1B\u6240\u6709\u6570\u91CF\u7531\u7EDF\u4E00 derive \u5C42\u63A8\u5BFC\uFF0C3D \u4E0E\u56FE\u7EB8/BOM \u53EA\u6D88\u8D39\u540C\u4E00\u4EFD\u7ED3\u679C\u3002\u5F53\u524D\u8DE8\u5EA6\u590D\u6838\u63D0\u793A\u9608\u503C\u4E3A 36 m\uFF0C\u8D85\u8FC7\u5373\u63D0\u793A\u987B\u7ED3\u6784\u5DE5\u7A0B\u5E08\u590D\u6838\u3002","use.factory":"\u5DE5\u4E1A\u5382\u623F","use.warehouse":"\u5355\u5C42\u4ED3\u5E93","f.use":"\u5EFA\u7B51\u7528\u9014","f.length":"\u5EFA\u7B51\u957F\u5EA6 L","f.width":"\u5EFA\u7B51\u5BBD\u5EA6 W\uFF08\u8DE8\u5EA6\uFF09","f.eave":"\u6A90\u53E3\u9AD8\u5EA6 H","f.slope":"\u5C4B\u9762\u5761\u5EA6","f.bay":"\u67F1\u8DDD\u76EE\u6807","f.purlin":"\u6AA9\u6761\u95F4\u8DDD","f.girt":"\u5899\u6881\u95F4\u8DDD","f.brace":"\u652F\u6491\u95F4\u9694 N \u8DE8","f.cladding":"\u56F4\u62A4\u677F\u578B","f.roofColor":"\u5C4B\u9762\u8272","f.wallColor":"\u5899\u9762\u8272","f.doors":"\u5377\u5E18\u95E8\u6570\u91CF","clad.single-skin":"\u5355\u5C42\u5F69\u94A2\u677F","clad.double-skin":"\u53CC\u5C42\u5F69\u94A2\u677F","clad.sandwich":"\u5939\u82AF\u677F","grp.building":"\u5EFA\u7B51","grp.structure":"\u7ED3\u6784\u5E03\u7F6E","grp.envelope":"\u56F4\u62A4\u4E0E\u9009\u578B","mode.build":"\u5EFA\u9020\u6F14\u793A","mode.explode":"\u6784\u4EF6\u62C6\u89E3","mode.inside":"\u7A7A\u95F4\u6F2B\u6E38","view.hero":"\u900F\u89C6\u603B\u89C8","view.front":"\u6B63\u89C6","view.plan":"\u4FEF\u77B0","vis.all":"\u5B8C\u6574\u5916\u89C2","vis.frame":"\u94A2\u7ED3\u6784\u9AA8\u67B6","vis.envelope":"\u56F4\u62A4\u7CFB\u7EDF","stage.hint":"\u62D6\u62FD\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u70B9\u51FB\u6784\u4EF6\u67E5\u770B","fallback.title":"\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u5207\u6362\u56FE\u7EB8\u89C6\u56FE","fallback.msg":"3D \u89C6\u56FE\u964D\u7EA7\u4E3A 2D \u56FE\u7EB8\uFF1B\u53C2\u6570\u3001\u56FE\u7EB8\u4E0E BOM \u4ECD\u7531\u540C\u4E00\u53C2\u6570\u6E90\u9A71\u52A8\u3002","cons.title":"\u540C\u4E00\u53C2\u6570\u6E90 \xB7 \u4E09\u5904\u4E00\u81F4","cons.sub":"3D \u6784\u4EF6 / \u56FE\u7EB8\u6D3E\u751F / BOM \u884C \u9010\u9879\u5BF9\u7167","cons.item":"\u9879\u76EE","cons.draw":"\u56FE\u7EB8","cons.rows.frames":"\u6980\u6570","cons.rows.columns":"\u94A2\u67F1\uFF08\u6839\uFF09","cons.rows.purlins":"\u5C4B\u9762\u6AA9\u6761\uFF08\u6839\uFF09","cons.rows.girts":"\u5899\u6881\uFF08\u6839\uFF09","cons.rows.columnBrace":"\u67F1\u95F4\u652F\u6491\uFF08\u6839\uFF09","cons.rows.roofBrace":"\u5C4B\u9762\u652F\u6491\uFF08\u6839\uFF09","cons.rows.ties":"\u7CFB\u6746\uFF08\u6839\uFF09","cons.rows.doors":"\u95E8\uFF08\u6A18\uFF09","cons.rows.windows":"\u7A97\uFF08\u6A18\uFF09","cons.pass":"\u4E09\u5904\u4E00\u81F4","cons.fail":"\u5B58\u5728\u4E0D\u4E00\u81F4","metrics.area":"\u5EFA\u7B51\u9762\u79EF","metrics.eave":"\u6A90\u9AD8","metrics.ridge":"\u5C4B\u810A\u6807\u9AD8","metrics.bay":"\u67F1\u8DDD","metrics.roof":"\u5C4B\u9762\u5C55\u5F00\u9762\u79EF","metrics.wall":"\u5899\u9762\u677F\u51C0\u9762\u79EF","tab.drawings":"8 \u7C7B\u56FE\u7EB8","tab.bom":"BOM","tab.derive":"\u7EDF\u4E00\u6D3E\u751F\u91CF","tab.api":"\u6280\u672F\u8BF4\u660E","bom.id":"\u7F16\u53F7","bom.name":"\u6750\u6599\u540D\u79F0","bom.unit":"\u5355\u4F4D","bom.qty":"\u6570\u91CF","bom.state":"\u72B6\u6001","bom.basis":"\u8BA1\u7B97\u4F9D\u636E","bom.geometric":"\u76F4\u7B97","bom.review":"\u5F85\u5DE5\u7A0B\u5E08\u786E\u8BA4","derive.hint":"\u4EE5\u4E0A 21 \u9879\u7531\u7EDF\u4E00\u63A8\u5BFC\u5C42\u4E00\u6B21\u7B97\u51FA\uFF0C3D\u3001\u56FE\u7EB8\u4E0E BOM \u5171\u7528\u540C\u4E00\u4EFD\u7ED3\u679C\uFF0C\u4E0D\u505A\u4E8C\u6B21\u63A8\u5BFC\u3002","toast.applied":"\u5DF2\u91CD\u5EFA\uFF1A3D / \u56FE\u7EB8 / BOM \u540C\u6E90\u66F4\u65B0","toast.clamped":"\u53C2\u6570\u8D85\u51FA\u8303\u56F4\uFF0C\u5DF2\u6309\u8FB9\u754C\u5939\u7D27","cta.title":"\u521D\u6B65\u65B9\u6848\u5DF2\u751F\u6210\uFF0C\u4E0B\u4E00\u6B65\u53EF\u4EE5\u8FD9\u6837\u8D70","cta.sub":"\u8FD9\u662F\u65B9\u6848\u7EA7\u521D\u6B65\u8D44\u6599\uFF0C\u4E0D\u7528\u4E8E\u65BD\u5DE5\u4E0E\u62A5\u5BA1\uFF1B\u590D\u6838\u4E0E\u62A5\u4EF7\u5747\u7531\u5DE5\u7A0B\u5E08\u4EBA\u5DE5\u786E\u8BA4\uFF0C\u9875\u9762\u4E0D\u7ED9\u51FA\u4EFB\u4F55\u4EF7\u683C\u3002","cta.review":"\u628A\u8FD9\u4EFD\u521D\u6B65\u65B9\u6848\u4EA4\u7ED9\u5DE5\u7A0B\u5E08\u590D\u6838","cta.reviewHint":"\u5728\u4E0B\u65B9\u5BFC\u51FA BOM CSV \u6216\u56FE\u7EB8 DXF\uFF0C\u518D\u5728\u8868\u5355\u91CC\u4E0A\u4F20","cta.quote":"\u6309\u8FD9\u4EFD\u6E05\u5355\u8BE2\u4EF7","cta.quoteHint":"WhatsApp \xB7 \u5DF2\u9884\u586B\u5F53\u524D\u5C3A\u5BF8"},en:{"brand.tag":"Parametric Building Design","brand.joint":"Parametric scheme \xB7 3D / drawings / BOM from one source","brand.warn":"Preliminary scheme only \xB7 not for construction","panel.title":"Building parameters","panel.open":"Parameters","panel.close":"Hide parameters","meta.title":"ZhongSai Steel \xB7 Parametric Configurator (3D / drawings / BOM from one source)","meta.desc":"A portal-frame configurator driven by a single parameter source: live 3D rebuild, 8 drawing types regenerated, BOM rows updated as parameters change.","unit.door":"pcs","unit.metric":"m / metric","unit.imperial":"ft / imperial","aria.panel":"Building parameters","aria.mode":"Mode","aria.view":"View","aria.vis":"Display","aria.consistency":"Three-way consistency check","panel.sub":"Any change \u2192 3D / drawings / BOM update from one source","panel.note":"Parameters are geometric inputs only \u2014 no section selection or structural calculation; every quantity is derived once in the unified derive layer and consumed by 3D, drawings and BOM. Span review threshold: 36 m \u2014 wider spans are flagged for structural engineer review.","use.factory":"Industrial plant","use.warehouse":"Single-storey warehouse","f.use":"Building use","f.length":"Length L","f.width":"Width W (span)","f.eave":"Eave height H","f.slope":"Roof slope","f.bay":"Target bay spacing","f.purlin":"Purlin spacing","f.girt":"Girt spacing","f.brace":"Bracing interval N bays","f.cladding":"Cladding","f.roofColor":"Roof colour","f.wallColor":"Wall colour","f.doors":"Roller door qty","clad.single-skin":"Single-skin sheet","clad.double-skin":"Double-skin sheet","clad.sandwich":"Sandwich panel","grp.building":"Building","grp.structure":"Structure layout","grp.envelope":"Envelope & finish","mode.build":"Build sequence","mode.explode":"Exploded view","mode.inside":"Walk inside","view.hero":"Perspective","view.front":"Front","view.plan":"Top","vis.all":"Full","vis.frame":"Steel frame","vis.envelope":"Envelope","stage.hint":"Drag to orbit \xB7 scroll to zoom \xB7 click a member","fallback.title":"WebGL unavailable \u2014 switched to drawing view","fallback.msg":"3D falls back to 2D drawings; parameters, drawings and BOM still come from the same source.","cons.title":"One source \xB7 three places","cons.sub":"3D members / drawing derivation / BOM rows, item by item","cons.item":"Item","cons.draw":"Drawings","cons.rows.frames":"Frames","cons.rows.columns":"Columns (pcs)","cons.rows.purlins":"Roof purlins (pcs)","cons.rows.girts":"Wall girts (pcs)","cons.rows.columnBrace":"Column bracing (pcs)","cons.rows.roofBrace":"Roof bracing (pcs)","cons.rows.ties":"Tie rods (pcs)","cons.rows.doors":"Doors (pcs)","cons.rows.windows":"Windows (pcs)","cons.pass":"All consistent","cons.fail":"Mismatch found","metrics.area":"Gross floor area (GFA)","metrics.eave":"Eave","metrics.ridge":"Ridge elevation","metrics.bay":"Bay spacing","metrics.roof":"Roof area","metrics.wall":"Wall panel net area","tab.drawings":"8 drawings","tab.bom":"BOM","tab.derive":"Unified derivation","tab.api":"Technical","bom.id":"ID","bom.name":"Description","bom.unit":"Unit","bom.qty":"Qty","bom.state":"State","bom.basis":"Basis","bom.geometric":"Direct","bom.review":"TBC by engineer","derive.hint":"The 21 items above are computed once in the shared derivation layer and reused by the 3D scene, drawings and BOM \u2014 no second derivation.","toast.applied":"Rebuilt: 3D / drawings / BOM in sync","toast.clamped":"Out of range \u2014 clamped to limits","cta.title":"Your preliminary scheme is ready \u2014 next steps","cta.sub":"This is scheme-level preliminary material, not for construction or permit submission. Review and pricing are confirmed by engineers; no price is shown on this page.","cta.review":"Have this scheme reviewed by our engineers","cta.reviewHint":"Export the BOM CSV or drawing DXF below, then upload it in the form","cta.quote":"Request pricing from this list","cta.quoteHint":"WhatsApp \xB7 current dimensions pre-filled"}},Us="zh";function ll(i){return Us=i==="en"?"en":"zh",typeof document<"u"&&(document.documentElement.lang=Us==="en"?"en":"zh-CN"),Us}function pi(){return Us}function Je(i,e){let t=jh[Us][i];if(t!=null)return t;let n=jh.zh[i];return n??e??i}function cl(i=document){for(let e of i.querySelectorAll("[data-i18n]")){let t=e.getAttribute("data-i18n"),n=Je(t,null);n!==null&&(e.textContent=n)}for(let e of i.querySelectorAll("[data-i18n-aria]")){let t=e.getAttribute("data-i18n-aria"),n=Je(t,null);n!==null&&e.setAttribute("aria-label",n)}}var Te=(i,e=document)=>e.querySelector(i),Yt=(i,e=document)=>Array.from(e.querySelectorAll(i)),Ne=(i,e)=>pi()==="en"?e:i,mn=(i,e=2)=>{let t=Number(i);return Number.isFinite(t)?t.toLocaleString("en-US",{minimumFractionDigits:0,maximumFractionDigits:e}):"\u2014"},dl=(i,e=1)=>{let t=Number(i);if(!Number.isFinite(t))return"\u2014";let n=t.toFixed(e),[s,r]=n.split("."),o=s.startsWith("-")?"-":"",a=(o?s.slice(1):s).replace(/\B(?=(\d{3})+(?!\d))/g,",");return r?`${o}${a}.${r}`:`${o}${a}`},S_=()=>{let i=new Date,e=t=>String(t).padStart(2,"0");return`${i.getFullYear()}-${e(i.getMonth()+1)}-${e(i.getDate())}`},F={lang:"zh",display:"metric",params:ns({building:{use:"factory",length:30,width:15,eaveHeight:6},project:{date:S_(),revision:"V1.0",code:"ZS-SCHEME-0001"}}),derived:null,structure:null,proj:null,lastValidParams:null,scene:null,mounted:!1,mode:"build",view:"outside-hero",vis:"both",safe:!1,pendingFrame:0},su=[{group:"grp.building",items:[{path:"building.use",type:"select",labelKey:"f.use",rebuild:!0,options:Vs.map(i=>({value:i,labelKey:`use.${i}`}))},{path:"building.length",type:"range",labelKey:"f.length",min:5,max:200,step:1,unit:"m",kind:"length"},{path:"building.width",type:"range",labelKey:"f.width",min:5,max:120,step:1,unit:"m",kind:"length"},{path:"building.eaveHeight",type:"range",labelKey:"f.eave",min:3,max:30,step:.1,unit:"m",kind:"length"}]},{group:"grp.structure",items:[{path:"roof.slopeDeg",type:"range",labelKey:"f.slope",min:1,max:30,step:.5,unit:"\xB0"},{path:"structure.bayTarget",type:"range",labelKey:"f.bay",min:5,max:9,step:.5,unit:"m",kind:"length"},{path:"structure.purlinSpacing",type:"range",labelKey:"f.purlin",min:1,max:2,step:.05,unit:"m",kind:"length"},{path:"structure.girtSpacing",type:"range",labelKey:"f.girt",min:1,max:2,step:.05,unit:"m",kind:"length"},{path:"structure.braceEveryN",type:"range",labelKey:"f.brace",min:1,max:10,step:1,unit:"N"}]},{group:"grp.envelope",items:[{path:"envelope.cladding",type:"select",labelKey:"f.cladding",rebuild:!0,options:Hs.map(i=>({value:i,labelKey:`clad.${i}`}))},{path:"envelope.roofColor",type:"color",labelKey:"f.roofColor"},{path:"envelope.wallColor",type:"color",labelKey:"f.wallColor"},{path:"openings.doors.0.qty",type:"range",labelKey:"f.doors",min:1,max:4,step:1,unit:"\u6A18",rebuild:!0}]}];function ru(i,e){return e.split(".").reduce((t,n)=>t?.[n],i)}function gi(i,e,t){let n=e.split("."),s=i;for(let r=0;r<n.length-1;r+=1){let o=n[r];(s[o]==null||typeof s[o]!="object")&&(s[o]=/^\d+$/.test(n[r+1])?[]:{}),s=s[o]}return s[n[n.length-1]]=t,i}function pl(i){let e={minLength:ut.length.min,minWidth:ut.width.min,minEave:ut.eaveHeight.min},t=i&&i.openings?[...i.openings.doors||[],...i.openings.windows||[]]:[];for(let s of t){let r=Number(s.offset||0)+Number(s.width||0);s.wall==="front"||s.wall==="back"?e.minLength=Math.max(e.minLength,r):e.minWidth=Math.max(e.minWidth,r),e.minEave=Math.max(e.minEave,Number(s.height||0))}let n=s=>Math.ceil(s*10)/10;return{minLength:n(e.minLength),minWidth:n(e.minWidth),minEave:n(e.minEave)}}function au(i,e){let t=pl(e);return i==="building.length"?t.minLength:i==="building.width"?t.minWidth:i==="building.eaveHeight"?t.minEave:null}function E_(i){let e=pl(i),t=i;return Number(t.building.length)<e.minLength&&(t=gi(t,"building.length",e.minLength)),Number(t.building.width)<e.minWidth&&(t=gi(t,"building.width",e.minWidth)),Number(t.building.eaveHeight)<e.minEave&&(t=gi(t,"building.eaveHeight",e.minEave)),t}function ou(){let i=Te("#paramGroups");i.innerHTML="";for(let e of su){let t=document.createElement("div");t.className="group";let n=document.createElement("h3");n.textContent=Je(e.group),t.appendChild(n);for(let s of e.items)t.appendChild(w_(s));i.appendChild(t)}ha()}function w_(i){let e=document.createElement("div");if(e.className="field",e.dataset.path=i.path,i.type==="color"){let r=document.createElement("div");r.className="row";let o=document.createElement("label");o.textContent=Je(i.labelKey),o.htmlFor=`in-${i.path}`,r.appendChild(o),e.appendChild(r);let a=document.createElement("div");a.className="color-row";let l=document.createElement("input");return l.type="color",l.id=`in-${i.path}`,l.addEventListener("input",()=>hl(i,l.value,!1)),a.appendChild(l),e.appendChild(a),e}let t=document.createElement("div");t.className="row";let n=document.createElement("label");n.textContent=Je(i.labelKey),n.htmlFor=`in-${i.path}`;let s=document.createElement("span");if(s.className="val",t.appendChild(n),t.appendChild(s),e.appendChild(t),i.type==="range"){let r=document.createElement("input");r.type="range",r.id=`in-${i.path}`,r.min=i.min,r.max=i.max,r.step=i.step,r.addEventListener("input",()=>hl(i,Number(r.value),!1)),e.appendChild(r)}else if(i.type==="select"){let r=document.createElement("select");r.id=`in-${i.path}`;for(let o of i.options){let a=document.createElement("option");a.value=o.value,a.textContent=Je(o.labelKey,o.value),r.appendChild(a)}r.addEventListener("change",()=>hl(i,r.value,!0)),e.appendChild(r)}return e}function T_(i,e){if(i.type==="select"){let t=i.options.find(n=>n.value===e);return t?Je(t.labelKey,t.value):String(e)}if(i.type==="color")return String(e);if(i.kind==="length"){if(F.display==="imperial"){let t=Number(e)/.3048;return`${mn(t,1)}<span class="unit">ft</span>`}return`${mn(e,2)}<span class="unit">m</span>`}return`${mn(e,1)}<span class="unit">${i.unit==="\u6A18"?Je("unit.door"):i.unit||""}</span>`}function ha(){for(let i of su)for(let e of i.items){let t=Te(`.field[data-path="${e.path}"]`);if(!t)continue;let n=ru(F.params,e.path),s=t.querySelector("input, select");if(s&&(e.type==="color"?s.value=A_(n):F.display==="imperial"&&e.kind==="length"?s.value=Number(n)/.3048:s.value=n,e.type==="range")){let o=au(e.path,F.params);if(o!=null&&o>Number(s.min||0)){let a=F.display==="imperial"&&e.kind==="length"?Math.round(o/.3048*10)/10:o;s.min=a;let l=t.querySelector(".hint.floor");l||(l=document.createElement("div"),l.className="hint floor",t.appendChild(l)),l.textContent=Ne(`\u6700\u5C0F ${mn(a,1)} m\uFF08\u6D1E\u53E3\u9700\u843D\u5728\u5899\u5185 / \u6D1E\u9AD8\u4E0D\u8D85\u6A90\u9AD8\uFF09`,`Min ${mn(a,1)} m (openings must fit inside the wall / below the eave)`)}}let r=t.querySelector(".val");if(r&&(r.innerHTML=T_(e,n)),e.path==="structure.bayTarget"&&F.derived){let o=t.querySelector(".hint");o||(o=document.createElement("div"),o.className="hint",t.appendChild(o)),o.textContent=Ne(`\u5B9E\u9645\u67F1\u8DDD ${mn(F.derived.bay,2)} m \xD7 ${F.derived.bays} \u8DE8 \u2192 ${F.derived.frames} \u6980`,`Actual ${mn(F.derived.bay,2)} m \xD7 ${F.derived.bays} bays \u2192 ${F.derived.frames} frames`)}}for(let i of Yt("[data-preset]")){let[e,t,n]=i.dataset.preset.split(",").map(Number),s=F.params.building;i.setAttribute("aria-pressed",String(Math.abs(s.length-e)<.01&&Math.abs(s.width-t)<.01&&Math.abs(s.eaveHeight-n)<.01))}}function A_(i){let e=String(i||"").trim();return/^#[0-9a-f]{6}$/i.test(e)?e:"#4d6f9f"}function ji(i="init"){F.params=E_(F.params);let e=sn(F.params);if(F.params=e.params,F.safe=e.ok&&!e.warnings.length,!e.ok){Qh("bad",Ne("\u53C2\u6570\u975E\u6CD5\uFF1A","Invalid parameters: ")+e.errors.map(t=>`${t.path} ${t.message}`).join("\uFF1B"),{fix:!!F.lastValidParams}),C_(e.errors),tu(!1),ha();return}lu(),F.lastValidParams=JSON.parse(JSON.stringify(e.params)),F.derived=_i(e.params),F.structure=Gs(e.params,F.derived),F.proj=Jh(e.params,F.lang),Qh(e.warnings.length?"warn":"ok",R_()),tu(!0),ha(),mi(),L_(),du(),fu(e.warnings),U_(),O_(),z_(),k_(),yu(),N_(i)}function R_(){let i=F.derived,e=F.params,t=Ne(`\u540C\u4E00\u53C2\u6570\u6E90 \xB7 ${e.building.length} \xD7 ${e.building.width} \xD7 ${e.building.eaveHeight} m \u2192 ${i.frames} \u6980 / ${i.columns} \u67F1 / ${i.purlin.lines} \u6AA9\u6761\u7EBF / ${i.girt.pieces} \u5899\u6881 / BOM ${F.proj.bom.rows.length} \u884C`,`Single source \xB7 ${e.building.length} \xD7 ${e.building.width} \xD7 ${e.building.eaveHeight} m \u2192 ${i.frames} frames / ${i.columns} columns / ${i.purlin.lines} purlin lines / ${i.girt.pieces} girts / ${F.proj.bom.rows.length} BOM rows`),n=F.proj.validation.warnings.length?Ne(`\u3000${F.proj.validation.warnings.length} \u6761\u63D0\u793A`,`\u3000${F.proj.validation.warnings.length} warning(s)`):"";return t+n}function Qh(i,e,t={}){let n=Te("#banner");n.className=`banner ${i}`,Te("#bannerText").textContent=e;let s=Te("#bannerFix");if(s&&s.remove(),t.fix){let r=document.createElement("button");r.id="bannerFix",r.className="fix-btn",r.type="button",r.textContent=Ne("\u6062\u590D\u4E3A\u4E0A\u4E00\u6B21\u5408\u6CD5\u53C2\u6570","Restore last valid"),r.addEventListener("click",()=>{F.lastValidParams&&(F.params=JSON.parse(JSON.stringify(F.lastValidParams)),ji("recover"),$t(Ne("\u5DF2\u6062\u590D\u4E3A\u4E0A\u4E00\u6B21\u5408\u6CD5\u53C2\u6570","Restored the last valid parameters")))}),n.appendChild(r)}}function C_(i){lu();let e=F.params,t=new Set;for(let n of i||[]){let s=String(n.path||""),r=null;if(s.startsWith("building."))r=s;else if(s.startsWith("openings.")){let o=s.split(".")[1],a=[...e.openings.doors||[],...e.openings.windows||[]].find(l=>l.id===o);a&&(r=a.wall==="front"||a.wall==="back"?"building.length":"building.width",Number(a.height)>Number(e.building.eaveHeight)&&eu("building.eaveHeight",Ne("\u6D1E\u9AD8\u8D85\u8FC7\u6A90\u9AD8","Opening taller than eave")))}else Te(`.field[data-path="${s}"]`)&&(r=s);if(r&&!t.has(r)){t.add(r);let o=s.startsWith("building.")||s.startsWith("openings.")?Ne("\u8BE5\u5C3A\u5BF8\u9700\u5BB9\u7EB3\u6D1E\u53E3\u4F4D\u7F6E","Too small for the current openings"):Ne("\u8D85\u51FA\u5141\u8BB8\u8303\u56F4","Outside the allowed range");eu(r,o)}}}function eu(i,e){let t=Te(`.field[data-path="${i}"]`);if(!t)return;t.classList.add("bad");let n=t.querySelector(".hint.err");n||(n=document.createElement("div"),n.className="hint err",t.appendChild(n)),n.textContent=e}function lu(){for(let i of Yt(".field.bad")){i.classList.remove("bad");let e=i.querySelector(".hint.err");e&&e.remove()}}function tu(i){i||(Te("#consBadge").className="cons-badge bad",Te("#consBadge").textContent=Ne("\u53C2\u6570\u975E\u6CD5","Invalid parameters"))}var ca={frames:"ridge",columns:"column",doors:"door",windows:"window"};function cu(i){let e={},t={};for(let n of i.parts){t[n.element]=(t[n.element]||0)+n.instances;let s=n.subElement?`${n.element}/${n.subElement}`:n.element;e[s]=(e[s]||0)+n.instances}return{frames:t[ca.frames]||0,columns:t[ca.columns]||0,purlins:e.purlin||0,girts:e["purlin/wallgirt"]||0,columnBrace:e.brace||0,roofBrace:e["brace/roofbrace"]||0,ties:e["brace/tie"]||0,doors:t[ca.doors]||0,windows:t[ca.windows]||0}}function hu(i){let e=i.derived,t=e.openingRows.filter(s=>s.kind==="door").length,n=e.openingRows.filter(s=>s.kind==="window").length;return{frames:e.frames,columns:e.columns,purlins:e.purlin.lines,girts:e.girt.pieces,columnBrace:e.brace.diagonals,roofBrace:e.roofBrace.diagonals,ties:e.tie.lines,doors:t,windows:n}}function Dn(i,e){let t=0;for(let n of e){let s=i.bom.rows.find(r=>r.id===n);s&&typeof s.qty=="number"&&(t+=s.qty)}return t}function uu(i){let e=i.bom.rows.filter(n=>/^C0/.test(n.id)).map(n=>n.id),t=i.bom.rows.filter(n=>/^C1/.test(n.id)).map(n=>n.id);return{frames:Dn(i,["A02"]),columns:Dn(i,["A01"]),purlins:Dn(i,["A03"]),girts:Dn(i,["A04"]),columnBrace:Dn(i,["A05"]),roofBrace:Dn(i,["A06"]),ties:Dn(i,["A07"]),doors:Dn(i,e),windows:Dn(i,t)}}var P_=["frames","columns","purlins","girts","columnBrace","roofBrace","ties","doors","windows"];function L_(){let i=Te("#consBody"),e=cu(F.structure),t=hu(F.proj),n=uu(F.proj),s=P_.map(l=>{let c=e[l],h=t[l],d=n[l];return{key:l,three:c,draw:h,bom:d,same:c===h&&h===d}});i.innerHTML=s.map(l=>`<tr class="${l.same?"":"bad"}">
        <td>${At(Je(`cons.rows.${l.key}`))}${l.same?"":" \u26A0"}</td>
        <td>${l.three}</td><td>${l.draw}</td><td>${l.bom}</td>
      </tr>`).join("");let r=s.filter(l=>!l.same),o=Te("#consBadge");r.length===0?(o.className="cons-badge ok",o.textContent=`\u2713 ${Je("cons.pass")} \xB7 9/9 ${Ne("\u9879","items")}`):(o.className="cons-badge bad",o.textContent=`\u2717 ${Je("cons.fail")} \xB7 ${r.length} ${Ne("\u9879\u4E0D\u4E00\u81F4\uFF1A","mismatch: ")}${r.map(l=>Je(`cons.rows.${l.key}`)).join("\u3001")}`);let a=F.structure.stats.memberInstances;o.title=Ne(`3D \u6784\u4EF6\u5B9E\u4F8B\u5408\u8BA1 ${a}\uFF1BBOM ${F.proj.bom.rows.length} \u884C = \u76F4\u7B97 ${F.proj.bom.byState.GEOMETRIC} + \u5F85\u786E\u8BA4 ${F.proj.bom.byState.ENGINEER_REVIEW}`,`3D instances ${a}; BOM ${F.proj.bom.rows.length} rows = ${F.proj.bom.byState.GEOMETRIC} direct + ${F.proj.bom.byState.ENGINEER_REVIEW} review`),F.consRows=s}function du(){let i=F.derived,e=F.display==="imperial",t=r=>`${dl(e?r/.3048:r,1)} ${e?"ft":"m"}`,n=r=>`${dl(e?r*Sl:r,1)} ${e?"ft\xB2":"m\xB2"}`,s=[["metrics.area",n(i.footprintArea),Ne("\u5360\u5730 / \u5EFA\u7B51\u9762\u79EF","Footprint / GFA")],["metrics.eave",t(i.eaveHeight),""],["metrics.ridge",t(i.ridgeHeight),""],["metrics.bay",t(i.bay),""],["metrics.roof",n(i.roofArea),""],["metrics.wall",n(i.wallPanelArea),""]];Te("#metrics").innerHTML=s.map(([r,o])=>`<div class="metric"><b>${At(o)}</b><span>${At(Je(r))}</span></div>`).join("")}function I_(i){if(typeof i=="string"){let n=i.indexOf(" / ");return n===-1?i:Ne(i.slice(0,n),i.slice(n+3))}if(!i)return"";let e=i.message||i.path||"",t=i.messageEn||i.message||i.path||e;return Ne(e,t)}function fu(i){let e=Te("#warnBox");if(!i||!i.length){e.hidden=!0,e.innerHTML="";return}e.hidden=!1,e.innerHTML=i.map(t=>`\xB7 ${At(I_(t))}`).join("<br>")}function D_(){let i=na(),e=Te("#stage");if(!i.supported){Fs(i.reason||"no-webgl");return}try{let t=zh({params:F.params,tier:i.tier});t.mount(e,{tier:i.tier,reducedMotion:i.reducedMotion,params:F.params}),F.scene=t,F.mounted=!0,t.on("ready",()=>{mi();try{t.setVisibility(F.vis),t.setColors({roof:F.params.envelope.roofColor,wall:F.params.envelope.wallColor}),t.goToViewpoint(F.view)}catch{}}),t.on("structureChange",mi),t.on("error",n=>{n&&n.code==="E_ENV_NO_WEBGL"&&Fs("no-webgl")}),t.on("partSelect",n=>{n&&n.partId&&$t(`${n.partId}${n.part&&n.part.basisKey?` \xB7 ${n.part.basisKey}`:""}`,2200)}),F.hudTimer&&clearInterval(F.hudTimer),F.hudTimer=setInterval(mi,500),mi()}catch(t){let n=t&&t.code||"";/WEBGL|ENGINE_LOAD/.test(n)?Fs(n):(Fs("init-failed"),$t(String(t&&t.message?t.message:t)))}}function Fs(i){F.safe=!1;let e=Te("#fallback");e.hidden=!1,e.dataset.show="1",Te("#fallbackMsg").textContent=`${Je("fallback.msg")}${i?`\uFF08${i}\uFF09`:""}`,pu(),Te("#stage").classList.add("is-fallback")}function pu(){if(!F.proj||!F.proj.sheets.length)return;let i=F.proj.sheets.find(e=>e.id==="plan");i&&(Te("#fallbackSvg").innerHTML=Ds(i))}function N_(i){if(!F.mounted||!F.scene){pu();return}try{let e=F.scene.setParams(F.params,{reason:i});F.scene.setColors({roof:F.params.envelope.roofColor,wall:F.params.envelope.wallColor}),mi()}catch(e){e&&e.code==="E_ENV_NO_WEBGL"?Fs("no-webgl"):$t(String(e&&e.message?e.message:e))}}function mi(){let i=F.mounted&&F.scene?F.scene.getDiagnostics():null;if(!i)return;let e=i.derived||{};e.frames!=null&&(Te("#hudHash").textContent=Ne(`${e.frames} \u6980 \xB7 ${e.columns} \u67F1`,`${e.frames} frames / ${e.columns} columns`)),Te("#hudTris").textContent=Ne(`\u4E09\u89D2\u9762 ${mn(i.triangles,0)}`,`Triangles: ${mn(i.triangles,0)}`),Te("#hudInst").textContent=Ne(`\u5B9E\u4F8B ${i.instances}`,`Instances: ${i.instances}`),Te("#hudFps").textContent=i.fps?`FPS ${Math.round(i.fps)}`:"FPS \u2014"}function U_(){let i=Te("#sheets"),e=F.proj;if(!e||!e.sheets.length){i.innerHTML="";return}i.innerHTML=e.sheets.map((t,n)=>{let s=pi()==="en"?t.titleEn:t.titleZh;return`<article class="sheet" data-sheet="${t.id}">
        <div class="sheet-head">
          <b>${At(s)}</b>
          <span class="code">${At(t.id)} \xB7 ${t.prims.length} ${Ne("\u56FE\u5143","prims")}</span>
          <span class="acts">
            <button type="button" data-dl-svg="${n}">SVG</button>
            <button type="button" data-dl-dxf="${n}">DXF</button>
          </span>
        </div>
        <div class="sheet-body">${Ds(t)}</div>
      </article>`}).join(""),Te("#tabMeta").textContent=Ne(`${e.sheets.length} \u5F20 \xB7 \u5171 ${e.sheets.reduce((t,n)=>t+n.prims.length,0)} \u56FE\u5143`,`${e.sheets.length} sheets \xB7 ${e.sheets.reduce((t,n)=>t+n.prims.length,0)} prims`);for(let t of Yt("[data-dl-svg]"))t.addEventListener("click",()=>{let n=e.sheets[Number(t.dataset.dlSvg)];fl(`${n.id}.svg`,Ds(n),"image/svg+xml")});for(let t of Yt("[data-dl-dxf]"))t.addEventListener("click",()=>{let n=e.sheets[Number(t.dataset.dlDxf)];fl(`${n.id}.dxf`,ol(n),"application/dxf")})}function O_(){let i=F.proj,t=Te(".bom-table").querySelector("thead");t.innerHTML=`<tr>
      <th>${Je("bom.id")}</th>
      <th>${Je("bom.name")}</th>
      <th>${Je("bom.unit")}</th>
      <th>${Je("bom.qty")}</th>
      <th>${Je("bom.state")}</th>
      <th>${Je("bom.basis")}</th>
    </tr>`;let n=i.bom.rows;Te("#bomBody").innerHTML=n.map(s=>{let r=pi()==="en"?s.nameEn:s.nameZh,o=pi()==="en"?s.unitEn:s.unitZh,a=pi()==="en"?s.basisEn:s.basisZh,l=s.qty===null?'<span class="qty-null">\u2014</span>':mn(s.qty,2),c=s.state==="GEOMETRIC"?Je("bom.geometric"):Je("bom.review");return`<tr>
        <td class="id">${At(s.id)}</td>
        <td>${At(r)}</td>
        <td>${At(o)}</td>
        <td class="num">${l}</td>
        <td><span class="st ${s.state}">${At(c)}</span></td>
        <td class="basis">${At(a)}</td>
      </tr>`}).join(""),Te("#bomSum").innerHTML=`
    <span>${n.length} ${Ne("\u884C","rows")}</span>
    <span class="g">${Je("bom.geometric")} ${i.bom.byState.GEOMETRIC}</span>
    <span class="r">${Je("bom.review")} ${i.bom.byState.ENGINEER_REVIEW}</span>
    <span>${Ne("\u4E0D\u767B\u8BB0\u7ECF\u9A8C\u7CFB\u6570\uFF1A\u7B97\u4E0D\u51FA\u5C31\u7ED9\u4E0D\u51FA\u6570\u5B57","No empirical factors: no number when it cannot be computed")}</span>`,F_(n.length)}function F_(i){let e=Te('#tabs button[data-tab="bom"]');e&&(e.textContent=Ne(`BOM ${i} \u884C`,`BOM (${i} rows)`))}var B_=[["bays","\u67F1\u8DDD\u6570\u91CF","Bays",0],["bay","\u5B9E\u9645\u67F1\u8DDD m","Bay spacing m",1],["frames","\u6980\u6570 = \u67F1\u8DDD\u6570 + 1","Frames = bays + 1",0],["columns","\u94A2\u67F1 = \u6980 \xD7 (\u8DE8 + 1)","Columns = frames \xD7 (spans + 1)",0],["purlin.rowsPerSlope","\u6BCF\u5761\u6AA9\u6761\u6392\u6570","Purlin rows / slope",0],["purlin.lines","\u6AA9\u6761\u7EBF\u6570\uFF08\u5171\u4EAB\u5C4B\u810A\uFF09","Purlin lines (shared ridge)",0],["girt.rows","\u5899\u6881\u6392\u6570","Wall girt rows",0],["girt.pieces","\u5899\u6881\u6839\u6570 = \u6392 \xD7 4 \u9762","Wall girt pieces = rows \xD7 4 wall faces",0],["brace.diagonals","\u67F1\u95F4\u652F\u6491\u659C\u6746","Column bracing diagonals",0],["roofBrace.diagonals","\u5C4B\u9762\u652F\u6491\u659C\u6746","Roof bracing diagonals",0],["tie.lines","\u7CFB\u6746\u9053\u6570\uFF08\u5168\u957F\uFF09","Tie rod lines (full length)",0],["slopeDeg","\u5761\u5EA6 \xB0","Slope \xB0",1],["rise","\u77E2\u9AD8 m","Rise m",1],["ridgeHeight","\u810A\u9AD8 m","Ridge height m",1],["slopeLength","\u659C\u957F m","Slope length m",1],["roofArea","\u5C4B\u9762\u5C55\u5F00\u9762\u79EF m\xB2","Roof area m\xB2",1],["wallPanelArea","\u5899\u677F\u51C0\u9762\u79EF m\xB2","Wall panel net area m\xB2",1],["openingsArea","\u6D1E\u53E3\u9762\u79EF m\xB2","Openings area m\xB2",1],["ridgeLength","\u5C4B\u810A\u957F\u5EA6 m","Ridge length m",1],["gutterLength","\u5929\u6C9F\u957F\u5EA6 m","Gutter length m",1],["downspoutCount","\u843D\u6C34\u7BA1\u6839\u6570","Downspout count",0]];function z_(){let i=F.derived,e=Te("#deriveBody");e.innerHTML=B_.map(([t,n,s,r])=>{let o=ru(i,t);return`<div class="derive-item"><span style="font-family:inherit">${At(Ne(n,s))}</span><b>${dl(o,r)}</b></div>`}).join("")+`<div class="derive-note">${At(Je("derive.hint"))}</div>`}function k_(){let i=F.derived,e=F.structure?F.structure.parts.slice(0,3).map(a=>a.id):[],t=F.structure?F.structure.parts.every(a=>/^zs-[a-z]+-[a-z]+-[a-z0-9]+$/.test(a.id)&&a.id.length<=32):!1,n=(a,l)=>`<div class="api-card"><h4>${At(a)}</h4><ul>${l.map(c=>`<li>${c}</li>`).join("")}</ul></div>`,s=["createScene / mount / dispose","setParams(params, {reason})","setMode(build|explode|inside)","setVisibility(both|frame|shell|hidden)","setColors({roof, wall})","playBuild / setProgress / setExplode","selectPart / projectPart","goToViewpoint(id) / resetView","setReducedMotion / pause / resume","getState / getDiagnostics"],r=["ready \xB7 structureChange \xB7 cameraChange","viewpointChange \xB7 modeChange \xB7 visibilityChange","progressChange \xB7 buildStart \xB7 buildComplete","partSelect \xB7 partProject \xB7 qualityChange","fallback \xB7 error"],o=Yt("script[src]").map(a=>a.getAttribute("src")||"");Te("#apiBody").innerHTML=n(Ne("\u5DF2\u63A5\u5165\u65B9\u6CD5\uFF0812 \u7EC4\uFF09","Methods wired (12 groups)"),s.map(a=>`<code>${At(a)}</code>`))+n(Ne("\u5DF2\u76D1\u542C\u4E8B\u4EF6","Events subscribed"),r.map(a=>At(a)))+n(Ne("\u96F6\u4EF6 ID \u8BED\u6CD5","partId grammar"),["<code>zs-&lt;group&gt;-&lt;element&gt;-&lt;tag&gt;</code>",`${Ne("\u5168\u91CF\u6821\u9A8C","Full check")}: <b class="${t?"ok":"part"}">${t?"PASS":"FAIL"}</b> \xB7 ${F.structure?F.structure.parts.length:0} ${Ne("\u4E2A\u96F6\u4EF6","parts")}`,`${Ne("\u793A\u4F8B","Sample")}: ${e.map(a=>`<code>${At(a)}</code>`).join(" ")}`])+n(Ne("\u6027\u80FD\u9884\u7B97","Performance budget"),[`${Ne("\u4EA4\u4E92\u524D\u5916\u90E8\u811A\u672C","External scripts before interaction")}: <b class="ok">${o.length}</b>${o.length?`\uFF08${o.map(a=>a.split("/").pop()).join(" + ")}\uFF1B\u7AD9\u70B9\u7EDF\u8BA1\u811A\u672C\u4EC5\u6B63\u5F0F\u7AD9\u542F\u7528\uFF09`:"\uFF08\u5355\u6587\u4EF6\u5185\u8054\uFF09"}`,`${Ne("\u9996\u6279\u4F53\u79EF","First batch")}: <b class="ok">\u2264 3 MiB</b>`,`${Ne("\u5355\u753B\u5E03","Single canvas")}: <b class="ok">1</b> ${Ne("\u6309\u9700\u6E32\u67D3 / DPR \u5206\u6863","on-demand RAF / DPR tiers")}`,`${Ne("\u4E09\u89D2\u9762\u4F30\u7B97","Triangles")}: ${mn(F.structure?F.structure.stats.trianglesEstimate:0,0)}`])+n(Ne("\u53C2\u6570\u5951\u7EA6","Parameter contract"),[`${Ne("\u53C2\u6570\u53E3\u5F84","Parameter basis")}: ${Ne("\u51E0\u4F55\u8F93\u5165\uFF0C\u4E0D\u542B\u622A\u9762\u9009\u578B\u4E0E\u7ED3\u6784\u8BA1\u7B97","geometric inputs only, no section sizing or structural calculation")}`,`${Ne("\u7EDF\u4E00 derive \u5165\u53E3","Single derive entry")}: <code>deriveCore()</code>`,`${Ne("\u8DE8\u5EA6\u89C4\u5219","Span rule")}: ${Ne(`\u5355\u8DE8\u95E8\u5F0F\u521A\u67B6\uFF1B\u5BBD\u5EA6 > ${kt.warningSpan} m \u63D0\u793A\u987B\u7ED3\u6784\u5DE5\u7A0B\u5E08\u590D\u6838`,`single-span portal frame; width > ${kt.warningSpan} m flagged for engineer review`)}`])+`<div class="api-note">${At(Ne("\u8BE5\u9762\u677F\u5217\u51FA\u672C\u9875\u4E0E 3D / \u56FE\u7EB8 / BOM \u4E4B\u95F4\u7684\u63A5\u53E3\u65B9\u6CD5\u4E0E\u4E8B\u4EF6\uFF0C\u4F9B\u6280\u672F\u65B9\u5BF9\u63A5\u6838\u5BF9\uFF1B\u540C\u4E00\u4EFD\u6D3E\u751F\u7ED3\u679C\u9A71\u52A8\u4E09\u5904\u8F93\u51FA\u3002","This panel lists the methods and events used between this page and the 3D scene, drawings and BOM, so a technical reviewer can check the wiring; one derived result drives all three outputs."))}</div>`}var nu=0;function hl(i,e,t){let n=e;i.type==="range"&&(n=Number(e),i.path==="structure.braceEveryN"&&(n=Math.round(n)),i.path==="openings.doors.0.qty"&&(n=Math.round(n))),i.kind==="length"&&F.display==="imperial"&&(n=Number(e)*.3048);let s=au(i.path,F.params);s!=null&&(n<s&&(n=s),i.type==="range"&&Number(n)>Number(i.max)&&(n=Number(i.max))),F.params=gi(F.params,i.path,n),clearTimeout(nu),nu=setTimeout(()=>{ji(`ui:${i.path}`),i.rebuild&&$t(Je("toast.applied"))},t?0:90)}function mu(i,e,t){F.params=gi(F.params,"building.length",i),F.params=gi(F.params,"building.width",e),F.params=gi(F.params,"building.eaveHeight",t),ji("preset"),$t(Je("toast.applied"))}function ua(i,e,t){for(let n of Yt(`#${i} button`)){let s=n.dataset[e]===t;n.classList.toggle("on",s),n.setAttribute("aria-pressed",String(s))}}function V_(i){if(F.mode=i,ua("modeSeg","mode",i),!!F.mounted)try{F.scene.setMode(i),i==="build"&&F.scene.playBuild()}catch(e){$t(String(e&&e.message?e.message:e))}}function H_(i){if(F.view=i,ua("viewSeg","view",i),!!F.mounted)try{F.mode==="inside"&&(F.scene.setMode("build"),F.mode="build",ua("modeSeg","mode","build")),F.scene.goToViewpoint(i)}catch(e){$t(String(e&&e.message?e.message:e))}}function G_(i){if(F.vis=i,ua("visSeg","vis",i),!!F.mounted)try{F.scene.setVisibility(i)}catch(e){$t(String(e&&e.message?e.message:e))}}function gu(i){for(let e of Yt("#tabs button[data-tab]")){let t=e.dataset.tab===i;e.setAttribute("aria-selected",String(t)),e.classList.toggle("on",t)}for(let e of Yt(".tabpane"))e.classList.toggle("on",e.id===`tab-${i}`);Te("#expAllSvg").hidden=i!=="drawings",Te("#expAllDxf").hidden=i!=="drawings",Te("#expBomCsv").hidden=i!=="bom"}function W_(){F.lang=F.lang==="zh"?"en":"zh",ll(F.lang),cl(),_u(),Te("#unitBtn").textContent=F.display==="metric"?Je("unit.metric"):Je("unit.imperial"),Te("#langBtn").textContent=F.lang==="zh"?"EN":"\u4E2D",ou(),ji("lang")}function $_(){F.display=F.display==="metric"?"imperial":"metric",Te("#unitBtn").textContent=F.display==="metric"?Je("unit.metric"):Je("unit.imperial"),ha(),du(),fu(F.proj?F.proj.validation.warnings:[]),yu()}function _u(){let i=Je("meta.title",null);i&&(document.title=i);let e=document.querySelector('meta[name="description"]');e&&e.setAttribute("content",Je("meta.desc",""))}function xu(){try{let i=(new URLSearchParams(location.search).get("lang")||"").toLowerCase();if(i==="en"||i==="zh")return i;let e=(location.pathname||"").toLowerCase();if(/^\/en(\/|$)/.test(e))return"en";if(/^\/zh(\/|$)/.test(e))return"zh";let t=(document.documentElement.getAttribute("lang")||"").toLowerCase();if(t.startsWith("en"))return"en";if(t.startsWith("zh"))return"zh"}catch{}return"zh"}var ul={review:{zh:"/zh/contact/?path=drawings&cta_source=configurator_review#quote-form",en:"/en/contact/?path=drawings&cta_source=configurator_review#quote-form"},quotePhone:"8613192007378"};function X_(){let i=F.params.building,e=F.display==="imperial",t=n=>e?Math.round(n/.3048*10)/10:n;return`${t(i.length)}\xD7${t(i.width)}\xD7${t(i.eaveHeight)} ${e?"ft":"m"}`}function yu(){let i=Te("#ctaReview"),e=Te("#ctaQuote");if(!i||!e)return;i.href=ul.review[F.lang]||ul.review.zh,i.dataset.ctaSource="configurator_review";let t=X_(),n=F.lang==="zh"?`\u914D\u7F6E\u5668\u65B9\u6848 ${t}\uFF0C\u60F3\u6309\u8FD9\u4EFD\u6E05\u5355\u8BE2\u4EF7
ref: configurator_quote`:`Configurator scheme ${t}, requesting pricing from this list
ref: configurator_quote`;e.href=`https://wa.me/${ul.quotePhone}?text=${encodeURIComponent(n)}`,e.dataset.ctaSource="configurator_quote"}function $t(i,e=1800){let t=Te("#toast");t.textContent=i,t.dataset.show="1",clearTimeout($t._t),$t._t=setTimeout(()=>{t.dataset.show="0"},e)}function fl(i,e,t){let n=new Blob([e],{type:`${t};charset=utf-8`}),s=URL.createObjectURL(n),r=document.createElement("a");r.href=s,r.download=i,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(s),2e3)}var q_=(()=>{let i=new Uint32Array(256);for(let e=0;e<256;e+=1){let t=e;for(let n=0;n<8;n+=1)t=t&1?3988292384^t>>>1:t>>>1;i[e]=t>>>0}return i})();function Z_(i){let e=4294967295;for(let t=0;t<i.length;t+=1)e=q_[(e^i[t])&255]^e>>>8;return(e^4294967295)>>>0}function vu(i){let e=new TextEncoder,t=[],n=[],s=0,r=c=>{let h=new Uint8Array(4);return h[0]=c&255,h[1]=c>>>8&255,h[2]=c>>>16&255,h[3]=c>>>24&255,h},o=c=>{let h=new Uint8Array(2);return h[0]=c&255,h[1]=c>>>8&255,h};for(let c of i){let h=typeof c.data=="string"?e.encode(c.data):c.data,d=Z_(h),f=[r(67324752),o(20),o(0),o(0),o(0),o(0),r(d),r(h.length),r(h.length),o(c.name.length),o(0),e.encode(c.name)],p=30+c.name.length;for(let g of f)t.push(g);t.push(h),n.push([r(33639248),o(20),o(20),o(0),o(0),o(0),o(0),r(d),r(h.length),r(h.length),o(c.name.length),o(0),o(0),o(0),o(0),r(0),r(s),e.encode(c.name)]),s+=p+h.length}let a=s,l=0;for(let c of n){for(let h of c)t.push(h);l+=c.reduce((h,d)=>h+d.length,0)}return t.push(r(101010256),o(0),o(0),o(i.length),o(i.length),r(l),r(a),o(0)),new Blob(t,{type:"application/zip"})}function bu(i,e){let t=URL.createObjectURL(e),n=document.createElement("a");n.href=t,n.download=i,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(t),2e3)}function Y_(){if(!F.proj)return;let i=F.proj.sheets.map(e=>({name:`${e.id}.svg`,data:Ds(e)}));bu(`zhongsai-scheme-drawings-svg-${ml()}.zip`,vu(i)),$t(Ne(`\u5DF2\u5BFC\u51FA ${i.length} \u5F20 SVG`,`Exported ${i.length} SVGs`))}function K_(){if(!F.proj)return;let i=F.proj.sheets.map(e=>({name:`${e.id}.dxf`,data:ol(e)}));bu(`zhongsai-scheme-drawings-dxf-${ml()}.zip`,vu(i)),$t(Ne(`\u5DF2\u5BFC\u51FA ${i.length} \u5F20 DXF`,`Exported ${i.length} DXFs`))}function J_(){if(!F.proj)return;let i=F.params.project||{},e=["id","project_code","project_revision","project_date","category","name_zh","name_en","unit_zh","unit_en","qty","state","basis_zh","basis_en"],t=s=>`"${String(s??"").replace(/"/g,'""')}"`,n=[e.join(",")].concat(F.proj.bom.rows.map(s=>[s.id,i.code||"",i.revision||"",i.date||"",s.catZh,s.nameZh,s.nameEn,s.unitZh,s.unitEn,s.qty===null?"":s.qty,s.state,s.basisZh,s.basisEn].map(t).join(",")));fl(`zhongsai-scheme-bom-${ml()}.csv`,`\uFEFF${n.join(`\r
`)}`,"text/csv"),$t(Ne(`\u5DF2\u5BFC\u51FA ${F.proj.bom.rows.length} \u884C BOM`,`Exported ${F.proj.bom.rows.length} BOM rows`))}function ml(){let i=F.params.building;return`${i.length}x${i.width}x${i.eaveHeight}`.replace(/\./g,"_")}function At(i){return String(i??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Os(i){document.body.classList.toggle("panel-open",!!i);let e=Te("#panelBtn");e&&e.setAttribute("aria-expanded",String(!!i));let t=Te("#panelScrim");t&&t.setAttribute("aria-hidden",String(!i))}function j_(){for(let i of Yt("[data-preset]"))i.addEventListener("click",()=>{let[e,t,n]=i.dataset.preset.split(",").map(Number);mu(e,t,n),window.matchMedia&&window.matchMedia("(max-width: 1180px)").matches&&Os(!1)});Te("#panelBtn").addEventListener("click",()=>Os(!document.body.classList.contains("panel-open"))),Te("#panelClose").addEventListener("click",()=>Os(!1)),Te("#panelScrim").addEventListener("click",()=>Os(!1));for(let i of Yt("#modeSeg button"))i.addEventListener("click",()=>V_(i.dataset.mode));for(let i of Yt("#viewSeg button"))i.addEventListener("click",()=>H_(i.dataset.view));for(let i of Yt("#visSeg button"))i.addEventListener("click",()=>G_(i.dataset.vis));for(let i of Yt("#tabs button[data-tab]"))i.addEventListener("click",()=>gu(i.dataset.tab));Te("#langBtn").addEventListener("click",W_),Te("#unitBtn").addEventListener("click",$_),Te("#expAllSvg").addEventListener("click",Y_),Te("#expAllDxf").addEventListener("click",K_),Te("#expBomCsv").addEventListener("click",J_),window.addEventListener("resize",()=>{if(F.mounted)try{F.scene.resize&&F.scene.resize()}catch{}}),document.addEventListener("keydown",i=>{if(i.key==="Escape"&&document.body.classList.contains("panel-open")&&Os(!1),i.key==="Escape"&&F.mounted)try{F.scene.selectPart(null)}catch{}})}function iu(){F.lang=xu(),ll(F.lang),cl(),_u(),Te("#unitBtn").textContent=F.display==="metric"?Je("unit.metric"):Je("unit.imperial"),Te("#langBtn").textContent=F.lang==="zh"?"EN":"\u4E2D",j_(),ou(),gu("drawings"),ji("boot"),D_(),setTimeout(()=>mi(),900)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",iu):iu();window.__ZS__={get state(){return F},counts(){return!F.structure||!F.proj?{three:null,drawings:null,bom:null,derived:null}:{three:cu(F.structure),drawings:hu(F.proj),bom:uu(F.proj),derived:{frames:F.derived.frames,columns:F.derived.columns,purlins:F.derived.purlin.lines,girts:F.derived.girt.pieces,ties:F.derived.tie.lines}}},sceneHash(){try{return F.scene?F.scene.getState().hash:""}catch{return""}},rebuilds(){try{return F.scene?F.scene.getDiagnostics().rebuilds:0}catch{return 0}},bounds(){return pl(F.params)},set(i){F.params={...F.params,...i},ji("api")},setPreset(i,e,t){mu(i,e,t)},lang:()=>pi(),cta(){let i=Te("#ctaReview"),e=Te("#ctaQuote");return{review:i?i.getAttribute("href"):null,reviewSource:i?i.dataset.ctaSource:null,quote:e?e.getAttribute("href"):null,quoteSource:e?e.dataset.ctaSource:null,reviewText:i?i.textContent.trim():null,quoteText:e?e.textContent.trim():null}},detectLang:xu,scene:()=>F.scene};})();
