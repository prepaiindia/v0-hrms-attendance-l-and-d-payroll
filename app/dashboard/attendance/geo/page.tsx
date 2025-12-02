"use client"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MapPin, Navigation, Shield, AlertTriangle, CheckCircle2, Users, Locate, Route, Building2 } from "lucide-react"

const geoZones = [
  {
    id: "1",
    name: "Main Office",
    address: "123 Corporate Blvd, San Francisco",
    radius: 100,
    employees: 120,
    status: "active",
  },
  {
    id: "2",
    name: "Downtown Branch",
    address: "456 Market Street, San Francisco",
    radius: 75,
    employees: 25,
    status: "active",
  },
  { id: "3", name: "Tech Hub", address: "789 Innovation Way, San Jose", radius: 100, employees: 15, status: "active" },
  {
    id: "4",
    name: "Client Site - Acme",
    address: "321 Client Road, Oakland",
    radius: 50,
    employees: 8,
    status: "temporary",
  },
]

const fieldStaff = [
  {
    id: "1",
    name: "James Wilson",
    role: "Sales Manager",
    currentLocation: "Downtown Client",
    lastUpdate: "2 min ago",
    status: "active",
    distance: "2.5 km traveled",
  },
  {
    id: "2",
    name: "Amanda Foster",
    role: "Sales Executive",
    currentLocation: "Main Office",
    lastUpdate: "5 min ago",
    status: "active",
    distance: "8.2 km traveled",
  },
  {
    id: "3",
    name: "Tom Richards",
    role: "Field Engineer",
    currentLocation: "Tech Hub",
    lastUpdate: "10 min ago",
    status: "active",
    distance: "15.4 km traveled",
  },
  {
    id: "4",
    name: "Sophie Chen",
    role: "Account Manager",
    currentLocation: "Client Site",
    lastUpdate: "15 min ago",
    status: "idle",
    distance: "5.1 km traveled",
  },
]

const recentCheckIns = [
  {
    id: "1",
    employee: "James Wilson",
    location: "Downtown Client",
    time: "10:30 AM",
    type: "check-in",
    verified: true,
    photo: true,
  },
  {
    id: "2",
    employee: "Amanda Foster",
    location: "Main Office",
    time: "09:45 AM",
    type: "check-in",
    verified: true,
    photo: false,
  },
  {
    id: "3",
    employee: "Tom Richards",
    location: "Tech Hub",
    time: "09:00 AM",
    type: "check-in",
    verified: true,
    photo: true,
  },
  {
    id: "4",
    employee: "Sophie Chen",
    location: "Client Site",
    time: "08:30 AM",
    type: "check-in",
    verified: false,
    photo: true,
  },
]

const securityAlerts = [
  {
    id: "1",
    type: "spoofing",
    employee: "John Doe",
    message: "GPS spoofing attempt detected",
    time: "2 hours ago",
    severity: "high",
  },
  {
    id: "2",
    type: "zone_violation",
    employee: "Jane Smith",
    message: "Check-in attempt outside geo-fence",
    time: "5 hours ago",
    severity: "medium",
  },
]

