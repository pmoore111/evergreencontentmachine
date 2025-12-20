import { useState } from "react";
import { Link } from "wouter";
import { Hammer, Wrench, Zap, Thermometer, Construction, LayoutGrid, Calendar } from "lucide-react";

export function Navbar() {
  return (
    <nav className="border-b border-border bg-card/80 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-primary p-1.5 rounded-sm">
            <Construction className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-heading text-xl font-bold uppercase tracking-wider text-foreground">
            Evergreen Content Machine
          </span>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-sm text-muted-foreground hidden md:block">
            For Internal Use Only
          </div>
        </div>
      </div>
    </nav>
  );
}
