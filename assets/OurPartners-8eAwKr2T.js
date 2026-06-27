import{j as t}from"./index-lGbbe_ce.js";import{S as s}from"./SectionHeading-BIfOn8Nb.js";import"./DiaTextReveal-C0utImgf.js";const n="/assets/Fintrex-BlrceFhC.png",i="/assets/Gifting-BFqeB-vl.png",o="/assets/Educore-CvltSnX2.png",p="/assets/Dypatil-DDC1oJ0F.png",l="/assets/FretBox-vnZv6mFq.png",d="/assets/IVY-aMSB4siC.webp",g="/assets/welwitchia-BE_vKoN1.png",c="/assets/LearniX%20Logo-BJ4m7aH7.png",x="/assets/LINGAYA-BBFZ_iwB.png",m="/assets/Placecom-BE8hIAWR.png",f="/assets/D2L-CZDgzJgR.png",h="/assets/meritto-ViSp1tTb.png",w="/assets/collexo-B4fqaR8u.png",u="/assets/virohan-Dm_OI5gd.png",b="/assets/arivoo-BGs1mq46.png",v=`
:root{
  --primary: #4A57EF;
  --secondary: #2C9EE6;
  --accent: #3936A8;
  --light: #CED7ED;
  --dark: #131314;
  --white: #ffffff;
}

.partners-section{
  background: linear-gradient(135deg, #f5f7fc 0%, #eef2fb 100%);
  padding: 48px 12px;
}

.partners-frame{
  max-width: 1200px;
  margin: 0 auto;
  padding: 6px 8px;
}

.partners-grid{
  margin-top: 18px;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 22px 28px;
  align-items: start;
  justify-items: center;
}

.partner-item{
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.partner-badge{
  font-size: 13px;
  color: var(--primary);
  font-weight: 700;
  padding: 6px 10px;
  border-radius: 10px;
  border: 1px dashed rgba(74,87,239,0.16);
  background: transparent;
  width: calc(100% - 16px);
  max-width: 260px;
  text-align: center;
}

.partner-card{
  background: transparent;
  border-radius: 12px;
  padding: 18px;
  height: 140px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(74,87,239,0.08);
  transition: transform 220ms ease, box-shadow 220ms ease;
  width: 100%;
  max-width: 320px;
}

.partner-card:hover{
  transform: translateY(-6px);
  box-shadow: 0 18px 40px rgba(74,87,239,0.06);
}

.partner-logo{max-width:160px;max-height:80px;object-fit:contain;opacity:0.98}

@media (max-width:1300px){
  .partners-grid{grid-template-columns:repeat(4,1fr)}
}
@media (max-width:980px){
  .partners-grid{grid-template-columns:repeat(3,1fr)}
}
@media (max-width:640px){
  .partners-grid{grid-template-columns:repeat(2,1fr)}
  .partners-frame{padding:28px 10px}
}
@media (max-width:420px){
  .partners-grid{grid-template-columns:1fr}
  .partner-card{min-height:100px;padding:12px}
  .partner-badge{font-size:12px;padding:6px 8px}
}
`,B=()=>{const r=[{title:"Organiser",logo:n},{title:"Knowledge Partner",logo:o},{title:"Powered by Partner",logo:u},{title:"Partner",logo:c},{title:"AI Enrollment partner",logo:h},{title:"Digital Transformational Partner",logo:b},{title:"International Partner",logo:g},{title:"University Partner",logo:p},{title:"University Partner",logo:x},{title:"Strategic Partner",logo:f},{title:"Unified Fee Collection Platform Partner",logo:w},{title:"Associate Partner",logo:d},{title:"Associate Partner",logo:m},{title:"Associate Partner",logo:l},{title:"Gifting Partner",logo:i}];return t.jsxs("section",{id:"partners",className:"partners-section",children:[t.jsx("style",{children:v}),t.jsxs("div",{className:"partners-frame",children:[t.jsx(s,{left:"OUR",right:"PARTNERS"}),t.jsx("div",{className:"partners-grid",children:r.map((e,a)=>t.jsxs("div",{className:"partner-item",children:[t.jsx("div",{className:"partner-badge",children:e.title}),t.jsx("div",{className:"partner-card",children:t.jsx("img",{src:e.logo||"/placeholder.svg",alt:e.title,className:"partner-logo"})})]},a))})]})]})};export{B as default};
