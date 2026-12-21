(()=>{var ns="zs-param@2.0-joint";var wl=10.7639104167,ut={length:{min:5,max:200},width:{min:5,max:120},eaveHeight:{min:3,max:30},slopeDeg:{min:1,max:30},bayTarget:{min:5,max:9},purlinSpacing:{min:1,max:2},girtSpacing:{min:1,max:2},panelWidth:{min:.8,max:1.2},braceEveryN:{min:1,max:10}},Hs=["factory","warehouse"],Gs=["single-skin","double-skin","sandwich"],kt={bayTargetDefault:6,spanLocked:1,warningSpan:36,gableOverhang:.3,roofOverhang:.4,tieLines:3,roofBracePerBay:4},xa=1e-6;function wt(n){return typeof n=="number"&&Number.isFinite(n)}function El(n){return JSON.parse(JSON.stringify(n))}function ya(n,e){if(Array.isArray(n)||Array.isArray(e))return e===void 0?n:El(e);if(n&&e&&typeof n=="object"&&typeof e=="object"){let t=El(n);for(let i of Object.keys(e))t[i]=ya(n[i],e[i]);return t}return e===void 0?n:e}function ts(n,e,t){return Math.min(t,Math.max(e,n))}function Jt(n){return Math.round(n*1e4)/1e4}function Vs(n){return Math.ceil(n-xa)}var Cu=()=>{let n=new Date,e=t=>String(t).padStart(2,"0");return`${n.getFullYear()}-${e(n.getMonth()+1)}-${e(n.getDate())}`};function is(n={}){let e={schemaVersion:ns,locale:"zh",units:{storage:"m",display:"metric"},project:{name:"\u4E2D\u8D5B\u94A2\u7ED3\u6784\u65B9\u6848",code:"ZS-SCHEME-0001",revision:"V1.0",date:Cu()},building:{use:"factory",length:60,width:30,eaveHeight:8},roof:{form:"gable",slopeDeg:5},structure:{bayTarget:6,spans:1,maxSpan:36,purlinSpacing:1.5,girtSpacing:1.5,braceEveryN:4},envelope:{panelWidth:1,roofColor:"#4d6f9f",wallColor:"#e2e7ee",cladding:"single-skin",roofOverhang:.4,gableOverhang:.3,gutter:!0,downspoutSpacing:12,roofThicknessMm:.5,wallThicknessMm:.5},openings:{rollerDoorCount:1,personDoor:!0,windowBand:!0,canopy:!1,doors:[{id:"M1",type:"rolling",wall:"front",offset:3,width:4,height:4,qty:1},{id:"M2",type:"personnel",wall:"front",offset:12,width:1,height:2.1,qty:1}],windows:[{id:"C1",type:"window",wall:"left",offset:3,width:1.5,height:1.2,sill:1.2,qty:3},{id:"C2",type:"window",wall:"right",offset:3,width:1.5,height:1.2,sill:1.2,qty:3},{id:"C3",type:"window",wall:"back",offset:6,width:1.5,height:1.2,sill:1.2,qty:2}],skylights:[]},crane:{enabled:!1,tonnage:0},extras:{mezzanine:!1,office:!1,canopy:{enabled:!1,width:3,depth:2,qty:1},ventilatorQty:0}};return ya(e,n)}function sn(n={}){let e=n||{};e.dims&&!e.building&&(e=Pu(e));let t=ya(is(),e),i=[],s=[];Hs.includes(t.building.use)||(i.push({path:"building.use",code:"E_INVALID_USE",message:`use must be one of ${Hs.join("/")}`}),t.building.use="factory");for(let l of["length","width","eaveHeight"]){let c=t.building[l];wt(c)?(c<ut[l].min||c>ut[l].max)&&(i.push({path:`building.${l}`,code:"E_OUT_OF_RANGE",message:`${l}=${c} outside ${ut[l].min}..${ut[l].max} m`}),t.building[l]=ts(c,ut[l].min,ut[l].max)):(i.push({path:`building.${l}`,code:"E_NOT_NUMBER",message:`${l} must be a finite number`}),t.building[l]=is().building[l])}(!wt(t.roof.slopeDeg)||t.roof.slopeDeg<ut.slopeDeg.min||t.roof.slopeDeg>ut.slopeDeg.max)&&(i.push({path:"roof.slopeDeg",code:"E_OUT_OF_RANGE",message:"roof slope outside allowed range"}),t.roof.slopeDeg=ts(wt(t.roof.slopeDeg)?t.roof.slopeDeg:5,ut.slopeDeg.min,ut.slopeDeg.max)),t.roof.form!=="gable"&&(i.push({path:"roof.form",code:"E_NOT_IMPLEMENTED",message:"phase-1 only supports gable roof"}),s.push("\u5355\u5761\u5C4B\u9762\u4E3A\u9884\u7559\u6269\u5C55\u70B9\uFF0C\u672C\u7248\u6309\u53CC\u5761\u51FA\u56FE / mono roof reserved, gable used"),t.roof.form="gable");for(let[l,c]of Object.entries({bayTarget:ut.bayTarget,purlinSpacing:ut.purlinSpacing,girtSpacing:ut.girtSpacing,braceEveryN:ut.braceEveryN})){let h=t.structure[l];(!wt(h)||h<c.min||h>c.max)&&(i.push({path:`structure.${l}`,code:"E_OUT_OF_RANGE",message:`${l} outside ${c.min}..${c.max}`}),t.structure[l]=ts(wt(h)?h:c.min,c.min,c.max))}t.structure.spans!==1&&(s.push("\u591A\u8DE8\u4E3A\u9884\u7559\u6269\u5C55\u70B9\uFF1A\u5F53\u524D\u7248\u672C\u9501\u5B9A\u5355\u8DE8\uFF083D/\u56FE\u7EB8/BOM \u540C\u53E3\u5F84\uFF09 / multi-span reserved, single span locked for now"),t.structure.spans=1),t.building.width>kt.warningSpan&&s.push(`\u8DE8\u5EA6 ${Jt(t.building.width)} m > ${kt.warningSpan} m\uFF0C\u95E8\u5F0F\u521A\u67B6\u53EF\u884C\u6027\u987B\u7ED3\u6784\u5DE5\u7A0B\u5E08\u590D\u6838 / span ${Jt(t.building.width)} m > ${kt.warningSpan} m, needs structural review by engineer`),(!wt(t.envelope.panelWidth)||t.envelope.panelWidth<ut.panelWidth.min||t.envelope.panelWidth>ut.panelWidth.max)&&(i.push({path:"envelope.panelWidth",code:"E_OUT_OF_RANGE",message:"panelWidth outside allowed range"}),t.envelope.panelWidth=ts(wt(t.envelope.panelWidth)?t.envelope.panelWidth:1,ut.panelWidth.min,ut.panelWidth.max)),Gs.includes(t.envelope.cladding)||(i.push({path:"envelope.cladding",code:"E_INVALID_CLADDING",message:`cladding must be one of ${Gs.join("/")}`}),t.envelope.cladding="single-skin");let r=t.openings.rollerDoorCount;(!wt(r)||r<0||r>4||!Number.isInteger(r))&&(i.push({path:"openings.rollerDoorCount",code:"E_OUT_OF_RANGE",message:"rollerDoorCount must be integer 0..4"}),t.openings.rollerDoorCount=ts(Math.round(wt(r)?r:1),0,4));let a=t.building.width,o=t.building.length;for(let l of[...t.openings.doors,...t.openings.windows]){let c=l.wall==="front"||l.wall==="back"?o:a;(!wt(l.width)||l.width<=0)&&i.push({path:`openings.${l.id}`,code:"E_INVALID_WIDTH",message:`${l.id}: width invalid`}),(!wt(l.height)||l.height<=0)&&i.push({path:`openings.${l.id}`,code:"E_INVALID_HEIGHT",message:`${l.id}: height invalid`}),wt(l.offset)&&wt(l.width)&&(l.offset<0||l.offset+l.width>c+xa)&&i.push({path:`openings.${l.id}`,code:"E_OUT_OF_WALL",message:`${l.id}: \u6D1E\u53E3\u8D85\u51FA\u5899\u957F / opening outside wall ${c} m`}),wt(l.height)&&l.height>t.building.eaveHeight+xa&&i.push({path:`openings.${l.id}`,code:"E_ABOVE_EAVE",message:`${l.id}: \u6D1E\u9AD8\u8D85\u8FC7\u6A90\u53E3\u9AD8 / above eave`})}return["metric","imperial"].includes(t.units.display)||(i.push({path:"units.display",code:"E_INVALID_UNIT",message:"units.display must be metric|imperial"}),t.units.display="metric"),t.schemaVersion=ns,t.units.storage="m",{ok:i.length===0,params:t,errors:i,warnings:s}}function Pu(n){let e=n.dims||{},t=n.structure||{},i={building:{use:n.project&&(n.project.buildingType||n.project.usage)||n.building?.use||"factory",length:e.length??60,width:e.width??30,eaveHeight:e.eaveHeight??8},roof:{form:n.roof&&n.roof.form||(e.roofType==="mono"?"mono":"gable"),slopeDeg:wt(n.roof&&n.roof.slopeDeg)?n.roof.slopeDeg:wt(e.roofSlopeDeg)?e.roofSlopeDeg:5},structure:{bayTarget:wt(t.bayTarget)?t.bayTarget:wt(t.baySpacingTarget)?t.baySpacingTarget:kt.bayTargetDefault,spans:1,purlinSpacing:t.purlinSpacing??1.5,girtSpacing:t.girtSpacing??1.5,braceEveryN:t.braceEveryN??4},openings:{}};if(n.project&&(i.project=n.project),n.units&&(i.units=n.units),(e.roofOverhang!=null||e.gableOverhang!=null)&&(i.envelope={roofOverhang:e.roofOverhang??kt.roofOverhang,gableOverhang:e.gableOverhang??kt.gableOverhang}),n.envelope){i.envelope=i.envelope||{},n.envelope.gutter!=null&&(i.envelope.gutter=n.envelope.gutter),n.envelope.downspoutSpacing!=null&&(i.envelope.downspoutSpacing=n.envelope.downspoutSpacing),n.envelope.cladding&&(i.envelope.cladding=n.envelope.cladding),n.envelope.roofColor&&(i.envelope.roofColor=n.envelope.roofColor),n.envelope.wallColor&&(i.envelope.wallColor=n.envelope.wallColor);let s=n.envelope.wall&&n.envelope.wall.material;s&&(i.envelope.cladding=s==="single-skin"?"single-skin":s==="double-skin"?"double-skin":"sandwich"),n.envelope.roof&&n.envelope.roof.color&&(i.envelope.roofColor=n.envelope.roof.color),n.envelope.wall&&n.envelope.wall.color&&(i.envelope.wallColor=n.envelope.wall.color)}return n.openings&&(n.openings.doors&&(i.openings.doors=n.openings.doors),n.openings.windows&&(i.openings.windows=n.openings.windows),n.openings.skylights&&(i.openings.skylights=n.openings.skylights)),n.extras&&(i.extras=n.extras),n.crane&&(i.crane=n.crane),i}function xi(n){let t=(n&&n.building&&n.schemaVersion===ns?{params:n}:sn(n)).params||n,i=t.building.length,s=t.building.width,r=t.building.eaveHeight,a=t.roof.slopeDeg,o=a*Math.PI/180,l=Math.cos(o),c=Math.tan(o),h=t.envelope.roofOverhang,d=t.envelope.gableOverhang,f=Math.max(1,Math.round(i/t.structure.bayTarget)),m=i/f,g=f+1,x=kt.spanLocked,p=g*(x+1),u=Array.from({length:g},(pe,oe)=>Jt(oe*m)),w=Array.from({length:g},(pe,oe)=>String(oe+1)),y=["A","B"],T=s/2*c,N=r+T,R=(s/2+h)/l,E=a,z=.5*s*T,b=2*z,M=R*(i+2*d),B=2*M,Y=Vs(R/t.structure.purlinSpacing)+1,ne=2*Y-1,L=i+2*d,k=ne*L,$=Vs(r/t.structure.girtSpacing)+1,Q=$*4,J=2*(i+s),Z=$*J,te=[];for(let pe=1;pe<=f;pe++)(pe===1||pe===f||(pe-1)%t.structure.braceEveryN===0)&&te.push(pe);let se=te.length*2,ue=se*2,q=Math.sqrt(m*m+r*r),re=te.length*kt.roofBracePerBay,de=Math.sqrt(m*m+R*R),xe=kt.tieLines,_e=xe*i,Ee=J*r+b,Ce=t.openings.doors.reduce((pe,oe)=>pe+oe.width*oe.height*(oe.qty||1),0),Me=t.openings.windows.reduce((pe,oe)=>pe+oe.width*oe.height*(oe.qty||1),0),Pe=(t.openings.skylights||[]).reduce((pe,oe)=>pe+oe.width*oe.length*(oe.qty||1),0),C=Ce+Me,le=Math.max(0,Ee-C),K=i+2*d,A=t.envelope.gutter?2*i:0,V=Math.max(2,Vs(i/t.envelope.downspoutSpacing)+1)*2,H=V*r,v=t.extras.canopy&&t.extras.canopy.enabled?t.extras.canopy.width*t.extras.canopy.depth*t.extras.canopy.qty:0,_=Math.max(1,Math.ceil(i/t.envelope.panelWidth)),U=Math.max(1,Math.ceil(i/t.envelope.panelWidth)),j=Math.max(1,Math.ceil(s/t.envelope.panelWidth)),ee=i*s*r+i*.5*s*T,ie=[{index:0,z0:0,z1:Jt(s),width:Jt(s),half:Jt(s/2),ridgeZ:Jt(s/2),rise:Jt(T),ridgeHeight:Jt(N),axisLeft:"a",axisRight:"b"}];return{schemaVersion:ns,length:i,width:s,eaveHeight:r,area:i*s,footprintArea:i*s,perimeter:J,volume:ee,bay:m,bays:f,frames:g,spans:x,columns:p,axisNumbers:w,axisLetters:y,slopeDeg:a,slopeAngleDeg:E,slopePercent:c*100,rise:T,ridgeHeight:N,slopeLength:R,roofArea:B,roofAreaPerSlope:M,gableAreaEach:z,gableAreaTotal:b,wallGrossArea:Ee,wallArea:Ee,openingsArea:C,doorsArea:Ce,windowsArea:Me,skylightArea:Pe,wallPanelArea:le,purlin:{rowsPerSlope:Y,lines:ne,length:k,spacing:t.structure.purlinSpacing,pieceLength:L},girt:{rows:$,pieces:Q,length:Z,spacing:t.structure.girtSpacing},brace:{bays:te,planes:se,diagonals:ue,diagonalLength:q},roofBrace:{diagonals:re,diagonalLength:de,perBay:kt.roofBracePerBay},tie:{lines:xe,length:_e},ridgeLength:K,gutterLength:A,downspoutCount:V,downspoutLength:H,canopyArea:v,openingRows:Lu(t),purlinProjectedRows:Iu(t,l),grid:{bays:f,baySpacing:m,frameCount:g,frameXs:u,axisLabels:w},spanCount:x,spanWidth:Jt(s),spans_list:ie,columnLineAxes:["a","b"],columnLineZ:[0,Jt(s)],internalColumnLines:0,columnLineCount:2,purlinsPerSlope:Y,purlinLines:ne,ridgeLines:1,girtRows:$,roofPanelSegments:_,wallPanelSegmentsLong:U,wallPanelSegmentsShort:j,girtLevels:Array.from({length:$},(pe,oe)=>Jt(Math.min(r,oe*t.structure.girtSpacing)))}}function Tl(n){return Object.assign(n,{spans:n.spans_list})}function Lu(n){let e=[];for(let t of n.openings.doors)for(let i=0;i<(t.qty||1);i++)e.push({...t,index:i+1,kind:"door",wallLength:t.wall==="front"||t.wall==="back"?n.building.length:n.building.width,from:t.offset+i*(t.width+.5)});for(let t of n.openings.windows)for(let i=0;i<(t.qty||1);i++)e.push({...t,index:i+1,kind:"window",wallLength:t.wall==="front"||t.wall==="back"?n.building.length:n.building.width,from:t.offset+i*(t.width+1),sill:t.sill??1});return e}function Iu(n,e){let t=n.building.width,i=n.envelope.roofOverhang,s=(t/2+i)/e,r=Vs(s/n.structure.purlinSpacing)+1,a=[];for(let o=0;o<r;o++){let l=o*n.structure.purlinSpacing,c=t/2-l*e;if(c<-i-1e-6)break;a.push(+c.toFixed(6))}return a}var ve={column:{h:.36,w:.24},rafter:{h:.42,w:.22},ridgePlate:{h:.46,w:.03},purlin:{h:.16,w:.06},girt:{h:.14,w:.05},brace:{r:.035},tie:{r:.03},gutter:{h:.22,w:.3},panelT:.045,doorT:.07,glassT:.03};var va=4.2;var Al=4.6;function Qe(n){return Math.round(n*1e4)/1e4}function De(n,e,t){return[Qe(n),Qe(e),Qe(t)]}function ba(n){return{colorKey:"steel",selectable:!0,...n,a:n.a?n.a.map(Qe):void 0,b:n.b?n.b.map(Qe):void 0}}function Ws(n,e){let{length:t,width:i,eaveHeight:s}=n.building,{rise:r,ridgeHeight:a,slopeLength:o,grid:l,purlinsPerSlope:c,girtRows:h,roofPanelSegments:d}=e,f=i/2,m=e.spans&&e.spans.length?e.spans:[{index:0,z0:0,z1:i,width:i,half:f,ridgeZ:f,rise:r,ridgeHeight:a,axisLeft:"a",axisRight:"b"}],g=m.length,x=e.columnLineAxes||(g===1?["a","b"]:["a","c","b"]),p=e.columnLineZ||[0,...m.map(A=>A.z1)],u=Qe(ve.column.w/2+ve.panelT/2+.04),w=Math.atan2(r,f),y=Qe(ve.rafter.h/2+ve.panelT/2+.04),T=Qe(y*Math.cos(w)),N=Qe(y*Math.sin(w)),R=[],E=new Map,z=0;function b(A,P){if(E.has(A))return E.get(A);let V={id:A,group:P.group,element:P.element,axis:P.axis,subElement:P.subElement||null,selectable:P.selectable!==!1,modes:P.modes||["build","explode","inside"],explode:P.explode,instances:0,geometryKey:P.geometryKey,dims:P.dims||null,basisKey:P.basisKey||"",basisValue:P.basisValue??null};return E.set(A,V),V}function M(A,P){let V=b(A.id,A);V.instances+=1,R.push(ba({partId:V.id,group:V.group,element:V.element,subElement:V.subElement,axis:V.axis,geometryKey:V.geometryKey,phase:A.phase||"frame",order:z++,explode:V.explode,...P}))}let B=[0,0,-2.6],Y=[0,0,2.6];for(let A=0;A<=l.bays;A++){let P=l.frameXs[A],V=String(A+1).padStart(2,"0");for(let H=0;H<=g;H++){let v=p[H],_=x[H],U=H===0||H===g;M({id:`zs-frame-column-${_}${V}`,group:"frame",element:"column",axis:_,subElement:U?null:"pendulum",geometryKey:"ibeam",dims:U?{...ve.column,length:s,kind:"H \u578B\u94A2\u67F1\uFF08\u793A\u610F\u622A\u9762\uFF09"}:{...ve.column,length:s,kind:"\u5185\u67F1 / \u6447\u6446\u67F1\uFF08\u4E0A\u4E0B\u7AEF\u94F0\u63A5\uFF0C\u793A\u610F\u622A\u9762\uFF09"},explode:U?_==="a"?B:Y:[0,1.25,0],basisKey:U?"baySpacing":"spanRule",basisValue:Qe(U?l.baySpacing:e.spanWidth||i),phase:"frame"},{a:[P,0,v],b:[P,s,v],w:ve.column.w,h:ve.column.h,colorKey:U?"steel":"pendulum"})}for(let H of m){let v=H.index===0?"":`s${H.index+1}`,_=Qe(Math.hypot(H.width/2,H.rise));M({id:`zs-frame-rafter-${v}a${V}`,group:"frame",element:"rafter",axis:H.axisLeft,geometryKey:"ibeam",dims:{...ve.rafter,length:_,kind:"H \u578B\u94A2\u659C\u6881\uFF08\u793A\u610F\u622A\u9762\uFF09"},explode:[0,2.2,-1.2],basisKey:"slopeLength",basisValue:_,phase:"frame"},{a:De(P,s,H.z0),b:De(P,H.ridgeHeight,H.ridgeZ),w:ve.rafter.w,h:ve.rafter.h,colorKey:"steel",dirHint:1}),M({id:`zs-frame-rafter-${v}b${V}`,group:"frame",element:"rafter",axis:H.axisRight,geometryKey:"ibeam",dims:{...ve.rafter,length:_,kind:"H \u578B\u94A2\u659C\u6881\uFF08\u793A\u610F\u622A\u9762\uFF09"},explode:[0,2.2,1.2],basisKey:"slopeLength",basisValue:_,phase:"frame"},{a:De(P,H.ridgeHeight,H.ridgeZ),b:De(P,s,H.z1),w:ve.rafter.w,h:ve.rafter.h,colorKey:"steel",dirHint:-1}),M({id:`zs-frame-ridge-${v}${V}`,group:"frame",element:"ridge",axis:V,geometryKey:"plate",dims:{h:ve.ridgePlate.h,w:ve.ridgePlate.w,length:1.2,kind:"\u5C4B\u810A\u62FC\u63A5\u8282\u70B9\u677F"},explode:[0,3,0],basisKey:"ridgeLines",basisValue:g,phase:"frame"},{a:De(P,H.ridgeHeight-.1,H.ridgeZ-.6),b:De(P,H.ridgeHeight-.1,H.ridgeZ+.6),w:.035,h:ve.ridgePlate.h,colorKey:"steel"})}for(let H of["a","b"]){let v=H==="a"?m[0]:m[g-1],_=H==="a"?0:i,U=De(P,s-1.25,_),j=Math.min(.9,1.25/Math.max(.3,o)),ee=De(P,s+j*v.rise,H==="a"?j*v.half:i-j*v.half);M({id:`zs-bracing-knee-${H}${V}`,group:"bracing",element:"brace",subElement:"knee",axis:H,geometryKey:"rod",dims:{r:.09,kind:"\u67F1\u9876\u9685\u6491\uFF08\u793A\u610F\uFF09"},explode:[0,1.2,H==="a"?-1.6:1.6],basisKey:"frameCount",basisValue:l.frameCount,phase:"frame"},{a:U,b:ee,w:.09,h:.09,colorKey:"steel"})}}let ne=n.envelope.gableOverhang??.3,L=Qe(t+2*ne),k=1;for(let A of m)for(let P of["a","b"]){let V=P==="a"?c:c-1;for(let H=0;H<V;H++){let v=c===1?1:H/(c-1),_=s+v*A.rise,U=P==="a"?A.z0+v*A.width:A.z1-v*A.width,j=`r${String(k++).padStart(2,"0")}`;M({id:`zs-purlin-purlin-${j}`,group:"purlin",element:"purlin",axis:P==="a"?A.axisLeft:A.axisRight,geometryKey:"plate",dims:{h:ve.purlin.h,w:ve.purlin.w,length:L,kind:"\u5C4B\u9762\u6AA9\u6761 C/Z\uFF08\u793A\u610F\uFF09"},explode:[0,4.2,0],basisKey:"purlinSpacing",basisValue:n.structure.purlinSpacing,phase:"frame"},{a:De(-ne,_,U),b:De(t+ne,_,U),w:ve.purlin.w,h:ve.purlin.h,colorKey:"purlin"})}}let $=e.girtLevels||Array.from({length:h},(A,P)=>Qe(Math.min(s,P*n.structure.girtSpacing))),Q=1;for(let A of $){for(let P of["a","b"]){let V=P==="a"?0-u:i+u;M({id:`zs-purlin-purlin-w${String(Q++).padStart(2,"0")}`,group:"purlin",element:"purlin",axis:P,subElement:"wallgirt",geometryKey:"plate",dims:{h:ve.girt.h,w:ve.girt.w,length:Qe(t+2*ne),kind:"\u5899\u9762\u5899\u6881\uFF08\u793A\u610F\uFF09"},explode:[0,1.6,P==="a"?-2.2:2.2],basisKey:"girtSpacing",basisValue:n.structure.girtSpacing,phase:"frame"},{a:De(-ne,A,V),b:De(t+ne,A,V),w:ve.girt.w,h:ve.girt.h,colorKey:"purlin"})}for(let P of["1","n"]){let V=P==="1"?0-u:t+u;M({id:`zs-purlin-purlin-x${P}${String(Q++).padStart(2,"0")}`,group:"purlin",element:"purlin",axis:P,subElement:"wallgirt",geometryKey:"plate",dims:{h:ve.girt.h,w:ve.girt.w,length:Qe(i+2*ne),kind:"\u5C71\u5899\u5899\u6881\uFF08\u793A\u610F\uFF09"},explode:[P==="1"?-2.2:2.2,1.6,0],basisKey:"girtSpacing",basisValue:n.structure.girtSpacing,phase:"frame"},{a:De(V,A,-ne),b:De(V,A,i+ne),w:ve.girt.w,h:ve.girt.h,colorKey:"purlin"})}}let J=e.brace&&e.brace.bays?e.brace.bays:[];for(let A of J){let P=A-1,V=l.frameXs[P],H=l.frameXs[P+1];for(let v of["a","b"]){let _=v==="a"?0:i;M({id:`zs-bracing-brace-${v}${String(P+1).padStart(2,"0")}`,group:"bracing",element:"brace",axis:v,geometryKey:"rod",dims:{r:ve.brace.r,kind:"\u67F1\u95F4\u4EA4\u53C9\u652F\u6491\uFF08\u793A\u610F\uFF09"},explode:[0,0,v==="a"?-3.2:3.2],basisKey:"braceEveryN",basisValue:n.structure.braceEveryN,phase:"frame"},{a:De(V,.25,_),b:De(H,s-.25,_),w:ve.brace.r,h:ve.brace.r,colorKey:"bracing"}),M({id:`zs-bracing-brace-${v}${String(P+1).padStart(2,"0")}y`,group:"bracing",element:"brace",axis:v,geometryKey:"rod",dims:{r:ve.brace.r,kind:"\u67F1\u95F4\u4EA4\u53C9\u652F\u6491\uFF08\u793A\u610F\uFF09"},explode:[0,0,v==="a"?-3.2:3.2],basisKey:"braceEveryN",basisValue:n.structure.braceEveryN,phase:"frame"},{a:De(V,s-.25,_),b:De(H,.25,_),w:ve.brace.r,h:ve.brace.r,colorKey:"bracing"})}for(let v of["a","b"]){let _=v==="a"?0:i,U=i/2,j=s+.1,ee=a+.1;M({id:`zs-bracing-roofbrace-${v}${String(P+1).padStart(2,"0")}`,group:"bracing",element:"brace",subElement:"roofbrace",axis:v,geometryKey:"rod",dims:{r:ve.brace.r,kind:"\u5C4B\u9762\u6C34\u5E73\u652F\u6491\uFF08\u793A\u610F\uFF09"},explode:[0,5,v==="a"?-1.2:1.2],basisKey:"braceEveryN",basisValue:n.structure.braceEveryN,phase:"frame"},{a:De(V,j,_),b:De(H,ee,U),w:ve.brace.r,h:ve.brace.r,colorKey:"bracing"}),M({id:`zs-bracing-roofbrace-${v}${String(P+1).padStart(2,"0")}y`,group:"bracing",element:"brace",subElement:"roofbrace",axis:v,geometryKey:"rod",dims:{r:ve.brace.r,kind:"\u5C4B\u9762\u6C34\u5E73\u652F\u6491\uFF08\u793A\u610F\uFF09"},explode:[0,5,v==="a"?-1.2:1.2],basisKey:"braceEveryN",basisValue:n.structure.braceEveryN,phase:"frame"},{a:De(V,ee,U),b:De(H,j,_),w:ve.brace.r,h:ve.brace.r,colorKey:"bracing"})}}for(let A of["a","b"]){let P=A==="a"?0:i;M({id:`zs-bracing-tie-${A}`,group:"bracing",element:"brace",subElement:"tie",axis:A,geometryKey:"rod",dims:{r:ve.tie.r,length:t,kind:"\u6A90\u53E3\u7CFB\u6746"},explode:[0,1,A==="a"?-1.8:1.8],basisKey:"tieLines",basisValue:e.tie.lines,phase:"frame"},{a:De(0,s-.15,P),b:De(t,s-.15,P),w:ve.tie.r,h:ve.tie.r,colorKey:"bracing"})}M({id:"zs-bracing-tie-ridge",group:"bracing",element:"brace",subElement:"tie",axis:"ridge",geometryKey:"rod",dims:{r:ve.tie.r,length:t,kind:"\u5C4B\u810A\u7CFB\u6746"},explode:[0,1,0],basisKey:"tieLines",basisValue:e.tie.lines,phase:"frame"},{a:De(0,a-.15,i/2),b:De(t,a-.15,i/2),w:ve.tie.r,h:ve.tie.r,colorKey:"bracing"});let Z=t/d;for(let A of m){let P=A.index===0?"":`s${A.index+1}`;for(let V of["a","b"]){let H=V==="a"?A.z0-N:A.z1+N,v=V==="a"?A.ridgeZ-N:A.ridgeZ+N,_=s+T,U=A.ridgeHeight+T;for(let j=0;j<d;j++){let ee=j*Z,ie=(j+1)*Z;M({id:`zs-envelope-roofpanel-${P}${V}`,group:"envelope",element:"roofpanel",axis:V==="a"?A.axisLeft:A.axisRight,geometryKey:"plate",dims:{length:Qe(Math.hypot(A.width/2,A.rise)),w:Qe(Z),h:ve.panelT,kind:"\u5C4B\u9762\u677F\uFF08\u6309\u677F\u5BBD\u5206\u6BB5\uFF09"},explode:[0,5.4,V==="a"?-1.4:1.4],basisKey:"roofPanelSegments",basisValue:d,phase:"envelope"},{a:De((ee+ie)/2,_,H),b:De((ee+ie)/2,U,v),w:Z,h:ve.panelT,colorKey:"roof",panel:!0})}}}for(let A of["1","n"]){let P=A==="1"?0-u:t+u;for(let V of m){let H=V.index===0?"":`s${V.index+1}`,v=`zs-envelope-gable-${A}${H}`;b(v,{group:"envelope",element:"wallpanel",axis:A,geometryKey:"gable",dims:{rise:Qe(V.rise),width:Qe(V.width),h:ve.panelT,kind:"\u5C71\u5899\u4E09\u89D2\u56F4\u62A4\u677F"},explode:[A==="1"?-5.4:5.4,0,0],basisKey:"gableAreaEach",basisValue:Qe(e.gableAreaEach),phase:"envelope"}),R.push(ba({partId:v,group:"envelope",element:"wallpanel",subElement:"gable",axis:A,geometryKey:"gable",phase:"envelope",order:z++,explode:[A==="1"?-5.4:5.4,0,0],colorKey:"wall",origin:De(P,s,V.z0),size:[.05,Qe(V.rise),Qe(V.width)],panel:!0})),E.get(v).instances+=1}}let te=e.wallPanelSegmentsShort,se=i/te;for(let A of["a","b"]){let P=A==="a"?0-u:t+u;for(let V=0;V<te;V++){let H=V*se;M({id:`zs-envelope-wallpanel-${A}`,group:"envelope",element:"wallpanel",axis:A,geometryKey:"plate",dims:{length:Qe(se),h:s,w:ve.panelT,kind:"\u5899\u9762\u677F\uFF08\u6309\u677F\u5BBD\u5206\u6BB5\uFF09"},explode:[A==="a"?-5.4:5.4,0,0],basisKey:"wallPanelSegmentsShort",basisValue:te,phase:"envelope"},{a:De(P,s/2,H),b:De(P,s/2,H+se),w:ve.panelT,h:s,colorKey:"wall",panel:!0})}}let ue=e.wallPanelSegmentsLong,q=t/ue;for(let A of["1","n"]){let P=A==="1"?0-u:i+u;for(let V=0;V<ue;V++){let H=V*q;M({id:`zs-envelope-wallpanel-x${A}`,group:"envelope",element:"wallpanel",axis:A,geometryKey:"plate",dims:{length:Qe(q),h:s,w:ve.panelT,kind:"\u5C71\u5899\u5899\u9762\u677F\uFF08\u6309\u677F\u5BBD\u5206\u6BB5\uFF09"},explode:[A==="1"?-5.4:5.4,0,0],basisKey:"wallPanelSegmentsLong",basisValue:ue,phase:"envelope"},{a:De(H,s/2,P),b:De(H+q,s/2,P),w:ve.panelT,h:s,colorKey:"wall",panel:!0})}}if(n.roof.skylight)for(let A of m){let P=A.index===0?"":`s${A.index+1}`;for(let V of["a","b"]){let v=s+.5*A.rise+T,_=V==="a"?A.z0+.5*A.width-N:A.z1-.5*A.width+N;M({id:`zs-envelope-skylight-${P}${V}`,group:"envelope",element:"roofpanel",subElement:"skylight",axis:V==="a"?A.axisLeft:A.axisRight,geometryKey:"plate",dims:{length:t,w:.9,h:.03,kind:"\u5C4B\u9762\u91C7\u5149\u5E26"},explode:[0,6.2,V==="a"?-1.4:1.4],basisKey:"skylight",basisValue:g,phase:"envelope"},{a:De(0,v+.05,_),b:De(t,v+.05,_),w:.9,h:.03,colorKey:"glass",panel:!0})}}if(n.envelope.gutter){for(let A of["a","b"]){let P=A==="a"?0-u-.12:i+u+.12;M({id:`zs-envelope-gutter-${A}`,group:"envelope",element:"roofpanel",subElement:"gutter",axis:A,geometryKey:"plate",dims:{length:t,h:ve.gutter.h,w:ve.gutter.w,kind:"\u6A90\u53E3\u5929\u6C9F"},explode:[0,2.4,A==="a"?-2.4:2.4],basisKey:"perimeter",basisValue:Qe(e.perimeter),phase:"complete"},{a:De(0,s+T-.1,P),b:De(t,s+T-.1,P),w:ve.gutter.w,h:ve.gutter.h,colorKey:"trim"})}for(let A=1;A<g;A++){let P=p[A],V=x[A];M({id:`zs-envelope-gutter-${V}01`,group:"envelope",element:"roofpanel",subElement:"gutter",axis:V,geometryKey:"plate",dims:{length:t,h:ve.gutter.h,w:.7,kind:"\u5185\u5929\u6C9F\uFF08\u8C37\u7EBF\uFF0C\u591A\u8DE8\uFF09"},explode:[0,2.4,0],basisKey:"spanRule",basisValue:g,phase:"complete"},{a:De(0,s+T-.1,P),b:De(t,s+T-.1,P),w:.7,h:ve.gutter.h,colorKey:"trim"})}}n.envelope.gutter&&n.envelope.downspoutSpacing&&[[0-u,0-u],[t+u,0-u],[0-u,i+u],[t+u,i+u]].forEach(([P,V],H)=>{M({id:`zs-envelope-downspout-${String(H+1).padStart(2,"0")}`,group:"envelope",element:"roofpanel",subElement:"downspout",axis:"1",geometryKey:"rod",dims:{length:s,r:.07,kind:"\u843D\u6C34\u7BA1"},explode:[P===0?-1.4:1.4,0,V===0?-1.4:1.4],basisKey:"corners",basisValue:4,phase:"complete"},{a:De(P,s+T,V),b:De(P,.05,V),w:.07,h:.07,colorKey:"trim"})});function re(A){return A==="back"?{axis:"n",fixed:i+u+.045,along:"x"}:A==="left"?{axis:"a",fixed:0-u-.045,along:"z"}:A==="right"?{axis:"b",fixed:t+u+.045,along:"z"}:{axis:"1",fixed:0-u-.045,along:"x"}}function de(A,P,V,H,v){let _=(v||0)+H/2;return A.along==="x"?{a:De(P,_,A.fixed),b:De(P+V,_,A.fixed),w:ve.doorT,h:H}:{a:De(A.fixed,_,P),b:De(A.fixed,_,P+V),w:ve.doorT,h:H}}let xe=[];for(let A of n.openings.doors){let P=re(A.wall),V=A.qty||1;for(let H=0;H<V;H++){let v=A.offset+H*(A.width+.8);A.wall==="front"&&xe.push([v,v+A.width]),M({id:`zs-opening-door-${String(A.id).toLowerCase().replace(/[^a-z0-9]/g,"")}${String(H+1).padStart(2,"0")}`,group:"opening",element:"door",axis:P.axis,geometryKey:"plate",dims:{width:A.width,height:A.height,h:ve.doorT,kind:A.type==="rolling"?"\u5377\u5E18\u95E8\uFF08\u6D1E\u53E3\u6309\u5BBD\u5EA6\u6263\u9664\u5899\u677F\uFF09":"\u4EBA\u884C\u95E8"},explode:[0,1.6,A.wall==="front"?-4.2:4.2],basisKey:`openings.${A.id}.qty`,basisValue:V,phase:"complete",colorKey:"door"},{...de(P,v,A.width,A.height),colorKey:"door",opening:A.type==="rolling"?"roller":"person"})}}let _e=[];if(xe.length>0){let A=t/e.wallPanelSegmentsLong;for(let P=0;P<e.wallPanelSegmentsLong;P++){let V=P*A,H=V+A;for(let[v,_]of xe)if(V>=v-.001&&H<=_+.001){_e.push([V,H]);break}}}for(let A of n.openings.windows){let P=re(A.wall),V=A.qty||1;for(let H=0;H<V;H++){let v=A.offset+H*(A.width+1);M({id:`zs-opening-window-${String(A.id).toLowerCase().replace(/[^a-z0-9]/g,"")}${String(H+1).padStart(2,"0")}`,group:"opening",element:"window",axis:P.axis,geometryKey:"plate",dims:{width:A.width,height:A.height,h:ve.glassT,kind:"\u7A97\uFF08\u793A\u610F\u4F4D\u7F6E\uFF09"},explode:[P.along==="x"?0:A.wall==="left"?-4.6:4.6,0,P.along==="x"?A.wall==="front"?-4.6:4.6:0],basisKey:`openings.${A.id}.qty`,basisValue:V,phase:"complete",colorKey:"glass"},{...de(P,v,A.width,A.height,A.sill??1),w:ve.glassT,colorKey:"glass",opening:"window"})}}let Ee=n.extras&&n.extras.canopy;if(Ee&&Ee.enabled){let A=Ee.width??3,P=Ee.depth??2,V=Math.max(0,(xe.length?xe[0][0]:t/2)-.8),H=Math.min(t,(xe.length?xe[0][1]:t/2)+.8);M({id:"zs-opening-canopy-01",group:"opening",element:"door",subElement:"canopy",axis:"1",geometryKey:"plate",dims:{length:Qe(H-V),depth:P,h:.09,kind:"\u95E8\u6D1E\u96E8\u68DA"},explode:[0,2.2,-5.2],basisKey:"extras.canopy.qty",basisValue:Ee.qty??1,phase:"complete",colorKey:"trim"},{a:De(V,Al,0-u-P),b:De(H,Al,0-u-P),w:P,h:.09,colorKey:"trim"})}let Ce=[];for(let A=0;A<=l.bays;A++){let P=l.frameXs[A];for(let V of[0,i])for(let H of[-.14,.14])Ce.push({partId:"zs-fastener-bolt-c01",group:"fastener",element:"bolt",geometryKey:"bolt",phase:"complete",order:z++,explode:[0,.5,V===0?-2.2:2.2],a:De(P+H,.02,V),b:De(P+H,.16,V),w:.05,h:.05,colorKey:"bolt"})}b("zs-fastener-bolt-c01",{group:"fastener",element:"bolt",axis:"c",geometryKey:"bolt",dims:{r:.05,kind:"\u67F1\u811A\u87BA\u6813\uFF08\u89C6\u89C9\u793A\u610F\uFF0C\u6570\u91CF\u4E0D\u4F5C\u4E3A\u91C7\u8D2D\u4F9D\u636E\uFF09"},explode:[0,.5,0],basisKey:"visualOnly",basisValue:Ce.length,phase:"complete"});for(let A of Ce)R.push(ba(A)),E.get("zs-fastener-bolt-c01").instances+=1;let Me=new Set(_e.map(A=>A[0].toFixed(3))),Pe=R.map(A=>{if(A.group!=="envelope"||A.element!=="wallpanel"||A.subElement==="gable"||A.axis!=="1"||!A.panel)return A;let P=Number(A.a[0]).toFixed(3);if(!Me.has(P))return A;let V=s-va;return V<=.05?null:(A.a[1]=Qe(va+V/2),A.b[1]=Qe(va+V/2),A.h=Qe(V),A.cut="door-header",A)}).filter(Boolean),C=new Map;for(let A of Pe)C.set(A.partId,(C.get(A.partId)||0)+1);for(let A of E.values())A.instances=C.get(A.id)||0;for(let[A,P]of[...E.entries()])P.instances===0&&E.delete(A);let le=[...E.values()],K=Du(le,Pe);return{parts:le,members:Pe,stats:K}}function Du(n,e){let t={},i={};for(let r of n)t[r.element]=(t[r.element]||0)+r.instances,i[r.group]=(i[r.group]||0)+r.instances;let s=0;for(let r of e)r.opening==="roller"&&s++;return{partCount:n.length,memberInstances:e.length,byElement:t,byGroup:i,rollerDoors:s,trianglesEstimate:Nu(e)}}function Nu(n){let e=0;for(let t of n)t.geometryKey==="ibeam"?e+=44:t.geometryKey==="plate"?e+=12:t.geometryKey==="rod"?e+=20:t.geometryKey==="gable"?e+=8:t.geometryKey==="bolt"&&(e+=20);return e+200}var Jo="160";var Uu=0,Rl=1,Ou=2;var lh=1,jo=2,An=3,$n=0,Gt=1,ln=2;var Hn=0,Vi=1,Cl=2,Pl=3,Ll=4,Fu=5,ni=100,Bu=101,zu=102,Il=103,Dl=104,ku=200,Vu=201,Hu=202,Gu=203,so=204,ro=205,Wu=206,$u=207,Xu=208,qu=209,Zu=210,Yu=211,Ku=212,Ju=213,ju=214,Qu=0,ed=1,td=2,yr=3,nd=4,id=5,sd=6,rd=7,ch=0,ad=1,od=2,Gn=0,ld=1,cd=2,hd=3,ud=4,dd=5,fd=6;var hh=300,Wi=301,$i=302,ao=303,oo=304,Qr=306,lo=1e3,cn=1001,co=1002,Ot=1003,Nl=1004;var Ma=1005;var Qt=1006,pd=1007;var gs=1008;var Wn=1009,md=1010,gd=1011,Qo=1012,uh=1013,kn=1014,Vn=1015,_s=1016,dh=1017,fh=1018,si=1020,_d=1021,hn=1023,xd=1024,yd=1025,ri=1026,Xi=1027,vd=1028,ph=1029,bd=1030,mh=1031,gh=1033,Sa=33776,Ea=33777,wa=33778,Ta=33779,Ul=35840,Ol=35841,Fl=35842,Bl=35843,_h=36196,zl=37492,kl=37496,Vl=37808,Hl=37809,Gl=37810,Wl=37811,$l=37812,Xl=37813,ql=37814,Zl=37815,Yl=37816,Kl=37817,Jl=37818,jl=37819,Ql=37820,ec=37821,Aa=36492,tc=36494,nc=36495,Md=36283,ic=36284,sc=36285,rc=36286;var vr=2300,br=2301,Ra=2302,ac=2400,oc=2401,lc=2402;var xh=3e3,ai=3001,Sd=3200,Ed=3201,yh=0,wd=1,en="",yt="srgb",Pn="srgb-linear",el="display-p3",ea="display-p3-linear",Mr="linear",ot="srgb",Sr="rec709",Er="p3";var yi=7680;var cc=519,Td=512,Ad=513,Rd=514,vh=515,Cd=516,Pd=517,Ld=518,Id=519,hc=35044,bh=35048;var uc="300 es",ho=1035,Cn=2e3,wr=2001,Xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ca=Math.PI/180,uo=180/Math.PI;function Yi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ct[n&255]+Ct[n>>8&255]+Ct[n>>16&255]+Ct[n>>24&255]+"-"+Ct[e&255]+Ct[e>>8&255]+"-"+Ct[e>>16&15|64]+Ct[e>>24&255]+"-"+Ct[t&63|128]+Ct[t>>8&255]+"-"+Ct[t>>16&255]+Ct[t>>24&255]+Ct[i&255]+Ct[i>>8&255]+Ct[i>>16&255]+Ct[i>>24&255]).toLowerCase()}function Lt(n,e,t){return Math.max(e,Math.min(t,n))}function Dd(n,e){return(n%e+e)%e}function Pa(n,e,t){return(1-t)*n+t*e}function dc(n){return(n&n-1)===0&&n!==0}function fo(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ss(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Vt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var fe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],m=i[5],g=i[8],x=s[0],p=s[3],u=s[6],w=s[1],y=s[4],T=s[7],N=s[2],R=s[5],E=s[8];return r[0]=a*x+o*w+l*N,r[3]=a*p+o*y+l*R,r[6]=a*u+o*T+l*E,r[1]=c*x+h*w+d*N,r[4]=c*p+h*y+d*R,r[7]=c*u+h*T+d*E,r[2]=f*x+m*w+g*N,r[5]=f*p+m*y+g*R,r[8]=f*u+m*T+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,f=o*l-h*r,m=c*r-a*l,g=t*d+i*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(s*c-h*i)*x,e[2]=(o*i-s*a)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=m*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(La.makeScale(e,t)),this}rotate(e){return this.premultiply(La.makeRotation(-e)),this}translate(e,t){return this.premultiply(La.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},La=new Ze;function Mh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Tr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Nd(){let n=Tr("canvas");return n.style.display="block",n}var fc={};function us(n){n in fc||(fc[n]=!0,console.warn(n))}var pc=new Ze().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),mc=new Ze().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),$s={[Pn]:{transfer:Mr,primaries:Sr,toReference:n=>n,fromReference:n=>n},[yt]:{transfer:ot,primaries:Sr,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[ea]:{transfer:Mr,primaries:Er,toReference:n=>n.applyMatrix3(mc),fromReference:n=>n.applyMatrix3(pc)},[el]:{transfer:ot,primaries:Er,toReference:n=>n.convertSRGBToLinear().applyMatrix3(mc),fromReference:n=>n.applyMatrix3(pc).convertLinearToSRGB()}},Ud=new Set([Pn,ea]),nt={enabled:!0,_workingColorSpace:Pn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Ud.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=$s[e].toReference,s=$s[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return $s[n].primaries},getTransfer:function(n){return n===en?Mr:$s[n].transfer}};function Hi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ia(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var vi,Ar=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{vi===void 0&&(vi=Tr("canvas")),vi.width=e.width,vi.height=e.height;let i=vi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=vi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Tr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Hi(t[i]/255)*255):t[i]=Hi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Od=0,Rr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Yi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Da(s[a].image)):r.push(Da(s[a]))}else r=Da(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Da(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ar.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fd=0,un=class n extends Xn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=cn,s=cn,r=Qt,a=gs,o=hn,l=Wn,c=n.DEFAULT_ANISOTROPY,h=en){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Yi(),this.name="",this.source=new Rr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(us("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ai?yt:en),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lo:e.x=e.x-Math.floor(e.x);break;case cn:e.x=e.x<0?0:1;break;case co:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lo:e.y=e.y-Math.floor(e.y);break;case cn:e.y=e.y<0?0:1;break;case co:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return us("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===yt?ai:xh}set encoding(e){us("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===ai?yt:en}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=hh;un.DEFAULT_ANISOTROPY=1;var At=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],m=l[5],g=l[9],x=l[2],p=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,T=(m+1)/2,N=(u+1)/2,R=(h+f)/4,E=(d+x)/4,z=(g+p)/4;return y>T&&y>N?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=R/i,r=E/i):T>N?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=R/s,r=z/s):N<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),i=E/r,s=z/r),this.set(i,s,r,t),this}let w=Math.sqrt((p-g)*(p-g)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(p-g)/w,this.y=(d-x)/w,this.z=(f-h)/w,this.w=Math.acos((c+m+u-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},po=class extends Xn{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(us("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===ai?yt:en),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new un(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Rr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends po{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Cr=class extends un{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mo=class extends un{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],f=r[a+0],m=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=x;return}if(d!==x||l!==f||c!==m||h!==g){let p=1-o,u=l*f+c*m+h*g+d*x,w=u>=0?1:-1,y=1-u*u;if(y>Number.EPSILON){let N=Math.sqrt(y),R=Math.atan2(N,u*w);p=Math.sin(p*R)/N,o=Math.sin(o*R)/N}let T=o*w;if(l=l*p+f*T,c=c*p+m*T,h=h*p+g*T,d=d*p+x*T,p===1-o){let N=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=N,c*=N,h*=N,d*=N}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],f=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*m-c*f,e[t+1]=l*g+h*f+c*d-o*m,e[t+2]=c*g+h*m+o*f-l*d,e[t+3]=h*g-o*d-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),f=l(i/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*m*g,this._y=c*m*d-f*h*g,this._z=c*h*g+f*m*d,this._w=c*h*d-f*m*g;break;case"YXZ":this._x=f*h*d+c*m*g,this._y=c*m*d-f*h*g,this._z=c*h*g-f*m*d,this._w=c*h*d+f*m*g;break;case"ZXY":this._x=f*h*d-c*m*g,this._y=c*m*d+f*h*g,this._z=c*h*g+f*m*d,this._w=c*h*d-f*m*g;break;case"ZYX":this._x=f*h*d-c*m*g,this._y=c*m*d+f*h*g,this._z=c*h*g-f*m*d,this._w=c*h*d+f*m*g;break;case"YZX":this._x=f*h*d+c*m*g,this._y=c*m*d+f*h*g,this._z=c*h*g-f*m*d,this._w=c*h*d-f*m*g;break;case"XZY":this._x=f*h*d-c*m*g,this._y=c*m*d-f*h*g,this._z=c*h*g+f*m*d,this._w=c*h*d+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=i+o+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>d){let m=2*Math.sqrt(1+i-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-i-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Na.copy(this).projectOnVector(e),this.sub(Na)}reflect(e){return this.sub(Na.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Na=new D,gc=new yn,In=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,rn):rn.fromBufferAttribute(r,a),rn.applyMatrix4(e.matrixWorld),this.expandByPoint(rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xs.copy(i.boundingBox)),Xs.applyMatrix4(e.matrixWorld),this.union(Xs)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,rn),rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rs),qs.subVectors(this.max,rs),bi.subVectors(e.a,rs),Mi.subVectors(e.b,rs),Si.subVectors(e.c,rs),Un.subVectors(Mi,bi),On.subVectors(Si,Mi),Jn.subVectors(bi,Si);let t=[0,-Un.z,Un.y,0,-On.z,On.y,0,-Jn.z,Jn.y,Un.z,0,-Un.x,On.z,0,-On.x,Jn.z,0,-Jn.x,-Un.y,Un.x,0,-On.y,On.x,0,-Jn.y,Jn.x,0];return!Ua(t,bi,Mi,Si,qs)||(t=[1,0,0,0,1,0,0,0,1],!Ua(t,bi,Mi,Si,qs))?!1:(Zs.crossVectors(Un,On),t=[Zs.x,Zs.y,Zs.z],Ua(t,bi,Mi,Si,qs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Mn=[new D,new D,new D,new D,new D,new D,new D,new D],rn=new D,Xs=new In,bi=new D,Mi=new D,Si=new D,Un=new D,On=new D,Jn=new D,rs=new D,qs=new D,Zs=new D,jn=new D;function Ua(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){jn.fromArray(n,r);let o=s.x*Math.abs(jn.x)+s.y*Math.abs(jn.y)+s.z*Math.abs(jn.z),l=e.dot(jn),c=t.dot(jn),h=i.dot(jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Bd=new In,as=new D,Oa=new D,qn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Bd.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;as.subVectors(e,this.center);let t=as.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(as,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(as.copy(e.center).add(Oa)),this.expandByPoint(as.copy(e.center).sub(Oa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Sn=new D,Fa=new D,Ys=new D,Fn=new D,Ba=new D,Ks=new D,za=new D,xs=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Sn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sn.copy(this.origin).addScaledVector(this.direction,t),Sn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Fa.copy(e).add(t).multiplyScalar(.5),Ys.copy(t).sub(e).normalize(),Fn.copy(this.origin).sub(Fa);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ys),o=Fn.dot(this.direction),l=-Fn.dot(Ys),c=Fn.lengthSq(),h=Math.abs(1-a*a),d,f,m,g;if(h>0)if(d=a*l-o,f=a*o-l,g=r*h,d>=0)if(f>=-g)if(f<=g){let x=1/h;d*=x,f*=x,m=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Fa).addScaledVector(Ys,f),m}intersectSphere(e,t){Sn.subVectors(e.center,this.origin);let i=Sn.dot(this.direction),s=Sn.dot(Sn)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Sn)!==null}intersectTriangle(e,t,i,s,r){Ba.subVectors(t,e),Ks.subVectors(i,e),za.crossVectors(Ba,Ks);let a=this.direction.dot(za),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Fn.subVectors(this.origin,e);let l=o*this.direction.dot(Ks.crossVectors(Fn,Ks));if(l<0)return null;let c=o*this.direction.dot(Ba.cross(Fn));if(c<0||l+c>a)return null;let h=-o*Fn.dot(za);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lt=class n{constructor(e,t,i,s,r,a,o,l,c,h,d,f,m,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,d,f,m,g,x,p)}set(e,t,i,s,r,a,o,l,c,h,d,f,m,g,x,p){let u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=m,u[7]=g,u[11]=x,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ei.setFromMatrixColumn(e,0).length(),r=1/Ei.setFromMatrixColumn(e,1).length(),a=1/Ei.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*h,m=a*d,g=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=m+g*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=g+m*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,m=l*d,g=c*h,x=c*d;t[0]=f+x*o,t[4]=g*o-m,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=m*o-g,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,m=l*d,g=c*h,x=c*d;t[0]=f-x*o,t[4]=-a*d,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,m=a*d,g=o*h,x=o*d;t[0]=l*h,t[4]=g*c-m,t[8]=f*c+x,t[1]=l*d,t[5]=x*c+f,t[9]=m*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,m=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-f*d,t[8]=g*d+m,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*d+g,t[10]=f-x*d}else if(e.order==="XZY"){let f=a*l,m=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+x,t[5]=a*h,t[9]=m*d-g,t[2]=g*d-m,t[6]=o*h,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zd,e,kd)}lookAt(e,t,i){let s=this.elements;return qt.subVectors(e,t),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),Bn.crossVectors(i,qt),Bn.lengthSq()===0&&(Math.abs(i.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),Bn.crossVectors(i,qt)),Bn.normalize(),Js.crossVectors(qt,Bn),s[0]=Bn.x,s[4]=Js.x,s[8]=qt.x,s[1]=Bn.y,s[5]=Js.y,s[9]=qt.y,s[2]=Bn.z,s[6]=Js.z,s[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],m=i[13],g=i[2],x=i[6],p=i[10],u=i[14],w=i[3],y=i[7],T=i[11],N=i[15],R=s[0],E=s[4],z=s[8],b=s[12],M=s[1],B=s[5],Y=s[9],ne=s[13],L=s[2],k=s[6],$=s[10],Q=s[14],J=s[3],Z=s[7],te=s[11],se=s[15];return r[0]=a*R+o*M+l*L+c*J,r[4]=a*E+o*B+l*k+c*Z,r[8]=a*z+o*Y+l*$+c*te,r[12]=a*b+o*ne+l*Q+c*se,r[1]=h*R+d*M+f*L+m*J,r[5]=h*E+d*B+f*k+m*Z,r[9]=h*z+d*Y+f*$+m*te,r[13]=h*b+d*ne+f*Q+m*se,r[2]=g*R+x*M+p*L+u*J,r[6]=g*E+x*B+p*k+u*Z,r[10]=g*z+x*Y+p*$+u*te,r[14]=g*b+x*ne+p*Q+u*se,r[3]=w*R+y*M+T*L+N*J,r[7]=w*E+y*B+T*k+N*Z,r[11]=w*z+y*Y+T*$+N*te,r[15]=w*b+y*ne+T*Q+N*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],m=e[14],g=e[3],x=e[7],p=e[11],u=e[15];return g*(+r*l*d-s*c*d-r*o*f+i*c*f+s*o*m-i*l*m)+x*(+t*l*m-t*c*f+r*a*f-s*a*m+s*c*h-r*l*h)+p*(+t*c*d-t*o*m-r*a*d+i*a*m+r*o*h-i*c*h)+u*(-s*o*h-t*l*d+t*o*f+s*a*d-i*a*f+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],m=e[11],g=e[12],x=e[13],p=e[14],u=e[15],w=d*p*c-x*f*c+x*l*m-o*p*m-d*l*u+o*f*u,y=g*f*c-h*p*c-g*l*m+a*p*m+h*l*u-a*f*u,T=h*x*c-g*d*c+g*o*m-a*x*m-h*o*u+a*d*u,N=g*d*l-h*x*l-g*o*f+a*x*f+h*o*p-a*d*p,R=t*w+i*y+s*T+r*N;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/R;return e[0]=w*E,e[1]=(x*f*r-d*p*r-x*s*m+i*p*m+d*s*u-i*f*u)*E,e[2]=(o*p*r-x*l*r+x*s*c-i*p*c-o*s*u+i*l*u)*E,e[3]=(d*l*r-o*f*r-d*s*c+i*f*c+o*s*m-i*l*m)*E,e[4]=y*E,e[5]=(h*p*r-g*f*r+g*s*m-t*p*m-h*s*u+t*f*u)*E,e[6]=(g*l*r-a*p*r-g*s*c+t*p*c+a*s*u-t*l*u)*E,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*m+t*l*m)*E,e[8]=T*E,e[9]=(g*d*r-h*x*r-g*i*m+t*x*m+h*i*u-t*d*u)*E,e[10]=(a*x*r-g*o*r+g*i*c-t*x*c-a*i*u+t*o*u)*E,e[11]=(h*o*r-a*d*r-h*i*c+t*d*c+a*i*m-t*o*m)*E,e[12]=N*E,e[13]=(h*x*s-g*d*s+g*i*f-t*x*f-h*i*p+t*d*p)*E,e[14]=(g*o*s-a*x*s-g*i*l+t*x*l+a*i*p-t*o*p)*E,e[15]=(a*d*s-h*o*s+h*i*l-t*d*l-a*i*f+t*o*f)*E,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,f=r*c,m=r*h,g=r*d,x=a*h,p=a*d,u=o*d,w=l*c,y=l*h,T=l*d,N=i.x,R=i.y,E=i.z;return s[0]=(1-(x+u))*N,s[1]=(m+T)*N,s[2]=(g-y)*N,s[3]=0,s[4]=(m-T)*R,s[5]=(1-(f+u))*R,s[6]=(p+w)*R,s[7]=0,s[8]=(g+y)*E,s[9]=(p-w)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Ei.set(s[0],s[1],s[2]).length(),a=Ei.set(s[4],s[5],s[6]).length(),o=Ei.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],an.copy(this);let c=1/r,h=1/a,d=1/o;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=h,an.elements[5]*=h,an.elements[6]*=h,an.elements[8]*=d,an.elements[9]*=d,an.elements[10]*=d,t.setFromRotationMatrix(an),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Cn){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),m,g;if(o===Cn)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===wr)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Cn){let l=this.elements,c=1/(t-e),h=1/(i-s),d=1/(a-r),f=(t+e)*c,m=(i+s)*h,g,x;if(o===Cn)g=(a+r)*d,x=-2*d;else if(o===wr)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ei=new D,an=new lt,zd=new D(0,0,0),kd=new D(1,1,1),Bn=new D,Js=new D,qt=new D,_c=new lt,xc=new yn,Pr=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return _c.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_c,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xc.setFromEuler(this),this.setFromQuaternion(xc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pr.DEFAULT_ORDER="XYZ";var ys=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vd=0,yc=new D,wi=new yn,En=new lt,js=new D,os=new D,Hd=new D,Gd=new yn,vc=new D(1,0,0),bc=new D(0,1,0),Mc=new D(0,0,1),Wd={type:"added"},$d={type:"removed"},It=class n extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new Pr,i=new yn,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new Ze}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.multiply(wi),this}rotateOnWorldAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.premultiply(wi),this}rotateX(e){return this.rotateOnAxis(vc,e)}rotateY(e){return this.rotateOnAxis(bc,e)}rotateZ(e){return this.rotateOnAxis(Mc,e)}translateOnAxis(e,t){return yc.copy(e).applyQuaternion(this.quaternion),this.position.add(yc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vc,e)}translateY(e){return this.translateOnAxis(bc,e)}translateZ(e){return this.translateOnAxis(Mc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?js.copy(e):js.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(os,js,this.up):En.lookAt(js,os,this.up),this.quaternion.setFromRotationMatrix(En),s&&(En.extractRotation(s.matrixWorld),wi.setFromRotationMatrix(En),this.quaternion.premultiply(wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Wd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($d)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),En.multiply(e.parent.matrixWorld)),e.applyMatrix4(En),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,e,Hd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,Gd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};It.DEFAULT_UP=new D(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var on=new D,wn=new D,ka=new D,Tn=new D,Ti=new D,Ai=new D,Sc=new D,Va=new D,Ha=new D,Ga=new D,Qs=!1,Oi=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),on.subVectors(e,t),s.cross(on);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){on.subVectors(s,t),wn.subVectors(i,t),ka.subVectors(e,t);let a=on.dot(on),o=on.dot(wn),l=on.dot(ka),c=wn.dot(wn),h=wn.dot(ka),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Tn)===null?!1:Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getUV(e,t,i,s,r,a,o,l){return Qs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Qs=!0),this.getInterpolation(e,t,i,s,r,a,o,l)}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Tn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Tn.x),l.addScaledVector(a,Tn.y),l.addScaledVector(o,Tn.z),l)}static isFrontFacing(e,t,i,s){return on.subVectors(i,t),wn.subVectors(e,t),on.cross(wn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return on.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),on.cross(wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return Qs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Qs=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ti.subVectors(s,i),Ai.subVectors(r,i),Va.subVectors(e,i);let l=Ti.dot(Va),c=Ai.dot(Va);if(l<=0&&c<=0)return t.copy(i);Ha.subVectors(e,s);let h=Ti.dot(Ha),d=Ai.dot(Ha);if(h>=0&&d<=h)return t.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Ti,a);Ga.subVectors(e,r);let m=Ti.dot(Ga),g=Ai.dot(Ga);if(g>=0&&m<=g)return t.copy(r);let x=m*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Ai,o);let p=h*g-m*d;if(p<=0&&d-h>=0&&m-g>=0)return Sc.subVectors(r,s),o=(d-h)/(d-h+(m-g)),t.copy(s).addScaledVector(Sc,o);let u=1/(p+x+f);return a=x*u,o=f*u,t.copy(i).addScaledVector(Ti,a).addScaledVector(Ai,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},er={h:0,s:0,l:0};function Wa(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Be=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=nt.workingColorSpace){if(e=Dd(e,1),t=Lt(t,0,1),i=Lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Wa(a,r,e+1/3),this.g=Wa(a,r,e),this.b=Wa(a,r,e-1/3)}return nt.toWorkingColorSpace(this,s),this}setStyle(e,t=yt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let i=Sh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}copyLinearToSRGB(e){return this.r=Ia(e.r),this.g=Ia(e.g),this.b=Ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return nt.fromWorkingColorSpace(Pt.copy(this),e),Math.round(Lt(Pt.r*255,0,255))*65536+Math.round(Lt(Pt.g*255,0,255))*256+Math.round(Lt(Pt.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(Pt.copy(this),t);let i=Pt.r,s=Pt.g,r=Pt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=yt){nt.fromWorkingColorSpace(Pt.copy(this),e);let t=Pt.r,i=Pt.g,s=Pt.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(zn),this.setHSL(zn.h+e,zn.s+t,zn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(zn),e.getHSL(er);let i=Pa(zn.h,er.h,t),s=Pa(zn.s,er.s,t),r=Pa(zn.l,er.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pt=new Be;Be.NAMES=Sh;var Xd=0,Zn=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Yi(),this.name="",this.type="Material",this.blending=Vi,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=so,this.blendDst=ro,this.blendEquation=ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yi,this.stencilZFail=yi,this.stencilZPass=yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(i.blending=this.blending),this.side!==$n&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==so&&(i.blendSrc=this.blendSrc),this.blendDst!==ro&&(i.blendDst=this.blendDst),this.blendEquation!==ni&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==yr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==yi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==yi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Lr=class extends Zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var _t=new D,tr=new fe,Bt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=hc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)tr.fromBufferAttribute(this,t),tr.applyMatrix3(e),this.setXY(t,tr.x,tr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ss(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Vt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ss(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ss(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ss(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ss(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array),s=Vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array),s=Vt(s,this.array),r=Vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hc&&(e.usage=this.usage),e}};var Ir=class extends Bt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Dr=class extends Bt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var zt=class extends Bt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var qd=0,jt=new lt,$a=new It,Ri=new D,Zt=new In,ls=new In,Tt=new D,Wt=class n extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mh(e)?Dr:Ir)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jt.makeRotationFromQuaternion(e),this.applyMatrix4(jt),this}rotateX(e){return jt.makeRotationX(e),this.applyMatrix4(jt),this}rotateY(e){return jt.makeRotationY(e),this.applyMatrix4(jt),this}rotateZ(e){return jt.makeRotationZ(e),this.applyMatrix4(jt),this}translate(e,t,i){return jt.makeTranslation(e,t,i),this.applyMatrix4(jt),this}scale(e,t,i){return jt.makeScale(e,t,i),this.applyMatrix4(jt),this}lookAt(e){return $a.lookAt(e),$a.updateMatrix(),this.applyMatrix4($a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new zt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Zt.setFromBufferAttribute(r),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,Zt.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(Zt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ls.setFromBufferAttribute(o),this.morphTargetsRelative?(Tt.addVectors(Zt.min,ls.min),Zt.expandByPoint(Tt),Tt.addVectors(Zt.max,ls.max),Zt.expandByPoint(Tt)):(Zt.expandByPoint(ls.min),Zt.expandByPoint(ls.max))}Zt.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Tt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Tt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Tt.fromBufferAttribute(o,c),l&&(Ri.fromBufferAttribute(e,c),Tt.add(Ri)),s=Math.max(s,i.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let M=0;M<o;M++)c[M]=new D,h[M]=new D;let d=new D,f=new D,m=new D,g=new fe,x=new fe,p=new fe,u=new D,w=new D;function y(M,B,Y){d.fromArray(s,M*3),f.fromArray(s,B*3),m.fromArray(s,Y*3),g.fromArray(a,M*2),x.fromArray(a,B*2),p.fromArray(a,Y*2),f.sub(d),m.sub(d),x.sub(g),p.sub(g);let ne=1/(x.x*p.y-p.x*x.y);isFinite(ne)&&(u.copy(f).multiplyScalar(p.y).addScaledVector(m,-x.y).multiplyScalar(ne),w.copy(m).multiplyScalar(x.x).addScaledVector(f,-p.x).multiplyScalar(ne),c[M].add(u),c[B].add(u),c[Y].add(u),h[M].add(w),h[B].add(w),h[Y].add(w))}let T=this.groups;T.length===0&&(T=[{start:0,count:i.length}]);for(let M=0,B=T.length;M<B;++M){let Y=T[M],ne=Y.start,L=Y.count;for(let k=ne,$=ne+L;k<$;k+=3)y(i[k+0],i[k+1],i[k+2])}let N=new D,R=new D,E=new D,z=new D;function b(M){E.fromArray(r,M*3),z.copy(E);let B=c[M];N.copy(B),N.sub(E.multiplyScalar(E.dot(B))).normalize(),R.crossVectors(z,B);let ne=R.dot(h[M])<0?-1:1;l[M*4]=N.x,l[M*4+1]=N.y,l[M*4+2]=N.z,l[M*4+3]=ne}for(let M=0,B=T.length;M<B;++M){let Y=T[M],ne=Y.start,L=Y.count;for(let k=ne,$=ne+L;k<$;k+=3)b(i[k+0]),b(i[k+1]),b(i[k+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,d=new D;if(e)for(let f=0,m=e.count;f<m;f+=3){let g=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),m=0,g=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*h;for(let u=0;u<h;u++)f[g++]=c[m++]}return new Bt(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],m=e(f,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let m=c[d];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,m=d.length;f<m;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ec=new lt,Qn=new xs,nr=new qn,wc=new D,Ci=new D,Pi=new D,Li=new D,Xa=new D,ir=new D,sr=new fe,rr=new fe,ar=new fe,Tc=new D,Ac=new D,Rc=new D,or=new D,lr=new D,Ht=class extends It{constructor(e=new Wt,t=new Lr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ir.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Xa.fromBufferAttribute(d,e),a?ir.addScaledVector(Xa,h):ir.addScaledVector(Xa.sub(t),h))}t.add(ir)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),nr.copy(i.boundingSphere),nr.applyMatrix4(r),Qn.copy(e.ray).recast(e.near),!(nr.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(nr,wc)===null||Qn.origin.distanceToSquared(wc)>(e.far-e.near)**2))&&(Ec.copy(r).invert(),Qn.copy(e.ray).applyMatrix4(Ec),!(i.boundingBox!==null&&Qn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Qn)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let p=f[g],u=a[p.materialIndex],w=Math.max(p.start,m.start),y=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let T=w,N=y;T<N;T+=3){let R=o.getX(T),E=o.getX(T+1),z=o.getX(T+2);s=cr(this,u,e,i,c,h,d,R,E,z),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let p=g,u=x;p<u;p+=3){let w=o.getX(p),y=o.getX(p+1),T=o.getX(p+2);s=cr(this,a,e,i,c,h,d,w,y,T),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let p=f[g],u=a[p.materialIndex],w=Math.max(p.start,m.start),y=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let T=w,N=y;T<N;T+=3){let R=T,E=T+1,z=T+2;s=cr(this,u,e,i,c,h,d,R,E,z),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=g,u=x;p<u;p+=3){let w=p,y=p+1,T=p+2;s=cr(this,a,e,i,c,h,d,w,y,T),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Zd(n,e,t,i,s,r,a,o){let l;if(e.side===Gt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===$n,o),l===null)return null;lr.copy(o),lr.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(lr);return c<t.near||c>t.far?null:{distance:c,point:lr.clone(),object:n}}function cr(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Ci),n.getVertexPosition(l,Pi),n.getVertexPosition(c,Li);let h=Zd(n,e,t,i,Ci,Pi,Li,or);if(h){s&&(sr.fromBufferAttribute(s,o),rr.fromBufferAttribute(s,l),ar.fromBufferAttribute(s,c),h.uv=Oi.getInterpolation(or,Ci,Pi,Li,sr,rr,ar,new fe)),r&&(sr.fromBufferAttribute(r,o),rr.fromBufferAttribute(r,l),ar.fromBufferAttribute(r,c),h.uv1=Oi.getInterpolation(or,Ci,Pi,Li,sr,rr,ar,new fe),h.uv2=h.uv1),a&&(Tc.fromBufferAttribute(a,o),Ac.fromBufferAttribute(a,l),Rc.fromBufferAttribute(a,c),h.normal=Oi.getInterpolation(or,Ci,Pi,Li,Tc,Ac,Rc,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};Oi.getNormal(Ci,Pi,Li,d.normal),h.face=d}return h}var oi=class n extends Wt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,m=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(d,2));function g(x,p,u,w,y,T,N,R,E,z,b){let M=T/E,B=N/z,Y=T/2,ne=N/2,L=R/2,k=E+1,$=z+1,Q=0,J=0,Z=new D;for(let te=0;te<$;te++){let se=te*B-ne;for(let ue=0;ue<k;ue++){let q=ue*M-Y;Z[x]=q*w,Z[p]=se*y,Z[u]=L,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[p]=0,Z[u]=R>0?1:-1,h.push(Z.x,Z.y,Z.z),d.push(ue/E),d.push(1-te/z),Q+=1}}for(let te=0;te<z;te++)for(let se=0;se<E;se++){let ue=f+se+k*te,q=f+se+k*(te+1),re=f+(se+1)+k*(te+1),de=f+(se+1)+k*te;l.push(ue,q,de),l.push(q,re,de),J+=6}o.addGroup(m,J,b),m+=J,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function qi(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Ut(n){let e={};for(let t=0;t<n.length;t++){let i=qi(n[t]);for(let s in i)e[s]=i[s]}return e}function Yd(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Eh(n){return n.getRenderTarget()===null?n.outputColorSpace:nt.workingColorSpace}var Kd={clone:qi,merge:Ut},Jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends Zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jd,this.fragmentShader=jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qi(e.uniforms),this.uniformsGroups=Yd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Nr=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Cn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ft=class extends Nr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=uo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ca*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return uo*2*Math.atan(Math.tan(Ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ca*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ii=-90,Di=1,go=class extends It{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ft(Ii,Di,e,t);s.layers=this.layers,this.add(s);let r=new Ft(Ii,Di,e,t);r.layers=this.layers,this.add(r);let a=new Ft(Ii,Di,e,t);a.layers=this.layers,this.add(a);let o=new Ft(Ii,Di,e,t);o.layers=this.layers,this.add(o);let l=new Ft(Ii,Di,e,t);l.layers=this.layers,this.add(l);let c=new Ft(Ii,Di,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Cn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===wr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(d,f,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ur=class extends un{constructor(e,t,i,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Wi,super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_o=class extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(us("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===ai?yt:en),this.texture=new Ur(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Qt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oi(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:qi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gt,blending:Hn});r.uniforms.tEquirect.value=t;let a=new Ht(s,r),o=t.minFilter;return t.minFilter===gs&&(t.minFilter=Qt),new go(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},qa=new D,Qd=new D,ef=new Ze,Rn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=qa.subVectors(i,t).cross(Qd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(qa),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ef.getNormalMatrix(e),s=this.coplanarPoint(qa).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ei=new qn,hr=new D,vs=class{constructor(e=new Rn,t=new Rn,i=new Rn,s=new Rn,r=new Rn,a=new Rn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Cn){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],m=s[8],g=s[9],x=s[10],p=s[11],u=s[12],w=s[13],y=s[14],T=s[15];if(i[0].setComponents(l-r,f-c,p-m,T-u).normalize(),i[1].setComponents(l+r,f+c,p+m,T+u).normalize(),i[2].setComponents(l+a,f+h,p+g,T+w).normalize(),i[3].setComponents(l-a,f-h,p-g,T-w).normalize(),i[4].setComponents(l-o,f-d,p-x,T-y).normalize(),t===Cn)i[5].setComponents(l+o,f+d,p+x,T+y).normalize();else if(t===wr)i[5].setComponents(o,d,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(e){return ei.center.set(0,0,0),ei.radius=.7071067811865476,ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(hr.x=s.normal.x>0?e.max.x:e.min.x,hr.y=s.normal.y>0?e.max.y:e.min.y,hr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(hr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function wh(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function tf(n,e){let t=e.isWebGL2,i=new WeakMap;function s(c,h){let d=c.array,f=c.usage,m=d.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,d,f),c.onUploadCallback();let x;if(d instanceof Float32Array)x=n.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=n.SHORT;else if(d instanceof Uint32Array)x=n.UNSIGNED_INT;else if(d instanceof Int32Array)x=n.INT;else if(d instanceof Int8Array)x=n.BYTE;else if(d instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:m}}function r(c,h,d){let f=h.array,m=h._updateRange,g=h.updateRanges;if(n.bindBuffer(d,c),m.count===-1&&g.length===0&&n.bufferSubData(d,0,f),g.length!==0){for(let x=0,p=g.length;x<p;x++){let u=g[x];t?n.bufferSubData(d,u.start*f.BYTES_PER_ELEMENT,f,u.start,u.count):n.bufferSubData(d,u.start*f.BYTES_PER_ELEMENT,f.subarray(u.start,u.start+u.count))}h.clearUpdateRanges()}m.count!==-1&&(t?n.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):n.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=i.get(c);(!f||f.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let d=i.get(c);if(d===void 0)i.set(c,s(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,c,h),d.version=c.version}}return{get:a,remove:o,update:l}}var bs=class n extends Wt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=e/o,f=t/l,m=[],g=[],x=[],p=[];for(let u=0;u<h;u++){let w=u*f-a;for(let y=0;y<c;y++){let T=y*d-r;g.push(T,-w,0),x.push(0,0,1),p.push(y/o),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let w=0;w<o;w++){let y=w+c*u,T=w+c*(u+1),N=w+1+c*(u+1),R=w+1+c*u;m.push(y,T,R),m.push(T,N,R)}this.setIndex(m),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},nf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sf=`#ifdef USE_ALPHAHASH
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
#endif`,rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,af=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,of=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,lf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cf=`#ifdef USE_AOMAP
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
#endif`,hf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uf=`#ifdef USE_BATCHING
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
#endif`,df=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,ff=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gf=`#ifdef USE_IRIDESCENCE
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
#endif`,_f=`#ifdef USE_BUMPMAP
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
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Tf=`#define PI 3.141592653589793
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
} // validated`,Af=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rf=`vec3 transformedNormal = objectNormal;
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
#endif`,Cf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,If=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Df="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nf=`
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
}`,Uf=`#ifdef USE_ENVMAP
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
#endif`,Of=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ff=`#ifdef USE_ENVMAP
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
#endif`,Bf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zf=`#ifdef USE_ENVMAP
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
#endif`,kf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wf=`#ifdef USE_GRADIENTMAP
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
}`,$f=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Xf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yf=`uniform bool receiveShadow;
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
#endif`,Kf=`#ifdef USE_ENVMAP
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
#endif`,Jf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tp=`PhysicalMaterial material;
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
#endif`,np=`struct PhysicalMaterial {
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
}`,ip=`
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,rp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ap=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,op=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,cp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,up=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fp=`#if defined( USE_POINTS_UV )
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
#endif`,pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_p=`#ifdef USE_MORPHNORMALS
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
#endif`,xp=`#ifdef USE_MORPHTARGETS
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
#endif`,yp=`#ifdef USE_MORPHTARGETS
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
#endif`,vp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ep=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wp=`#ifdef USE_NORMALMAP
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
#endif`,Tp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ip=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Up=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vp=`float getShadowMask() {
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
}`,Hp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gp=`#ifdef USE_SKINNING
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
#endif`,Wp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$p=`#ifdef USE_SKINNING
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
#endif`,Xp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kp=`#ifdef USE_TRANSMISSION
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
#endif`,Jp=`#ifdef USE_TRANSMISSION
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,im=`uniform sampler2D t2D;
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,om=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lm=`#include <common>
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
}`,cm=`#if DEPTH_PACKING == 3200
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
}`,hm=`#define DISTANCE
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
}`,um=`#define DISTANCE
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pm=`uniform float scale;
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
}`,mm=`uniform vec3 diffuse;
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
}`,gm=`#include <common>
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
}`,_m=`uniform vec3 diffuse;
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
}`,xm=`#define LAMBERT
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
}`,ym=`#define LAMBERT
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
}`,vm=`#define MATCAP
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
}`,bm=`#define MATCAP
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
}`,Mm=`#define NORMAL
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
}`,Sm=`#define NORMAL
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
}`,Em=`#define PHONG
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
}`,wm=`#define PHONG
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
}`,Tm=`#define STANDARD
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
}`,Am=`#define STANDARD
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
}`,Rm=`#define TOON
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
}`,Cm=`#define TOON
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
}`,Pm=`uniform float size;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Im=`#include <common>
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
}`,Dm=`uniform vec3 color;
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
}`,Nm=`uniform float rotation;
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
}`,Um=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:nf,alphahash_pars_fragment:sf,alphamap_fragment:rf,alphamap_pars_fragment:af,alphatest_fragment:of,alphatest_pars_fragment:lf,aomap_fragment:cf,aomap_pars_fragment:hf,batching_pars_vertex:uf,batching_vertex:df,begin_vertex:ff,beginnormal_vertex:pf,bsdfs:mf,iridescence_fragment:gf,bumpmap_pars_fragment:_f,clipping_planes_fragment:xf,clipping_planes_pars_fragment:yf,clipping_planes_pars_vertex:vf,clipping_planes_vertex:bf,color_fragment:Mf,color_pars_fragment:Sf,color_pars_vertex:Ef,color_vertex:wf,common:Tf,cube_uv_reflection_fragment:Af,defaultnormal_vertex:Rf,displacementmap_pars_vertex:Cf,displacementmap_vertex:Pf,emissivemap_fragment:Lf,emissivemap_pars_fragment:If,colorspace_fragment:Df,colorspace_pars_fragment:Nf,envmap_fragment:Uf,envmap_common_pars_fragment:Of,envmap_pars_fragment:Ff,envmap_pars_vertex:Bf,envmap_physical_pars_fragment:Kf,envmap_vertex:zf,fog_vertex:kf,fog_pars_vertex:Vf,fog_fragment:Hf,fog_pars_fragment:Gf,gradientmap_pars_fragment:Wf,lightmap_fragment:$f,lightmap_pars_fragment:Xf,lights_lambert_fragment:qf,lights_lambert_pars_fragment:Zf,lights_pars_begin:Yf,lights_toon_fragment:Jf,lights_toon_pars_fragment:jf,lights_phong_fragment:Qf,lights_phong_pars_fragment:ep,lights_physical_fragment:tp,lights_physical_pars_fragment:np,lights_fragment_begin:ip,lights_fragment_maps:sp,lights_fragment_end:rp,logdepthbuf_fragment:ap,logdepthbuf_pars_fragment:op,logdepthbuf_pars_vertex:lp,logdepthbuf_vertex:cp,map_fragment:hp,map_pars_fragment:up,map_particle_fragment:dp,map_particle_pars_fragment:fp,metalnessmap_fragment:pp,metalnessmap_pars_fragment:mp,morphcolor_vertex:gp,morphnormal_vertex:_p,morphtarget_pars_vertex:xp,morphtarget_vertex:yp,normal_fragment_begin:vp,normal_fragment_maps:bp,normal_pars_fragment:Mp,normal_pars_vertex:Sp,normal_vertex:Ep,normalmap_pars_fragment:wp,clearcoat_normal_fragment_begin:Tp,clearcoat_normal_fragment_maps:Ap,clearcoat_pars_fragment:Rp,iridescence_pars_fragment:Cp,opaque_fragment:Pp,packing:Lp,premultiplied_alpha_fragment:Ip,project_vertex:Dp,dithering_fragment:Np,dithering_pars_fragment:Up,roughnessmap_fragment:Op,roughnessmap_pars_fragment:Fp,shadowmap_pars_fragment:Bp,shadowmap_pars_vertex:zp,shadowmap_vertex:kp,shadowmask_pars_fragment:Vp,skinbase_vertex:Hp,skinning_pars_vertex:Gp,skinning_vertex:Wp,skinnormal_vertex:$p,specularmap_fragment:Xp,specularmap_pars_fragment:qp,tonemapping_fragment:Zp,tonemapping_pars_fragment:Yp,transmission_fragment:Kp,transmission_pars_fragment:Jp,uv_pars_fragment:jp,uv_pars_vertex:Qp,uv_vertex:em,worldpos_vertex:tm,background_vert:nm,background_frag:im,backgroundCube_vert:sm,backgroundCube_frag:rm,cube_vert:am,cube_frag:om,depth_vert:lm,depth_frag:cm,distanceRGBA_vert:hm,distanceRGBA_frag:um,equirect_vert:dm,equirect_frag:fm,linedashed_vert:pm,linedashed_frag:mm,meshbasic_vert:gm,meshbasic_frag:_m,meshlambert_vert:xm,meshlambert_frag:ym,meshmatcap_vert:vm,meshmatcap_frag:bm,meshnormal_vert:Mm,meshnormal_frag:Sm,meshphong_vert:Em,meshphong_frag:wm,meshphysical_vert:Tm,meshphysical_frag:Am,meshtoon_vert:Rm,meshtoon_frag:Cm,points_vert:Pm,points_frag:Lm,shadow_vert:Im,shadow_frag:Dm,sprite_vert:Nm,sprite_frag:Um},he={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},xn={basic:{uniforms:Ut([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Ut([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Be(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Ut([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Ut([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Ut([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Be(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Ut([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Ut([he.points,he.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Ut([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Ut([he.common,he.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Ut([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Ut([he.sprite,he.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Ut([he.common,he.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Ut([he.lights,he.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};xn.physical={uniforms:Ut([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var ur={r:0,b:0,g:0};function Om(n,e,t,i,s,r,a){let o=new Be(0),l=r===!0?0:1,c,h,d=null,f=0,m=null;function g(p,u){let w=!1,y=u.isScene===!0?u.background:null;y&&y.isTexture&&(y=(u.backgroundBlurriness>0?t:e).get(y)),y===null?x(o,l):y&&y.isColor&&(x(y,1),w=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||w)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Qr)?(h===void 0&&(h=new Ht(new oi(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:qi(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,h.material.toneMapped=nt.getTransfer(y.colorSpace)!==ot,(d!==y||f!==y.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,d=y,f=y.version,m=n.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ht(new bs(2,2),new Dn({name:"BackgroundMaterial",uniforms:qi(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,c.material.toneMapped=nt.getTransfer(y.colorSpace)!==ot,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||f!==y.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,d=y,f=y.version,m=n.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function x(p,u){p.getRGB(ur,Eh(n)),i.buffers.color.setClear(ur.r,ur.g,ur.b,u,a)}return{getClearColor:function(){return o},setClearColor:function(p,u=1){o.set(p),l=u,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,x(o,l)},render:g}}function Fm(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=p(null),c=l,h=!1;function d(L,k,$,Q,J){let Z=!1;if(a){let te=x(Q,$,k);c!==te&&(c=te,m(c.object)),Z=u(L,Q,$,J),Z&&w(L,Q,$,J)}else{let te=k.wireframe===!0;(c.geometry!==Q.id||c.program!==$.id||c.wireframe!==te)&&(c.geometry=Q.id,c.program=$.id,c.wireframe=te,Z=!0)}J!==null&&t.update(J,n.ELEMENT_ARRAY_BUFFER),(Z||h)&&(h=!1,z(L,k,$,Q),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function m(L){return i.isWebGL2?n.bindVertexArray(L):r.bindVertexArrayOES(L)}function g(L){return i.isWebGL2?n.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function x(L,k,$){let Q=$.wireframe===!0,J=o[L.id];J===void 0&&(J={},o[L.id]=J);let Z=J[k.id];Z===void 0&&(Z={},J[k.id]=Z);let te=Z[Q];return te===void 0&&(te=p(f()),Z[Q]=te),te}function p(L){let k=[],$=[],Q=[];for(let J=0;J<s;J++)k[J]=0,$[J]=0,Q[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:$,attributeDivisors:Q,object:L,attributes:{},index:null}}function u(L,k,$,Q){let J=c.attributes,Z=k.attributes,te=0,se=$.getAttributes();for(let ue in se)if(se[ue].location>=0){let re=J[ue],de=Z[ue];if(de===void 0&&(ue==="instanceMatrix"&&L.instanceMatrix&&(de=L.instanceMatrix),ue==="instanceColor"&&L.instanceColor&&(de=L.instanceColor)),re===void 0||re.attribute!==de||de&&re.data!==de.data)return!0;te++}return c.attributesNum!==te||c.index!==Q}function w(L,k,$,Q){let J={},Z=k.attributes,te=0,se=$.getAttributes();for(let ue in se)if(se[ue].location>=0){let re=Z[ue];re===void 0&&(ue==="instanceMatrix"&&L.instanceMatrix&&(re=L.instanceMatrix),ue==="instanceColor"&&L.instanceColor&&(re=L.instanceColor));let de={};de.attribute=re,re&&re.data&&(de.data=re.data),J[ue]=de,te++}c.attributes=J,c.attributesNum=te,c.index=Q}function y(){let L=c.newAttributes;for(let k=0,$=L.length;k<$;k++)L[k]=0}function T(L){N(L,0)}function N(L,k){let $=c.newAttributes,Q=c.enabledAttributes,J=c.attributeDivisors;$[L]=1,Q[L]===0&&(n.enableVertexAttribArray(L),Q[L]=1),J[L]!==k&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,k),J[L]=k)}function R(){let L=c.newAttributes,k=c.enabledAttributes;for(let $=0,Q=k.length;$<Q;$++)k[$]!==L[$]&&(n.disableVertexAttribArray($),k[$]=0)}function E(L,k,$,Q,J,Z,te){te===!0?n.vertexAttribIPointer(L,k,$,J,Z):n.vertexAttribPointer(L,k,$,Q,J,Z)}function z(L,k,$,Q){if(i.isWebGL2===!1&&(L.isInstancedMesh||Q.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let J=Q.attributes,Z=$.getAttributes(),te=k.defaultAttributeValues;for(let se in Z){let ue=Z[se];if(ue.location>=0){let q=J[se];if(q===void 0&&(se==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),se==="instanceColor"&&L.instanceColor&&(q=L.instanceColor)),q!==void 0){let re=q.normalized,de=q.itemSize,xe=t.get(q);if(xe===void 0)continue;let _e=xe.buffer,Ee=xe.type,Ce=xe.bytesPerElement,Me=i.isWebGL2===!0&&(Ee===n.INT||Ee===n.UNSIGNED_INT||q.gpuType===uh);if(q.isInterleavedBufferAttribute){let Pe=q.data,C=Pe.stride,le=q.offset;if(Pe.isInstancedInterleavedBuffer){for(let K=0;K<ue.locationSize;K++)N(ue.location+K,Pe.meshPerAttribute);L.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Pe.meshPerAttribute*Pe.count)}else for(let K=0;K<ue.locationSize;K++)T(ue.location+K);n.bindBuffer(n.ARRAY_BUFFER,_e);for(let K=0;K<ue.locationSize;K++)E(ue.location+K,de/ue.locationSize,Ee,re,C*Ce,(le+de/ue.locationSize*K)*Ce,Me)}else{if(q.isInstancedBufferAttribute){for(let Pe=0;Pe<ue.locationSize;Pe++)N(ue.location+Pe,q.meshPerAttribute);L.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Pe=0;Pe<ue.locationSize;Pe++)T(ue.location+Pe);n.bindBuffer(n.ARRAY_BUFFER,_e);for(let Pe=0;Pe<ue.locationSize;Pe++)E(ue.location+Pe,de/ue.locationSize,Ee,re,de*Ce,de/ue.locationSize*Pe*Ce,Me)}}else if(te!==void 0){let re=te[se];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(ue.location,re);break;case 3:n.vertexAttrib3fv(ue.location,re);break;case 4:n.vertexAttrib4fv(ue.location,re);break;default:n.vertexAttrib1fv(ue.location,re)}}}}R()}function b(){Y();for(let L in o){let k=o[L];for(let $ in k){let Q=k[$];for(let J in Q)g(Q[J].object),delete Q[J];delete k[$]}delete o[L]}}function M(L){if(o[L.id]===void 0)return;let k=o[L.id];for(let $ in k){let Q=k[$];for(let J in Q)g(Q[J].object),delete Q[J];delete k[$]}delete o[L.id]}function B(L){for(let k in o){let $=o[k];if($[L.id]===void 0)continue;let Q=$[L.id];for(let J in Q)g(Q[J].object),delete Q[J];delete $[L.id]}}function Y(){ne(),h=!0,c!==l&&(c=l,m(c.object))}function ne(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:Y,resetDefaultState:ne,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:B,initAttributes:y,enableAttribute:T,disableUnusedAttributes:R}}function Bm(n,e,t,i){let s=i.isWebGL2,r;function a(h){r=h}function o(h,d){n.drawArrays(r,h,d),t.update(d,r,1)}function l(h,d,f){if(f===0)return;let m,g;if(s)m=n,g="drawArraysInstanced";else if(m=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,h,d,f),t.update(d,r,f)}function c(h,d,f){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f;g++)this.render(h[g],d[g]);else{m.multiDrawArraysWEBGL(r,h,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=d[x];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function zm(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),u=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,T=a||e.has("OES_texture_float"),N=y&&T,R=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:p,maxVaryings:u,maxFragmentUniforms:w,vertexTextures:y,floatFragmentTextures:T,floatVertexTextures:N,maxSamples:R}}function km(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Rn,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||i!==0||s;return s=f,i=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,m){let g=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,u=n.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let w=r?0:i,y=w*4,T=u.clippingState||null;l.value=T,T=h(g,f,y,m);for(let N=0;N!==y;++N)T[N]=t[N];u.clippingState=T,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,f,m,g){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let u=m+x*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(p===null||p.length<u)&&(p=new Float32Array(u));for(let y=0,T=m;y!==x;++y,T+=4)a.copy(d[y]).applyMatrix4(w,o),a.normal.toArray(p,T),p[T+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function Vm(n){let e=new WeakMap;function t(a,o){return o===ao?a.mapping=Wi:o===oo&&(a.mapping=$i),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===ao||o===oo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new _o(l.height/2);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Or=class extends Nr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fi=4,Cc=[.125,.215,.35,.446,.526,.582],ii=20,Za=new Or,Pc=new Be,Ya=null,Ka=0,Ja=0,ti=(1+Math.sqrt(5))/2,Ni=1/ti,Lc=[new D(1,1,1),new D(-1,1,1),new D(1,1,-1),new D(-1,1,-1),new D(0,ti,Ni),new D(0,ti,-Ni),new D(Ni,0,ti),new D(-Ni,0,ti),new D(ti,Ni,0),new D(-ti,Ni,0)],Fr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Ya=this._renderer.getRenderTarget(),Ka=this._renderer.getActiveCubeFace(),Ja=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ya,Ka,Ja),e.scissorTest=!1,dr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Wi||e.mapping===$i?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ya=this._renderer.getRenderTarget(),Ka=this._renderer.getActiveCubeFace(),Ja=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:_s,format:hn,colorSpace:Pn,depthBuffer:!1},s=Ic(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ic(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hm(r)),this._blurMaterial=Gm(r,e,t)}return s}_compileMaterial(e){let t=new Ht(this._lodPlanes[0],e);this._renderer.compile(t,Za)}_sceneToCubeUV(e,t,i,s){let o=new Ft(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Pc),h.toneMapping=Gn,h.autoClear=!1;let m=new Lr({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),g=new Ht(new oi,m),x=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,x=!0):(m.color.copy(Pc),x=!0);for(let u=0;u<6;u++){let w=u%3;w===0?(o.up.set(0,l[u],0),o.lookAt(c[u],0,0)):w===1?(o.up.set(0,0,l[u]),o.lookAt(0,c[u],0)):(o.up.set(0,l[u],0),o.lookAt(0,0,c[u]));let y=this._cubeSize;dr(s,w*y,u>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Wi||e.mapping===$i;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ht(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;dr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Za)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Lc[(s-1)%Lc.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Ht(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ii-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):ii;p>ii&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ii}`);let u=[],w=0;for(let E=0;E<ii;++E){let z=E/x,b=Math.exp(-z*z/2);u.push(b),E===0?w+=b:E<p&&(w+=2*b)}for(let E=0;E<u.length;E++)u[E]=u[E]/w;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=u,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;let T=this._sizeLods[s],N=3*T*(s>y-Fi?s-y+Fi:0),R=4*(this._cubeSize-T);dr(t,N,R,3*T,2*T),l.setRenderTarget(t),l.render(d,Za)}};function Hm(n){let e=[],t=[],i=[],s=n,r=n-Fi+1+Cc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Fi?l=Cc[a-n+Fi-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,g=6,x=3,p=2,u=1,w=new Float32Array(x*g*m),y=new Float32Array(p*g*m),T=new Float32Array(u*g*m);for(let R=0;R<m;R++){let E=R%3*2/3-1,z=R>2?0:-1,b=[E,z,0,E+2/3,z,0,E+2/3,z+1,0,E,z,0,E+2/3,z+1,0,E,z+1,0];w.set(b,x*g*R),y.set(f,p*g*R);let M=[R,R,R,R,R,R];T.set(M,u*g*R)}let N=new Wt;N.setAttribute("position",new Bt(w,x)),N.setAttribute("uv",new Bt(y,p)),N.setAttribute("faceIndex",new Bt(T,u)),e.push(N),s>Fi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ic(n,e,t){let i=new Ln(n,e,t);return i.texture.mapping=Qr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function dr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Gm(n,e,t){let i=new Float32Array(ii),s=new D(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:ii,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tl(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Dc(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tl(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Nc(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function tl(){return`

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
	`}function Wm(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===ao||l===oo,h=l===Wi||l===$i;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let d=e.get(o);return t===null&&(t=new Fr(n)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),e.set(o,d),d.texture}else{if(e.has(o))return e.get(o).texture;{let d=o.image;if(c&&d&&d.height>0||h&&d&&s(d)){t===null&&(t=new Fr(n));let f=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function $m(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Xm(n,e,t,i){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let p=0,u=x.length;p<u;p++)e.remove(x[p])}f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(d){let f=d.attributes;for(let g in f)e.update(f[g],n.ARRAY_BUFFER);let m=d.morphAttributes;for(let g in m){let x=m[g];for(let p=0,u=x.length;p<u;p++)e.update(x[p],n.ARRAY_BUFFER)}}function c(d){let f=[],m=d.index,g=d.attributes.position,x=0;if(m!==null){let w=m.array;x=m.version;for(let y=0,T=w.length;y<T;y+=3){let N=w[y+0],R=w[y+1],E=w[y+2];f.push(N,R,R,E,E,N)}}else if(g!==void 0){let w=g.array;x=g.version;for(let y=0,T=w.length/3-1;y<T;y+=3){let N=y+0,R=y+1,E=y+2;f.push(N,R,R,E,E,N)}}else return;let p=new(Mh(f)?Dr:Ir)(f,1);p.version=x;let u=r.get(d);u&&e.remove(u),r.set(d,p)}function h(d){let f=r.get(d);if(f){let m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function qm(n,e,t,i){let s=i.isWebGL2,r;function a(m){r=m}let o,l;function c(m){o=m.type,l=m.bytesPerElement}function h(m,g){n.drawElements(r,g,o,m*l),t.update(g,r,1)}function d(m,g,x){if(x===0)return;let p,u;if(s)p=n,u="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[u](r,g,o,m*l,x),t.update(g,r,x)}function f(m,g,x){if(x===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<x;u++)this.render(m[u]/l,g[u]);else{p.multiDrawElementsWEBGL(r,g,0,o,m,0,x);let u=0;for(let w=0;w<x;w++)u+=g[w];t.update(u,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=d,this.renderMultiDraw=f}function Zm(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Ym(n,e){return n[0]-e[0]}function Km(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Jm(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,a=new At,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,d){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=m!==void 0?m.length:0,x=r.get(h);if(x===void 0||x.count!==g){let L=function(){Y.dispose(),r.delete(h),h.removeEventListener("dispose",L)};x!==void 0&&x.texture.dispose();let w=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,T=h.morphAttributes.color!==void 0,N=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],E=h.morphAttributes.color||[],z=0;w===!0&&(z=1),y===!0&&(z=2),T===!0&&(z=3);let b=h.attributes.position.count*z,M=1;b>e.maxTextureSize&&(M=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let B=new Float32Array(b*M*4*g),Y=new Cr(B,b,M,g);Y.type=Vn,Y.needsUpdate=!0;let ne=z*4;for(let k=0;k<g;k++){let $=N[k],Q=R[k],J=E[k],Z=b*M*4*k;for(let te=0;te<$.count;te++){let se=te*ne;w===!0&&(a.fromBufferAttribute($,te),B[Z+se+0]=a.x,B[Z+se+1]=a.y,B[Z+se+2]=a.z,B[Z+se+3]=0),y===!0&&(a.fromBufferAttribute(Q,te),B[Z+se+4]=a.x,B[Z+se+5]=a.y,B[Z+se+6]=a.z,B[Z+se+7]=0),T===!0&&(a.fromBufferAttribute(J,te),B[Z+se+8]=a.x,B[Z+se+9]=a.y,B[Z+se+10]=a.z,B[Z+se+11]=J.itemSize===4?a.w:1)}}x={count:g,texture:Y,size:new fe(b,M)},r.set(h,x),h.addEventListener("dispose",L)}let p=0;for(let w=0;w<f.length;w++)p+=f[w];let u=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(n,"morphTargetBaseInfluence",u),d.getUniforms().setValue(n,"morphTargetInfluences",f),d.getUniforms().setValue(n,"morphTargetsTexture",x.texture,t),d.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let m=f===void 0?0:f.length,g=i[h.id];if(g===void 0||g.length!==m){g=[];for(let y=0;y<m;y++)g[y]=[y,0];i[h.id]=g}for(let y=0;y<m;y++){let T=g[y];T[0]=y,T[1]=f[y]}g.sort(Km);for(let y=0;y<8;y++)y<m&&g[y][1]?(o[y][0]=g[y][0],o[y][1]=g[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(Ym);let x=h.morphAttributes.position,p=h.morphAttributes.normal,u=0;for(let y=0;y<8;y++){let T=o[y],N=T[0],R=T[1];N!==Number.MAX_SAFE_INTEGER&&R?(x&&h.getAttribute("morphTarget"+y)!==x[N]&&h.setAttribute("morphTarget"+y,x[N]),p&&h.getAttribute("morphNormal"+y)!==p[N]&&h.setAttribute("morphNormal"+y,p[N]),s[y]=R,u+=R):(x&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),p&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let w=h.morphTargetsRelative?1:1-u;d.getUniforms().setValue(n,"morphTargetBaseInfluence",w),d.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function jm(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Br=class extends un{constructor(e,t,i,s,r,a,o,l,c,h){if(h=h!==void 0?h:ri,h!==ri&&h!==Xi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ri&&(i=kn),i===void 0&&h===Xi&&(i=si),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Ot,this.minFilter=l!==void 0?l:Ot,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Th=new un,Ah=new Br(1,1);Ah.compareFunction=vh;var Rh=new Cr,Ch=new mo,Ph=new Ur,Uc=[],Oc=[],Fc=new Float32Array(16),Bc=new Float32Array(9),zc=new Float32Array(4);function Ki(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Uc[s];if(r===void 0&&(r=new Float32Array(s),Uc[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function vt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ta(n,e){let t=Oc[e];t===void 0&&(t=new Int32Array(e),Oc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Qm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function eg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;n.uniform2fv(this.addr,e),bt(t,e)}}function tg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vt(t,e))return;n.uniform3fv(this.addr,e),bt(t,e)}}function ng(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;n.uniform4fv(this.addr,e),bt(t,e)}}function ig(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(vt(t,i))return;zc.set(i),n.uniformMatrix2fv(this.addr,!1,zc),bt(t,i)}}function sg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(vt(t,i))return;Bc.set(i),n.uniformMatrix3fv(this.addr,!1,Bc),bt(t,i)}}function rg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(vt(t,i))return;Fc.set(i),n.uniformMatrix4fv(this.addr,!1,Fc),bt(t,i)}}function ag(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function og(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;n.uniform2iv(this.addr,e),bt(t,e)}}function lg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;n.uniform3iv(this.addr,e),bt(t,e)}}function cg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;n.uniform4iv(this.addr,e),bt(t,e)}}function hg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ug(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;n.uniform2uiv(this.addr,e),bt(t,e)}}function dg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;n.uniform3uiv(this.addr,e),bt(t,e)}}function fg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;n.uniform4uiv(this.addr,e),bt(t,e)}}function pg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Ah:Th;t.setTexture2D(e||r,s)}function mg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ch,s)}function gg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Ph,s)}function _g(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Rh,s)}function xg(n){switch(n){case 5126:return Qm;case 35664:return eg;case 35665:return tg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return ag;case 35667:case 35671:return og;case 35668:case 35672:return lg;case 35669:case 35673:return cg;case 5125:return hg;case 36294:return ug;case 36295:return dg;case 36296:return fg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return _g}}function yg(n,e){n.uniform1fv(this.addr,e)}function vg(n,e){let t=Ki(e,this.size,2);n.uniform2fv(this.addr,t)}function bg(n,e){let t=Ki(e,this.size,3);n.uniform3fv(this.addr,t)}function Mg(n,e){let t=Ki(e,this.size,4);n.uniform4fv(this.addr,t)}function Sg(n,e){let t=Ki(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Eg(n,e){let t=Ki(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function wg(n,e){let t=Ki(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Tg(n,e){n.uniform1iv(this.addr,e)}function Ag(n,e){n.uniform2iv(this.addr,e)}function Rg(n,e){n.uniform3iv(this.addr,e)}function Cg(n,e){n.uniform4iv(this.addr,e)}function Pg(n,e){n.uniform1uiv(this.addr,e)}function Lg(n,e){n.uniform2uiv(this.addr,e)}function Ig(n,e){n.uniform3uiv(this.addr,e)}function Dg(n,e){n.uniform4uiv(this.addr,e)}function Ng(n,e,t){let i=this.cache,s=e.length,r=ta(t,s);vt(i,r)||(n.uniform1iv(this.addr,r),bt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Th,r[a])}function Ug(n,e,t){let i=this.cache,s=e.length,r=ta(t,s);vt(i,r)||(n.uniform1iv(this.addr,r),bt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ch,r[a])}function Og(n,e,t){let i=this.cache,s=e.length,r=ta(t,s);vt(i,r)||(n.uniform1iv(this.addr,r),bt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ph,r[a])}function Fg(n,e,t){let i=this.cache,s=e.length,r=ta(t,s);vt(i,r)||(n.uniform1iv(this.addr,r),bt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Rh,r[a])}function Bg(n){switch(n){case 5126:return yg;case 35664:return vg;case 35665:return bg;case 35666:return Mg;case 35674:return Sg;case 35675:return Eg;case 35676:return wg;case 5124:case 35670:return Tg;case 35667:case 35671:return Ag;case 35668:case 35672:return Rg;case 35669:case 35673:return Cg;case 5125:return Pg;case 36294:return Lg;case 36295:return Ig;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Og;case 36289:case 36303:case 36311:case 36292:return Fg}}var xo=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=xg(t.type)}},yo=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bg(t.type)}},vo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},ja=/(\w+)(\])?(\[|\.)?/g;function kc(n,e){n.seq.push(e),n.map[e.id]=e}function zg(n,e,t){let i=n.name,s=i.length;for(ja.lastIndex=0;;){let r=ja.exec(i),a=ja.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){kc(t,c===void 0?new xo(o,n,e):new yo(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new vo(o),kc(t,d)),t=d}}}var Gi=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);zg(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Vc(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var kg=37297,Vg=0;function Hg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function Gg(n){let e=nt.getPrimaries(nt.workingColorSpace),t=nt.getPrimaries(n),i;switch(e===t?i="":e===Er&&t===Sr?i="LinearDisplayP3ToLinearSRGB":e===Sr&&t===Er&&(i="LinearSRGBToLinearDisplayP3"),n){case Pn:case ea:return[i,"LinearTransferOETF"];case yt:case el:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Hc(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Hg(n.getShaderSource(e),a)}else return s}function Wg(n,e){let t=Gg(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function $g(n,e){let t;switch(e){case ld:t="Linear";break;case cd:t="Reinhard";break;case hd:t="OptimizedCineon";break;case ud:t="ACESFilmic";break;case fd:t="AgX";break;case dd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Xg(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Bi).join(`
`)}function qg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Bi).join(`
`)}function Zg(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Yg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Bi(n){return n!==""}function Gc(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function bo(n){return n.replace(Kg,jg)}var Jg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function jg(n,e){let t=We[e];if(t===void 0){let i=Jg.get(e);if(i!==void 0)t=We[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return bo(t)}var Qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $c(n){return n.replace(Qg,e0)}function e0(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xc(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function t0(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===lh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===jo?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===An&&(e="SHADOWMAP_TYPE_VSM"),e}function n0(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Wi:case $i:e="ENVMAP_TYPE_CUBE";break;case Qr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function i0(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case $i:e="ENVMAP_MODE_REFRACTION";break}return e}function s0(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ch:e="ENVMAP_BLENDING_MULTIPLY";break;case ad:e="ENVMAP_BLENDING_MIX";break;case od:e="ENVMAP_BLENDING_ADD";break}return e}function r0(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function a0(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=t0(t),c=n0(t),h=i0(t),d=s0(t),f=r0(t),m=t.isWebGL2?"":Xg(t),g=qg(t),x=Zg(r),p=s.createProgram(),u,w,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Bi).join(`
`),u.length>0&&(u+=`
`),w=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Bi).join(`
`),w.length>0&&(w+=`
`)):(u=[Xc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bi).join(`
`),w=[m,Xc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gn?"#define TONE_MAPPING":"",t.toneMapping!==Gn?We.tonemapping_pars_fragment:"",t.toneMapping!==Gn?$g("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Wg("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bi).join(`
`)),a=bo(a),a=Gc(a,t),a=Wc(a,t),o=bo(o),o=Gc(o,t),o=Wc(o,t),a=$c(a),o=$c(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,u=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,w=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+w);let T=y+u+a,N=y+w+o,R=Vc(s,s.VERTEX_SHADER,T),E=Vc(s,s.FRAGMENT_SHADER,N);s.attachShader(p,R),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function z(Y){if(n.debug.checkShaderErrors){let ne=s.getProgramInfoLog(p).trim(),L=s.getShaderInfoLog(R).trim(),k=s.getShaderInfoLog(E).trim(),$=!0,Q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,R,E);else{let J=Hc(s,R,"vertex"),Z=Hc(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+ne+`
`+J+`
`+Z)}else ne!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ne):(L===""||k==="")&&(Q=!1);Q&&(Y.diagnostics={runnable:$,programLog:ne,vertexShader:{log:L,prefix:u},fragmentShader:{log:k,prefix:w}})}s.deleteShader(R),s.deleteShader(E),b=new Gi(s,p),M=Yg(s,p)}let b;this.getUniforms=function(){return b===void 0&&z(this),b};let M;this.getAttributes=function(){return M===void 0&&z(this),M};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(p,kg)),B},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vg++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=R,this.fragmentShader=E,this}var o0=0,Mo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new So(e),t.set(e,i)),i}},So=class{constructor(e){this.id=o0++,this.code=e,this.usedTimes=0}};function l0(n,e,t,i,s,r,a){let o=new ys,l=new Mo,c=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return b===0?"uv":`uv${b}`}function p(b,M,B,Y,ne){let L=Y.fog,k=ne.geometry,$=b.isMeshStandardMaterial?Y.environment:null,Q=(b.isMeshStandardMaterial?t:e).get(b.envMap||$),J=Q&&Q.mapping===Qr?Q.image.height:null,Z=g[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let te=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,se=te!==void 0?te.length:0,ue=0;k.morphAttributes.position!==void 0&&(ue=1),k.morphAttributes.normal!==void 0&&(ue=2),k.morphAttributes.color!==void 0&&(ue=3);let q,re,de,xe;if(Z){let Dt=xn[Z];q=Dt.vertexShader,re=Dt.fragmentShader}else q=b.vertexShader,re=b.fragmentShader,l.update(b),de=l.getVertexShaderID(b),xe=l.getFragmentShaderID(b);let _e=n.getRenderTarget(),Ee=ne.isInstancedMesh===!0,Ce=ne.isBatchedMesh===!0,Me=!!b.map,Pe=!!b.matcap,C=!!Q,le=!!b.aoMap,K=!!b.lightMap,A=!!b.bumpMap,P=!!b.normalMap,V=!!b.displacementMap,H=!!b.emissiveMap,v=!!b.metalnessMap,_=!!b.roughnessMap,U=b.anisotropy>0,j=b.clearcoat>0,ee=b.iridescence>0,ie=b.sheen>0,pe=b.transmission>0,oe=U&&!!b.anisotropyMap,be=j&&!!b.clearcoatMap,Le=j&&!!b.clearcoatNormalMap,Ve=j&&!!b.clearcoatRoughnessMap,ae=ee&&!!b.iridescenceMap,je=ee&&!!b.iridescenceThicknessMap,Ke=ie&&!!b.sheenColorMap,Fe=ie&&!!b.sheenRoughnessMap,Ae=!!b.specularMap,Se=!!b.specularColorMap,Ge=!!b.specularIntensityMap,tt=pe&&!!b.transmissionMap,ft=pe&&!!b.thicknessMap,Xe=!!b.gradientMap,ce=!!b.alphaMap,I=b.alphaTest>0,me=!!b.alphaHash,ge=!!b.extensions,Ue=!!k.attributes.uv1,Ie=!!k.attributes.uv2,st=!!k.attributes.uv3,rt=Gn;return b.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(rt=n.toneMapping),{isWebGL2:h,shaderID:Z,shaderType:b.type,shaderName:b.name,vertexShader:q,fragmentShader:re,defines:b.defines,customVertexShaderID:de,customFragmentShaderID:xe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:Ce,instancing:Ee,instancingColor:Ee&&ne.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:_e===null?n.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Pn,map:Me,matcap:Pe,envMap:C,envMapMode:C&&Q.mapping,envMapCubeUVHeight:J,aoMap:le,lightMap:K,bumpMap:A,normalMap:P,displacementMap:f&&V,emissiveMap:H,normalMapObjectSpace:P&&b.normalMapType===wd,normalMapTangentSpace:P&&b.normalMapType===yh,metalnessMap:v,roughnessMap:_,anisotropy:U,anisotropyMap:oe,clearcoat:j,clearcoatMap:be,clearcoatNormalMap:Le,clearcoatRoughnessMap:Ve,iridescence:ee,iridescenceMap:ae,iridescenceThicknessMap:je,sheen:ie,sheenColorMap:Ke,sheenRoughnessMap:Fe,specularMap:Ae,specularColorMap:Se,specularIntensityMap:Ge,transmission:pe,transmissionMap:tt,thicknessMap:ft,gradientMap:Xe,opaque:b.transparent===!1&&b.blending===Vi,alphaMap:ce,alphaTest:I,alphaHash:me,combine:b.combine,mapUv:Me&&x(b.map.channel),aoMapUv:le&&x(b.aoMap.channel),lightMapUv:K&&x(b.lightMap.channel),bumpMapUv:A&&x(b.bumpMap.channel),normalMapUv:P&&x(b.normalMap.channel),displacementMapUv:V&&x(b.displacementMap.channel),emissiveMapUv:H&&x(b.emissiveMap.channel),metalnessMapUv:v&&x(b.metalnessMap.channel),roughnessMapUv:_&&x(b.roughnessMap.channel),anisotropyMapUv:oe&&x(b.anisotropyMap.channel),clearcoatMapUv:be&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Le&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ve&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:je&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ke&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&x(b.sheenRoughnessMap.channel),specularMapUv:Ae&&x(b.specularMap.channel),specularColorMapUv:Se&&x(b.specularColorMap.channel),specularIntensityMapUv:Ge&&x(b.specularIntensityMap.channel),transmissionMapUv:tt&&x(b.transmissionMap.channel),thicknessMapUv:ft&&x(b.thicknessMap.channel),alphaMapUv:ce&&x(b.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(P||U),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,vertexUv1s:Ue,vertexUv2s:Ie,vertexUv3s:st,pointsUvs:ne.isPoints===!0&&!!k.attributes.uv&&(Me||ce),fog:!!L,useFog:b.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:ne.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:ue,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:rt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Me&&b.map.isVideoTexture===!0&&nt.getTransfer(b.map.colorSpace)===ot,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ln,flipSided:b.side===Gt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:ge&&b.extensions.derivatives===!0,extensionFragDepth:ge&&b.extensions.fragDepth===!0,extensionDrawBuffers:ge&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:ge&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ge&&b.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function u(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let B in b.defines)M.push(B),M.push(b.defines[B]);return b.isRawShaderMaterial===!1&&(w(M,b),y(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function w(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){o.disableAll(),M.isWebGL2&&o.enable(0),M.supportsVertexTextures&&o.enable(1),M.instancing&&o.enable(2),M.instancingColor&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.skinning&&o.enable(4),M.morphTargets&&o.enable(5),M.morphNormals&&o.enable(6),M.morphColors&&o.enable(7),M.premultipliedAlpha&&o.enable(8),M.shadowMapEnabled&&o.enable(9),M.useLegacyLights&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),b.push(o.mask)}function T(b){let M=g[b.type],B;if(M){let Y=xn[M];B=Kd.clone(Y.uniforms)}else B=b.uniforms;return B}function N(b,M){let B;for(let Y=0,ne=c.length;Y<ne;Y++){let L=c[Y];if(L.cacheKey===M){B=L,++B.usedTimes;break}}return B===void 0&&(B=new a0(n,M,b,r),c.push(B)),B}function R(b){if(--b.usedTimes===0){let M=c.indexOf(b);c[M]=c[c.length-1],c.pop(),b.destroy()}}function E(b){l.remove(b)}function z(){l.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:T,acquireProgram:N,releaseProgram:R,releaseShaderCache:E,programs:c,dispose:z}}function c0(){let n=new WeakMap;function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function h0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function qc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Zc(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d,f,m,g,x,p){let u=n[e];return u===void 0?(u={id:d.id,object:d,geometry:f,material:m,groupOrder:g,renderOrder:d.renderOrder,z:x,group:p},n[e]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=m,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=x,u.group=p),e++,u}function o(d,f,m,g,x,p){let u=a(d,f,m,g,x,p);m.transmission>0?i.push(u):m.transparent===!0?s.push(u):t.push(u)}function l(d,f,m,g,x,p){let u=a(d,f,m,g,x,p);m.transmission>0?i.unshift(u):m.transparent===!0?s.unshift(u):t.unshift(u)}function c(d,f){t.length>1&&t.sort(d||h0),i.length>1&&i.sort(f||qc),s.length>1&&s.sort(f||qc)}function h(){for(let d=e,f=n.length;d<f;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function u0(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Zc,n.set(i,[a])):s>=r.length?(a=new Zc,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function d0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Be};break;case"SpotLight":t={position:new D,direction:new D,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function f0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var p0=0;function m0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function g0(n,e){let t=new d0,i=f0(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new D);let r=new D,a=new lt,o=new lt;function l(h,d){let f=0,m=0,g=0;for(let Y=0;Y<9;Y++)s.probe[Y].set(0,0,0);let x=0,p=0,u=0,w=0,y=0,T=0,N=0,R=0,E=0,z=0,b=0;h.sort(m0);let M=d===!0?Math.PI:1;for(let Y=0,ne=h.length;Y<ne;Y++){let L=h[Y],k=L.color,$=L.intensity,Q=L.distance,J=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=k.r*$*M,m+=k.g*$*M,g+=k.b*$*M;else if(L.isLightProbe){for(let Z=0;Z<9;Z++)s.probe[Z].addScaledVector(L.sh.coefficients[Z],$);b++}else if(L.isDirectionalLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity*M),L.castShadow){let te=L.shadow,se=i.get(L);se.shadowBias=te.bias,se.shadowNormalBias=te.normalBias,se.shadowRadius=te.radius,se.shadowMapSize=te.mapSize,s.directionalShadow[x]=se,s.directionalShadowMap[x]=J,s.directionalShadowMatrix[x]=L.shadow.matrix,T++}s.directional[x]=Z,x++}else if(L.isSpotLight){let Z=t.get(L);Z.position.setFromMatrixPosition(L.matrixWorld),Z.color.copy(k).multiplyScalar($*M),Z.distance=Q,Z.coneCos=Math.cos(L.angle),Z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Z.decay=L.decay,s.spot[u]=Z;let te=L.shadow;if(L.map&&(s.spotLightMap[E]=L.map,E++,te.updateMatrices(L),L.castShadow&&z++),s.spotLightMatrix[u]=te.matrix,L.castShadow){let se=i.get(L);se.shadowBias=te.bias,se.shadowNormalBias=te.normalBias,se.shadowRadius=te.radius,se.shadowMapSize=te.mapSize,s.spotShadow[u]=se,s.spotShadowMap[u]=J,R++}u++}else if(L.isRectAreaLight){let Z=t.get(L);Z.color.copy(k).multiplyScalar($),Z.halfWidth.set(L.width*.5,0,0),Z.halfHeight.set(0,L.height*.5,0),s.rectArea[w]=Z,w++}else if(L.isPointLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity*M),Z.distance=L.distance,Z.decay=L.decay,L.castShadow){let te=L.shadow,se=i.get(L);se.shadowBias=te.bias,se.shadowNormalBias=te.normalBias,se.shadowRadius=te.radius,se.shadowMapSize=te.mapSize,se.shadowCameraNear=te.camera.near,se.shadowCameraFar=te.camera.far,s.pointShadow[p]=se,s.pointShadowMap[p]=J,s.pointShadowMatrix[p]=L.shadow.matrix,N++}s.point[p]=Z,p++}else if(L.isHemisphereLight){let Z=t.get(L);Z.skyColor.copy(L.color).multiplyScalar($*M),Z.groundColor.copy(L.groundColor).multiplyScalar($*M),s.hemi[y]=Z,y++}}w>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=he.LTC_FLOAT_1,s.rectAreaLTC2=he.LTC_FLOAT_2):(s.rectAreaLTC1=he.LTC_HALF_1,s.rectAreaLTC2=he.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=he.LTC_FLOAT_1,s.rectAreaLTC2=he.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=he.LTC_HALF_1,s.rectAreaLTC2=he.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=m,s.ambient[2]=g;let B=s.hash;(B.directionalLength!==x||B.pointLength!==p||B.spotLength!==u||B.rectAreaLength!==w||B.hemiLength!==y||B.numDirectionalShadows!==T||B.numPointShadows!==N||B.numSpotShadows!==R||B.numSpotMaps!==E||B.numLightProbes!==b)&&(s.directional.length=x,s.spot.length=u,s.rectArea.length=w,s.point.length=p,s.hemi.length=y,s.directionalShadow.length=T,s.directionalShadowMap.length=T,s.pointShadow.length=N,s.pointShadowMap.length=N,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=T,s.pointShadowMatrix.length=N,s.spotLightMatrix.length=R+E-z,s.spotLightMap.length=E,s.numSpotLightShadowsWithMaps=z,s.numLightProbes=b,B.directionalLength=x,B.pointLength=p,B.spotLength=u,B.rectAreaLength=w,B.hemiLength=y,B.numDirectionalShadows=T,B.numPointShadows=N,B.numSpotShadows=R,B.numSpotMaps=E,B.numLightProbes=b,s.version=p0++)}function c(h,d){let f=0,m=0,g=0,x=0,p=0,u=d.matrixWorldInverse;for(let w=0,y=h.length;w<y;w++){let T=h[w];if(T.isDirectionalLight){let N=s.directional[f];N.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),N.direction.sub(r),N.direction.transformDirection(u),f++}else if(T.isSpotLight){let N=s.spot[g];N.position.setFromMatrixPosition(T.matrixWorld),N.position.applyMatrix4(u),N.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),N.direction.sub(r),N.direction.transformDirection(u),g++}else if(T.isRectAreaLight){let N=s.rectArea[x];N.position.setFromMatrixPosition(T.matrixWorld),N.position.applyMatrix4(u),o.identity(),a.copy(T.matrixWorld),a.premultiply(u),o.extractRotation(a),N.halfWidth.set(T.width*.5,0,0),N.halfHeight.set(0,T.height*.5,0),N.halfWidth.applyMatrix4(o),N.halfHeight.applyMatrix4(o),x++}else if(T.isPointLight){let N=s.point[m];N.position.setFromMatrixPosition(T.matrixWorld),N.position.applyMatrix4(u),m++}else if(T.isHemisphereLight){let N=s.hemi[p];N.direction.setFromMatrixPosition(T.matrixWorld),N.direction.transformDirection(u),p++}}}return{setup:l,setupView:c,state:s}}function Yc(n,e){let t=new g0(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(d){i.push(d)}function o(d){s.push(d)}function l(d){t.setup(i,d)}function c(d){t.setupView(i,d)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function _0(n,e){let t=new WeakMap;function i(r,a=0){let o=t.get(r),l;return o===void 0?(l=new Yc(n,e),t.set(r,[l])):a>=o.length?(l=new Yc(n,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:i,dispose:s}}var Eo=class extends Zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wo=class extends Zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},x0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y0=`uniform sampler2D shadow_pass;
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
}`;function v0(n,e,t){let i=new vs,s=new fe,r=new fe,a=new At,o=new Eo({depthPacking:Ed}),l=new wo,c={},h=t.maxTextureSize,d={[$n]:Gt,[Gt]:$n,[ln]:ln},f=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:x0,fragmentShader:y0}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new Wt;g.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ht(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lh;let u=this.type;this.render=function(R,E,z){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(Hn),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let ne=u!==An&&this.type===An,L=u===An&&this.type!==An;for(let k=0,$=R.length;k<$;k++){let Q=R[k],J=Q.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let Z=J.getFrameExtents();if(s.multiply(Z),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,J.mapSize.y=r.y)),J.map===null||ne===!0||L===!0){let se=this.type!==An?{minFilter:Ot,magFilter:Ot}:{};J.map!==null&&J.map.dispose(),J.map=new Ln(s.x,s.y,se),J.map.texture.name=Q.name+".shadowMap",J.camera.updateProjectionMatrix()}n.setRenderTarget(J.map),n.clear();let te=J.getViewportCount();for(let se=0;se<te;se++){let ue=J.getViewport(se);a.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),Y.viewport(a),J.updateMatrices(Q,se),i=J.getFrustum(),T(E,z,J.camera,Q,this.type)}J.isPointLightShadow!==!0&&this.type===An&&w(J,z),J.needsUpdate=!1}u=this.type,p.needsUpdate=!1,n.setRenderTarget(b,M,B)};function w(R,E){let z=e.update(x);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Ln(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(E,null,z,f,x,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(E,null,z,m,x,null)}function y(R,E,z,b){let M=null,B=z.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(B!==void 0)M=B;else if(M=z.isPointLight===!0?l:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let Y=M.uuid,ne=E.uuid,L=c[Y];L===void 0&&(L={},c[Y]=L);let k=L[ne];k===void 0&&(k=M.clone(),L[ne]=k,E.addEventListener("dispose",N)),M=k}if(M.visible=E.visible,M.wireframe=E.wireframe,b===An?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:d[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,z.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let Y=n.properties.get(M);Y.light=z}return M}function T(R,E,z,b,M){if(R.visible===!1)return;if(R.layers.test(E.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===An)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,R.matrixWorld);let ne=e.update(R),L=R.material;if(Array.isArray(L)){let k=ne.groups;for(let $=0,Q=k.length;$<Q;$++){let J=k[$],Z=L[J.materialIndex];if(Z&&Z.visible){let te=y(R,Z,b,M);R.onBeforeShadow(n,R,E,z,ne,te,J),n.renderBufferDirect(z,null,ne,te,R,J),R.onAfterShadow(n,R,E,z,ne,te,J)}}}else if(L.visible){let k=y(R,L,b,M);R.onBeforeShadow(n,R,E,z,ne,k,null),n.renderBufferDirect(z,null,ne,k,R,null),R.onAfterShadow(n,R,E,z,ne,k,null)}}let Y=R.children;for(let ne=0,L=Y.length;ne<L;ne++)T(Y[ne],E,z,b,M)}function N(R){R.target.removeEventListener("dispose",N);for(let z in c){let b=c[z],M=R.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}function b0(n,e,t){let i=t.isWebGL2;function s(){let I=!1,me=new At,ge=null,Ue=new At(0,0,0,0);return{setMask:function(Ie){ge!==Ie&&!I&&(n.colorMask(Ie,Ie,Ie,Ie),ge=Ie)},setLocked:function(Ie){I=Ie},setClear:function(Ie,st,rt,St,Dt){Dt===!0&&(Ie*=St,st*=St,rt*=St),me.set(Ie,st,rt,St),Ue.equals(me)===!1&&(n.clearColor(Ie,st,rt,St),Ue.copy(me))},reset:function(){I=!1,ge=null,Ue.set(-1,0,0,0)}}}function r(){let I=!1,me=null,ge=null,Ue=null;return{setTest:function(Ie){Ie?Ce(n.DEPTH_TEST):Me(n.DEPTH_TEST)},setMask:function(Ie){me!==Ie&&!I&&(n.depthMask(Ie),me=Ie)},setFunc:function(Ie){if(ge!==Ie){switch(Ie){case Qu:n.depthFunc(n.NEVER);break;case ed:n.depthFunc(n.ALWAYS);break;case td:n.depthFunc(n.LESS);break;case yr:n.depthFunc(n.LEQUAL);break;case nd:n.depthFunc(n.EQUAL);break;case id:n.depthFunc(n.GEQUAL);break;case sd:n.depthFunc(n.GREATER);break;case rd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=Ie}},setLocked:function(Ie){I=Ie},setClear:function(Ie){Ue!==Ie&&(n.clearDepth(Ie),Ue=Ie)},reset:function(){I=!1,me=null,ge=null,Ue=null}}}function a(){let I=!1,me=null,ge=null,Ue=null,Ie=null,st=null,rt=null,St=null,Dt=null;return{setTest:function(at){I||(at?Ce(n.STENCIL_TEST):Me(n.STENCIL_TEST))},setMask:function(at){me!==at&&!I&&(n.stencilMask(at),me=at)},setFunc:function(at,Nt,_n){(ge!==at||Ue!==Nt||Ie!==_n)&&(n.stencilFunc(at,Nt,_n),ge=at,Ue=Nt,Ie=_n)},setOp:function(at,Nt,_n){(st!==at||rt!==Nt||St!==_n)&&(n.stencilOp(at,Nt,_n),st=at,rt=Nt,St=_n)},setLocked:function(at){I=at},setClear:function(at){Dt!==at&&(n.clearStencil(at),Dt=at)},reset:function(){I=!1,me=null,ge=null,Ue=null,Ie=null,st=null,rt=null,St=null,Dt=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,d=new WeakMap,f={},m={},g=new WeakMap,x=[],p=null,u=!1,w=null,y=null,T=null,N=null,R=null,E=null,z=null,b=new Be(0,0,0),M=0,B=!1,Y=null,ne=null,L=null,k=null,$=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,Z=0,te=n.getParameter(n.VERSION);te.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(te)[1]),J=Z>=1):te.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),J=Z>=2);let se=null,ue={},q=n.getParameter(n.SCISSOR_BOX),re=n.getParameter(n.VIEWPORT),de=new At().fromArray(q),xe=new At().fromArray(re);function _e(I,me,ge,Ue){let Ie=new Uint8Array(4),st=n.createTexture();n.bindTexture(I,st),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let rt=0;rt<ge;rt++)i&&(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)?n.texImage3D(me,0,n.RGBA,1,1,Ue,0,n.RGBA,n.UNSIGNED_BYTE,Ie):n.texImage2D(me+rt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ie);return st}let Ee={};Ee[n.TEXTURE_2D]=_e(n.TEXTURE_2D,n.TEXTURE_2D,1),Ee[n.TEXTURE_CUBE_MAP]=_e(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Ee[n.TEXTURE_2D_ARRAY]=_e(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ee[n.TEXTURE_3D]=_e(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ce(n.DEPTH_TEST),l.setFunc(yr),H(!1),v(Rl),Ce(n.CULL_FACE),P(Hn);function Ce(I){f[I]!==!0&&(n.enable(I),f[I]=!0)}function Me(I){f[I]!==!1&&(n.disable(I),f[I]=!1)}function Pe(I,me){return m[I]!==me?(n.bindFramebuffer(I,me),m[I]=me,i&&(I===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=me),I===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=me)),!0):!1}function C(I,me){let ge=x,Ue=!1;if(I)if(ge=g.get(me),ge===void 0&&(ge=[],g.set(me,ge)),I.isWebGLMultipleRenderTargets){let Ie=I.texture;if(ge.length!==Ie.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let st=0,rt=Ie.length;st<rt;st++)ge[st]=n.COLOR_ATTACHMENT0+st;ge.length=Ie.length,Ue=!0}}else ge[0]!==n.COLOR_ATTACHMENT0&&(ge[0]=n.COLOR_ATTACHMENT0,Ue=!0);else ge[0]!==n.BACK&&(ge[0]=n.BACK,Ue=!0);Ue&&(t.isWebGL2?n.drawBuffers(ge):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ge))}function le(I){return p!==I?(n.useProgram(I),p=I,!0):!1}let K={[ni]:n.FUNC_ADD,[Bu]:n.FUNC_SUBTRACT,[zu]:n.FUNC_REVERSE_SUBTRACT};if(i)K[Il]=n.MIN,K[Dl]=n.MAX;else{let I=e.get("EXT_blend_minmax");I!==null&&(K[Il]=I.MIN_EXT,K[Dl]=I.MAX_EXT)}let A={[ku]:n.ZERO,[Vu]:n.ONE,[Hu]:n.SRC_COLOR,[so]:n.SRC_ALPHA,[Zu]:n.SRC_ALPHA_SATURATE,[Xu]:n.DST_COLOR,[Wu]:n.DST_ALPHA,[Gu]:n.ONE_MINUS_SRC_COLOR,[ro]:n.ONE_MINUS_SRC_ALPHA,[qu]:n.ONE_MINUS_DST_COLOR,[$u]:n.ONE_MINUS_DST_ALPHA,[Yu]:n.CONSTANT_COLOR,[Ku]:n.ONE_MINUS_CONSTANT_COLOR,[Ju]:n.CONSTANT_ALPHA,[ju]:n.ONE_MINUS_CONSTANT_ALPHA};function P(I,me,ge,Ue,Ie,st,rt,St,Dt,at){if(I===Hn){u===!0&&(Me(n.BLEND),u=!1);return}if(u===!1&&(Ce(n.BLEND),u=!0),I!==Fu){if(I!==w||at!==B){if((y!==ni||R!==ni)&&(n.blendEquation(n.FUNC_ADD),y=ni,R=ni),at)switch(I){case Vi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cl:n.blendFunc(n.ONE,n.ONE);break;case Pl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ll:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Vi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Pl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ll:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}T=null,N=null,E=null,z=null,b.set(0,0,0),M=0,w=I,B=at}return}Ie=Ie||me,st=st||ge,rt=rt||Ue,(me!==y||Ie!==R)&&(n.blendEquationSeparate(K[me],K[Ie]),y=me,R=Ie),(ge!==T||Ue!==N||st!==E||rt!==z)&&(n.blendFuncSeparate(A[ge],A[Ue],A[st],A[rt]),T=ge,N=Ue,E=st,z=rt),(St.equals(b)===!1||Dt!==M)&&(n.blendColor(St.r,St.g,St.b,Dt),b.copy(St),M=Dt),w=I,B=!1}function V(I,me){I.side===ln?Me(n.CULL_FACE):Ce(n.CULL_FACE);let ge=I.side===Gt;me&&(ge=!ge),H(ge),I.blending===Vi&&I.transparent===!1?P(Hn):P(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),l.setFunc(I.depthFunc),l.setTest(I.depthTest),l.setMask(I.depthWrite),o.setMask(I.colorWrite);let Ue=I.stencilWrite;c.setTest(Ue),Ue&&(c.setMask(I.stencilWriteMask),c.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),c.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),U(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Ce(n.SAMPLE_ALPHA_TO_COVERAGE):Me(n.SAMPLE_ALPHA_TO_COVERAGE)}function H(I){Y!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),Y=I)}function v(I){I!==Uu?(Ce(n.CULL_FACE),I!==ne&&(I===Rl?n.cullFace(n.BACK):I===Ou?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Me(n.CULL_FACE),ne=I}function _(I){I!==L&&(J&&n.lineWidth(I),L=I)}function U(I,me,ge){I?(Ce(n.POLYGON_OFFSET_FILL),(k!==me||$!==ge)&&(n.polygonOffset(me,ge),k=me,$=ge)):Me(n.POLYGON_OFFSET_FILL)}function j(I){I?Ce(n.SCISSOR_TEST):Me(n.SCISSOR_TEST)}function ee(I){I===void 0&&(I=n.TEXTURE0+Q-1),se!==I&&(n.activeTexture(I),se=I)}function ie(I,me,ge){ge===void 0&&(se===null?ge=n.TEXTURE0+Q-1:ge=se);let Ue=ue[ge];Ue===void 0&&(Ue={type:void 0,texture:void 0},ue[ge]=Ue),(Ue.type!==I||Ue.texture!==me)&&(se!==ge&&(n.activeTexture(ge),se=ge),n.bindTexture(I,me||Ee[I]),Ue.type=I,Ue.texture=me)}function pe(){let I=ue[se];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function oe(){try{n.compressedTexImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function be(){try{n.compressedTexImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Le(){try{n.texSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ve(){try{n.texSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ae(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function je(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ke(){try{n.texStorage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Fe(){try{n.texStorage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ae(){try{n.texImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Se(){try{n.texImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ge(I){de.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),de.copy(I))}function tt(I){xe.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),xe.copy(I))}function ft(I,me){let ge=d.get(me);ge===void 0&&(ge=new WeakMap,d.set(me,ge));let Ue=ge.get(I);Ue===void 0&&(Ue=n.getUniformBlockIndex(me,I.name),ge.set(I,Ue))}function Xe(I,me){let Ue=d.get(me).get(I);h.get(me)!==Ue&&(n.uniformBlockBinding(me,Ue,I.__bindingPointIndex),h.set(me,Ue))}function ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},se=null,ue={},m={},g=new WeakMap,x=[],p=null,u=!1,w=null,y=null,T=null,N=null,R=null,E=null,z=null,b=new Be(0,0,0),M=0,B=!1,Y=null,ne=null,L=null,k=null,$=null,de.set(0,0,n.canvas.width,n.canvas.height),xe.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Ce,disable:Me,bindFramebuffer:Pe,drawBuffers:C,useProgram:le,setBlending:P,setMaterial:V,setFlipSided:H,setCullFace:v,setLineWidth:_,setPolygonOffset:U,setScissorTest:j,activeTexture:ee,bindTexture:ie,unbindTexture:pe,compressedTexImage2D:oe,compressedTexImage3D:be,texImage2D:Ae,texImage3D:Se,updateUBOMapping:ft,uniformBlockBinding:Xe,texStorage2D:Ke,texStorage3D:Fe,texSubImage2D:Le,texSubImage3D:Ve,compressedTexSubImage2D:ae,compressedTexSubImage3D:je,scissor:Ge,viewport:tt,reset:ce}}function M0(n,e,t,i,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(v,_){return m?new OffscreenCanvas(v,_):Tr("canvas")}function x(v,_,U,j){let ee=1;if((v.width>j||v.height>j)&&(ee=j/Math.max(v.width,v.height)),ee<1||_===!0)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap){let ie=_?fo:Math.floor,pe=ie(ee*v.width),oe=ie(ee*v.height);d===void 0&&(d=g(pe,oe));let be=U?g(pe,oe):d;return be.width=pe,be.height=oe,be.getContext("2d").drawImage(v,0,0,pe,oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+v.width+"x"+v.height+") to ("+pe+"x"+oe+")."),be}else return"data"in v&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+v.width+"x"+v.height+")."),v;return v}function p(v){return dc(v.width)&&dc(v.height)}function u(v){return o?!1:v.wrapS!==cn||v.wrapT!==cn||v.minFilter!==Ot&&v.minFilter!==Qt}function w(v,_){return v.generateMipmaps&&_&&v.minFilter!==Ot&&v.minFilter!==Qt}function y(v){n.generateMipmap(v)}function T(v,_,U,j,ee=!1){if(o===!1)return _;if(v!==null){if(n[v]!==void 0)return n[v];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let ie=_;if(_===n.RED&&(U===n.FLOAT&&(ie=n.R32F),U===n.HALF_FLOAT&&(ie=n.R16F),U===n.UNSIGNED_BYTE&&(ie=n.R8)),_===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(ie=n.R8UI),U===n.UNSIGNED_SHORT&&(ie=n.R16UI),U===n.UNSIGNED_INT&&(ie=n.R32UI),U===n.BYTE&&(ie=n.R8I),U===n.SHORT&&(ie=n.R16I),U===n.INT&&(ie=n.R32I)),_===n.RG&&(U===n.FLOAT&&(ie=n.RG32F),U===n.HALF_FLOAT&&(ie=n.RG16F),U===n.UNSIGNED_BYTE&&(ie=n.RG8)),_===n.RGBA){let pe=ee?Mr:nt.getTransfer(j);U===n.FLOAT&&(ie=n.RGBA32F),U===n.HALF_FLOAT&&(ie=n.RGBA16F),U===n.UNSIGNED_BYTE&&(ie=pe===ot?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function N(v,_,U){return w(v,U)===!0||v.isFramebufferTexture&&v.minFilter!==Ot&&v.minFilter!==Qt?Math.log2(Math.max(_.width,_.height))+1:v.mipmaps!==void 0&&v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?_.mipmaps.length:1}function R(v){return v===Ot||v===Nl||v===Ma?n.NEAREST:n.LINEAR}function E(v){let _=v.target;_.removeEventListener("dispose",E),b(_),_.isVideoTexture&&h.delete(_)}function z(v){let _=v.target;_.removeEventListener("dispose",z),B(_)}function b(v){let _=i.get(v);if(_.__webglInit===void 0)return;let U=v.source,j=f.get(U);if(j){let ee=j[_.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&M(v),Object.keys(j).length===0&&f.delete(U)}i.remove(v)}function M(v){let _=i.get(v);n.deleteTexture(_.__webglTexture);let U=v.source,j=f.get(U);delete j[_.__cacheKey],a.memory.textures--}function B(v){let _=v.texture,U=i.get(v),j=i.get(_);if(j.__webglTexture!==void 0&&(n.deleteTexture(j.__webglTexture),a.memory.textures--),v.depthTexture&&v.depthTexture.dispose(),v.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(U.__webglFramebuffer[ee]))for(let ie=0;ie<U.__webglFramebuffer[ee].length;ie++)n.deleteFramebuffer(U.__webglFramebuffer[ee][ie]);else n.deleteFramebuffer(U.__webglFramebuffer[ee]);U.__webglDepthbuffer&&n.deleteRenderbuffer(U.__webglDepthbuffer[ee])}else{if(Array.isArray(U.__webglFramebuffer))for(let ee=0;ee<U.__webglFramebuffer.length;ee++)n.deleteFramebuffer(U.__webglFramebuffer[ee]);else n.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&n.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&n.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let ee=0;ee<U.__webglColorRenderbuffer.length;ee++)U.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(U.__webglColorRenderbuffer[ee]);U.__webglDepthRenderbuffer&&n.deleteRenderbuffer(U.__webglDepthRenderbuffer)}if(v.isWebGLMultipleRenderTargets)for(let ee=0,ie=_.length;ee<ie;ee++){let pe=i.get(_[ee]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),a.memory.textures--),i.remove(_[ee])}i.remove(_),i.remove(v)}let Y=0;function ne(){Y=0}function L(){let v=Y;return v>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+v+" texture units while this GPU supports only "+s.maxTextures),Y+=1,v}function k(v){let _=[];return _.push(v.wrapS),_.push(v.wrapT),_.push(v.wrapR||0),_.push(v.magFilter),_.push(v.minFilter),_.push(v.anisotropy),_.push(v.internalFormat),_.push(v.format),_.push(v.type),_.push(v.generateMipmaps),_.push(v.premultiplyAlpha),_.push(v.flipY),_.push(v.unpackAlignment),_.push(v.colorSpace),_.join()}function $(v,_){let U=i.get(v);if(v.isVideoTexture&&V(v),v.isRenderTargetTexture===!1&&v.version>0&&U.__version!==v.version){let j=v.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{de(U,v,_);return}}t.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+_)}function Q(v,_){let U=i.get(v);if(v.version>0&&U.__version!==v.version){de(U,v,_);return}t.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+_)}function J(v,_){let U=i.get(v);if(v.version>0&&U.__version!==v.version){de(U,v,_);return}t.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+_)}function Z(v,_){let U=i.get(v);if(v.version>0&&U.__version!==v.version){xe(U,v,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+_)}let te={[lo]:n.REPEAT,[cn]:n.CLAMP_TO_EDGE,[co]:n.MIRRORED_REPEAT},se={[Ot]:n.NEAREST,[Nl]:n.NEAREST_MIPMAP_NEAREST,[Ma]:n.NEAREST_MIPMAP_LINEAR,[Qt]:n.LINEAR,[pd]:n.LINEAR_MIPMAP_NEAREST,[gs]:n.LINEAR_MIPMAP_LINEAR},ue={[Td]:n.NEVER,[Id]:n.ALWAYS,[Ad]:n.LESS,[vh]:n.LEQUAL,[Rd]:n.EQUAL,[Ld]:n.GEQUAL,[Cd]:n.GREATER,[Pd]:n.NOTEQUAL};function q(v,_,U){if(U?(n.texParameteri(v,n.TEXTURE_WRAP_S,te[_.wrapS]),n.texParameteri(v,n.TEXTURE_WRAP_T,te[_.wrapT]),(v===n.TEXTURE_3D||v===n.TEXTURE_2D_ARRAY)&&n.texParameteri(v,n.TEXTURE_WRAP_R,te[_.wrapR]),n.texParameteri(v,n.TEXTURE_MAG_FILTER,se[_.magFilter]),n.texParameteri(v,n.TEXTURE_MIN_FILTER,se[_.minFilter])):(n.texParameteri(v,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(v,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(v===n.TEXTURE_3D||v===n.TEXTURE_2D_ARRAY)&&n.texParameteri(v,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(_.wrapS!==cn||_.wrapT!==cn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(v,n.TEXTURE_MAG_FILTER,R(_.magFilter)),n.texParameteri(v,n.TEXTURE_MIN_FILTER,R(_.minFilter)),_.minFilter!==Ot&&_.minFilter!==Qt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),_.compareFunction&&(n.texParameteri(v,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(v,n.TEXTURE_COMPARE_FUNC,ue[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let j=e.get("EXT_texture_filter_anisotropic");if(_.magFilter===Ot||_.minFilter!==Ma&&_.minFilter!==gs||_.type===Vn&&e.has("OES_texture_float_linear")===!1||o===!1&&_.type===_s&&e.has("OES_texture_half_float_linear")===!1)return;(_.anisotropy>1||i.get(_).__currentAnisotropy)&&(n.texParameterf(v,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy)}}function re(v,_){let U=!1;v.__webglInit===void 0&&(v.__webglInit=!0,_.addEventListener("dispose",E));let j=_.source,ee=f.get(j);ee===void 0&&(ee={},f.set(j,ee));let ie=k(_);if(ie!==v.__cacheKey){ee[ie]===void 0&&(ee[ie]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,U=!0),ee[ie].usedTimes++;let pe=ee[v.__cacheKey];pe!==void 0&&(ee[v.__cacheKey].usedTimes--,pe.usedTimes===0&&M(_)),v.__cacheKey=ie,v.__webglTexture=ee[ie].texture}return U}function de(v,_,U){let j=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(j=n.TEXTURE_3D);let ee=re(v,_),ie=_.source;t.bindTexture(j,v.__webglTexture,n.TEXTURE0+U);let pe=i.get(ie);if(ie.version!==pe.__version||ee===!0){t.activeTexture(n.TEXTURE0+U);let oe=nt.getPrimaries(nt.workingColorSpace),be=_.colorSpace===en?null:nt.getPrimaries(_.colorSpace),Le=_.colorSpace===en||oe===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let Ve=u(_)&&p(_.image)===!1,ae=x(_.image,Ve,!1,s.maxTextureSize);ae=H(_,ae);let je=p(ae)||o,Ke=r.convert(_.format,_.colorSpace),Fe=r.convert(_.type),Ae=T(_.internalFormat,Ke,Fe,_.colorSpace,_.isVideoTexture);q(j,_,je);let Se,Ge=_.mipmaps,tt=o&&_.isVideoTexture!==!0&&Ae!==_h,ft=pe.__version===void 0||ee===!0,Xe=N(_,ae,je);if(_.isDepthTexture)Ae=n.DEPTH_COMPONENT,o?_.type===Vn?Ae=n.DEPTH_COMPONENT32F:_.type===kn?Ae=n.DEPTH_COMPONENT24:_.type===si?Ae=n.DEPTH24_STENCIL8:Ae=n.DEPTH_COMPONENT16:_.type===Vn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),_.format===ri&&Ae===n.DEPTH_COMPONENT&&_.type!==Qo&&_.type!==kn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),_.type=kn,Fe=r.convert(_.type)),_.format===Xi&&Ae===n.DEPTH_COMPONENT&&(Ae=n.DEPTH_STENCIL,_.type!==si&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),_.type=si,Fe=r.convert(_.type))),ft&&(tt?t.texStorage2D(n.TEXTURE_2D,1,Ae,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,Ae,ae.width,ae.height,0,Ke,Fe,null));else if(_.isDataTexture)if(Ge.length>0&&je){tt&&ft&&t.texStorage2D(n.TEXTURE_2D,Xe,Ae,Ge[0].width,Ge[0].height);for(let ce=0,I=Ge.length;ce<I;ce++)Se=Ge[ce],tt?t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Se.width,Se.height,Ke,Fe,Se.data):t.texImage2D(n.TEXTURE_2D,ce,Ae,Se.width,Se.height,0,Ke,Fe,Se.data);_.generateMipmaps=!1}else tt?(ft&&t.texStorage2D(n.TEXTURE_2D,Xe,Ae,ae.width,ae.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ae.width,ae.height,Ke,Fe,ae.data)):t.texImage2D(n.TEXTURE_2D,0,Ae,ae.width,ae.height,0,Ke,Fe,ae.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){tt&&ft&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,Ae,Ge[0].width,Ge[0].height,ae.depth);for(let ce=0,I=Ge.length;ce<I;ce++)Se=Ge[ce],_.format!==hn?Ke!==null?tt?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Se.width,Se.height,ae.depth,Ke,Se.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,Ae,Se.width,Se.height,ae.depth,0,Se.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Se.width,Se.height,ae.depth,Ke,Fe,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,Ae,Se.width,Se.height,ae.depth,0,Ke,Fe,Se.data)}else{tt&&ft&&t.texStorage2D(n.TEXTURE_2D,Xe,Ae,Ge[0].width,Ge[0].height);for(let ce=0,I=Ge.length;ce<I;ce++)Se=Ge[ce],_.format!==hn?Ke!==null?tt?t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,Se.width,Se.height,Ke,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,Ae,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Se.width,Se.height,Ke,Fe,Se.data):t.texImage2D(n.TEXTURE_2D,ce,Ae,Se.width,Se.height,0,Ke,Fe,Se.data)}else if(_.isDataArrayTexture)tt?(ft&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,Ae,ae.width,ae.height,ae.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Ke,Fe,ae.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ae,ae.width,ae.height,ae.depth,0,Ke,Fe,ae.data);else if(_.isData3DTexture)tt?(ft&&t.texStorage3D(n.TEXTURE_3D,Xe,Ae,ae.width,ae.height,ae.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Ke,Fe,ae.data)):t.texImage3D(n.TEXTURE_3D,0,Ae,ae.width,ae.height,ae.depth,0,Ke,Fe,ae.data);else if(_.isFramebufferTexture){if(ft)if(tt)t.texStorage2D(n.TEXTURE_2D,Xe,Ae,ae.width,ae.height);else{let ce=ae.width,I=ae.height;for(let me=0;me<Xe;me++)t.texImage2D(n.TEXTURE_2D,me,Ae,ce,I,0,Ke,Fe,null),ce>>=1,I>>=1}}else if(Ge.length>0&&je){tt&&ft&&t.texStorage2D(n.TEXTURE_2D,Xe,Ae,Ge[0].width,Ge[0].height);for(let ce=0,I=Ge.length;ce<I;ce++)Se=Ge[ce],tt?t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Ke,Fe,Se):t.texImage2D(n.TEXTURE_2D,ce,Ae,Ke,Fe,Se);_.generateMipmaps=!1}else tt?(ft&&t.texStorage2D(n.TEXTURE_2D,Xe,Ae,ae.width,ae.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ke,Fe,ae)):t.texImage2D(n.TEXTURE_2D,0,Ae,Ke,Fe,ae);w(_,je)&&y(j),pe.__version=ie.version,_.onUpdate&&_.onUpdate(_)}v.__version=_.version}function xe(v,_,U){if(_.image.length!==6)return;let j=re(v,_),ee=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,v.__webglTexture,n.TEXTURE0+U);let ie=i.get(ee);if(ee.version!==ie.__version||j===!0){t.activeTexture(n.TEXTURE0+U);let pe=nt.getPrimaries(nt.workingColorSpace),oe=_.colorSpace===en?null:nt.getPrimaries(_.colorSpace),be=_.colorSpace===en||pe===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Le=_.isCompressedTexture||_.image[0].isCompressedTexture,Ve=_.image[0]&&_.image[0].isDataTexture,ae=[];for(let ce=0;ce<6;ce++)!Le&&!Ve?ae[ce]=x(_.image[ce],!1,!0,s.maxCubemapSize):ae[ce]=Ve?_.image[ce].image:_.image[ce],ae[ce]=H(_,ae[ce]);let je=ae[0],Ke=p(je)||o,Fe=r.convert(_.format,_.colorSpace),Ae=r.convert(_.type),Se=T(_.internalFormat,Fe,Ae,_.colorSpace),Ge=o&&_.isVideoTexture!==!0,tt=ie.__version===void 0||j===!0,ft=N(_,je,Ke);q(n.TEXTURE_CUBE_MAP,_,Ke);let Xe;if(Le){Ge&&tt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ft,Se,je.width,je.height);for(let ce=0;ce<6;ce++){Xe=ae[ce].mipmaps;for(let I=0;I<Xe.length;I++){let me=Xe[I];_.format!==hn?Fe!==null?Ge?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I,0,0,me.width,me.height,Fe,me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I,Se,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I,0,0,me.width,me.height,Fe,Ae,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I,Se,me.width,me.height,0,Fe,Ae,me.data)}}}else{Xe=_.mipmaps,Ge&&tt&&(Xe.length>0&&ft++,t.texStorage2D(n.TEXTURE_CUBE_MAP,ft,Se,ae[0].width,ae[0].height));for(let ce=0;ce<6;ce++)if(Ve){Ge?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ae[ce].width,ae[ce].height,Fe,Ae,ae[ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Se,ae[ce].width,ae[ce].height,0,Fe,Ae,ae[ce].data);for(let I=0;I<Xe.length;I++){let ge=Xe[I].image[ce].image;Ge?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I+1,0,0,ge.width,ge.height,Fe,Ae,ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I+1,Se,ge.width,ge.height,0,Fe,Ae,ge.data)}}else{Ge?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Fe,Ae,ae[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Se,Fe,Ae,ae[ce]);for(let I=0;I<Xe.length;I++){let me=Xe[I];Ge?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I+1,0,0,Fe,Ae,me.image[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I+1,Se,Fe,Ae,me.image[ce])}}}w(_,Ke)&&y(n.TEXTURE_CUBE_MAP),ie.__version=ee.version,_.onUpdate&&_.onUpdate(_)}v.__version=_.version}function _e(v,_,U,j,ee,ie){let pe=r.convert(U.format,U.colorSpace),oe=r.convert(U.type),be=T(U.internalFormat,pe,oe,U.colorSpace);if(!i.get(_).__hasExternalTextures){let Ve=Math.max(1,_.width>>ie),ae=Math.max(1,_.height>>ie);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,ie,be,Ve,ae,_.depth,0,pe,oe,null):t.texImage2D(ee,ie,be,Ve,ae,0,pe,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,v),P(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,ee,i.get(U).__webglTexture,0,A(_)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,ee,i.get(U).__webglTexture,ie),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(v,_,U){if(n.bindRenderbuffer(n.RENDERBUFFER,v),_.depthBuffer&&!_.stencilBuffer){let j=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(U||P(_)){let ee=_.depthTexture;ee&&ee.isDepthTexture&&(ee.type===Vn?j=n.DEPTH_COMPONENT32F:ee.type===kn&&(j=n.DEPTH_COMPONENT24));let ie=A(_);P(_)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie,j,_.width,_.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,j,_.width,_.height)}else n.renderbufferStorage(n.RENDERBUFFER,j,_.width,_.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,v)}else if(_.depthBuffer&&_.stencilBuffer){let j=A(_);U&&P(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,j,n.DEPTH24_STENCIL8,_.width,_.height):P(_)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,j,n.DEPTH24_STENCIL8,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,v)}else{let j=_.isWebGLMultipleRenderTargets===!0?_.texture:[_.texture];for(let ee=0;ee<j.length;ee++){let ie=j[ee],pe=r.convert(ie.format,ie.colorSpace),oe=r.convert(ie.type),be=T(ie.internalFormat,pe,oe,ie.colorSpace),Le=A(_);U&&P(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,be,_.width,_.height):P(_)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le,be,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,be,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(v,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,v),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(_.depthTexture).__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),$(_.depthTexture,0);let j=i.get(_.depthTexture).__webglTexture,ee=A(_);if(_.depthTexture.format===ri)P(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0);else if(_.depthTexture.format===Xi)P(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Me(v){let _=i.get(v),U=v.isWebGLCubeRenderTarget===!0;if(v.depthTexture&&!_.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");Ce(_.__webglFramebuffer,v)}else if(U){_.__webglDepthbuffer=[];for(let j=0;j<6;j++)t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[j]),_.__webglDepthbuffer[j]=n.createRenderbuffer(),Ee(_.__webglDepthbuffer[j],v,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer=n.createRenderbuffer(),Ee(_.__webglDepthbuffer,v,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pe(v,_,U){let j=i.get(v);_!==void 0&&_e(j.__webglFramebuffer,v,v.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&Me(v)}function C(v){let _=v.texture,U=i.get(v),j=i.get(_);v.addEventListener("dispose",z),v.isWebGLMultipleRenderTargets!==!0&&(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=_.version,a.memory.textures++);let ee=v.isWebGLCubeRenderTarget===!0,ie=v.isWebGLMultipleRenderTargets===!0,pe=p(v)||o;if(ee){U.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(o&&_.mipmaps&&_.mipmaps.length>0){U.__webglFramebuffer[oe]=[];for(let be=0;be<_.mipmaps.length;be++)U.__webglFramebuffer[oe][be]=n.createFramebuffer()}else U.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(o&&_.mipmaps&&_.mipmaps.length>0){U.__webglFramebuffer=[];for(let oe=0;oe<_.mipmaps.length;oe++)U.__webglFramebuffer[oe]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(ie)if(s.drawBuffers){let oe=v.texture;for(let be=0,Le=oe.length;be<Le;be++){let Ve=i.get(oe[be]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&v.samples>0&&P(v)===!1){let oe=ie?_:[_];U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let be=0;be<oe.length;be++){let Le=oe[be];U.__webglColorRenderbuffer[be]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[be]);let Ve=r.convert(Le.format,Le.colorSpace),ae=r.convert(Le.type),je=T(Le.internalFormat,Ve,ae,Le.colorSpace,v.isXRRenderTarget===!0),Ke=A(v);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke,je,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,U.__webglColorRenderbuffer[be])}n.bindRenderbuffer(n.RENDERBUFFER,null),v.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),Ee(U.__webglDepthRenderbuffer,v,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ee){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),q(n.TEXTURE_CUBE_MAP,_,pe);for(let oe=0;oe<6;oe++)if(o&&_.mipmaps&&_.mipmaps.length>0)for(let be=0;be<_.mipmaps.length;be++)_e(U.__webglFramebuffer[oe][be],v,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be);else _e(U.__webglFramebuffer[oe],v,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);w(_,pe)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ie){let oe=v.texture;for(let be=0,Le=oe.length;be<Le;be++){let Ve=oe[be],ae=i.get(Ve);t.bindTexture(n.TEXTURE_2D,ae.__webglTexture),q(n.TEXTURE_2D,Ve,pe),_e(U.__webglFramebuffer,v,Ve,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,0),w(Ve,pe)&&y(n.TEXTURE_2D)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(o?oe=v.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(oe,j.__webglTexture),q(oe,_,pe),o&&_.mipmaps&&_.mipmaps.length>0)for(let be=0;be<_.mipmaps.length;be++)_e(U.__webglFramebuffer[be],v,_,n.COLOR_ATTACHMENT0,oe,be);else _e(U.__webglFramebuffer,v,_,n.COLOR_ATTACHMENT0,oe,0);w(_,pe)&&y(oe),t.unbindTexture()}v.depthBuffer&&Me(v)}function le(v){let _=p(v)||o,U=v.isWebGLMultipleRenderTargets===!0?v.texture:[v.texture];for(let j=0,ee=U.length;j<ee;j++){let ie=U[j];if(w(ie,_)){let pe=v.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,oe=i.get(ie).__webglTexture;t.bindTexture(pe,oe),y(pe),t.unbindTexture()}}}function K(v){if(o&&v.samples>0&&P(v)===!1){let _=v.isWebGLMultipleRenderTargets?v.texture:[v.texture],U=v.width,j=v.height,ee=n.COLOR_BUFFER_BIT,ie=[],pe=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=i.get(v),be=v.isWebGLMultipleRenderTargets===!0;if(be)for(let Le=0;Le<_.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let Le=0;Le<_.length;Le++){ie.push(n.COLOR_ATTACHMENT0+Le),v.depthBuffer&&ie.push(pe);let Ve=oe.__ignoreDepthValues!==void 0?oe.__ignoreDepthValues:!1;if(Ve===!1&&(v.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),v.stencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),be&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,oe.__webglColorRenderbuffer[Le]),Ve===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[pe]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[pe])),be){let ae=i.get(_[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,U,j,0,0,U,j,ee,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ie)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),be)for(let Le=0;Le<_.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,oe.__webglColorRenderbuffer[Le]);let Ve=i.get(_[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,Ve,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}}function A(v){return Math.min(s.maxSamples,v.samples)}function P(v){let _=i.get(v);return o&&v.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function V(v){let _=a.render.frame;h.get(v)!==_&&(h.set(v,_),v.update())}function H(v,_){let U=v.colorSpace,j=v.format,ee=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||v.format===ho||U!==Pn&&U!==en&&(nt.getTransfer(U)===ot?o===!1?e.has("EXT_sRGB")===!0&&j===hn?(v.format=ho,v.minFilter=Qt,v.generateMipmaps=!1):_=Ar.sRGBToLinear(_):(j!==hn||ee!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),_}this.allocateTextureUnit=L,this.resetTextureUnits=ne,this.setTexture2D=$,this.setTexture2DArray=Q,this.setTexture3D=J,this.setTextureCube=Z,this.rebindTextures=Pe,this.setupRenderTarget=C,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=P}function S0(n,e,t){let i=t.isWebGL2;function s(r,a=en){let o,l=nt.getTransfer(a);if(r===Wn)return n.UNSIGNED_BYTE;if(r===dh)return n.UNSIGNED_SHORT_4_4_4_4;if(r===fh)return n.UNSIGNED_SHORT_5_5_5_1;if(r===md)return n.BYTE;if(r===gd)return n.SHORT;if(r===Qo)return n.UNSIGNED_SHORT;if(r===uh)return n.INT;if(r===kn)return n.UNSIGNED_INT;if(r===Vn)return n.FLOAT;if(r===_s)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===_d)return n.ALPHA;if(r===hn)return n.RGBA;if(r===xd)return n.LUMINANCE;if(r===yd)return n.LUMINANCE_ALPHA;if(r===ri)return n.DEPTH_COMPONENT;if(r===Xi)return n.DEPTH_STENCIL;if(r===ho)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===vd)return n.RED;if(r===ph)return n.RED_INTEGER;if(r===bd)return n.RG;if(r===mh)return n.RG_INTEGER;if(r===gh)return n.RGBA_INTEGER;if(r===Sa||r===Ea||r===wa||r===Ta)if(l===ot)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Sa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ea)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===wa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ta)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Sa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ea)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===wa)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ta)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ul||r===Ol||r===Fl||r===Bl)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Ul)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ol)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Fl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Bl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===_h)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===zl||r===kl)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===zl)return l===ot?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===kl)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Vl||r===Hl||r===Gl||r===Wl||r===$l||r===Xl||r===ql||r===Zl||r===Yl||r===Kl||r===Jl||r===jl||r===Ql||r===ec)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Vl)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Hl)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Gl)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Wl)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===$l)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Xl)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ql)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Zl)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Yl)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Kl)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Jl)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===jl)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ql)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ec)return l===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Aa||r===tc||r===nc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Aa)return l===ot?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===tc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===nc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Md||r===ic||r===sc||r===rc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Aa)return o.COMPRESSED_RED_RGTC1_EXT;if(r===ic)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===sc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===rc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===si?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var To=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},zi=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},E0={type:"move"},ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),u=this._getHandJoint(c,x);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(E0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new zi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ao=class extends Xn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,m=null,g=null,x=t.getContextAttributes(),p=null,u=null,w=[],y=[],T=new fe,N=null,R=new Ft;R.layers.enable(1),R.viewport=new At;let E=new Ft;E.layers.enable(2),E.viewport=new At;let z=[R,E],b=new To;b.layers.enable(1),b.layers.enable(2);let M=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let re=w[q];return re===void 0&&(re=new ds,w[q]=re),re.getTargetRaySpace()},this.getControllerGrip=function(q){let re=w[q];return re===void 0&&(re=new ds,w[q]=re),re.getGripSpace()},this.getHand=function(q){let re=w[q];return re===void 0&&(re=new ds,w[q]=re),re.getHandSpace()};function Y(q){let re=y.indexOf(q.inputSource);if(re===-1)return;let de=w[re];de!==void 0&&(de.update(q.inputSource,q.frame,c||a),de.dispatchEvent({type:q.type,data:q.inputSource}))}function ne(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",ne),s.removeEventListener("inputsourceschange",L);for(let q=0;q<w.length;q++){let re=y[q];re!==null&&(y[q]=null,w[q].disconnect(re))}M=null,B=null,e.setRenderTarget(p),m=null,f=null,d=null,s=null,u=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(N),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",ne),s.addEventListener("inputsourceschange",L),x.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(T),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let re={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),u=new Ln(m.framebufferWidth,m.framebufferHeight,{format:hn,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let re=null,de=null,xe=null;x.depth&&(xe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=x.stencil?Xi:ri,de=x.stencil?si:kn);let _e={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(_e),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),u=new Ln(f.textureWidth,f.textureHeight,{format:hn,type:Wn,depthTexture:new Br(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Ee=e.properties.get(u);Ee.__ignoreDepthValues=f.ignoreDepthValues}u.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ue.setContext(s),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function L(q){for(let re=0;re<q.removed.length;re++){let de=q.removed[re],xe=y.indexOf(de);xe>=0&&(y[xe]=null,w[xe].disconnect(de))}for(let re=0;re<q.added.length;re++){let de=q.added[re],xe=y.indexOf(de);if(xe===-1){for(let Ee=0;Ee<w.length;Ee++)if(Ee>=y.length){y.push(de),xe=Ee;break}else if(y[Ee]===null){y[Ee]=de,xe=Ee;break}if(xe===-1)break}let _e=w[xe];_e&&_e.connect(de)}}let k=new D,$=new D;function Q(q,re,de){k.setFromMatrixPosition(re.matrixWorld),$.setFromMatrixPosition(de.matrixWorld);let xe=k.distanceTo($),_e=re.projectionMatrix.elements,Ee=de.projectionMatrix.elements,Ce=_e[14]/(_e[10]-1),Me=_e[14]/(_e[10]+1),Pe=(_e[9]+1)/_e[5],C=(_e[9]-1)/_e[5],le=(_e[8]-1)/_e[0],K=(Ee[8]+1)/Ee[0],A=Ce*le,P=Ce*K,V=xe/(-le+K),H=V*-le;re.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(H),q.translateZ(V),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert();let v=Ce+V,_=Me+V,U=A-H,j=P+(xe-H),ee=Pe*Me/_*v,ie=C*Me/_*v;q.projectionMatrix.makePerspective(U,j,ee,ie,v,_),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}function J(q,re){re===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(re.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;b.near=E.near=R.near=q.near,b.far=E.far=R.far=q.far,(M!==b.near||B!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),M=b.near,B=b.far);let re=q.parent,de=b.cameras;J(b,re);for(let xe=0;xe<de.length;xe++)J(de[xe],re);de.length===2?Q(b,R,E):b.projectionMatrix.copy(R.projectionMatrix),Z(q,b,re)};function Z(q,re,de){de===null?q.matrix.copy(re.matrixWorld):(q.matrix.copy(de.matrixWorld),q.matrix.invert(),q.matrix.multiply(re.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(re.projectionMatrix),q.projectionMatrixInverse.copy(re.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=uo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)};let te=null;function se(q,re){if(h=re.getViewerPose(c||a),g=re,h!==null){let de=h.views;m!==null&&(e.setRenderTargetFramebuffer(u,m.framebuffer),e.setRenderTarget(u));let xe=!1;de.length!==b.cameras.length&&(b.cameras.length=0,xe=!0);for(let _e=0;_e<de.length;_e++){let Ee=de[_e],Ce=null;if(m!==null)Ce=m.getViewport(Ee);else{let Pe=d.getViewSubImage(f,Ee);Ce=Pe.viewport,_e===0&&(e.setRenderTargetTextures(u,Pe.colorTexture,f.ignoreDepthValues?void 0:Pe.depthStencilTexture),e.setRenderTarget(u))}let Me=z[_e];Me===void 0&&(Me=new Ft,Me.layers.enable(_e),Me.viewport=new At,z[_e]=Me),Me.matrix.fromArray(Ee.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(Ee.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),_e===0&&(b.matrix.copy(Me.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),xe===!0&&b.cameras.push(Me)}}for(let de=0;de<w.length;de++){let xe=y[de],_e=w[de];xe!==null&&_e!==void 0&&_e.update(xe,re,c||a)}te&&te(q,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),g=null}let ue=new wh;ue.setAnimationLoop(se),this.setAnimationLoop=function(q){te=q},this.dispose=function(){}}};function w0(n,e){function t(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function i(p,u){u.color.getRGB(p.fogColor.value,Eh(n)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,w,y,T){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(p,u):u.isMeshToonMaterial?(r(p,u),d(p,u)):u.isMeshPhongMaterial?(r(p,u),h(p,u)):u.isMeshStandardMaterial?(r(p,u),f(p,u),u.isMeshPhysicalMaterial&&m(p,u,T)):u.isMeshMatcapMaterial?(r(p,u),g(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),x(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(a(p,u),u.isLineDashedMaterial&&o(p,u)):u.isPointsMaterial?l(p,u,w,y):u.isSpriteMaterial?c(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,t(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===Gt&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,t(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===Gt&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,t(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,t(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let w=e.get(u).envMap;if(w&&(p.envMap.value=w,p.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap){p.lightMap.value=u.lightMap;let y=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=u.lightMapIntensity*y,t(u.lightMap,p.lightMapTransform)}u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,p.aoMapTransform))}function a(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform))}function o(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,w,y){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*w,p.scale.value=y*.5,u.map&&(p.map.value=u.map,t(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function d(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function f(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,p.roughnessMapTransform)),e.get(u).envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,w){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Gt&&p.clearcoatNormalScale.value.negate())),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,u){u.matcap&&(p.matcap.value=u.matcap)}function x(p,u){let w=e.get(u).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function T0(n,e,t,i){let s={},r={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(w,y){let T=y.program;i.uniformBlockBinding(w,T)}function c(w,y){let T=s[w.id];T===void 0&&(g(w),T=h(w),s[w.id]=T,w.addEventListener("dispose",p));let N=y.program;i.updateUBOMapping(w,N);let R=e.render.frame;r[w.id]!==R&&(f(w),r[w.id]=R)}function h(w){let y=d();w.__bindingPointIndex=y;let T=n.createBuffer(),N=w.__size,R=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,N,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,T),T}function d(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let y=s[w.id],T=w.uniforms,N=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let R=0,E=T.length;R<E;R++){let z=Array.isArray(T[R])?T[R]:[T[R]];for(let b=0,M=z.length;b<M;b++){let B=z[b];if(m(B,R,b,N)===!0){let Y=B.__offset,ne=Array.isArray(B.value)?B.value:[B.value],L=0;for(let k=0;k<ne.length;k++){let $=ne[k],Q=x($);typeof $=="number"||typeof $=="boolean"?(B.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,Y+L,B.__data)):$.isMatrix3?(B.__data[0]=$.elements[0],B.__data[1]=$.elements[1],B.__data[2]=$.elements[2],B.__data[3]=0,B.__data[4]=$.elements[3],B.__data[5]=$.elements[4],B.__data[6]=$.elements[5],B.__data[7]=0,B.__data[8]=$.elements[6],B.__data[9]=$.elements[7],B.__data[10]=$.elements[8],B.__data[11]=0):($.toArray(B.__data,L),L+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Y,B.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(w,y,T,N){let R=w.value,E=y+"_"+T;if(N[E]===void 0)return typeof R=="number"||typeof R=="boolean"?N[E]=R:N[E]=R.clone(),!0;{let z=N[E];if(typeof R=="number"||typeof R=="boolean"){if(z!==R)return N[E]=R,!0}else if(z.equals(R)===!1)return z.copy(R),!0}return!1}function g(w){let y=w.uniforms,T=0,N=16;for(let E=0,z=y.length;E<z;E++){let b=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,B=b.length;M<B;M++){let Y=b[M],ne=Array.isArray(Y.value)?Y.value:[Y.value];for(let L=0,k=ne.length;L<k;L++){let $=ne[L],Q=x($),J=T%N;J!==0&&N-J<Q.boundary&&(T+=N-J),Y.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=T,T+=Q.storage}}}let R=T%N;return R>0&&(T+=N-R),w.__size=T,w.__cache={},this}function x(w){let y={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(y.boundary=4,y.storage=4):w.isVector2?(y.boundary=8,y.storage=8):w.isVector3||w.isColor?(y.boundary=16,y.storage=12):w.isVector4?(y.boundary=16,y.storage=16):w.isMatrix3?(y.boundary=48,y.storage=48):w.isMatrix4?(y.boundary=64,y.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),y}function p(w){let y=w.target;y.removeEventListener("dispose",p);let T=a.indexOf(y.__bindingPointIndex);a.splice(T,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function u(){for(let w in s)n.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:u}}var Ms=class{constructor(e={}){let{canvas:t=Nd(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=a;let m=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,u=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=yt,this._useLegacyLights=!1,this.toneMapping=Gn,this.toneMappingExposure=1;let y=this,T=!1,N=0,R=0,E=null,z=-1,b=null,M=new At,B=new At,Y=null,ne=new Be(0),L=0,k=t.width,$=t.height,Q=1,J=null,Z=null,te=new At(0,0,k,$),se=new At(0,0,k,$),ue=!1,q=new vs,re=!1,de=!1,xe=null,_e=new lt,Ee=new fe,Ce=new D,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Pe(){return E===null?Q:1}let C=i;function le(S,F){for(let W=0;W<S.length;W++){let X=S[W],G=t.getContext(X,F);if(G!==null)return G}return null}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Jo}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",I,!1),t.addEventListener("webglcontextcreationerror",me,!1),C===null){let F=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&F.shift(),C=le(F,S),C===null)throw le(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&C instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),C.getShaderPrecisionFormat===void 0&&(C.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let K,A,P,V,H,v,_,U,j,ee,ie,pe,oe,be,Le,Ve,ae,je,Ke,Fe,Ae,Se,Ge,tt;function ft(){K=new $m(C),A=new zm(C,K,e),K.init(A),Se=new S0(C,K,A),P=new b0(C,K,A),V=new Zm(C),H=new c0,v=new M0(C,K,P,H,A,Se,V),_=new Vm(y),U=new Wm(y),j=new tf(C,A),Ge=new Fm(C,K,j,A),ee=new Xm(C,j,V,Ge),ie=new jm(C,ee,j,V),Ke=new Jm(C,A,v),Ve=new km(H),pe=new l0(y,_,U,K,A,Ge,Ve),oe=new w0(y,H),be=new u0,Le=new _0(K,A),je=new Om(y,_,U,P,ie,f,l),ae=new v0(y,ie,A),tt=new T0(C,V,A,P),Fe=new Bm(C,K,V,A),Ae=new qm(C,K,V,A),V.programs=pe.programs,y.capabilities=A,y.extensions=K,y.properties=H,y.renderLists=be,y.shadowMap=ae,y.state=P,y.info=V}ft();let Xe=new Ao(y,C);this.xr=Xe,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let S=K.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=K.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(S){S!==void 0&&(Q=S,this.setSize(k,$,!1))},this.getSize=function(S){return S.set(k,$)},this.setSize=function(S,F,W=!0){if(Xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=S,$=F,t.width=Math.floor(S*Q),t.height=Math.floor(F*Q),W===!0&&(t.style.width=S+"px",t.style.height=F+"px"),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(k*Q,$*Q).floor()},this.setDrawingBufferSize=function(S,F,W){k=S,$=F,Q=W,t.width=Math.floor(S*W),t.height=Math.floor(F*W),this.setViewport(0,0,S,F)},this.getCurrentViewport=function(S){return S.copy(M)},this.getViewport=function(S){return S.copy(te)},this.setViewport=function(S,F,W,X){S.isVector4?te.set(S.x,S.y,S.z,S.w):te.set(S,F,W,X),P.viewport(M.copy(te).multiplyScalar(Q).floor())},this.getScissor=function(S){return S.copy(se)},this.setScissor=function(S,F,W,X){S.isVector4?se.set(S.x,S.y,S.z,S.w):se.set(S,F,W,X),P.scissor(B.copy(se).multiplyScalar(Q).floor())},this.getScissorTest=function(){return ue},this.setScissorTest=function(S){P.setScissorTest(ue=S)},this.setOpaqueSort=function(S){J=S},this.setTransparentSort=function(S){Z=S},this.getClearColor=function(S){return S.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor.apply(je,arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha.apply(je,arguments)},this.clear=function(S=!0,F=!0,W=!0){let X=0;if(S){let G=!1;if(E!==null){let ye=E.texture.format;G=ye===gh||ye===mh||ye===ph}if(G){let ye=E.texture.type,we=ye===Wn||ye===kn||ye===Qo||ye===si||ye===dh||ye===fh,Ne=je.getClearColor(),Oe=je.getClearAlpha(),$e=Ne.r,ze=Ne.g,He=Ne.b;we?(m[0]=$e,m[1]=ze,m[2]=He,m[3]=Oe,C.clearBufferuiv(C.COLOR,0,m)):(g[0]=$e,g[1]=ze,g[2]=He,g[3]=Oe,C.clearBufferiv(C.COLOR,0,g))}else X|=C.COLOR_BUFFER_BIT}F&&(X|=C.DEPTH_BUFFER_BIT),W&&(X|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",I,!1),t.removeEventListener("webglcontextcreationerror",me,!1),be.dispose(),Le.dispose(),H.dispose(),_.dispose(),U.dispose(),ie.dispose(),Ge.dispose(),tt.dispose(),pe.dispose(),Xe.dispose(),Xe.removeEventListener("sessionstart",Dt),Xe.removeEventListener("sessionend",at),xe&&(xe.dispose(),xe=null),Nt.stop()};function ce(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function I(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let S=V.autoReset,F=ae.enabled,W=ae.autoUpdate,X=ae.needsUpdate,G=ae.type;ft(),V.autoReset=S,ae.enabled=F,ae.autoUpdate=W,ae.needsUpdate=X,ae.type=G}function me(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ge(S){let F=S.target;F.removeEventListener("dispose",ge),Ue(F)}function Ue(S){Ie(S),H.remove(S)}function Ie(S){let F=H.get(S).programs;F!==void 0&&(F.forEach(function(W){pe.releaseProgram(W)}),S.isShaderMaterial&&pe.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,W,X,G,ye){F===null&&(F=Me);let we=G.isMesh&&G.matrixWorld.determinant()<0,Ne=wu(S,F,W,X,G);P.setMaterial(X,we);let Oe=W.index,$e=1;if(X.wireframe===!0){if(Oe=ee.getWireframeAttribute(W),Oe===void 0)return;$e=2}let ze=W.drawRange,He=W.attributes.position,gt=ze.start*$e,Xt=(ze.start+ze.count)*$e;ye!==null&&(gt=Math.max(gt,ye.start*$e),Xt=Math.min(Xt,(ye.start+ye.count)*$e)),Oe!==null?(gt=Math.max(gt,0),Xt=Math.min(Xt,Oe.count)):He!=null&&(gt=Math.max(gt,0),Xt=Math.min(Xt,He.count));let Et=Xt-gt;if(Et<0||Et===1/0)return;Ge.setup(G,X,Ne,W,Oe);let bn,ht=Fe;if(Oe!==null&&(bn=j.get(Oe),ht=Ae,ht.setIndex(bn)),G.isMesh)X.wireframe===!0?(P.setLineWidth(X.wireframeLinewidth*Pe()),ht.setMode(C.LINES)):ht.setMode(C.TRIANGLES);else if(G.isLine){let qe=X.linewidth;qe===void 0&&(qe=1),P.setLineWidth(qe*Pe()),G.isLineSegments?ht.setMode(C.LINES):G.isLineLoop?ht.setMode(C.LINE_LOOP):ht.setMode(C.LINE_STRIP)}else G.isPoints?ht.setMode(C.POINTS):G.isSprite&&ht.setMode(C.TRIANGLES);if(G.isBatchedMesh)ht.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)ht.renderInstances(gt,Et,G.count);else if(W.isInstancedBufferGeometry){let qe=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,pa=Math.min(W.instanceCount,qe);ht.renderInstances(gt,Et,pa)}else ht.render(gt,Et)};function st(S,F,W){S.transparent===!0&&S.side===ln&&S.forceSinglePass===!1?(S.side=Gt,S.needsUpdate=!0,ks(S,F,W),S.side=$n,S.needsUpdate=!0,ks(S,F,W),S.side=ln):ks(S,F,W)}this.compile=function(S,F,W=null){W===null&&(W=S),p=Le.get(W),p.init(),w.push(p),W.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),S!==W&&S.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights(y._useLegacyLights);let X=new Set;return S.traverse(function(G){let ye=G.material;if(ye)if(Array.isArray(ye))for(let we=0;we<ye.length;we++){let Ne=ye[we];st(Ne,W,G),X.add(Ne)}else st(ye,W,G),X.add(ye)}),w.pop(),p=null,X},this.compileAsync=function(S,F,W=null){let X=this.compile(S,F,W);return new Promise(G=>{function ye(){if(X.forEach(function(we){H.get(we).currentProgram.isReady()&&X.delete(we)}),X.size===0){G(S);return}setTimeout(ye,10)}K.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let rt=null;function St(S){rt&&rt(S)}function Dt(){Nt.stop()}function at(){Nt.start()}let Nt=new wh;Nt.setAnimationLoop(St),typeof self<"u"&&Nt.setContext(self),this.setAnimationLoop=function(S){rt=S,Xe.setAnimationLoop(S),S===null?Nt.stop():Nt.start()},Xe.addEventListener("sessionstart",Dt),Xe.addEventListener("sessionend",at),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Xe.enabled===!0&&Xe.isPresenting===!0&&(Xe.cameraAutoUpdate===!0&&Xe.updateCamera(F),F=Xe.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,F,E),p=Le.get(S,w.length),p.init(),w.push(p),_e.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),q.setFromProjectionMatrix(_e),de=this.localClippingEnabled,re=Ve.init(this.clippingPlanes,de),x=be.get(S,u.length),x.init(),u.push(x),_n(S,F,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(J,Z),this.info.render.frame++,re===!0&&Ve.beginShadows();let W=p.state.shadowsArray;if(ae.render(W,S,F),re===!0&&Ve.endShadows(),this.info.autoReset===!0&&this.info.reset(),je.render(x,S),p.setupLights(y._useLegacyLights),F.isArrayCamera){let X=F.cameras;for(let G=0,ye=X.length;G<ye;G++){let we=X[G];xl(x,S,we,we.viewport)}}else xl(x,S,F);E!==null&&(v.updateMultisampleRenderTarget(E),v.updateRenderTargetMipmap(E)),S.isScene===!0&&S.onAfterRender(y,S,F),Ge.resetDefaultState(),z=-1,b=null,w.pop(),w.length>0?p=w[w.length-1]:p=null,u.pop(),u.length>0?x=u[u.length-1]:x=null};function _n(S,F,W,X){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||q.intersectsSprite(S)){X&&Ce.setFromMatrixPosition(S.matrixWorld).applyMatrix4(_e);let we=ie.update(S),Ne=S.material;Ne.visible&&x.push(S,we,Ne,W,Ce.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||q.intersectsObject(S))){let we=ie.update(S),Ne=S.material;if(X&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ce.copy(S.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ce.copy(we.boundingSphere.center)),Ce.applyMatrix4(S.matrixWorld).applyMatrix4(_e)),Array.isArray(Ne)){let Oe=we.groups;for(let $e=0,ze=Oe.length;$e<ze;$e++){let He=Oe[$e],gt=Ne[He.materialIndex];gt&&gt.visible&&x.push(S,we,gt,W,Ce.z,He)}}else Ne.visible&&x.push(S,we,Ne,W,Ce.z,null)}}let ye=S.children;for(let we=0,Ne=ye.length;we<Ne;we++)_n(ye[we],F,W,X)}function xl(S,F,W,X){let G=S.opaque,ye=S.transmissive,we=S.transparent;p.setupLightsView(W),re===!0&&Ve.setGlobalState(y.clippingPlanes,W),ye.length>0&&Eu(G,ye,F,W),X&&P.viewport(M.copy(X)),G.length>0&&zs(G,F,W),ye.length>0&&zs(ye,F,W),we.length>0&&zs(we,F,W),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function Eu(S,F,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;let ye=A.isWebGL2;xe===null&&(xe=new Ln(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")?_s:Wn,minFilter:gs,samples:ye?4:0})),y.getDrawingBufferSize(Ee),ye?xe.setSize(Ee.x,Ee.y):xe.setSize(fo(Ee.x),fo(Ee.y));let we=y.getRenderTarget();y.setRenderTarget(xe),y.getClearColor(ne),L=y.getClearAlpha(),L<1&&y.setClearColor(16777215,.5),y.clear();let Ne=y.toneMapping;y.toneMapping=Gn,zs(S,W,X),v.updateMultisampleRenderTarget(xe),v.updateRenderTargetMipmap(xe);let Oe=!1;for(let $e=0,ze=F.length;$e<ze;$e++){let He=F[$e],gt=He.object,Xt=He.geometry,Et=He.material,bn=He.group;if(Et.side===ln&&gt.layers.test(X.layers)){let ht=Et.side;Et.side=Gt,Et.needsUpdate=!0,yl(gt,W,X,Xt,Et,bn),Et.side=ht,Et.needsUpdate=!0,Oe=!0}}Oe===!0&&(v.updateMultisampleRenderTarget(xe),v.updateRenderTargetMipmap(xe)),y.setRenderTarget(we),y.setClearColor(ne,L),y.toneMapping=Ne}function zs(S,F,W){let X=F.isScene===!0?F.overrideMaterial:null;for(let G=0,ye=S.length;G<ye;G++){let we=S[G],Ne=we.object,Oe=we.geometry,$e=X===null?we.material:X,ze=we.group;Ne.layers.test(W.layers)&&yl(Ne,F,W,Oe,$e,ze)}}function yl(S,F,W,X,G,ye){S.onBeforeRender(y,F,W,X,G,ye),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(y,F,W,X,S,ye),G.transparent===!0&&G.side===ln&&G.forceSinglePass===!1?(G.side=Gt,G.needsUpdate=!0,y.renderBufferDirect(W,F,X,G,S,ye),G.side=$n,G.needsUpdate=!0,y.renderBufferDirect(W,F,X,G,S,ye),G.side=ln):y.renderBufferDirect(W,F,X,G,S,ye),S.onAfterRender(y,F,W,X,G,ye)}function ks(S,F,W){F.isScene!==!0&&(F=Me);let X=H.get(S),G=p.state.lights,ye=p.state.shadowsArray,we=G.state.version,Ne=pe.getParameters(S,G.state,ye,F,W),Oe=pe.getProgramCacheKey(Ne),$e=X.programs;X.environment=S.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(S.isMeshStandardMaterial?U:_).get(S.envMap||X.environment),$e===void 0&&(S.addEventListener("dispose",ge),$e=new Map,X.programs=$e);let ze=$e.get(Oe);if(ze!==void 0){if(X.currentProgram===ze&&X.lightsStateVersion===we)return bl(S,Ne),ze}else Ne.uniforms=pe.getUniforms(S),S.onBuild(W,Ne,y),S.onBeforeCompile(Ne,y),ze=pe.acquireProgram(Ne,Oe),$e.set(Oe,ze),X.uniforms=Ne.uniforms;let He=X.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(He.clippingPlanes=Ve.uniform),bl(S,Ne),X.needsLights=Au(S),X.lightsStateVersion=we,X.needsLights&&(He.ambientLightColor.value=G.state.ambient,He.lightProbe.value=G.state.probe,He.directionalLights.value=G.state.directional,He.directionalLightShadows.value=G.state.directionalShadow,He.spotLights.value=G.state.spot,He.spotLightShadows.value=G.state.spotShadow,He.rectAreaLights.value=G.state.rectArea,He.ltc_1.value=G.state.rectAreaLTC1,He.ltc_2.value=G.state.rectAreaLTC2,He.pointLights.value=G.state.point,He.pointLightShadows.value=G.state.pointShadow,He.hemisphereLights.value=G.state.hemi,He.directionalShadowMap.value=G.state.directionalShadowMap,He.directionalShadowMatrix.value=G.state.directionalShadowMatrix,He.spotShadowMap.value=G.state.spotShadowMap,He.spotLightMatrix.value=G.state.spotLightMatrix,He.spotLightMap.value=G.state.spotLightMap,He.pointShadowMap.value=G.state.pointShadowMap,He.pointShadowMatrix.value=G.state.pointShadowMatrix),X.currentProgram=ze,X.uniformsList=null,ze}function vl(S){if(S.uniformsList===null){let F=S.currentProgram.getUniforms();S.uniformsList=Gi.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function bl(S,F){let W=H.get(S);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function wu(S,F,W,X,G){F.isScene!==!0&&(F=Me),v.resetTextureUnits();let ye=F.fog,we=X.isMeshStandardMaterial?F.environment:null,Ne=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Pn,Oe=(X.isMeshStandardMaterial?U:_).get(X.envMap||we),$e=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ze=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),He=!!W.morphAttributes.position,gt=!!W.morphAttributes.normal,Xt=!!W.morphAttributes.color,Et=Gn;X.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Et=y.toneMapping);let bn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ht=bn!==void 0?bn.length:0,qe=H.get(X),pa=p.state.lights;if(re===!0&&(de===!0||S!==b)){let Kt=S===b&&X.id===z;Ve.setState(X,S,Kt)}let pt=!1;X.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==pa.state.version||qe.outputColorSpace!==Ne||G.isBatchedMesh&&qe.batching===!1||!G.isBatchedMesh&&qe.batching===!0||G.isInstancedMesh&&qe.instancing===!1||!G.isInstancedMesh&&qe.instancing===!0||G.isSkinnedMesh&&qe.skinning===!1||!G.isSkinnedMesh&&qe.skinning===!0||G.isInstancedMesh&&qe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&qe.instancingColor===!1&&G.instanceColor!==null||qe.envMap!==Oe||X.fog===!0&&qe.fog!==ye||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Ve.numPlanes||qe.numIntersection!==Ve.numIntersection)||qe.vertexAlphas!==$e||qe.vertexTangents!==ze||qe.morphTargets!==He||qe.morphNormals!==gt||qe.morphColors!==Xt||qe.toneMapping!==Et||A.isWebGL2===!0&&qe.morphTargetsCount!==ht)&&(pt=!0):(pt=!0,qe.__version=X.version);let Yn=qe.currentProgram;pt===!0&&(Yn=ks(X,F,G));let Ml=!1,es=!1,ma=!1,Rt=Yn.getUniforms(),Kn=qe.uniforms;if(P.useProgram(Yn.program)&&(Ml=!0,es=!0,ma=!0),X.id!==z&&(z=X.id,es=!0),Ml||b!==S){Rt.setValue(C,"projectionMatrix",S.projectionMatrix),Rt.setValue(C,"viewMatrix",S.matrixWorldInverse);let Kt=Rt.map.cameraPosition;Kt!==void 0&&Kt.setValue(C,Ce.setFromMatrixPosition(S.matrixWorld)),A.logarithmicDepthBuffer&&Rt.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Rt.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,es=!0,ma=!0)}if(G.isSkinnedMesh){Rt.setOptional(C,G,"bindMatrix"),Rt.setOptional(C,G,"bindMatrixInverse");let Kt=G.skeleton;Kt&&(A.floatVertexTextures?(Kt.boneTexture===null&&Kt.computeBoneTexture(),Rt.setValue(C,"boneTexture",Kt.boneTexture,v)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}G.isBatchedMesh&&(Rt.setOptional(C,G,"batchingTexture"),Rt.setValue(C,"batchingTexture",G._matricesTexture,v));let ga=W.morphAttributes;if((ga.position!==void 0||ga.normal!==void 0||ga.color!==void 0&&A.isWebGL2===!0)&&Ke.update(G,W,Yn),(es||qe.receiveShadow!==G.receiveShadow)&&(qe.receiveShadow=G.receiveShadow,Rt.setValue(C,"receiveShadow",G.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Kn.envMap.value=Oe,Kn.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),es&&(Rt.setValue(C,"toneMappingExposure",y.toneMappingExposure),qe.needsLights&&Tu(Kn,ma),ye&&X.fog===!0&&oe.refreshFogUniforms(Kn,ye),oe.refreshMaterialUniforms(Kn,X,Q,$,xe),Gi.upload(C,vl(qe),Kn,v)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Gi.upload(C,vl(qe),Kn,v),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Rt.setValue(C,"center",G.center),Rt.setValue(C,"modelViewMatrix",G.modelViewMatrix),Rt.setValue(C,"normalMatrix",G.normalMatrix),Rt.setValue(C,"modelMatrix",G.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Kt=X.uniformsGroups;for(let _a=0,Ru=Kt.length;_a<Ru;_a++)if(A.isWebGL2){let Sl=Kt[_a];tt.update(Sl,Yn),tt.bind(Sl,Yn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Yn}function Tu(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function Au(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(S,F,W){H.get(S.texture).__webglTexture=F,H.get(S.depthTexture).__webglTexture=W;let X=H.get(S);X.__hasExternalTextures=!0,X.__hasExternalTextures&&(X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||K.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,F){let W=H.get(S);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(S,F=0,W=0){E=S,N=F,R=W;let X=!0,G=null,ye=!1,we=!1;if(S){let Oe=H.get(S);Oe.__useDefaultFramebuffer!==void 0?(P.bindFramebuffer(C.FRAMEBUFFER,null),X=!1):Oe.__webglFramebuffer===void 0?v.setupRenderTarget(S):Oe.__hasExternalTextures&&v.rebindTextures(S,H.get(S.texture).__webglTexture,H.get(S.depthTexture).__webglTexture);let $e=S.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(we=!0);let ze=H.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ze[F])?G=ze[F][W]:G=ze[F],ye=!0):A.isWebGL2&&S.samples>0&&v.useMultisampledRTT(S)===!1?G=H.get(S).__webglMultisampledFramebuffer:Array.isArray(ze)?G=ze[W]:G=ze,M.copy(S.viewport),B.copy(S.scissor),Y=S.scissorTest}else M.copy(te).multiplyScalar(Q).floor(),B.copy(se).multiplyScalar(Q).floor(),Y=ue;if(P.bindFramebuffer(C.FRAMEBUFFER,G)&&A.drawBuffers&&X&&P.drawBuffers(S,G),P.viewport(M),P.scissor(B),P.setScissorTest(Y),ye){let Oe=H.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+F,Oe.__webglTexture,W)}else if(we){let Oe=H.get(S.texture),$e=F||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Oe.__webglTexture,W||0,$e)}z=-1},this.readRenderTargetPixels=function(S,F,W,X,G,ye,we){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=H.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&we!==void 0&&(Ne=Ne[we]),Ne){P.bindFramebuffer(C.FRAMEBUFFER,Ne);try{let Oe=S.texture,$e=Oe.format,ze=Oe.type;if($e!==hn&&Se.convert($e)!==C.getParameter(C.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let He=ze===_s&&(K.has("EXT_color_buffer_half_float")||A.isWebGL2&&K.has("EXT_color_buffer_float"));if(ze!==Wn&&Se.convert(ze)!==C.getParameter(C.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ze===Vn&&(A.isWebGL2||K.has("OES_texture_float")||K.has("WEBGL_color_buffer_float")))&&!He){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-X&&W>=0&&W<=S.height-G&&C.readPixels(F,W,X,G,Se.convert($e),Se.convert(ze),ye)}finally{let Oe=E!==null?H.get(E).__webglFramebuffer:null;P.bindFramebuffer(C.FRAMEBUFFER,Oe)}}},this.copyFramebufferToTexture=function(S,F,W=0){let X=Math.pow(2,-W),G=Math.floor(F.image.width*X),ye=Math.floor(F.image.height*X);v.setTexture2D(F,0),C.copyTexSubImage2D(C.TEXTURE_2D,W,0,0,S.x,S.y,G,ye),P.unbindTexture()},this.copyTextureToTexture=function(S,F,W,X=0){let G=F.image.width,ye=F.image.height,we=Se.convert(W.format),Ne=Se.convert(W.type);v.setTexture2D(W,0),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,W.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,W.unpackAlignment),F.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,X,S.x,S.y,G,ye,we,Ne,F.image.data):F.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,X,S.x,S.y,F.mipmaps[0].width,F.mipmaps[0].height,we,F.mipmaps[0].data):C.texSubImage2D(C.TEXTURE_2D,X,S.x,S.y,we,Ne,F.image),X===0&&W.generateMipmaps&&C.generateMipmap(C.TEXTURE_2D),P.unbindTexture()},this.copyTextureToTexture3D=function(S,F,W,X,G=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ye=S.max.x-S.min.x+1,we=S.max.y-S.min.y+1,Ne=S.max.z-S.min.z+1,Oe=Se.convert(X.format),$e=Se.convert(X.type),ze;if(X.isData3DTexture)v.setTexture3D(X,0),ze=C.TEXTURE_3D;else if(X.isDataArrayTexture||X.isCompressedArrayTexture)v.setTexture2DArray(X,0),ze=C.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,X.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,X.unpackAlignment);let He=C.getParameter(C.UNPACK_ROW_LENGTH),gt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Xt=C.getParameter(C.UNPACK_SKIP_PIXELS),Et=C.getParameter(C.UNPACK_SKIP_ROWS),bn=C.getParameter(C.UNPACK_SKIP_IMAGES),ht=W.isCompressedTexture?W.mipmaps[G]:W.image;C.pixelStorei(C.UNPACK_ROW_LENGTH,ht.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ht.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,S.min.x),C.pixelStorei(C.UNPACK_SKIP_ROWS,S.min.y),C.pixelStorei(C.UNPACK_SKIP_IMAGES,S.min.z),W.isDataTexture||W.isData3DTexture?C.texSubImage3D(ze,G,F.x,F.y,F.z,ye,we,Ne,Oe,$e,ht.data):W.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),C.compressedTexSubImage3D(ze,G,F.x,F.y,F.z,ye,we,Ne,Oe,ht.data)):C.texSubImage3D(ze,G,F.x,F.y,F.z,ye,we,Ne,Oe,$e,ht),C.pixelStorei(C.UNPACK_ROW_LENGTH,He),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,gt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Xt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Et),C.pixelStorei(C.UNPACK_SKIP_IMAGES,bn),G===0&&X.generateMipmaps&&C.generateMipmap(ze),P.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?v.setTextureCube(S,0):S.isData3DTexture?v.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?v.setTexture2DArray(S,0):v.setTexture2D(S,0),P.unbindTexture()},this.resetState=function(){N=0,R=0,E=null,P.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===el?"display-p3":"srgb",t.unpackColorSpace=nt.workingColorSpace===ea?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===yt?ai:xh}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===ai?yt:Pn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Ro=class extends Ms{};Ro.prototype.isWebGL1Renderer=!0;var zr=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var kr=class extends Bt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ui=new lt,Kc=new lt,fr=[],Jc=new In,A0=new lt,cs=new Ht,hs=new qn,Vr=class extends Ht{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new kr(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,A0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ui),Jc.copy(e.boundingBox).applyMatrix4(Ui),this.boundingBox.union(Jc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ui),hs.copy(e.boundingSphere).applyMatrix4(Ui),this.boundingSphere.union(hs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,s=this.count;if(cs.geometry=this.geometry,cs.material=this.material,cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hs.copy(this.boundingSphere),hs.applyMatrix4(i),e.ray.intersectsSphere(hs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ui),Kc.multiplyMatrices(i,Ui),cs.matrixWorld=Kc,cs.raycast(e,fr);for(let a=0,o=fr.length;a<o;a++){let l=fr[a];l.instanceId=r,l.object=this,t.push(l)}fr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new kr(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ss=class extends Zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},jc=new D,Qc=new D,eh=new lt,Qa=new xs,pr=new qn,Hr=class extends It{constructor(e=new Wt,t=new Ss){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)jc.fromBufferAttribute(t,s-1),Qc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=jc.distanceTo(Qc);e.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pr.copy(i.boundingSphere),pr.applyMatrix4(s),pr.radius+=r,e.ray.intersectsSphere(pr)===!1)return;eh.copy(s).invert(),Qa.copy(e.ray).applyMatrix4(eh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new D,h=new D,d=new D,f=new D,m=this.isLineSegments?2:1,g=i.index,p=i.attributes.position;if(g!==null){let u=Math.max(0,a.start),w=Math.min(g.count,a.start+a.count);for(let y=u,T=w-1;y<T;y+=m){let N=g.getX(y),R=g.getX(y+1);if(c.fromBufferAttribute(p,N),h.fromBufferAttribute(p,R),Qa.distanceSqToSegment(c,h,f,d)>l)continue;f.applyMatrix4(this.matrixWorld);let z=e.ray.origin.distanceTo(f);z<e.near||z>e.far||t.push({distance:z,point:d.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let u=Math.max(0,a.start),w=Math.min(p.count,a.start+a.count);for(let y=u,T=w-1;y<T;y+=m){if(c.fromBufferAttribute(p,y),h.fromBufferAttribute(p,y+1),Qa.distanceSqToSegment(c,h,f,d)>l)continue;f.applyMatrix4(this.matrixWorld);let R=e.ray.origin.distanceTo(f);R<e.near||R>e.far||t.push({distance:R,point:d.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};var tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,m=(a-h)/f;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new fe:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new D,s=[],r=[],a=[],o=new D,l=new lt;for(let m=0;m<=e;m++){let g=m/e;s[m]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Lt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,g))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Lt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Es=class extends tn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new fe,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*h-m*d+this.aX,c=f*d+m*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Co=class extends Es{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function nl(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,m*=h,s(a,o,f,m)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var mr=new D,eo=new nl,to=new nl,no=new nl,Po=class extends tn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new D){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(mr.subVectors(s[0],s[1]).add(s[0]),c=mr);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(mr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=mr),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),m),x=Math.pow(d.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(h),m);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),eo.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,x,p),to.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,x,p),no.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(eo.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),to.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),no.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(eo.calc(l),to.calc(l),no.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function th(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function R0(n,e){let t=1-n;return t*t*e}function C0(n,e){return 2*(1-n)*n*e}function P0(n,e){return n*n*e}function fs(n,e,t,i){return R0(n,e)+C0(n,t)+P0(n,i)}function L0(n,e){let t=1-n;return t*t*t*e}function I0(n,e){let t=1-n;return 3*t*t*n*e}function D0(n,e){return 3*(1-n)*n*n*e}function N0(n,e){return n*n*n*e}function ps(n,e,t,i,s){return L0(n,e)+I0(n,t)+D0(n,i)+N0(n,s)}var Gr=class extends tn{constructor(e=new fe,t=new fe,i=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new fe){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ps(e,s.x,r.x,a.x,o.x),ps(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lo=class extends tn{constructor(e=new D,t=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ps(e,s.x,r.x,a.x,o.x),ps(e,s.y,r.y,a.y,o.y),ps(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wr=class extends tn{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Io=class extends tn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$r=class extends tn{constructor(e=new fe,t=new fe,i=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new fe){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(fs(e,s.x,r.x,a.x),fs(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Do=class extends tn{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(fs(e,s.x,r.x,a.x),fs(e,s.y,r.y,a.y),fs(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xr=class extends tn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(th(o,l.x,c.x,h.x,d.x),th(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new fe().fromArray(s))}return this}},No=Object.freeze({__proto__:null,ArcCurve:Co,CatmullRomCurve3:Po,CubicBezierCurve:Gr,CubicBezierCurve3:Lo,EllipseCurve:Es,LineCurve:Wr,LineCurve3:Io,QuadraticBezierCurve:$r,QuadraticBezierCurve3:Do,SplineCurve:Xr}),Uo=class extends tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new No[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new No[s.type]().fromJSON(s))}return this}},qr=class extends Uo{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Wr(this.currentPoint.clone(),new fe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new $r(this.currentPoint.clone(),new fe(e,t),new fe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Gr(this.currentPoint.clone(),new fe(e,t),new fe(i,s),new fe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Xr(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Es(e,t,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var ws=class n extends Wt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],m=[],g=0,x=[],p=i/2,u=0;w(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new zt(d,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(m,2));function w(){let T=new D,N=new D,R=0,E=(t-e)/i;for(let z=0;z<=r;z++){let b=[],M=z/r,B=M*(t-e)+e;for(let Y=0;Y<=s;Y++){let ne=Y/s,L=ne*l+o,k=Math.sin(L),$=Math.cos(L);N.x=B*k,N.y=-M*i+p,N.z=B*$,d.push(N.x,N.y,N.z),T.set(k,E,$).normalize(),f.push(T.x,T.y,T.z),m.push(ne,1-M),b.push(g++)}x.push(b)}for(let z=0;z<s;z++)for(let b=0;b<r;b++){let M=x[b][z],B=x[b+1][z],Y=x[b+1][z+1],ne=x[b][z+1];h.push(M,B,ne),h.push(B,Y,ne),R+=6}c.addGroup(u,R,0),u+=R}function y(T){let N=g,R=new fe,E=new D,z=0,b=T===!0?e:t,M=T===!0?1:-1;for(let Y=1;Y<=s;Y++)d.push(0,p*M,0),f.push(0,M,0),m.push(.5,.5),g++;let B=g;for(let Y=0;Y<=s;Y++){let L=Y/s*l+o,k=Math.cos(L),$=Math.sin(L);E.x=b*$,E.y=p*M,E.z=b*k,d.push(E.x,E.y,E.z),f.push(0,M,0),R.x=k*.5+.5,R.y=$*.5*M+.5,m.push(R.x,R.y),g++}for(let Y=0;Y<s;Y++){let ne=N+Y,L=B+Y;T===!0?h.push(L,L+1,ne):h.push(L+1,L,ne),z+=3}c.addGroup(u,z,T===!0?1:2),u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ts=class extends qr{constructor(e){super(e),this.uuid=Yi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new qr().fromJSON(s))}return this}},U0={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Lh(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,d,f,m;if(i&&(r=k0(n,e,r,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let g=t;g<s;g+=t)d=n[g],f=n[g+1],d<o&&(o=d),f<l&&(l=f),d>c&&(c=d),f>h&&(h=f);m=Math.max(c-o,h-l),m=m!==0?32767/m:0}return As(r,a,t,o,l,m,0),a}};function Lh(n,e,t,i,s){let r,a;if(s===J0(n,e,t,i)>0)for(r=e;r<t;r+=i)a=nh(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=nh(r,n[r],n[r+1],a);return a&&na(a,a.next)&&(Cs(a),a=a.next),a}function li(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(na(t,t.next)||dt(t.prev,t,t.next)===0)){if(Cs(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function As(n,e,t,i,s,r,a){if(!n)return;!a&&r&&$0(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?F0(n,i,s,r):O0(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Cs(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=B0(li(n),e,t),As(n,e,t,i,s,r,2)):a===2&&z0(n,e,t,i,s,r):As(li(n),e,t,i,s,r,1);break}}}function O0(n){let e=n.prev,t=n,i=n.next;if(dt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,m=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=m&&ki(s,o,r,l,a,c,g.x,g.y)&&dt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function F0(n,e,t,i){let s=n.prev,r=n,a=n.next;if(dt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,f=a.y,m=o<l?o<c?o:c:l<c?l:c,g=h<d?h<f?h:f:d<f?d:f,x=o>l?o>c?o:c:l>c?l:c,p=h>d?h>f?h:f:d>f?d:f,u=Oo(m,g,e,t,i),w=Oo(x,p,e,t,i),y=n.prevZ,T=n.nextZ;for(;y&&y.z>=u&&T&&T.z<=w;){if(y.x>=m&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&ki(o,h,l,d,c,f,y.x,y.y)&&dt(y.prev,y,y.next)>=0||(y=y.prevZ,T.x>=m&&T.x<=x&&T.y>=g&&T.y<=p&&T!==s&&T!==a&&ki(o,h,l,d,c,f,T.x,T.y)&&dt(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;y&&y.z>=u;){if(y.x>=m&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&ki(o,h,l,d,c,f,y.x,y.y)&&dt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;T&&T.z<=w;){if(T.x>=m&&T.x<=x&&T.y>=g&&T.y<=p&&T!==s&&T!==a&&ki(o,h,l,d,c,f,T.x,T.y)&&dt(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function B0(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!na(s,r)&&Ih(s,i,i.next,r)&&Rs(s,r)&&Rs(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Cs(i),Cs(i.next),i=n=r),i=i.next}while(i!==n);return li(i)}function z0(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Z0(a,o)){let l=Dh(a,o);a=li(a,a.next),l=li(l,l.next),As(a,e,t,i,s,r,0),As(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function k0(n,e,t,i){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Lh(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(q0(c));for(s.sort(V0),r=0;r<s.length;r++)t=H0(s[r],t);return t}function V0(n,e){return n.x-e.x}function H0(n,e){let t=G0(n,e);if(!t)return e;let i=Dh(t,n);return li(i,i.next),li(t,t.next)}function G0(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,d;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&ki(a<c?r:i,a,l,c,a<c?i:r,a,t.x,t.y)&&(d=Math.abs(a-t.y)/(r-t.x),Rs(t,n)&&(d<h||d===h&&(t.x>s.x||t.x===s.x&&W0(s,t)))&&(s=t,h=d)),t=t.next;while(t!==o);return s}function W0(n,e){return dt(n.prev,n,e.prev)<0&&dt(e.next,n,n.next)<0}function $0(n,e,t,i){let s=n;do s.z===0&&(s.z=Oo(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,X0(s)}function X0(n){let e,t,i,s,r,a,o,l,c=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(a>1);return n}function Oo(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function q0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ki(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Z0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Y0(n,e)&&(Rs(n,e)&&Rs(e,n)&&K0(n,e)&&(dt(n.prev,n,e.prev)||dt(n,e.prev,e))||na(n,e)&&dt(n.prev,n,n.next)>0&&dt(e.prev,e,e.next)>0)}function dt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function na(n,e){return n.x===e.x&&n.y===e.y}function Ih(n,e,t,i){let s=_r(dt(n,e,t)),r=_r(dt(n,e,i)),a=_r(dt(t,i,n)),o=_r(dt(t,i,e));return!!(s!==r&&a!==o||s===0&&gr(n,t,e)||r===0&&gr(n,i,e)||a===0&&gr(t,n,i)||o===0&&gr(t,e,i))}function gr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function _r(n){return n>0?1:n<0?-1:0}function Y0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ih(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Rs(n,e){return dt(n.prev,n,n.next)<0?dt(n,e,n.next)>=0&&dt(n,n.prev,e)>=0:dt(n,e,n.prev)<0||dt(n,n.next,e)<0}function K0(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Dh(n,e){let t=new Fo(n.i,n.x,n.y),i=new Fo(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function nh(n,e,t,i){let s=new Fo(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Cs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Fo(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function J0(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var ms=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];ih(e),sh(i,e);let a=e.length;t.forEach(ih);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,sh(i,t[l]);let o=U0.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ih(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function sh(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Zr=class n extends Wt{constructor(e=new Ts([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new zt(s,3)),this.setAttribute("uv",new zt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,u=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:j0,y,T=!1,N,R,E,z;u&&(y=u.getSpacedPoints(h),T=!0,f=!1,N=u.computeFrenetFrames(h,!1),R=new D,E=new D,z=new D),f||(p=0,m=0,g=0,x=0);let b=o.extractPoints(c),M=b.shape,B=b.holes;if(!ms.isClockWise(M)){M=M.reverse();for(let C=0,le=B.length;C<le;C++){let K=B[C];ms.isClockWise(K)&&(B[C]=K.reverse())}}let ne=ms.triangulateShape(M,B),L=M;for(let C=0,le=B.length;C<le;C++){let K=B[C];M=M.concat(K)}function k(C,le,K){return le||console.error("THREE.ExtrudeGeometry: vec does not exist"),C.clone().addScaledVector(le,K)}let $=M.length,Q=ne.length;function J(C,le,K){let A,P,V,H=C.x-le.x,v=C.y-le.y,_=K.x-C.x,U=K.y-C.y,j=H*H+v*v,ee=H*U-v*_;if(Math.abs(ee)>Number.EPSILON){let ie=Math.sqrt(j),pe=Math.sqrt(_*_+U*U),oe=le.x-v/ie,be=le.y+H/ie,Le=K.x-U/pe,Ve=K.y+_/pe,ae=((Le-oe)*U-(Ve-be)*_)/(H*U-v*_);A=oe+H*ae-C.x,P=be+v*ae-C.y;let je=A*A+P*P;if(je<=2)return new fe(A,P);V=Math.sqrt(je/2)}else{let ie=!1;H>Number.EPSILON?_>Number.EPSILON&&(ie=!0):H<-Number.EPSILON?_<-Number.EPSILON&&(ie=!0):Math.sign(v)===Math.sign(U)&&(ie=!0),ie?(A=-v,P=H,V=Math.sqrt(j)):(A=H,P=v,V=Math.sqrt(j/2))}return new fe(A/V,P/V)}let Z=[];for(let C=0,le=L.length,K=le-1,A=C+1;C<le;C++,K++,A++)K===le&&(K=0),A===le&&(A=0),Z[C]=J(L[C],L[K],L[A]);let te=[],se,ue=Z.concat();for(let C=0,le=B.length;C<le;C++){let K=B[C];se=[];for(let A=0,P=K.length,V=P-1,H=A+1;A<P;A++,V++,H++)V===P&&(V=0),H===P&&(H=0),se[A]=J(K[A],K[V],K[H]);te.push(se),ue=ue.concat(se)}for(let C=0;C<p;C++){let le=C/p,K=m*Math.cos(le*Math.PI/2),A=g*Math.sin(le*Math.PI/2)+x;for(let P=0,V=L.length;P<V;P++){let H=k(L[P],Z[P],A);_e(H.x,H.y,-K)}for(let P=0,V=B.length;P<V;P++){let H=B[P];se=te[P];for(let v=0,_=H.length;v<_;v++){let U=k(H[v],se[v],A);_e(U.x,U.y,-K)}}}let q=g+x;for(let C=0;C<$;C++){let le=f?k(M[C],ue[C],q):M[C];T?(E.copy(N.normals[0]).multiplyScalar(le.x),R.copy(N.binormals[0]).multiplyScalar(le.y),z.copy(y[0]).add(E).add(R),_e(z.x,z.y,z.z)):_e(le.x,le.y,0)}for(let C=1;C<=h;C++)for(let le=0;le<$;le++){let K=f?k(M[le],ue[le],q):M[le];T?(E.copy(N.normals[C]).multiplyScalar(K.x),R.copy(N.binormals[C]).multiplyScalar(K.y),z.copy(y[C]).add(E).add(R),_e(z.x,z.y,z.z)):_e(K.x,K.y,d/h*C)}for(let C=p-1;C>=0;C--){let le=C/p,K=m*Math.cos(le*Math.PI/2),A=g*Math.sin(le*Math.PI/2)+x;for(let P=0,V=L.length;P<V;P++){let H=k(L[P],Z[P],A);_e(H.x,H.y,d+K)}for(let P=0,V=B.length;P<V;P++){let H=B[P];se=te[P];for(let v=0,_=H.length;v<_;v++){let U=k(H[v],se[v],A);T?_e(U.x,U.y+y[h-1].y,y[h-1].x+K):_e(U.x,U.y,d+K)}}}re(),de();function re(){let C=s.length/3;if(f){let le=0,K=$*le;for(let A=0;A<Q;A++){let P=ne[A];Ee(P[2]+K,P[1]+K,P[0]+K)}le=h+p*2,K=$*le;for(let A=0;A<Q;A++){let P=ne[A];Ee(P[0]+K,P[1]+K,P[2]+K)}}else{for(let le=0;le<Q;le++){let K=ne[le];Ee(K[2],K[1],K[0])}for(let le=0;le<Q;le++){let K=ne[le];Ee(K[0]+$*h,K[1]+$*h,K[2]+$*h)}}i.addGroup(C,s.length/3-C,0)}function de(){let C=s.length/3,le=0;xe(L,le),le+=L.length;for(let K=0,A=B.length;K<A;K++){let P=B[K];xe(P,le),le+=P.length}i.addGroup(C,s.length/3-C,1)}function xe(C,le){let K=C.length;for(;--K>=0;){let A=K,P=K-1;P<0&&(P=C.length-1);for(let V=0,H=h+p*2;V<H;V++){let v=$*V,_=$*(V+1),U=le+A+v,j=le+P+v,ee=le+P+_,ie=le+A+_;Ce(U,j,ee,ie)}}}function _e(C,le,K){l.push(C),l.push(le),l.push(K)}function Ee(C,le,K){Me(C),Me(le),Me(K);let A=s.length/3,P=w.generateTopUV(i,s,A-3,A-2,A-1);Pe(P[0]),Pe(P[1]),Pe(P[2])}function Ce(C,le,K,A){Me(C),Me(le),Me(A),Me(le),Me(K),Me(A);let P=s.length/3,V=w.generateSideWallUV(i,s,P-6,P-3,P-2,P-1);Pe(V[0]),Pe(V[1]),Pe(V[3]),Pe(V[1]),Pe(V[2]),Pe(V[3])}function Me(C){s.push(l[C*3+0]),s.push(l[C*3+1]),s.push(l[C*3+2])}function Pe(C){r.push(C.x),r.push(C.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Q0(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new No[s.type]().fromJSON(s)),new n(i,e.options)}},j0={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new fe(r,a),new fe(o,l),new fe(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],d=e[i*3+2],f=e[s*3],m=e[s*3+1],g=e[s*3+2],x=e[r*3],p=e[r*3+1],u=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new fe(a,1-l),new fe(c,1-d),new fe(f,1-g),new fe(x,1-u)]:[new fe(o,1-l),new fe(h,1-d),new fe(m,1-g),new fe(p,1-u)]}};function Q0(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ps=class extends Zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yh,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function xr(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function e_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Zi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bo=class extends Zi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ac,endingEnd:ac}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case oc:r=e,o=2*t-i;break;case lc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case oc:a=e,l=2*i-t;break;case lc:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(i-t)/(s-t),x=g*g,p=x*g,u=-f*p+2*f*x-f*g,w=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-m)*p+(1.5+m)*x+.5*g,T=m*p-m*x;for(let N=0;N!==o;++N)r[N]=u*a[h+N]+w*a[c+N]+y*a[l+N]+T*a[d+N];return r}},zo=class extends Zi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},ko=class extends Zi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},dn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xr(t,this.TimeBufferType),this.values=xr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:xr(e.times,Array),values:xr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case vr:t=this.InterpolantFactoryMethodDiscrete;break;case br:t=this.InterpolantFactoryMethodLinear;break;case Ra:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vr;case this.InterpolantFactoryMethodLinear:return br;case this.InterpolantFactoryMethodSmooth:return Ra}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&e_(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ra,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,f=d-i,m=d+i;for(let g=0;g!==i;++g){let x=t[d+g];if(x!==t[f+g]||x!==t[m+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,f=a*i;for(let m=0;m!==i;++m)t[f+m]=t[d+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=br;var ci=class extends dn{};ci.prototype.ValueTypeName="bool";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=vr;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends dn{};Vo.prototype.ValueTypeName="color";var Ho=class extends dn{};Ho.prototype.ValueTypeName="number";var Go=class extends Zi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)yn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ls=class extends dn{InterpolantFactoryMethodLinear(e){return new Go(this.times,this.values,this.getValueSize(),e)}};Ls.prototype.ValueTypeName="quaternion";Ls.prototype.DefaultInterpolation=br;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var hi=class extends dn{};hi.prototype.ValueTypeName="string";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=vr;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends dn{};Wo.prototype.ValueTypeName="vector";var $o=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let m=c[d],g=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},t_=new $o,Xo=class{constructor(e){this.manager=e!==void 0?e:t_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Xo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yr=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Kr=class extends Yr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},io=new lt,rh=new D,ah=new D,qo=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;rh.setFromMatrixPosition(e.matrixWorld),t.position.copy(rh),ah.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ah),t.updateMatrixWorld(),io.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(io),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(io)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Zo=class extends qo{constructor(){super(new Or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jr=class extends Yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new Zo}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var il="\\[\\]\\.:\\/",n_=new RegExp("["+il+"]","g"),sl="[^"+il+"]",i_="[^"+il.replace("\\.","")+"]",s_=/((?:WC+[\/:])*)/.source.replace("WC",sl),r_=/(WCOD+)?/.source.replace("WCOD",i_),a_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sl),o_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sl),l_=new RegExp("^"+s_+r_+a_+o_+"$"),c_=["material","materials","bones","map"],Yo=class{constructor(e,t,i){let s=i||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(n_,"")}static parseTrackName(e){let t=l_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);c_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=Yo;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sx=new Float32Array(1);var jr=class{constructor(e,t,i=0,s=1/0){this.ray=new xs(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ys,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return Ko(e,this,i,t),i.sort(oh),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Ko(e[s],this,i,t);return i.sort(oh),i}};function oh(n,e){return n.distance-e.distance}function Ko(n,e,t,i){if(n.layers.test(e.layers)&&n.raycast(e,t),i===!0){let s=n.children;for(let r=0,a=s.length;r<a;r++)Ko(s[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jo);function Nh(n){return Tl(xi(n))}function Uh(n){let e=n&&n.building?n:sn(n).params,t=JSON.stringify([e.building.use,e.building.length,e.building.width,e.building.eaveHeight,e.roof.form,e.roof.slopeDeg,e.structure.bayTarget,e.structure.spans,e.structure.purlinSpacing,e.structure.girtSpacing,e.structure.braceEveryN,e.envelope.panelWidth,e.envelope.roofOverhang,e.envelope.gableOverhang,e.envelope.gutter,e.envelope.cladding,e.extras.canopy&&e.extras.canopy.enabled]),i=2166136261;for(let s=0;s<t.length;s++)i^=t.charCodeAt(s),i=Math.imul(i,16777619);return`p${(i>>>0).toString(16)}`}var u_=Object.freeze({E_ENV_NO_WEBGL:"E_ENV_NO_WEBGL",E_CONTAINER_ZERO:"E_CONTAINER_ZERO",E_ENGINE_LOAD_FAILED:"E_ENGINE_LOAD_FAILED",E_ASSET_FAILED:"E_ASSET_FAILED",E_FIRST_FRAME_TIMEOUT:"E_FIRST_FRAME_TIMEOUT",E_CONTEXT_LOST:"E_CONTEXT_LOST",E_OUT_OF_MEMORY:"E_OUT_OF_MEMORY",E_DUPLICATE_INSTANCE:"E_DUPLICATE_INSTANCE",E_DISPOSED:"E_DISPOSED",E_INVALID_ARG:"E_INVALID_ARG",E_INVALID_PART:"E_INVALID_PART",E_UNSUPPORTED_VIEWPOINT:"E_UNSUPPORTED_VIEWPOINT"}),mt=class extends Error{constructor(e,t,i){super(t),this.name="C12Error",this.code=e,this.detail=i}};function ia(){let n=typeof navigator<"u"?navigator:{},e=n.connection||n.mozConnection||n.webkitConnection||{},t=0;try{if(typeof document<"u"&&typeof document.createElement=="function"){let h=document.createElement("canvas"),d=h.getContext("webgl2");if(d)t=2,d.getExtension("WEBGL_lose_context")?.loseContext?.();else{let f=h.getContext("webgl");f&&(t=1,f.getExtension("WEBGL_lose_context")?.loseContext?.())}}}catch{t=0}let i=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)").matches:!1,s=n.hardwareConcurrency??null,r=n.deviceMemory??null,a=!!e.saveData,o=e.effectiveType??null,l="high";if(typeof window<"u"){let h=window.innerWidth<900,d=s!==null&&s<=4||r!==null&&r<=4;(h||d)&&(l="mid"),h&&d&&(l="low"),(a||o==="slow-2g"||o==="2g")&&(l="low")}let c=t>0;return{supported:c,webgl:t,tier:l,reducedMotion:i,hardwareConcurrency:s,deviceMemory:r,saveData:a,effectiveType:o,reason:c?void 0:"no-webgl"}}var sa={zh:{"brand.tag":"\u53C2\u6570\u5316\u5EFA\u7B51\u8BBE\u8BA1 / Parametric Building Design","brand.joint":"\u53C2\u6570\u5316\u65B9\u6848 \xB7 3D / \u56FE\u7EB8 / BOM \u540C\u6E90","brand.warn":"\u521D\u6B65\u65B9\u6848\u56FE \xB7 \u4E0D\u5F97\u7528\u4E8E\u65BD\u5DE5","panel.title":"\u5EFA\u7B51\u53C2\u6570","panel.open":"\u53C2\u6570\u8BBE\u7F6E","panel.close":"\u6536\u8D77\u53C2\u6570","meta.title":"\u4E2D\u8D5B\u94A2\u6784 \xB7 \u53C2\u6570\u5316\u914D\u7F6E\u5668\uFF083D / \u56FE\u7EB8 / BOM \u540C\u6E90\uFF09","meta.desc":"\u540C\u4E00\u53C2\u6570\u6E90\u9A71\u52A8\u7684\u95E8\u5F0F\u521A\u67B6\u914D\u7F6E\u5668\uFF1A3D \u5B9E\u65F6\u91CD\u5EFA\u30018 \u7C7B\u56FE\u7EB8\u91CD\u751F\u6210\u3001BOM \u884C\u6570\u968F\u53C2\u6570\u540C\u6B65\u3002","unit.door":"\u6A18","unit.metric":"m / \u516C\u5236","unit.imperial":"ft / \u82F1\u5236","aria.panel":"\u5EFA\u7B51\u53C2\u6570","aria.mode":"\u6A21\u5F0F","aria.view":"\u89C6\u89D2","aria.vis":"\u663E\u793A","aria.consistency":"\u4E09\u5904\u4E00\u81F4\u6821\u9A8C","aria.canvas":"\u4E2D\u8D5B\u94A2\u6784\u95E8\u5F0F\u521A\u67B6\u4E09\u7EF4\u53C2\u6570\u6A21\u578B","hint.scroll":"\u4E0B\u6ED1\u67E5\u770B\uFF1A\u56FE\u7EB8 \xB7 BOM \xB7 \u5BFC\u51FA","panel.sub":"\u6539\u4EFB\u4E00\u53C2\u6570 \u2192 3D / \u56FE\u7EB8 / BOM \u540C\u6E90\u8054\u52A8","panel.note":"\u53C2\u6570\u4E3A\u51E0\u4F55\u8F93\u5165\uFF0C\u4E0D\u542B\u622A\u9762\u9009\u578B\u4E0E\u7ED3\u6784\u8BA1\u7B97\uFF1B\u6240\u6709\u6570\u91CF\u7531\u7EDF\u4E00 derive \u5C42\u63A8\u5BFC\uFF0C3D \u4E0E\u56FE\u7EB8/BOM \u53EA\u6D88\u8D39\u540C\u4E00\u4EFD\u7ED3\u679C\u3002\u5F53\u524D\u8DE8\u5EA6\u590D\u6838\u63D0\u793A\u9608\u503C\u4E3A 36 m\uFF0C\u8D85\u8FC7\u5373\u63D0\u793A\u987B\u7ED3\u6784\u5DE5\u7A0B\u5E08\u590D\u6838\u3002","use.factory":"\u5DE5\u4E1A\u5382\u623F","use.warehouse":"\u5355\u5C42\u4ED3\u5E93","f.use":"\u5EFA\u7B51\u7528\u9014","f.length":"\u5EFA\u7B51\u957F\u5EA6 L","f.width":"\u5EFA\u7B51\u5BBD\u5EA6 W\uFF08\u8DE8\u5EA6\uFF09","f.eave":"\u6A90\u53E3\u9AD8\u5EA6 H","f.slope":"\u5C4B\u9762\u5761\u5EA6","f.bay":"\u67F1\u8DDD\u76EE\u6807","f.purlin":"\u6AA9\u6761\u95F4\u8DDD","f.girt":"\u5899\u6881\u95F4\u8DDD","f.brace":"\u652F\u6491\u95F4\u9694 N \u8DE8","f.cladding":"\u56F4\u62A4\u677F\u578B","f.roofColor":"\u5C4B\u9762\u8272","f.wallColor":"\u5899\u9762\u8272","f.doors":"\u5377\u5E18\u95E8\u6570\u91CF","clad.single-skin":"\u5355\u5C42\u5F69\u94A2\u677F","clad.double-skin":"\u53CC\u5C42\u5F69\u94A2\u677F","clad.sandwich":"\u5939\u82AF\u677F","grp.building":"\u5EFA\u7B51","grp.structure":"\u7ED3\u6784\u5E03\u7F6E","grp.envelope":"\u56F4\u62A4\u4E0E\u9009\u578B","mode.build":"\u5EFA\u9020\u6F14\u793A","mode.explode":"\u6784\u4EF6\u62C6\u89E3","mode.inside":"\u7A7A\u95F4\u6F2B\u6E38","view.hero":"\u900F\u89C6\u603B\u89C8","view.front":"\u6B63\u89C6","view.plan":"\u4FEF\u77B0","vis.all":"\u5B8C\u6574\u5916\u89C2","vis.frame":"\u94A2\u7ED3\u6784\u9AA8\u67B6","vis.envelope":"\u56F4\u62A4\u7CFB\u7EDF","stage.hint":"\u62D6\u62FD\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u70B9\u51FB\u6784\u4EF6\u67E5\u770B","fallback.title":"\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u5207\u6362\u56FE\u7EB8\u89C6\u56FE","fallback.msg":"3D \u89C6\u56FE\u964D\u7EA7\u4E3A 2D \u56FE\u7EB8\uFF1B\u53C2\u6570\u3001\u56FE\u7EB8\u4E0E BOM \u4ECD\u7531\u540C\u4E00\u53C2\u6570\u6E90\u9A71\u52A8\u3002","cons.title":"\u540C\u4E00\u53C2\u6570\u6E90 \xB7 \u4E09\u5904\u4E00\u81F4","cons.sub":"3D \u6784\u4EF6 / \u56FE\u7EB8\u6D3E\u751F / BOM \u884C \u9010\u9879\u5BF9\u7167","cons.item":"\u9879\u76EE","cons.draw":"\u56FE\u7EB8","cons.rows.frames":"\u6980\u6570","cons.rows.columns":"\u94A2\u67F1\uFF08\u6839\uFF09","cons.rows.purlins":"\u5C4B\u9762\u6AA9\u6761\uFF08\u6839\uFF09","cons.rows.girts":"\u5899\u6881\uFF08\u6839\uFF09","cons.rows.columnBrace":"\u67F1\u95F4\u652F\u6491\uFF08\u6839\uFF09","cons.rows.roofBrace":"\u5C4B\u9762\u652F\u6491\uFF08\u6839\uFF09","cons.rows.ties":"\u7CFB\u6746\uFF08\u6839\uFF09","cons.rows.doors":"\u95E8\uFF08\u6A18\uFF09","cons.rows.windows":"\u7A97\uFF08\u6A18\uFF09","cons.pass":"\u4E09\u5904\u4E00\u81F4","cons.fail":"\u5B58\u5728\u4E0D\u4E00\u81F4","metrics.area":"\u5EFA\u7B51\u9762\u79EF","metrics.eave":"\u6A90\u9AD8","metrics.ridge":"\u5C4B\u810A\u6807\u9AD8","metrics.bay":"\u67F1\u8DDD","metrics.roof":"\u5C4B\u9762\u5C55\u5F00\u9762\u79EF","metrics.wall":"\u5899\u9762\u677F\u51C0\u9762\u79EF","tab.drawings":"8 \u7C7B\u56FE\u7EB8","tab.bom":"BOM","tab.derive":"\u7EDF\u4E00\u6D3E\u751F\u91CF","tab.api":"\u6280\u672F\u8BF4\u660E","bom.id":"\u7F16\u53F7","bom.name":"\u6750\u6599\u540D\u79F0","bom.unit":"\u5355\u4F4D","bom.qty":"\u6570\u91CF","bom.state":"\u72B6\u6001","bom.basis":"\u8BA1\u7B97\u4F9D\u636E","draw.companyName":"\u4E2D\u8D5B\u94A2\u6784 ZhongSai Steel","bom.geometric":"\u76F4\u7B97","bom.review":"\u5F85\u5DE5\u7A0B\u5E08\u786E\u8BA4","derive.hint":"\u4EE5\u4E0A 21 \u9879\u7531\u7EDF\u4E00\u63A8\u5BFC\u5C42\u4E00\u6B21\u7B97\u51FA\uFF0C3D\u3001\u56FE\u7EB8\u4E0E BOM \u5171\u7528\u540C\u4E00\u4EFD\u7ED3\u679C\uFF0C\u4E0D\u505A\u4E8C\u6B21\u63A8\u5BFC\u3002","toast.applied":"\u5DF2\u91CD\u5EFA\uFF1A3D / \u56FE\u7EB8 / BOM \u540C\u6E90\u66F4\u65B0","toast.clamped":"\u53C2\u6570\u8D85\u51FA\u8303\u56F4\uFF0C\u5DF2\u6309\u8FB9\u754C\u5939\u7D27","cta.title":"\u521D\u6B65\u65B9\u6848\u5DF2\u751F\u6210\uFF0C\u4E0B\u4E00\u6B65\u53EF\u4EE5\u8FD9\u6837\u8D70","cta.sub":"\u8FD9\u662F\u65B9\u6848\u7EA7\u521D\u6B65\u8D44\u6599\uFF0C\u4E0D\u7528\u4E8E\u65BD\u5DE5\u4E0E\u62A5\u5BA1\uFF1B\u590D\u6838\u4E0E\u62A5\u4EF7\u5747\u7531\u5DE5\u7A0B\u5E08\u4EBA\u5DE5\u786E\u8BA4\uFF0C\u9875\u9762\u4E0D\u7ED9\u51FA\u4EFB\u4F55\u4EF7\u683C\u3002","cta.review":"\u628A\u8FD9\u4EFD\u521D\u6B65\u65B9\u6848\u4EA4\u7ED9\u5DE5\u7A0B\u5E08\u590D\u6838","cta.reviewHint":"\u5728\u4E0B\u65B9\u5BFC\u51FA BOM CSV \u6216\u56FE\u7EB8 DXF\uFF0C\u518D\u5728\u8868\u5355\u91CC\u4E0A\u4F20","cta.quote":"\u6309\u8FD9\u4EFD\u6E05\u5355\u8BE2\u4EF7","cta.quoteHint":"WhatsApp \xB7 \u5DF2\u9884\u586B\u5F53\u524D\u5C3A\u5BF8"},en:{"brand.tag":"Parametric Building Design","brand.joint":"Parametric scheme \xB7 3D / drawings / BOM from one source","brand.warn":"Preliminary scheme only \xB7 not for construction","panel.title":"Building parameters","panel.open":"Parameters","panel.close":"Hide parameters","meta.title":"ZhongSai Steel \xB7 Parametric Configurator (3D / drawings / BOM from one source)","meta.desc":"A portal-frame configurator driven by a single parameter source: live 3D rebuild, 8 drawing types regenerated, BOM rows updated as parameters change.","unit.door":"pcs","unit.metric":"m / metric","unit.imperial":"ft / imperial","aria.panel":"Building parameters","aria.mode":"Mode","aria.view":"View","aria.vis":"Display","aria.consistency":"Three-way consistency check","aria.canvas":"ZhongSai Steel portal frame 3D parametric model","hint.scroll":"Scroll for drawings \xB7 BOM \xB7 export","panel.sub":"Any change \u2192 3D / drawings / BOM update from one source","panel.note":"Parameters are geometric inputs only \u2014 no section selection or structural calculation; every quantity is derived once in the unified derive layer and consumed by 3D, drawings and BOM. Span review threshold: 36 m \u2014 wider spans are flagged for structural engineer review.","use.factory":"Industrial plant","use.warehouse":"Single-storey warehouse","f.use":"Building use","f.length":"Length L","f.width":"Width W (span)","f.eave":"Eave height H","f.slope":"Roof slope","f.bay":"Target bay spacing","f.purlin":"Purlin spacing","f.girt":"Girt spacing","f.brace":"Bracing interval N bays","f.cladding":"Cladding","f.roofColor":"Roof colour","f.wallColor":"Wall colour","f.doors":"Roller door qty","clad.single-skin":"Single-skin sheet","clad.double-skin":"Double-skin sheet","clad.sandwich":"Sandwich panel","grp.building":"Building","grp.structure":"Structure layout","grp.envelope":"Envelope & finish","mode.build":"Build sequence","mode.explode":"Exploded view","mode.inside":"Walk inside","view.hero":"Perspective","view.front":"Front","view.plan":"Top","vis.all":"Full","vis.frame":"Steel frame","vis.envelope":"Envelope","stage.hint":"Drag to orbit \xB7 scroll to zoom \xB7 click a member","fallback.title":"WebGL unavailable \u2014 switched to drawing view","fallback.msg":"3D falls back to 2D drawings; parameters, drawings and BOM still come from the same source.","cons.title":"One source \xB7 three places","cons.sub":"3D members / drawing derivation / BOM rows, item by item","cons.item":"Item","cons.draw":"Drawings","cons.rows.frames":"Frames","cons.rows.columns":"Steel column","cons.rows.purlins":"Roof purlin","cons.rows.girts":"Wall girt","cons.rows.columnBrace":"Column bracing","cons.rows.roofBrace":"Roof bracing","cons.rows.ties":"Tie rod","cons.rows.doors":"Door","cons.rows.windows":"Window","cons.pass":"All consistent","cons.fail":"Mismatch found","metrics.area":"Gross floor area (GFA)","metrics.eave":"Eave","metrics.ridge":"Ridge elevation","metrics.bay":"Bay spacing","metrics.roof":"Roof area","metrics.wall":"Wall panel net area","tab.drawings":"8 drawings","tab.bom":"BOM","tab.derive":"Unified derivation","tab.api":"Technical","bom.id":"ID","bom.name":"Description","bom.unit":"Unit","bom.qty":"Qty","bom.state":"State","bom.basis":"Basis","draw.companyName":"ZhongSai Steel","draw.projectName":"ZhongSai Steel Structure Scheme","bom.geometric":"Direct","bom.review":"TBC by engineer","derive.hint":"The 21 items above are computed once in the shared derivation layer and reused by the 3D scene, drawings and BOM \u2014 no second derivation.","toast.applied":"Rebuilt: 3D / drawings / BOM in sync","toast.clamped":"Out of range \u2014 clamped to limits","cta.title":"Your preliminary scheme is ready \u2014 next steps","cta.sub":"This is scheme-level preliminary material, not for construction or permit submission. Review and pricing are confirmed by engineers; no price is shown on this page.","cta.review":"Have this scheme reviewed by our engineers","cta.reviewHint":"Export the BOM CSV or drawing DXF below, then upload it in the form","cta.quote":"Request pricing from this list","cta.quoteHint":"WhatsApp \xB7 current dimensions pre-filled"}},Is="zh";function rl(n){return Is=n==="en"?"en":"zh",typeof document<"u"&&(document.documentElement.lang=Is==="en"?"en":"zh-CN"),Is}function ui(){return Is}function Ye(n,e){let t=sa[Is][n];if(t!=null)return t;let i=sa.zh[n];return i??e??n}function al(n=document){for(let e of n.querySelectorAll("[data-i18n]")){let t=e.getAttribute("data-i18n"),i=Ye(t,null);i!==null&&(e.textContent=i)}for(let e of n.querySelectorAll("[data-i18n-aria]")){let t=e.getAttribute("data-i18n-aria"),i=Ye(t,null);i!==null&&e.setAttribute("aria-label",i)}}var ol="1.0.0",Oh={site:[0,.16],frame:[.16,.55],envelope:[.55,.86],complete:[.86,1]},d_=250,Ji={steel:10135218,pendulum:7306636,purlin:11055805,roof:5074847,wall:14870510,glass:9422568,door:3555404,gutter:12174027,bolt:13148474,ground:14673121,site:8359839},yx=new Set(Object.keys(Ji)),aa={"outside-hero":{kind:"outside",bearing:32,pitch:15,zoom:.95,label:"\u900F\u89C6\u603B\u89C8"},"outside-front":{kind:"outside",bearing:0,pitch:6,zoom:.92,label:"1 \u8F74\u6B63\u89C6"},"outside-plan":{kind:"outside",bearing:24,pitch:62,zoom:.86,label:"\u9AD8\u4F4D\u4FEF\u77B0"},"inside-entry":{kind:"inside",eye:[.09,.42,.5],yaw:84,label:"\u5165\u53E3\u5185\u4FA7"},"inside-midspan":{kind:"inside",eye:[.5,.42,.5],yaw:84,label:"\u8DE8\u4E2D\u5185\u4FA7"},"inside-bay":{kind:"inside",eye:[.3,.42,.18],yaw:58,label:"\u67F1\u5217\u5185\u4FA7"}},f_=["build","explode","inside"],p_=["both","frame","shell","hidden"],Fh=Math.PI/3,Bh=Math.PI/9,m_=1e-6,ll=new D,g_=new D,__=new D,cl=new lt,ra=new yn,x_=new D,vx=new Be;function Ds(n){return new D(n[0],n[1],n[2])}function di(n){return n*Math.PI/180}function fi(n,e,t){return Math.min(t,Math.max(e,n))}function y_(){let n=new oi(1,1,1),e=new ws(.5,.5,1,8,1);e.rotateZ(-Math.PI/2);let t=new ws(.5,.5,1,8,1),i=new Ts,s=.5,r=.15,a=.05;i.moveTo(-s,-.5),i.lineTo(s,-.5),i.lineTo(s,-.5+r),i.lineTo(a,-.5+r),i.lineTo(a,.5-r),i.lineTo(s,.5-r),i.lineTo(s,.5),i.lineTo(-s,.5),i.lineTo(-s,.5-r),i.lineTo(-a,.5-r),i.lineTo(-a,-.5+r),i.lineTo(-s,-.5+r),i.closePath();let o=new Zr(i,{depth:1,bevelEnabled:!1,steps:1});o.translate(0,0,-.5),o.rotateY(Math.PI/2),o.computeVertexNormals();let l=new Float32Array([0,0,0,0,0,1,0,1,.5,1,0,0,1,0,1,1,1,.5]),c=[0,2,1,3,4,5,0,1,4,0,4,3,1,2,5,1,5,4,2,0,3,2,3,5],h=new Wt;return h.setAttribute("position",new Bt(l,3)),h.setIndex(c),h.computeVertexNormals(),{plate:n,rod:e,bolt:t,ibeam:o,gable:h}}function zh(n,e){let t=x_,i=cl;if(n.geometryKey==="gable"){let s=Ds(n.origin||[0,0,0]),r=n.size||[.05,1,1],a=s[0]>1e-6?-r[0]:r[0];i.makeRotationY(0),t.set(a,r[1],r[2]),i.compose(s,ra.set(0,0,0,1),t)}else if(n.geometryKey==="bolt"){let s=Ds(n.a),r=Ds(n.b),a=s.distanceTo(r),o=(n.w||.05)*2;i.compose(ll.addVectors(s,r).multiplyScalar(.5),ra.set(0,0,0,1),t.set(o,a,o))}else{let s=Ds(n.a),r=Ds(n.b),a=ll.subVectors(r,s),o=a.length()||m_,l=a.normalize(),c=g_.crossVectors(l,new D(0,1,0));c.lengthSq()<1e-8&&c.set(0,0,1),c.normalize();let h=__.crossVectors(c,l).normalize();cl.makeBasis(l,h,c),ra.setFromRotationMatrix(cl);let d=n.h||.05,f=n.w||.05,m=n.geometryKey==="rod";t.set(o,m?f*2:d,m?f*2:f),i.compose(ll.addVectors(s,r).multiplyScalar(.5),ra,t)}return e>0&&n.explode&&(i.elements[12]+=n.explode[0]*e,i.elements[13]+=n.explode[1]*e,i.elements[14]+=n.explode[2]*e),i}var Ns=null,hl=class{constructor(){this._mounted=!1,this._disposed=!1,this._container=null,this._renderer=null,this._scene=null,this._camera=null,this._geoms=null,this._groupMap=new Map,this._materials=new Map,this._ground=null,this._site=null,this._params=null,this._derived=null,this._structure=null,this._hash="",this._partIndex=new Map,this._colors={roof:Ji.roof,wall:Ji.wall},this._listeners=new Map,this._tier="high",this._dprCap=2,this._reduced=!1,this._state={mounted:!1,mode:"build",progress:0,phase:"site",selectedPartId:null,viewpoint:"outside-hero",quality:"high",paused:!1,reducedMotion:!1,visibility:"both",explode:0,fallback:!1},this._cam={kind:"outside",bearing:di(32),pitch:di(15),dist:70,target:[0,0,0]},this._inside={yaw:0,pitch:0},this._transition=null,this._explodeAnim=null,this._buildAnim=null,this._raf=0,this._rafCount=0,this._frameTimes=[],this._fps=0,this._stats={calls:0,triangles:0},this._dirtyMatrix=!0,this._matrixFactor=0,this._offscreen=!1,this._io=null,this._onVis=null,this._onCtxLost=null,this._onCtxRestored=null,this._onResize=null,this._pointer=null,this._zeroTimer=0,this._tick=this._tick.bind(this)}on(e,t){if(typeof t!="function")throw new mt("E_INVALID_ARG","on(type, cb) \u9700\u8981\u51FD\u6570");return this._listeners.has(e)||this._listeners.set(e,new Set),this._listeners.get(e).add(t),this}off(e,t){let i=this._listeners.get(e);return i&&(t?i.delete(t):i.clear()),this}_emit(e,t){let i=this._listeners.get(e);if(i)for(let s of Array.from(i))try{s(t)}catch(r){e!=="error"&&this._emit("error",{code:"E_INVALID_ARG",message:"listener \u5F02\u5E38",detail:String(r)})}}mount(e,t={}){if(this._disposed)throw new mt("E_DISPOSED","\u5B9E\u4F8B\u5DF2\u9500\u6BC1");if(this._mounted)throw new mt("E_DUPLICATE_INSTANCE","\u5355\u9875\u9762\u53EA\u5141\u8BB8\u4E00\u4E2A\u573A\u666F\u5B9E\u4F8B");if(!e||typeof e.appendChild!="function")throw new mt("E_INVALID_ARG","mount \u9700\u8981\u5BB9\u5668 DOM");let i=ia(),s=t.tier||i.tier;if(this._tier=s,this._dprCap=s==="high"?2:s==="mid"?1.5:1,this._reduced=!!(t.reducedMotion??i.reducedMotion),this._state.reducedMotion=this._reduced,this._state.quality=s,!i.supported)throw this._state.fallback=!0,this._emit("fallback",{reason:"no-webgl",message:"\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u5207\u6362\u9759\u6001\u56FE\u7EB8\u89C6\u56FE"}),new mt("E_ENV_NO_WEBGL","\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301 WebGL");let r=Math.max(1,e.clientWidth||0),a=Math.max(1,e.clientHeight||0),o;try{o=new Ms({antialias:s!=="low",alpha:!1,powerPreference:s==="high"?"high-performance":"default",preserveDrawingBuffer:!1})}catch(l){throw this._state.fallback=!0,this._emit("fallback",{reason:"init-failed",message:"\u6E32\u67D3\u5668\u521D\u59CB\u5316\u5931\u8D25"}),new mt("E_ENGINE_LOAD_FAILED","\u6E32\u67D3\u5668\u521D\u59CB\u5316\u5931\u8D25",String(l))}return o.setPixelRatio(Math.min(window.devicePixelRatio||1,this._dprCap)),o.setSize(r,a,!1),o.outputColorSpace=yt,o.shadowMap.enabled=s==="high",o.shadowMap.type=jo,o.domElement.style.width="100%",o.domElement.style.height="100%",o.domElement.style.display="block",o.domElement.style.touchAction="none",o.domElement.setAttribute("data-i18n-aria","aria.canvas"),o.domElement.setAttribute("aria-label",Ye("aria.canvas")),o.domElement.setAttribute("role","img"),this._renderer=o,this._container=e,e.appendChild(o.domElement),this._scene=new zr,this._scene.background=new Be(15659765),this._camera=new Ft(45,r/a,.4,900),this._geoms=y_(),this._buildLights(),this._params=sn(t.params||this._params||{}).params,this._rebuild(t.reason||"mount"),this.mountViewpoint=t.viewpoint||"outside-hero",this._applyViewpointImmediate(this.mountViewpoint),this._bindEvents(),this._mounted=!0,this._state.mounted=!0,this._state.paused=!1,this._state.mode==="build"&&(this._state.progress=1,this._revealAll()),this._renderOnceNow(),this._emit("qualityChange",{tier:s,dpr:o.getPixelRatio(),shadows:o.shadowMap.enabled,reason:"init"}),this._emit("ready",{apiVersion:ol,params:this._params,hash:this._hash}),(r<=1||a<=1)&&this._startZeroSizeWatch(),this}_buildLights(){let e=new Kr(16777215,12174284,2.1);this._scene.add(e);let t=new Jr(16777215,2);if(t.position.set(-40,70,-34),t.target.position.set(30,0,15),this._tier==="high"){t.castShadow=!0,t.shadow.mapSize.set(2048,2048);let i=90;t.shadow.camera.left=-i,t.shadow.camera.right=i,t.shadow.camera.top=i,t.shadow.camera.bottom=-i,t.shadow.camera.near=1,t.shadow.camera.far=260,t.shadow.bias=-6e-4,t.shadow.normalBias=.06}this._scene.add(t),this._scene.add(t.target),this._sun=t}_material(e){let t=this._materials.get(e);if(t)return t;let i=e==="roof"?this._colors.roof:e==="wall"?this._colors.wall:Ji[e]??10066329,s=e==="glass",r=e==="steel"||e==="purlin"||e==="pendulum",a=new Ps({color:i,roughness:r?.55:.86,metalness:r?.45:.05,side:ln,transparent:s,opacity:s?.42:1,depthWrite:!s});return e==="glass"&&(a.emissive=new Be(1785170)),this._materials.set(e,a),a}_rebuild(e){let t=sn(this._params);if(!t.ok)throw new mt("E_INVALID_ARG","\u53C2\u6570\u4E0D\u5408\u6CD5",t.errors);this._params=t.params,this._derived=Nh(this._params),this._structure=Ws(this._params,this._derived),this._hash=Uh(this._params),this._partIndex=new Map(this._structure.parts.map(i=>[i.id,i])),this._state.selectedPartId&&!this._partIndex.has(this._state.selectedPartId)&&(this._state.selectedPartId=null),this._buildGraph(),this._layoutGround(),this._state.mode==="build"&&this._reveal(),this._rebuildCount=(this._rebuildCount||0)+1,this._lastReason=e||"init"}_clearGraph(){for(let e of this._groupMap.values())this._scene.remove(e.mesh),e.mesh.dispose();this._groupMap.clear()}_buildGraph(){this._clearGraph();let e=this._structure.members,t=new Map;for(let s of e){let r=Oh[s.phase]?s.phase:"frame";t.has(r)||t.set(r,[]),t.get(r).push(s)}for(let[s,r]of t){r.sort((c,h)=>c.order-h.order);let[a,o]=Oh[s],l=(o-a)/Math.max(1,r.length);r.forEach((c,h)=>{c._at=a+l*(h+1)})}let i=new Map;for(let s of e){let r=`${s.geometryKey}|${s.colorKey}`;i.has(r)||i.set(r,[]),i.get(r).push(s)}for(let[s,r]of i){r.sort((g,x)=>g._at-x._at||g.order-x.order);let[a,o]=s.split("|"),l=this._geoms[a]||this._geoms.plate,c=this._material(o),h=new Vr(l,c,r.length);h.name=`inst:${s}`,h.frustumCulled=!1,h.matrixAutoUpdate=!1,h.count=0,h.instanceMatrix.setUsage(bh);let d=new Set(["frame","purlin","bracing","fastener"]),f=r.every(g=>d.has(g.group))?"frame":"shell";h.castShadow=this._tier==="high"&&f==="frame",h.receiveShadow=!1,h.userData.key=s,h.userData.visClass=f,h.userData.colorKey=o;let m=new Be(16777215);for(let g=0;g<r.length;g++)h.setMatrixAt(g,zh(r[g],0)),h.setColorAt(g,m);this._scene.add(h),this._groupMap.set(s,{key:s,mesh:h,members:r,visClass:f,colorKey:o})}this._dirtyMatrix=!0,this._applyVisibility(),this._applyColors()}_layoutGround(){let{length:e,width:t}=this._params.building,i=new D(e/2,0,t/2);this._ground||(this._ground=new Ht(new bs(1,1),new Ps({color:Ji.ground,roughness:.96,metalness:0})),this._ground.rotation.x=-Math.PI/2,this._ground.receiveShadow=this._tier==="high",this._scene.add(this._ground));let s=e+Math.max(24,t*.9),r=t+Math.max(24,t*.9);this._ground.scale.set(s,r,1),this._ground.position.set(e/2,-.02,t/2);let a=[],o=2.6;if(a.push(new D(-o,.03,-o),new D(e+o,.03,-o)),a.push(new D(e+o,.03,t+o),new D(-o,.03,t+o)),a.push(new D(-o,.03,-o)),this._site)this._site.geometry.dispose(),this._site.geometry=new Wt().setFromPoints(a);else{let l=new Wt().setFromPoints(a);this._site=new Hr(l,new Ss({color:Ji.site,transparent:!0,opacity:.85})),this._scene.add(this._site)}this._sceneCenter=i}_applyVisibility(){let e=this._state.visibility;for(let t of this._groupMap.values())e==="hidden"?t.mesh.visible=!1:e==="both"?t.mesh.visible=!0:e==="frame"?t.mesh.visible=t.visClass==="frame":t.mesh.visible=t.visClass==="shell";this._site&&(this._site.visible=e!=="hidden"),this._ground&&(this._ground.visible=!0),this._requestRender()}_applyColors(){let e=this._materials.get("roof"),t=this._materials.get("wall");e&&e.color.set(this._colors.roof),t&&t.color.set(this._colors.wall);for(let i of this._groupMap.values())(i.colorKey==="roof"||i.colorKey==="wall")&&i.mesh.material.color.set(this._colors[i.colorKey]);this._requestRender()}_reveal(){let e=this._state.progress;for(let t of this._groupMap.values()){let i=0;for(let s=0;s<t.members.length&&t.members[s]._at<=e+1e-9;s++)i++;t.mesh.count=i}this._site&&(this._site.visible=this._state.visibility!=="hidden"&&e>0),this._requestRender()}_revealAll(){for(let e of this._groupMap.values())e.mesh.count=e.members.length}_applyExplode(e){let t=fi(e,0,1.6);this._matrixFactor=t;for(let i of this._groupMap.values()){t===0&&this._forceZeroWrite;for(let s=0;s<i.members.length;s++)i.mesh.setMatrixAt(s,zh(i.members[s],t));i.mesh.instanceMatrix.needsUpdate=!0}this._requestRender()}_applySelectionColor(){let e=this._state.selectedPartId,t=new Be(16747069),i=new Be(16777215);for(let s of this._groupMap.values()){for(let r=0;r<s.members.length;r++){let a=s.members[r];s.mesh.setColorAt(r,e&&a.partId===e?t:i)}s.mesh.instanceColor&&(s.mesh.instanceColor.needsUpdate=!0)}this._requestRender()}_siteDims(){let{length:e,width:t,eaveHeight:i}=this._params.building;return{L:e,W:t,H:i}}_resolveView(e){let t=aa[e];if(!t)return null;let{L:i,W:s,H:r}=this._siteDims();if(t.kind==="outside"){let c=[i/2,r*.52,s/2],h=di(t.bearing),d=di(t.pitch),f=(Math.max(i,s*1.35)*.8+18)*t.zoom,m=Math.cos(d),g=[c[0]-Math.sin(h)*m*f,c[1]+Math.sin(d)*f,c[2]-Math.cos(h)*m*f];return{id:e,kind:"outside",pos:g,look:c,bearing:h,pitch:d,dist:f,target:c}}let a=[i*t.eye[0],Math.min(1.72,r*.45),s*t.eye[2]],o=di(t.yaw),l=[Math.sin(o),0,Math.cos(o)];return{id:e,kind:"inside",pos:a,look:[a[0]+l[0],a[1],a[2]+l[2]],eye:a,yaw:o}}_applyCamParams(e){e.kind==="outside"?this._cam={kind:"outside",target:e.target.slice(),bearing:e.bearing,pitch:e.pitch,dist:e.dist,id:e.id}:(this._cam={kind:"inside",eye:e.eye.slice(),yaw:e.yaw,id:e.id},this._inside.yaw=0,this._inside.pitch=0),this._state.viewpoint=e.id}_applyViewpointImmediate(e){let t=this._resolveView(e);if(!t)throw new mt("E_UNSUPPORTED_VIEWPOINT",`\u672A\u77E5\u89C2\u5BDF\u70B9 ${e}`,{id:e});return this._transition=null,this._applyCamParams(t),this._applyCamera(),this._requestRender(),t}_ease(e){return e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2}_transitionTo(e){let t=this._resolveView(e);if(!t)throw new mt("E_UNSUPPORTED_VIEWPOINT",`\u672A\u77E5\u89C2\u5BDF\u70B9 ${e}`,{id:e});let i=this._reduced?0:620,s=this._camera.position.clone(),r=(this._lookPoint||new D).clone(),a=new D(...t.pos),o=new D(...t.look);if(i===0){this._applyCamParams(t),this._applyCamera(),this._emit("viewpointChange",{viewpoint:e,reason:"user"}),this._requestRender();return}this._transition={id:e,fromPos:s,toPos:a,fromLook:r,toLook:o,t0:performance.now(),dur:i,ease:l=>this._ease(l),view:t},this._requestRender()}_applyCamera(){if(!this._camera)return;let e=this._cam;if(e.kind==="outside"){let t=Math.cos(e.pitch),i=new D(e.target[0],e.target[1],e.target[2]);this._camera.position.set(i.x+Math.sin(e.bearing)*t*e.dist,i.y+Math.sin(e.pitch)*e.dist,i.z+Math.cos(e.bearing)*t*e.dist),this._camera.lookAt(i),this._lookPoint=i}else{let t=new D(e.eye[0],e.eye[1],e.eye[2]),i=e.yaw+this._inside.yaw,s=this._inside.pitch,r=new D(Math.sin(i)*Math.cos(s),Math.sin(s),Math.cos(i)*Math.cos(s));this._camera.position.copy(t);let a=t.clone().add(r);this._camera.lookAt(a),this._lookPoint=a}}_requestRender(){!this._mounted||this._state.paused||this._offscreen||this._disposed||typeof document<"u"&&document.hidden||this._raf||(this._raf=requestAnimationFrame(this._tick))}_tick(e){if(this._raf=0,!this._mounted||this._state.paused||this._disposed)return;this._rafCount++;let t=performance.now();this._fpsFrames=(this._fpsFrames||0)+1,this._fpsWindowStart?t-this._fpsWindowStart>=1e3&&(this._fps=this._fpsFrames*1e3/(t-this._fpsWindowStart),this._fpsFrames=0,this._fpsWindowStart=t):this._fpsWindowStart=t;let i=!1;if(this._buildAnim){let s=this._buildAnim;this._offscreen||typeof document<"u"&&document.hidden?s.last=null:(s.last!=null&&(s.acc+=Math.min(d_,Math.max(0,t-s.last))),s.last=t);let r=Math.min(1,s.acc/s.dur),a=s.from+(1-s.from)*this._ease(r);this._setProgress(a),r>=1?(this._buildAnim=null,this._emit("buildComplete",{progress:1})):i=!0}if(this._explodeAnim){let s=this._explodeAnim,r=Math.min(1,(t-s.t0)/s.dur),a=s.from+(s.to-s.from)*this._ease(r);this._state.explode=a,this._applyExplode(a),r>=1?this._explodeAnim=null:i=!0}if(this._transition){let s=this._transition,r=this._ease(Math.min(1,(t-s.t0)/s.dur));if(this._camera.position.lerpVectors(s.fromPos,s.toPos,r),this._lookPoint=new D().lerpVectors(s.fromLook,s.toLook,r),this._camera.lookAt(this._lookPoint),r>=1){let a=s.view;this._transition=null,this._applyCamParams(a),this._applyCamera(),this._emit("viewpointChange",{viewpoint:s.id,reason:"user"})}else i=!0}else this._buildAnim||this._applyCamera();if(this._renderer&&this._scene&&this._camera){this._renderer.render(this._scene,this._camera);let s=this._renderer.info;this._stats={calls:s.render.calls,triangles:s.render.triangles}}i&&!this._offscreen&&(this._raf=requestAnimationFrame(this._tick))}_renderOnceNow(){this._renderer&&(this._applyCamera(),this._renderer.render(this._scene,this._camera),this._stats={calls:this._renderer.info.render.calls,triangles:this._renderer.info.render.triangles})}_startZeroSizeWatch(){let e=performance.now(),t=()=>{if(!this._mounted||this._disposed)return;let i=this._container.clientWidth||0,s=this._container.clientHeight||0;if(i>1&&s>1){this._resize(i,s),this._zeroTimer=0;return}if(performance.now()-e>3e3){this._zeroTimer=0,this._state.fallback=!0,this._emit("fallback",{reason:"container-zero",message:"\u5BB9\u5668\u5C3A\u5BF8\u4E3A 0\uFF0C\u5DF2\u5207\u6362\u9759\u6001\u89C6\u56FE"}),this._emit("error",{code:"E_CONTAINER_ZERO",message:"\u5BB9\u5668\u5C3A\u5BF8\u4E3A 0"});return}this._zeroTimer=requestAnimationFrame(t)};this._zeroTimer=requestAnimationFrame(t)}_resize(e,t){this._renderer&&(this._renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this._dprCap)),this._renderer.setSize(e,t,!1),this._camera.aspect=e/Math.max(1,t),this._camera.updateProjectionMatrix(),this._requestRender())}_bindEvents(){let e=this._renderer.domElement;this._onResize=()=>{if(!this._container)return;let a=this._container.clientWidth||0,o=this._container.clientHeight||0;a<1||o<1||this._resize(a,o)},typeof ResizeObserver<"u"?(this._ro=new ResizeObserver(this._onResize),this._ro.observe(this._container)):window.addEventListener("resize",this._onResize),typeof IntersectionObserver<"u"&&(this._io=new IntersectionObserver(a=>{let o=a[0];this._offscreen=!o.isIntersecting,this._offscreen?(this._buildAnim&&!this._buildPauseAt&&(this._buildPauseAt=performance.now()),this._buildAnim&&(this._buildAnim.last=null),this._raf&&(cancelAnimationFrame(this._raf),this._raf=0)):(this._buildPauseAt=0,this._requestRender()),this._emit("visibilityChange",{visible:!this._offscreen})},{threshold:.05}),this._io.observe(this._container)),this._onVis=()=>{document.hidden?(this._buildAnim&&(this._buildAnim.last=null),this._raf&&(cancelAnimationFrame(this._raf),this._raf=0)):this._requestRender()},document.addEventListener("visibilitychange",this._onVis);let t=a=>{if(!(a.button!==void 0&&a.button!==0)){this._pointer={x:a.clientX,y:a.clientY,moved:0,id:a.pointerId},this._transition=null;try{e.setPointerCapture(a.pointerId)}catch{}}},i=a=>{let o=this._pointer;if(!o)return;let l=a.clientX-o.x,c=a.clientY-o.y;o.x=a.clientX,o.y=a.clientY,o.moved+=Math.abs(l)+Math.abs(c),!(o.moved<3)&&(this._cam.kind==="outside"?(this._cam.bearing+=l*.0052,this._cam.pitch=fi(this._cam.pitch+c*.0042,di(4),di(84))):(this._inside.yaw=fi(this._inside.yaw-l*.0032,-Fh,Fh),this._inside.pitch=fi(this._inside.pitch-c*.0026,-Bh,Bh)),this._emit("cameraChange",{kind:this._cam.kind,viewpoint:this._state.viewpoint}),this._requestRender())},s=a=>{let o=this._pointer;this._pointer=null;try{e.releasePointerCapture(a.pointerId)}catch{}o&&o.moved<6&&this._pick(a)},r=a=>{if(this._cam.kind!=="outside")return;a.preventDefault();let o=Math.exp(a.deltaY*.0012),{L:l,W:c}=this._siteDims();this._cam.dist=fi(this._cam.dist*o,Math.max(l,c)*.16,Math.max(l,c)*3.2+160),this._emit("cameraChange",{kind:"outside",viewpoint:this._state.viewpoint}),this._requestRender()};e.addEventListener("pointerdown",t),e.addEventListener("pointermove",i),e.addEventListener("pointerup",s),e.addEventListener("pointercancel",()=>{this._pointer=null}),e.addEventListener("wheel",r,{passive:!1}),this._onCtxLost=a=>{a.preventDefault(),this._emit("error",{code:"E_CONTEXT_LOST",message:"WebGL \u4E0A\u4E0B\u6587\u4E22\u5931"}),this._emit("fallback",{reason:"context-lost",message:"\u6E32\u67D3\u4E0A\u4E0B\u6587\u4E22\u5931\uFF0C\u5DF2\u5207\u6362\u9759\u6001\u89C6\u56FE"})},this._onCtxRestored=()=>this._requestRender(),e.addEventListener("webglcontextlost",this._onCtxLost,!1),e.addEventListener("webglcontextrestored",this._onCtxRestored,!1),this._handlers={down:t,move:i,up:s,wheel:r}}_pick(e){if(!this._camera)return;let t=this._renderer.domElement.getBoundingClientRect(),i=new fe((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),s=new jr;s.setFromCamera(i,this._camera);let r=[];for(let o of this._groupMap.values())o.mesh.visible&&o.mesh.count>0&&r.push(o.mesh);let a=s.intersectObjects(r,!1);if(a.length){let o=a[0],l=o.object.userData.key,c=this._groupMap.get(l),h=c&&c.members[o.instanceId];this.selectPart(h?h.partId:null),this._emit("partProject",{partId:h?h.partId:null,x:e.clientX-t.left,y:e.clientY-t.top})}else this.selectPart(null),this._emit("partProject",{partId:null,x:e.clientX-t.left,y:e.clientY-t.top})}interruptBuild(){return this._buildAnim?(this._buildAnim=null,this._buildPauseAt=0,this._setProgress(1),this._requestRender(),!0):(this._buildPauseAt=0,!1)}setMode(e){if(this._assertMounted(),!f_.includes(e))throw new mt("E_INVALID_ARG",`\u672A\u77E5\u6A21\u5F0F ${e}`,{mode:e});if(e!==this._state.mode&&this.interruptBuild(),e===this._state.mode)return this.getState();let t=this._state.mode;return e==="inside"?(this._applyViewpointImmediate("inside-entry"),this._emit("viewpointChange",{viewpoint:"inside-entry",reason:"mode"})):t==="inside"&&(this._applyViewpointImmediate("outside-hero"),this._emit("viewpointChange",{viewpoint:"outside-hero",reason:"mode"})),this._state.mode=e,e==="explode"?this._animateExplode(1):e==="build"?(this._animateExplode(0),this._state.progress=1,this._revealAll()):(this._animateExplode(0),this._revealAll()),this._emit("modeChange",{mode:e,previous:t,viewpoint:this._state.viewpoint}),this._requestRender(),this.getState()}_animateExplode(e){let t=this._state.explode||0;if(this._reduced||Math.abs(e-t)<.02){this._state.explode=e,this._applyExplode(e),this._emit("progressChange",{progress:this._state.progress,phase:this._state.phase,explode:e});return}this._explodeAnim={from:t,to:e,t0:performance.now(),dur:560},this._requestRender()}setExplode(e){this._assertMounted();let t=fi(Number(e)||0,0,1);return this._explodeAnim=null,this._state.explode=t,this._applyExplode(t),t}setProgress(e){return this._assertMounted(),this._buildAnim=null,this._setProgress(fi(Number(e)||0,0,1)),this._state.progress}_setProgress(e){let t=this._state.phase;this._state.progress=e,this._state.phase=e>=.86?"complete":e>=.55?"envelope":e>=.16?"frame":"site",this._reveal(),this._emit("progressChange",{progress:e,phase:this._state.phase,phaseChanged:t!==this._state.phase})}playBuild(){this._assertMounted(),this._state.mode!=="build"&&this.setMode("build"),this._buildPauseAt=0,this._setProgress(0);let e=this._reduced?0:9e3;return e===0?this._setProgress(1):this._buildAnim={t0:performance.now(),dur:e,from:0,acc:0,last:null},this._requestRender(),this._emit("buildStart",{duration:e}),e}selectPart(e){if(this._assertMounted(),e!=null&&!this._partIndex.has(e))throw new mt("E_INVALID_PART",`\u672A\u77E5\u6784\u4EF6 ${e}`,{partId:e});let t=e??null;this._state.selectedPartId=t,this._applySelectionColor();let i=t?this._partIndex.get(t):null;return this._emit("partSelect",{partId:t,part:i,reason:"user"}),i}projectPart(e){if(this._assertMounted(),!this._partIndex.has(e))throw new mt("E_INVALID_PART",`\u672A\u77E5\u6784\u4EF6 ${e}`,{partId:e});let t=this._structure.members.find(r=>r.partId===e);if(!t)return null;let i=t.geometryKey==="gable"?new D(t.origin[0],t.origin[1]+(t.size?.[1]||1)/2,t.origin[2]+(t.size?.[2]||1)/2):new D((t.a[0]+t.b[0])/2,(t.a[1]+t.b[1])/2,(t.a[2]+t.b[2])/2);i.project(this._camera);let s=this._renderer.domElement.getBoundingClientRect();return{partId:e,x:(i.x+1)*.5*s.width,y:(-i.y+1)*.5*s.height,visible:i.z>-1&&i.z<1}}goToViewpoint(e){this._assertMounted(),this.interruptBuild();let t=aa[e];if(!t)throw new mt("E_UNSUPPORTED_VIEWPOINT",`\u672A\u77E5\u89C2\u5BDF\u70B9 ${e}`,{id:e});if(t.kind==="inside"&&this._state.mode!=="inside")throw new mt("E_UNSUPPORTED_VIEWPOINT","\u5185\u90E8\u89C2\u5BDF\u70B9\u4EC5\u5728 inside \u6A21\u5F0F\u4E0B\u53EF\u7528",{id:e,mode:this._state.mode});if(t.kind==="outside"&&this._state.mode==="inside")throw new mt("E_UNSUPPORTED_VIEWPOINT","\u5185\u90E8\u6A21\u5F0F\u8BF7\u5148\u9000\u51FA\u518D\u5207\u5916\u90E8\u89C2\u5BDF\u70B9",{id:e,mode:this._state.mode});return this._transitionTo(e),this._state.viewpoint=e,e}resetView(e="all"){return this._assertMounted(),(e==="camera"||e==="all")&&(this._applyViewpointImmediate(this._state.mode==="inside"?"inside-entry":"outside-hero"),this._emit("viewpointChange",{viewpoint:this._state.viewpoint,reason:"reset"})),(e==="selection"||e==="all")&&this.selectPart(null),this._requestRender(),this.getState()}setVisibility(e){if(this._assertMounted(),this.interruptBuild(),!p_.includes(e))throw new mt("E_INVALID_ARG",`\u672A\u77E5\u53EF\u89C1\u6027 ${e}`,{v:e});return this._state.visibility=e,this._applyVisibility(),e}setColors(e={}){this._assertMounted();for(let t of["roof","wall"])if(e[t]!=null){let i=new Be(e[t]);this._colors[t]=i.getHex()}return this._applyColors(),{...this._colors}}setParams(e,t={}){this._assertMounted();let i=kh(this._params,e||{}),s=sn(i),r={hash:this._hash,stats:this._structure?this._structure.stats:null};if(this._params=i,this._rebuild(t.reason||"setParams"),r.hash===this._hash)return{changed:!1,hash:this._hash,params:this._params,stats:this._structure.stats};this._state.mode!=="inside"&&this._refit(),this._applyExplode(this._state.explode||0),this._reveal();let a={hash:this._hash,params:this._params,derived:this._derived,stats:this._structure.stats,previous:r.stats,errors:s.errors,reason:t.reason||"setParams"};return this._emit("structureChange",a),this._requestRender(),a}_refit(){let{L:e,W:t,H:i}=this._siteDims();if(this._cam.kind!=="outside")return;let s=(Math.max(e,t*1.35)*.8+18)*(aa[this._state.viewpoint]?.zoom||.95);this._cam.target=[e/2,i*.52,t/2],this._cam.dist=s,this._applyCamera()}setReducedMotion(e){if(this._reduced=!!e,this._state.reducedMotion=this._reduced,this._reduced){if(this._buildAnim&&(this._buildAnim=null,this._setProgress(1)),this._explodeAnim){let t=this._explodeAnim.to;this._explodeAnim=null,this._state.explode=t,this._applyExplode(t)}if(this._transition){let t=this._transition;this._transition=null,this._applyCamParams(t.view),this._applyCamera(),this._emit("viewpointChange",{viewpoint:t.id,reason:"reduced-motion"})}}return this._requestRender(),this._reduced}pause(){return this._state.paused=!0,this._raf&&(cancelAnimationFrame(this._raf),this._raf=0),this._state.paused}resume(){return this._state.paused=!1,this._requestRender(),!0}getState(){let e=this._state;return Object.freeze({mounted:e.mounted,mode:e.mode,progress:e.progress,phase:e.phase,selectedPartId:e.selectedPartId,viewpoint:e.viewpoint,quality:e.quality,paused:e.paused,reducedMotion:e.reducedMotion,visibility:e.visibility,explode:e.explode,fallback:e.fallback,hash:this._hash,apiVersion:ol})}getDiagnostics(){let e=this._renderer,t=e?e.info:null;return{apiVersion:ol,hash:this._hash,tier:this._tier,dpr:e?e.getPixelRatio():0,shadows:!!(e&&e.shadowMap.enabled),fps:Math.round(this._fps*10)/10,rafTotal:this._rafCount,rafPending:!!this._raf,renderCalls:this._stats.calls,triangles:this._stats.triangles,memory:t?{geometries:t.memory.geometries,textures:t.memory.textures}:null,instances:Array.from(this._groupMap.values()).reduce((i,s)=>i+s.members.length,0),groups:this._groupMap.size,drawBudget:{calls:this._stats.calls,limitMid:40,limitHigh:70},parts:this._partIndex.size,derived:this._derived?{frames:this._derived.frames,columns:this._derived.columns}:null,members:this._structure?this._structure.members.length:0,stats:this._structure?this._structure.stats:null,rebuilds:this._rebuildCount||0,offscreen:this._offscreen,heap:typeof performance<"u"&&performance.memory?performance.memory.usedJSHeapSize:null}}_assertMounted(){if(this._disposed)throw new mt("E_DISPOSED","\u5B9E\u4F8B\u5DF2\u9500\u6BC1");if(!this._mounted)throw new mt("E_INVALID_ARG","\u573A\u666F\u5C1A\u672A mount")}dispose(){if(this._disposed)return!0;this._disposed=!0,this._mounted=!1,this._state.mounted=!1,this._raf&&cancelAnimationFrame(this._raf),this._zeroTimer&&cancelAnimationFrame(this._zeroTimer),this._raf=0,this._zeroTimer=0,this._ro&&this._ro.disconnect(),this._io&&this._io.disconnect(),this._onVis&&document.removeEventListener("visibilitychange",this._onVis),this._onResize&&window.removeEventListener("resize",this._onResize);let e=this._renderer?this._renderer.domElement:null;e&&(this._handlers&&(e.removeEventListener("pointerdown",this._handlers.down),e.removeEventListener("pointermove",this._handlers.move),e.removeEventListener("pointerup",this._handlers.up),e.removeEventListener("wheel",this._handlers.wheel)),this._onCtxLost&&e.removeEventListener("webglcontextlost",this._onCtxLost),this._onCtxRestored&&e.removeEventListener("webglcontextrestored",this._onCtxRestored));for(let t of this._groupMap.values())this._scene.remove(t.mesh),t.mesh.dispose();if(this._groupMap.clear(),this._ground&&(this._scene.remove(this._ground),this._ground.geometry.dispose(),this._ground.material.dispose()),this._site&&(this._scene.remove(this._site),this._site.geometry.dispose(),this._site.material.dispose()),this._sun&&this._sun.shadow&&this._sun.shadow.map&&this._sun.shadow.map.dispose(),this._geoms){for(let t of Object.values(this._geoms))t.dispose();this._geoms=null}for(let t of this._materials.values())t.dispose();return this._materials.clear(),this._renderer&&(this._renderer.dispose(),this._renderer.forceContextLoss?.(),e&&e.parentNode&&e.parentNode.removeChild(e)),this._renderer=null,this._scene=null,this._camera=null,this._container=null,this._listeners.clear(),Ns===this&&(Ns=null),!0}};function kh(n,e){let t=Array.isArray(n)?n.slice():{...n};for(let[i,s]of Object.entries(e||{}))s&&typeof s=="object"&&!Array.isArray(s)&&n&&typeof n[i]=="object"&&!Array.isArray(n[i])?t[i]=kh(n[i],s):t[i]=s;return t}function Vh(n={}){if(Ns&&!Ns._disposed)throw new mt("E_DUPLICATE_INSTANCE","\u5DF2\u5B58\u5728\u672A\u9500\u6BC1\u7684\u573A\u666F\u5B9E\u4F8B");let e=new hl;return Ns=e,n.container&&e.mount(n.container,n),e}var bx=Object.fromEntries(Object.entries(aa).map(([n,e])=>[n,{kind:e.kind,label:e.label}]));var et={GEOMETRIC:"GEOMETRIC",ENGINEER_REVIEW:"ENGINEER_REVIEW"};var v_={"single-skin":["\u5355\u5C42\u5F69\u94A2\u677F","Single-skin steel sheet"],"double-skin":["\u53CC\u5C42\u5F69\u94A2\u677F","Double-skin steel sheet"],sandwich:["\u5939\u82AF\u677F","Sandwich panel"],none:["\u65E0","None"]};function oa(n,e="zh"){let t=v_[n];return t?e==="en"?t[1]:t[0]:String(n)}var Hh={STEEL:{zh:"\u4E3B\u4F53\u94A2\u7ED3\u6784",en:"Main steel structure"},ENVELOPE:{zh:"\u56F4\u62A4\u6750\u6599",en:"Envelope / cladding"},FITOUT:{zh:"\u914D\u5957\u6750\u6599",en:"Accessories"}},ke=n=>Math.round(n*100)/100,la=(n,e,t)=>`${n} ${n===1?e:t}`;function it(n){return{id:n.id,nameZh:n.nameZh,nameEn:n.nameEn,catZh:Hh[n.cat].zh,catEn:Hh[n.cat].en,cat:n.cat,unitZh:n.unitZh,unitEn:n.unitEn,qty:n.qty===null||n.qty===void 0?null:Number.isInteger(n.qty)?n.qty:ke(n.qty),state:n.state,basisZh:n.basisZh,basisEn:n.basisEn,noteZh:n.noteZh||"",noteEn:n.noteEn||"",hintZh:n.hintZh||"",hintEn:n.hintEn||""}}function $h(n,e,u){let t=[],i=e.length,s=e.width,r=e.eaveHeight;const zzFmt=(v,d=2)=>{let x=Number(v).toFixed(d);return x.includes(".")?x.replace(/0+$/,"").replace(/\.$/,""):x},zzDispL=x=>u?x/0.3048:x,zzDispA=x=>u?x*wl:x,zzLen=x=>u?zzFmt(zzDispL(x)):ke(x),zzArea=x=>u?zzFmt(zzDispA(x)):ke(x),zzLU=u?"ft":"m",zzAU=u?"ft\xB2":"m\xB2";t.push(it({id:"A01",cat:"STEEL",nameZh:"\u94A2\u67F1",nameEn:"Steel column",unitZh:"\u6839",unitEn:"pcs",qty:e.columns,state:et.GEOMETRIC,basisZh:`\u6980\u6570 ${e.frames} \xD7 \u6BCF\u6980\u67F1\u6570 ${e.spans+1}\uFF08${e.spans} \u8DE8\uFF0C${e.bays} \u4E2A\u67F1\u8DDD\u5747\u5206 ${zzLen(i)} ${zzLU}\uFF0C\u67F1\u8DDD ${zzLen(e.bay)} ${zzLU}\uFF09`,basisEn:`${la(e.frames,"frame","frames")} \xD7 ${la(e.spans+1,"column","columns")} per frame (${la(e.spans,"span","spans")}, ${la(e.bays,"bay","bays")} dividing ${zzLen(i)} ${zzLU} evenly, bay spacing ${zzLen(e.bay)} ${zzLU})`,noteZh:"\u4E0D\u542B\u67F1\u622A\u9762\u4E0E\u5355\u91CD\uFF0C\u89C1 A12",noteEn:"Section & weight excluded, see A12"})),t.push(it({id:"A02",cat:"STEEL",nameZh:"\u521A\u67B6\u659C\u6881",nameEn:"Portal rafter",unitZh:"\u6980",unitEn:"frames",qty:e.frames,state:et.GEOMETRIC,basisZh:`\u6BCF\u6980\u4E00\u5957\u53CC\u5761\u659C\u6881\uFF1B\u6980\u6570 = \u67F1\u8DDD\u6570 ${e.bays} + 1`,basisEn:`One gable rafter set per frame; frames = ${e.bays} bays + 1`,noteZh:`\u6881\u6BB5\u6570 ${e.frames*2} \u6BB5\uFF08\u6BCF\u6980 2 \u6BB5\uFF09\uFF0C\u5355\u6BB5\u957F\u5EA6 = \u5355\u5761\u5C55\u5F00\u957F ${zzLen(e.slopeLength)} ${zzLU}`,noteEn:`${e.frames*2} rafter segments (2 per frame), each \u2248 ${zzLen(e.slopeLength)} ${zzLU} slope length`})),t.push(it({id:"A03",cat:"STEEL",nameZh:"\u5C4B\u9762\u6AA9\u6761",nameEn:"Roof purlin",unitZh:"\u6839",unitEn:"pcs",qty:e.purlin.lines,state:et.GEOMETRIC,basisZh:`\u6CBF\u5761\u6BCF ${zzLen(e.purlin.spacing)} ${zzLU} \u4E00\u9053\uFF1A\u5355\u5761 ${e.purlin.rowsPerSlope} \u9053\uFF0C\u4E24\u5761\u5171\u7528\u5C4B\u810A\u4E00\u9053 \u2192 ${e.purlin.rowsPerSlope}\xD72-1 = ${e.purlin.lines} \u6839\uFF1B\u5355\u6839\u957F = L + 2\xD7\u5C71\u5899\u6311\u51FA = ${zzLen(i+2*n.dims.gableOverhang)} ${zzLU}`,basisEn:`Rows at ${zzLen(e.purlin.spacing)} ${zzLU} along slope: ${e.purlin.rowsPerSlope} per slope, ridge shared \u2192 ${e.purlin.rowsPerSlope}\xD72-1 = ${e.purlin.lines} lines; each ${zzLen(i+2*n.dims.gableOverhang)} ${zzLU}`,noteZh:`\u6AA9\u6761\u603B\u957F ${zzLen(e.purlin.length)} ${zzLU}`,noteEn:`Total length ${zzLen(e.purlin.length)} ${zzLU}`})),t.push(it({id:"A04",cat:"STEEL",nameZh:"\u5899\u6881",nameEn:"Wall girt",unitZh:"\u6839",unitEn:"pcs",qty:e.girt.pieces,state:et.GEOMETRIC,basisZh:`\u6CBF\u9AD8\u6BCF ${zzLen(e.girt.spacing)} ${zzLU} \u4E00\u9053\uFF1A${e.girt.rows} \u9053 \xD7 \u56DB\u9762\u5899 = ${e.girt.rows}\xD74 = ${e.girt.pieces} \u6839\uFF1B\u603B\u957F = \u9053\u6570 \xD7 \u5468\u957F ${zzLen(e.perimeter)} ${zzLU} = ${zzLen(e.girt.length)} ${zzLU}`,basisEn:`Rows at ${zzLen(e.girt.spacing)} ${zzLU}: ${e.girt.rows} rows \xD7 4 walls = ${e.girt.pieces}; total = ${zzLen(e.girt.length)} ${zzLU} along ${zzLen(e.perimeter)} ${zzLU} perimeter`})),t.push(it({id:"A05",cat:"STEEL",nameZh:"\u67F1\u95F4\u652F\u6491",nameEn:"Column bracing",unitZh:"\u6839",unitEn:"pcs",qty:e.brace.diagonals,state:et.GEOMETRIC,basisZh:`\u652F\u6491\u8DE8 ${e.brace.bays.join("/")}\uFF08\u7AEF\u8DE8 + \u6BCF\u9694 ${n.structure.braceEveryN} \u8DE8\uFF09\xD7 \u4E24\u4FA7\u67F1\u5217 \xD7 \u6BCF\u5904 X \u6491 2 \u6839 = ${e.brace.bays.length}\xD72\xD72 = ${e.brace.diagonals} \u6839\uFF1B\u5355\u6839\u957F \u221A(\u67F1\u8DDD\xB2+\u6A90\u9AD8\xB2) = ${zzLen(e.brace.diagonalLength)} ${zzLU}`,basisEn:`Braced bays ${e.brace.bays.map(h=>`No.${h}`).join(" & ")} \xD7 2 side planes \xD7 2 diagonals = ${e.brace.diagonals}; each ${zzLen(e.brace.diagonalLength)} ${zzLU}`,noteZh:`\u603B\u957F ${zzLen(e.brace.diagonals*e.brace.diagonalLength)} ${zzLU}`,noteEn:`Total ${zzLen(e.brace.diagonals*e.brace.diagonalLength)} ${zzLU}`})),t.push(it({id:"A06",cat:"STEEL",nameZh:"\u5C4B\u9762\u652F\u6491",nameEn:"Roof bracing",unitZh:"\u6839",unitEn:"pcs",qty:e.roofBrace.diagonals,state:et.GEOMETRIC,basisZh:`\u652F\u6491\u8DE8\u6240\u5728\u6980\u95F4 \xD7 \u4E24\u5761 \xD7 \u6BCF\u5904 2 \u6839 = ${e.brace.bays.length}\xD72\xD72 = ${e.roofBrace.diagonals} \u6839\uFF1B\u5355\u6839\u957F \u221A(\u67F1\u8DDD\xB2+\u5355\u5761\u5C55\u5F00\u957F\xB2) = ${zzLen(e.roofBrace.diagonalLength)} ${zzLU}`,basisEn:`${e.brace.bays.length} braced bays \xD7 2 slopes \xD7 2 = ${e.roofBrace.diagonals}; each ${zzLen(e.roofBrace.diagonalLength)} ${zzLU}`})),t.push(it({id:"A07",cat:"STEEL",nameZh:"\u7CFB\u6746",nameEn:"Tie rod",unitZh:"\u6839",unitEn:"pcs",qty:e.tie.lines,state:et.GEOMETRIC,basisZh:`\u6A90\u53E3 2 \u9053 + \u5C4B\u810A 1 \u9053\uFF0C\u6CBF\u5168\u957F ${zzLen(i)} ${zzLU}\uFF1A${e.tie.lines} \u6839\uFF0C\u603B\u957F ${zzLen(e.tie.length)} ${zzLU}`,basisEn:`2 eave lines + 1 ridge line along ${zzLen(i)} ${zzLU}: ${e.tie.lines} pcs, total ${zzLen(e.tie.length)} ${zzLU}`})),t.push(it({id:"A08",cat:"STEEL",nameZh:"\u8FDE\u63A5\u677F / \u8282\u70B9\u677F",nameEn:"Connection plate",unitZh:"\u5757",unitEn:"pcs",qty:null,state:et.ENGINEER_REVIEW,basisZh:"\u6570\u91CF\u53D6\u51B3\u4E8E\u8282\u70B9\u8BBE\u8BA1\u4E0E\u62FC\u63A5\u4F4D\u7F6E\uFF0C\u51E0\u4F55\u65E0\u6CD5\u552F\u4E00\u786E\u5B9A",basisEn:"Quantity depends on joint design; not derivable from geometry",noteZh:"\u5F85\u5DE5\u7A0B\u5E08\u786E\u8BA4",noteEn:"TBC by engineer",hintZh:`\u53C2\u8003\uFF1A\u6881\u67F1\u8282\u70B9\u7EA6 ${e.frames*2} \u5904\u3001\u5C4B\u810A ${e.frames} \u5904\u3001\u67F1\u811A ${e.columns} \u5904`,hintEn:`Ref: ~${e.frames*2} knee joints, ${e.frames} ridge joints, ${e.columns} bases`})),t.push(it({id:"A09",cat:"STEEL",nameZh:"\u9AD8\u5F3A\u87BA\u6813",nameEn:"High-strength bolt",unitZh:"\u5957",unitEn:"sets",qty:null,state:et.ENGINEER_REVIEW,basisZh:"\u87BA\u6813\u89C4\u683C\u3001\u7B49\u7EA7\u3001\u6BCF\u8282\u70B9\u6570\u91CF\u987B\u6309\u8282\u70B9\u8BBE\u8BA1\u4E0E\u53D7\u529B\u786E\u5B9A\uFF0C\u7981\u6B62\u6309\u7ECF\u9A8C\u5957\u6570",basisEn:"Grade and count per joint require joint design and forces; rule-of-thumb quantities are not permitted",noteZh:"\u5F85\u5DE5\u7A0B\u5E08\u786E\u8BA4",noteEn:"TBC by engineer"})),t.push(it({id:"A10",cat:"STEEL",nameZh:"\u666E\u901A\u87BA\u6813",nameEn:"Ordinary bolt",unitZh:"\u5957",unitEn:"sets",qty:null,state:et.ENGINEER_REVIEW,basisZh:"\u6AA9\u6761/\u5899\u6881\u8FDE\u63A5\u87BA\u6813\u6570\u91CF\u53D6\u51B3\u4E8E\u8FDE\u63A5\u6784\u9020\u4E0E\u95F4\u8DDD\uFF0C\u987B\u5DE5\u7A0B\u5E08\u786E\u8BA4",basisEn:"Purlin/girt fastener count depends on connection detailing",noteZh:"\u5F85\u5DE5\u7A0B\u5E08\u786E\u8BA4",noteEn:"TBC by engineer",hintZh:`\u53C2\u8003\uFF1A\u6AA9\u6761 ${e.purlin.lines} \u6839\u3001\u5899\u6881 ${e.girt.pieces} \u6839\xD7\u6BCF\u6839\u8FDE\u63A5\u70B9\u6570\uFF08\u672A\u5B9A\uFF09`,hintEn:`Ref: ${e.purlin.lines} purlins, ${e.girt.pieces} girts \xD7 fasteners per span (undefined)`})),t.push(it({id:"A11",cat:"STEEL",nameZh:"\u5730\u811A\u87BA\u6813",nameEn:"Anchor bolt",unitZh:"\u5957",unitEn:"sets",qty:null,state:et.ENGINEER_REVIEW,basisZh:"\u67F1\u811A\u6570\u91CF\u51E0\u4F55\u53EF\u63A8\uFF08"+e.columns+" \u4E2A\uFF09\uFF0C\u4F46\u6BCF\u67F1\u811A\u87BA\u6813\u6570\u91CF\u4E0E\u89C4\u683C\u987B\u6309\u67F1\u811A\u8282\u70B9\u53CA\u57FA\u7840\u8BBE\u8BA1\u786E\u5B9A",basisEn:`${e.columns} column bases are known; bolts per base require base-plate and foundation design`,noteZh:"\u5F85\u5DE5\u7A0B\u5E08\u786E\u8BA4",noteEn:"TBC by engineer"})),t.push(it({id:"A12",cat:"STEEL",nameZh:"\u4E3B\u4F53\u94A2\u7ED3\u6784\u94A2\u6750\u91CD\u91CF",nameEn:"Main steel weight (t)",unitZh:"t",unitEn:"t",qty:null,state:et.ENGINEER_REVIEW,basisZh:"\u91CD\u91CF = \u03A3(\u6784\u4EF6\u957F\u5EA6\xD7\u622A\u9762\u5355\u4F4D\u91CD\u91CF)\uFF0C\u622A\u9762\u9009\u578B\u987B\u7ED3\u6784\u8BA1\u7B97\u540E\u786E\u5B9A\uFF0C\u672C\u6A21\u5757\u4E0D\u9884\u8BBE\u89C4\u683C",basisEn:"Weight = \u03A3(length \xD7 unit mass); sections require structural design, not preset here",noteZh:"\u5F85\u5DE5\u7A0B\u5E08\u786E\u8BA4\uFF08\u9700\u622A\u9762\u9009\u578B\uFF09",noteEn:"TBC by engineer (sections required)"})),t.push(it({id:"B01",cat:"ENVELOPE",nameZh:"\u5C4B\u9762\u677F",nameEn:"Roof panel",unitZh:zzAU,unitEn:zzAU,qty:zzDispA(e.roofArea),state:et.GEOMETRIC,basisZh:`\u4E24\u5761\u5C55\u5F00\uFF1A2 \xD7 \u5355\u5761\u5C55\u5F00\u957F ${zzLen(e.slopeLength)} \xD7 (L + 2\xD7\u5C71\u5899\u6311\u51FA) = 2\xD7${zzLen(e.slopeLength)}\xD7${zzLen(i+2*n.dims.gableOverhang)}\uFF0C\u542B\u6A90\u53E3\u6311\u51FA ${zzLen(n.dims.roofOverhang)} ${zzLU}`,basisEn:`2 slopes: 2 \xD7 ${zzLen(e.slopeLength)} ${zzLU} \xD7 ${zzLen(i+2*n.dims.gableOverhang)} ${zzLU} (incl. ${zzLen(n.dims.roofOverhang)} ${zzLU} eave overhang)`,noteZh:"\u4E0D\u542B\u642D\u63A5\u4E0E\u635F\u8017\uFF08\u5F85\u5DE5\u827A\u786E\u8BA4\uFF09",noteEn:"Excludes laps and waste"})),t.push(it({id:"B02",cat:"ENVELOPE",nameZh:"\u5899\u9762\u677F\uFF08\u6263\u9664\u6D1E\u53E3\uFF09",nameEn:"Wall panel (net of openings)",unitZh:zzAU,unitEn:zzAU,qty:zzDispA(e.wallPanelArea),state:et.GEOMETRIC,basisZh:`\u6BDB\u9762\u79EF \u2248 \u5468\u957F ${zzLen(e.perimeter)}\xD7\u6A90\u9AD8 ${zzLen(r)} + \u5C71\u5899\u4E09\u89D2 ${zzArea(e.gableAreaTotal)} \u2248 ${zzArea(e.wallGrossArea)}${u?"\uFF08\u6309\u672A\u820D\u5165\u6E90\u503C\u6362\u7B97\uFF0C\u5206\u9879\u6309\u663E\u793A\u4F4D\u6570\u76F8\u52A0\u7EA6\u6709 1.5 ft\xB2 \u820D\u5165\u5DEE\uFF09":"\uFF08\u5206\u9879\u6309\u663E\u793A\u4F4D\u6570\u76F8\u52A0\uFF0C\u4E0E\u5B9E\u9645\u9762\u79EF\u5B58\u5728\u820D\u5165\u5DEE\uFF09"}\uFF1B\u6263\u6D1E\u53E3 ${zzArea(e.openingsArea)} \u2192 ${zzArea(e.wallPanelArea)}`,basisEn:`Gross \u2248 ${zzLen(e.perimeter)}\xD7${zzLen(r)} + gables ${zzArea(e.gableAreaTotal)} \u2248 ${zzArea(e.wallGrossArea)}${u?" (converted from unrounded source; parts summed at display precision differ by ~1.5 ft\xB2)":" (parts summed at display precision differ from the exact area)"}; minus openings ${zzArea(e.openingsArea)} \u2192 ${zzArea(e.wallPanelArea)}`,noteZh:"\u4E0D\u542B\u642D\u63A5\u4E0E\u635F\u8017",noteEn:"Excludes laps and waste"}));let a=n.envelope.wall.material!=="single-skin"||n.envelope.roof.material!=="single-skin";t.push(it({id:"B03",cat:"ENVELOPE",nameZh:"\u4FDD\u6E29\u6750\u6599",nameEn:"Insulation",unitZh:zzAU,unitEn:zzAU,qty:a?zzDispA(e.roofArea)+zzDispA(e.wallPanelArea):0,state:et.GEOMETRIC,basisZh:a?"\u4FDD\u6E29\u6309\u5939\u82AF\u677F\u914D\u7F6E\uFF0C\u9762\u79EF = \u5C4B\u9762\u677F + \u5899\u9762\u677F\uFF08\u540C\u4E00\u5757\u677F\u5185\u4FDD\u6E29\uFF09":"\u5F53\u524D\u9009\u578B\u4E3A\u5355\u5C42\u5F69\u94A2\u677F\uFF0C\u65E0\u72EC\u7ACB\u4FDD\u6E29\u5C42\uFF1B\u5982\u9009\u5939\u82AF\u677F\u5219\u540C\u5C4B\u9762\u677F+\u5899\u9762\u677F\u9762\u79EF",basisEn:a?"Sandwich panel: insulation area = roof + wall panel area":"Single-skin selected: no separate insulation layer; if a sandwich panel is chosen, area = roof + wall panel area",noteZh:a?"\u539A\u5EA6/\u5BB9\u91CD\u5F85\u5DE5\u7A0B\u5E08\u786E\u8BA4":"\u672A\u9009\u7528\u4FDD\u6E29\u7CFB\u7EDF",noteEn:a?"Thickness/density TBC":"Not selected"})),t.push(it({id:"B04",cat:"ENVELOPE",nameZh:"\u91C7\u5149\u677F / \u91C7\u5149\u5E26",nameEn:"Skylight panel",unitZh:zzAU,unitEn:zzAU,qty:zzDispA(e.skylightArea),state:et.GEOMETRIC,basisZh:`\u6309\u914D\u7F6E\u91C7\u5149\u5E26\uFF1A\u03A3(\u5BBD\xD7\u957F\xD7\u6570\u91CF) = ${e.skylightArea===0?"0\uFF08\u672A\u914D\u7F6E\uFF09":zzArea(e.skylightArea)}`,basisEn:`\u03A3(width\xD7length\xD7qty) = ${e.skylightArea===0?"0 (not configured)":zzArea(e.skylightArea)}`})),t.push(it({id:"B05",cat:"ENVELOPE",nameZh:"\u5C4B\u810A\u677F",nameEn:"Ridge cap",unitZh:zzLU,unitEn:zzLU,qty:zzDispL(e.ridgeLength),state:et.GEOMETRIC,basisZh:`\u5C4B\u810A\u901A\u957F = L + 2\xD7\u5C71\u5899\u6311\u51FA = ${zzLen(i)} + ${zzLen(2*n.dims.gableOverhang)} = ${zzLen(e.ridgeLength)} ${zzLU}`,basisEn:`L + 2\xD7gable overhang = ${zzLen(i)} + ${zzLen(2*n.dims.gableOverhang)} = ${zzLen(e.ridgeLength)} ${zzLU}`})),t.push(it({id:"B06",cat:"ENVELOPE",nameZh:"\u5305\u8FB9\u6536\u8FB9",nameEn:"Flashing / trim",unitZh:zzLU,unitEn:zzLU,qty:null,state:et.ENGINEER_REVIEW,basisZh:"\u957F\u5EA6\u53D6\u51B3\u4E8E\u6A90\u53E3\u3001\u5C71\u5899\u3001\u8F6C\u89D2\u7684\u7EC6\u90E8\u505A\u6CD5\u4E0E\u642D\u63A5\u6536\u53E3\u65B9\u5F0F\uFF0C\u987B\u6309\u8BE6\u56FE\u9010\u6BB5\u5C55\u5F00\uFF0C\u51E0\u4F55\u65E0\u6CD5\u552F\u4E00\u786E\u5B9A",basisEn:"Length depends on eave, rake and corner detailing and laps; requires shop detailing",noteZh:"\u5F85\u5DE5\u7A0B\u5E08\u786E\u8BA4",noteEn:"TBC by engineer"})),t.push(it({id:"B07",cat:"ENVELOPE",nameZh:"\u5929\u6C9F",nameEn:"Gutter",unitZh:zzLU,unitEn:zzLU,qty:zzDispL(e.gutterLength),state:et.GEOMETRIC,basisZh:n.envelope.gutter?"\u4E24\u4FA7\u6A90\u53E3\u901A\u957F\uFF1A2\xD7L":"\u672A\u914D\u7F6E\u5929\u6C9F",basisEn:n.envelope.gutter?"Both eaves: 2\xD7L":"Not configured"})),t.push(it({id:"B08",cat:"ENVELOPE",nameZh:"\u843D\u6C34\u7BA1",nameEn:"Downspout",unitZh:"\u6839",unitEn:"pcs",qty:null,state:et.ENGINEER_REVIEW,basisZh:"\u6839\u6570\u4E0E\u5355\u6839\u957F\u5EA6\u53D6\u51B3\u4E8E\u6C47\u6C34\u9762\u79EF\u3001\u5F53\u5730\u964D\u96E8\u5F3A\u5EA6\u4E0E\u5929\u6C9F\u5206\u6BB5\u505A\u6CD5\uFF0C\u987B\u5DE5\u7A0B\u5E08\u6309\u6392\u6C34\u8BBE\u8BA1\u786E\u5B9A",basisEn:"Drop count and length depend on catchment area, local rainfall intensity and gutter layout",noteZh:"\u5F85\u5DE5\u7A0B\u5E08\u786E\u8BA4",noteEn:"TBC by engineer"})),t.push(it({id:"B09",cat:"ENVELOPE",nameZh:"\u5BC6\u5C01\u6750\u6599",nameEn:"Sealant",unitZh:zzLU,unitEn:zzLU,qty:null,state:et.ENGINEER_REVIEW,basisZh:"\u7528\u91CF\u53D6\u51B3\u4E8E\u677F\u7F1D\u9053\u6570\u3001\u6536\u53E3\u8282\u70B9\u505A\u6CD5\u4E0E\u5BC6\u5C01\u80F6\u89C4\u683C\uFF0C\u4E0D\u6309\u9762\u79EF\u7CFB\u6570\u6298\u7B97",basisEn:"Quantity depends on joint runs, sealant type and detailing; no area coefficient used",noteZh:"\u5F85\u5DE5\u7A0B\u5E08\u786E\u8BA4",noteEn:"TBC by engineer"})),t.push(it({id:"B10",cat:"ENVELOPE",nameZh:"\u81EA\u653B\u87BA\u9489",nameEn:"Self-drilling screw",unitZh:"\u9897",unitEn:"pcs",qty:null,state:et.ENGINEER_REVIEW,basisZh:"\u6570\u91CF\u53D6\u51B3\u4E8E\u677F\u578B\u3001\u6AA9\u6761\u4E0E\u5899\u6881\u95F4\u8DDD\u3001\u6BCF\u6CE2\u8FDE\u63A5\u70B9\u5E03\u7F6E\uFF0C\u987B\u5DE5\u7A0B\u5E08\u6309\u56F4\u62A4\u8BE6\u56FE\u786E\u5B9A",basisEn:"Count depends on panel profile, purlin/girt spacing and fixings per rib",noteZh:"\u5F85\u5DE5\u7A0B\u5E08\u786E\u8BA4",noteEn:"TBC by engineer"}));let o=n.openings.doors.map((h,d)=>it({id:`C0${d+1}`,cat:"FITOUT",nameZh:Gh(h.type,"zh"),nameEn:Gh(h.type,"en"),unitZh:"\u6A18",unitEn:"pcs",qty:h.qty||1,state:et.GEOMETRIC,basisZh:`\u5BA2\u6237\u914D\u7F6E\uFF1A${zzLen(h.width)}\xD7${zzLen(h.height)} ${zzLU}\uFF0C\u4F4D\u4E8E${ca(h.wall,"zh")}\uFF0C\u8DDD\u5899\u7AEF ${zzLen(h.offset)} ${zzLU}`,basisEn:`Customer-configured: ${zzLen(h.width)}\xD7${zzLen(h.height)} ${zzLU} on ${ca(h.wall,"en")}, ${zzLen(h.offset)} ${zzLU} from wall end`}));t.push(...o);let l=n.openings.windows.map((h,d)=>it({id:`C1${d}`,cat:"FITOUT",nameZh:`${Wh(h.type,"zh")}\uFF08${zzWall(h.wall,"zh")}\uFF09`,nameEn:`${Wh(h.type,"en")} (${zzWall(h.wall,"en")})`,unitZh:"\u6A18",unitEn:"pcs",qty:h.qty||1,state:et.GEOMETRIC,basisZh:`\u5BA2\u6237\u914D\u7F6E\uFF1A${zzLen(h.width)}\xD7${zzLen(h.height)} ${zzLU}\uFF0C\u7A97\u53F0 ${zzLen(h.sill)} ${zzLU}\uFF0C\u4F4D\u4E8E${ca(h.wall,"zh")}`,basisEn:`Customer-configured: ${zzLen(h.width)}\xD7${zzLen(h.height)} ${zzLU}, sill ${zzLen(h.sill)} ${zzLU} on ${ca(h.wall,"en")}`}));t.push(...l),n.extras.canopy.enabled&&t.push(it({id:"C20",cat:"FITOUT",nameZh:"\u96E8\u68DA",nameEn:"Canopy",unitZh:"\u5957",unitEn:"sets",qty:n.extras.canopy.qty,state:et.GEOMETRIC,basisZh:`\u5BA2\u6237\u914D\u7F6E\uFF1A${zzLen(n.extras.canopy.width)}\xD7${zzLen(n.extras.canopy.depth)} ${zzLU} \xD7 ${n.extras.canopy.qty} \u5957\uFF0C\u6295\u5F71\u9762\u79EF ${zzArea(e.canopyArea)} ${zzAU}`,basisEn:`Customer-configured: ${zzLen(n.extras.canopy.width)}\xD7${zzLen(n.extras.canopy.depth)} ${zzLU} \xD7 ${n.extras.canopy.qty}; area ${zzArea(e.canopyArea)} ${zzAU}`})),n.extras.ventilatorQty>0&&t.push(it({id:"C21",cat:"FITOUT",nameZh:"\u901A\u98CE\u5668",nameEn:"Ventilator",unitZh:"\u53F0",unitEn:"pcs",qty:n.extras.ventilatorQty,state:et.GEOMETRIC,basisZh:"\u5BA2\u6237\u914D\u7F6E\u6570\u91CF",basisEn:"Configured quantity"})),n.crane.enabled&&t.push(it({id:"C22",cat:"FITOUT",nameZh:"\u540A\u8F66\u6881 / \u725B\u817F / \u8F68\u9053",nameEn:"Crane beam / bracket / rail",unitZh:"\u5957",unitEn:"sets",qty:null,state:et.ENGINEER_REVIEW,basisZh:`\u767B\u8BB0\u9700\u6C42 ${n.crane.tonnage} t\uFF1B\u540A\u8F66\u6881\u9009\u578B\u3001\u725B\u817F\u8282\u70B9\u4E0E\u8F68\u9053\u957F\u5EA6\u9700\u7ED3\u6784\u8BA1\u7B97\u786E\u5B9A`,basisEn:`Demand ${n.crane.tonnage} t; beam selection, bracket and rail length require structural design`,noteZh:"\u5F85\u5DE5\u7A0B\u5E08\u786E\u8BA4",noteEn:"TBC by engineer"})),(n.extras.mezzanine||n.extras.office)&&t.push(it({id:"C23",cat:"FITOUT",nameZh:"\u5939\u5C42 / \u529E\u516C\u533A\u94A2\u7ED3\u6784",nameEn:"Mezzanine / office steel",unitZh:"\u5957",unitEn:"sets",qty:null,state:et.ENGINEER_REVIEW,basisZh:"\u5939\u5C42/\u529E\u516C\u533A\u5E03\u5C40\u4E0E\u6881\u677F\u4F53\u7CFB\u672A\u5B9A\uFF0C\u987B\u5EFA\u7B51\u4E0E\u7ED3\u6784\u5171\u540C\u786E\u8BA4",basisEn:"Mezzanine/office layout and framing not defined",noteZh:"\u5F85\u5DE5\u7A0B\u5E08\u786E\u8BA4",noteEn:"TBC by engineer"}));let c={GEOMETRIC:0,ENGINEER_REVIEW:0};for(let h of t)c[h.state]+=1;return{rows:t,byState:c,note:"ENGINEER_REVIEW \u884C\u4E00\u5F8B\u4E0D\u7ED9\u6570\u91CF\u3001\u4E0D\u7ED9\u7ECF\u9A8C\u7CFB\u6570\uFF0C\u754C\u9762\u4E0E\u5BFC\u51FA\u7EDF\u4E00\u663E\u793A\u300C\u5F85\u5DE5\u7A0B\u5E08\u786E\u8BA4\u300D\u3002"}}function Gh(n,e){return({rolling:["\u5377\u5E18\u95E8","Rolling shutter door"],sliding:["\u63A8\u62C9\u95E8","Sliding door"],personnel:["\u4EBA\u884C\u95E8","Personnel door"]}[n]||["\u95E8","Door"])[e==="en"?1:0]}function Wh(n,e){return({window:["\u666E\u901A\u7A97","Window"],strip:["\u6761\u5F62\u7A97","Strip window"],skylight:["\u91C7\u5149\u5E26","Skylight band"]}[n]||["\u7A97","Window"])[e==="en"?1:0]}function ca(n,e){return({front:["\u6B63\u7ACB\u9762\uFF08\u524D\u5899\uFF09","Front wall"],back:["\u80CC\u7ACB\u9762\uFF08\u540E\u5899\uFF09","Back wall"],left:["\u5DE6\u5C71\u5899","Left gable wall"],right:["\u53F3\u5C71\u5899","Right gable wall"]}[n]||["\u5899","Wall"])[e==="en"?1:0]}function zmN(v,d=2){let u=O.display==="imperial";return u?mn(Number(v)/.3048,d):Number(v)}function zmU(){return O.display==="imperial"?"ft":"m"}function zzWall(n,e){return({front:["\u6B63\u7ACB\u9762","Front wall"],back:["\u80CC\u7ACB\u9762","Back wall"],left:["\u5DE6\u5C71\u5899","Left gable wall"],right:["\u53F3\u5C71\u5899","Right gable wall"]}[n]||["\u5899","Wall"])[e==="en"?1:0]}var pi="#1f2937";var xt="#0f62fe",mi="#ffffff";function nn(n,e=2){return(Math.abs(n)<1e-9?0:n).toFixed(e).replace(/\.?0+$/,"")||"0"}var Je={line:(n,e,t,i,s=.05,r=null)=>({t:"line",x1:n,y1:e,x2:t,y2:i,w:s,dash:r}),rect:(n,e,t,i,s=.08,r=null,a=null)=>({t:"rect",x:n,y:e,w:t,h:i,sw:s,fill:r,dash:a}),poly:(n,e=.05,t=null)=>({t:"poly",pts:n,w:e,dash:t}),circle:(n,e,t,i=.05,s=null)=>({t:"circle",cx:n,cy:e,r:t,w:i,fill:s}),text:(n,e,t,i,s={})=>({t:"text",x:n,y:e,s:t,size:i,anchor:s.anchor||"middle",weight:s.weight||"normal",color:s.color||pi,rot:s.rot||0,baseline:s.baseline||"middle"}),dimH:(n,e,t,i,s)=>[{t:"line",x1:n,y1:t,x2:e,y2:t,w:.03,color:xt},{t:"line",x1:n-.18,y1:t-.3,x2:n+.18,y2:t+.3,w:.03,color:xt},{t:"line",x1:e-.18,y1:t-.3,x2:e+.18,y2:t+.3,w:.03,color:xt},{t:"text",x:(n+e)/2,y:t+.55,s:i,size:s,anchor:"middle",color:xt}],dimV:(n,e,t,i,s)=>[{t:"line",x1:t,y1:n,x2:t,y2:e,w:.03,color:xt},{t:"line",x1:t-.3,y1:n,x2:t+.3,y2:n,w:.03,color:xt},{t:"line",x1:t-.3,y1:e,x2:t+.3,y2:e,w:.03,color:xt},{t:"text",x:t-.5,y:(n+e)/2,s:i,size:s,anchor:"end",color:xt}]};function b_(n){return String(n).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Us(n){let e=n.vb,t=-(e.y0+e.h),i=[];i.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${e.x0} ${t} ${e.w} ${e.h}" width="100%" height="100%" font-family="Helvetica, Arial, 'Noto Sans SC', sans-serif">`),i.push(`<rect x="${e.x0}" y="${t}" width="${e.w}" height="${e.h}" fill="${mi}"/>`);for(let s of n.prims)if(s.t==="line")i.push(`<line x1="${s.x1}" y1="${-s.y1}" x2="${s.x2}" y2="${-s.y2}" stroke="${s.color||pi}" stroke-width="${s.w}" ${s.dash?`stroke-dasharray="${s.dash}"`:""}/>`);else if(s.t==="rect")i.push(`<rect x="${s.x}" y="${-(s.y+s.h)}" width="${s.w}" height="${s.h}" stroke="${s.color||pi}" stroke-width="${s.sw}" fill="${s.fill||"none"}" ${s.dash?`stroke-dasharray="${s.dash}"`:""}/>`);else if(s.t==="poly"){let r=s.pts.map(([a,o])=>`${a},${-o}`).join(" ");i.push(`<polyline points="${r}" stroke="${s.color||pi}" stroke-width="${s.w}" fill="none" ${s.dash?`stroke-dasharray="${s.dash}"`:""}/>`)}else if(s.t==="circle")i.push(`<circle cx="${s.cx}" cy="${-s.cy}" r="${s.r}" stroke="${s.color||pi}" stroke-width="${s.w}" fill="${s.fill||"none"}"/>`);else if(s.t==="text"){let r=s.rot?` transform="rotate(${-s.rot} ${s.x} ${-s.y})"`:"";i.push(`<text x="${s.x}" y="${-s.y}" font-size="${s.size}" fill="${s.color||pi}" font-weight="${s.weight}" text-anchor="${s.anchor}" dominant-baseline="${s.baseline}"${r}>${b_(s.s)}</text>`)}return i.push("</svg>"),i.join("")}var M_=n=>String(n).replace(/[\u0080-\uFFFF]/g,e=>`\\U+${e.charCodeAt(0).toString(16).toUpperCase().padStart(4,"0")}`);function ul(n){let e=[],t=(s,r)=>e.push(String(s),String(r));t(0,"SECTION"),t(2,"HEADER"),t(9,"$ACADVER"),t(1,"AC1009"),t(9,"$INSUNITS"),t(70,6),t(9,"$EXTMIN"),t(10,n.vb.x0),t(20,n.vb.y0),t(30,0),t(9,"$EXTMAX"),t(10,n.vb.x0+n.vb.w),t(20,n.vb.y0+n.vb.h),t(30,0),t(0,"ENDSEC"),t(0,"SECTION"),t(2,"TABLES"),t(0,"TABLE"),t(2,"STYLE"),t(70,1),t(0,"STYLE"),t(2,"Standard"),t(70,0),t(40,0),t(41,1),t(50,0),t(71,0),t(42,2.5),t(3,"txt.shx"),t(4,"gbcbig.shx"),t(0,"ENDTAB"),t(0,"ENDSEC"),t(0,"SECTION"),t(2,"ENTITIES");let i=(s,r,a,o)=>{t(0,"LINE"),t(8,"0"),t(10,s),t(20,r),t(30,0),t(11,a),t(21,o),t(31,0)};for(let s of n.prims)if(s.t==="line")i(s.x1,s.y1,s.x2,s.y2);else if(s.t==="rect")i(s.x,s.y,s.x+s.w,s.y),i(s.x+s.w,s.y,s.x+s.w,s.y+s.h),i(s.x+s.w,s.y+s.h,s.x,s.y+s.h),i(s.x,s.y+s.h,s.x,s.y);else if(s.t==="poly")for(let r=1;r<s.pts.length;r++)i(s.pts[r-1][0],s.pts[r-1][1],s.pts[r][0],s.pts[r][1]);else if(s.t==="circle"){let a=null;for(let o=0;o<=24;o++){let l=2*Math.PI*o/24,c=[s.cx+s.r*Math.cos(l),s.cy+s.r*Math.sin(l)];a&&i(a[0],a[1],c[0],c[1]),a=c}}else s.t==="text"&&(t(0,"TEXT"),t(8,"0"),t(7,"Standard"),t(10,s.x),t(20,s.y),t(30,0),t(40,s.size),t(1,M_(s.s.replace(/\n/g," "))),s.anchor==="middle"?(t(72,1),t(11,s.x),t(21,s.y),t(31,0)):s.anchor==="end"&&(t(72,2),t(11,s.x),t(21,s.y),t(31,0)),s.rot&&t(50,-s.rot));return t(0,"ENDSEC"),t(0,"EOF"),e.join(`\r
`)}function fn(n,e,t,i,s,r,a,o){let l=t!=="en",c=sa[l?"zh":"en"],h=[],d=x=>i+r*x,f=5,m=a/f;h.push({t:"rect",x:i,y:s,w:r,h:a,sw:.06,fill:null});for(let x=1;x<f;x++)h.push({t:"line",x1:i,y1:s+x*m,x2:i+r,y2:s+x*m,w:.02});h.push({t:"line",x1:d(.62),y1:s,x2:d(.62),y2:s+a,w:.02});let g=(x,p,u,w={})=>h.push({t:"text",x:d(x),y:s+a-p*m,s:u,size:w.size||o,anchor:"start",weight:w.weight||"normal",color:w.color||pi});return g(.02,.7,c["draw.companyName"],{weight:"bold",size:o*.62}),g(.02,1.75,`${l?"\u9879\u76EE":"Project"}: ${l?n.project.name:c["draw.projectName"]}`,{size:o*.8}),g(.02,2.75,`${l?"\u9879\u76EE\u7F16\u53F7":"Project No."}: ${n.project.code}`,{size:o*.8}),g(.02,3.75,`${l?"\u7C7B\u578B":"Type"}: ${l?n.project.buildingType==="factory"?"\u5355\u5C42\u94A2\u7ED3\u6784\u5382\u623F":"\u5355\u5C42\u94A2\u7ED3\u6784\u4ED3\u5E93":n.project.buildingType==="factory"?"Single-storey steel factory":"Single-storey steel warehouse"}`,{size:o*.8}),g(.02,4.75,`${l?"\u5EFA\u7B51\u9762\u79EF":"GFA"}: ${nn(e.area,2)} m\xB2  \xB7  ${l?"\u6A90\u9AD8":"Eave"} ${nn(e.eaveHeight,2)} m`,{size:o*.85}),g(.64,.75,`${l?e.titleZh:e.titleEn}`,{weight:"bold",size:o*.98}),g(.64,1.9,`${l?"\u7248\u672C":"Rev."}: ${n.project.revision}   ${l?"\u65E5\u671F":"Date"}: ${n.project.date}`,{size:o*.85}),g(.64,3,`${l?"\u6BD4\u4F8B":"Scale"}: 1:100 (${l?"\u793A\u610F":"indicative"})   ${l?"\u5355\u4F4D":"Unit"}: m`,{size:o*.85}),g(.64,4.2,l?"\u521D\u6B65\u65B9\u6848\u56FE \xB7 \u4EC5\u4F9B\u65B9\u6848\u6C9F\u901A":"Preliminary scheme \xB7 discussion only",{size:o*.85,color:xt}),g(.64,4.78,l?"\u9700\u5DE5\u7A0B\u5E08\u590D\u6838\u540E\u65B9\u53EF\u53E6\u884C\u51FA\u56FE":"Engineer review required before issue for construction",{size:o*.8,color:xt}),h}function pn(n,e,t,i,s){return[{t:"circle",cx:n,cy:e,r:i,w:.05},{t:"text",x:n,y:e,s:t,size:s,anchor:"middle"}]}function Xh(n,e,t){return[{t:"poly",pts:[[n,e+t],[n-t*.35,e],[n,e+t*.25],[n+t*.35,e]],w:.06},{t:"text",x:n,y:e+t*1.28,s:"N",size:t*.55,anchor:"middle",weight:"bold"}]}function ha(n,e,t,i,s=!1){return[{t:"poly",pts:s?[[n,e],[n-1.2,e],[n-.6,e+.6],[n,e]]:[[n,e],[n-1.2,e],[n-.6,e-.6],[n,e]],w:.04},{t:"text",x:n-.75,y:e+(s?1:-1),s:t,size:i,anchor:"middle"}]}function vn(n,e,t,i,s,r){return{id:n,titleZh:e,titleEn:t,vb:i,prims:s,meta:r}}function S_(n,e,t,i){let s=e==="front"||e==="back",r=e==="front"?0:e==="back"?i:null,a=e==="left"?0:e==="right"?t:null;return s?[n.from,r,n.from+n.width,r,"h"]:[a,n.from,a,n.from+n.width,"v"]}function qh(n,e,t){let i=p=>nn(p,2),s=e.length,r=e.width,a=Math.min(2.6,Math.max(.8,Math.max(s,r)/45)),o=a,l=[];l.push({t:"rect",x:0,y:0,w:s,h:r,sw:.3,fill:null});let c=[];for(let p=0;p<e.frames;p++)c.push(p*e.bay);let h="0.9 0.5 0.15 0.5",d=(p,u,w,y)=>l.push({t:"line",x1:p,y1:u,x2:w,y2:y,w:.04,dash:h});for(let p of c)p<=.01||p>=s-.01?(d(p,-2.5,p,-.2),d(p,r+.2,p,r+2.5)):l.push({t:"line",x1:p,y1:0,x2:p,y2:r,w:.04,dash:h});d(-2.5,0,-.2,0),d(s+.2,0,s+2.5,0),d(-2.5,r,-.2,r),d(s+.2,r,s+2.5,r),c.forEach((p,u)=>l.push(...pn(p,r+3.6,String(u+1),.85*Math.min(a,1.4),o*.9))),l.push(...pn(-4.4,0,e.axisLetters[0],.85*Math.min(a,1.4),o*.9)),l.push(...pn(-4.4,r,e.axisLetters[e.axisLetters.length-1],.85*Math.min(a,1.4),o*.9));for(let p of c)for(let u of[0,r])l.push({t:"rect",x:p-.25,y:u-.25,w:.5,h:.5,sw:.06,fill:"#374151"});for(let p of e.openingRows){let[u,w,y,T,N]=S_(p,p.wall,s,r);if(N==="h"?l.push({t:"line",x1:u,y1:w,x2:y,y2:T,w:.5,color:mi}):l.push({t:"line",x1:u,y1:w,x2:y,y2:T,w:.5,color:mi}),p.kind==="window")for(let R of[-.12,0,.12])N==="h"?l.push({t:"line",x1:u,y1:w+R,x2:y,y2:w+R,w:.04}):l.push({t:"line",x1:u+R,y1:w,x2:u+R,y2:T,w:.04});else{let R=p.width;if(N==="h"){let E=u,z=w===0?1:-1;l.push({t:"line",x1:E,y1:w,x2:E,y2:w+z*R,w:.05});let b=[];for(let M=0;M<=12;M++){let B=Math.PI/2*(M/12);b.push([E+R*Math.sin(B),w+z*R*(1-Math.cos(B))])}l.push({t:"poly",pts:b,w:.04,dash:"0.4 0.3"}),l.push({t:"text",x:(u+y)/2,y:w+z*(R+1),s:`${p.id} ${i(p.width)}\xD7${i(p.height)}`,size:o*.8,anchor:"middle"})}else{let E=w,z=u===0?1:-1;l.push({t:"line",x1:u,y1:E,x2:u+z*R,y2:E,w:.05});let b=[];for(let M=0;M<=12;M++){let B=Math.PI/2*(M/12);b.push([u+z*R*(1-Math.cos(B)),E+R*Math.sin(B)])}l.push({t:"poly",pts:b,w:.04,dash:"0.4 0.3"}),l.push({t:"text",x:u+z*(R+1.6),y:(w+T)/2,s:`${p.id} ${i(p.width)}\xD7${i(p.height)}`,size:o*.8,anchor:"middle"})}}p.kind==="window"&&(N==="h"?l.push({t:"text",x:(u+y)/2,y:w===0?-1.2:r+1.2,s:`${p.id}`,size:o*.7,anchor:"middle"}):l.push({t:"text",x:u===0?-1.3:s+1.3,y:(w+T)/2,s:`${p.id}`,size:o*.7,anchor:"middle"}))}if(l.push(...Je.dimH(0,s,-6.2,`L = ${i(s)} m`,o*.95)),l.push(...Je.dimV(0,r,-6.6,`W = ${i(r)} m`,o*.95)),e.bays<=10)for(let p=0;p<e.frames-1;p++)l.push(...Je.dimH(p*e.bay,(p+1)*e.bay,r+6,i(e.bay),o*.72));else l.push(...Je.dimH(0,s,r+6,`${e.bays} \xD7 ${i(e.bay)} = ${i(s)} m`,o*.85));l.push(Je.text(s/2,r/2+o*1.2,(t==="en"?"GFA ":"\u5EFA\u7B51\u9762\u79EF ")+`${i(e.area)} m\xB2`,o*1.5,{weight:"bold"})),l.push(Je.text(s/2,r/2-o*.9,t==="en"?"Preliminary scheme - not for construction":"\u521D\u6B65\u65B9\u6848\u56FE \xB7 \u4E0D\u5F97\u7528\u4E8E\u65BD\u5DE5",o*.85,{color:xt})),l.push(...Xh(s+4,r+6,2.2*Math.min(a,1.3))),(t==="en"?[`Plan ${i(s)} \xD7 ${i(r)} m`,`Eave height ${i(e.eaveHeight)} m, roof slope ${i(e.slopePercent)}% (${i(e.slopeDeg)}\xB0)`,`Bays: ${e.bays} \xD7 ${i(e.bay)} m`,`${e.frames} frames, ${e.columns} columns`,"Purlins at "+i(e.purlin.spacing)+" m along slope"]:[`\u5E73\u9762\u5C3A\u5BF8 ${i(s)} \xD7 ${i(r)} m`,`\u6A90\u53E3\u9AD8\u5EA6 ${i(e.eaveHeight)} m\uFF0C\u5C4B\u9762\u5761\u5EA6 ${i(e.slopePercent)}%\uFF08${i(e.slopeDeg)}\xB0\uFF09`,`\u67F1\u8DDD ${e.bays} \u8DE8 \xD7 ${i(e.bay)} m`,`${e.frames} \u6980\u521A\u67B6\uFF0C${e.columns} \u6839\u94A2\u67F1`,`\u6AA9\u6761\u6CBF\u5761\u95F4\u8DDD ${i(e.purlin.spacing)} m`]).forEach((p,u)=>l.push(Je.text(0,r+8.2+u*o*1.25,p,o*.78,{anchor:"start"})));let m=Math.min(Math.max(s*.55,24),40),g=Math.max(-2,(s-m)/2);l.push(...fn(n,{titleZh:"\u5EFA\u7B51\u5E73\u9762\u56FE",titleEn:"Ground Floor Plan",area:e.area,eaveHeight:e.eaveHeight},t,g,-22.5,m,11.5,o*.85));let x={x0:-8.5,y0:-23.5,w:s+17,h:r+14+23.5};return vn("plan","\u5EFA\u7B51\u5E73\u9762\u56FE","Ground Floor Plan",x,l,{area:e.area})}var E_={front:["\u6B63\u7ACB\u9762\u56FE","Front Elevation"],back:["\u80CC\u7ACB\u9762\u56FE","Back Elevation"],left:["\u5DE6\u7ACB\u9762\u56FE","Left Elevation (gable)"],right:["\u53F3\u7ACB\u9762\u56FE","Right Elevation (gable)"]};function Os(n,e,t,i){let s=E=>nn(E,2),r=e.length,a=e.width,o=e.eaveHeight,l=e.ridgeHeight,c=t==="front"||t==="back",h=c?r:a,f=Math.min(2.6,Math.max(.8,Math.max(h,l)/40)),m=f,g=[],x=e.openingRows.filter(E=>E.wall===t);if(g.push({t:"line",x1:-3,y1:0,x2:h+3,y2:0,w:.22}),g.push({t:"rect",x:0,y:0,w:h,h:o,sw:.12,fill:null}),c){g.push({t:"line",x1:0,y1:o,x2:h,y2:o,w:.14}),g.push({t:"line",x1:0,y1:l,x2:h,y2:l,w:.14}),g.push({t:"line",x1:0,y1:o,x2:0,y2:l,w:.08}),g.push({t:"line",x1:h,y1:o,x2:h,y2:l,w:.08});for(let E=3;E<h-.5;E+=3)g.push({t:"line",x1:E,y1:o,x2:E,y2:l,w:.02,color:"#9ca3af"});g.push(Je.text(h/2,l+m*1.3,(i==="en"?"Ridge line":"\u5C4B\u810A\u7EBF")+`  +${s(l)} m`,m*.85,{anchor:"middle"})),g.push(Je.text(h/2,l+m*2.6,(i==="en"?"Roof slope ":"\u5C4B\u9762\u5761\u5EA6 ")+`i=${s(e.slopePercent)}%`,m*.8,{color:xt}))}else g.push({t:"line",x1:0,y1:o,x2:h,y2:o,w:.12}),g.push({t:"poly",pts:[[0,o],[h/2,l],[h,o]],w:.14}),g.push({t:"line",x1:0,y1:0,x2:0,y2:o,w:.1}),g.push({t:"line",x1:h,y1:0,x2:h,y2:o,w:.1}),g.push(Je.text(h/2-m*.9,o+(l-o)*.45,`i=${s(e.slopePercent)}%`,m*.8,{color:xt,anchor:"end"})),g.push(...ha(h/2,l,`${s(l)}`,m*.75,!0));for(let E of x){let z=E.from,b=E.kind==="window"?E.sill??1:0;if(g.push({t:"rect",x:z,y:b,w:E.width,h:E.height,sw:.06,fill:null}),E.kind==="window")g.push({t:"line",x1:z,y1:b+E.height/2,x2:z+E.width,y2:b+E.height/2,w:.02,color:"#6b7280"}),g.push(Je.text(z+E.width/2,b+E.height+m*.55,E.id,m*.6,{anchor:"middle"}));else{for(let M=1;M<5;M++)g.push({t:"line",x1:z+.05,y1:b+E.height*M/5,x2:z+E.width-.05,y2:b+E.height*M/5,w:.02,color:"#6b7280"});g.push(Je.text(z+E.width/2,E.height+m*.9,`${E.id} ${s(E.width)}\xD7${s(E.height)}`,m*.62,{anchor:"middle"}))}}g.push(...Je.dimV(0,o,-3.4,`H = ${s(o)}`,m*.9)),g.push(...Je.dimV(o,l,h+3.4,`+${s(e.rise)}`,m*.8)),g.push(...Je.dimH(0,h,-3,`${c?"L":"W"} = ${s(h)} m`,m*.95));let p=.7*Math.min(f,1.3),u=(E,z)=>{g.push({t:"line",x1:E,y1:0,x2:E,y2:-4.6+p,w:.03,color:"#9ca3af",dash:"0.6 0.4"}),g.push(...pn(E,-4.6,z,p,m*.75))};if(c)for(let E=0;E<e.frames;E++)u(E*e.bay,String(E+1));else u(0,e.axisLetters[0]),u(h,e.axisLetters[e.axisLetters.length-1]);(i==="en"?[`Eave ${s(o)} m / Ridge ${s(l)} m`,`Rise ${s(e.rise)} m (slope ${s(e.slopePercent)}%)`,`Wall: ${oa(n.envelope.wall.material,"en")}`,`Openings on this wall: ${x.length}`]:[`\u6A90\u53E3 ${s(o)} m / \u5C4B\u810A ${s(l)} m`,`\u5761\u9AD8 ${s(e.rise)} m\uFF08\u5761\u5EA6 ${s(e.slopePercent)}%\uFF09`,`\u5899\u9762\u6750\u8D28\uFF1A${oa(n.envelope.wall.material,"zh")}`,`\u672C\u7ACB\u9762\u6D1E\u53E3 ${x.length} \u5904`]).forEach((E,z)=>g.push(Je.text(0,l+4.6+z*m*1.3,E,m*.78,{anchor:"start"})));let[y,T]=E_[t],N={titleZh:y,titleEn:T,area:e.area,eaveHeight:o},R;if(c){let E=Math.min(Math.max(h*.55,24),40),z=Math.max(-2,(h-E)/2);g.push(...fn(n,N,i,z,-19.5,E,11,m*.85)),R={x0:-9,y0:-20.5,w:h+18,h:l+14+20.5}}else{let z=h+4;g.push(...fn(n,N,i,z,-1,26,11,m*.85)),R={x0:-7,y0:-8,w:z+26+7+1,h:l+9+8}}return vn(`elev-${t}`,y,T,R,g,{wall:t})}function Zh(n,e,t,i,s){let r=i?1:-1;return[{t:"line",x1:n,y1:e,x2:n,y2:e+r*t,w:.09,color:xt},{t:"poly",pts:[[n-s,e+r*(t-s*1.6)],[n,e+r*t],[n+s,e+r*(t-s*1.6)]],w:.08}]}function Yh(n,e,t){let i=p=>nn(p,2),s=e.length,r=e.width,a=n.dims.roofOverhang,o=n.dims.gableOverhang,c=Math.min(2.4,Math.max(.8,Math.max(s,r)/45)),h=[];h.push({t:"rect",x:0,y:0,w:s,h:r,sw:.06,fill:null,dash:"0.6 0.4"}),h.push({t:"rect",x:-o,y:-a,w:s+2*o,h:r+2*a,sw:.1,fill:null}),h.push({t:"line",x1:-o,y1:r/2,x2:s+o,y2:r/2,w:.14,dash:"1.2 0.4"}),h.push(Je.text(s+o+1,r/2+.2,t==="en"?"Ridge":"\u5C4B\u810A",c*.8,{anchor:"start"}));let d=e.purlinProjectedRows;for(let p of d){h.push({t:"line",x1:-o,y1:p,x2:s+o,y2:p,w:.03,color:"#6b7280",dash:"0.5 0.35"});let u=r-p;Math.abs(u-p)>.15&&h.push({t:"line",x1:-o,y1:u,x2:s+o,y2:u,w:.03,color:"#6b7280",dash:"0.5 0.35"})}for(let p of[s*.22,s*.78])h.push(...Zh(p,-a+.4,Math.max(1.6,r/2-1),!0,c*.7)),h.push(...Zh(p,r+a-.4,Math.max(1.6,r/2-1),!1,c*.7));if(h.push(Je.text(s/2,r/2+c*2.2,(t==="en"?"Slope ":"\u5761\u5EA6 ")+`i=${i(e.slopePercent)}%`,c*.85,{color:xt})),n.envelope.gutter){h.push({t:"line",x1:0,y1:0,x2:s,y2:0,w:.16}),h.push({t:"line",x1:0,y1:r,x2:s,y2:r,w:.16}),h.push(Je.text(s/2,-1.3,t==="en"?"Gutter (both eaves)":"\u5929\u6C9F\uFF08\u4E24\u4FA7\u6A90\u53E3\uFF09",c*.75,{anchor:"middle"}));let p=Math.max(2,Math.ceil(s/n.envelope.downspoutSpacing)+1);for(let u=0;u<p;u++){let w=s*u/(p-1);h.push({t:"circle",cx:w,cy:0,r:.22,w:.06,fill:mi}),h.push({t:"circle",cx:w,cy:r,r:.22,w:.06,fill:mi})}}(n.openings.skylights||[]).forEach((p,u)=>{let w=p.qty||1;for(let y=0;y<w;y++){let T=s*((y+.5)/w)-p.length/2,N=r/2-p.width/2;h.push({t:"rect",x:T,y:N,w:p.length,h:p.width,sw:.06,fill:"rgba(15,98,254,0.12)"})}}),h.push(...Je.dimH(-o,s+o,-3.4,`L = ${i(s)} m`,c*.95)),h.push(...Je.dimV(-a,r+a,-4.6,`W = ${i(r)} m`,c*.9)),h.push(Je.text(s/2,r/2-c*2.2,(t==="en"?"Roof area (developed) ":"\u5C4B\u9762\u5C55\u5F00\u9762\u79EF ")+`${i(e.roofArea)} m\xB2`,c*1.2,{weight:"bold"}));let m=Math.min(Math.max(s*.55,24),40),g=Math.max(-2,(s-m)/2);h.push(...fn(n,{titleZh:"\u5C4B\u9762\u5E73\u9762\u56FE",titleEn:"Roof Plan",area:e.area,eaveHeight:e.eaveHeight},t,g,-18,m,11,c*.85));let x={x0:-10,y0:-19,w:s+20,h:r+10+19};return vn("roof","\u5C4B\u9762\u5E73\u9762\u56FE","Roof Plan",x,h,{roofArea:e.roofArea})}function Kh(n,e,t){let i=p=>nn(p,2),s=e.width,r=e.eaveHeight,a=e.ridgeHeight,l=Math.min(2.4,Math.max(.8,Math.max(s,a)/40)),c=[];c.push({t:"line",x1:-3.5,y1:0,x2:s+3.5,y2:0,w:.2}),c.push({t:"rect",x:-.3,y:0,w:.6,h:r,sw:.06,fill:"#6b7280"}),c.push({t:"rect",x:s-.3,y:0,w:.6,h:r,sw:.06,fill:"#6b7280"}),c.push({t:"line",x1:0,y1:r,x2:s/2,y2:a,w:.16}),c.push({t:"line",x1:s,y1:r,x2:s/2,y2:a,w:.16});let h=[],d=Math.cos(e.slopeDeg*Math.PI/180),f=e.slopeLength;for(let p=0;p<e.purlin.rowsPerSlope;p++){let u=p*e.purlin.spacing,w=Math.min(1,u/(f||1));h.push([s/2*w,a-(a-r)*w])}h.forEach(([p,u])=>{c.push({t:"circle",cx:p,cy:u,r:.12,w:.04,fill:"#fff"}),c.push({t:"circle",cx:s-p,cy:u,r:.12,w:.04,fill:"#fff"})}),c.push(Je.text(s/2+l*3.2,a+l*.9,t==="en"?`Purlins @ ${i(e.purlin.spacing)} m`:`\u6AA9\u6761 @ ${i(e.purlin.spacing)} m`,l*.8,{anchor:"start"})),c.push(...Je.dimH(0,s,-3.2,`W = ${i(s)} m`,l*.95)),c.push(...Je.dimV(0,r,-2.2,`H = ${i(r)}`,l*.9)),c.push(...Je.dimV(r,a,s+2.2,`+${i(e.rise)}`,l*.8)),c.push(...ha(s/2,a,`${i(a)}`,l*.75,!0)),c.push(Je.text(s/2,r*.5,t==="en"?"Schematic only":"\u5256\u9762\u793A\u610F",l*.95,{color:xt})),c.push(Je.text(0,-4.8,t==="en"?`Portal frame section, slope ${i(e.slopePercent)}%`:`\u95E8\u5F0F\u521A\u67B6\u5256\u9762\uFF0C\u5761\u5EA6 ${i(e.slopePercent)}%`,l*.8,{anchor:"start"}));let m=Math.min(Math.max(s*.55,24),40),g=Math.max(-2,(s-m)/2);c.push(...fn(n,{titleZh:"\u5EFA\u7B51\u5256\u9762\u793A\u610F",titleEn:"Section (schematic)",area:e.area,eaveHeight:r},t,g,-18,m,11,l*.85));let x={x0:-9,y0:-19,w:s+18,h:a+12+19};return vn("section","\u5EFA\u7B51\u5256\u9762\u793A\u610F","Section (schematic)",x,c,{})}function Jh(n,e,t){let i=m=>nn(m,2),s=e.length,r=e.width,a=Math.min(2.4,Math.max(.8,Math.max(s,r)/45)),o=a,l=[];for(let m=0;m<e.frames;m++){let g=m*e.bay;l.push({t:"line",x1:g,y1:-2.5,x2:g,y2:r+2.5,w:.05,dash:"1.0 0.4 0.2 0.4"}),l.push(...pn(g,r+3.4,String(m+1),.75*Math.min(a,1.3),o*.85)),l.push(...pn(g,-3.4,String(m+1),.75*Math.min(a,1.3),o*.85))}let c=[0,r];c.forEach((m,g)=>{l.push({t:"line",x1:-2.5,y1:m,x2:s+2.5,y2:m,w:.05,dash:"1.0 0.4 0.2 0.4"}),l.push(...pn(-3.6,m,e.axisLetters[g],.75*Math.min(a,1.3),o*.85)),l.push(...pn(s+3.6,m,e.axisLetters[g],.75*Math.min(a,1.3),o*.85))});for(let m=0;m<e.frames;m++)for(let g of c)l.push({t:"circle",cx:m*e.bay,cy:g,r:.28,w:.05,fill:"#374151"});for(let m=0;m<e.frames-1;m++)l.push(...Je.dimH(m*e.bay,(m+1)*e.bay,-6.8,i(e.bay),o*.72));l.push(...Je.dimH(0,s,r+5.6,`L = ${i(s)} m`,o*.95)),l.push(...Je.dimV(0,r,-6.6,`W = ${i(r)} m`,o*.95)),l.push(Je.text(s/2,r/2,t==="en"?`Grid ${e.frames} \xD7 ${e.spans+1} axes`:`\u8F74\u7F51 ${e.frames} \u8F74 \xD7 ${e.spans+1} \u8F74`,o*1.1,{weight:"bold"}));let h=Math.min(Math.max(s*.55,24),40),d=Math.max(-2,(s-h)/2);l.push(...fn(n,{titleZh:"\u7ED3\u6784\u8F74\u7F51\u793A\u610F",titleEn:"Structural grid (schematic)",area:e.area,eaveHeight:e.eaveHeight},t,d,-19.5,h,11,o*.85));let f={x0:-10,y0:-20.5,w:s+20,h:r+10+20.5};return vn("grid","\u7ED3\u6784\u8F74\u7F51\u793A\u610F","Structural grid (schematic)",f,l,{})}function jh(n,e,t="zh"){return[qh(n,e,t),Os(n,e,"front",t),Os(n,e,"back",t),Os(n,e,"left",t),Os(n,e,"right",t),Yh(n,e,t),Kh(n,e,t),Jh(n,e,t)]}function w_(n){return{version:"zs-param@2.0-joint",project:{...n.project,country:"CN",buildingType:n.building.use,usage:n.building.use},units:{system:n.units.display==="imperial"?"imperial":"metric"},dims:{length:n.building.length,width:n.building.width,eaveHeight:n.building.eaveHeight,roofType:n.roof.form==="mono"?"mono":"gable",roofSlopeDeg:n.roof.slopeDeg,roofOverhang:n.envelope.roofOverhang,gableOverhang:n.envelope.gableOverhang},structure:{spans:n.structure.spans,baySpacingTarget:n.structure.bayTarget,purlinSpacing:n.structure.purlinSpacing,girtSpacing:n.structure.girtSpacing,braceEveryN:n.structure.braceEveryN},envelope:{roof:{material:n.envelope.cladding,thicknessMm:n.envelope.roofThicknessMm,color:n.envelope.roofColor},wall:{material:n.envelope.cladding,thicknessMm:n.envelope.wallThicknessMm,color:n.envelope.wallColor},gutter:n.envelope.gutter,downspoutSpacing:n.envelope.downspoutSpacing},openings:{doors:n.openings.doors,windows:n.openings.windows,skylights:n.openings.skylights||[]},crane:n.crane,extras:n.extras}}function T_(n){return`${n.path}: ${n.message}`}function Qh(n,e="zh"){let t=sn(n),i=w_(t.params),s={ok:t.ok,errors:t.errors.map(T_),warnings:t.warnings.slice()};if(!t.ok)return{params:i,validation:s,derived:null,bom:null,bomImp:null,sheets:[]};let r=xi(t.params);r.modelVersion="zs-param@2.0-joint";let a=$h(i,r),ai=$h(i,r,!0),o=jh(i,r,e);return{params:i,validation:s,derived:r,bom:a,bomImp:ai,sheets:o,core:t.params}}var Te=(n,e=document)=>e.querySelector(n),Yt=(n,e=document)=>Array.from(e.querySelectorAll(n)),Re=(n,e)=>ui()==="en"?e:n,mn=(n,e=2)=>{let t=Number(n);return Number.isFinite(t)?t.toLocaleString("en-US",{minimumFractionDigits:0,maximumFractionDigits:e}):"\u2014"};var pl=(n,e=2)=>{let t=Number(n);if(!Number.isFinite(t))return"\u2014";let i=t.toFixed(e);i.includes(".")&&(i=i.replace(/0+$/,"").replace(/\.$/,""));let[s,r]=i.split("."),a=s.startsWith("-")?"-":"",o=(a?s.slice(1):s).replace(/\B(?=(\d{3})+(?!\d))/g,",");return r?`${a}${o}.${r}`:`${a}${o}`},ru=()=>{let n=new Date,e=t=>String(t).padStart(2,"0");return`${n.getFullYear()}-${e(n.getMonth()+1)}-${e(n.getDate())}`};function Qi(){let n=ru();return O.params.project||(O.params.project={}),O.params.project.date===n?!1:(O.params.project.date=n,!0)}var O={lang:"zh",display:"metric",params:is({building:{use:"factory",length:30,width:15,eaveHeight:6},project:{date:ru(),revision:"V1.0",code:"ZS-SCHEME-0001"}}),derived:null,structure:null,proj:null,lastValidParams:null,scene:null,mounted:!1,mode:"build",view:"outside-hero",vis:"both",safe:!1,pendingFrame:0},au=[{group:"grp.building",items:[{path:"building.use",type:"select",labelKey:"f.use",rebuild:!0,options:Hs.map(n=>({value:n,labelKey:`use.${n}`}))},{path:"building.length",type:"range",labelKey:"f.length",min:5,max:200,step:1,unit:"m",kind:"length"},{path:"building.width",type:"range",labelKey:"f.width",min:5,max:120,step:1,unit:"m",kind:"length"},{path:"building.eaveHeight",type:"range",labelKey:"f.eave",min:3,max:30,step:.1,unit:"m",kind:"length"}]},{group:"grp.structure",items:[{path:"roof.slopeDeg",type:"range",labelKey:"f.slope",min:1,max:30,step:.5,unit:"\xB0"},{path:"structure.bayTarget",type:"range",labelKey:"f.bay",min:5,max:9,step:.5,unit:"m",kind:"length"},{path:"structure.purlinSpacing",type:"range",labelKey:"f.purlin",min:1,max:2,step:.05,unit:"m",kind:"length"},{path:"structure.girtSpacing",type:"range",labelKey:"f.girt",min:1,max:2,step:.05,unit:"m",kind:"length"},{path:"structure.braceEveryN",type:"range",labelKey:"f.brace",min:1,max:10,step:1,unit:"N"}]},{group:"grp.envelope",items:[{path:"envelope.cladding",type:"select",labelKey:"f.cladding",rebuild:!0,options:Gs.map(n=>({value:n,labelKey:`clad.${n}`}))},{path:"envelope.roofColor",type:"color",labelKey:"f.roofColor"},{path:"envelope.wallColor",type:"color",labelKey:"f.wallColor"},{path:"openings.doors.0.qty",type:"range",labelKey:"f.doors",min:1,max:4,step:1,unit:"\u6A18",rebuild:!0}]}];function ou(n,e){return e.split(".").reduce((t,i)=>t?.[i],n)}function _i(n,e,t){let i=e.split("."),s=n;for(let r=0;r<i.length-1;r+=1){let a=i[r];(s[a]==null||typeof s[a]!="object")&&(s[a]=/^\d+$/.test(i[r+1])?[]:{}),s=s[a]}return s[i[i.length-1]]=t,n}function gl(n){let e={minLength:ut.length.min,minWidth:ut.width.min,minEave:ut.eaveHeight.min},t=n&&n.openings?[...n.openings.doors||[],...n.openings.windows||[]]:[];for(let s of t){let r=Number(s.offset||0)+Number(s.width||0);s.wall==="front"||s.wall==="back"?e.minLength=Math.max(e.minLength,r):e.minWidth=Math.max(e.minWidth,r),e.minEave=Math.max(e.minEave,Number(s.height||0))}let i=s=>Math.ceil(s*10)/10;return{minLength:i(e.minLength),minWidth:i(e.minWidth),minEave:i(e.minEave)}}function lu(n,e){let t=gl(e);return n==="building.length"?t.minLength:n==="building.width"?t.minWidth:n==="building.eaveHeight"?t.minEave:null}function A_(n){let e=gl(n),t=n;return Number(t.building.length)<e.minLength&&(t=_i(t,"building.length",e.minLength)),Number(t.building.width)<e.minWidth&&(t=_i(t,"building.width",e.minWidth)),Number(t.building.eaveHeight)<e.minEave&&(t=_i(t,"building.eaveHeight",e.minEave)),t}function cu(){let n=Te("#paramGroups");n.innerHTML="";for(let e of au){let t=document.createElement("div");t.className="group";let i=document.createElement("h3");i.textContent=Ye(e.group),t.appendChild(i);for(let s of e.items)t.appendChild(R_(s));n.appendChild(t)}da()}function R_(n){let e=document.createElement("div");if(e.className="field",e.dataset.path=n.path,n.type==="color"){let r=document.createElement("div");r.className="row";let a=document.createElement("label");a.textContent=Ye(n.labelKey),a.htmlFor=`in-${n.path}`,r.appendChild(a),e.appendChild(r);let o=document.createElement("div");o.className="color-row";let l=document.createElement("input");return l.type="color",l.id=`in-${n.path}`,l.addEventListener("input",()=>dl(n,l.value,!1)),o.appendChild(l),e.appendChild(o),e}let t=document.createElement("div");t.className="row";let i=document.createElement("label");i.textContent=Ye(n.labelKey),i.htmlFor=`in-${n.path}`;let s=document.createElement("span");if(s.className="val",t.appendChild(i),t.appendChild(s),e.appendChild(t),n.type==="range"){let r=document.createElement("input");r.type="range",r.id=`in-${n.path}`,r.min=n.min,r.max=n.max,r.step=n.step,r.addEventListener("input",()=>dl(n,Number(r.value),!1)),e.appendChild(r)}else if(n.type==="select"){let r=document.createElement("select");r.id=`in-${n.path}`;for(let a of n.options){let o=document.createElement("option");o.value=a.value,o.textContent=Ye(a.labelKey,a.value),r.appendChild(o)}r.addEventListener("change",()=>dl(n,r.value,!0)),e.appendChild(r)}return e}function C_(n,e){if(n.type==="select"){let t=n.options.find(i=>i.value===e);return t?Ye(t.labelKey,t.value):String(e)}if(n.type==="color")return String(e);if(n.kind==="length"){if(O.display==="imperial"){let t=Number(e)/.3048;return`${mn(t,1)}<span class="unit">ft</span>`}return`${mn(e,2)}<span class="unit">m</span>`}return`${mn(e,1)}<span class="unit">${n.unit==="\u6A18"?Ye("unit.door"):n.unit||""}</span>`}function da(){for(let n of au)for(let e of n.items){let t=Te(`.field[data-path="${e.path}"]`);if(!t)continue;let i=ou(O.params,e.path),s=t.querySelector("input, select");if(s&&(e.type==="color"?s.value=P_(i):O.display==="imperial"&&e.kind==="length"?s.value=Number(i)/.3048:s.value=i,e.type==="range")){let a=lu(e.path,O.params);if(a!=null){let o=O.display==="imperial"&&e.kind==="length"?Math.round(a/.3048*10)/10:a;s.min=o;let l=t.querySelector(".hint.floor");l||(l=document.createElement("div"),l.className="hint floor",t.appendChild(l)),l.textContent=Re(`\u6700\u5C0F ${mn(o,1)} ${zmU()}\uFF08\u6D1E\u53E3\u9700\u843D\u5728\u5899\u5185 / \u6D1E\u9AD8\u4E0D\u8D85\u6A90\u9AD8\uFF09`,`Min ${mn(o,1)} ${zmU()} (openings must fit inside the wall / below the eave)`)}}let r=t.querySelector(".val");if(r&&(r.innerHTML=C_(e,i)),e.path==="structure.bayTarget"&&O.derived){let a=t.querySelector(".hint");a||(a=document.createElement("div"),a.className="hint",t.appendChild(a)),a.textContent=Re(`\u5B9E\u9645\u67F1\u8DDD ${zmN(O.derived.bay,2)} ${zmU()} \xD7 ${O.derived.bays} \u8DE8 \u2192 ${O.derived.frames} \u6980`,`Actual ${zmN(O.derived.bay,2)} ${zmU()} \xD7 ${O.derived.bays} bays \u2192 ${O.derived.frames} frames`)}}for(let n of Yt("[data-preset]")){let[e,t,i]=n.dataset.preset.split(",").map(Number),s=O.params.building;n.setAttribute("aria-pressed",String(Math.abs(s.length-e)<.01&&Math.abs(s.width-t)<.01&&Math.abs(s.eaveHeight-i)<.01))}}function P_(n){let e=String(n||"").trim();return/^#[0-9a-f]{6}$/i.test(e)?e:"#4d6f9f"}function gn(n="init"){Qi(),O.params=A_(O.params);let e=sn(O.params);if(O.params=e.params,O.safe=e.ok&&!e.warnings.length,!e.ok){eu("bad",Re("\u53C2\u6570\u975E\u6CD5\uFF1A","Invalid parameters: ")+e.errors.map(t=>`${t.path} ${t.message}`).join("\uFF1B"),{fix:!!O.lastValidParams}),I_(e.errors),nu(!1),da();return}hu(),O.lastValidParams=JSON.parse(JSON.stringify(e.params)),O.derived=xi(e.params),O.structure=Ws(e.params,O.derived),O.proj=Qh(e.params,O.lang),eu(e.warnings.length?"warn":"ok",L_()),nu(!0),da(),gi(),N_(),pu(),mu(e.warnings),B_(),z_(),H_(),G_(),bu(),F_(n)}function L_(){let n=O.derived,e=O.params,t=Re(`\u540C\u4E00\u53C2\u6570\u6E90 \xB7 ${zmN(e.building.length)} \xD7 ${zmN(e.building.width)} \xD7 ${zmN(e.building.eaveHeight)} ${zmU()} \u2192 ${n.frames} \u6980 / ${n.columns} \u67F1 / ${n.purlin.lines} \u6AA9\u6761\u7EBF / ${n.girt.pieces} \u5899\u6881 / BOM ${O.proj.bom.rows.length} \u884C`,`Single source \xB7 ${zmN(e.building.length)} \xD7 ${zmN(e.building.width)} \xD7 ${zmN(e.building.eaveHeight)} ${zmU()} \u2192 ${n.frames} frames / ${n.columns} columns / ${n.purlin.lines} purlin lines / ${n.girt.pieces} girts / ${O.proj.bom.rows.length} BOM rows`),i=O.proj.validation.warnings.length?Re(`\u3000${O.proj.validation.warnings.length} \u6761\u63D0\u793A`,`\u3000${O.proj.validation.warnings.length} warning(s)`):"";return t+i}function eu(n,e,t={}){let i=Te("#banner");i.className=`banner ${n}`,Te("#bannerText").textContent=e;let s=Te("#bannerFix");if(s&&s.remove(),t.fix){let r=document.createElement("button");r.id="bannerFix",r.className="fix-btn",r.type="button",r.textContent=Re("\u6062\u590D\u4E3A\u4E0A\u4E00\u6B21\u5408\u6CD5\u53C2\u6570","Restore last valid"),r.addEventListener("click",()=>{O.lastValidParams&&(O.params=JSON.parse(JSON.stringify(O.lastValidParams)),gn("recover"),$t(Re("\u5DF2\u6062\u590D\u4E3A\u4E0A\u4E00\u6B21\u5408\u6CD5\u53C2\u6570","Restored the last valid parameters")))}),i.appendChild(r)}}function I_(n){hu();let e=O.params,t=new Set;for(let i of n||[]){let s=String(i.path||""),r=null;if(s.startsWith("building."))r=s;else if(s.startsWith("openings.")){let a=s.split(".")[1],o=[...e.openings.doors||[],...e.openings.windows||[]].find(l=>l.id===a);o&&(r=o.wall==="front"||o.wall==="back"?"building.length":"building.width",Number(o.height)>Number(e.building.eaveHeight)&&tu("building.eaveHeight",Re("\u6D1E\u9AD8\u8D85\u8FC7\u6A90\u9AD8","Opening taller than eave")))}else Te(`.field[data-path="${s}"]`)&&(r=s);if(r&&!t.has(r)){t.add(r);let a=s.startsWith("building.")||s.startsWith("openings.")?Re("\u8BE5\u5C3A\u5BF8\u9700\u5BB9\u7EB3\u6D1E\u53E3\u4F4D\u7F6E","Too small for the current openings"):Re("\u8D85\u51FA\u5141\u8BB8\u8303\u56F4","Outside the allowed range");tu(r,a)}}}function tu(n,e){let t=Te(`.field[data-path="${n}"]`);if(!t)return;t.classList.add("bad");let i=t.querySelector(".hint.err");i||(i=document.createElement("div"),i.className="hint err",t.appendChild(i)),i.textContent=e}function hu(){for(let n of Yt(".field.bad")){n.classList.remove("bad");let e=n.querySelector(".hint.err");e&&e.remove()}}function nu(n){n||(Te("#consBadge").className="cons-badge bad",Te("#consBadge").textContent=Re("\u53C2\u6570\u975E\u6CD5","Invalid parameters"))}var ua={frames:"ridge",columns:"column",doors:"door",windows:"window"};function uu(n){let e={},t={};for(let i of n.parts){t[i.element]=(t[i.element]||0)+i.instances;let s=i.subElement?`${i.element}/${i.subElement}`:i.element;e[s]=(e[s]||0)+i.instances}return{frames:t[ua.frames]||0,columns:t[ua.columns]||0,purlins:e.purlin||0,girts:e["purlin/wallgirt"]||0,columnBrace:e.brace||0,roofBrace:e["brace/roofbrace"]||0,ties:e["brace/tie"]||0,doors:t[ua.doors]||0,windows:t[ua.windows]||0}}function du(n){let e=n.derived,t=e.openingRows.filter(s=>s.kind==="door").length,i=e.openingRows.filter(s=>s.kind==="window").length;return{frames:e.frames,columns:e.columns,purlins:e.purlin.lines,girts:e.girt.pieces,columnBrace:e.brace.diagonals,roofBrace:e.roofBrace.diagonals,ties:e.tie.lines,doors:t,windows:i}}function Nn(n,e){let t=0;for(let i of e){let s=n.bom.rows.find(r=>r.id===i);s&&typeof s.qty=="number"&&(t+=s.qty)}return t}function fu(n){let e=n.bom.rows.filter(i=>/^C0/.test(i.id)).map(i=>i.id),t=n.bom.rows.filter(i=>/^C1/.test(i.id)).map(i=>i.id);return{frames:Nn(n,["A02"]),columns:Nn(n,["A01"]),purlins:Nn(n,["A03"]),girts:Nn(n,["A04"]),columnBrace:Nn(n,["A05"]),roofBrace:Nn(n,["A06"]),ties:Nn(n,["A07"]),doors:Nn(n,e),windows:Nn(n,t)}}var D_=["frames","columns","purlins","girts","columnBrace","roofBrace","ties","doors","windows"];function N_(){let n=Te("#consBody"),e=uu(O.structure),t=du(O.proj),i=fu(O.proj),s=D_.map(l=>{let c=e[l],h=t[l],d=i[l];return{key:l,three:c,draw:h,bom:d,same:c===h&&h===d}});n.innerHTML=s.map(l=>`<tr class="${l.same?"":"bad"}">
        <td>${Mt(Ye(`cons.rows.${l.key}`))}${l.same?"":" \u26A0"}</td>
        <td>${l.three}</td><td>${l.draw}</td><td>${l.bom}</td>
      </tr>`).join("");let r=s.filter(l=>!l.same),a=Te("#consBadge");r.length===0?(a.className="cons-badge ok",a.textContent=`\u2713 ${Ye("cons.pass")} \xB7 9/9 ${Re("\u9879","items")}`):(a.className="cons-badge bad",a.textContent=`\u2717 ${Ye("cons.fail")} \xB7 ${r.length} ${Re("\u9879\u4E0D\u4E00\u81F4\uFF1A","mismatch: ")}${r.map(l=>Ye(`cons.rows.${l.key}`)).join("\u3001")}`);let o=O.structure.stats.memberInstances;a.title=Re(`3D \u6784\u4EF6\u5B9E\u4F8B\u5408\u8BA1 ${o}\uFF1BBOM ${O.proj.bom.rows.length} \u884C = \u76F4\u7B97 ${O.proj.bom.byState.GEOMETRIC} + \u5F85\u786E\u8BA4 ${O.proj.bom.byState.ENGINEER_REVIEW}`,`3D instances ${o}; BOM ${O.proj.bom.rows.length} rows = ${O.proj.bom.byState.GEOMETRIC} direct + ${O.proj.bom.byState.ENGINEER_REVIEW} review`),O.consRows=s}function pu(){let n=O.derived,e=O.display==="imperial",t=r=>`${pl(e?r/.3048:r,2)} ${e?"ft":"m"}`,i=r=>`${pl(e?r*wl:r,1)} ${e?"ft\xB2":"m\xB2"}`,s=[["metrics.area",i(n.footprintArea),Re("\u5360\u5730 / \u5EFA\u7B51\u9762\u79EF","Footprint / GFA")],["metrics.eave",t(n.eaveHeight),""],["metrics.ridge",t(n.ridgeHeight),""],["metrics.bay",t(n.bay),""],["metrics.roof",i(n.roofArea),""],["metrics.wall",i(n.wallPanelArea),""]];Te("#metrics").innerHTML=s.map(([r,a])=>`<div class="metric"><b>${Mt(a)}</b><span>${Mt(Ye(r))}</span></div>`).join("")}function U_(n){if(typeof n=="string"){let i=n.indexOf(" / ");return i===-1?n:Re(n.slice(0,i),n.slice(i+3))}if(!n)return"";let e=n.message||n.path||"",t=n.messageEn||n.message||n.path||e;return Re(e,t)}function mu(n){let e=Te("#warnBox");if(!n||!n.length){e.hidden=!0,e.innerHTML="";return}e.hidden=!1,e.innerHTML=n.map(t=>`\xB7 ${Mt(U_(t))}`).join("<br>")}function O_(){let n=ia(),e=Te("#stage");if(!n.supported){Bs(n.reason||"no-webgl");return}try{let t=Vh({params:O.params,tier:n.tier});t.mount(e,{tier:n.tier,reducedMotion:n.reducedMotion,params:O.params}),O.scene=t,O.mounted=!0,t.on("ready",()=>{gi();try{t.setVisibility(O.vis),t.setColors({roof:O.params.envelope.roofColor,wall:O.params.envelope.wallColor}),t.goToViewpoint(O.view)}catch{}}),t.on("structureChange",gi),t.on("error",i=>{i&&i.code==="E_ENV_NO_WEBGL"&&Bs("no-webgl")}),t.on("partSelect",i=>{i&&i.partId&&$t(`${i.partId}${i.part&&i.part.basisKey?` \xB7 ${i.part.basisKey}`:""}`,2200)}),O.hudTimer&&clearInterval(O.hudTimer),O.hudTimer=setInterval(gi,500),gi()}catch(t){let i=t&&t.code||"";/WEBGL|ENGINE_LOAD/.test(i)?Bs(i):(Bs("init-failed"),$t(String(t&&t.message?t.message:t)))}}function Bs(n){O.safe=!1;let e=Te("#fallback");e.hidden=!1,e.dataset.show="1",Te("#fallbackMsg").textContent=`${Ye("fallback.msg")}${n?`\uFF08${n}\uFF09`:""}`,gu(),Te("#stage").classList.add("is-fallback")}function gu(){if(!O.proj||!O.proj.sheets.length)return;let n=O.proj.sheets.find(e=>e.id==="plan");n&&(Te("#fallbackSvg").innerHTML=Us(n))}function F_(n){if(!O.mounted||!O.scene){gu();return}try{let e=O.scene.setParams(O.params,{reason:n});O.scene.setColors({roof:O.params.envelope.roofColor,wall:O.params.envelope.wallColor}),gi()}catch(e){e&&e.code==="E_ENV_NO_WEBGL"?Bs("no-webgl"):$t(String(e&&e.message?e.message:e))}}function gi(){let n=O.mounted&&O.scene?O.scene.getDiagnostics():null;if(!n)return;let e=n.derived||{};e.frames!=null&&(Te("#hudHash").textContent=Re(`${e.frames} \u6980 \xB7 ${e.columns} \u67F1`,`${e.frames} frames / ${e.columns} columns`)),Te("#hudTris").textContent=Re(`\u4E09\u89D2\u9762 ${mn(n.triangles,0)}`,`Triangles: ${mn(n.triangles,0)}`),Te("#hudInst").textContent=Re(`\u5B9E\u4F8B ${n.instances}`,`Instances: ${n.instances}`),Te("#hudFps").textContent=n.fps?`FPS ${Math.round(n.fps)}`:"FPS \u2014"}function B_(){let n=Te("#sheets"),e=O.proj;if(!e||!e.sheets.length){n.innerHTML="";return}n.innerHTML=`<p class="sheet-si">${Re("\u56FE\u7EB8\u6309\u516C\u5236\uFF08SI\uFF09\uFF0C\u4E0E DXF/SVG \u5BFC\u51FA\u540C\u6E90","Drawings in metric (SI) \xB7 same source as DXF/SVG export")}</p>`+e.sheets.map((t,i)=>{let s=ui()==="en"?t.titleEn:t.titleZh;return`<article class="sheet" data-sheet="${t.id}">
        <div class="sheet-head">
          <b>${Mt(s)}</b>
          <span class="code">${Mt(t.id)} \xB7 ${t.prims.length} ${Re("\u56FE\u5143","prims")}</span>
          <span class="acts">
            <button type="button" data-dl-svg="${i}">SVG</button>
            <button type="button" data-dl-dxf="${i}">DXF</button>
          </span>
        </div>
        <div class="sheet-body">${Us(t)}</div>
      </article>`}).join(""),Te("#tabMeta").textContent=Re(`${e.sheets.length} \u5F20 \xB7 \u5171 ${e.sheets.reduce((t,i)=>t+i.prims.length,0)} \u56FE\u5143`,`${e.sheets.length} sheets \xB7 ${e.sheets.reduce((t,i)=>t+i.prims.length,0)} prims`);for(let t of Yt("[data-dl-svg]"))t.addEventListener("click",()=>{Qi()&&gn("ident-date");let i=O.proj.sheets[Number(t.dataset.dlSvg)];ml(`${i.id}.svg`,Us(i),"image/svg+xml")});for(let t of Yt("[data-dl-dxf]"))t.addEventListener("click",()=>{Qi()&&gn("ident-date");let i=O.proj.sheets[Number(t.dataset.dlDxf)];ml(`${i.id}.dxf`,ul(i),"application/dxf")})}function z_(){let n=O.proj,t=Te(".bom-table").querySelector("thead");t.innerHTML=`<tr>
      <th>${Ye("bom.id")}</th>
      <th>${Ye("bom.name")}</th>
      <th class="unit">${Ye("bom.unit")}</th>
      <th>${Ye("bom.qty")}</th>
      <th>${Ye("bom.state")}</th>
      <th class="basis">${Ye("bom.basis")}</th>
    </tr>`;let B=O.display==="imperial"&&n.bomImp?n.bomImp:n.bom,i=B.rows;Te("#bomBody").innerHTML=i.map(s=>{let r=ui()==="en"?s.nameEn:s.nameZh,a=ui()==="en"?s.unitEn:s.unitZh,o=ui()==="en"?s.basisEn:s.basisZh,l=s.qty===null?'<span class="qty-null">\u2014</span>':mn(s.qty,2),c=s.state==="GEOMETRIC"?Ye("bom.geometric"):Ye("bom.review");return`<tr>
        <td class="id">${Mt(s.id)}</td>
        <td>${Mt(r)}</td>
        <td class="unit">${Mt(a)}</td>
        <td class="num"><span class="qty-v">${l}</span><span class="qty-unit">${Mt(a)}</span></td>
        <td><span class="st ${s.state}">${Mt(c)}</span></td>
        <td class="basis">${Mt(o)}</td>
      </tr>`}).join(""),Te("#bomSum").innerHTML=`
    <span>${i.length} ${Re("\u884C","rows")}</span>
    <span class="g">${Ye("bom.geometric")} ${B.byState.GEOMETRIC}</span>
    <span class="r">${Ye("bom.review")} ${B.byState.ENGINEER_REVIEW}</span>
    <span>${Re("\u4E0D\u767B\u8BB0\u7ECF\u9A8C\u7CFB\u6570\uFF1A\u7B97\u4E0D\u51FA\u5C31\u7ED9\u4E0D\u51FA\u6570\u5B57","No empirical factors: no number when it cannot be computed")}</span>`,k_(i.length)}function k_(n){let e=Te('#tabs button[data-tab="bom"]');e&&(e.textContent=Re(`BOM ${n} \u884C`,`BOM (${n} rows)`))}var V_=[["bays","\u67F1\u8DDD\u6570\u91CF","Bays",0],["bay","\u5B9E\u9645\u67F1\u8DDD m","Bay spacing m",2],["frames","\u6980\u6570 = \u67F1\u8DDD\u6570 + 1","Frames = bays + 1",0],["columns","\u94A2\u67F1 = \u6980 \xD7 (\u8DE8 + 1)","Columns = frames \xD7 (spans + 1)",0],["purlin.rowsPerSlope","\u6BCF\u5761\u6AA9\u6761\u6392\u6570","Purlin rows / slope",0],["purlin.lines","\u6AA9\u6761\u7EBF\u6570\uFF08\u5171\u4EAB\u5C4B\u810A\uFF09","Purlin lines (shared ridge)",0],["girt.rows","\u5899\u6881\u6392\u6570","Wall girt rows",0],["girt.pieces","\u5899\u6881\u6839\u6570 = \u6392 \xD7 4 \u9762","Wall girt pieces = rows \xD7 4 wall faces",0],["brace.diagonals","\u67F1\u95F4\u652F\u6491\u659C\u6746","Column bracing diagonals",0],["roofBrace.diagonals","\u5C4B\u9762\u652F\u6491\u659C\u6746","Roof bracing diagonals",0],["tie.lines","\u7CFB\u6746\u9053\u6570\uFF08\u5168\u957F\uFF09","Tie rod lines (full length)",0],["slopeDeg","\u5761\u5EA6 \xB0","Slope \xB0",2],["rise","\u77E2\u9AD8 m","Rise m",2],["ridgeHeight","\u810A\u9AD8 m","Ridge height m",2],["slopeLength","\u659C\u957F m","Slope length m",2],["roofArea","\u5C4B\u9762\u5C55\u5F00\u9762\u79EF m\xB2","Roof area m\xB2",1],["wallPanelArea","\u5899\u677F\u51C0\u9762\u79EF m\xB2","Wall panel net area m\xB2",1],["openingsArea","\u6D1E\u53E3\u9762\u79EF m\xB2","Openings area m\xB2",1],["ridgeLength","\u5C4B\u810A\u957F\u5EA6 m","Ridge length m",2],["gutterLength","\u5929\u6C9F\u957F\u5EA6 m","Gutter length m",2],["downspoutCount","\u843D\u6C34\u7BA1\u6839\u6570","Downspout count",0]];function H_(){let n=O.derived,e=Te("#deriveBody");e.innerHTML=V_.map(([t,i,s,r])=>{let a=ou(n,t);return`<div class="derive-item"><span style="font-family:inherit">${Mt(Re(i,s))}</span><b>${pl(a,r)}</b></div>`}).join("")+`<div class="derive-note">${Mt(Ye("derive.hint"))}</div>`}function G_(){let n=O.derived,e=O.structure?O.structure.parts.slice(0,3).map(l=>l.id):[],t=O.structure?O.structure.parts.every(l=>/^zs-[a-z]+-[a-z]+-[a-z0-9]+$/.test(l.id)&&l.id.length<=32):!1,i=(l,c)=>`<div class="api-card"><h4>${Mt(l)}</h4><ul>${c.map(h=>`<li>${h}</li>`).join("")}</ul></div>`,s=["createScene / mount / dispose","setParams(params, {reason})","setMode(build|explode|inside)","setVisibility(both|frame|shell|hidden)","setColors({roof, wall})","playBuild / setProgress / setExplode","selectPart / projectPart","goToViewpoint(id) / resetView","setReducedMotion / pause / resume","getState / getDiagnostics"],r=["ready \xB7 structureChange \xB7 cameraChange","viewpointChange \xB7 modeChange \xB7 visibilityChange","progressChange \xB7 buildStart \xB7 buildComplete","partSelect \xB7 partProject \xB7 qualityChange","fallback \xB7 error"],a=Yt("script[src]").map(l=>l.getAttribute("src")||""),o=a.map(l=>l.split("/").pop()).join(" + ")||"\u2014";Te("#apiBody").innerHTML=i(Re("\u5DF2\u63A5\u5165\u65B9\u6CD5\uFF0812 \u7EC4\uFF09","Methods wired (12 groups)"),s.map(l=>`<code>${Mt(l)}</code>`))+i(Re("\u5DF2\u76D1\u542C\u4E8B\u4EF6","Events subscribed"),r.map(l=>Mt(l)))+i(Re("\u96F6\u4EF6 ID \u8BED\u6CD5","partId grammar"),["<code>zs-&lt;group&gt;-&lt;element&gt;-&lt;tag&gt;</code>",`${Re("\u5168\u91CF\u6821\u9A8C","Full check")}: <b class="${t?"ok":"part"}">${t?"PASS":"FAIL"}</b> \xB7 ${O.structure?O.structure.parts.length:0} ${Re("\u4E2A\u96F6\u4EF6","parts")}`,`${Re("\u793A\u4F8B","Sample")}: ${e.map(l=>`<code>${Mt(l)}</code>`).join(" ")}`])+i(Re("\u6027\u80FD\u9884\u7B97","Performance budget"),[`${Re("\u4EA4\u4E92\u524D\u5916\u90E8\u811A\u672C","External scripts before interaction")}: <b class="ok">${a.length}</b>${a.length?Re(`\uFF08${o}\uFF1B\u7AD9\u70B9\u7EDF\u8BA1\u811A\u672C\u4EC5\u6B63\u5F0F\u7AD9\u542F\u7528\uFF09`,` (${o}; site analytics runs on the production site only)`):Re("\uFF08\u5355\u6587\u4EF6\u5185\u8054\uFF09"," (inlined single file)")}`,`${Re("\u9996\u6279\u4F53\u79EF","First batch")}: <b class="ok">\u2264 3 MiB</b>`,`${Re("\u5355\u753B\u5E03","Single canvas")}: <b class="ok">1</b> ${Re("\u6309\u9700\u6E32\u67D3 / DPR \u5206\u6863","on-demand RAF / DPR tiers")}`,`${Re("\u4E09\u89D2\u9762\u4F30\u7B97","Triangles")}: ${mn(O.structure?O.structure.stats.trianglesEstimate:0,0)}`])+i(Re("\u53C2\u6570\u5951\u7EA6","Parameter contract"),[`${Re("\u53C2\u6570\u53E3\u5F84","Parameter basis")}: ${Re("\u51E0\u4F55\u8F93\u5165\uFF0C\u4E0D\u542B\u622A\u9762\u9009\u578B\u4E0E\u7ED3\u6784\u8BA1\u7B97","geometric inputs only, no section sizing or structural calculation")}`,`${Re("\u7EDF\u4E00 derive \u5165\u53E3","Single derive entry")}: <code>deriveCore()</code>`,`${Re("\u8DE8\u5EA6\u89C4\u5219","Span rule")}: ${Re(`\u5355\u8DE8\u95E8\u5F0F\u521A\u67B6\uFF1B\u5BBD\u5EA6 > ${kt.warningSpan} m\uFF08SI\uFF09\u63D0\u793A\u987B\u7ED3\u6784\u5DE5\u7A0B\u5E08\u590D\u6838`,`single-span portal frame; width > ${kt.warningSpan} m (SI) flagged for engineer review`)}`])+`<div class="api-note">${Mt(Re("\u8BE5\u9762\u677F\u5217\u51FA\u672C\u9875\u4E0E 3D / \u56FE\u7EB8 / BOM \u4E4B\u95F4\u7684\u63A5\u53E3\u65B9\u6CD5\u4E0E\u4E8B\u4EF6\uFF0C\u4F9B\u6280\u672F\u65B9\u5BF9\u63A5\u6838\u5BF9\uFF1B\u540C\u4E00\u4EFD\u6D3E\u751F\u7ED3\u679C\u9A71\u52A8\u4E09\u5904\u8F93\u51FA\u3002","This panel lists the methods and events used between this page and the 3D scene, drawings and BOM, so a technical reviewer can check the wiring; one derived result drives all three outputs."))}</div>`}var iu=0;function dl(n,e,t){let i=e;n.type==="range"&&(i=Number(e),n.path==="structure.braceEveryN"&&(i=Math.round(i)),n.path==="openings.doors.0.qty"&&(i=Math.round(i))),n.kind==="length"&&O.display==="imperial"&&(i=Number(e)*.3048);let s=lu(n.path,O.params);s!=null&&(i<s&&(i=s),n.type==="range"&&Number(i)>Number(n.max)&&(i=Number(n.max))),O.params=_i(O.params,n.path,i),clearTimeout(iu),iu=setTimeout(()=>{gn(`ui:${n.path}`),n.rebuild&&$t(Ye("toast.applied"))},t?0:90)}function _u(n,e,t){O.params=_i(O.params,"building.length",n),O.params=_i(O.params,"building.width",e),O.params=_i(O.params,"building.eaveHeight",t),gn("preset"),$t(Ye("toast.applied"))}function fa(n,e,t){for(let i of Yt(`#${n} button`)){let s=i.dataset[e]===t;i.classList.toggle("on",s),i.setAttribute("aria-pressed",String(s))}}function W_(n){if(O.mode=n,fa("modeSeg","mode",n),!!O.mounted)try{O.scene.setMode(n),n==="build"&&O.scene.playBuild()}catch(e){$t(String(e&&e.message?e.message:e))}}function $_(n){if(O.view=n,fa("viewSeg","view",n),!!O.mounted)try{O.mode==="inside"&&(O.scene.setMode("build"),O.mode="build",fa("modeSeg","mode","build")),O.scene.goToViewpoint(n)}catch(e){$t(String(e&&e.message?e.message:e))}}function X_(n){if(O.vis=n,fa("visSeg","vis",n),!!O.mounted)try{O.scene.setVisibility(n)}catch(e){$t(String(e&&e.message?e.message:e))}}function xu(n){for(let e of Yt("#tabs button[data-tab]")){let t=e.dataset.tab===n;e.setAttribute("aria-selected",String(t)),e.classList.toggle("on",t)}for(let e of Yt(".tabpane"))e.classList.toggle("on",e.id===`tab-${n}`);Te("#expAllSvg").hidden=n!=="drawings",Te("#expAllDxf").hidden=n!=="drawings",Te("#expBomCsv").hidden=n!=="bom"}function q_(){O.lang=O.lang==="zh"?"en":"zh",rl(O.lang),al(),yu(),Te("#unitBtn").textContent=O.display==="metric"?Ye("unit.metric"):Ye("unit.imperial"),Te("#langBtn").textContent=O.lang==="zh"?"EN":"\u4E2D",cu(),gn("lang")}function Z_(){O.display=O.display==="metric"?"imperial":"metric",Te("#unitBtn").textContent=O.display==="metric"?Ye("unit.metric"):Ye("unit.imperial"),da(),pu(),mu(O.proj?O.proj.validation.warnings:[]),z_(),bu(),Te("#bannerText").textContent=L_()}function yu(){let n=Ye("meta.title",null);n&&(document.title=n);let e=document.querySelector('meta[name="description"]');e&&e.setAttribute("content",Ye("meta.desc",""))}function vu(){try{let n=(new URLSearchParams(location.search).get("lang")||"").toLowerCase();if(n==="en"||n==="zh")return n;let e=(location.pathname||"").toLowerCase();if(/^\/en(\/|$)/.test(e))return"en";if(/^\/zh(\/|$)/.test(e))return"zh";let t=(document.documentElement.getAttribute("lang")||"").toLowerCase();if(t.startsWith("en"))return"en";if(t.startsWith("zh"))return"zh"}catch{}return"zh"}var fl={review:{zh:"/zh/contact/?path=drawings&cta_source=configurator_review#quote-form",en:"/en/contact/?path=drawings&cta_source=configurator_review#quote-form"},quotePhone:"8613192007378"};function Y_(){let n=O.params.building,e=O.display==="imperial",t=i=>e?Math.round(i/.3048*10)/10:i;return`${t(n.length)}\xD7${t(n.width)}\xD7${t(n.eaveHeight)} ${e?"ft":"m"}`}function bu(){let n=Te("#ctaReview"),e=Te("#ctaQuote");if(!n||!e)return;n.href=fl.review[O.lang]||fl.review.zh,n.dataset.ctaSource="configurator_review";let t=Y_(),i=O.lang==="zh"?`\u914D\u7F6E\u5668\u65B9\u6848 ${t}\uFF0C\u60F3\u6309\u8FD9\u4EFD\u6E05\u5355\u8BE2\u4EF7
ref: configurator_quote`:`Configurator scheme ${t}, requesting pricing from this list
ref: configurator_quote`;e.href=`https://wa.me/${fl.quotePhone}?text=${encodeURIComponent(i)}`,e.dataset.ctaSource="configurator_quote"}function $t(n,e=1800){let t=Te("#toast");t.textContent=n,t.dataset.show="1",clearTimeout($t._t),$t._t=setTimeout(()=>{t.dataset.show="0"},e)}function ml(n,e,t){let i=new Blob([e],{type:`${t};charset=utf-8`}),s=URL.createObjectURL(i),r=document.createElement("a");r.href=s,r.download=n,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(s),2e3)}var K_=(()=>{let n=new Uint32Array(256);for(let e=0;e<256;e+=1){let t=e;for(let i=0;i<8;i+=1)t=t&1?3988292384^t>>>1:t>>>1;n[e]=t>>>0}return n})();function J_(n){let e=4294967295;for(let t=0;t<n.length;t+=1)e=K_[(e^n[t])&255]^e>>>8;return(e^4294967295)>>>0}function Mu(n){let e=new TextEncoder,t=[],i=[],s=0,r=c=>{let h=new Uint8Array(4);return h[0]=c&255,h[1]=c>>>8&255,h[2]=c>>>16&255,h[3]=c>>>24&255,h},a=c=>{let h=new Uint8Array(2);return h[0]=c&255,h[1]=c>>>8&255,h};for(let c of n){let h=typeof c.data=="string"?e.encode(c.data):c.data,d=J_(h),f=[r(67324752),a(20),a(0),a(0),a(0),a(0),r(d),r(h.length),r(h.length),a(c.name.length),a(0),e.encode(c.name)],m=30+c.name.length;for(let g of f)t.push(g);t.push(h),i.push([r(33639248),a(20),a(20),a(0),a(0),a(0),a(0),r(d),r(h.length),r(h.length),a(c.name.length),a(0),a(0),a(0),a(0),r(0),r(s),e.encode(c.name)]),s+=m+h.length}let o=s,l=0;for(let c of i){for(let h of c)t.push(h);l+=c.reduce((h,d)=>h+d.length,0)}return t.push(r(101010256),a(0),a(0),a(n.length),a(n.length),r(l),r(o),a(0)),new Blob(t,{type:"application/zip"})}function Su(n,e){let t=URL.createObjectURL(e),i=document.createElement("a");i.href=t,i.download=n,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(t),2e3)}function j_(){if(!O.proj)return;Qi()&&gn("ident-date");let n=O.proj.sheets.map(e=>({name:`${e.id}.svg`,data:Us(e)}));Su(`zhongsai-scheme-drawings-svg-${_l()}.zip`,Mu(n)),$t(Re(`\u5DF2\u5BFC\u51FA ${n.length} \u5F20 SVG`,`Exported ${n.length} SVGs`))}function Q_(){if(!O.proj)return;Qi()&&gn("ident-date");let n=O.proj.sheets.map(e=>({name:`${e.id}.dxf`,data:ul(e)}));Su(`zhongsai-scheme-drawings-dxf-${_l()}.zip`,Mu(n)),$t(Re(`\u5DF2\u5BFC\u51FA ${n.length} \u5F20 DXF`,`Exported ${n.length} DXFs`))}function ex(){if(!O.proj)return;Qi()&&gn("ident-date");let n=O.params.project||{},e=["id","project_code","project_revision","project_date","category","name_zh","name_en","unit_zh","unit_en","qty","state","basis_zh","basis_en"],t=s=>`"${String(s??"").replace(/"/g,'""')}"`,i=[e.join(",")].concat(O.proj.bom.rows.map(s=>[s.id,n.code||"",n.revision||"",n.date||"",s.catZh,s.nameZh,s.nameEn,s.unitZh,s.unitEn,s.qty===null?"":s.qty,s.state,s.basisZh,s.basisEn].map(t).join(",")));ml(`zhongsai-scheme-bom-${_l()}.csv`,`\uFEFF${i.join(`\r
`)}`,"text/csv"),$t(Re(`\u5DF2\u5BFC\u51FA ${O.proj.bom.rows.length} \u884C BOM`,`Exported ${O.proj.bom.rows.length} BOM rows`))}function _l(){let n=O.params.building;return`${n.length}x${n.width}x${n.eaveHeight}`.replace(/\./g,"_")}function Mt(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Fs(n){document.body.classList.toggle("panel-open",!!n);let e=Te("#panelBtn");e&&e.setAttribute("aria-expanded",String(!!n));let t=Te("#panelScrim");t&&t.setAttribute("aria-hidden",String(!n))}function tx(){for(let n of Yt("[data-preset]"))n.addEventListener("click",()=>{let[e,t,i]=n.dataset.preset.split(",").map(Number);_u(e,t,i),window.matchMedia&&window.matchMedia("(max-width: 1180px)").matches&&Fs(!1)});Te("#panelBtn").addEventListener("click",()=>Fs(!document.body.classList.contains("panel-open"))),Te("#panelClose").addEventListener("click",()=>Fs(!1)),Te("#panelScrim").addEventListener("click",()=>Fs(!1));for(let n of Yt("#modeSeg button"))n.addEventListener("click",()=>W_(n.dataset.mode));for(let n of Yt("#viewSeg button"))n.addEventListener("click",()=>$_(n.dataset.view));for(let n of Yt("#visSeg button"))n.addEventListener("click",()=>X_(n.dataset.vis));for(let n of Yt("#tabs button[data-tab]"))n.addEventListener("click",()=>xu(n.dataset.tab));Te("#langBtn").addEventListener("click",q_),Te("#unitBtn").addEventListener("click",Z_),Te("#expAllSvg").addEventListener("click",j_),Te("#expAllDxf").addEventListener("click",Q_),Te("#expBomCsv").addEventListener("click",ex),window.addEventListener("resize",()=>{if(O.mounted)try{O.scene.resize&&O.scene.resize()}catch{}}),document.addEventListener("keydown",n=>{if(n.key==="Escape"&&document.body.classList.contains("panel-open")&&Fs(!1),n.key==="Escape"&&O.mounted)try{O.scene.selectPart(null)}catch{}})}function su(){O.lang=vu(),rl(O.lang),al(),yu(),Te("#unitBtn").textContent=O.display==="metric"?Ye("unit.metric"):Ye("unit.imperial"),Te("#langBtn").textContent=O.lang==="zh"?"EN":"\u4E2D",tx(),cu(),xu("drawings"),gn("boot"),O_(),setTimeout(()=>gi(),900)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",su):su();window.__ZS__={get state(){return O},counts(){return!O.structure||!O.proj?{three:null,drawings:null,bom:null,derived:null}:{three:uu(O.structure),drawings:du(O.proj),bom:fu(O.proj),derived:{frames:O.derived.frames,columns:O.derived.columns,purlins:O.derived.purlin.lines,girts:O.derived.girt.pieces,ties:O.derived.tie.lines}}},sceneHash(){try{return O.scene?O.scene.getState().hash:""}catch{return""}},rebuilds(){try{return O.scene?O.scene.getDiagnostics().rebuilds:0}catch{return 0}},bounds(){return gl(O.params)},set(n){O.params={...O.params,...n},gn("api")},setPreset(n,e,t){_u(n,e,t)},lang:()=>ui(),cta(){let n=Te("#ctaReview"),e=Te("#ctaQuote");return{review:n?n.getAttribute("href"):null,reviewSource:n?n.dataset.ctaSource:null,quote:e?e.getAttribute("href"):null,quoteSource:e?e.dataset.ctaSource:null,reviewText:n?n.textContent.trim():null,quoteText:e?e.textContent.trim():null}},detectLang:vu,scene:()=>O.scene};})();
