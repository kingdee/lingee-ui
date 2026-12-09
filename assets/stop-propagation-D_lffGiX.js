import{a as e,n as t,t as n}from"./jsx-runtime-OQpaS_Dv.js";import{t as r}from"./button-BS7v2T_f.js";import{i,n as a,r as o,t as s}from"./popover-DtbFGU4I.js";var c=n();function l(){return(0,c.jsxs)(s,{children:[(0,c.jsx)(i,{children:(0,c.jsx)(r,{children:`Click me`})}),(0,c.jsx)(o,{className:`lg-popover--card`,children:(0,c.jsx)(`p`,{style:{margin:0},children:`This is the content of the popover.`})})]})}var u=`import { Popover, PopoverTrigger, PopoverContent, Button } from "lingee-ui";

export default function BasicDemo() {
  return (
    <Popover>
      <PopoverTrigger>
        <Button>Click me</Button>
      </PopoverTrigger>
      <PopoverContent className="lg-popover--card">
        <p style={{ margin: 0 }}>This is the content of the popover.</p>
      </PopoverContent>
    </Popover>
  );
}
`,d=[{label:`TL`,side:`top`,align:`start`,gridColumn:2,gridRow:1},{label:`Top`,side:`top`,align:`center`,gridColumn:3,gridRow:1},{label:`TR`,side:`top`,align:`end`,gridColumn:4,gridRow:1},{label:`LT`,side:`left`,align:`start`,gridColumn:1,gridRow:2},{label:`Left`,side:`left`,align:`center`,gridColumn:1,gridRow:3},{label:`LB`,side:`left`,align:`end`,gridColumn:1,gridRow:4},{label:`RT`,side:`right`,align:`start`,gridColumn:5,gridRow:2},{label:`Right`,side:`right`,align:`center`,gridColumn:5,gridRow:3},{label:`RB`,side:`right`,align:`end`,gridColumn:5,gridRow:4},{label:`BL`,side:`bottom`,align:`start`,gridColumn:2,gridRow:5},{label:`Bottom`,side:`bottom`,align:`center`,gridColumn:3,gridRow:5},{label:`BR`,side:`bottom`,align:`end`,gridColumn:4,gridRow:5}];function f(){return(0,c.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(5, minmax(72px, 96px))`,gridTemplateRows:`repeat(5, 36px)`,justifyContent:`center`,gap:12,padding:`72px 24px`,overflowX:`auto`},children:d.map(({label:e,side:t,align:n,gridColumn:a,gridRow:l})=>(0,c.jsxs)(s,{children:[(0,c.jsx)(i,{children:(0,c.jsx)(r,{style:{width:`100%`,gridColumn:a,gridRow:l},children:e})}),(0,c.jsx)(o,{className:`lg-popover--card`,side:t,align:n,sideOffset:8,children:(0,c.jsxs)(`p`,{style:{margin:0},children:[e,` placement`]})})]},e))})}var p=`import { Button, Popover, PopoverContent, PopoverTrigger } from "lingee-ui";

const placements = [
  { label: "TL", side: "top", align: "start", gridColumn: 2, gridRow: 1 },
  { label: "Top", side: "top", align: "center", gridColumn: 3, gridRow: 1 },
  { label: "TR", side: "top", align: "end", gridColumn: 4, gridRow: 1 },
  { label: "LT", side: "left", align: "start", gridColumn: 1, gridRow: 2 },
  { label: "Left", side: "left", align: "center", gridColumn: 1, gridRow: 3 },
  { label: "LB", side: "left", align: "end", gridColumn: 1, gridRow: 4 },
  { label: "RT", side: "right", align: "start", gridColumn: 5, gridRow: 2 },
  { label: "Right", side: "right", align: "center", gridColumn: 5, gridRow: 3 },
  { label: "RB", side: "right", align: "end", gridColumn: 5, gridRow: 4 },
  { label: "BL", side: "bottom", align: "start", gridColumn: 2, gridRow: 5 },
  { label: "Bottom", side: "bottom", align: "center", gridColumn: 3, gridRow: 5 },
  { label: "BR", side: "bottom", align: "end", gridColumn: 4, gridRow: 5 },
] as const;

export default function PlacementDemo() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(5, minmax(72px, 96px))",
        gridTemplateRows: "repeat(5, 36px)",
        justifyContent: "center",
        gap: 12,
        padding: "72px 24px",
        overflowX: "auto",
      }}
    >
      {placements.map(({ label, side, align, gridColumn, gridRow }) => (
        <Popover key={label}>
          <PopoverTrigger>
            <Button style={{ width: "100%", gridColumn, gridRow }}>{label}</Button>
          </PopoverTrigger>
          <PopoverContent
            className="lg-popover--card"
            side={side}
            align={align}
            sideOffset={8}
          >
            <p style={{ margin: 0 }}>{label} placement</p>
          </PopoverContent>
        </Popover>
      ))}
    </div>
  );
}
`;function m(){return(0,c.jsxs)(s,{trigger:`hover`,children:[(0,c.jsx)(i,{children:(0,c.jsx)(`button`,{type:`button`,style:{padding:`6px 12px`,borderRadius:8},children:`Hover to view`})}),(0,c.jsxs)(o,{className:`lg-popover--card`,sideOffset:8,children:[(0,c.jsx)(`div`,{style:{padding:`8px 12px`,maxWidth:220},children:`The pointer can cross the gap from the trigger into this panel.`}),(0,c.jsx)(a,{})]})]})}var h=`import { Popover, PopoverTrigger, PopoverContent, PopoverArrow } from "lingee-ui";

