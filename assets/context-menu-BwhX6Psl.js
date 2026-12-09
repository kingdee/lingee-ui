import{a as e,n as t,t as n}from"./jsx-runtime-OQpaS_Dv.js";import{j as r}from"./tooltip-DJNKKjxB.js";import{n as i,o as a}from"./provider-D9_GhBir.js";import{t as o}from"./ChevronDown-C_4ZNpZX.js";import{t as s}from"./Copy-CMNE68wW.js";import{a as c,i as l,n as u,r as d,t as f}from"./Share-AWqhBkMx.js";import{t as p}from"./Edit-DaMP-Hf8.js";import{t as m}from"./LightningCharge-DSjhLhG9.js";import{t as h}from"./button-BS7v2T_f.js";import{t as g}from"./Plus-Dy2V1BuT.js";import{t as _}from"./Search-BXvMwetA.js";import{t as v}from"./Trash-CzWMnqky.js";import{t as y}from"./XLg-B7EiDI5m.js";import{a as b,c as x,i as S,n as C,o as w,r as T,s as E,t as D}from"./dropdown-BwKn5IqU.js";import{n as O,r as k,t as A}from"./sub-Og6z_T4u.js";var j=e(t()),M=n(),N=(0,j.forwardRef)(({children:e,variant:t=`default`,size:n=`sm`,selectedVariant:a=`primary`,icon:s,selected:c=!1,open:l=!1,clearable:u=!1,hideArrow:d=!1,disabled:f=!1,className:p,onClick:m,onClear:h,...g},_)=>{let[v,b]=(0,j.useState)(!1),x=i(`Dropdown`),S=(0,j.useCallback)(e=>{e.stopPropagation(),e.preventDefault(),h?.(e)},[h]),C=c&&u&&v&&!l;return(0,M.jsxs)(`button`,{ref:_,type:`button`,disabled:f,className:r(`lg-dropdown-button`,t!=="default"&&`lg-dropdown-button--${t}`,n!==`sm`&&`lg-dropdown-button--${n}`,c&&`lg-dropdown-button--selected`,c&&a!==`primary`&&`lg-dropdown-button--selected-${a}`,l&&`lg-dropdown-button--open`,f&&`lg-dropdown-button--disabled`,p),onClick:m,onMouseEnter:()=>b(!0),onMouseLeave:()=>b(!1),...g,children:[s&&(0,M.jsx)(`span`,{className:`lg-dropdown-button__icon`,children:s}),e&&(0,M.jsx)(`span`,{className:`lg-dropdown-button__label`,children:e}),!d&&(C?(0,M.jsx)(`span`,{className:`lg-dropdown-button__clear`,onMouseDown:S,role:`button`,"aria-label":x.clear,children:(0,M.jsx)(y,{size:12})}):(0,M.jsx)(o,{size:16,className:`lg-dropdown-button__arrow`}))]})});N.displayName=`DropdownButton`;function ee(){return(0,M.jsx)(D,{items:[{key:`edit`,label:`Edit`},{key:`copy`,label:`Copy`},{key:`share`,label:`Share`}],children:(0,M.jsx)(h,{children:`Actions`})})}var te=`import { Dropdown, Button } from "lingee-ui";

export default function BasicDemo() {
  return (
    <Dropdown
      items={[
        { key: "edit", label: "Edit" },
        { key: "copy", label: "Copy" },
        { key: "share", label: "Share" },
      ]}
    >
      <Button>Actions</Button>
    </Dropdown>
  );
}
`,ne=[`top`,`bottom`,`left`,`right`],re=[{key:`item-1`,label:`Item 1`},{key:`item-2`,label:`Item 2`},{key:`item-3`,label:`Item 3`}];function ie(){return(0,M.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,justifyContent:`center`,gap:48,padding:`72px 48px`},children:ne.map(e=>(0,M.jsx)(D,{items:re,contentProps:{side:e,align:`center`,sideOffset:8},children:(0,M.jsx)(h,{children:e[0].toUpperCase()+e.slice(1)})},e))})}var P=`import { Button, Dropdown } from "lingee-ui";

const sides = ["top", "bottom", "left", "right"] as const;

const items = [
  { key: "item-1", label: "Item 1" },
  { key: "item-2", label: "Item 2" },
  { key: "item-3", label: "Item 3" },
];

export default function PlacementDemo() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: 48,
        padding: "72px 48px",
      }}
    >
      {sides.map((side) => (
        <Dropdown key={side} items={items} contentProps={{ side, align: "center", sideOffset: 8 }}>
          <Button>{side[0].toUpperCase() + side.slice(1)}</Button>
        </Dropdown>
      ))}
    </div>
  );
}
`;function F(){return(0,M.jsx)(D,{items:[{key:`edit`,label:`Edit`,icon:(0,M.jsx)(p,{})},{key:`copy`,label:`Copy`,icon:(0,M.jsx)(s,{})},{type:`separator`},{key:`delete`,label:`Delete`,icon:(0,M.jsx)(v,{}),danger:!0}],children:(0,M.jsx)(h,{children:`Menu with icons`})})}var I=`import { Dropdown, Button } from "lingee-ui";
import { Edit, Copy, Trash } from "lingee-icon";

export default function WithIconDemo() {
  return (
    <Dropdown
      items={[
        { key: "edit", label: "Edit", icon: <Edit /> },
        { key: "copy", label: "Copy", icon: <Copy /> },
        { type: "separator" },
        { key: "delete", label: "Delete", icon: <Trash />, danger: true },
      ]}
    >
      <Button>Menu with icons</Button>
    </Dropdown>
  );
}
`;function L(){return(0,M.jsx)(D,{items:[{key:`edit`,label:`Edit`,icon:(0,M.jsx)(p,{})},{type:`separator`},{key:`delete`,label:`Delete`,icon:(0,M.jsx)(v,{}),danger:!0}],children:(0,M.jsx)(h,{children:`With danger action`})})}var R=`import { Dropdown, Button } from "lingee-ui";
import { Edit, Trash } from "lingee-icon";

export default function DangerDemo() {
  return (
    <Dropdown
      items={[
        { key: "edit", label: "Edit", icon: <Edit /> },
        { type: "separator" },
        { key: "delete", label: "Delete", icon: <Trash />, danger: true },
      ]}
    >
      <Button>With danger action</Button>
    </Dropdown>
  );
}
`;function z(){return(0,M.jsx)(D,{items:[{key:`view`,label:`View details`},{key:`export`,label:`Export (no permission)`,disabled:!0},{key:`explain`,label:`Explain unavailable action`,ariaDisabled:!0,onSelect:()=>a.info(`This action is unavailable.`)},{type:`separator`},{key:`delete`,label:`Delete`,icon:(0,M.jsx)(v,{}),danger:!0}],children:(0,M.jsx)(h,{children:`With disabled item`})})}var B=`import { Dropdown, Button, toast } from "lingee-ui";
import { Trash } from "lingee-icon";

export default function DisabledItemDemo() {
  return (
    <Dropdown
      items={[
        { key: "view", label: "View details" },
        { key: "export", label: "Export (no permission)", disabled: true },
        { key: "explain", label: "Explain unavailable action", ariaDisabled: true, onSelect: () => toast.info("This action is unavailable.") },
        { type: "separator" },
        { key: "delete", label: "Delete", icon: <Trash />, danger: true },
      ]}
    >
      <Button>With disabled item</Button>
    </Dropdown>
  );
}
`;function V(){return(0,M.jsx)(D,{items:[{type:`label`,label:`Edit`},{key:`edit`,label:`Edit`,icon:(0,M.jsx)(p,{})},{key:`copy`,label:`Copy`,icon:(0,M.jsx)(s,{})},{type:`separator`},{type:`label`,label:`Share`},{key:`share`,label:`Share with team`,icon:(0,M.jsx)(f,{})},{type:`separator`},{type:`label`,label:`Danger zone`},{key:`delete`,label:`Delete`,icon:(0,M.jsx)(v,{}),danger:!0}],children:(0,M.jsx)(h,{children:`Grouped menu`})})}var H=`import { Dropdown, Button } from "lingee-ui";
import { Edit, Copy, Share, Trash } from "lingee-icon";

export default function GroupDemo() {
  return (
    <Dropdown
      items={[
        { type: "label", label: "Edit" },
        { key: "edit", label: "Edit", icon: <Edit /> },
        { key: "copy", label: "Copy", icon: <Copy /> },
        { type: "separator" },
        { type: "label", label: "Share" },
        { key: "share", label: "Share with team", icon: <Share /> },
        { type: "separator" },
        { type: "label", label: "Danger zone" },
        { key: "delete", label: "Delete", icon: <Trash />, danger: true },
      ]}
    >
      <Button>Grouped menu</Button>
    </Dropdown>
  );
}
`;function U(){let[e,t]=(0,j.useState)(`newest`);return(0,M.jsxs)(D,{children:[(0,M.jsx)(x,{children:(0,M.jsx)(h,{children:`Sort and filter`})}),(0,M.jsxs)(C,{style:{minWidth:180},children:[(0,M.jsx)(S,{children:`Sort by`}),(0,M.jsxs)(b,{value:e,onValueChange:t,children:[(0,M.jsx)(w,{value:`newest`,children:`Newest first`}),(0,M.jsx)(w,{value:`oldest`,children:`Oldest first`}),(0,M.jsx)(w,{value:`name`,children:`By name`})]}),(0,M.jsx)(E,{}),(0,M.jsx)(S,{children:`Actions`}),(0,M.jsx)(T,{onSelect:()=>console.log(`refresh`),children:`Refresh list`}),(0,M.jsx)(T,{onSelect:()=>console.log(`export`),children:`Export data`})]})]})}var W=`import { useState } from "react";
import {
  Dropdown,
  DropdownTrigger,
  DropdownContent,
  DropdownLabel,
  DropdownRadioGroup,
  DropdownRadioItem,
  DropdownSeparator,
  DropdownItem,
  Button,
} from "lingee-ui";

export default function RadioGroupDemo() {
  const [sort, setSort] = useState("newest");

  return (
    <Dropdown>
      <DropdownTrigger>
        <Button>Sort and filter</Button>
      </DropdownTrigger>
      <DropdownContent style={{ minWidth: 180 }}>
        <DropdownLabel>Sort by</DropdownLabel>
        <DropdownRadioGroup value={sort} onValueChange={setSort}>
          <DropdownRadioItem value="newest">Newest first</DropdownRadioItem>
          <DropdownRadioItem value="oldest">Oldest first</DropdownRadioItem>
          <DropdownRadioItem value="name">By name</DropdownRadioItem>
        </DropdownRadioGroup>
        <DropdownSeparator />
        <DropdownLabel>Actions</DropdownLabel>
        <DropdownItem onSelect={() => console.log("refresh")}>Refresh list</DropdownItem>
        <DropdownItem onSelect={() => console.log("export")}>Export data</DropdownItem>
      </DropdownContent>
    </Dropdown>
  );
}
`;function G(){let[e,t]=(0,j.useState)(`zh-CN`);return(0,M.jsxs)(D,{children:[(0,M.jsx)(x,{children:(0,M.jsx)(h,{children:`Account`})}),(0,M.jsxs)(C,{side:`bottom`,align:`start`,style:{minWidth:200},children:[(0,M.jsx)(T,{children:`Profile settings`}),(0,M.jsxs)(A,{children:[(0,M.jsx)(k,{children:`Language`}),(0,M.jsx)(O,{children:(0,M.jsxs)(b,{value:e,onValueChange:t,children:[(0,M.jsx)(w,{value:`zh-CN`,children:`Chinese (Simplified)`}),(0,M.jsx)(w,{value:`en-US`,children:`English`}),(0,M.jsx)(w,{value:`ja-JP`,children:`Japanese`})]})})]}),(0,M.jsxs)(A,{children:[(0,M.jsx)(k,{children:`More settings`}),(0,M.jsxs)(O,{children:[(0,M.jsx)(T,{children:`Theme`}),(0,M.jsx)(T,{children:`Notifications`}),(0,M.jsx)(T,{children:`Export data`})]})]}),(0,M.jsx)(E,{}),(0,M.jsx)(T,{danger:!0,children:`Log out`})]})]})}var K=`import { useState } from "react";
import {
  Dropdown,
  DropdownTrigger,
  DropdownContent,
  DropdownItem,
  DropdownSeparator,
  DropdownSub,
  DropdownSubTrigger,
  DropdownSubContent,
  DropdownRadioGroup,
  DropdownRadioItem,
  Button,
} from "lingee-ui";

export default function SubMenuDemo() {
  const [lang, setLang] = useState("zh-CN");

  return (
    <Dropdown>
      <DropdownTrigger>
        <Button>Account</Button>
      </DropdownTrigger>
      <DropdownContent side="bottom" align="start" style={{ minWidth: 200 }}>
        <DropdownItem>Profile settings</DropdownItem>
        <DropdownSub>
          <DropdownSubTrigger>Language</DropdownSubTrigger>
          <DropdownSubContent>
            <DropdownRadioGroup value={lang} onValueChange={setLang}>
              <DropdownRadioItem value="zh-CN">Chinese (Simplified)</DropdownRadioItem>
              <DropdownRadioItem value="en-US">English</DropdownRadioItem>
              <DropdownRadioItem value="ja-JP">Japanese</DropdownRadioItem>
            </DropdownRadioGroup>
          </DropdownSubContent>
        </DropdownSub>
        <DropdownSub>
          <DropdownSubTrigger>More settings</DropdownSubTrigger>
          <DropdownSubContent>
            <DropdownItem>Theme</DropdownItem>
            <DropdownItem>Notifications</DropdownItem>
            <DropdownItem>Export data</DropdownItem>
          </DropdownSubContent>
        </DropdownSub>
        <DropdownSeparator />
        <DropdownItem danger>Log out</DropdownItem>
      </DropdownContent>
    </Dropdown>
  );
}
`;function q(){let[e,t]=(0,j.useState)(!1);return(0,M.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:12},children:[(0,M.jsxs)(h,{size:`sm`,onClick:()=>t(!e),children:[`Toggle externally (`,e?`Open`:`Closed`,`)`]}),(0,M.jsx)(D,{items:[{key:`a`,label:`Action A`},{key:`b`,label:`Action B`},{key:`c`,label:`Action C`}],open:e,onOpenChange:t,children:(0,M.jsx)(h,{variant:`primary`,children:`Controlled menu`})})]})}var J=`import { useState } from "react";
import { Dropdown, Button } from "lingee-ui";

export default function ControlledDemo() {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <Button size="sm" onClick={() => setOpen(!open)}>
        Toggle externally ({open ? "Open" : "Closed"})
      </Button>
      <Dropdown
        items={[
          { key: "a", label: "Action A" },
          { key: "b", label: "Action B" },
          { key: "c", label: "Action C" },
        ]}
        open={open}
        onOpenChange={setOpen}
      >
        <Button variant="primary">Controlled menu</Button>
      </Dropdown>
    </div>
  );
}
`,Y=[{key:`1`,label:`Expense Reviewer`},{key:`2`,label:`Data Analyst`},{key:`3`,label:`Doc Writing Assistant`}],X=[{key:`fast`,label:`Fast`},{key:`auto`,label:`Auto`},{key:`precise`,label:`Precise`}];function ae(){let[e,t]=(0,j.useState)(!1),[n,r]=(0,j.useState)(null),[i,a]=(0,j.useState)(!1),[o,s]=(0,j.useState)(`fast`),[c,u]=(0,j.useState)(!1),[d,f]=(0,j.useState)(`白话文`),[p,m]=(0,j.useState)(!1),[h,g]=(0,j.useState)(`fast`),[_,v]=(0,j.useState)(!1),[y,b]=(0,j.useState)(`1`),x=Y.map(e=>({key:e.key,label:e.label,onSelect:()=>r(e.key)})),S=Y.find(e=>e.key===n)?.label,C=[{key:`白话文`,label:`Plain Chinese`,onSelect:()=>f(`白话文`)},{key:`文言文`,label:`Classical Chinese`,onSelect:()=>f(`文言文`)}];return(0,M.jsxs)(`div`,{style:{display:`flex`,gap:12,flexWrap:`wrap`,alignItems:`center`},children:[(0,M.jsx)(D,{open:e,onOpenChange:t,items:x,selectedKeys:n?[n]:[],contentProps:{side:`bottom`,align:`start`,sideOffset:8},children:(0,M.jsx)(N,{icon:(0,M.jsx)(l,{size:16}),open:e,selected:!!n,clearable:!!n,onClear:()=>r(null),children:S??`Select an agent`})}),(0,M.jsx)(D,{open:i,onOpenChange:a,items:X.map(e=>({...e,onSelect:()=>s(e.key)})),selectedKeys:[o],contentProps:{side:`bottom`,align:`start`,sideOffset:8},children:(0,M.jsx)(N,{open:i,children:X.find(e=>e.key===o)?.label})}),(0,M.jsx)(D,{open:c,onOpenChange:u,items:C,selectedKeys:[d],contentProps:{side:`bottom`,align:`start`,sideOffset:8},children:(0,M.jsx)(N,{open:c,selected:!0,children:C.find(e=>e.key===d)?.label})}),(0,M.jsx)(`div`,{style:{background:`var(--lg-g-bg-color-navigation)`,padding:`12px 16px`,borderRadius:12},children:(0,M.jsx)(D,{open:p,onOpenChange:m,items:X.map(e=>({...e,onSelect:()=>g(e.key)})),selectedKeys:[h],contentProps:{side:`bottom`,align:`start`,sideOffset:8},children:(0,M.jsx)(N,{variant:`glassy`,open:p,children:X.find(e=>e.key===h)?.label??`All sections`})})}),(0,M.jsx)(D,{open:_,onOpenChange:v,items:Y.map(e=>({key:e.key,label:e.label,onSelect:()=>b(e.key)})),selectedKeys:y?[y]:[],contentProps:{side:`bottom`,align:`start`,sideOffset:8},children:(0,M.jsx)(N,{icon:(0,M.jsx)(l,{size:16}),size:`lg`,selectedVariant:`purple`,open:_,selected:!!y,clearable:!!y,onClear:()=>b(null),children:Y.find(e=>e.key===y)?.label??`Select an agent`})})]})}var oe=`/**
 * DropdownButton Demo — 统一下拉触发器按钮
 */
import { useState } from "react";
import { Effect } from "lingee-icon";
import { Dropdown, DropdownButton } from "../../../src";
import type { DropdownItemData } from "../../../src";

const agents = [
  { key: "1", label: "Expense Reviewer" },
  { key: "2", label: "Data Analyst" },
  { key: "3", label: "Doc Writing Assistant" },
];

const modeOptions = [
  { key: "fast", label: "Fast" },
  { key: "auto", label: "Auto" },
  { key: "precise", label: "Precise" },
];

export default function DropdownButtonDemo() {
  const [agentOpen, setAgentOpen] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);

  const [modeOpen, setModeOpen] = useState(false);
  const [mode, setMode] = useState("fast");

  const [langOpen, setLangOpen] = useState(false);
  const [lang, setLang] = useState("白话文");

  const [glassyOpen, setGlassyOpen] = useState(false);
  const [glassyMode, setGlassyMode] = useState("fast");

  const [purpleOpen, setPurpleOpen] = useState(false);
  const [selectedPurple, setSelectedPurple] = useState<string | null>("1");

  const agentItems: DropdownItemData[] = agents.map((a) => ({
    key: a.key,
    label: a.label,
    onSelect: () => setSelectedAgent(a.key),
  }));

  const agentName = agents.find((a) => a.key === selectedAgent)?.label;

  const langItems: DropdownItemData[] = [
    { key: "白话文", label: "Plain Chinese", onSelect: () => setLang("白话文") },
    { key: "文言文", label: "Classical Chinese", onSelect: () => setLang("文言文") },
  ];

  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
      {/* 默认态：带前置图标 */}
      <Dropdown
        open={agentOpen}
        onOpenChange={setAgentOpen}
        items={agentItems}
        selectedKeys={selectedAgent ? [selectedAgent] : []}
        contentProps={{ side: "bottom", align: "start", sideOffset: 8 }}
      >
        <DropdownButton
          icon={<Effect size={16} />}
          open={agentOpen}
          selected={!!selectedAgent}
          clearable={!!selectedAgent}
          onClear={() => setSelectedAgent(null)}
        >
          {agentName ?? "Select an agent"}
        </DropdownButton>
      </Dropdown>

      {/* 无图标 + 选中不可清除 */}
      <Dropdown
        open={modeOpen}
        onOpenChange={setModeOpen}
        items={modeOptions.map((item) => ({
          ...item,
          onSelect: () => setMode(item.key),
        }))}
        selectedKeys={[mode]}
        contentProps={{ side: "bottom", align: "start", sideOffset: 8 }}
      >
        <DropdownButton open={modeOpen}>
          {modeOptions.find((o) => o.key === mode)?.label as string}
        </DropdownButton>
      </Dropdown>

      {/* 纯文本选中态 */}
      <Dropdown
        open={langOpen}
        onOpenChange={setLangOpen}
        items={langItems}
        selectedKeys={[lang]}
        contentProps={{ side: "bottom", align: "start", sideOffset: 8 }}
      >
        <DropdownButton open={langOpen} selected>
          {langItems.find((o) => o.key === lang)?.label}
        </DropdownButton>
      </Dropdown>

      {/* glassy 变体：半透明白底+描边，适用于有色背景 */}
      <div style={{ background: "var(--lg-g-bg-color-navigation)", padding: "12px 16px", borderRadius: 12 }}>
        <Dropdown
          open={glassyOpen}
          onOpenChange={setGlassyOpen}
          items={modeOptions.map((item) => ({
            ...item,
            onSelect: () => setGlassyMode(item.key),
          }))}
          selectedKeys={[glassyMode]}
          contentProps={{ side: "bottom", align: "start", sideOffset: 8 }}
        >
          <DropdownButton variant="glassy" open={glassyOpen}>
            {modeOptions.find((o) => o.key === glassyMode)?.label ?? "All sections"}
          </DropdownButton>
        </Dropdown>
      </div>

      {/* 紫色选中态（selectedVariant="purple"）：智能体场景 */}
      <Dropdown
        open={purpleOpen}
        onOpenChange={setPurpleOpen}
        items={agents.map((a) => ({
          key: a.key,
          label: a.label,
          onSelect: () => setSelectedPurple(a.key),
        }))}
        selectedKeys={selectedPurple ? [selectedPurple] : []}
        contentProps={{ side: "bottom", align: "start", sideOffset: 8 }}
      >
        <DropdownButton
          icon={<Effect size={16} />}
          size="lg"
          selectedVariant="purple"
          open={purpleOpen}
          selected={!!selectedPurple}
          clearable={!!selectedPurple}
          onClear={() => setSelectedPurple(null)}
        >
          {agents.find((a) => a.key === selectedPurple)?.label ?? "Select an agent"}
        </DropdownButton>
      </Dropdown>
    </div>
  );
}
`,Z=[{key:`auto`,label:`Auto`,icon:(0,M.jsx)(u,{size:16}),description:`Balances performance and cost`},{key:`fast`,label:`Fast`,icon:(0,M.jsx)(m,{size:16}),description:`Quick responses for light tasks`},{key:`deep`,label:`Deep`,icon:(0,M.jsx)(c,{size:16}),description:`Deep reasoning for complex analysis`},{key:`expert`,label:`Expert`,icon:(0,M.jsx)(d,{size:16}),description:`Professional analysis and precise decisions`}],se={auto:(0,M.jsx)(u,{size:16}),fast:(0,M.jsx)(m,{size:16}),deep:(0,M.jsx)(c,{size:16}),expert:(0,M.jsx)(d,{size:16})};function Q(){let[e,t]=(0,j.useState)(!1),[n,r]=(0,j.useState)(`fast`),i=Z.map(e=>({...e,onSelect:()=>r(e.key)}));return(0,M.jsxs)(`div`,{style:{display:`flex`,gap:16,alignItems:`center`},children:[(0,M.jsx)(D,{open:e,onOpenChange:t,items:i,selectedKeys:[n],contentProps:{side:`bottom`,align:`start`,sideOffset:8,style:{minWidth:200}},children:(0,M.jsx)(N,{size:`lg`,icon:se[n],open:e,children:Z.find(e=>e.key===n)?.label??`Select a mode`})}),(0,M.jsx)(D,{items:i,selectedKeys:[n],contentProps:{side:`bottom`,align:`start`,sideOffset:8,style:{minWidth:200}},children:(0,M.jsx)(N,{children:Z.find(e=>e.key===n)?.label??`Select a mode`})})]})}var ce=`/**
 * DropdownItem description Demo — 带副标题描述的菜单项
 */
import { useState } from "react";
import { LightningCharge, DeepThinking, Compass, Node, Level } from "lingee-icon";
import { Dropdown, DropdownButton } from "../../../src";
import type { DropdownItemData } from "../../../src";

const modelOptions: DropdownItemData[] = [
  {
    key: "auto",
    label: "Auto",
    icon: <Node size={16} />,
    description: "Balances performance and cost",
  },
  {
    key: "fast",
    label: "Fast",
    icon: <LightningCharge size={16} />,
    description: "Quick responses for light tasks",
  },
  {
    key: "deep",
    label: "Deep",
    icon: <DeepThinking size={16} />,
    description: "Deep reasoning for complex analysis",
  },
  {
    key: "expert",
    label: "Expert",
    icon: <Level size={16} />,
    description: "Professional analysis and precise decisions",
  },
];

const iconMap: Record<string, React.ReactNode> = {
  auto: <Node size={16} />,
  fast: <LightningCharge size={16} />,
  deep: <DeepThinking size={16} />,
  expert: <Level size={16} />,
};

export default function WithDescriptionDemo() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("fast");

  const items: DropdownItemData[] = modelOptions.map((item) => ({
    ...item,
    onSelect: () => setSelected(item.key),
  }));

  return (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      {/* size="lg" + 前置图标，模拟模型等级选择器 */}
      <Dropdown
        open={open}
        onOpenChange={setOpen}
        items={items}
        selectedKeys={[selected]}
        contentProps={{ side: "bottom", align: "start", sideOffset: 8, style: { minWidth: 200 } }}
      >
        <DropdownButton size="lg" icon={iconMap[selected]} open={open}>
          {(modelOptions.find((o) => o.key === selected) as { label: string })?.label ?? "Select a mode"}
        </DropdownButton>
      </Dropdown>

      {/* 默认 size="sm"，不带前置图标 */}
      <Dropdown
        items={items}
        selectedKeys={[selected]}
        contentProps={{ side: "bottom", align: "start", sideOffset: 8, style: { minWidth: 200 } }}
      >
        <DropdownButton>
          {(modelOptions.find((o) => o.key === selected) as { label: string })?.label ?? "Select a mode"}
        </DropdownButton>
      </Dropdown>
    </div>
  );
}
`;function le(){let[e,t]=(0,j.useState)(!1);return(0,M.jsxs)(`div`,{style:{display:`flex`,gap:12},children:[(0,M.jsx)(D,{loading:!0,items:[],children:(0,M.jsx)(x,{children:(0,M.jsx)(h,{children:`加载中`})})}),(0,M.jsx)(D,{loading:e,loadError:!0,items:[],onRetry:()=>{t(!0),setTimeout(()=>t(!1),1e3)},children:(0,M.jsx)(x,{children:(0,M.jsx)(h,{children:`加载失败可重试`})})}),(0,M.jsx)(D,{items:[],children:(0,M.jsx)(x,{children:(0,M.jsx)(h,{children:`空态`})})}),(0,M.jsx)(D,{loading:!0,items:[],statusText:{loading:`正在加载租户...`},children:(0,M.jsx)(x,{children:(0,M.jsx)(h,{children:`自定义文案`})})})]})}var ue=`import { useState } from "react";
import { Button, Dropdown, DropdownTrigger } from "lingee-ui";

export default function Demo() {
  const [loading, setLoading] = useState(false);

  // 模拟一次失败的重试：点击占位后进入加载中，1s 后回到失败态
  const handleRetry = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1000);
  };

  return (
    <div style={{ display: "flex", gap: 12 }}>
      <Dropdown loading items={[]}>
        <DropdownTrigger>
          <Button>加载中</Button>
        </DropdownTrigger>
      </Dropdown>

      <Dropdown loading={loading} loadError items={[]} onRetry={handleRetry}>
        <DropdownTrigger>
          <Button>加载失败可重试</Button>
        </DropdownTrigger>
      </Dropdown>

      <Dropdown items={[]}>
        <DropdownTrigger>
          <Button>空态</Button>
        </DropdownTrigger>
      </Dropdown>

      <Dropdown
        loading
        items={[]}
        statusText={{ loading: "正在加载租户..." }}
      >
        <DropdownTrigger>
          <Button>自定义文案</Button>
        </DropdownTrigger>
      </Dropdown>
    </div>
  );
}
`,$=Array.from({length:14},(e,t)=>({key:`item-${t+1}`,label:`选项 ${t+1}`}));function de(){return(0,M.jsxs)(`div`,{style:{display:`flex`,gap:12},children:[(0,M.jsx)(D,{items:$,header:(0,M.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:6,height:40,padding:`0 12px`,fontSize:13,color:`var(--lg-g-fg-color-black-medium)`},children:[(0,M.jsx)(_,{size:14}),`共 `,$.length,` 个选项`]}),children:(0,M.jsx)(h,{children:`带固定头部`})}),(0,M.jsx)(D,{items:$,footer:(0,M.jsx)(T,{icon:(0,M.jsx)(g,{size:16}),children:`新建选项`}),children:(0,M.jsx)(h,{children:`带固定底部`})}),(0,M.jsx)(D,{items:$,header:(0,M.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,height:40,padding:`0 12px`,fontSize:13,color:`var(--lg-g-fg-color-black-medium)`},children:`全部选项`}),footer:(0,M.jsx)(T,{icon:(0,M.jsx)(g,{size:16}),children:`新建选项`}),children:(0,M.jsx)(h,{children:`头部 + 底部`})})]})}var fe=`import { Dropdown, Button, DropdownItem } from "lingee-ui";
import { Plus, Search } from "lingee-icon";

const items = Array.from({ length: 14 }, (_, i) => ({
  key: \`item-\${i + 1}\`,
  label: \`选项 \${i + 1}\`,
}));

export default function HeaderFooterDemo() {
  return (
    <div style={{ display: "flex", gap: 12 }}>
      <Dropdown
        items={items}
        header={
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              height: 40,
              padding: "0 12px",
              fontSize: 13,
              color: "var(--lg-g-fg-color-black-medium)",
            }}
          >
            <Search size={14} />
            共 {items.length} 个选项
          </div>
        }
      >
        <Button>带固定头部</Button>
      </Dropdown>

      <Dropdown
        items={items}
        footer={
          <DropdownItem icon={<Plus size={16} />}>新建选项</DropdownItem>
        }
      >
        <Button>带固定底部</Button>
      </Dropdown>

      <Dropdown
        items={items}
        header={
          <div
            style={{
              display: "flex",
              alignItems: "center",
              height: 40,
              padding: "0 12px",
              fontSize: 13,
              color: "var(--lg-g-fg-color-black-medium)",
            }}
          >
            全部选项
          </div>
        }
        footer={
          <DropdownItem icon={<Plus size={16} />}>新建选项</DropdownItem>
        }
      >
        <Button>头部 + 底部</Button>
      </Dropdown>
    </div>
  );
}
`;function pe(){return(0,M.jsx)(D,{trigger:`contextMenu`,items:[{key:`edit`,label:`Edit`,icon:(0,M.jsx)(p,{})},{key:`copy`,label:`Copy`,icon:(0,M.jsx)(s,{})},{type:`separator`},{key:`delete`,label:`Delete`,icon:(0,M.jsx)(v,{}),danger:!0}],children:(0,M.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`center`,height:160,border:`1px dashed var(--lg-g-border-color-black-moderate)`,borderRadius:8,background:`var(--lg-g-bg-color-black-faint)`,color:`var(--lg-g-fg-color-black-default)`,userSelect:`none`},children:`Right-click here`})})}var me=`import { Dropdown } from "lingee-ui";
import { Edit, Copy, Trash } from "lingee-icon";

export default function ContextMenuDemo() {
  return (
    <Dropdown
      trigger="contextMenu"
      items={[
        { key: "edit", label: "Edit", icon: <Edit /> },
        { key: "copy", label: "Copy", icon: <Copy /> },
        { type: "separator" },
        { key: "delete", label: "Delete", icon: <Trash />, danger: true },
      ]}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: 160,
          border: "1px dashed var(--lg-g-border-color-black-moderate)",
          borderRadius: 8,
          background: "var(--lg-g-bg-color-black-faint)",
          color: "var(--lg-g-fg-color-black-default)",
          userSelect: "none",
        }}
      >
        Right-click here
      </div>
    </Dropdown>
  );
}
`;export{I as C,te as D,ie as E,ee as O,L as S,P as T,H as _,ue as a,z as b,Q as c,J as d,q as f,U as g,W as h,de as i,oe as l,G as m,pe as n,le as o,K as p,fe as r,ce as s,me as t,ae as u,V as v,F as w,R as x,B as y};