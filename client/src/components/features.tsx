import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Layers, Box, Server, Share2, Lock } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Asynchronous & Event Driven",
    description: "All APIs of Node.js library are asynchronous, that is, non-blocking. It essentially means a Node.js based server never waits for an API to return data."
  },
  {
    icon: Layers,
    title: "Single Threaded but Highly Scalable",
    description: "Node.js uses a single threaded model with event looping. Event mechanism helps the server to respond in a non-blocking way."
  },
  {
    icon: Box,
    title: "NPM Ecosystem",
    description: "Node Package Manager (NPM) provides a massive ecosystem of open source libraries, making development faster and more efficient."
  },
  {
    icon: Server,
    title: "Backend for Frontend",
    description: "Ideal for building data-intensive real-time applications that run across distributed devices."
  },
  {
    icon: Share2,
    title: "No Buffering",
    description: "Node.js applications never buffer any data. These applications simply output the data in chunks."
  },
  {
    icon: Lock,
    title: "Security Focused",
    description: "Built-in security features and a permission model that allows secure access to system resources."
  }
];

export function Features() {
  return (
    <section className="py-24 bg-secondary/20">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Node.js?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            The runtime of choice for high-performance, scalable network applications.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-colors group h-full">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}