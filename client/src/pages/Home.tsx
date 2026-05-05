import { Github, Database, FileJson, Cpu, Search, ArrowRight, Terminal, Check } from "lucide-react";
import { ArchitectureDiagram } from "../components/ArchitectureDiagram";
import { CliMockup } from "../components/CliMockup";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#ededed] font-sans selection:bg-[#ededed] selection:text-[#0a0a0a] flex flex-col items-center">
      
      {/* Header */}
      <header className="w-full border-b border-[#222] flex justify-center sticky top-0 bg-[#0a0a0a]/90 backdrop-blur-md z-50">
        <div className="w-full max-w-[1200px] h-14 px-6 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2 text-white font-semibold tracking-tight">
              <div className="w-5 h-5 bg-white text-black flex items-center justify-center rounded-[2px] font-bold text-xs">
                KC
              </div>
              <span className="text-[15px]">King Context</span>
            </div>
            
            <nav className="hidden md:flex items-center gap-6 text-[13px] text-[#a1a1aa] font-medium">
              <a href="#why" className="hover:text-white transition-colors">Why</a>
              <a href="#how-it-works" className="hover:text-white transition-colors">How it works</a>
              <a href="#benchmarks" className="hover:text-white transition-colors">Benchmarks</a>
              <a href="#quick-start" className="hover:text-white transition-colors">Quick Start</a>
            </nav>
          </div>
          
          <div className="flex items-center gap-6 text-[13px] font-medium">
            <a href="https://github.com/deandevz/king-context" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[#a1a1aa] hover:text-white transition-colors">
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content Constrained Wrapper */}
      <main className="w-full max-w-[1200px] border-x border-[#222] flex-1 flex flex-col bg-[#0a0a0a]">
        
        {/* Hero Section */}
        <section className="flex flex-col md:flex-row border-b border-[#222] min-h-[500px]">
          {/* Left: Copy */}
          <div className="flex-1 p-8 md:p-12 lg:p-16 flex flex-col justify-center border-b md:border-b-0 md:border-r border-[#222]">
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <span className="px-2 py-1 rounded bg-[#111] text-[#ededed] border border-[#222] text-[10px] font-mono uppercase tracking-wider">Node / Python</span>
              <span className="px-2 py-1 rounded bg-[#111] text-[#ededed] border border-[#222] text-[10px] font-mono uppercase tracking-wider">MIT License</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-[56px] font-medium tracking-tight leading-[1.05] mb-6 text-white text-balance">
              A knowledge retrieval layer for AI agents.
            </h1>
            <p className="text-[15px] text-[#a1a1aa] mb-10 leading-relaxed max-w-md">
              Feed it any corpus — vendor documentation, open-web research, internal notes — and it hands the agent back exactly the slice it needs, when it needs it. <strong className="text-white font-medium">Local first. Token efficient. Open source.</strong>
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a href="#quick-start" className="bg-white text-black px-6 py-2.5 text-[14px] font-medium hover:bg-[#e5e5e5] transition-colors w-full sm:w-auto rounded-[2px] flex items-center justify-center gap-2">
                Quick Start
              </a>
              <a href="https://github.com/deandevz/king-context" target="_blank" rel="noreferrer" className="border border-[#333] bg-transparent text-white px-6 py-2.5 text-[14px] font-medium hover:bg-[#111] transition-colors w-full sm:w-auto rounded-[2px] flex items-center justify-center gap-2">
                <Github className="w-4 h-4" /> View on GitHub
              </a>
            </div>
          </div>
          
          {/* Right: Visual */}
          <div className="flex-1 bg-[#050505] relative overflow-hidden flex items-center justify-center p-8 group">
             {/* Decorative grid background */}
             <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
             
             <div className="relative z-10 w-full max-w-sm border border-[#222] bg-[#0a0a0a] rounded-[2px] shadow-2xl p-6 font-mono text-[13px] leading-relaxed">
               <div className="text-[#a1a1aa] mb-4 text-xs uppercase tracking-wider flex items-center gap-2">
                 <Database className="w-3 h-3"/> Progressive Disclosure
               </div>
               
               <div className="bg-[#111] border border-[#222] p-3 rounded-[2px] mb-3 flex items-center justify-between">
                 <span className="text-white">Raw Docs / Web</span>
                 <span className="text-[#a1a1aa] text-xs">15k+ tokens</span>
               </div>
               
               <div className="flex justify-center my-2 text-[#a1a1aa]">
                 <ArrowRight className="w-4 h-4 rotate-90" />
               </div>
               
               <div className="bg-white text-black font-semibold p-3 rounded-[2px] mb-3 text-center flex items-center justify-center gap-2">
                 <Search className="w-4 h-4" /> Structured Metadata
               </div>
               
               <div className="flex justify-center my-2 text-[#a1a1aa]">
                 <ArrowRight className="w-4 h-4 rotate-90" />
               </div>
               
               <div className="bg-[#111] border border-[#222] border-l-2 border-l-[#10b981] p-3 rounded-[2px] flex items-center justify-between text-[#10b981]">
                 <span>Exact Chunk</span>
                 <span className="text-[#a1a1aa] text-xs">~400 tokens</span>
               </div>
             </div>
          </div>
        </section>

        {/* Why / Problem */}
        <section id="why" className="border-b border-[#222]">
          <div className="p-8 md:p-12 border-b border-[#222] flex flex-col justify-center">
            <h2 className="text-[13px] text-[#a1a1aa] mb-2 uppercase tracking-wider font-medium">The Problem</h2>
            <h3 className="text-2xl text-white font-medium mb-4">Why King Context?</h3>
            <p className="text-[15px] text-[#a1a1aa] max-w-3xl leading-relaxed">
              Agents write better code when they have the right context. The hard part is figuring out what "right" means without dumping the kitchen sink. Cloud retrieval tools send chunks based on semantic similarity — paying the token bill whether it's needed or not. King Context uses progressive disclosure.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            <div className="p-8 border-b md:border-b-0 lg:border-r border-[#222] hover:bg-[#111] transition-colors">
              <div className="w-8 h-8 flex items-center justify-center mb-6 bg-[#111] border border-[#222] rounded-[2px] text-white"><FileJson className="w-4 h-4" /></div>
              <h4 className="text-[15px] text-white font-medium mb-3">Scrape Docs</h4>
              <p className="text-[13px] text-[#a1a1aa] leading-relaxed">
                Point <code>king-scrape</code> at a docs site. It discovers pages, chunks the content, and enriches each chunk with structured metadata via an LLM.
              </p>
            </div>
            
            <div className="p-8 border-b md:border-b-0 lg:border-r border-[#222] hover:bg-[#111] transition-colors">
              <div className="w-8 h-8 flex items-center justify-center mb-6 bg-[#111] border border-[#222] rounded-[2px] text-white"><Search className="w-4 h-4" /></div>
              <h4 className="text-[15px] text-white font-medium mb-3">Research Web</h4>
              <p className="text-[13px] text-[#a1a1aa] leading-relaxed">
                Give <code>king-research</code> a topic. It generates search queries, pulls sources from the open web, chunks and enriches them exactly like docs.
              </p>
            </div>
            
            <div className="p-8 border-b md:border-b-0 lg:border-r border-[#222] hover:bg-[#111] transition-colors">
              <div className="w-8 h-8 flex items-center justify-center mb-6 bg-[#111] border border-[#222] rounded-[2px] text-white"><Database className="w-4 h-4" /></div>
              <h4 className="text-[15px] text-white font-medium mb-3">Local Indexing</h4>
              <p className="text-[13px] text-[#a1a1aa] leading-relaxed">
                Turns the enriched JSON into a flat file structure with reverse indexes. Separate stores for docs and research, but same retrieval surface.
              </p>
            </div>
            
            <div className="p-8 hover:bg-[#111] transition-colors">
              <div className="w-8 h-8 flex items-center justify-center mb-6 bg-[#111] border border-[#222] rounded-[2px] text-white"><Cpu className="w-4 h-4" /></div>
              <h4 className="text-[15px] text-white font-medium mb-3">Agent Interface</h4>
              <p className="text-[13px] text-[#a1a1aa] leading-relaxed">
                Agents search metadata first, preview before reading, and only pull full content when needed. Sub-millisecond reads via local query cache.
              </p>
            </div>
          </div>
        </section>

        {/* Benchmarks Section */}
        <section id="benchmarks" className="p-8 md:p-12 border-b border-[#222]">
           <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
             <div>
               <h2 className="text-[13px] text-[#a1a1aa] mb-2 uppercase tracking-wider font-medium">Benchmarks</h2>
               <h3 className="text-2xl text-white font-medium">Beating the status quo</h3>
             </div>
             <div className="px-4 py-3 bg-[#111] border border-[#222] rounded-[2px] max-w-sm hidden md:block">
                <p className="text-[12px] text-[#a1a1aa] italic">"Progressive disclosure gives the agent checkpoints to backtrack and try another angle without burning budget."</p>
             </div>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
             <div className="flex gap-4">
               <div className="mt-1 text-white"><ArrowRight className="w-4 h-4" /></div>
               <div>
                 <p className="text-[14px] text-white font-medium mb-1">3.2x Less Tokens</p>
                 <p className="text-[13px] text-[#a1a1aa] leading-relaxed">Average tokens per query is just 968 vs 3,125 compared to leading vector-based tools. A fraction of the context window.</p>
               </div>
             </div>
             
             <div className="flex gap-4">
               <div className="mt-1 text-white"><ArrowRight className="w-4 h-4" /></div>
               <div>
                 <p className="text-[14px] text-white font-medium mb-1">170x Faster Lookups</p>
                 <p className="text-[13px] text-[#a1a1aa] leading-relaxed">Metadata hits return in ~1.15ms vs 200-500ms. Local caching means repeat queries respond instantly.</p>
               </div>
             </div>
             
             <div className="flex gap-4">
               <div className="mt-1 text-white"><ArrowRight className="w-4 h-4" /></div>
               <div>
                 <p className="text-[14px] text-white font-medium mb-1">Zero Hallucinations</p>
                 <p className="text-[13px] text-[#a1a1aa] leading-relaxed">When the answer isn't there, King Context explicitly says so. Semantic similarity tools often return unrelated chunks just because they match closely.</p>
               </div>
             </div>
             
             <div className="flex gap-4">
               <div className="mt-1 text-white"><ArrowRight className="w-4 h-4" /></div>
               <div>
                 <p className="text-[14px] text-white font-medium mb-1">Self-Correction</p>
                 <p className="text-[13px] text-[#a1a1aa] leading-relaxed">Agents can search, grep, preview, and read in steps. If the first search misses, they can try another angle without pulling 15k tokens.</p>
               </div>
             </div>
           </div>
        </section>

        {/* Case Studies */}
        <section id="cases" className="flex flex-col lg:flex-row border-b border-[#222]">
           {/* Left Cases Descriptions */}
           <div className="lg:w-[400px] flex flex-col border-b lg:border-b-0 lg:border-r border-[#222] bg-[#050505]">
              {/* Case 1 */}
              <div className="p-8 md:p-12 border-b border-[#222]">
                 <div className="text-[10px] font-mono text-white uppercase tracking-wider mb-4 border border-[#333] bg-[#111] px-2 py-1 inline-block rounded-[2px]">Case Study 1</div>
                 <h2 className="text-xl text-white font-medium mb-2">First-shot code</h2>
                 <p className="text-[13px] text-[#a1a1aa] mb-4">MiniMax TTS API</p>
                 <p className="text-[14px] text-[#a1a1aa] leading-relaxed">
                   Agent reads a vendor API reference through <code>kctx</code> and writes working code on the first run. 5 lookups, ~2,800 tokens of docs consumed, zero adjustments needed.
                 </p>
                 
                 <div className="grid grid-cols-3 gap-4 mt-6 border-t border-[#222] pt-6">
                    <div><div className="text-lg text-white font-medium">5</div><div className="text-[11px] text-[#a1a1aa]">Lookups</div></div>
                    <div><div className="text-lg text-white font-medium">2.8k</div><div className="text-[11px] text-[#a1a1aa]">Tokens</div></div>
                    <div><div className="text-lg text-white font-medium">1st</div><div className="text-[11px] text-[#a1a1aa]">Run Success</div></div>
                 </div>
              </div>
              
              {/* Case 2 */}
              <div className="p-8 md:p-12">
                 <div className="text-[10px] font-mono text-white uppercase tracking-wider mb-4 border border-[#333] bg-[#111] px-2 py-1 inline-block rounded-[2px]">Case Study 2</div>
                 <h2 className="text-xl text-white font-medium mb-2">Research Synthesis</h2>
                 <p className="text-[13px] text-[#a1a1aa] mb-4">Prompt Engineering Sweep</p>
                 <p className="text-[14px] text-[#a1a1aa] leading-relaxed">
                   Agent queries a 172-source corpus on prompt engineering and composes a production-grade prompt, cross-referencing sources. Full conversation fits in ~4% of context window.
                 </p>
                 
                 <div className="grid grid-cols-3 gap-4 mt-6 border-t border-[#222] pt-6">
                    <div><div className="text-lg text-white font-medium">172</div><div className="text-[11px] text-[#a1a1aa]">Sources</div></div>
                    <div><div className="text-lg text-white font-medium">4%</div><div className="text-[11px] text-[#a1a1aa]">Context Used</div></div>
                    <div><div className="text-lg text-white font-medium text-center">Cached</div><div className="text-[11px] text-[#a1a1aa] text-center">Learned Paths</div></div>
                 </div>
              </div>
           </div>
           
           {/* Right: Architecture Diagram visual representation */}
           <div id="how-it-works" className="lg:flex-1 p-8 md:p-12 bg-[#0a0a0a] flex flex-col justify-center items-center relative overflow-hidden">
              <div className="absolute inset-0 bg-white/5 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent opacity-50 blur-xl"></div>
              <ArchitectureDiagram />
           </div>
        </section>

        {/* Quick Start Terminal */}
        <section id="quick-start" className="p-8 md:p-12 flex flex-col items-center border-b border-[#222]">
           <div className="text-center mb-10">
             <h2 className="text-2xl text-white font-medium mb-3">Quick Start</h2>
             <p className="text-[14px] text-[#a1a1aa]">One command to install into any project.</p>
           </div>

           <div className="w-full max-w-2xl border border-[#222] bg-[#0a0a0a] rounded-[2px] shadow-2xl overflow-hidden font-mono text-[13px]">
              <div className="flex border-b border-[#222] bg-[#111]">
                 <div className="px-4 py-2 border-r border-[#222] text-white bg-[#0a0a0a] flex items-center gap-2">
                   <Terminal className="w-3 h-3" /> Terminal
                 </div>
              </div>
              <div className="p-6 text-[#a1a1aa] leading-loose">
                 <div><span className="text-[#333]"># Creates .king-context/ with env, CLI tools, and config</span></div>
                 <div className="text-white mb-6">$ npx @king-context/cli init</div>
                 
                 <div><span className="text-[#333]"># Add your keys for scraping/research</span></div>
                 <div className="text-white mb-6">$ cp .king-context/.env.example .env</div>
                 
                 <div><span className="text-[#333]"># Scrape a documentation site</span></div>
                 <div className="text-white mb-6">$ .king-context/bin/king-scrape https://docs.stripe.com --name stripe</div>
                 
                 <div><span className="text-[#333]"># Index the results for the agent</span></div>
                 <div className="text-white mb-6">$ .king-context/bin/kctx index .king-context/data/stripe.json</div>
                 
                 <div className="opacity-80 mt-6 pt-4 border-t border-[#222]">
                   <div className="text-[#10b981]">[✓] Indexed 420 sections into .king-context/docs/stripe</div>
                   <div>[i] Agent can now run: kctx search "authentication" --doc stripe</div>
                 </div>
              </div>
           </div>
           
           <div className="mt-12 w-full flex justify-center">
             <CliMockup />
           </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="w-full max-w-[1200px] border-x border-[#222] h-20 px-8 flex items-center justify-between text-[12px] text-[#a1a1aa] bg-[#0a0a0a]">
        <div>
          © 2026 King Context. Knowledge retrieval layer for AI agents.
        </div>
        <div className="flex items-center gap-6 font-medium">
          <a href="https://github.com/deandevz/king-context" className="hover:text-white transition-colors uppercase tracking-wider">GitHub</a>
          <span className="uppercase tracking-wider">MIT License</span>
        </div>
      </footer>
      
    </div>
  );
}
