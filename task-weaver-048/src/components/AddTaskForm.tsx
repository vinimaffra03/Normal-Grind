import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Plus, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AddTaskFormProps {
  onAdd: (title: string, description?: string) => void;
}

export function AddTaskForm({ onAdd }: AddTaskFormProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd(title, description);
      setTitle('');
      setDescription('');
      setIsExpanded(false);
    }
  };

  const handleCancel = () => {
    setTitle('');
    setDescription('');
    setIsExpanded(false);
  };

  if (!isExpanded) {
    return (
      <button
        onClick={() => setIsExpanded(true)}
        className="w-full p-4 border border-dashed border-border hover:border-foreground transition-colors flex items-center justify-center gap-2 text-muted-foreground hover:text-foreground"
      >
        <Plus className="h-4 w-4" />
        <span className="text-sm">Add task</span>
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="p-4 border border-foreground bg-background">
      <div className="space-y-3">
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          className="text-sm border-0 px-0 focus-visible:ring-0"
          autoFocus
        />
        <Textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Notes"
          rows={2}
          className="resize-none text-sm border-0 px-0 focus-visible:ring-0"
        />
        <div className="flex gap-2 justify-end pt-2 border-t border-border">
          <Button type="button" variant="ghost" size="sm" onClick={handleCancel} className="h-7 text-xs">
            <X className="h-3 w-3 mr-1" />
            Cancel
          </Button>
          <Button 
            type="submit" 
            size="sm" 
            disabled={!title.trim()}
            className={cn("h-7 text-xs", !title.trim() && "opacity-50")}
          >
            <Plus className="h-3 w-3 mr-1" />
            Add
          </Button>
        </div>
      </div>
    </form>
  );
}
