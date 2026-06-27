import{j as t}from"./index-lGbbe_ce.js";import{F as s}from"./index-YL9EVHqY.js";import{S as d}from"./SectionHeading-BIfOn8Nb.js";import"./DiaTextReveal-C0utImgf.js";const m=()=>{const n={secondary:"#06B6D4",dark:"#0F172A",bg:"#F8FAFC"},r=[{title:"Sponsorship",name:"Priyansh Saharawat",email:"priyansh@fintrexmedia.com",phone:"+91 7011499056",linkedin:"https://www.linkedin.com/in/priyansh-saharawat-67b43a2aa/"},{title:"Speaking",name:"Priyanshi Chaudhary",email:"priyanshi@fintrexmedia.com",phone:"+91 8755676010",linkedin:"https://www.linkedin.com/in/priyanshi-chaudhary-a434a528b/"},{title:"Delegate",name:"Basant Sharma",email:"basant@fintrexmedia.com",phone:"+91 7505024107",linkedin:"https://www.linkedin.com/in/basant-sharma-300626314/"},{title:"Delegate",name:"Jyoti Dhiman",email:"jyoti@fintrexmedia.com",phone:"+91 9536307418",linkedin:"https://www.linkedin.com/in/jyoti-dhiman-269413390/"}],e={primary:"#2563EB",secondary:"#06B6D4"};return t.jsxs("section",{id:"contact",style:{background:n.bg,padding:"70px 20px",position:"relative",overflow:"hidden",fontFamily:"Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",color:n.dark},children:[t.jsx("style",{children:`
          @media (max-width: 950px) {
            .contact-grid {
              gap: 16px !important;
            }
            .contact-card {
              width: calc(50% - 8px) !important;
            }
          }

          @media (max-width: 640px) {
            .contact-grid {
              flex-direction: column !important;
              align-items: center !important;
            }
            .contact-card {
              width: 100% !important;
              max-width: 380px !important;
            }
            .contact-title {
              font-size: 22px !important;
            }
          }

          @media (max-width: 420px) {
            .contact-card {
              padding: 18px !important;
            }
            .contact-name {
              font-size: 17px !important;
            }
          }
        `}),t.jsx("div",{style:{position:"absolute",inset:0,backgroundImage:"radial-gradient(rgba(37,99,235,0.08) 1px, transparent 1px)",backgroundSize:"22px 22px",opacity:.55,pointerEvents:"none"}}),t.jsxs("div",{style:{maxWidth:"1240px",margin:"0 auto",position:"relative",zIndex:2},children:[t.jsx(d,{left:"CONTACT",right:"US"}),t.jsx("div",{className:"contact-grid",style:{display:"flex",flexWrap:"wrap",justifyContent:"center",gap:"20px",marginTop:"35px"},children:r.map((i,o)=>t.jsxs("article",{className:"contact-card",style:{width:"calc(25% - 15px)",minWidth:"260px",maxWidth:"320px",background:"linear-gradient(180deg, rgba(255,255,255,0.98), rgba(248,250,252,0.95))",border:"1px solid rgba(37,99,235,0.10)",borderRadius:"20px",overflow:"hidden",boxShadow:"0 18px 40px rgba(15,23,42,0.08)",backdropFilter:"blur(14px)",position:"relative",padding:"24px",transition:"transform 0.3s ease, box-shadow 0.3s ease"},onMouseEnter:a=>{a.currentTarget.style.transform="translateY(-6px)",a.currentTarget.style.boxShadow="0 24px 50px rgba(37,99,235,0.12)"},onMouseLeave:a=>{a.currentTarget.style.transform="translateY(0px)",a.currentTarget.style.boxShadow="0 18px 40px rgba(15,23,42,0.08)"},children:[t.jsx("div",{style:{position:"absolute",top:0,left:0,right:0,height:"5px",background:`linear-gradient(90deg, ${e.primary}, ${e.secondary})`}}),t.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"18px"},children:[t.jsx("div",{style:{width:"52px",height:"52px",borderRadius:"50%",background:`linear-gradient(135deg, ${e.primary}, ${e.secondary})`,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:"800",fontSize:"16px",boxShadow:"0 14px 24px rgba(37,99,235,0.18)",flexShrink:0},children:i.name.split(" ").map(a=>a[0]).slice(0,2).join("")}),t.jsx("button",{onClick:()=>window.open(i.linkedin,"_blank","noopener,noreferrer"),"aria-label":`Open LinkedIn for ${i.name}`,style:{width:"42px",height:"42px",borderRadius:"50%",border:"1px solid rgba(37,99,235,0.18)",background:"rgba(37,99,235,0.06)",color:n.secondary,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",transition:"all .25s ease"},children:t.jsx(s,{size:16})})]}),t.jsx("div",{style:{color:e.primary,fontSize:"11px",fontWeight:"800",letterSpacing:"1px",textTransform:"uppercase",marginBottom:"10px"},children:i.title}),t.jsx("h3",{className:"contact-name",style:{color:n.dark,fontSize:"20px",fontWeight:"900",lineHeight:"1.2",margin:"0 0 12px"},children:i.name}),t.jsx("div",{style:{width:"58px",height:"4px",borderRadius:"999px",background:`linear-gradient(90deg, ${e.primary}, ${e.secondary})`,marginBottom:"14px"}}),t.jsx("div",{style:{color:"#334155",fontSize:"13px",lineHeight:"1.7",wordBreak:"break-word",marginBottom:"6px"},children:i.email}),t.jsx("div",{style:{color:"#334155",fontSize:"13px",lineHeight:"1.7"},children:i.phone})]},o))})]})]})};export{m as default};
