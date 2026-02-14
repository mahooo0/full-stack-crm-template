"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@workspace/ui/components/card"
import { Separator } from "@workspace/ui/components/separator"
import { ChartWidget } from "@workspace/widgets/components/chart-widget"
import { StatCard } from "@workspace/widgets/components/stat-card"
import { TableWidget } from "@workspace/widgets/components/table-widget"

function Section({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold">{title}</h2>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      <div className="rounded-lg border p-6">{children}</div>
    </div>
  )
}

const revenueData = [
  { name: "Jan", value: 4000 },
  { name: "Feb", value: 3200 },
  { name: "Mar", value: 5100 },
  { name: "Apr", value: 4800 },
  { name: "May", value: 6200 },
  { name: "Jun", value: 5500 },
  { name: "Jul", value: 7100 },
]

const usersData = [
  { name: "Mon", value: 45 },
  { name: "Tue", value: 62 },
  { name: "Wed", value: 38 },
  { name: "Thu", value: 71 },
  { name: "Fri", value: 55 },
  { name: "Sat", value: 28 },
  { name: "Sun", value: 32 },
]

const ordersData = [
  { name: "Week 1", value: 120 },
  { name: "Week 2", value: 145 },
  { name: "Week 3", value: 132 },
  { name: "Week 4", value: 168 },
]

const recentUsers = [
  { id: "1", name: "Alice Johnson", email: "alice@example.com", role: "Admin", status: "Active" },
  { id: "2", name: "Bob Smith", email: "bob@example.com", role: "Manager", status: "Active" },
  { id: "3", name: "Charlie Brown", email: "charlie@example.com", role: "Developer", status: "Inactive" },
  { id: "4", name: "Diana Prince", email: "diana@example.com", role: "Designer", status: "Active" },
  { id: "5", name: "Edward Norton", email: "edward@example.com", role: "Developer", status: "Active" },
]

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 p-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Dashboard Widgets</h1>
        <p className="text-muted-foreground">
          Stat cards, charts, and table widgets from the @workspace/widgets
          package.
        </p>
      </div>

      <Separator />

      {/* Stat Cards */}
      <Section
        title="Stat Cards"
        description="Animated number counters with trend indicators and color-coded icons."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="p-4">
              <StatCard
                title="Total Users"
                value={1284}
                change={12.5}
                changeLabel="from last month"
                icon="users"
                color="blue"
              />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <StatCard
                title="Active Roles"
                value={8}
                change={2}
                changeLabel="new this month"
                icon="shield"
                color="green"
              />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <StatCard
                title="Revenue"
                value={45200}
                change={-3.2}
                changeLabel="from last month"
                icon="activity"
                color="orange"
                prefix="$"
              />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <StatCard
                title="Documents"
                value={342}
                change={8.1}
                changeLabel="from last month"
                icon="file-text"
                color="purple"
              />
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* Chart Widgets */}
      <Section
        title="Chart Widgets"
        description="Line, bar, and area charts powered by Recharts."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">
                Revenue (Line Chart)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[200px]">
                <ChartWidget
                  data={revenueData}
                  chartType="line"
                  color="#6366f1"
                />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">
                Active Users (Bar Chart)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[200px]">
                <ChartWidget
                  data={usersData}
                  chartType="bar"
                  color="#10b981"
                />
              </div>
            </CardContent>
          </Card>
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle className="text-sm font-medium">
                Orders (Area Chart)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[200px]">
                <ChartWidget
                  data={ordersData}
                  chartType="area"
                  color="#f59e0b"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* Table Widget */}
      <Section
        title="Table Widget"
        description="Lightweight table widget for dashboard summaries."
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Recent Users</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <TableWidget
              data={recentUsers}
              columns={[
                { key: "name", header: "Name" },
                { key: "email", header: "Email" },
                { key: "role", header: "Role" },
                {
                  key: "status",
                  header: "Status",
                  render: (value) => (
                    <span
                      className={
                        value === "Active"
                          ? "text-green-600"
                          : "text-muted-foreground"
                      }
                    >
                      {String(value)}
                    </span>
                  ),
                },
              ]}
              maxRows={5}
            />
          </CardContent>
        </Card>
      </Section>
    </div>
  )
}
