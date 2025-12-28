import { useState, useEffect } from "react";
import { Save, Palette, DollarSign, Bell, Shield } from "lucide-react";
import { api } from "../../../utils/api";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Switch } from "../ui/switch";

export function AdminSettings() {
  const [settings, setSettings] = useState({
    siteName: "",
    primaryColor: "#000000",
    accentColor: "#000000",
    entryFee: "",
    maxPlayers: "",
    emailNotifications: false,
    smsNotifications: false,
    autoPublishResults: false,
    requirePaymentConfirmation: false,
  });

  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const data = await api.get("/make-server-69541524/settings");
      if (data && typeof data !== 'string') setSettings(prev => ({ ...prev, ...data }));
      else if (typeof data === 'string' && data.includes('404')) setError('Settings endpoint not available. Deploy functions or run locally.');
      else setError('Failed to fetch settings');
    } catch (e) {
      console.error("Error fetching settings:", e);
      setError("Failed to fetch settings");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      setError(null);
      const res = await api.post("/make-server-69541524/settings", settings);
      if (res && res.success) {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      } else if (typeof res === 'string' && res.includes('404')) {
        setError('Settings save failed: endpoint not available. Deploy functions or run locally.');
      } else {
        setError("Failed to save settings");
      }
    } catch (e) {
      console.error("Error saving settings:", e);
      setError("Failed to save settings");
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl mb-2" style={{ fontWeight: 700 }}>Settings</h1>
        <p className="text-muted-foreground">Configure your tournament platform</p>
      </div>

      {saved && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="pt-6">
            <p className="text-green-700" style={{ fontWeight: 600 }}>✓ Settings saved successfully!</p>
          </CardContent>
        </Card>
      )}

      {error && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="pt-6">
            <p className="text-red-700" style={{ fontWeight: 600 }}>⚠️ {error}</p>
          </CardContent>
        </Card>
      )}

      {loading && (
        <div className="flex items-center justify-center py-8">
          <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-muted-foreground ml-4">Loading settings...</p>
        </div>
      )}

      {/* Branding Settings */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="w-5 h-5 text-primary" />
            Branding & Appearance
          </CardTitle>
          <CardDescription>Customize the look and feel of your platform</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="siteName">Site Name</Label>
            <Input
              id="siteName"
              value={settings.siteName}
              onChange={(e) => setSettings(prev => ({ ...prev, siteName: e.target.value }))}
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="primaryColor">Primary Color</Label>
              <div className="flex gap-2">
                <Input
                  id="primaryColor"
                  type="color"
                  value={settings.primaryColor}
                  onChange={(e) => setSettings(prev => ({ ...prev, primaryColor: e.target.value }))}
                  className="w-20 h-10"
                />
                <Input
                  value={settings.primaryColor}
                  onChange={(e) => setSettings(prev => ({ ...prev, primaryColor: e.target.value }))}
                  className="flex-1"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="accentColor">Accent Color</Label>
              <div className="flex gap-2">
                <Input
                  id="accentColor"
                  type="color"
                  value={settings.accentColor}
                  onChange={(e) => setSettings(prev => ({ ...prev, accentColor: e.target.value }))}
                  className="w-20 h-10"
                />
                <Input
                  value={settings.accentColor}
                  onChange={(e) => setSettings(prev => ({ ...prev, accentColor: e.target.value }))}
                  className="flex-1"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tournament Settings */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-accent" />
            Tournament Configuration
          </CardTitle>
          <CardDescription>Set default tournament parameters</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="entryFee">Default Entry Fee (ZAR)</Label>
              <Input
                id="entryFee"
                type="number"
                value={settings.entryFee}
                onChange={(e) => setSettings(prev => ({ ...prev, entryFee: e.target.value }))}
                placeholder="500"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="maxPlayers">Default Max Players</Label>
              <Input
                id="maxPlayers"
                type="number"
                value={settings.maxPlayers}
                onChange={(e) => setSettings(prev => ({ ...prev, maxPlayers: e.target.value }))}
                placeholder="32"
              />
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-4">
            <p className="text-sm text-yellow-900">
              <span style={{ fontWeight: 700 }}>Payment Integration:</span> Stripe/PayFast integration placeholders ready. 
              Configure payment gateway credentials in production environment.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-blue-600" />
            Notifications
          </CardTitle>
          <CardDescription>Manage notification preferences</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
            <div>
              <p style={{ fontWeight: 600 }}>Email Notifications</p>
              <p className="text-sm text-muted-foreground">Send email updates to players</p>
            </div>
            <Switch
              checked={settings.emailNotifications}
              onCheckedChange={(checked) => setSettings(prev => ({ ...prev, emailNotifications: checked }))}
            />
          </div>
          
          <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
            <div>
              <p style={{ fontWeight: 600 }}>SMS Notifications</p>
              <p className="text-sm text-muted-foreground">Send SMS updates to players</p>
            </div>
            <Switch
              checked={settings.smsNotifications}
              onCheckedChange={(checked) => setSettings(prev => ({ ...prev, smsNotifications: checked }))}
            />
          </div>
        </CardContent>
      </Card>

      {/* Advanced Settings */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-purple-600" />
            Advanced Options
          </CardTitle>
          <CardDescription>Configure advanced platform features</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
            <div>
              <p style={{ fontWeight: 600 }}>Auto-Publish Results</p>
              <p className="text-sm text-muted-foreground">Automatically publish match results</p>
            </div>
            <Switch
              checked={settings.autoPublishResults}
              onCheckedChange={(checked) => setSettings(prev => ({ ...prev, autoPublishResults: checked }))}
            />
          </div>
          
          <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
            <div>
              <p style={{ fontWeight: 600 }}>Require Payment Confirmation</p>
              <p className="text-sm text-muted-foreground">Verify payments before registration</p>
            </div>
            <Switch
              checked={settings.requirePaymentConfirmation}
              onCheckedChange={(checked) => setSettings(prev => ({ ...prev, requirePaymentConfirmation: checked }))}
            />
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button 
          onClick={handleSave}
          className="bg-primary hover:bg-primary/90 text-white px-8"
          size="lg"
        >
          <Save className="w-5 h-5 mr-2" />
          Save Settings
        </Button>
      </div>
    </div>
  );
}
