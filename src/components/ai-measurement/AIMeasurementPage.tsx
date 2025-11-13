"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Camera, 
  Upload, 
  Ruler, 
  MapPin, 
  QrCode,
  Calculator,
  CheckCircle,
  AlertTriangle,
  Clock,
  Download,
  Eye,
  Trash2,
  Plus,
  RefreshCw,
  BarChart3
} from "lucide-react";

interface Measurement {
  id: string;
  logId?: string;
  length: number;
  diameter: number;
  volume: number;
  volumeUnit: string;
  imageUrl?: string;
  gpsLocation?: string;
  accuracy?: number;
  notes?: string;
  createdAt: string;
  status: "PROCESSING" | "COMPLETED" | "FAILED";
}

interface CalculationResult {
  length: number;
  diameter: number;
  volume: number;
  volumeUnit: string;
  accuracy: number;
  confidence: number;
}

const mockMeasurements: Measurement[] = [
  {
    id: "1",
    logId: "LOG001",
    length: 8.5,
    diameter: 12.2,
    volume: 6.67,
    volumeUnit: "CFT",
    imageUrl: "/api/placeholder/300/200",
    gpsLocation: "19.0760° N, 72.8777° E",
    accuracy: 95.2,
    notes: "Premium quality teak wood",
    createdAt: "2024-02-10T10:30:00Z",
    status: "COMPLETED"
  },
  {
    id: "2",
    logId: "LOG002",
    length: 6.8,
    diameter: 9.5,
    volume: 3.84,
    volumeUnit: "CFT",
    imageUrl: "/api/placeholder/300/200",
    gpsLocation: "19.0760° N, 72.8777° E",
    accuracy: 92.8,
    notes: "Good quality sal wood",
    createdAt: "2024-02-09T14:15:00Z",
    status: "COMPLETED"
  },
  {
    id: "3",
    logId: "LOG003",
    length: 12.3,
    diameter: 15.8,
    volume: 19.28,
    volumeUnit: "CFT",
    imageUrl: "/api/placeholder/300/200",
    gpsLocation: "19.0760° N, 72.8777° E",
    accuracy: 88.5,
    notes: "Large oak beam",
    createdAt: "2024-02-08T09:45:00Z",
    status: "COMPLETED"
  }
];

const speciesOptions = [
  { value: "TEAK", label: "Teak" },
  { value: "SAL", label: "Sal" },
  { value: "SHEESHAM", label: "Sheesham" },
  { value: "PINE", label: "Pine" },
  { value: "OAK", label: "Oak" },
  { value: "MAHOGANY", label: "Mahogany" },
  { value: "OTHER", label: "Other" }
];

