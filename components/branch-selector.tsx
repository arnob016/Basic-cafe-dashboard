'use client';

import { useCafeData } from '@/hooks/use-cafe-data';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MapPin, ChevronDown } from 'lucide-react';

export function BranchSelector() {
  const { selectedBranch, branches, setSelectedBranch } = useCafeData();
  const currentBranch = branches.find((b) => b.branchId === selectedBranch);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="outline" 
          className="gap-2 bg-card hover:bg-secondary/10 border-secondary/20"
        >
          <MapPin className="w-4 h-4 text-primary" />
          <span className="font-medium">{currentBranch?.branchName}</span>
          <ChevronDown className="w-4 h-4 opacity-60" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        {branches.map((branch) => (
          <DropdownMenuItem
            key={branch.branchId}
            onClick={() => setSelectedBranch(branch.branchId)}
            className={`cursor-pointer ${selectedBranch === branch.branchId ? 'bg-secondary/20' : ''}`}
          >
            <div className="flex flex-col gap-1 w-full">
              <span className="font-medium">{branch.branchName}</span>
              <span className="text-xs text-muted-foreground">{branch.location}</span>
            </div>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