export default function Hover() {
  return (
    <Popover trigger="hover">
      <PopoverTrigger>
        <button type="button" style={{ padding: "6px 12px", borderRadius: 8 }}>
          Hover to view
        </button>
      </PopoverTrigger>
      <PopoverContent className="lg-popover--card" sideOffset={8}>
        <div style={{ padding: "8px 12px", maxWidth: 220 }}>
          The pointer can cross the gap from the trigger into this panel.
        </div>
        <PopoverArrow />
      </PopoverContent>
    </Popover>
  );
}
`,g=e(t()),_=[`Row 1`,`Row 2`,`Row 3`];function v(){let[e,t]=(0,g.useState)(`-`);return(0,c.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:8,width:360},children:[_.map(e=>(0,c.jsxs)(`div`,{onClick:()=>t(`${e} clicked`),style:{display:`flex`,alignItems:`center`,gap:8,padding:`8px 12px`,borderRadius:8,background:`var(--lg-g-bg-color-black-faint)`,cursor:`pointer`},children:[(0,c.jsx)(`span`,{style:{flex:1},children:e}),(0,c.jsxs)(s,{children:[(0,c.jsx)(i,{children:(0,c.jsx)(r,{size:`sm`,onClick:e=>e.stopPropagation(),children:`Details`})}),(0,c.jsx)(o,{className:`lg-popover--card`,onClick:e=>e.stopPropagation(),children:(0,c.jsxs)(`div`,{style:{padding:`8px 12px`},children:[`Details of `,e]})})]}),(0,c.jsx)(r,{size:`sm`,onClick:n=>{n.stopPropagation(),t(`${e} action`)},children:`Action`})]},e)),(0,c.jsxs)(`div`,{style:{color:`var(--lg-g-fg-color-black-default)`},children:[`Last event: `,e]})]})}var y=`import { useState } from "react";
import { Button, Popover, PopoverContent, PopoverTrigger } from "lingee-ui";

const ROWS = ["Row 1", "Row 2", "Row 3"];

// 整行可点击，行内按钮都拦截冒泡，免得同时触发整行点击
export default function StopPropagationDemo() {
  const [lastEvent, setLastEvent] = useState("-");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, width: 360 }}>
      {ROWS.map((row) => (
        <div
          key={row}
          onClick={() => setLastEvent(\`\${row} clicked\`)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 12px",
            borderRadius: 8,
            background: "var(--lg-g-bg-color-black-faint)",
            cursor: "pointer",
          }}
        >
          <span style={{ flex: 1 }}>{row}</span>
          <Popover>
            <PopoverTrigger>
              <Button size="sm" onClick={(e) => e.stopPropagation()}>
                Details
              </Button>
            </PopoverTrigger>
            <PopoverContent className="lg-popover--card" onClick={(e) => e.stopPropagation()}>
              <div style={{ padding: "8px 12px" }}>Details of {row}</div>
            </PopoverContent>
          </Popover>
          <Button
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              setLastEvent(\`\${row} action\`);
            }}
          >
            Action
          </Button>
        </div>
      ))}
      <div style={{ color: "var(--lg-g-fg-color-black-default)" }}>Last event: {lastEvent}</div>
    </div>
  );
}
`;export{p as a,l as c,m as i,v as n,f as o,h as r,u as s,y as t};