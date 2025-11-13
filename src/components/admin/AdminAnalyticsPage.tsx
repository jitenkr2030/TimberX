"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  ShoppingCart, 
  DollarSign,
  Package,
  AlertTriangle,
  CheckCircle,
  Clock,
  Download,
  RefreshCw,
  Filter,
  Eye,
  Settings,
  Activity,
  MapPin,
  Star,
  TrendingDown,
  FileText,
  Calendar,
  Target
} from "lucide-react";

interface PlatformStats {
  totalUsers: number;
  totalSellers: number;
  totalBuyers: number;
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  monthlyGrowth: number;
  activeUsers: number;
}

interface SystemMetrics {
  serverUptime: string;
  responseTime: number;
  errorRate: number;
  activeConnections: number;
  databaseSize: string;
  storageUsed: string;
}

interface TopPerformers {
  topSellers: Array<{
    id: string;
    name: string;
    revenue: number;
    orders: number;
    rating: number;
  }>;
  topProducts: Array<{
    id: string;
    name: string;
    species: string;
    views: number;
    sales: number;
    revenue: number;
  }>;
}

interface AnalyticsData {
  revenueData: Array<{ month: string; revenue: number; orders: number }>;
  userGrowthData: Array<{ month: string; users: number; sellers: number }>;
  speciesData: Array<{ species: string; count: number; revenue: number }>;
  locationData: Array<{ state: string; users: number; orders: number }>;
}

const mockPlatformStats: PlatformStats = {
  totalUsers: 15420,
  totalSellers: 523,
  totalBuyers: 14897,
  totalProducts: 12450,
  totalOrders: 25680,
  totalRevenue: 45600000,
  monthlyGrowth: 18.5,
  activeUsers: 3420
};

const mockSystemMetrics: SystemMetrics = {
  serverUptime: "99.9%",
  responseTime: 145,
  errorRate: 0.2,
  activeConnections: 1247,
  databaseSize: "2.4 GB",
  storageUsed: "15.8 GB"
};

const mockTopPerformers: TopPerformers = {
  topSellers: [
    { id: "1", name: "Kumar Timber Yard", revenue: 4500000, orders: 342, rating: 4.8 },
    { id: "2", name: "Sharma Timber Suppliers", revenue: 3800000, orders: 298, rating: 4.6 },
    { id: "3", name: "South India Timber", revenue: 3200000, orders: 265, rating: 4.7 },
    { id: "4", name: "Himalayan Timber Supply", revenue: 2800000, orders: 234, rating: 4.5 },
    { id: "5", name: "Rajasthan Wood Crafts", revenue: 2400000, orders: 198, rating: 4.9 }
  ],
  topProducts: [
    { id: "1", name: "Premium Teak Wood Logs", species: "TEAK", views: 2540, sales: 89, revenue: 1400000 },
    { id: "2", name: "Sal Wood Planks", species: "SAL", views: 1890, sales: 76, revenue: 980000 },
    { id: "3", name: "Sheesham Wood Blocks", species: "SHEESHAM", views: 1650, sales: 65, revenue: 820000 },
    { id: "4", name: "Oak Wood Beams", species: "OAK", views: 1420, sales: 54, revenue: 750000 },
    { id: "5", name: "Mahogany Wood Sheets", species: "MAHOGANY", views: 1280, sales: 48, revenue: 680000 }
  ]
};

const mockAnalyticsData: AnalyticsData = {
  revenueData: [
    { month: "Jan", revenue: 3200000, orders: 1800 },
    { month: "Feb", revenue: 3800000, orders: 2100 },
    { month: "Mar", revenue: 4200000, orders: 2350 },
    { month: "Apr", revenue: 4800000, orders: 2650 },
    { month: "May", revenue: 5200000, orders: 2890 },
    { month: "Jun", revenue: 5800000, orders: 3200 }
  ],
  userGrowthData: [
    { month: "Jan", users: 12000, sellers: 420 },
    { month: "Feb", users: 12800, sellers: 445 },
    { month: "Mar", users: 13500, sellers: 468 },
    { month: "Apr", users: 14200, sellers: 485 },
    { month: "May", users: 14800, sellers: 502 },
    { month: "Jun", users: 15420, sellers: 523 }
  ],
  speciesData: [
    { species: "TEAK", count: 4500, revenue: 18000000 },
    { species: "SAL", count: 3200, revenue: 12000000 },
    { species: "SHEESHAM", count: 2100, revenue: 8500000 },
    { species: "OAK", count: 1500, revenue: 4200000 },
    { species: "PINE", count: 1150, revenue: 2900000 }
  ],
  locationData: [
    { state: "Maharashtra", users: 3200, orders: 5400 },
    { state: "Karnataka", users: 2800, orders: 4800 },
    { state: "Tamil Nadu", users: 2400, orders: 4200 },
    { state: "Gujarat", users: 2100, orders: 3800 },
    { state: "Rajasthan", users: 1800, orders: 3200 },
    { state: "Uttarakhand", users: 1500, orders: 2800 }
  ]
};

