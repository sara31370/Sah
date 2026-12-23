import {
  DIAGRAM_CAPTION,
  FLOW_NODES,
  PATTERNS,
  PHASE_OPTIONS,
  PLANNING_NOTE,
  SECTION_DEFS,
} from '../data/patterns';

export function buildStandaloneHtml(): string {
  const payload = JSON.stringify({
    patterns: PATTERNS,
    phaseOptions: PHASE_OPTIONS,
    sectionDefs: SECTION_DEFS,
    flowNodes: FLOW_NODES,
    diagramCaption: DIAGRAM_CAPTION,
    planningNote: PLANNING_NOTE,
  }).replace(/<\/script/gi, '<\\/script');

  return `<!doctype html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>سامانه هوشمند تحلیل اسناد و استخراج دانش سازمانی</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Vazirmatn:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      color-scheme: dark;
      --canvas: #111614;
      --surface: #19211e;
      --surface-muted: #222c28;
      --border: #2d3a35;
      --border-strong: #3e4f48;
      --ink: #eef2f0;
      --ink-secondary: #b4c2bc;
      --ink-muted: #889992;
      --forest: #45b68b;
      --forest-hover: #58c99d;
      --forest-solid: #1f7a59;
      --forest-solid-hover: #196449;
      --forest-soft: #183128;
      --forest-border: #2e6b54;
    }
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body {
      margin: 0;
      font-family: "Vazirmatn", "Tahoma", "Segoe UI", system-ui, sans-serif;
      background: var(--canvas);
      color: var(--ink);
      line-height: 1.7;
      -webkit-font-smoothing: antialiased;
    }
    .mono { font-family: "IBM Plex Mono", ui-monospace, monospace; font-variant-numeric: tabular-nums; }
    .container { max-width: 1220px; margin: 0 auto; padding: 0 24px; }
    .topbar .container { max-width: 1440px; }
    .page-shell { max-width: 1440px; margin: 0 auto; display: grid; grid-template-columns: 288px minmax(0, 1fr); }
    .content-col { min-width: 0; }
    aside.right-sidebar {
      position: sticky; top: 64px; height: calc(100vh - 64px);
      overflow-y: auto; border-left: 1px solid var(--border);
      background: rgba(25, 33, 30, 0.42); padding: 20px 16px;
    }
    .dash-head { display: flex; align-items: center; gap: 8px; margin-bottom: 14px; }
    .dash-head h2 { margin: 0; font-size: 14px; font-weight: 700; color: var(--ink); }
    .dash-kpi-card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 12px; padding: 14px; margin-bottom: 20px;
    }
    .dash-kpis { display: grid; grid-template-columns: repeat(3, 1fr); text-align: center; }
    .dash-kpi + .dash-kpi { border-right: 1px solid var(--border); }
    .dash-kpi-val { font-size: 18px; font-weight: 700; color: var(--ink); font-variant-numeric: tabular-nums; }
    .dash-kpi-val.accent { color: var(--forest); }
    .dash-kpi-lbl { font-size: 11px; color: var(--ink-muted); }
    .dash-prog-wrap { margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--border); }
    .dash-prog-top { display: flex; justify-content: space-between; font-size: 11.5px; color: var(--ink-secondary); margin-bottom: 6px; }
    .dash-prog-track { height: 6px; background: var(--surface-muted); border-radius: 999px; overflow: hidden; }
    .dash-prog-fill { height: 100%; width: 0%; background: var(--forest); border-radius: 999px; transition: width 200ms; }
    .dash-sec-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
    .side-title { font-size: 12px; font-weight: 600; color: var(--ink-muted); }
    .dash-phase-btn {
      width: 100%; background: var(--surface); border: 1px solid var(--border);
      border-radius: 8px; padding: 8px 10px; margin-bottom: 6px;
      text-align: right; font-family: inherit; cursor: pointer; color: var(--ink-secondary);
    }
    .dash-phase-btn:hover { border-color: var(--border-strong); }
    .dash-phase-btn.active { border-color: var(--forest-border); background: var(--forest-soft); color: var(--forest); }
    .dash-phase-top { display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 5px; }
    .dash-phase-bar { height: 4px; background: var(--surface-muted); border-radius: 999px; overflow: hidden; }
    .dash-phase-bar span { display: block; height: 100%; background: var(--forest); border-radius: 999px; opacity: 0.7; }
    .dash-phase-btn.active .dash-phase-bar span { opacity: 1; }
    .dash-search {
      width: 100%; height: 36px; border-radius: 8px; border: 1px solid var(--border);
      background: var(--surface); color: var(--ink); font-family: inherit;
      font-size: 12.5px; padding: 0 12px; margin-bottom: 10px;
    }
    .dash-search:focus { outline: none; border-color: var(--forest); }
    .side-divider { margin: 18px 0 16px; border-top: 1px solid var(--border); }
    .side-patterns { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 3px; }
    .side-pat-btn {
      width: 100%; border: none; background: transparent; cursor: pointer;
      display: flex; align-items: flex-start; justify-content: space-between; gap: 8px;
      padding: 7px 10px; border-radius: 8px; font-family: inherit; color: var(--ink-secondary); text-align: right;
    }
    .side-pat-btn:hover { background: var(--surface-muted); color: var(--ink); }
    .side-pat-btn.active { background: var(--forest-soft); color: var(--forest); }
    .side-pat-top { display: flex; align-items: center; gap: 6px; }
    .side-pat-name { font-size: 12.5px; font-weight: 600; direction: ltr; color: var(--ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .side-pat-btn.active .side-pat-name { color: var(--forest); }
    .side-pat-sub { font-size: 11px; color: var(--ink-muted); margin-top: 2px; }
    .side-pat-check { color: var(--forest); font-size: 12px; font-weight: 700; flex-shrink: 0; }
    .dash-arch-card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 12px; padding: 10px;
    }
    .dash-arch-btn {
      width: 100%; border: none; background: transparent; cursor: pointer;
      display: flex; justify-content: space-between; align-items: center;
      padding: 7px 8px; border-radius: 6px; font-family: inherit;
      font-size: 12px; color: var(--ink); text-align: right;
    }
    .dash-arch-btn:hover { background: var(--forest-soft); }
    .dash-arch-foot {
      margin-top: 8px; padding-top: 8px; border-top: 1px solid var(--border);
      display: flex; flex-direction: column; gap: 6px;
    }
    .dash-arch-link {
      display: flex; justify-content: space-between; align-items: center;
      padding: 6px 8px; border-radius: 6px; text-decoration: none;
      color: var(--forest); font-size: 12px; font-weight: 600;
    }
    .dash-arch-link:hover { background: var(--forest-soft); }
    header.topbar {
      position: sticky; top: 0; z-index: 30;
      background: rgba(17, 22, 20, 0.94);
      backdrop-filter: blur(8px);
      border-bottom: 1px solid var(--border);
    }
    .topbar-inner {
      display: flex; align-items: center; justify-content: space-between;
      gap: 24px; height: 64px;
    }
    .brand {
      font-weight: 700; font-size: 16px; color: var(--ink);
      text-decoration: none; white-space: nowrap; flex-shrink: 0;
    }
    .nav-links { display: flex; gap: 22px; align-items: center; }
    .nav-links a, .nav-drop-btn {
      color: var(--ink-secondary); text-decoration: none; font-size: 14px;
      font-weight: 500; white-space: nowrap; background: transparent;
      border: none; font-family: inherit; cursor: pointer; padding: 4px 0;
    }
    .nav-links a:hover, .nav-drop-btn:hover { color: var(--forest); }
    .nav-drop-wrap { position: relative; }
    .nav-dropdown {
      position: absolute; left: 50%; transform: translateX(-50%); top: calc(100% + 12px); width: 520px; max-width: 92vw;
      background: var(--surface); border: 1px solid var(--border); border-radius: 12px;
      padding: 10px; display: none; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4px;
      box-shadow: 0 18px 42px rgba(20,30,26,0.14); z-index: 50;
    }
    .nav-dropdown.open { display: grid; }
    .drop-item {
      display: flex; flex-direction: column; align-items: flex-start;
      border: none; background: transparent; text-align: right; font-family: inherit;
      padding: 8px 10px; border-radius: 8px; cursor: pointer;
    }
    .drop-item:hover { background: var(--forest-soft); }
    .drop-item-top { display: flex; align-items: center; gap: 6px; width: 100%; }
    .drop-item-name { font-size: 13px; font-weight: 600; color: var(--ink); direction: ltr; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .drop-item-sub { font-size: 11.5px; color: var(--ink-secondary); margin-top: 2px; }
    .topbar-actions { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }
    .menu-toggle {
      display: none; background: var(--surface); color: var(--ink);
      border: 1px solid var(--border); border-radius: 8px; padding: 8px 12px;
      font-family: inherit; font-size: 13px; font-weight: 500; cursor: pointer; white-space: nowrap;
    }
    .menu-toggle:hover { border-color: var(--forest); color: var(--forest); }
    .mobile-menu {
      display: none; background: var(--surface); border-top: 1px solid var(--border);
      padding: 14px 20px 18px; max-height: calc(100vh - 64px); overflow-y: auto;
      box-shadow: 0 14px 30px rgba(20,30,26,0.1);
    }
    .mobile-menu.open { display: block; }
    .mobile-menu a {
      display: block; padding: 10px 12px; border-radius: 8px; color: var(--ink);
      text-decoration: none; font-size: 14px; font-weight: 500;
    }
    .mobile-menu a:hover { background: var(--forest-soft); color: var(--forest); }
    .mobile-patterns-title {
      margin: 12px 0 8px; padding: 12px 12px 0; border-top: 1px solid var(--border);
      font-size: 12px; font-weight: 600; color: var(--ink-muted);
    }
    .mobile-patterns-grid { display: grid; grid-template-columns: 1fr; gap: 4px; }
    .btn-primary {
      background: var(--forest-solid); color: #fff; border: none; border-radius: 8px;
      padding: 9px 16px; font-family: inherit; font-size: 13px; font-weight: 500;
      cursor: pointer; text-decoration: none; white-space: nowrap;
    }
    .btn-primary:hover { background: var(--forest-solid-hover); }
    .hero { padding: 64px 0 48px; border-bottom: 1px solid var(--border); }
    .hero h1 {
      margin: 0; font-size: clamp(1.9rem, 3.6vw, 2.75rem);
      font-weight: 700; line-height: 1.3; letter-spacing: -0.015em;
      max-width: 24ch; text-wrap: balance;
    }
    .hero p.subtitle {
      margin: 20px 0 0; max-width: 72ch; font-size: 16px;
      line-height: 1.85; color: var(--ink-secondary);
    }
    .stats {
      margin-top: 40px; padding-top: 28px;
      border-top: 1px solid var(--border);
      display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px;
    }
    .stat-num { font-size: 32px; font-weight: 700; color: var(--forest); line-height: 1.2; font-variant-numeric: tabular-nums; }
    .stat-label { margin-top: 4px; font-size: 14px; color: var(--ink-secondary); }
    section.block { padding: 64px 0; }
    section.block + section.block { border-top: 1px solid var(--border); }
    .section-head {
      display: flex; flex-wrap: wrap; justify-content: space-between;
      align-items: flex-end; gap: 16px; margin-bottom: 24px;
    }
    .section-head h2 { margin: 0; font-size: 26px; font-weight: 700; }
    .section-head p { margin: 6px 0 0; color: var(--ink-secondary); font-size: 15px; }
    .count-label { font-size: 13px; color: var(--forest); font-weight: 600; white-space: nowrap; }
    .filter-bar {
      display: inline-flex; flex-wrap: wrap; gap: 4px; padding: 4px;
      background: var(--surface-muted); border-radius: 10px; margin-bottom: 28px;
    }
    .filter-btn {
      border: none; background: transparent; color: var(--ink-secondary);
      font-family: inherit; font-size: 13px; font-weight: 500;
      padding: 8px 14px; border-radius: 7px; cursor: pointer; white-space: nowrap;
      transition: background 150ms, color 150ms;
    }
    .filter-btn:hover { color: var(--ink); }
    .filter-btn.active {
      background: var(--surface); color: var(--forest);
      box-shadow: 0 1px 2px rgba(30,38,35,0.08);
    }
    .grid {
      display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px;
    }
    .card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 12px; padding: 22px; text-align: right;
      font-family: inherit; cursor: pointer; display: flex;
      flex-direction: column; justify-content: space-between; gap: 14px;
      transition: border-color 160ms, transform 160ms, box-shadow 160ms;
      box-shadow: 0 1px 3px rgba(30,38,35,0.04);
    }
    .card:hover {
      border-color: var(--forest); transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(27,107,80,0.08);
    }
    .card:focus-visible { outline: 2px solid var(--forest); outline-offset: 2px; }
    .card-meta { display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--ink-muted); }
    .card-num { color: var(--forest); font-weight: 600; }
    .card-title { margin: 8px 0 0; font-size: 17px; font-weight: 700; color: var(--ink); direction: ltr; text-align: right; }
    .card-desc { margin: 6px 0 0; font-size: 14px; color: var(--ink-secondary); line-height: 1.65; }
    .card-foot { font-size: 12px; color: var(--forest); font-weight: 500; }
    .diagram-card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 12px; padding: 24px;
      box-shadow: 0 1px 3px rgba(30,38,35,0.04);
    }
    .diagram-scroll { overflow-x: auto; padding: 4px 0 16px; }
    .flow-list {
      list-style: none; margin: 0; padding: 0;
      display: flex; align-items: stretch; gap: 10px; min-width: max-content;
    }
    .flow-item { display: flex; align-items: center; gap: 10px; }
    .node {
      width: 168px; border-radius: 8px; padding: 12px 14px;
      border: 1px solid var(--border); background: var(--surface);
      text-align: right; font-family: inherit; display: flex;
      flex-direction: column; justify-content: space-between;
    }
    .node.actor { background: var(--surface-muted); border-color: var(--border-strong); }
    .node.pattern { cursor: pointer; }
    .node.pattern:hover { border-color: var(--forest); background: var(--forest-soft); }
    .node.orchestrator {
      cursor: pointer; border-style: dashed; border-color: var(--forest-border);
      background: #162922;
    }
    .node-top { display: flex; justify-content: space-between; font-size: 11px; color: var(--ink-muted); margin-bottom: 6px; }
    .node-tag { color: var(--forest); }
    .node-title { font-size: 13px; font-weight: 700; color: var(--ink); line-height: 1.35; }
    .node-title.ltr { direction: ltr; text-align: right; }
    .node-sub { font-size: 12px; color: var(--ink-secondary); margin-top: 4px; line-height: 1.5; }
    .arrow { color: var(--forest); font-size: 18px; font-weight: 700; flex-shrink: 0; }
    .fallback-row {
      margin-top: 10px; padding-top: 16px; border-top: 1px dashed var(--border);
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;
    }
    .fallback-btn {
      background: var(--canvas); border: 1px solid var(--border);
      border-radius: 8px; padding: 9px 14px; font-family: inherit;
      font-size: 13px; color: var(--ink); cursor: pointer;
    }
    .fallback-btn:hover { border-color: var(--forest); background: var(--forest-soft); }
    .planning-note {
      margin-top: 14px; padding: 14px 16px; border-radius: 8px;
      border: 1px solid var(--forest-border); background: var(--forest-soft);
      font-size: 14px; color: var(--ink-secondary);
    }
    .diagram-caption { margin: 18px 0 0; font-size: 14px; color: var(--ink-secondary); max-width: 82ch; }
    footer {
      border-top: 1px solid var(--border); padding: 28px 0 36px;
      color: var(--ink-muted); font-size: 13px;
    }
    .footer-inner { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; }
    .modal-backdrop {
      position: fixed; inset: 0; z-index: 60;
      background: rgba(6, 9, 8, 0.76); backdrop-filter: blur(3px);
      display: none; align-items: center; justify-content: center; padding: 16px;
    }
    .modal-backdrop.open { display: flex; }
    .modal {
      width: 100%; max-width: 1040px; max-height: 92vh;
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 14px; display: flex; flex-direction: column;
      overflow: hidden; box-shadow: 0 28px 70px rgba(0,0,0,0.58);
    }
    .modal-head {
      display: flex; justify-content: space-between; align-items: flex-start;
      gap: 16px; padding: 18px 24px; background: var(--canvas);
      border-bottom: 1px solid var(--border);
    }
    .modal-meta { font-size: 12px; color: var(--ink-muted); }
    .modal-meta strong { color: var(--forest); }
    .modal-title { margin: 4px 0 2px; font-size: 22px; font-weight: 700; direction: ltr; text-align: right; }
    .modal-sub { margin: 0; font-size: 14px; color: var(--ink-secondary); }
    .modal-close {
      width: 40px; height: 40px; border-radius: 8px; flex-shrink: 0;
      border: 1px solid var(--border); background: var(--surface);
      font-size: 22px; line-height: 1; color: var(--ink-secondary); cursor: pointer;
    }
    .modal-close:hover { border-color: var(--border-strong); background: var(--surface-muted); color: var(--ink); }
    .modal-body-wrap {
      flex: 1; min-height: 0; display: grid; grid-template-columns: 244px 1fr;
    }
    .modal-toc {
      border-left: 1px solid var(--border); background: #141a18;
      padding: 18px 14px; overflow-y: auto;
    }
    .modal-toc-title { font-size: 12px; font-weight: 600; color: var(--ink-muted); padding: 0 10px 10px; }
    .toc-btn {
      width: 100%; border: none; background: transparent; text-align: right;
      font-family: inherit; font-size: 13px; color: var(--ink-secondary);
      padding: 8px 10px; border-radius: 6px; cursor: pointer; display: flex; gap: 8px;
    }
    .toc-btn:hover { background: var(--surface); color: var(--forest); }
    .modal-content { overflow-y: auto; padding: 24px 28px; }
    .sec-article { padding: 20px 0; border-bottom: 1px solid var(--border); max-width: 72ch; }
    .sec-article:first-child { padding-top: 0; }
    .sec-article:last-child { border-bottom: none; padding-bottom: 6px; }
    .sec-article h3 { margin: 0 0 10px; font-size: 17px; font-weight: 700; display: flex; gap: 8px; }
    .sec-article h3 .mono { color: var(--forest); font-size: 14px; }
    .sec-article p { margin: 0; font-size: 15px; color: var(--ink-secondary); line-height: 1.85; }
    .sec-article p.example-box {
      background: var(--canvas); border: 1px solid var(--border);
      border-radius: 8px; padding: 14px 16px; color: var(--ink);
    }
    .sec-article ul { margin: 12px 0 0; padding: 0 20px 0 0; color: var(--ink-secondary); font-size: 14.5px; line-height: 1.8; }
    .sec-article li { margin-bottom: 6px; }
    .tradeoffs-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; margin-top: 12px; }
    .box-pro { background: #162b23; border: 1px solid var(--forest-border); border-radius: 8px; padding: 14px; }
    .box-con { background: var(--canvas); border: 1px solid var(--border); border-radius: 8px; padding: 14px; }
    .box-pro h4, .box-con h4 { margin: 0 0 8px; font-size: 14px; }
    .box-pro h4 { color: var(--forest); }
    .box-pro ul, .box-con ul { margin: 0; padding-right: 18px; font-size: 14px; }
    .modal-foot {
      display: flex; justify-content: space-between; align-items: center; gap: 12px;
      padding: 14px 24px; background: var(--canvas); border-top: 1px solid var(--border);
    }
    .nav-btn {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 8px; padding: 8px 14px; font-family: inherit;
      font-size: 13px; font-weight: 500; color: var(--ink); cursor: pointer;
    }
    .nav-btn:hover:not(:disabled) { border-color: var(--forest); color: var(--forest); }
    .nav-btn:disabled { opacity: 0.45; cursor: not-allowed; }
    .foot-hint { font-size: 12px; color: var(--ink-muted); }
    @media (max-width: 768px) {
      .page-shell { grid-template-columns: 1fr; }
      aside.right-sidebar { display: none; }
    }
    @media (max-width: 960px) {
      .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .modal-body-wrap { grid-template-columns: 1fr; }
      .modal-toc { display: none; }
    }
    @media (max-width: 768px) {
      .nav-links { display: none; }
      .menu-toggle { display: inline-flex; align-items: center; gap: 6px; }
    }
    @media (max-width: 640px) {
      .stats { grid-template-columns: 1fr; gap: 18px; }
      .grid { grid-template-columns: 1fr; }
      .tradeoffs-grid { grid-template-columns: 1fr; }
      .foot-hint { display: none; }
    }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="container topbar-inner">
      <a class="brand" href="#top">تحلیل اسناد سازمانی</a>
      <nav class="nav-links" aria-label="ناوبری اصلی">
        <a href="#top">معرفی سامانه</a>
        <a href="#patterns">الگوهای طراحی</a>
        <a href="#architecture">معماری جریان</a>
        <div class="nav-drop-wrap" id="nav-drop-wrap">
          <button type="button" class="nav-drop-btn" id="nav-drop-btn" aria-expanded="false">فهرست الگوها ▾</button>
          <div class="nav-dropdown" id="nav-dropdown" role="menu"></div>
        </div>
      </nav>
      <div class="topbar-actions">
        <a class="btn-primary" href="#patterns">مشاهده ۱۲ الگو</a>
        <button type="button" class="menu-toggle" id="menu-toggle" aria-expanded="false">منو ☰</button>
      </div>
    </div>
    <div class="mobile-menu" id="mobile-menu">
      <a href="#top">معرفی سامانه</a>
      <a href="#patterns">الگوهای طراحی</a>
      <a href="#architecture">معماری جریان</a>
      <div class="mobile-patterns-title">دسترسی مستقیم به ۱۲ الگو</div>
      <div class="mobile-patterns-grid" id="mobile-patterns-grid"></div>
    </div>
  </header>

  <div class="page-shell">
    <aside class="right-sidebar" aria-label="داشبورد سمت راست الگوها و معماری">
      <div class="dash-head"><h2>داشبورد الگوها و معماری</h2></div>
      <div class="dash-kpi-card">
        <div class="dash-kpis">
          <div class="dash-kpi"><div class="dash-kpi-val accent">۱۲</div><div class="dash-kpi-lbl">الگو</div></div>
          <div class="dash-kpi"><div class="dash-kpi-val">۹</div><div class="dash-kpi-lbl">بخش</div></div>
          <div class="dash-kpi"><div class="dash-kpi-val">۱۵</div><div class="dash-kpi-lbl">گام</div></div>
        </div>
        <div class="dash-prog-wrap">
          <div class="dash-prog-top"><span id="dash-prog-label">مطالعه‌شده: ۰ از ۱۲ الگو</span><span class="mono" style="color:var(--forest)" id="dash-prog-pct">۰٪</span></div>
          <div class="dash-prog-track"><div class="dash-prog-fill" id="dash-prog-fill"></div></div>
        </div>
      </div>

      <div class="dash-sec-head"><span class="side-title">مراحل معماری</span></div>
      <div id="dash-phases"></div>

      <div class="side-divider"></div>
      <div class="dash-sec-head"><span class="side-title">الگوهای طراحی</span><span class="mono" style="font-size:11px;color:var(--ink-muted)" id="dash-pat-count">۱۲ مورد</span></div>
      <input type="search" class="dash-search" id="dash-search" placeholder="جستجو در الگوها..." aria-label="جستجو در الگوها" />
      <ul class="side-patterns" id="side-patterns"></ul>

      <div class="side-divider"></div>
      <div class="dash-sec-head"><span class="side-title">معماری سامانه</span></div>
      <div class="dash-arch-card">
        <div id="dash-arch-stages"></div>
        <div class="dash-arch-foot">
          <button type="button" class="dash-arch-btn" style="background:var(--canvas);border:1px solid var(--border)" id="dash-fallback-btn">
            <strong dir="ltr">Fallback</strong>
            <span style="font-size:11px;color:var(--ink-muted)">مسیر جایگزین</span>
          </button>
          <a class="dash-arch-link" href="#architecture"><span>مشاهده دیاگرام ۱۵ گامی</span><span>←</span></a>
        </div>
      </div>
    </aside>

    <div class="content-col">
      <main id="top">
    <section class="hero">
      <div class="container">
        <h1>سامانه هوشمند تحلیل اسناد و استخراج دانش سازمانی</h1>
        <p class="subtitle">محیطی برای مطالعه، طراحی و ارزیابی الگوهای نرم‌افزاری در یک مسئله واقعی؛ سامانه‌ای که با اتکا به اسناد معتبر سازمانی، اطلاعات کلیدی را استخراج می‌کند، به پرسش‌ها پاسخ مستند می‌دهد و دانش پراکنده در اسناد مختلف را به هم مرتبط می‌سازد.</p>
        <div class="stats" aria-label="آمار محتوای سامانه">
          <div>
            <div class="stat-num">۱۲</div>
            <div class="stat-label">۱۲ الگوی طراحی منتخب</div>
          </div>
          <div>
            <div class="stat-num">۹</div>
            <div class="stat-label">۹ بخش تحلیلی برای هر الگو</div>
          </div>
          <div>
            <div class="stat-num">۱۰۸</div>
            <div class="stat-label">۱۰۸ صفحه محتوایی در نسخه فعلی</div>
          </div>
        </div>
      </div>
    </section>

    <section id="patterns" class="block">
      <div class="container">
        <div class="section-head">
          <div>
            <h2>الگوهای طراحی نرم‌افزار</h2>
            <p>برای مشاهده معرفی، معماری و تحلیل هر الگو، روی کارت آن کلیک کنید.</p>
          </div>
          <span class="count-label" id="pattern-count">۱۲ الگوی منتخب</span>
        </div>
        <div class="filter-bar" id="filter-bar" role="tablist" aria-label="فیلتر مراحل معماری"></div>
        <div class="grid" id="patterns-grid"></div>
      </div>
    </section>

    <section id="architecture" class="block">
      <div class="container">
        <div class="section-head">
          <div>
            <h2>نمای کلی ارتباط الگوها در معماری سامانه</h2>
            <p>جریان پردازش از ثبت پرسش یا بارگذاری سند تا تحویل پاسخ مستند؛ روی هر گره الگو کلیک کنید تا تحلیل کامل آن باز شود.</p>
          </div>
        </div>
        <div class="diagram-card">
          <div class="diagram-scroll">
            <ol class="flow-list" id="flow-list"></ol>
          </div>
          <div class="fallback-row">
            <button type="button" class="fallback-btn" id="fallback-trigger">
              <strong dir="ltr">Fallback</strong> · لایه پشتیبان عرضی برای مدیریت شکست مراحل
            </button>
            <span class="foot-hint">مسیر جریان: راست به چپ · ۱۵ گام معماری</span>
          </div>
          <div class="planning-note" id="planning-note" hidden></div>
        </div>
        <p class="diagram-caption" id="diagram-caption"></p>
      </div>
    </section>
  </main>

      <footer>
        <div class="container footer-inner">
          <span>سامانه هوشمند تحلیل اسناد و استخراج دانش سازمانی</span>
          <span>۱۲ الگوی طراحی · ۹ بخش تحلیلی · ۱۰۸ صفحه محتوایی</span>
        </div>
      </footer>
    </div>
  </div>

  <div class="modal-backdrop" id="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title">
    <div class="modal" id="modal-panel">
      <div class="modal-head">
        <div>
          <div class="modal-meta" id="modal-meta"></div>
          <h2 class="modal-title" id="modal-title"></h2>
          <p class="modal-sub" id="modal-sub"></p>
        </div>
        <button type="button" class="modal-close" id="modal-close" aria-label="بستن پنجره">&times;</button>
      </div>
      <div class="modal-body-wrap">
        <aside class="modal-toc">
          <div class="modal-toc-title">فهرست بخش‌های تحلیلی</div>
          <div id="modal-toc"></div>
        </aside>
        <div class="modal-content" id="modal-content"></div>
      </div>
      <div class="modal-foot">
        <button type="button" class="nav-btn" id="prev-btn">&rarr; الگوی قبلی</button>
        <span class="foot-hint">برای بستن: کلیک بیرون از پنجره یا کلید Esc</span>
        <button type="button" class="nav-btn" id="next-btn">الگوی بعدی &larr;</button>
      </div>
    </div>
  </div>

  <script>
    const DATA = ${payload};
    const faDigits = (val, pad) => {
      const s = pad ? String(val).padStart(2, '0') : String(val);
      return s.replace(/\\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
    };
    const esc = (str) => String(str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

    let activePhase = 'all';
    let currentIndex = -1;

    const filterBar = document.getElementById('filter-bar');
    const grid = document.getElementById('patterns-grid');
    const countLabel = document.getElementById('pattern-count');
    const flowList = document.getElementById('flow-list');
    const planningNote = document.getElementById('planning-note');
    const captionEl = document.getElementById('diagram-caption');
    const backdrop = document.getElementById('modal-backdrop');
    const panel = document.getElementById('modal-panel');
    const modalMeta = document.getElementById('modal-meta');
    const modalTitle = document.getElementById('modal-title');
    const modalSub = document.getElementById('modal-sub');
    const modalToc = document.getElementById('modal-toc');
    const modalContent = document.getElementById('modal-content');
    const closeBtn = document.getElementById('modal-close');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    captionEl.textContent = DATA.diagramCaption;
    planningNote.textContent = DATA.planningNote;

    function renderFilters() {
      filterBar.innerHTML = DATA.phaseOptions.map(opt =>
        '<button type="button" class="filter-btn' + (activePhase === opt.id ? ' active' : '') +
        '" data-phase="' + opt.id + '">' + esc(opt.label) + '</button>'
      ).join('');
      filterBar.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
          activePhase = btn.getAttribute('data-phase');
          renderFilters();
          renderGrid();
          renderDashPhases();
          renderDashPatterns();
        });
      });
    }

    function renderGrid() {
      const list = activePhase === 'all'
        ? DATA.patterns
        : DATA.patterns.filter(p => p.phase === activePhase);
      countLabel.textContent = activePhase === 'all'
        ? '۱۲ الگوی منتخب'
        : faDigits(list.length) + ' الگو در این مرحله';
      grid.innerHTML = list.map(p =>
        '<button type="button" class="card" data-id="' + p.id + '">' +
          '<div>' +
            '<div class="card-meta"><span class="mono card-num">' + faDigits(p.number, true) + '</span><span>·</span><span>' + esc(p.phaseLabel) + '</span></div>' +
            '<h3 class="card-title">' + esc(p.name) + '</h3>' +
            '<p class="card-desc">' + esc(p.shortDesc) + '</p>' +
          '</div>' +
          '<div class="card-foot">مطالعه ۹ بخش تحلیلی ←</div>' +
        '</button>'
      ).join('');
      grid.querySelectorAll('.card').forEach(card => {
        card.addEventListener('click', () => openPatternById(card.getAttribute('data-id')));
      });
    }

    function renderDiagram() {
      flowList.innerHTML = DATA.flowNodes.map((n, i) => {
        const isLast = i === DATA.flowNodes.length - 1;
        const isClickable = n.kind === 'pattern' || n.kind === 'orchestrator';
        const tag = n.kind === 'actor' ? 'کاربر' : (n.kind === 'orchestrator' ? 'هماهنگ‌ساز' : 'الگو');
        const inner =
          '<div class="node-top"><span class="mono">' + faDigits(i + 1, true) + '</span><span class="node-tag">' + tag + '</span></div>' +
          '<div class="node-title' + (n.kind !== 'actor' ? ' ltr' : '') + '">' + esc(n.title) + '</div>' +
          '<div class="node-sub">' + esc(n.subtitle) + '</div>';
        const el = isClickable
          ? '<button type="button" class="node ' + n.kind + '" data-node-kind="' + n.kind + '" data-pattern-id="' + (n.patternId || '') + '">' + inner + '</button>'
          : '<div class="node ' + n.kind + '">' + inner + '</div>';
        return '<li class="flow-item">' + el + (isLast ? '' : '<span class="arrow" aria-hidden="true">←</span>') + '</li>';
      }).join('');

      flowList.querySelectorAll('button.node').forEach(btn => {
        btn.addEventListener('click', () => {
          const kind = btn.getAttribute('data-node-kind');
          if (kind === 'pattern') {
            planningNote.hidden = true;
            openPatternById(btn.getAttribute('data-pattern-id'));
          } else {
            planningNote.hidden = !planningNote.hidden;
          }
        });
      });
    }

    function openPatternById(id) {
      const idx = DATA.patterns.findIndex(p => p.id === id);
      if (idx === -1) return;
      currentIndex = idx;
      renderModal();
      backdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
      updateSidebarActive();
      closeBtn.focus();
    }

    function closeModal() {
      backdrop.classList.remove('open');
      document.body.style.overflow = '';
      updateSidebarActive();
    }

    function renderModal() {
      const p = DATA.patterns[currentIndex];
      modalMeta.innerHTML = '<strong>الگوی ' + faDigits(p.number, true) + '</strong> · ' + esc(p.phaseLabel) + ' · ۹ بخش تحلیلی';
      modalTitle.textContent = p.name;
      modalSub.textContent = p.shortDesc;

      modalToc.innerHTML = DATA.sectionDefs.map(s =>
        '<button type="button" class="toc-btn" data-sec="' + s.key + '"><span class="mono">' + faDigits(s.number) + '</span><span>' + esc(s.title) + '</span></button>'
      ).join('');
      modalToc.querySelectorAll('.toc-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const target = document.getElementById('sec-' + btn.getAttribute('data-sec'));
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });

      modalContent.innerHTML = DATA.sectionDefs.map(s => {
        if (s.key === 'tradeoffs') {
          const t = p.sections.tradeoffs;
          return '<article class="sec-article" id="sec-' + s.key + '">' +
            '<h3><span class="mono">' + faDigits(s.number) + '.</span><span>' + esc(s.title) + '</span></h3>' +
            '<div class="tradeoffs-grid">' +
              '<div class="box-pro"><h4>مزایا</h4><ul>' + t.pros.map(i => '<li>' + esc(i) + '</li>').join('') + '</ul></div>' +
              '<div class="box-con"><h4>معایب و چالش‌ها</h4><ul>' + t.cons.map(i => '<li>' + esc(i) + '</li>').join('') + '</ul></div>' +
            '</div></article>';
        }
        const c = p.sections[s.key];
        const itemsHtml = c.items && c.items.length
          ? '<ul>' + c.items.map(i => '<li>' + esc(i) + '</li>').join('') + '</ul>'
          : '';
        return '<article class="sec-article" id="sec-' + s.key + '">' +
          '<h3><span class="mono">' + faDigits(s.number) + '.</span><span>' + esc(s.title) + '</span></h3>' +
          '<p class="' + (s.key === 'example' ? 'example-box' : '') + '">' + esc(c.summary) + '</p>' +
          itemsHtml + '</article>';
      }).join('');

      modalContent.scrollTop = 0;
      prevBtn.disabled = currentIndex <= 0;
      nextBtn.disabled = currentIndex >= DATA.patterns.length - 1;
    }

    const navDropWrap = document.getElementById('nav-drop-wrap');
    const navDropBtn = document.getElementById('nav-drop-btn');
    const navDropdown = document.getElementById('nav-dropdown');
    const sidePatterns = document.getElementById('side-patterns');
    const dashPhases = document.getElementById('dash-phases');
    const dashSearch = document.getElementById('dash-search');
    const dashPatCount = document.getElementById('dash-pat-count');
    const dashProgLabel = document.getElementById('dash-prog-label');
    const dashProgPct = document.getElementById('dash-prog-pct');
    const dashProgFill = document.getElementById('dash-prog-fill');
    const dashArchStages = document.getElementById('dash-arch-stages');
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobilePatternsGrid = document.getElementById('mobile-patterns-grid');
    let viewedIds = [];
    let dashQuery = '';

    function renderDashPhases() {
      const phases = DATA.phaseOptions.filter(o => o.id !== 'all');
      dashPhases.innerHTML = phases.map(ph => {
        const count = DATA.patterns.filter(p => p.phase === ph.id).length;
        const pct = Math.max(Math.round((count / DATA.patterns.length) * 100 * 2.2), 22);
        return '<button type="button" class="dash-phase-btn' + (activePhase === ph.id ? ' active' : '') + '" data-dphase="' + ph.id + '">' +
          '<div class="dash-phase-top"><span>' + esc(ph.label) + '</span><span class="mono">' + faDigits(count) + ' الگو</span></div>' +
          '<div class="dash-phase-bar"><span style="width:' + pct + '%"></span></div>' +
        '</button>';
      }).join('');
      dashPhases.querySelectorAll('.dash-phase-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const ph = btn.getAttribute('data-dphase');
          activePhase = activePhase === ph ? 'all' : ph;
          renderFilters();
          renderGrid();
          renderDashPhases();
          renderDashPatterns();
        });
      });
    }

    function renderDashPatterns() {
      const activeId = currentIndex >= 0 && backdrop.classList.contains('open')
        ? DATA.patterns[currentIndex].id : null;
      const q = dashQuery.trim().toLowerCase();
      const list = DATA.patterns.filter(p => {
        const okPhase = activePhase === 'all' || p.phase === activePhase;
        const okQ = !q || p.name.toLowerCase().includes(q) || p.shortDesc.toLowerCase().includes(q);
        return okPhase && okQ;
      });
      dashPatCount.textContent = faDigits(list.length) + ' مورد';
      sidePatterns.innerHTML = list.map(p =>
        '<li><button type="button" class="side-pat-btn' + (activeId === p.id ? ' active' : '') + '" data-side-id="' + p.id + '">' +
          '<div style="min-width:0;flex:1">' +
            '<div class="side-pat-top"><span class="mono" style="font-size:11px;color:var(--forest);font-weight:600">' + faDigits(p.number, true) + '</span><span class="side-pat-name">' + esc(p.name) + '</span></div>' +
            '<div class="side-pat-sub">' + esc(p.shortDesc) + '</div>' +
          '</div>' +
          (viewedIds.includes(p.id) ? '<span class="side-pat-check">✓</span>' : '') +
        '</button></li>'
      ).join('');
      sidePatterns.querySelectorAll('.side-pat-btn').forEach(btn => {
        btn.addEventListener('click', () => openPatternById(btn.getAttribute('data-side-id')));
      });
    }

    function renderDashArch() {
      const stages = [
        { label: 'دریافت و آماده‌سازی', steps: 'گام ۱ تا ۵', id: 'document-ingestion' },
        { label: 'دانش و بازیابی', steps: 'گام ۶ تا ۹', id: 'rag' },
        { label: 'تولید و قالب‌بندی', steps: 'گام ۱۰ تا ۱۲', id: 'structured-output' },
        { label: 'کنترل و بازبینی', steps: 'گام ۱۳ تا ۱۵', id: 'human-in-the-loop' },
      ];
      dashArchStages.innerHTML = stages.map((s, i) =>
        '<button type="button" class="dash-arch-btn" data-arch-id="' + s.id + '">' +
          '<span><span class="mono" style="color:var(--forest);margin-left:6px">' + faDigits(i + 1) + '</span>' + esc(s.label) + '</span>' +
          '<span style="font-size:10.5px;color:var(--ink-muted)">' + esc(s.steps) + '</span>' +
        '</button>'
      ).join('');
      dashArchStages.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => openPatternById(btn.getAttribute('data-arch-id')));
      });
    }

    function updateSidebarActive() {
      if (currentIndex >= 0 && backdrop.classList.contains('open')) {
        const pid = DATA.patterns[currentIndex].id;
        if (!viewedIds.includes(pid)) viewedIds.push(pid);
      }
      const pct = Math.round((viewedIds.length / DATA.patterns.length) * 100);
      dashProgLabel.textContent = 'مطالعه‌شده: ' + faDigits(viewedIds.length) + ' از ۱۲ الگو';
      dashProgPct.textContent = faDigits(pct) + '٪';
      dashProgFill.style.width = pct + '%';
      renderDashPatterns();
    }

    dashSearch.addEventListener('input', e => {
      dashQuery = e.target.value;
      renderDashPatterns();
    });
    document.getElementById('dash-fallback-btn').addEventListener('click', () => openPatternById('fallback'));

    function renderMenus() {
      const itemsHtml = DATA.patterns.map(p =>
        '<button type="button" class="drop-item" data-menu-id="' + p.id + '">' +
          '<div class="drop-item-top">' +
            '<span class="mono" style="font-size:11px;color:var(--forest);font-weight:600">' + faDigits(p.number, true) + '</span>' +
            '<span class="drop-item-name">' + esc(p.name) + '</span>' +
          '</div>' +
          '<span class="drop-item-sub">' + esc(p.shortDesc) + '</span>' +
        '</button>'
      ).join('');
      navDropdown.innerHTML = itemsHtml;
      mobilePatternsGrid.innerHTML = itemsHtml;
      renderDashPhases();
      renderDashPatterns();
      renderDashArch();

      document.querySelectorAll('[data-menu-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          navDropdown.classList.remove('open');
          navDropBtn.setAttribute('aria-expanded', 'false');
          mobileMenu.classList.remove('open');
          menuToggle.setAttribute('aria-expanded', 'false');
          openPatternById(btn.getAttribute('data-menu-id'));
        });
      });

      mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          mobileMenu.classList.remove('open');
          menuToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    navDropBtn.addEventListener('click', () => {
      const next = !navDropdown.classList.contains('open');
      navDropdown.classList.toggle('open', next);
      navDropBtn.setAttribute('aria-expanded', String(next));
    });

    menuToggle.addEventListener('click', () => {
      const next = !mobileMenu.classList.contains('open');
      mobileMenu.classList.toggle('open', next);
      menuToggle.setAttribute('aria-expanded', String(next));
    });

    document.addEventListener('click', e => {
      if (!navDropWrap.contains(e.target)) {
        navDropdown.classList.remove('open');
        navDropBtn.setAttribute('aria-expanded', 'false');
      }
    });

    document.getElementById('fallback-trigger').addEventListener('click', () => openPatternById('fallback'));
    closeBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', closeModal);
    panel.addEventListener('click', e => e.stopPropagation());
    prevBtn.addEventListener('click', () => { if (currentIndex > 0) { currentIndex--; renderModal(); } });
    nextBtn.addEventListener('click', () => { if (currentIndex < DATA.patterns.length - 1) { currentIndex++; renderModal(); } });
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        navDropdown.classList.remove('open');
        navDropBtn.setAttribute('aria-expanded', 'false');
        mobileMenu.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        if (backdrop.classList.contains('open')) closeModal();
        return;
      }
      if (!backdrop.classList.contains('open')) return;
      if (e.key === 'ArrowLeft' && currentIndex < DATA.patterns.length - 1) { currentIndex++; renderModal(); }
      else if (e.key === 'ArrowRight' && currentIndex > 0) { currentIndex--; renderModal(); }
    });

    renderMenus();
    renderFilters();
    renderGrid();
    renderDiagram();
  </script>
</body>
</html>`;
}

export function downloadStandaloneHtml(): void {
  const html = buildStandaloneHtml();
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'enterprise-document-analysis-patterns.html';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
