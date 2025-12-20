import { useState } from "react";
import { Link } from "wouter";
import logo from "@assets/ContractorMax_CRM_1766254493656.png";

export function Navbar() {
  return (
    <nav className="border-b border-border bg-card/80 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src={logo} alt="ContractorMax Logo" className="h-10 w-10 object-contain" />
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
