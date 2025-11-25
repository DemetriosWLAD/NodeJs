import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Features } from "@/components/features";
import { Community } from "@/components/community";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Community />
      </main>
      
      <footer className="py-12 border-t border-border bg-secondary/5">
        <div className="container mx-auto px-6 text-center text-muted-foreground text-sm">
          <p className="mb-4">
            Node.js is a trademark of Joyent, Inc. and is used with its permission.
          </p>
          <p>
            © {new Date().getFullYear()} Node.js Foundation. All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}