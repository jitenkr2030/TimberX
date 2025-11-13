"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Building2, 
  Package, 
  Users, 
  TrendingUp, 
  ShoppingCart,
  FileText,
  IndianRupee,
  AlertTriangle,
  CheckCircle,
  Clock,
  Plus,
  Search,
  Filter,
  Download,
  Eye,
  Edit,
  Trash2
} from "lucide-react";

interface InventoryItem {
  id: string;
  batchNumber: string;
  species: string;
  grade: string;
  totalPieces: number;
  totalVolume: number;
  location: string;
  purchasePrice: number;
  purchaseDate: string;
  status: "IN_STOCK" | "LOW_STOCK" | "OUT_OF_STOCK";
}

interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  totalAmount: number;
  status: "PENDING" | "CONFIRMED" | "PROCESSING" | "SHIPPED" | "DELIVERED";
  orderDate: string;
  estimatedDelivery: string;
}

interface Employee {
  id: string;
  name: string;
  position: string;
  phone: string;
  joinDate: string;
  salary: number;
  isActive: boolean;
}

interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  gstNumber: string;
  isActive: boolean;
}

const mockInventory: InventoryItem[] = [
  {
    id: "1",
    batchNumber: "BAT001",
    species: "TEAK",
    grade: "A",
    totalPieces: 150,
    totalVolume: 942,
    location: "Warehouse A",
    purchasePrice: 2355000,
    purchaseDate: "2024-01-15",
    status: "IN_STOCK"
  },
  {
    id: "2",
    batchNumber: "BAT002",
    species: "SAL",
    grade: "B",
    totalPieces: 89,
    totalVolume: 373,
    location: "Warehouse B",
    purchasePrice: 671400,
    purchaseDate: "2024-01-20",
    status: "LOW_STOCK"
  },
  {
    id: "3",
    batchNumber: "BAT003",
    species: "SHEESHAM",
    grade: "PREMIUM",
    totalPieces: 45,
    totalVolume: 177,
    location: "Warehouse A",
    purchasePrice: 566400,
    purchaseDate: "2024-02-01",
    status: "IN_STOCK"
  },
  {
    id: "4",
    batchNumber: "BAT004",
    species: "PINE",
    grade: "STANDARD",
    totalPieces: 12,
    totalVolume: 38,
    location: "Warehouse C",
    purchasePrice: 45600,
    purchaseDate: "2024-02-10",
    status: "LOW_STOCK"
  }
];

const mockOrders: Order[] = [
  {
    id: "1",
    orderNumber: "ORD-2024-001",
    customerName: "Rajesh Furniture",
    totalAmount: 125000,
    status: "DELIVERED",
    orderDate: "2024-01-15",
    estimatedDelivery: "2024-01-20"
  },
  {
    id: "2",
    orderNumber: "ORD-2024-002",
    customerName: "Sharma Constructions",
    totalAmount: 89000,
    status: "PROCESSING",
    orderDate: "2024-02-01",
    estimatedDelivery: "2024-02-10"
  },
  {
    id: "3",
    orderNumber: "ORD-2024-003",
    customerName: "Patel Woodworks",
    totalAmount: 234000,
    status: "CONFIRMED",
    orderDate: "2024-02-05",
    estimatedDelivery: "2024-02-15"
  },
  {
    id: "4",
    orderNumber: "ORD-2024-004",
    customerName: "Gupta Timber",
    totalAmount: 156000,
    status: "PENDING",
    orderDate: "2024-02-08",
    estimatedDelivery: "2024-02-18"
  }
];

const mockEmployees: Employee[] = [
  {
    id: "1",
    name: "Ramesh Kumar",
    position: "Warehouse Manager",
    phone: "+91 98765 43210",
    joinDate: "2020-03-15",
    salary: 45000,
    isActive: true
  },
  {
    id: "2",
    name: "Sunita Sharma",
    position: "Accountant",
    phone: "+91 98765 43211",
    joinDate: "2021-06-20",
    salary: 35000,
    isActive: true
  },
  {
    id: "3",
    name: "Amit Patel",
    position: "Sales Executive",
    phone: "+91 98765 43212",
    joinDate: "2022-01-10",
    salary: 30000,
    isActive: true
  },
  {
    id: "4",
    name: "Priya Singh",
    position: "Quality Inspector",
    phone: "+91 98765 43213",
    joinDate: "2023-09-05",
    salary: 28000,
    isActive: true
  }
];

