import { Terminal, Check } from "lucide-react";

export function CliMockup() {
  return (
    <div className="w-full max-w-4xl border-[2px] border-[#333] rounded-[2px] overflow-hidden font-mono text-[13px] bg-[#0a0a0a] shadow-2xl">
      {/* Header */}
      <div className="border-b-[2px] border-[#333] px-4 py-2 bg-[#111] flex items-center gap-4 text-white font-bold tracking-wide">
        <Terminal className="w-4 h-4 text-[#a1a1aa]" />
        <span>kctx search</span>
      </div>

      <div className="p-6 text-[#a1a1aa] min-h-[350px] flex flex-col bg-[#050505]">
        
        {/* Command 1: Search */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[#4ADE80]">agent@machine</span>
            <span className="text-white">~</span>
            <span className="text-[#a1a1aa]">$</span>
            <span className="text-white">kctx search "authentication" --doc stripe</span>
          </div>
          
          <div className="pl-4 border-l border-[#333] py-2 bg-[#0a0a0a]">
            <div className="text-white font-semibold mb-1">Found 3 matching sections:</div>
            <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 mb-2">
              <span className="text-[#4A90E2]">[1]</span> 
              <span>stripe/authentication (Score: 0.95)</span>
              
              <span className="text-[#4A90E2]">[2]</span> 
              <span>stripe/api-keys/rotation (Score: 0.82)</span>
              
              <span className="text-[#4A90E2]">[3]</span> 
              <span>stripe/webhooks/signatures (Score: 0.76)</span>
            </div>
            <div className="text-[#666] text-xs">Retrieved in 1.2ms (cache miss)</div>
          </div>
        </div>

        {/* Command 2: Preview */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[#4ADE80]">agent@machine</span>
            <span className="text-white">~</span>
            <span className="text-[#a1a1aa]">$</span>
            <span className="text-white">kctx read stripe authentication --preview</span>
          </div>
          
          <div className="pl-4 border-l border-[#333] py-2 bg-[#0a0a0a]">
            <div className="text-[#E2D84A] mb-1">## Authentication</div>
            <div className="mb-2">Stripe uses API keys to authenticate requests. You can view and manage your API keys in the Stripe Dashboard.</div>
            <div className="text-[#666] mb-2">[... 345 tokens omitted ...]</div>
            <div className="text-[#4ADE80] flex items-center gap-2 text-xs">
              <Check className="w-3 h-3" /> Preview loaded. Use without --preview for full text.
            </div>
          </div>
        </div>
        
        {/* Command 3: Topics */}
        <div className="mb-2">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[#4ADE80]">agent@machine</span>
            <span className="text-white">~</span>
            <span className="text-[#a1a1aa]">$</span>
            <span className="text-white">kctx topics prompt-engineering-techniques</span>
          </div>
          
          <div className="pl-4 border-l border-[#333] py-2 bg-[#0a0a0a]">
            <div className="text-[#c678dd] mb-1">Research Corpus: prompt-engineering-techniques (172 sources)</div>
            <div className="flex flex-col gap-1">
              <span>├── few-shot-learning (12 sections)</span>
              <span>├── chain-of-thought (28 sections)</span>
              <span>└── retrieval-augmented-generation (41 sections)</span>
            </div>
          </div>
        </div>

        {/* Prompt */}
        <div className="mt-auto flex items-center gap-2 pt-4">
          <span className="text-[#4ADE80]">agent@machine</span>
          <span className="text-white">~</span>
          <span className="text-[#a1a1aa]">$</span>
          <span className="w-2 h-4 bg-white animate-pulse"></span>
        </div>
      </div>
    </div>
  );
}
