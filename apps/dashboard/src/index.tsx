import { useAuth, useBuffetRouter, useSharedState } from "@buffet/core"
import type { SharedStateMap } from "@buffet/shared-types"
import { TrendingUp, Users, DollarSign, ShoppingCart, ArrowUp, ArrowDown, ArrowRight } from "lucide-react"
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./card"

/*
 * The dashboard remote. Built and deployed on its own (see build.mjs) and
 * loaded by the host at runtime. useAuth comes from the host's @buffet/core
 * through the share scope, so this is the same signed-in user the host sees.
 */

const salesData = [
  { month: "Jan", sales: 4200, revenue: 12400 },
  { month: "Feb", sales: 3800, revenue: 11200 },
  { month: "Mar", sales: 5100, revenue: 15300 },
  { month: "Apr", sales: 4600, revenue: 13800 },
  { month: "May", sales: 6200, revenue: 18600 },
  { month: "Jun", sales: 7100, revenue: 21300 },
]

const stats = [
  {
    title: "Total Revenue",
    value: "$92,600",
    change: "+12.5%",
    trend: "up",
    icon: DollarSign,
  },
  {
    title: "Active Users",
    value: "2,847",
    change: "+8.2%",
    trend: "up",
    icon: Users,
  },
  {
    title: "Total Orders",
    value: "1,234",
    change: "-3.1%",
    trend: "down",
    icon: ShoppingCart,
  },
  {
    title: "Conversion Rate",
    value: "3.24%",
    change: "+0.8%",
    trend: "up",
    icon: TrendingUp,
  },
]

export default function Dashboard() {
  const { user } = useAuth()

  return (
    <>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back{user ? `, ${user.name}` : ""}! Here's your business overview.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                <Icon className="w-4 h-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="flex items-center gap-1 text-sm mt-1">
                  {stat.trend === "up" ? (
                    <ArrowUp className="w-4 h-4 text-green-500" />
                  ) : (
                    <ArrowDown className="w-4 h-4 text-red-500" />
                  )}
                  <span className={stat.trend === "up" ? "text-green-500" : "text-red-500"}>{stat.change}</span>
                  <span className="text-muted-foreground">from last month</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Charts */}
      <div className="grid gap-6 md:grid-cols-2 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Sales Overview</CardTitle>
            <CardDescription>Monthly sales performance</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="sales" fill="var(--primary)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
            <CardDescription>Monthly revenue growth</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="var(--primary)"
                  strokeWidth={2}
                  dot={{ fill: "var(--primary)", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <CartSummary />

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest transactions and updates</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { user: "John Doe", action: "placed an order", amount: "$124.00", time: "2 minutes ago" },
              { user: "Jane Smith", action: "signed up", amount: null, time: "15 minutes ago" },
              { user: "Bob Johnson", action: "placed an order", amount: "$89.50", time: "1 hour ago" },
              { user: "Alice Williams", action: "left a review", amount: null, time: "2 hours ago" },
              { user: "Charlie Brown", action: "placed an order", amount: "$256.00", time: "3 hours ago" },
            ].map((activity, i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="font-semibold text-sm">{activity.user.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="font-medium">
                      {activity.user} <span className="text-muted-foreground font-normal">{activity.action}</span>
                    </p>
                    <p className="text-sm text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
                {activity.amount && <span className="font-semibold">{activity.amount}</span>}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </>
  )
}

/*
 * The cart belongs to the Shop, which lives in the host. The dashboard only
 * reads it from shared state: the same store, because @buffet/core comes from
 * the host through the share scope. It navigates with the host's router, so
 * the in-memory cart survives the trip.
 */
function CartSummary() {
  const [cart] = useSharedState<SharedStateMap["cart"]>("cart")
  const router = useBuffetRouter()
  const items = cart ?? []
  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" })

  return (
    <Card className="mb-8">
      <CardHeader className="flex-row items-start justify-between">
        <div className="grid gap-2">
          <CardTitle>Your cart</CardTitle>
          <CardDescription>Shared with the Shop: it adds items, the dashboard reads them.</CardDescription>
        </div>
        <ShoppingCart className="w-4 h-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        {count === 0 ? (
          <p className="text-sm text-muted-foreground">Your cart is empty.</p>
        ) : (
          <div className="space-y-2">
            {items.map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-4 text-sm">
                <span>
                  {item.name} <span className="text-muted-foreground">× {item.quantity}</span>
                </span>
                <span className="tabular-nums">{money(item.price * item.quantity)}</span>
              </div>
            ))}
            <div className="flex items-center justify-between gap-4 border-t pt-2 text-sm font-semibold">
              <span>
                {count} {count === 1 ? "item" : "items"}
              </span>
              <span className="tabular-nums">{money(total)}</span>
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={() => router.push("/shop")}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          {count === 0 ? "Browse the shop" : "Go to the shop"}
          <ArrowRight className="w-4 h-4" />
        </button>
      </CardContent>
    </Card>
  )
}
