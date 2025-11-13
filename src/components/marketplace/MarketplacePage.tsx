"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, 
  Filter, 
  MapPin, 
  Star, 
  TreePine, 
  ShoppingCart,
  Heart,
  Eye,
  IndianRupee,
  Ruler,
  Weight
} from "lucide-react";

interface Product {
  id: string;
  title: string;
  description: string;
  species: string;
  grade: string;
  length: number;
  diameter: number;
  volume: number;
  volumeUnit: string;
  pricePerUnit: number;
  totalPrice: number;
  stockQuantity: number;
  images: string[];
  location: string;
  isAvailable: boolean;
  isFeatured: boolean;
  views: number;
  seller: {
    name: string;
    isVerified: boolean;
    rating: number;
  };
}

const mockProducts: Product[] = [
  {
    id: "1",
    title: "Premium Teak Wood Logs",
    description: "High-quality teak wood logs perfect for furniture making and construction",
    species: "TEAK",
    grade: "A",
    length: 8,
    diameter: 12,
    volume: 6.28,
    volumeUnit: "CFT",
    pricePerUnit: 2500,
    totalPrice: 15700,
    stockQuantity: 15,
    images: ["/api/placeholder/300/200"],
    location: "Mumbai, Maharashtra",
    isAvailable: true,
    isFeatured: true,
    views: 245,
    seller: {
      name: "Kumar Timber Yard",
      isVerified: true,
      rating: 4.8
    }
  },
  {
    id: "2",
    title: "Sal Wood Planks",
    description: "Durable sal wood planks ideal for heavy construction and flooring",
    species: "SAL",
    grade: "B",
    length: 10,
    diameter: 8,
    volume: 4.19,
    volumeUnit: "CFT",
    pricePerUnit: 1800,
    totalPrice: 7542,
    stockQuantity: 25,
    images: ["/api/placeholder/300/200"],
    location: "Bangalore, Karnataka",
    isAvailable: true,
    isFeatured: false,
    views: 189,
    seller: {
      name: "Sharma Timber Suppliers",
      isVerified: true,
      rating: 4.6
    }
  },
  {
    id: "3",
    title: "Sheesham Wood Blocks",
    description: "Beautiful sheesham wood blocks for decorative furniture and carving",
    species: "SHEESHAM",
    grade: "PREMIUM",
    length: 6,
    diameter: 10,
    volume: 3.93,
    volumeUnit: "CFT",
    pricePerUnit: 3200,
    totalPrice: 12576,
    stockQuantity: 8,
    images: ["/api/placeholder/300/200"],
    location: "Jaipur, Rajasthan",
    isAvailable: true,
    isFeatured: true,
    views: 156,
    seller: {
      name: "Rajasthan Wood Crafts",
      isVerified: true,
      rating: 4.9
    }
  },
  {
    id: "4",
    title: "Pine Timber Logs",
    description: "Lightweight pine timber perfect for interior work and packaging",
    species: "PINE",
    grade: "STANDARD",
    length: 12,
    diameter: 6,
    volume: 3.14,
    volumeUnit: "CFT",
    pricePerUnit: 1200,
    totalPrice: 3768,
    stockQuantity: 40,
    images: ["/api/placeholder/300/200"],
    location: "Dehradun, Uttarakhand",
    isAvailable: true,
    isFeatured: false,
    views: 98,
    seller: {
      name: "Himalayan Timber Co.",
      isVerified: true,
      rating: 4.4
    }
  },
  {
    id: "5",
    title: "Oak Wood Beams",
    description: "Strong oak wood beams for structural support and heavy furniture",
    species: "OAK",
    grade: "A",
    length: 15,
    diameter: 14,
    volume: 16.33,
    volumeUnit: "CFT",
    pricePerUnit: 2800,
    totalPrice: 45724,
    stockQuantity: 5,
    images: ["/api/placeholder/300/200"],
    location: "Chennai, Tamil Nadu",
    isAvailable: true,
    isFeatured: true,
    views: 134,
    seller: {
      name: "South India Timber",
      isVerified: true,
      rating: 4.7
    }
  },
  {
    id: "6",
    title: "Mahogany Wood Sheets",
    description: "Premium mahogany wood sheets for luxury furniture and paneling",
    species: "MAHOGANY",
    grade: "PREMIUM",
    length: 8,
    diameter: 16,
    volume: 13.45,
    volumeUnit: "CFT",
    pricePerUnit: 4500,
    totalPrice: 60525,
    stockQuantity: 3,
    images: ["/api/placeholder/300/200"],
    location: "Kolkata, West Bengal",
    isAvailable: true,
    isFeatured: false,
    views: 87,
    seller: {
      name: "Bengal Timber Traders",
      isVerified: true,
      rating: 4.5
    }
  }
];

const speciesOptions = [
  { value: "ALL", label: "All Species" },
  { value: "TEAK", label: "Teak" },
  { value: "SAL", label: "Sal" },
  { value: "SHEESHAM", label: "Sheesham" },
  { value: "PINE", label: "Pine" },
  { value: "OAK", label: "Oak" },
  { value: "MAHOGANY", label: "Mahogany" },
  { value: "ROSEWOOD", label: "Rosewood" },
  { value: "CEDAR", label: "Cedar" }
];

