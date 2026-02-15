import { LoginButton } from './LoginButton';
import { Activity, Moon, Bell, Dumbbell } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function AuthGate() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative">
      <div className="fixed inset-0 bg-pattern pointer-events-none" />
      
      <Card className="w-full max-w-md relative shadow-soft">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="h-20 w-20 rounded-2xl bg-primary/10 flex items-center justify-center">
              <Dumbbell className="h-10 w-10 text-primary" />
            </div>
          </div>
          <div>
            <CardTitle className="text-2xl">Welcome to FitTrack</CardTitle>
            <CardDescription className="mt-2">
              Track your workouts, monitor your sleep, and set fitness alarms
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-3">
            <div className="flex items-center gap-3 text-sm">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Activity className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium">Activity Tracking</p>
                <p className="text-muted-foreground text-xs">
                  Log walking, games, cricket, and more
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Moon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium">Sleep Monitoring</p>
                <p className="text-muted-foreground text-xs">
                  Track your sleep patterns and duration
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Bell className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium">Smart Alarms</p>
                <p className="text-muted-foreground text-xs">
                  Set reminders for your fitness routine
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <LoginButton />
          </div>

          <p className="text-xs text-center text-muted-foreground">
            Login to start tracking your fitness journey
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
