import { useState, useMemo } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useTasks } from '@/hooks/useTasks';
import { TaskItem } from './TaskItem';
import { AddTaskForm } from './AddTaskForm';
import { TaskFilter, FilterType } from './TaskFilter';
import { Button } from '@/components/ui/button';
import { LogOut, Loader2 } from 'lucide-react';

export function Dashboard() {
  const { user, signOut } = useAuth();
  const { tasks, loading, addTask, updateTask, deleteTask, toggleComplete } = useTasks();
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case 'pending':
        return tasks.filter((t) => !t.completed);
      case 'completed':
        return tasks.filter((t) => t.completed);
      default:
        return tasks;
    }
  }, [tasks, filter]);

  const counts = useMemo(() => ({
    all: tasks.length,
    pending: tasks.filter((t) => !t.completed).length,
    completed: tasks.filter((t) => t.completed).length,
  }), [tasks]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-sm font-medium text-foreground tracking-tight">tasks</h1>
          <div className="flex items-center gap-4">
            <span className="text-xs text-muted-foreground hidden sm:block">
              {user?.email}
            </span>
            <Button 
              variant="ghost" 
              size="icon"
              onClick={signOut}
              className="h-7 w-7 text-muted-foreground hover:text-foreground"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="mb-8">
          <p className="text-xs text-muted-foreground uppercase tracking-wide">
            {counts.pending} pending
          </p>
        </div>

        {/* Add Task */}
        <div className="mb-6">
          <AddTaskForm onAdd={addTask} />
        </div>

        {/* Filter */}
        {tasks.length > 0 && (
          <div className="mb-6">
            <TaskFilter 
              currentFilter={filter} 
              onFilterChange={setFilter}
              counts={counts}
            />
          </div>
        )}

        {/* Task List */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-4 w-4 animate-spin text-foreground" />
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">
              {filter === 'all' 
                ? 'No tasks' 
                : filter === 'pending'
                  ? 'No pending tasks'
                  : 'No completed tasks'
              }
            </p>
          </div>
        ) : (
          <div className="space-y-px">
            {filteredTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={toggleComplete}
                onUpdate={updateTask}
                onDelete={deleteTask}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