const gradeOptions = [
  { value: "ALL", label: "All Grades" },
  { value: "A", label: "Grade A" },
  { value: "B", label: "Grade B" },
  { value: "C", label: "Grade C" },
  { value: "D", label: "Grade D" },
  { value: "PREMIUM", label: "Premium" },
  { value: "STANDARD", label: "Standard" },
  { value: "ECONOMY", label: "Economy" }
];

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "newest", label: "Newest" },
  { value: "popular", label: "Most Popular" }
];

export default function MarketplacePage() {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(mockProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpecies, setSelectedSpecies] = useState("ALL");
  const [selectedGrade, setSelectedGrade] = useState("ALL");
  const [sortBy, setSortBy] = useState("featured");
  const [priceRange, setPriceRange] = useState({ min: 0, max: 100000 });
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    let filtered = products;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.species.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Species filter
    if (selectedSpecies !== "ALL") {
      filtered = filtered.filter(product => product.species === selectedSpecies);
    }

    // Grade filter
    if (selectedGrade !== "ALL") {
      filtered = filtered.filter(product => product.grade === selectedGrade);
    }

    // Price range filter
    filtered = filtered.filter(product => 
      product.totalPrice >= priceRange.min && product.totalPrice <= priceRange.max
    );

    // Sorting
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.totalPrice - b.totalPrice);
        break;
      case "price-high":
        filtered.sort((a, b) => b.totalPrice - a.totalPrice);
        break;
      case "newest":
        filtered.sort((a, b) => b.views - a.views);
        break;
      case "popular":
        filtered.sort((a, b) => b.views - a.views);
        break;
      case "featured":
      default:
        filtered.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
        break;
    }

    setFilteredProducts(filtered);
  }, [products, searchTerm, selectedSpecies, selectedGrade, sortBy, priceRange]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="flex-1 w-full">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  placeholder="Search timber by species, grade, or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 w-full"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden"
              >
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  {sortOptions.map(option => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <div className={`w-64 flex-shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Filter className="h-5 w-5 mr-2" />
                  Filters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Species Filter */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Species</label>
                  <Select value={selectedSpecies} onValueChange={setSelectedSpecies}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {speciesOptions.map(option => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Grade Filter */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Grade</label>
                  <Select value={selectedGrade} onValueChange={setSelectedGrade}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {gradeOptions.map(option => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Price Range */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Price Range</label>
                  <div className="space-y-2">
                    <Input
                      type="number"
                      placeholder="Min"
                      value={priceRange.min}
                      onChange={(e) => setPriceRange(prev => ({ ...prev, min: Number(e.target.value) }))}
                    />
                    <Input
                      type="number"
                      placeholder="Max"
                      value={priceRange.max}
                      onChange={(e) => setPriceRange(prev => ({ ...prev, max: Number(e.target.value) }))}
                    />
                  </div>
                </div>

                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => {
                    setSelectedSpecies("ALL");
                    setSelectedGrade("ALL");
                    setPriceRange({ min: 0, max: 100000 });
                    setSearchTerm("");
                  }}
                >
                  Clear Filters
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="mb-6 flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Timber Marketplace</h1>
                <p className="text-gray-600">
                  {filteredProducts.length} products found
                </p>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <Card>
                <CardContent className="text-center py-12">
                  <TreePine className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No products found</h3>
                  <p className="text-gray-600">Try adjusting your filters or search terms</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map(product => (
                  <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative">
                      <img
                        src={product.images[0] || "/api/placeholder/300/200"}
                        alt={product.title}
                        className="w-full h-48 object-cover"
                      />
                      {product.isFeatured && (
                        <Badge className="absolute top-2 left-2 bg-orange-500">
                          Featured
                        </Badge>
                      )}
                      <div className="absolute top-2 right-2 flex gap-1">
                        <Button size="sm" variant="secondary" className="p-2">
                          <Heart className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="mb-2">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-semibold text-lg text-gray-900 line-clamp-1">
                            {product.title}
                          </h3>
                          <div className="flex items-center text-sm text-gray-500">
                            <Eye className="h-4 w-4 mr-1" />
                            {product.views}
                          </div>
                        </div>
                        <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                          {product.description}
                        </p>
                      </div>

                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Species:</span>
                          <Badge variant="outline">{product.species}</Badge>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Grade:</span>
                          <Badge variant="outline">{product.grade}</Badge>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Dimensions:</span>
                          <span className="font-medium">{product.length}' × {product.diameter}"</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Volume:</span>
                          <span className="font-medium">{product.volume} {product.volumeUnit}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Stock:</span>
                          <span className="font-medium">{product.stockQuantity} pcs</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center text-sm text-gray-600">
                          <MapPin className="h-4 w-4 mr-1" />
                          {product.location}
                        </div>
                        <div className="flex items-center text-sm">
                          <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                          {product.seller.rating}
                        </div>
                      </div>

                      <div className="mb-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-sm text-gray-600">Price per {product.volumeUnit}</div>
                            <div className="text-lg font-bold text-green-600">
                              {formatPrice(product.pricePerUnit)}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-gray-600">Total Price</div>
                            <div className="text-lg font-bold text-gray-900">
                              {formatPrice(product.totalPrice)}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center text-sm">
                          {product.seller.isVerified && (
                            <Badge variant="secondary" className="mr-2">
                              Verified Seller
                            </Badge>
                          )}
                          <span className="text-gray-600">{product.seller.name}</span>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button className="flex-1" size="sm">
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          Add to Cart
                        </Button>
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}