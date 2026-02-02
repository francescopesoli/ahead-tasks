'use client';

import { Button, Card, Input, Badge, Checkbox, Progress } from '@ahead-ui/components';

const tasks = [
  { id: 1, title: 'Review project proposal', priority: 'high', completed: false, dueTime: '2h' },
  { id: 2, title: 'Send weekly report', priority: 'medium', completed: false, dueTime: '4h' },
  { id: 3, title: 'Update documentation', priority: 'low', completed: true, dueTime: 'Done' },
  { id: 4, title: 'Team standup meeting', priority: 'high', completed: false, dueTime: '30m' },
];

const priorityColors = {
  high: 'error',
  medium: 'warning',
  low: 'success',
} as const;

export default function Home() {
  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="border-b border-border bg-bg-elevated">
        <div className="mx-auto max-w-4xl px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold text-fg">Ahead Tasks</h1>
              <p className="text-sm text-fg-muted">Predictive Task Interface</p>
            </div>
            <Button variant="primary" size="sm">
              + New Task
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-4 py-8">
        {/* Search */}
        <div className="mb-8">
          <Input
            placeholder="Search tasks or ask AI for suggestions..."
            className="w-full"
          />
        </div>

        {/* Stats */}
        <div className="mb-8 grid grid-cols-3 gap-4">
          <Card className="p-4">
            <p className="text-sm text-fg-muted">Today&apos;s Tasks</p>
            <p className="text-2xl font-bold text-fg">4</p>
            <Progress value={25} className="mt-2" />
          </Card>
          <Card className="p-4">
            <p className="text-sm text-fg-muted">Completed</p>
            <p className="text-2xl font-bold text-success">1</p>
            <Progress value={25} variant="success" className="mt-2" />
          </Card>
          <Card className="p-4">
            <p className="text-sm text-fg-muted">Focus Time</p>
            <p className="text-2xl font-bold text-primary">2.5h</p>
            <Progress value={60} variant="primary" className="mt-2" />
          </Card>
        </div>

        {/* AI Suggestion */}
        <Card className="mb-8 border-primary/20 bg-primary/5 p-4">
          <div className="flex items-start gap-3">
            <div className="rounded-full bg-primary/10 p-2">
              <span className="text-lg">🧠</span>
            </div>
            <div>
              <p className="font-medium text-fg">AI Suggestion</p>
              <p className="text-sm text-fg-muted">
                Based on your energy patterns, now is a good time to tackle
                &quot;Review project proposal&quot; - you typically perform best on complex tasks in the morning.
              </p>
              <div className="mt-2 flex gap-2">
                <Button size="sm" variant="primary">Start Now</Button>
                <Button size="sm" variant="ghost">Later</Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Task List */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-fg">Today&apos;s Tasks</h2>
          {tasks.map((task) => (
            <Card key={task.id} className="p-4">
              <div className="flex items-center gap-4">
                <Checkbox defaultChecked={task.completed} />
                <div className="flex-1">
                  <p className={`font-medium ${task.completed ? 'text-fg-muted line-through' : 'text-fg'}`}>
                    {task.title}
                  </p>
                </div>
                <Badge variant={priorityColors[task.priority]}>
                  {task.priority}
                </Badge>
                <span className="text-sm text-fg-muted">{task.dueTime}</span>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