export default function AdminAnalyticsPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedPeriod, setSelectedPeriod] = useState("30d");

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-IN').format(num);
  };

  const getChangeColor = (change: number) => {
    return change >= 0 ? "text-green-600" : "text-red-600";
  };

  const getChangeIcon = (change: number) => {
    return change >= 0 ? TrendingUp : TrendingDown;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Analytics Dashboard</h1>
              <p className="text-gray-600">Platform performance and user insights</p>
            </div>
            <div className="flex gap-2">
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="1y">Last year</option>
              </select>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
              <Button>
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="revenue">Revenue</TabsTrigger>
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="system">System</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                      <p className="text-2xl font-bold text-gray-900">{formatCurrency(mockPlatformStats.totalRevenue)}</p>
                      <p className={`text-sm flex items-center ${getChangeColor(mockPlatformStats.monthlyGrowth)}`}>
                        <getChangeIcon(mockPlatformStats.monthlyGrowth) className="h-4 w-4 mr-1" />
                        {mockPlatformStats.monthlyGrowth}% from last month
                      </p>
                    </div>
                    <div className="p-3 bg-green-50 rounded-full">
                      <DollarSign className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Users</p>
                      <p className="text-2xl font-bold text-gray-900">{formatNumber(mockPlatformStats.totalUsers)}</p>
                      <p className="text-sm text-gray-600">{formatNumber(mockPlatformStats.activeUsers)} active now</p>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-full">
                      <Users className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Orders</p>
                      <p className="text-2xl font-bold text-gray-900">{formatNumber(mockPlatformStats.totalOrders)}</p>
                      <p className="text-sm text-green-600">+12.5% from last month</p>
                    </div>
                    <div className="p-3 bg-purple-50 rounded-full">
                      <ShoppingCart className="h-6 w-6 text-purple-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Active Products</p>
                      <p className="text-2xl font-bold text-gray-900">{formatNumber(mockPlatformStats.totalProducts)}</p>
                      <p className="text-sm text-gray-600">Across {mockPlatformStats.totalSellers} sellers</p>
                    </div>
                    <div className="p-3 bg-orange-50 rounded-full">
                      <Package className="h-6 w-6 text-orange-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Revenue Trend</CardTitle>
                  <CardDescription>Monthly revenue and order volume</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-600">Revenue chart visualization</p>
                      <p className="text-sm text-gray-500">Line chart showing {mockAnalyticsData.revenueData.length} months of data</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>User Growth</CardTitle>
                  <CardDescription>Platform user acquisition over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-600">User growth chart visualization</p>
                      <p className="text-sm text-gray-500">Area chart showing user and seller growth</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Top Performers */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Top Sellers</CardTitle>
                  <CardDescription>Highest performing sellers this month</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockTopPerformers.topSellers.map((seller, index) => (
                      <div key={seller.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-sm font-bold">
                            {index + 1}
                          </div>
                          <div>
                            <div className="font-medium">{seller.name}</div>
                            <div className="text-sm text-gray-600">{seller.orders} orders</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">{formatCurrency(seller.revenue)}</div>
                          <div className="flex items-center text-sm">
                            <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                            {seller.rating}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Top Products</CardTitle>
                  <CardDescription>Most popular products by views and sales</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockTopPerformers.topProducts.map((product, index) => (
                      <div key={product.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm font-bold">
                            {index + 1}
                          </div>
                          <div>
                            <div className="font-medium">{product.name}</div>
                            <div className="text-sm text-gray-600">{product.species} • {product.views} views</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">{formatCurrency(product.revenue)}</div>
                          <div className="text-sm text-gray-600">{product.sales} sales</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Users</p>
                      <p className="text-2xl font-bold text-gray-900">{formatNumber(mockPlatformStats.totalUsers)}</p>
                    </div>
                    <Users className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Sellers</p>
                      <p className="text-2xl font-bold text-gray-900">{formatNumber(mockPlatformStats.totalSellers)}</p>
                    </div>
                    <Settings className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Buyers</p>
                      <p className="text-2xl font-bold text-gray-900">{formatNumber(mockPlatformStats.totalBuyers)}</p>
                    </div>
                    <ShoppingCart className="h-8 w-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>User Growth by Month</CardTitle>
                  <CardDescription>New user registrations over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-600">User growth chart</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Users by Location</CardTitle>
                  <CardDescription>Geographic distribution of users</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockAnalyticsData.locationData.map((location, index) => (
                      <div key={location.state} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center text-sm font-bold">
                            {index + 1}
                          </div>
                          <div>
                            <div className="font-medium">{location.state}</div>
                            <div className="text-sm text-gray-600">{location.orders} orders</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">{formatNumber(location.users)} users</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Revenue Tab */}
          <TabsContent value="revenue" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                      <p className="text-2xl font-bold text-gray-900">{formatCurrency(mockPlatformStats.totalRevenue)}</p>
                    </div>
                    <DollarSign className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Avg Order Value</p>
                      <p className="text-2xl font-bold text-gray-900">{formatCurrency(mockPlatformStats.totalRevenue / mockPlatformStats.totalOrders)}</p>
                    </div>
                    <Target className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Conversion Rate</p>
                      <p className="text-2xl font-bold text-gray-900">3.2%</p>
                    </div>
                    <Activity className="h-8 w-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Monthly Growth</p>
                      <p className="text-2xl font-bold text-gray-900">{mockPlatformStats.monthlyGrowth}%</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Revenue by Species</CardTitle>
                  <CardDescription>Revenue breakdown by timber species</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockAnalyticsData.speciesData.map((species, index) => (
                      <div key={species.species} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-sm font-bold">
                            {index + 1}
                          </div>
                          <div>
                            <div className="font-medium">{species.species}</div>
                            <div className="text-sm text-gray-600">{species.count} products</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">{formatCurrency(species.revenue)}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Monthly Revenue Trend</CardTitle>
                  <CardDescription>Revenue and order volume over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-600">Revenue trend chart</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Products Tab */}
          <TabsContent value="products" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Products</p>
                      <p className="text-2xl font-bold text-gray-900">{formatNumber(mockPlatformStats.totalProducts)}</p>
                    </div>
                    <Package className="h-8 w-8 text-orange-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Active Listings</p>
                      <p className="text-2xl font-bold text-gray-900">{formatNumber(mockPlatformStats.totalProducts * 0.85)}</p>
                    </div>
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Out of Stock</p>
                      <p className="text-2xl font-bold text-gray-900">{formatNumber(mockPlatformStats.totalProducts * 0.15)}</p>
                    </div>
                    <AlertTriangle className="h-8 w-8 text-red-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Top Performing Products</CardTitle>
                <CardDescription>Products with highest views and sales</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockTopPerformers.topProducts.map((product, index) => (
                    <div key={product.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <div className="font-medium">{product.name}</div>
                          <div className="text-sm text-gray-600">{product.species} • {product.views} views</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{formatCurrency(product.revenue)}</div>
                        <div className="text-sm text-gray-600">{product.sales} sales</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* System Tab */}
          <TabsContent value="system" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Server Uptime</p>
                      <p className="text-2xl font-bold text-gray-900">{mockSystemMetrics.serverUptime}</p>
                    </div>
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Response Time</p>
                      <p className="text-2xl font-bold text-gray-900">{mockSystemMetrics.responseTime}ms</p>
                    </div>
                    <Clock className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Error Rate</p>
                      <p className="text-2xl font-bold text-gray-900">{mockSystemMetrics.errorRate}%</p>
                    </div>
                    <AlertTriangle className="h-8 w-8 text-yellow-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Active Users</p>
                      <p className="text-2xl font-bold text-gray-900">{formatNumber(mockSystemMetrics.activeConnections)}</p>
                    </div>
                    <Users className="h-8 w-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Database & Storage</CardTitle>
                  <CardDescription>System resource usage</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText className="h-5 w-5 text-gray-600" />
                        <div>
                          <div className="font-medium">Database Size</div>
                          <div className="text-sm text-gray-600">SQLite database</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{mockSystemMetrics.databaseSize}</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Package className="h-5 w-5 text-gray-600" />
                        <div>
                          <div className="font-medium">Storage Used</div>
                          <div className="text-sm text-gray-600">File storage</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{mockSystemMetrics.storageUsed}</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>System Health</CardTitle>
                  <CardDescription>Current system status</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 border rounded-lg bg-green-50">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <div>
                          <div className="font-medium">API Server</div>
                          <div className="text-sm text-gray-600">Operational</div>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-800">Healthy</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg bg-green-50">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <div>
                          <div className="font-medium">Database</div>
                          <div className="text-sm text-gray-600">Connected</div>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-800">Healthy</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg bg-yellow-50">
                      <div className="flex items-center gap-3">
                        <Clock className="h-5 w-5 text-yellow-600" />
                        <div>
                          <div className="font-medium">Background Jobs</div>
                          <div className="text-sm text-gray-600">Processing</div>
                        </div>
                      </div>
                      <Badge className="bg-yellow-100 text-yellow-800">Busy</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}