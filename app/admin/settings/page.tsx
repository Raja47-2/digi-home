'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { getSettings, updateSettings } from '@/lib/actions/admin';
import { Save } from 'lucide-react';

export default function SettingsPage() {
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [settings, setSettings] = useState<any>({});

  useEffect(() => {
    getSettings().then(data => {
      const formattedSettings = data.reduce((acc: any, setting: any) => {
        acc[setting.key] = setting.value;
        return acc;
      }, {});
      setSettings(formattedSettings);
      setFetching(false);
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    const formData = new FormData(e.currentTarget);
    const updates = Array.from(formData.entries()).map(([key, value]) => ({
      key,
      value: value.toString(),
    }));

    try {
      await updateSettings(updates);
      setMessage({ type: 'success', text: 'Settings updated successfully.' });
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to update settings.' });
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <div className="p-8">Loading settings...</div>;

  return (
    <div className="space-y-6 pt-16 lg:pt-0 max-w-4xl mx-auto pb-12">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Site Settings</h1>
        <p className="text-muted-foreground">Manage global information displayed across your website.</p>
      </div>

      {message.text && (
        <div className={`p-4 rounded-md border ${message.type === 'success' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Business Information</CardTitle>
            <CardDescription>Core details about DigB HOME.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="businessName">Business Name</Label>
                <Input id="businessName" name="businessName" defaultValue={settings.businessName || 'DigB HOME'} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tagline">Tagline</Label>
                <Input id="tagline" name="tagline" defaultValue={settings.tagline || 'Lodging & Boarding'} />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="aboutText">About Us (Short)</Label>
              <Textarea 
                id="aboutText" 
                name="aboutText" 
                defaultValue={settings.aboutText || ''} 
                className="min-h-[100px]"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Contact Details</CardTitle>
            <CardDescription>How customers can reach you.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="phone1">Primary Phone</Label>
                <Input id="phone1" name="phone1" defaultValue={settings.phone1 || ''} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone2">Secondary Phone</Label>
                <Input id="phone2" name="phone2" defaultValue={settings.phone2 || ''} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" name="email" type="email" defaultValue={settings.email || ''} />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="address">Physical Address</Label>
              <Textarea id="address" name="address" defaultValue={settings.address || 'Swati Complex, Gandhi Chowk, Brajarajnagar, Jharsuguda, Odisha'} />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="mapsUrl">Google Maps Embed URL (src only)</Label>
              <Input id="mapsUrl" name="mapsUrl" defaultValue={settings.mapsUrl || ''} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Social Media Links</CardTitle>
            <CardDescription>Leave blank to hide the icon.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="socialFacebook">Facebook URL</Label>
                <Input id="socialFacebook" name="socialFacebook" defaultValue={settings.socialFacebook || ''} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="socialInstagram">Instagram URL</Label>
                <Input id="socialInstagram" name="socialInstagram" defaultValue={settings.socialInstagram || ''} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="socialTwitter">Twitter / X URL</Label>
                <Input id="socialTwitter" name="socialTwitter" defaultValue={settings.socialTwitter || ''} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="socialYoutube">YouTube URL</Label>
                <Input id="socialYoutube" name="socialYoutube" defaultValue={settings.socialYoutube || ''} />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end sticky bottom-6 z-10">
          <Button type="submit" size="lg" disabled={loading} className="bg-red-600 hover:bg-red-700 shadow-lg">
            <Save className="mr-2 h-5 w-5" />
            {loading ? 'Saving...' : 'Save All Settings'}
          </Button>
        </div>
      </form>
    </div>
  );
}
