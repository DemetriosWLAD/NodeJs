import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Community() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 -skew-y-3 transform origin-top-right z-0" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Join the active <br />
              <span className="text-primary">community</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Node.js has one of the largest open source communities in the world. Contribute to the core, publish packages, or just learn from others.
            </p>
            
            <div className="grid grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-4xl font-mono font-bold text-foreground mb-2">2M+</h3>
                <p className="text-sm text-muted-foreground uppercase tracking-wider">Packages</p>
              </div>
              <div>
                <h3 className="text-4xl font-mono font-bold text-foreground mb-2">95k+</h3>
                <p className="text-sm text-muted-foreground uppercase tracking-wider">Stars</p>
              </div>
              <div>
                <h3 className="text-4xl font-mono font-bold text-foreground mb-2">3k+</h3>
                <p className="text-sm text-muted-foreground uppercase tracking-wider">Contributors</p>
              </div>
              <div>
                <h3 className="text-4xl font-mono font-bold text-foreground mb-2">1B+</h3>
                <p className="text-sm text-muted-foreground uppercase tracking-wider">Downloads</p>
              </div>
            </div>

            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              Explore Community
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 mt-8">
                   <div className="bg-card border border-border p-4 rounded-xl shadow-lg">
                      <div className="flex items-center gap-3 mb-2">
                         <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500" />
                         <div className="font-medium">OpenJS</div>
                      </div>
                      <p className="text-xs text-muted-foreground">Foundation supporting the sustainable growth of JavaScript.</p>
                   </div>
                   <div className="bg-card border border-border p-4 rounded-xl shadow-lg">
                      <div className="flex items-center gap-3 mb-2">
                         <div className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-500 to-orange-500" />
                         <div className="font-medium">Certification</div>
                      </div>
                      <p className="text-xs text-muted-foreground">Get certified and prove your Node.js skills to the world.</p>
                   </div>
                </div>
                <div className="space-y-4">
                   <div className="bg-card border border-border p-4 rounded-xl shadow-lg">
                      <div className="flex items-center gap-3 mb-2">
                         <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-emerald-500" />
                         <div className="font-medium">Collab</div>
                      </div>
                      <p className="text-xs text-muted-foreground">Collaborate on projects and build the future of the web.</p>
                   </div>
                   <div className="bg-card border border-border p-4 rounded-xl shadow-lg">
                      <div className="flex items-center gap-3 mb-2">
                         <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500" />
                         <div className="font-medium">Events</div>
                      </div>
                      <p className="text-xs text-muted-foreground">Join meetups, conferences, and webinars globally.</p>
                   </div>
                </div>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}