import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AuthCard } from "@/components/auth/auth-card"

/**
 * Demo component to verify shadcn/ui components are properly configured
 * This component showcases the customized authentication components
 */
export function ComponentDemo() {
  return (
    <div className="p-8 space-y-8">
      <h1 className="text-2xl font-bold">shadcn/ui Components Demo</h1>
      
      {/* Button variants demo */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Button Variants</h2>
        <div className="flex flex-wrap gap-4">
          <Button variant="default">Default Button</Button>
          <Button variant="auth" size="auth">Auth Button</Button>
          <Button variant="outline">Outline Button</Button>
          <Button variant="secondary">Secondary Button</Button>
          <Button variant="ghost">Ghost Button</Button>
          <Button variant="link">Link Button</Button>
        </div>
      </div>

      {/* Input demo */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Input Components</h2>
        <div className="space-y-4 max-w-md">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="Enter your email" />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" placeholder="Enter your password" />
          </div>
        </div>
      </div>

      {/* Card demo */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Card Component</h2>
        <Card>
          <CardHeader>
            <CardTitle>Authentication Card</CardTitle>
            <CardDescription>
              This card demonstrates the customized styling for authentication forms
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <Label htmlFor="demo-email">Email</Label>
                <Input id="demo-email" type="email" placeholder="demo@example.com" />
              </div>
              <div>
                <Label htmlFor="demo-password">Password</Label>
                <Input id="demo-password" type="password" placeholder="••••••••" />
              </div>
              <Button variant="auth" size="auth" className="w-full">
                Sign In
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AuthCard demo */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">AuthCard Component</h2>
        <AuthCard
          title="Welcome Back"
          description="Sign in to your account to continue"
          footer={
            <p className="text-sm text-muted-foreground">
              Don't have an account?{" "}
              <a href="#" className="text-primary hover:underline">
                Sign up
              </a>
            </p>
          }
        >
          <div className="space-y-4">
            <div>
              <Label htmlFor="auth-email">Email</Label>
              <Input id="auth-email" type="email" placeholder="demo@example.com" />
            </div>
            <div>
              <Label htmlFor="auth-password">Password</Label>
              <Input id="auth-password" type="password" placeholder="••••••••" />
            </div>
            <Button variant="auth" size="auth" className="w-full">
              Sign In
            </Button>
          </div>
        </AuthCard>
      </div>
    </div>
  )
}