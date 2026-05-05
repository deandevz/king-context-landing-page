import { Database, Search, FileText, Bot } from "lucide-react";

export function ArchitectureDiagram() {
  return (
    <div className="w-full flex flex-col items-center">
      <div className="bg-[#111] border border-[#222] rounded-[4px] p-8 max-w-lg w-full flex flex-col gap-6 shadow-2xl relative z-10">
        
        <div className="flex items-center justify-between">
          <div className="flex flex-col items-center gap-2 w-24">
            <div className="w-12 h-12 rounded-full bg-[#222] border border-[#333] flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <span className="text-xs text-[#a1a1aa] font-mono">Agent</span>
          </div>
          
          <div className="flex-1 flex flex-col items-center justify-center relative">
            <div className="w-full h-px bg-[#333] absolute top-1/2 -translate-y-1/2"></div>
            <span className="bg-[#111] px-2 text-[10px] text-[#ededed] font-mono border border-[#333] rounded-[2px] z-10">
              kctx search
            </span>
          </div>
          
          <div className="flex flex-col items-center gap-2 w-24">
            <div className="w-12 h-12 rounded-[4px] bg-[#222] border border-[#333] flex items-center justify-center">
              <Search className="w-6 h-6 text-[#ededed]" />
            </div>
            <span className="text-xs text-[#a1a1aa] font-mono">Metadata</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex flex-col items-center gap-2 w-24">
            <span className="text-xs text-[#a1a1aa] font-mono">~400 tokens</span>
          </div>
          
          <div className="flex-1 flex flex-col items-center justify-center relative">
            <div className="w-full h-px border-t border-dashed border-[#333] absolute top-1/2 -translate-y-1/2"></div>
            <span className="bg-[#111] px-2 text-[10px] text-[#ededed] font-mono border border-[#333] rounded-[2px] z-10">
              --preview
            </span>
          </div>
          
          <div className="flex flex-col items-center gap-2 w-24">
            <div className="w-12 h-12 rounded-[4px] bg-[#222] border border-[#333] flex items-center justify-center">
              <FileText className="w-6 h-6 text-[#ededed]" />
            </div>
            <span className="text-xs text-[#a1a1aa] font-mono">Index</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex flex-col items-center gap-2 w-24">
            <span className="text-xs text-[#a1a1aa] font-mono">Full Chunk</span>
          </div>
          
          <div className="flex-1 flex flex-col items-center justify-center relative">
            <div className="w-full h-px border-t border-dashed border-[#333] absolute top-1/2 -translate-y-1/2"></div>
            <span className="bg-[#111] px-2 text-[10px] text-[#ededed] font-mono border border-[#333] rounded-[2px] z-10">
              read
            </span>
          </div>
          
          <div className="flex flex-col items-center gap-2 w-24">
            <div className="w-12 h-12 rounded-[4px] bg-[#222] border border-[#333] flex items-center justify-center">
              <Database className="w-6 h-6 text-[#ededed]" />
            </div>
            <span className="text-xs text-[#a1a1aa] font-mono">Corpus</span>
          </div>
        </div>

      </div>
      
      <div className="mt-8 max-w-md text-center z-10">
        <p className="text-[15px] text-[#a1a1aa] leading-relaxed">
          <strong className="text-white font-medium">Progressive disclosure in action.</strong> Agents find the right section through structured metadata instead of scanning raw content, keeping the context window clean.
        </p>
      </div>
    </div>
  );
}