const mockSuppliers: Supplier[] = [
  {
    id: "1",
    name: "Himalayan Timber Supply",
    contactPerson: "Vikram Singh",
    phone: "+91 98765 11111",
    email: "vikram@himalayantimber.com",
    gstNumber: "09AAAAA0000A1Z5",
    isActive: true
  },
  {
    id: "2",
    name: "South India Wood Traders",
    contactPerson: "Ramesh Reddy",
    phone: "+91 98765 22222",
    email: "ramesh@southindiawood.com",
    gstNumber: "29BBBBB0000B2Z6",
    isActive: true
  },
  {
    id: "3",
    name: "North East Timber Co.",
    contactPerson: "Bhaskar Das",
    phone: "+91 98765 33333",
    email: "bhaskar@northeasttimber.com",
    gstNumber: "12CCCCC0000C3Z7",
    isActive: true
  }
];

const stats = [
  { label: "Total Inventory", value: "1,530 CFT", icon: Package, change: "+12%" },
  { label: "Monthly Revenue", value: "₹12.5L", icon: IndianRupee, change: "+18%" },
  { label: "Active Orders", value: "24", icon: ShoppingCart, change: "+5%" },
  { label: "Employees", value: "12", icon: Users, change: "+2" }
];

export default function BusinessManagementPage() {
  const [activeTab, setActiveTab] = useState("overview");

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "IN_STOCK":
      case "DELIVERED":
      case "CONFIRMED":
        return "bg-green-100 text-green-800";
      case "LOW_STOCK":
      case "PROCESSING":
        return "bg-yellow-100 text-yellow-800";
      case "OUT_OF_STOCK":
      case "PENDING":
        return "bg-red-100 text-red-800";
      case "SHIPPED":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Business Management</h1>
              <p className="text-gray-600">Manage your timber business operations</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add New
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-sm text-green-600">{stat.change}</p>
                  </div>
                  <div className="p-3 bg-green-50 rounded-full">
                    <stat.icon className="h-6 w-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="inventory">Inventory</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="employees">Employees</TabsTrigger>
            <TabsTrigger value="suppliers">Suppliers</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Orders */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Orders</CardTitle>
                  <CardDescription>Latest orders from customers</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockOrders.slice(0, 5).map(order => (
                      <div key={order.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <div className="font-medium">{order.orderNumber}</div>
                          <div className="text-sm text-gray-600">{order.customerName}</div>
                          <div className="text-sm text-gray-500">{order.orderDate}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">{formatPrice(order.totalAmount)}</div>
                          <Badge className={getStatusColor(order.status)}>
                            {order.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Low Stock Alerts */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <AlertTriangle className="h-5 w-5 mr-2 text-yellow-600" />
                    Low Stock Alerts
                  </CardTitle>
                  <CardDescription>Items that need restocking</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockInventory.filter(item => item.status === "LOW_STOCK").map(item => (
                      <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg bg-yellow-50">
                        <div>
                          <div className="font-medium">{item.batchNumber}</div>
                          <div className="text-sm text-gray-600">{item.species} - {item.grade}</div>
                          <div className="text-sm text-gray-500">{item.totalPieces} pieces</div>
                        </div>
                        <Badge className="bg-yellow-100 text-yellow-800">
                          Low Stock
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common business operations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button variant="outline" className="h-20 flex-col">
                    <Package className="h-6 w-6 mb-2" />
                    Add Inventory
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <FileText className="h-6 w-6 mb-2" />
                    Create Invoice
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <Users className="h-6 w-6 mb-2" />
                    Add Employee
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <TrendingUp className="h-6 w-6 mb-2" />
                    View Reports
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Inventory Tab */}
          <TabsContent value="inventory" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Inventory Management</CardTitle>
                    <CardDescription>Track and manage your timber stock</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Search className="h-4 w-4 mr-2" />
                      Search
                    </Button>
                    <Button variant="outline" size="sm">
                      <Filter className="h-4 w-4 mr-2" />
                      Filter
                    </Button>
                    <Button size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Stock
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse border border-gray-300">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="border border-gray-300 px-4 py-2 text-left">Batch #</th>
                        <th className="border border-gray-300 px-4 py-2 text-left">Species</th>
                        <th className="border border-gray-300 px-4 py-2 text-left">Grade</th>
                        <th className="border border-gray-300 px-4 py-2 text-left">Pieces</th>
                        <th className="border border-gray-300 px-4 py-2 text-left">Volume (CFT)</th>
                        <th className="border border-gray-300 px-4 py-2 text-left">Location</th>
                        <th className="border border-gray-300 px-4 py-2 text-left">Purchase Price</th>
                        <th className="border border-gray-300 px-4 py-2 text-left">Status</th>
                        <th className="border border-gray-300 px-4 py-2 text-left">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockInventory.map(item => (
                        <tr key={item.id} className="hover:bg-gray-50">
                          <td className="border border-gray-300 px-4 py-2 font-medium">{item.batchNumber}</td>
                          <td className="border border-gray-300 px-4 py-2">{item.species}</td>
                          <td className="border border-gray-300 px-4 py-2">{item.grade}</td>
                          <td className="border border-gray-300 px-4 py-2">{item.totalPieces}</td>
                          <td className="border border-gray-300 px-4 py-2">{item.totalVolume}</td>
                          <td className="border border-gray-300 px-4 py-2">{item.location}</td>
                          <td className="border border-gray-300 px-4 py-2">{formatPrice(item.purchasePrice)}</td>
                          <td className="border border-gray-300 px-4 py-2">
                            <Badge className={getStatusColor(item.status)}>
                              {item.status.replace("_", " ")}
                            </Badge>
                          </td>
                          <td className="border border-gray-300 px-4 py-2">
                            <div className="flex gap-1">
                              <Button size="sm" variant="ghost">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="ghost">
                                <Edit className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Order Management</CardTitle>
                    <CardDescription>Track customer orders and deliveries</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Search className="h-4 w-4 mr-2" />
                      Search
                    </Button>
                    <Button size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      New Order
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse border border-gray-300">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="border border-gray-300 px-4 py-2 text-left">Order #</th>
                        <th className="border border-gray-300 px-4 py-2 text-left">Customer</th>
                        <th className="border border-gray-300 px-4 py-2 text-left">Amount</th>
                        <th className="border border-gray-300 px-4 py-2 text-left">Order Date</th>
                        <th className="border border-gray-300 px-4 py-2 text-left">Est. Delivery</th>
                        <th className="border border-gray-300 px-4 py-2 text-left">Status</th>
                        <th className="border border-gray-300 px-4 py-2 text-left">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockOrders.map(order => (
                        <tr key={order.id} className="hover:bg-gray-50">
                          <td className="border border-gray-300 px-4 py-2 font-medium">{order.orderNumber}</td>
                          <td className="border border-gray-300 px-4 py-2">{order.customerName}</td>
                          <td className="border border-gray-300 px-4 py-2">{formatPrice(order.totalAmount)}</td>
                          <td className="border border-gray-300 px-4 py-2">{order.orderDate}</td>
                          <td className="border border-gray-300 px-4 py-2">{order.estimatedDelivery}</td>
                          <td className="border border-gray-300 px-4 py-2">
                            <Badge className={getStatusColor(order.status)}>
                              {order.status}
                            </Badge>
                          </td>
                          <td className="border border-gray-300 px-4 py-2">
                            <div className="flex gap-1">
                              <Button size="sm" variant="ghost">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="ghost">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="ghost">
                                <FileText className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Employees Tab */}
          <TabsContent value="employees" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Employee Management</CardTitle>
                    <CardDescription>Manage your workforce and payroll</CardDescription>
                  </div>
                  <Button size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Employee
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {mockEmployees.map(employee => (
                    <Card key={employee.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-semibold">{employee.name}</h3>
                            <p className="text-sm text-gray-600">{employee.position}</p>
                          </div>
                          <Badge variant={employee.isActive ? "default" : "secondary"}>
                            {employee.isActive ? "Active" : "Inactive"}
                          </Badge>
                        </div>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Phone:</span>
                            <span>{employee.phone}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Join Date:</span>
                            <span>{employee.joinDate}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Salary:</span>
                            <span className="font-medium">{formatPrice(employee.salary)}</span>
                          </div>
                        </div>
                        <div className="flex gap-2 mt-4">
                          <Button size="sm" variant="outline" className="flex-1">
                            <Edit className="h-4 w-4 mr-1" />
                            Edit
                          </Button>
                          <Button size="sm" variant="outline" className="flex-1">
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Suppliers Tab */}
          <TabsContent value="suppliers" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Supplier Management</CardTitle>
                    <CardDescription>Manage your timber suppliers and vendors</CardDescription>
                  </div>
                  <Button size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Supplier
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {mockSuppliers.map(supplier => (
                    <Card key={supplier.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-semibold">{supplier.name}</h3>
                            <p className="text-sm text-gray-600">{supplier.contactPerson}</p>
                          </div>
                          <Badge variant={supplier.isActive ? "default" : "secondary"}>
                            {supplier.isActive ? "Active" : "Inactive"}
                          </Badge>
                        </div>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Phone:</span>
                            <span>{supplier.phone}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Email:</span>
                            <span className="truncate">{supplier.email}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">GST:</span>
                            <span className="font-mono text-xs">{supplier.gstNumber}</span>
                          </div>
                        </div>
                        <div className="flex gap-2 mt-4">
                          <Button size="sm" variant="outline" className="flex-1">
                            <Edit className="h-4 w-4 mr-1" />
                            Edit
                          </Button>
                          <Button size="sm" variant="outline" className="flex-1">
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}