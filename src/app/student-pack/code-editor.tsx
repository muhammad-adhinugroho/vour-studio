import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Blocks,
  BugPlay,
  ChevronRight,
  CircleUserRound,
  CircleX,
  Columns2,
  Ellipsis,
  FileCode2,
  Files,
  GitBranch,
  PanelBottom,
  PanelLeft,
  PanelRight,
  Search,
  Settings,
  TriangleAlert,
  X,
} from "lucide-react";
import type { ReactNode } from "react";
import { WindowLights } from "@/components/shared/mock-browser";
import { cn } from "@/lib/utils";
import styles from "./book-demo.module.css";

function EditorBar() {
  return (
    <div className="grid grid-cols-[1fr_auto_1fr] items-center border-b border-separator-inverse px-2.5 py-1.5">
      <WindowLights />
      <div className="flex items-center gap-2">
        <ArrowLeft size={13} className="hidden @xs:block" />
        <ArrowRight size={13} className="hidden @xs:block" />
        <span className="flex w-32 items-center justify-center gap-1.5 rounded-button border border-separator-inverse bg-surface-inverse-raised py-1 @min-[31rem]:w-48">
          <Search size={11} />
          perpustakaan
        </span>
      </div>
      <div className="flex justify-end gap-1.5">
        <PanelLeft size={13} />
        <PanelBottom size={13} className="hidden @xs:block" />
        <PanelRight size={13} className="hidden @xs:block" />
      </div>
    </div>
  );
}

function ActivityBar() {
  return (
    <div className="hidden flex-col items-center gap-4 border-e border-separator-inverse pb-2.5 @min-[31rem]:flex [&_svg]:size-[18px] [&_svg]:stroke-[1.6]">
      <span className="border-s-2 border-current px-2.5 pt-2.5 text-text-inverse">
        <Files />
      </span>
      <Search />
      <GitBranch />
      <BugPlay />
      <Blocks />
      <CircleUserRound className="mt-auto" />
      <Settings />
    </div>
  );
}

function EditorTabs() {
  return (
    <>
      <div className="flex items-center gap-actions bg-surface-inverse-raised pe-actions">
        <span
          className={cn(
            "flex items-center gap-2 border-t-2 bg-surface-inverse px-2.5 py-2 text-text-inverse",
            styles.activeTab,
          )}
        >
          <FileCode2 size={14} className={styles.keyword} />
          BukuController.php
          <X size={12} />
        </span>
        <span className="hidden items-center gap-1.5 @min-[26rem]:flex">
          <FileCode2 size={14} className={styles.keyword} />
          Buku.php
        </span>
        <Columns2 size={14} className="ms-auto" />
        <Ellipsis size={14} />
      </div>
      <div className="flex items-center gap-1 px-2.5 pt-1.5">
        <span className="hidden items-center gap-1 @xs:flex">
          app <ChevronRight size={11} /> Http <ChevronRight size={11} />
        </span>
        Controllers <ChevronRight size={11} /> BukuController.php
        <span className="hidden items-center gap-1 @min-[31rem]:flex">
          <ChevronRight size={11} /> store
        </span>
      </div>
    </>
  );
}

function StatusBar() {
  return (
    <div className="flex items-center gap-2.5 border-t border-separator-inverse px-2.5 py-1 text-[0.625rem]">
      <span className="flex items-center gap-1">
        <GitBranch size={12} /> main
      </span>
      <span className="flex items-center gap-1">
        <CircleX size={11} /> 0 <TriangleAlert size={11} /> 0
      </span>
      <span className="ms-auto">Ln 7, Col 23</span>
      <span className="hidden @min-[31rem]:inline">Spaces: 2</span>
      <span className="hidden @xs:inline">UTF-8</span>
      PHP
      <Bell size={11} className="hidden @min-[16rem]:block" />
    </div>
  );
}

function Line({ children, step }: { children: ReactNode; step?: number }) {
  return (
    <div
      data-step={step}
      className={cn(
        "flex min-h-[22px] items-center gap-0.5 px-1 @min-[16rem]:px-1.5 @xs:gap-label @xs:px-actions",
        styles.row,
        step && styles.line,
        step && "bg-surface-inverse-raised",
      )}
    >
      <span className="min-w-0 flex-1 whitespace-pre-wrap [overflow-wrap:anywhere]">
        {children}
      </span>
      {step && <Step>{step}</Step>}
    </div>
  );
}

export function Step({ children }: { children: number }) {
  return (
    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-label font-sans text-[0.75rem] font-semibold text-text numeric">
      {children}
    </span>
  );
}

/** The numbered lines mirror the controls in the form. */
function Controller() {
  return (
    <div
      className={cn(
        "py-2 font-mono text-[clamp(0.625rem,3.45cqi,0.8125rem)] leading-[1.5] text-text-inverse",
        styles.source,
      )}
    >
      <Line>
        <span className={styles.keyword}>public function </span>
        <span className="text-label">store</span>(
        <span className={styles.type}>Request</span>{" "}
        <span className={styles.variable}>$req</span>)
      </Line>
      <Line>{"{"}</Line>
      <Line>
        {"  "}
        <span className={styles.variable}>$data</span>
        {" = "}
        <span className={styles.variable}>$req</span>
        {"->"}
        <span className="text-label">validate</span>([
      </Line>
      <Line step={1}>
        <span className={styles.string}>{"    'judul'"}</span>
        {" => "}
        <span className={styles.string}>{"'required|string'"}</span>,
      </Line>
      <Line step={2}>
        <span className={styles.string}>{"    'stok'"}</span>
        {" => "}
        <span className={styles.string}>{"'required|integer'"}</span>,
      </Line>
      <Line>{"  ]);"}</Line>
      <Line step={3}>
        {"  "}
        <span className={styles.type}>Buku</span>::
        <span className="text-label">create</span>(
        <span className={styles.variable}>$data</span>);
      </Line>
      <Line>
        {"  "}
        <span className={styles.keyword}>return </span>
        <span className="text-label">to_route</span>(
        <span className={styles.string}>{"'buku.index'"}</span>);
      </Line>
      <Line>{"}"}</Line>
    </div>
  );
}

export function CodeEditor() {
  return (
    <div
      aria-hidden
      className="relative -mt-glyph ms-auto overflow-hidden rounded-card border border-separator-inverse bg-surface-inverse text-[0.6875rem] text-text-inverse-secondary numeric @min-[31rem]:w-[90%] @min-[31rem]:shadow-popover"
    >
      <EditorBar />
      <div className="flex">
        <ActivityBar />
        <div className="min-w-0 flex-1">
          <EditorTabs />
          <Controller />
        </div>
      </div>
      <StatusBar />
    </div>
  );
}
