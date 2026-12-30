import { useState } from "react";
import { content, type TrashFile } from "../../data/content";
import {
  BadHairIcon,
  PdfIcon,
  TerminalFileIcon,
  TextFileIcon,
} from "../../icons/DesktopIcons";
import { getElementCenter, type OriginPoint } from "../../hooks/useWindowManager";

type TrashWindowBodyProps = {
  onOpenJoke: (file: TrashFile, origin: OriginPoint) => void;
};

export function TrashTitleSlot() {
  return (
    <div className="flex flex-col items-center leading-tight">
      <span className="text-[14px] font-bold text-[#111111]">{content.trash.title}</span>
      <span className="text-[12px] italic font-normal text-[#6B6B6B]">
        {content.trash.subtitle}
      </span>
    </div>
  );
}

export function TrashWindowBody({ onOpenJoke }: TrashWindowBodyProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const renderIcon = (kind: TrashFile["kind"]) => {
    switch (kind) {
      case "txt":
        return <TextFileIcon className="w-[52px] h-[62px]" />;
      case "img":
        return <BadHairIcon className="w-[70px] h-[56px]" />;
      case "pdf":
        return <PdfIcon className="w-[52px] h-[62px]" />;
      case "app":
        return <TerminalFileIcon className="w-[52px] h-[62px]" />;
    }
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-2 items-start content-center px-4 py-6">
        {content.trash.files.map((item) => {
          const isSelected = selectedId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={(e) => {
                setSelectedId(item.id);
                onOpenJoke(item, getElementCenter(e.currentTarget));
              }}
              className="flex flex-col items-center gap-2.5 p-2 rounded-lg hover:bg-black/[0.04] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1A73E8]"
            >
              <span className="h-[62px] flex items-center justify-center drop-shadow-[0_3px_6px_rgba(0,0,0,0.08)]">
                {renderIcon(item.kind)}
              </span>
              <span
                className={`text-[12px] leading-tight text-center px-1.5 py-0.5 rounded-[5px] max-w-[140px] ${
                  isSelected ? "bg-[#1A73E8] text-white" : "text-[#222222]"
                }`}
              >
                {item.id === "final-final" ? (
                  <>
                    portfolio_v1_final_
                    <br />
                    FINAL.com
                  </>
                ) : (
                  item.file
                )}
              </span>
            </button>
          );
        })}
      </div>

      {/* Footer matching design.md: "4 items" */}
      <div className="shrink-0 h-[30px] bg-[#F5F5F3] border-t border-[#E3E3E0] flex items-center justify-center text-[12px] text-[#6B6B6B]">
        {content.trash.files.length} items
      </div>
    </div>
  );
}