export default function GeoTrackingPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Geo-Tracking & Fencing</h1>
          <p className="text-muted-foreground">Location-based attendance management</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <MapPin className="w-4 h-4 mr-2" />
          Add Geo-Zone
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Zones</p>
                <p className="text-2xl font-bold text-card-foreground">{geoZones.length}</p>
              </div>
              <div className="p-3 bg-primary/10 rounded-xl">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Field Staff Online</p>
                <p className="text-2xl font-bold text-success">
                  {fieldStaff.filter((s) => s.status === "active").length}
                </p>
              </div>
              <div className="p-3 bg-success/10 rounded-xl">
                <Users className="w-5 h-5 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Check-ins Today</p>
                <p className="text-2xl font-bold text-card-foreground">47</p>
              </div>
              <div className="p-3 bg-chart-2/10 rounded-xl">
                <Locate className="w-5 h-5 text-chart-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Security Alerts</p>
                <p className="text-2xl font-bold text-destructive">{securityAlerts.length}</p>
              </div>
              <div className="p-3 bg-destructive/10 rounded-xl">
                <Shield className="w-5 h-5 text-destructive" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="map" className="space-y-4">
        <TabsList className="bg-muted border border-border">
          <TabsTrigger
            value="map"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <MapPin className="w-4 h-4 mr-2" />
            Live Map
          </TabsTrigger>
          <TabsTrigger
            value="zones"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <Shield className="w-4 h-4 mr-2" />
            Geo-Zones
          </TabsTrigger>
          <TabsTrigger
            value="staff"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <Users className="w-4 h-4 mr-2" />
            Field Staff
          </TabsTrigger>
          <TabsTrigger
            value="alerts"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <AlertTriangle className="w-4 h-4 mr-2" />
            Alerts
          </TabsTrigger>
        </TabsList>

        <TabsContent value="map" className="space-y-4">
          {/* Simulated Map View */}
          <Card className="bg-card border-border overflow-hidden">
            <CardContent className="p-0">
              <div className="relative h-[500px] bg-muted/30">
                {/* Simulated map background */}
                <div className="absolute inset-0 bg-[url('/satellite-map-san-francisco.jpg')] bg-cover bg-center opacity-30" />

                {/* Map overlay content */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="p-6 bg-card/90 rounded-2xl border border-border backdrop-blur-sm">
                      <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-card-foreground">Live Tracking Map</h3>
                      <p className="text-muted-foreground text-sm mt-2">
                        Interactive map showing real-time employee locations
                      </p>
                      <div className="mt-4 grid grid-cols-2 gap-4 text-left">
                        {fieldStaff.slice(0, 4).map((staff) => (
                          <div key={staff.id} className="flex items-center gap-2 p-2 bg-muted/50 rounded-lg">
                            <div
                              className={`w-2 h-2 rounded-full ${staff.status === "active" ? "bg-success" : "bg-warning"}`}
                            />
                            <span className="text-xs text-muted-foreground">{staff.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Legend */}
                <div className="absolute bottom-4 left-4 p-4 bg-card/90 rounded-xl border border-border backdrop-blur-sm">
                  <h4 className="text-sm font-semibold text-card-foreground mb-2">Legend</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full bg-primary/50 border-2 border-primary" />
                      <span className="text-xs text-muted-foreground">Geo-Zone</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-success" />
                      <span className="text-xs text-muted-foreground">Active Employee</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-warning" />
                      <span className="text-xs text-muted-foreground">Idle Employee</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Check-ins */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-card-foreground">Recent Location Check-ins</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentCheckIns.map((checkin) => (
                  <div
                    key={checkin.id}
                    className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border"
                  >
                    <div className="flex items-center gap-4">
                      <Avatar className="w-10 h-10 border border-border">
                        <AvatarFallback className="bg-primary/20 text-primary">
                          {checkin.employee
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium text-card-foreground">{checkin.employee}</div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="w-3 h-3" />
                          {checkin.location}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex gap-2">
                        {checkin.verified && (
                          <Badge variant="outline" className="bg-success/10 text-success border-success/30">
                            <CheckCircle2 className="w-3 h-3 mr-1" />
                            Verified
                          </Badge>
                        )}
                        {checkin.photo && (
                          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30">
                            Photo
                          </Badge>
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground">{checkin.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="zones" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {geoZones.map((zone) => (
              <Card key={zone.id} className="bg-card border-border hover:border-primary/30 transition-colors">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-primary/10 rounded-xl">
                        <Building2 className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-card-foreground">{zone.name}</h3>
                        <p className="text-sm text-muted-foreground">{zone.address}</p>
                      </div>
                    </div>
                    <Badge
                      variant="outline"
                      className={
                        zone.status === "active"
                          ? "bg-success/10 text-success border-success/30"
                          : "bg-warning/10 text-warning border-warning/30"
                      }
                    >
                      {zone.status}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-muted/30 rounded-lg">
                      <div className="text-xs text-muted-foreground">Radius</div>
                      <div className="font-medium text-card-foreground">{zone.radius}m</div>
                    </div>
                    <div className="p-3 bg-muted/30 rounded-lg">
                      <div className="text-xs text-muted-foreground">Employees</div>
                      <div className="font-medium text-card-foreground">{zone.employees}</div>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-4">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 border-border text-foreground hover:bg-accent bg-transparent"
                    >
                      Edit Zone
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 border-border text-foreground hover:bg-accent bg-transparent"
                    >
                      View on Map
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="staff" className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-card-foreground">Field Staff Tracking</CardTitle>
              <CardDescription>Real-time location and activity monitoring</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {fieldStaff.map((staff) => (
                  <div
                    key={staff.id}
                    className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border"
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <Avatar className="w-12 h-12 border border-border">
                          <AvatarFallback className="bg-primary/20 text-primary">
                            {staff.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div
                          className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-card ${
                            staff.status === "active" ? "bg-success" : "bg-warning"
                          }`}
                        />
                      </div>
                      <div>
                        <div className="font-medium text-card-foreground">{staff.name}</div>
                        <div className="text-sm text-muted-foreground">{staff.role}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-sm text-card-foreground">
                          <MapPin className="w-3 h-3" />
                          {staff.currentLocation}
                        </div>
                        <div className="text-xs text-muted-foreground">{staff.lastUpdate}</div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-sm text-card-foreground">
                          <Route className="w-3 h-3" />
                          {staff.distance}
                        </div>
                        <div className="text-xs text-muted-foreground">Today</div>
                      </div>
                      <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">
                        <Navigation className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-card-foreground">Security Alerts</CardTitle>
              <CardDescription>Geo-fencing violations and security incidents</CardDescription>
            </CardHeader>
            <CardContent>
              {securityAlerts.length > 0 ? (
                <div className="space-y-4">
                  {securityAlerts.map((alert) => (
                    <div
                      key={alert.id}
                      className={`p-4 rounded-lg border ${
                        alert.severity === "high"
                          ? "bg-destructive/10 border-destructive/30"
                          : "bg-warning/10 border-warning/30"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <div
                            className={`p-2 rounded-lg ${
                              alert.severity === "high" ? "bg-destructive/20" : "bg-warning/20"
                            }`}
                          >
                            <AlertTriangle
                              className={`w-5 h-5 ${alert.severity === "high" ? "text-destructive" : "text-warning"}`}
                            />
                          </div>
                          <div>
                            <div className="font-medium text-card-foreground">{alert.message}</div>
                            <div className="text-sm text-muted-foreground">
                              Employee: {alert.employee} • {alert.time}
                            </div>
                          </div>
                        </div>
                        <Badge
                          variant="outline"
                          className={
                            alert.severity === "high"
                              ? "bg-destructive/10 text-destructive border-destructive/30"
                              : "bg-warning/10 text-warning border-warning/30"
                          }
                        >
                          {alert.severity}
                        </Badge>
                      </div>
                      <div className="flex gap-2 mt-3">
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-border text-foreground hover:bg-accent bg-transparent"
                        >
                          View Details
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-border text-foreground hover:bg-accent bg-transparent"
                        >
                          Dismiss
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Shield className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No security alerts at this time</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
