import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/components/ui/tabs"

export function TabsDemo() {
  return (
    <div className="w-full max-w-md mx-auto p-4">
      <Tabs defaultValue="account">
        <TabsList>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="password">Password</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
        </TabsList>
        <TabsContent value="account">
          <div className="rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">
            Make changes to your account profile and display name here.
          </div>
        </TabsContent>
        <TabsContent value="password">
          <div className="rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">
            Update your password and enable two-factor authentication.
          </div>
        </TabsContent>
        <TabsContent value="billing">
          <div className="rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">
            Manage your subscription plan and payment methods.
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
