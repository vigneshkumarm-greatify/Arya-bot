import { useState, useEffect } from 'react';
import { X, Search, Brain, FileText, Clock, Database, CheckCircle, ExternalLink, Eye, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { api } from '@/lib/api';
import { toast } from '@/lib/toast';

interface EmbeddingChunk {
  id: string;
  content: string;
  chunkIndex: number;
  hasEmbedding: boolean;
  metadata: any;
  created: string;
}

interface EmbeddingsStats {
  totalChunks: number;
  chunksWithEmbeddings: number;
  embeddingCoverage: string;
}

interface EmbeddingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  documentId: string;
  documentName: string;
}

export function EmbeddingsModal({ isOpen, onClose, documentId, documentName }: EmbeddingsModalProps) {
  const [chunks, setChunks] = useState<EmbeddingChunk[]>([]);
  const [stats, setStats] = useState<EmbeddingsStats | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [searchNote, setSearchNote] = useState<string>('');
  const [searchError, setSearchError] = useState<string>('');
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searching, setSearching] = useState(false);
  const [showVectors, setShowVectors] = useState<{[key: string]: any}>({});
  const [expandedChunk, setExpandedChunk] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      fetchEmbeddings();
    }
  }, [isOpen, documentId]);

  const fetchEmbeddings = async () => {
    setLoading(true);
    try {
      // Fetch chunks for this specific source
      const response = await api.get(`/documents/${documentId}/chunks`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch embeddings');
      }

      const data = await response.json();
      setChunks(data.chunks || []);
      setStats(data.stats || null);
    } catch (error) {
      console.error('Error fetching embeddings:', error);
      toast.error('Failed to load embeddings');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    setSearching(true);
    setSearchError('');
    setSearchNote('');
    setHasSearched(true);
    
    try {
      const response = await api.post('/embeddings/search', {
        query: searchQuery,
        sourceId: documentId
      });

      if (!response.ok) {
        throw new Error('Search failed');
      }

      const data = await response.json();
      setSearchResults(data.results || []);
      setSearchNote(data.note || '');
      
      if (data.vectorError) {
        setSearchError(data.vectorError);
      }
    } catch (error) {
      console.error('Search error:', error);
      setSearchError(error instanceof Error ? error.message : 'Search failed');
      toast.error('Search failed');
    } finally {
      setSearching(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleOpenFile = async (sourceId: string, sourceName: string) => {
    try {
      // Get the file URL from the backend
      const response = await api.get(`/documents/${sourceId}/download`);
      if (!response.ok) {
        throw new Error('Failed to get file URL');
      }
      
      const data = await response.json();
      if (data.url) {
        // Open the file in a new tab
        window.open(data.url, '_blank');
      } else {
        toast.error('File URL not available');
      }
    } catch (error) {
      console.error('Error opening file:', error);
      toast.error(`Failed to open ${sourceName}`);
    }
  };

  const handleViewVectors = async (chunkId: string) => {
    if (showVectors[chunkId]) {
      // Already loaded, just toggle display
      setExpandedChunk(expandedChunk === chunkId ? null : chunkId);
      return;
    }

    try {
      const response = await api.get(`/embeddings/vectors/${chunkId}`);
      if (!response.ok) {
        throw new Error('Failed to fetch vectors');
      }
      
      const data = await response.json();
      setShowVectors(prev => ({ ...prev, [chunkId]: data.chunk }));
      setExpandedChunk(chunkId);
    } catch (error) {
      console.error('Error fetching vectors:', error);
      toast.error('Failed to load vectors');
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      toast.success('Copied to clipboard');
    }).catch(() => {
      toast.error('Failed to copy');
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <Brain className="h-6 w-6 text-blue-600" />
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Document Embeddings</h2>
              <p className="text-sm text-gray-500">{documentName}</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          {loading ? (
            <div className="text-center py-8">
              <Clock className="h-8 w-8 text-gray-400 mx-auto mb-2 animate-spin" />
              <p className="text-gray-500">Loading embeddings...</p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Stats Cards */}
              {stats && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-2">
                        <Database className="h-4 w-4 text-blue-600" />
                        <div>
                          <p className="text-sm font-medium text-gray-600">Total Chunks</p>
                          <p className="text-2xl font-bold text-gray-900">{stats.totalChunks}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-2">
                        <Brain className="h-4 w-4 text-green-600" />
                        <div>
                          <p className="text-sm font-medium text-gray-600">With Embeddings</p>
                          <p className="text-2xl font-bold text-gray-900">{stats.chunksWithEmbeddings}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-blue-600" />
                        <div>
                          <p className="text-sm font-medium text-gray-600">Coverage</p>
                          <p className="text-2xl font-bold text-gray-900">{stats.embeddingCoverage}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Search Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Test Embedding Search</CardTitle>
                  <CardDescription>
                    Search through this document's content using embeddings
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2 mb-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="Search within this document..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyPress={handleKeyPress}
                        className="pl-10"
                      />
                    </div>
                    <Button 
                      onClick={handleSearch} 
                      disabled={!searchQuery.trim() || searching}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      {searching ? (
                        <Clock className="h-4 w-4 animate-spin" />
                      ) : (
                        <Search className="h-4 w-4" />
                      )}
                    </Button>
                  </div>

                  {/* Search Results */}
                  {hasSearched && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium text-gray-900">Search Results:</h4>
                        {searchNote && (
                          <Badge variant="outline" className="text-xs">
                            {searchNote.includes('Vector') ? 'Vector Search' : 'Text Search'}
                          </Badge>
                        )}
                      </div>
                      
                      {/* Show error if vector search failed */}
                      {searchError && (
                        <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                          <p className="text-sm text-red-700">
                            <strong>Vector Search Error:</strong> {searchError}
                          </p>
                        </div>
                      )}
                      
                      {/* Show note about search type */}
                      {searchNote && (
                        <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                          <p className="text-sm text-blue-700">{searchNote}</p>
                        </div>
                      )}
                      
                      {searchResults.length > 0 ? (
                        <div className="space-y-3">
                          {searchResults.map((result, index) => (
                            <div key={index} className="p-3 bg-gray-50 rounded-lg border">
                              <div className="flex items-start justify-between mb-2">
                                <p className="text-sm text-gray-700 flex-1">{result.content}</p>
                                {result.source?.name && (
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="ml-2 flex-shrink-0 text-xs"
                                    onClick={() => handleOpenFile(result.source_id || documentId, result.source.name)}
                                  >
                                    <ExternalLink className="h-3 w-3 mr-1" />
                                    Open File
                                  </Button>
                                )}
                              </div>
                              <div className="flex items-center gap-2 text-xs text-gray-500">
                                <FileText className="h-3 w-3" />
                                <span>Chunk {result.chunkIndex || 'N/A'}</span>
                                {result.source?.name && (
                                  <span>from {result.source.name}</span>
                                )}
                                {result.similarity && (
                                  <Badge variant="outline" className="text-xs">
                                    {Math.round(result.similarity * 100)}% match
                                  </Badge>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-6 border rounded-lg bg-gray-50">
                          <Search className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                          <p className="text-gray-600 font-medium">No results found</p>
                          <p className="text-sm text-gray-500 mt-1">
                            Try searching for different terms that might be in the document
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Chunks List */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Document Chunks</CardTitle>
                  <CardDescription>
                    All text chunks extracted from this document
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {chunks.length === 0 ? (
                    <div className="text-center py-8">
                      <Brain className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-500">No chunks found for this document</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {chunks.map((chunk, index) => (
                        <div key={chunk.id} className="border rounded-lg p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <Badge variant="outline">
                                Chunk {chunk.chunkIndex + 1}
                              </Badge>
                              {chunk.hasEmbedding ? (
                                <Badge className="bg-green-100 text-green-700">
                                  <Brain className="h-3 w-3 mr-1" />
                                  Embedded
                                </Badge>
                              ) : (
                                <Badge variant="destructive">
                                  No Embedding
                                </Badge>
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              {chunk.hasEmbedding && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="text-xs"
                                  onClick={() => handleViewVectors(chunk.id)}
                                >
                                  <Eye className="h-3 w-3 mr-1" />
                                  View Vectors
                                </Button>
                              )}
                              <Button
                                variant="outline"
                                size="sm"
                                className="text-xs"
                                onClick={() => handleOpenFile(documentId, documentName)}
                              >
                                <ExternalLink className="h-3 w-3 mr-1" />
                                Open File
                              </Button>
                              <span className="text-xs text-gray-500">
                                {new Date(chunk.created).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                          
                          <div className="bg-gray-50 rounded p-3 mb-2">
                            <p className="text-sm text-gray-700 leading-relaxed">
                              {chunk.content}
                            </p>
                          </div>

                          {/* Vector Display */}
                          {expandedChunk === chunk.id && showVectors[chunk.id] && (
                            <div className="border rounded-lg p-3 mb-2 bg-blue-50">
                              <div className="flex items-center justify-between mb-2">
                                <h5 className="text-sm font-medium text-gray-900">Embedding Vector</h5>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="text-xs"
                                  onClick={() => copyToClipboard(JSON.stringify(showVectors[chunk.id].embeddingPreview?.fullVector))}
                                >
                                  <Copy className="h-3 w-3 mr-1" />
                                  Copy Full Vector
                                </Button>
                              </div>
                              
                              {showVectors[chunk.id].embeddingPreview && (
                                <div className="space-y-2 text-xs">
                                  <div className="grid grid-cols-2 gap-4">
                                    <div>
                                      <p className="font-medium text-gray-700">Dimensions:</p>
                                      <p className="text-blue-600">{showVectors[chunk.id].embeddingPreview.dimensions}</p>
                                    </div>
                                    <div>
                                      <p className="font-medium text-gray-700">Vector Type:</p>
                                      <p className="text-blue-600">OpenAI text-embedding-ada-002</p>
                                    </div>
                                  </div>
                                  
                                  <div>
                                    <p className="font-medium text-gray-700 mb-1">First 10 dimensions:</p>
                                    <div className="bg-white p-2 rounded border font-mono text-xs overflow-x-auto">
                                      [{showVectors[chunk.id].embeddingPreview.first10.map((val: number, idx: number) => 
                                        <span key={idx} className="text-gray-600">
                                          {val.toFixed(6)}{idx < 9 ? ', ' : ''}
                                        </span>
                                      )}...]
                                    </div>
                                  </div>
                                  
                                  <div>
                                    <p className="font-medium text-gray-700 mb-1">Last 10 dimensions:</p>
                                    <div className="bg-white p-2 rounded border font-mono text-xs overflow-x-auto">
                                      [...{showVectors[chunk.id].embeddingPreview.last10.map((val: number, idx: number) => 
                                        <span key={idx} className="text-gray-600">
                                          {val.toFixed(6)}{idx < 9 ? ', ' : ''}
                                        </span>
                                      )}]
                                    </div>
                                  </div>
                                  
                                  <div className="pt-2 border-t">
                                    <p className="text-gray-500 text-xs">
                                      💡 These are semantic representations of the text content. Similar concepts will have similar vector values.
                                    </p>
                                  </div>
                                </div>
                              )}
                            </div>
                          )}
                          
                          <div className="flex items-center justify-between text-xs text-gray-500">
                            <span>{chunk.content.length} characters</span>
                            {chunk.metadata && (
                              <span>
                                {Object.keys(chunk.metadata).length} metadata fields
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}