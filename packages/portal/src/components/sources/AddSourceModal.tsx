import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Upload, Globe, FileText, Link, MessageSquare, Loader2 } from 'lucide-react';

interface AddSourceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (source: any) => Promise<void>;
}

type SourceType = 'file' | 'website' | 'text' | 'api';

interface SourceTypeConfig {
  label: string;
  icon: React.ReactNode;
  description: string;
}

const sourceTypes: Record<SourceType, SourceTypeConfig> = {
  file: {
    label: 'File Upload',
    icon: <Upload className="h-4 w-4" />,
    description: 'Upload documents, images, spreadsheets, and more'
  },
  website: {
    label: 'Website',
    icon: <Globe className="h-4 w-4" />,
    description: 'Import content from any website or URL'
  },
  text: {
    label: 'Text Content',
    icon: <FileText className="h-4 w-4" />,
    description: 'Add plain text or markdown content directly'
  },
  api: {
    label: 'API Endpoint',
    icon: <Link className="h-4 w-4" />,
    description: 'Connect to an API endpoint for dynamic content'
  }
};

export function AddSourceModal({ isOpen, onClose, onAdd }: AddSourceModalProps) {
  const [sourceType, setSourceType] = useState<SourceType>('file');
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    url: '',
    text: '',
    apiEndpoint: '',
    apiKey: '',
    crawlDepth: 1,
    file: null as File | null
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const data: any = {
        type: sourceType,
        name: formData.name
      };

      switch (sourceType) {
        case 'file':
          if (!formData.file) {
            alert('Please select a file');
            return;
          }
          data.file = formData.file;
          break;
        case 'website':
          if (!formData.url) {
            alert('Please enter a URL');
            return;
          }
          data.url = formData.url;
          data.crawl_depth = formData.crawlDepth;
          break;
        case 'text':
          if (!formData.text) {
            alert('Please enter some text content');
            return;
          }
          data.content = formData.text;
          break;
        case 'api':
          if (!formData.apiEndpoint) {
            alert('Please enter an API endpoint');
            return;
          }
          data.endpoint = formData.apiEndpoint;
          data.api_key = formData.apiKey;
          break;
      }

      await onAdd(data);
      handleClose();
    } catch (error) {
      console.error('Error adding source:', error);
      alert('Failed to add source');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setFormData({
      name: '',
      url: '',
      text: '',
      apiEndpoint: '',
      apiKey: '',
      crawlDepth: 1,
      file: null
    });
    setSourceType('file');
    onClose();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        file,
        name: prev.name || file.name
      }));
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px] bg-white">
        <DialogHeader>
          <DialogTitle>Add New Source</DialogTitle>
          <DialogDescription>
            Choose a source type and provide the necessary information
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Source Type Selector */}
          <div className="space-y-2">
            <Label htmlFor="source-type">Source Type</Label>
            <Select value={sourceType} onValueChange={(value) => setSourceType(value as SourceType)}>
              <SelectTrigger id="source-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(sourceTypes).map(([type, config]) => (
                  <SelectItem key={type} value={type}>
                    <div className="flex items-center gap-2">
                      {config.icon}
                      <span>{config.label}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-sm text-gray-500">
              {sourceTypes[sourceType].description}
            </p>
          </div>

          {/* Name Field (Common for all) */}
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              placeholder={sourceType === 'website' ? 'My Website' : 'Source name'}
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              required
            />
          </div>

          {/* Dynamic Fields Based on Source Type */}
          {sourceType === 'file' && (
            <div className="space-y-2">
              <Label htmlFor="file">File</Label>
              <Input
                id="file"
                type="file"
                onChange={handleFileChange}
                accept=".pdf,.doc,.docx,.txt,.md,.csv,.xls,.xlsx,.jpg,.jpeg,.png,.gif,.webp,.svg,.rtf,.json,.html,.css,.js"
                required
              />
              <p className="text-xs text-gray-500">
                Supported: PDF, DOC, DOCX, TXT, MD, CSV, Images, and more (Max 10MB)
              </p>
            </div>
          )}

          {sourceType === 'website' && (
            <>
              <div className="space-y-2">
                <Label htmlFor="url">Website URL</Label>
                <Input
                  id="url"
                  type="url"
                  placeholder="https://example.com"
                  value={formData.url}
                  onChange={(e) => setFormData(prev => ({ ...prev, url: e.target.value }))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="crawl-depth">Crawl Depth</Label>
                <Select 
                  value={formData.crawlDepth.toString()} 
                  onValueChange={(value) => setFormData(prev => ({ ...prev, crawlDepth: parseInt(value) }))}
                >
                  <SelectTrigger id="crawl-depth">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">Current page only</SelectItem>
                    <SelectItem value="1">Current page + 1 level deep</SelectItem>
                    <SelectItem value="2">Current page + 2 levels deep</SelectItem>
                    <SelectItem value="3">Current page + 3 levels deep</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-gray-500">
                  How many levels of links to follow from the main page
                </p>
              </div>
            </>
          )}

          {sourceType === 'text' && (
            <div className="space-y-2">
              <Label htmlFor="text">Text Content</Label>
              <Textarea
                id="text"
                placeholder="Enter your text content here..."
                value={formData.text}
                onChange={(e) => setFormData(prev => ({ ...prev, text: e.target.value }))}
                rows={8}
                required
              />
              <p className="text-xs text-gray-500">
                Plain text or markdown format supported
              </p>
            </div>
          )}

          {sourceType === 'api' && (
            <>
              <div className="space-y-2">
                <Label htmlFor="api-endpoint">API Endpoint</Label>
                <Input
                  id="api-endpoint"
                  type="url"
                  placeholder="https://api.example.com/data"
                  value={formData.apiEndpoint}
                  onChange={(e) => setFormData(prev => ({ ...prev, apiEndpoint: e.target.value }))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="api-key">API Key (Optional)</Label>
                <Input
                  id="api-key"
                  type="password"
                  placeholder="Your API key"
                  value={formData.apiKey}
                  onChange={(e) => setFormData(prev => ({ ...prev, apiKey: e.target.value }))}
                />
                <p className="text-xs text-gray-500">
                  Required if the API needs authentication
                </p>
              </div>
            </>
          )}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Adding...
                </>
              ) : (
                'Add Source'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}