import { motion } from "framer-motion";
import { ArrowRight, Terminal, Cpu, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import generatedImage from "@assets/generated_images/abstract_dark_green_network_nodes_for_node.js_theme.png";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={generatedImage} 
          alt="Node.js Network" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/50 to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            v20.11.0 (LTS) Available
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight mb-6">
            Build scalable <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-300 glow-text">network apps</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
            Node.js® is an open-source, cross-platform JavaScript runtime environment designed for building fast, scalable network applications.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-8 text-base">
              Download Now
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-8 text-base bg-background/50 backdrop-blur border-primary/20 hover:bg-primary/10 hover:text-primary">
              Read Documentation
            </Button>
          </div>
          
          <div className="mt-12 flex items-center gap-8 text-muted-foreground">
            <div className="flex items-center gap-2">
              <Terminal className="w-5 h-5" />
              <span className="text-sm font-mono">V8 Engine</span>
            </div>
            <div className="flex items-center gap-2">
              <Cpu className="w-5 h-5" />
              <span className="text-sm font-mono">Single Threaded</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5" />
              <span className="text-sm font-mono">Cross Platform</span>
            </div>
          </div>
        </motion.div>

        {/* Code Showcase */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="hidden lg:block"
        >
          <div className="relative rounded-xl overflow-hidden border border-border/50 bg-card/50 backdrop-blur-xl shadow-2xl glow-box">
            <div className="flex items-center gap-2 px-4 py-3 bg-card border-b border-border/50">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
              </div>
              <span className="ml-4 text-xs text-muted-foreground font-mono">server.js</span>
            </div>
            <div className="p-6 font-mono text-sm leading-relaxed overflow-x-auto">
              <div className="mb-4">
                <span className="text-purple-400">import</span>{' '}
                <span className="text-foreground">{'{'} createServer {'}'}</span>{' '}
                <span className="text-purple-400">from</span>{' '}
                <span className="text-green-400">'node:http'</span>;
              </div>

              <div className="mb-4">
                <span className="text-purple-400">const</span>{' '}
                <span className="text-blue-400">server</span>{' '}
                ={' '}
                <span className="text-yellow-300">createServer</span>
                ((<span className="text-orange-300">req</span>,{' '}
                <span className="text-orange-300">res</span>) ={'>'} {'{'}
                <div className="pl-4">
                  <span className="text-orange-300">res</span>.
                  <span className="text-yellow-300">writeHead</span>
                  (<span className="text-blue-400">200</span>, {'{'} <span className="text-green-400">'Content-Type'</span>: <span className="text-green-400">'text/plain'</span> {'}'});
                </div>
                <div className="pl-4">
                  <span className="text-orange-300">res</span>.
                  <span className="text-yellow-300">end</span>
                  (<span className="text-green-400">'Hello World!\n'</span>);
                </div>
                {'}'});
              </div>

              <div className="mb-4">
                <span className="text-purple-400">const</span>{' '}
                <span className="text-blue-400">PORT</span> = <span className="text-blue-400">3000</span>;
              </div>

              <div>
                <span className="text-blue-400">server</span>.
                <span className="text-yellow-300">listen</span>
                (<span className="text-blue-400">PORT</span>, () ={'>'} {'{'}
                <div className="pl-4">
                  <span className="text-yellow-300">console</span>.
                  <span className="text-yellow-300">log</span>
                  (<span className="text-green-400">`Server running at http://localhost:${'{'}PORT{'}'}`</span>);
                </div>
                {'}'});
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}