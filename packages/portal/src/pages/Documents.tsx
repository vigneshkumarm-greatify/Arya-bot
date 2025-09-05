import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AddSourceModal } from '@/components/sources/AddSourceModal';
import { ProcessingDetailsModal } from '@/components/processing/ProcessingDetailsModal';
import { EmbeddingsModal } from '@/components/embeddings/EmbeddingsModal';
import { toast } from '@/lib/toast';
import { api } from '@/lib/api';
import { 
  Upload, 
  FileText, 
  Search, 
  Filter, 
  Trash2, 
  MoreVertical,
  CheckCircle,
  Clock,
  AlertCircle,
  X,
  Globe,
  Link,
  Image,
  FileSpreadsheet,
  Code,
  File,
  RefreshCw,
  Brain,
  ExternalLink
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

interface Document {
  id: string;
  name: string;
  size: number;
  type: string;
  status: 'processing' | 'completed' | 'failed';
  progress?: number;
  created_at: string;
  page_count?: number;
}

export function DocumentsPage() {
  const { organization } = useAuth();
  const [documents, setDocuments] = useState<Document[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFiles, setSelectedFiles] = useState<Set<string>>(new Set());
  const [showAddModal, setShowAddModal] = useState(false);
  const [showProcessingModal, setShowProcessingModal] = useState(false);
  const [selectedDocumentForProcessing, setSelectedDocumentForProcessing] = useState<Document | null>(null);
  const [showEmbeddingsModal, setShowEmbeddingsModal] = useState(false);
  const [selectedDocumentForEmbeddings, setSelectedDocumentForEmbeddings] = useState<Document | null>(null);
  const [uploadProgress, setUploadProgress] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  // Fetch documents on mount
  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      const response = await api.get('/documents');
      
      if (!response.ok) {
        throw new Error('Failed to fetch documents');
      }
      
      const data = await response.json();
      setDocuments(data.documents);
    } catch (error) {
      console.error('Error fetching documents:', error);
      toast.error('Failed to load documents');
    } finally {
      setLoading(false);
    }
  };

  const handleAddSource = async (sourceData: any) => {
    try {
      const formData = new FormData();
      formData.append('type', sourceData.type);
      formData.append('name', sourceData.name);
      
      // Add type-specific fields
      if (sourceData.type === 'file' && sourceData.file) {
        formData.append('file', sourceData.file);
      } else if (sourceData.type === 'website') {
        formData.append('url', sourceData.url || '');
        formData.append('crawl_depth', sourceData.crawl_depth?.toString() || '1');
      } else if (sourceData.type === 'text') {
        formData.append('content', sourceData.content || '');
      } else if (sourceData.type === 'api') {
        formData.append('endpoint', sourceData.endpoint || '');
        formData.append('api_key', sourceData.api_key || '');
      }

      const response = await api.post('/documents/add-source', formData);

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to add source');
      }

      const data = await response.json();
      toast.success(data.message);
      
      // Refresh documents list
      fetchDocuments();
    } catch (error) {
      console.error('Error adding source:', error);
      toast.error(error instanceof Error ? error.message : 'Failed to add source');
    }
  };


  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusIcon = (status: Document['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'processing':
        return <Clock className="h-4 w-4 text-blue-500" />;
      case 'failed':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
    }
  };

  const getStatusBadge = (status: Document['status']) => {
    switch (status) {
      case 'completed':
        return <Badge variant="success">Ready</Badge>;
      case 'processing':
        return <Badge variant="default">Processing</Badge>;
      case 'failed':
        return <Badge variant="destructive">Failed</Badge>;
    }
  };

  const getFileIcon = (fileType: string) => {
    const imageTypes = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'];
    const spreadsheetTypes = ['csv', 'xls', 'xlsx'];
    const codeTypes = ['js', 'json', 'html', 'css'];
    
    if (fileType === 'website') return <Globe className="h-8 w-8 text-gray-400" />;
    if (imageTypes.includes(fileType)) return <Image className="h-8 w-8 text-gray-400" />;
    if (spreadsheetTypes.includes(fileType)) return <FileSpreadsheet className="h-8 w-8 text-gray-400" />;
    if (codeTypes.includes(fileType)) return <Code className="h-8 w-8 text-gray-400" />;
    if (['pdf', 'doc', 'docx', 'txt', 'md', 'rtf'].includes(fileType)) return <FileText className="h-8 w-8 text-gray-400" />;
    
    return <File className="h-8 w-8 text-gray-400" />;
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedFiles(new Set(documents.map(doc => doc.id)));
    } else {
      setSelectedFiles(new Set());
    }
  };

  const handleSelectDocument = (docId: string) => {
    const newSelected = new Set(selectedFiles);
    if (newSelected.has(docId)) {
      newSelected.delete(docId);
    } else {
      newSelected.add(docId);
    }
    setSelectedFiles(newSelected);
  };

  const handleDeleteDocument = async (docId: string) => {
    try {
      const response = await api.delete(`/documents/${docId}`);

      if (!response.ok) {
        throw new Error('Failed to delete document');
      }

      const data = await response.json();
      toast.success(data.message);
      
      // Update local state
      setDocuments(prev => prev.filter(doc => doc.id !== docId));
      setSelectedFiles(prev => {
        const newSet = new Set(prev);
        newSet.delete(docId);
        return newSet;
      });
    } catch (error) {
      console.error('Error deleting document:', error);
      toast.error('Failed to delete document');
    }
  };

  const handleRetryProcessing = async (docId: string) => {
    try {
      const response = await api.post(`/documents/${docId}/retry`);

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to retry processing');
      }

      const data = await response.json();
      toast.success('Document processing retry initiated');
      
      // Update local state to show processing status
      setDocuments(prev => prev.map(doc => 
        doc.id === docId 
          ? { ...doc, status: 'processing' as const }
          : doc
      ));
    } catch (error) {
      console.error('Error retrying document processing:', error);
      toast.error(error instanceof Error ? error.message : 'Failed to retry processing');
    }
  };

  const handleBulkDelete = async () => {
    try {
      const response = await api.post('/documents/bulk-delete', { ids: Array.from(selectedFiles) });

      if (!response.ok) {
        throw new Error('Failed to delete documents');
      }

      const data = await response.json();
      toast.success(data.message);
      
      // Update local state
      setDocuments(prev => prev.filter(doc => !selectedFiles.has(doc.id)));
      setSelectedFiles(new Set());
    } catch (error) {
      console.error('Error deleting documents:', error);
      toast.error('Failed to delete documents');
    }
  };

  const handleViewProcessing = (document: Document) => {
    setSelectedDocumentForProcessing(document);
    setShowProcessingModal(true);
  };

  const handleViewEmbeddings = (document: Document) => {
    setSelectedDocumentForEmbeddings(document);
    setShowEmbeddingsModal(true);
  };

  const handleViewFile = async (document: Document) => {
    try {
      const response = await api.get(`/documents/${document.id}/download`);
      if (!response.ok) {
        throw new Error('Failed to get file URL');
      }
      
      const data = await response.json();
      if (data.url) {
        window.open(data.url, '_blank');
      } else {
        toast.error('File URL not available');
      }
    } catch (error) {
      console.error('Error opening file:', error);
      toast.error(`Failed to open ${document.name}`);
    }
  };

  const filteredDocuments = documents.filter(doc =>
    doc.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Documents</h1>
        <p className="text-gray-600">
          Upload and manage documents for your chatbot's knowledge base
        </p>
      </div>

      {/* Add Source Button */}
      <div className="mb-8">
        <Button 
          onClick={() => setShowAddModal(true)}
          className="bg-primary-600 hover:bg-primary-700"
          size="lg"
        >
          <Upload className="h-4 w-4 mr-2" />
          Add New Source
        </Button>
      </div>

      {/* Search and Actions Bar */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search documents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          {selectedFiles.size > 0 && (
            <Button 
              variant="destructive" 
              onClick={handleBulkDelete}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete ({selectedFiles.size})
            </Button>
          )}
        </div>
      </div>

      {/* Documents List */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>All Documents</CardTitle>
              <CardDescription>
                {filteredDocuments.length} document{filteredDocuments.length !== 1 ? 's' : ''} in your knowledge base
              </CardDescription>
            </div>
            {documents.length > 0 && (
              <input
                type="checkbox"
                checked={selectedFiles.size === documents.length}
                onChange={(e) => handleSelectAll(e.target.checked)}
                className="h-4 w-4 rounded border-gray-300"
              />
            )}
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-500">Loading documents...</p>
            </div>
          ) : filteredDocuments.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <p className="text-gray-500">No documents uploaded yet</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {filteredDocuments.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between p-4 hover:bg-gray-50"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <input
                      type="checkbox"
                      checked={selectedFiles.has(doc.id)}
                      onChange={() => handleSelectDocument(doc.id)}
                      className="h-4 w-4 rounded border-gray-300"
                    />
                    {getFileIcon(doc.type)}
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-medium text-gray-900">
                          {doc.name}
                        </h4>
                        {getStatusIcon(doc.status)}
                      </div>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="text-xs text-gray-500">
                          {formatFileSize(doc.size)}
                        </span>
                        {doc.page_count && (
                          <span className="text-xs text-gray-500">
                            {doc.page_count} pages
                          </span>
                        )}
                        <span className="text-xs text-gray-500">
                          {formatDate(doc.created_at)}
                        </span>
                      </div>
                      {doc.status === 'processing' && (
                        <div className="mt-2 flex items-center gap-2">
                          <Progress value={doc.progress || 50} className="h-1 flex-1" />
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => handleViewProcessing(doc)}
                            className="text-xs h-6 px-2"
                          >
                            View Details
                          </Button>
                        </div>
                      )}
                      {doc.status === 'failed' && (
                        <div className="mt-2">
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => handleViewProcessing(doc)}
                            className="text-xs h-6 px-2 text-red-600"
                          >
                            View Error Details
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {getStatusBadge(doc.status)}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className='bg-white'>
                        <DropdownMenuItem onClick={() => handleViewFile(doc)}>
                          <ExternalLink className="mr-2 h-4 w-4" />
                          View File
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleViewProcessing(doc)}>
                          <FileText className="mr-2 h-4 w-4" />
                          View Processing Details
                        </DropdownMenuItem>
                        {doc.status === 'completed' && (
                          <DropdownMenuItem onClick={() => handleViewEmbeddings(doc)}>
                            <Brain className="mr-2 h-4 w-4" />
                            View Embeddings
                          </DropdownMenuItem>
                        )}
                        {doc.status === 'failed' && (
                          <DropdownMenuItem
                            className="text-blue-600"
                            onClick={() => handleRetryProcessing(doc.id)}
                          >
                            <RefreshCw className="mr-2 h-4 w-4" />
                            Retry Processing
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem
                          className="text-red-600"
                          onClick={() => handleDeleteDocument(doc.id)}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add Source Modal */}
      <AddSourceModal 
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={handleAddSource}
      />

      {/* Processing Details Modal */}
      {selectedDocumentForProcessing && (
        <ProcessingDetailsModal
          isOpen={showProcessingModal}
          onClose={() => {
            setShowProcessingModal(false);
            setSelectedDocumentForProcessing(null);
          }}
          documentId={selectedDocumentForProcessing.id}
          documentName={selectedDocumentForProcessing.name}
          documentType={selectedDocumentForProcessing.type}
        />
      )}

      {/* Embeddings Modal */}
      {selectedDocumentForEmbeddings && (
        <EmbeddingsModal
          isOpen={showEmbeddingsModal}
          onClose={() => {
            setShowEmbeddingsModal(false);
            setSelectedDocumentForEmbeddings(null);
          }}
          documentId={selectedDocumentForEmbeddings.id}
          documentName={selectedDocumentForEmbeddings.name}
        />
      )}
    </div>
  );
}