export default function AIMeasurementPage() {
  const [activeTab, setActiveTab] = useState("scanner");
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [measurementResult, setMeasurementResult] = useState<CalculationResult | null>(null);
  const [notes, setNotes] = useState("");
  const [selectedSpecies, setSelectedSpecies] = useState("TEAK");
  const [measurements, setMeasurements] = useState<Measurement[]>(mockMeasurements);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setMeasurementResult(null);
    }
  };

  const handleCameraCapture = () => {
    fileInputRef.current?.click();
  };

  const processImage = async () => {
    if (!selectedImage) return;

    setIsProcessing(true);
    
    // Simulate AI processing
    setTimeout(() => {
      const mockResult: CalculationResult = {
        length: Math.random() * 10 + 5, // 5-15 feet
        diameter: Math.random() * 10 + 6, // 6-16 inches
        volume: Math.random() * 15 + 2, // 2-17 CFT
        volumeUnit: "CFT",
        accuracy: Math.random() * 10 + 85, // 85-95%
        confidence: Math.random() * 15 + 80 // 80-95%
      };
      
      setMeasurementResult(mockResult);
      setIsProcessing(false);
    }, 3000);
  };

  const saveMeasurement = () => {
    if (!measurementResult) return;

    const newMeasurement: Measurement = {
      id: Date.now().toString(),
      length: measurementResult.length,
      diameter: measurementResult.diameter,
      volume: measurementResult.volume,
      volumeUnit: measurementResult.volumeUnit,
      imageUrl: previewUrl || undefined,
      gpsLocation: "19.0760° N, 72.8777° E", // Mock GPS location
      accuracy: measurementResult.accuracy,
      notes: notes,
      createdAt: new Date().toISOString(),
      status: "COMPLETED"
    };

    setMeasurements([newMeasurement, ...measurements]);
    
    // Reset form
    setSelectedImage(null);
    setPreviewUrl(null);
    setMeasurementResult(null);
    setNotes("");
  };

  const formatVolume = (volume: number) => {
    return volume.toFixed(2);
  };

  const getAccuracyColor = (accuracy: number) => {
    if (accuracy >= 90) return "text-green-600";
    if (accuracy >= 80) return "text-yellow-600";
    return "text-red-600";
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "COMPLETED":
        return "bg-green-100 text-green-800";
      case "PROCESSING":
        return "bg-yellow-100 text-yellow-800";
      case "FAILED":
        return "bg-red-100 text-red-800";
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
              <h1 className="text-2xl font-bold text-gray-900">AI Measurement Tools</h1>
              <p className="text-gray-600">Measure timber logs using AI-powered technology</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                New Measurement
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="scanner">AI Scanner</TabsTrigger>
            <TabsTrigger value="history">Measurement History</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* AI Scanner Tab */}
          <TabsContent value="scanner" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Image Upload Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Camera className="h-5 w-5 mr-2" />
                    Capture Timber Image
                  </CardTitle>
                  <CardDescription>
                    Upload or capture an image of the timber log for AI measurement
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                    {previewUrl ? (
                      <div className="space-y-4">
                        <img
                          src={previewUrl}
                          alt="Timber preview"
                          className="max-w-full h-64 object-cover rounded-lg mx-auto"
                        />
                        <div className="flex gap-2 justify-center">
                          <Button variant="outline" onClick={() => {
                            setSelectedImage(null);
                            setPreviewUrl(null);
                            setMeasurementResult(null);
                          }}>
                            <Trash2 className="h-4 w-4 mr-2" />
                            Remove
                          </Button>
                          <Button onClick={processImage} disabled={isProcessing}>
                            {isProcessing ? (
                              <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                            ) : (
                              <Calculator className="h-4 w-4 mr-2" />
                            )}
                            {isProcessing ? "Processing..." : "Measure"}
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <Upload className="h-12 w-12 text-gray-400 mx-auto" />
                        <div>
                          <p className="text-lg font-medium text-gray-900">
                            Upload timber image
                          </p>
                          <p className="text-sm text-gray-600">
                            PNG, JPG up to 10MB
                          </p>
                        </div>
                        <div className="flex gap-2 justify-center">
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            capture="environment"
                            onChange={handleImageSelect}
                            className="hidden"
                          />
                          <Button variant="outline" onClick={handleCameraCapture}>
                            <Camera className="h-4 w-4 mr-2" />
                            Take Photo
                          </Button>
                          <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
                            <Upload className="h-4 w-4 mr-2" />
                            Upload File
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>

                  {selectedImage && (
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-medium">Timber Species</label>
                        <select
                          value={selectedSpecies}
                          onChange={(e) => setSelectedSpecies(e.target.value)}
                          className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        >
                          {speciesOptions.map(option => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="text-sm font-medium">Notes (Optional)</label>
                        <Textarea
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Add any additional notes about the timber..."
                          className="mt-1"
                        />
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Results Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Ruler className="h-5 w-5 mr-2" />
                    Measurement Results
                  </CardTitle>
                  <CardDescription>
                    AI-powered timber measurements and calculations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {isProcessing ? (
                    <div className="text-center py-12">
                      <RefreshCw className="h-12 w-12 text-green-600 mx-auto mb-4 animate-spin" />
                      <h3 className="text-lg font-semibold mb-2">Processing Image</h3>
                      <p className="text-gray-600">Our AI is analyzing your timber image...</p>
                    </div>
                  ) : measurementResult ? (
                    <div className="space-y-6">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-4 bg-green-50 rounded-lg">
                          <div className="text-2xl font-bold text-green-600">
                            {measurementResult.length.toFixed(1)}'
                          </div>
                          <div className="text-sm text-gray-600">Length</div>
                        </div>
                        <div className="text-center p-4 bg-blue-50 rounded-lg">
                          <div className="text-2xl font-bold text-blue-600">
                            {measurementResult.diameter.toFixed(1)}"
                          </div>
                          <div className="text-sm text-gray-600">Diameter</div>
                        </div>
                      </div>

                      <div className="text-center p-6 bg-gray-50 rounded-lg">
                        <div className="text-3xl font-bold text-gray-900 mb-2">
                          {formatVolume(measurementResult.volume)} {measurementResult.volumeUnit}
                        </div>
                        <div className="text-sm text-gray-600">Total Volume</div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-4 bg-yellow-50 rounded-lg">
                          <div className={`text-xl font-bold ${getAccuracyColor(measurementResult.accuracy)}`}>
                            {measurementResult.accuracy.toFixed(1)}%
                          </div>
                          <div className="text-sm text-gray-600">Accuracy</div>
                        </div>
                        <div className="text-center p-4 bg-purple-50 rounded-lg">
                          <div className="text-xl font-bold text-purple-600">
                            {measurementResult.confidence.toFixed(1)}%
                          </div>
                          <div className="text-sm text-gray-600">Confidence</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 text-gray-600 mr-2" />
                          <span className="text-sm">GPS Location</span>
                        </div>
                        <span className="text-sm font-mono">19.0760° N, 72.8777° E</span>
                      </div>

                      <div className="flex gap-2">
                        <Button onClick={saveMeasurement} className="flex-1">
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Save Measurement
                        </Button>
                        <Button variant="outline" className="flex-1">
                          <QrCode className="h-4 w-4 mr-2" />
                          Generate QR
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <Ruler className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold mb-2">No Measurements Yet</h3>
                      <p className="text-gray-600">Upload an image to get started with AI-powered timber measurement</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Measurement History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Measurement History</CardTitle>
                    <CardDescription>View and manage all your timber measurements</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Export CSV
                    </Button>
                    <Button variant="outline" size="sm">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Refresh
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {measurements.map(measurement => (
                    <Card key={measurement.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-3">
                              <h3 className="font-semibold">{measurement.logId || `Measurement ${measurement.id.slice(-4)}`}</h3>
                              <Badge className={getStatusColor(measurement.status)}>
                                {measurement.status}
                              </Badge>
                              {measurement.accuracy && (
                                <Badge variant="outline" className={getAccuracyColor(measurement.accuracy)}>
                                  {measurement.accuracy.toFixed(1)}% accurate
                                </Badge>
                              )}
                            </div>
                            
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                              <div>
                                <div className="text-sm text-gray-600">Length</div>
                                <div className="font-medium">{measurement.length.toFixed(1)}'</div>
                              </div>
                              <div>
                                <div className="text-sm text-gray-600">Diameter</div>
                                <div className="font-medium">{measurement.diameter.toFixed(1)}"</div>
                              </div>
                              <div>
                                <div className="text-sm text-gray-600">Volume</div>
                                <div className="font-medium">{formatVolume(measurement.volume)} {measurement.volumeUnit}</div>
                              </div>
                              <div>
                                <div className="text-sm text-gray-600">Date</div>
                                <div className="font-medium">{new Date(measurement.createdAt).toLocaleDateString()}</div>
                              </div>
                            </div>

                            {measurement.notes && (
                              <div className="mb-3">
                                <div className="text-sm text-gray-600">Notes</div>
                                <div className="text-sm">{measurement.notes}</div>
                              </div>
                            )}

                            {measurement.gpsLocation && (
                              <div className="flex items-center text-sm text-gray-600">
                                <MapPin className="h-4 w-4 mr-1" />
                                {measurement.gpsLocation}
                              </div>
                            )}
                          </div>

                          <div className="flex gap-1 ml-4">
                            <Button size="sm" variant="ghost">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost">
                              <QrCode className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost">
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Measurements</p>
                      <p className="text-2xl font-bold text-gray-900">{measurements.length}</p>
                    </div>
                    <BarChart3 className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Volume</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {formatVolume(measurements.reduce((sum, m) => sum + m.volume, 0))} CFT
                      </p>
                    </div>
                    <Ruler className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Avg Accuracy</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {measurements.length > 0 
                          ? (measurements.reduce((sum, m) => sum + (m.accuracy || 0), 0) / measurements.length).toFixed(1) + '%'
                          : '0%'
                        }
                      </p>
                    </div>
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Success Rate</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {((measurements.filter(m => m.status === 'COMPLETED').length / measurements.length) * 100 || 0).toFixed(0)}%
                      </p>
                    </div>
                    <CheckCircle className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Measurement Trends</CardTitle>
                  <CardDescription>Volume measurements over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-600">Chart visualization would be displayed here</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Accuracy Distribution</CardTitle>
                  <CardDescription>Measurement accuracy breakdown</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-600">Accuracy chart would be displayed here</p>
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