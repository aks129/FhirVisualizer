import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface JsonExplorerProps {
  data: any;
  name?: string;
  level?: number;
}

interface JsonNodeProps {
  data: any;
  keyName: string;
  level: number;
  isLast?: boolean;
}

const JsonNode: React.FC<JsonNodeProps> = ({ data, keyName, level, isLast = false }) => {
  const [isExpanded, setIsExpanded] = useState(level < 2);
  const indent = level * 24;

  const getValueType = (value: any): string => {
    if (value === null) return 'null';
    if (Array.isArray(value)) return 'array';
    return typeof value;
  };

  const getValueColor = (type: string): string => {
    switch (type) {
      case 'string': return 'text-green-600';
      case 'number': return 'text-red-500';
      case 'boolean': return 'text-yellow-600';
      case 'null': return 'text-gray-500';
      default: return 'text-gray-700';
    }
  };

  const isExpandable = (value: any): boolean => {
    return (typeof value === 'object' && value !== null) || Array.isArray(value);
  };

  const toggleExpanded = () => {
    if (isExpandable(data)) {
      setIsExpanded(!isExpanded);
    }
  };

  const renderValue = (value: any, type: string) => {
    if (type === 'string') {
      return `"${value}"`;
    }
    if (type === 'null') {
      return 'null';
    }
    return String(value);
  };

  const getPreview = (value: any): string => {
    if (Array.isArray(value)) {
      return `[${value.length} item${value.length !== 1 ? 's' : ''}]`;
    }
    if (typeof value === 'object' && value !== null) {
      const keys = Object.keys(value);
      return `{${keys.length} propert${keys.length !== 1 ? 'ies' : 'y'}}`;
    }
    return '';
  };

  return (
    <div className="font-mono text-sm">
      <div 
        className={`flex items-center hover:bg-gray-50 rounded cursor-pointer py-1 ${
          isExpandable(data) ? 'select-none' : ''
        }`}
        style={{ paddingLeft: `${indent}px` }}
        onClick={toggleExpanded}
      >
        {isExpandable(data) && (
          <div className="w-4 flex justify-center">
            {isExpanded ? (
              <ChevronDown className="h-3 w-3 text-gray-400" />
            ) : (
              <ChevronRight className="h-3 w-3 text-gray-400" />
            )}
          </div>
        )}
        {!isExpandable(data) && <div className="w-4" />}
        
        <span className="text-purple-600 font-semibold mr-1">"{keyName}"</span>
        <span className="text-gray-500 mr-1">:</span>
        
        {!isExpandable(data) ? (
          <span className={getValueColor(getValueType(data))}>
            {renderValue(data, getValueType(data))}
          </span>
        ) : (
          <>
            <span className="text-gray-500 mr-2">
              {Array.isArray(data) ? '[' : '{'}
            </span>
            {!isExpanded && (
              <span className="text-gray-400 text-xs">
                {getPreview(data)}
              </span>
            )}
            {!isExpanded && (
              <span className="text-gray-500 ml-1">
                {Array.isArray(data) ? ']' : '}'}
              </span>
            )}
          </>
        )}
      </div>

      {isExpandable(data) && isExpanded && (
        <div>
          {Array.isArray(data) ? (
            data.map((item, index) => (
              <JsonNode
                key={index}
                data={item}
                keyName={`${index}`}
                level={level + 1}
                isLast={index === data.length - 1}
              />
            ))
          ) : (
            Object.entries(data).map(([key, value], index, entries) => (
              <JsonNode
                key={key}
                data={value}
                keyName={key}
                level={level + 1}
                isLast={index === entries.length - 1}
              />
            ))
          )}
          <div 
            className="text-gray-500"
            style={{ paddingLeft: `${indent}px` }}
          >
            {Array.isArray(data) ? ']' : '}'}
            {!isLast && ','}
          </div>
        </div>
      )}
    </div>
  );
};

export const JsonExplorer: React.FC<JsonExplorerProps> = ({ 
  data, 
  name = 'root', 
  level = 0 
}) => {
  const { toast } = useToast();

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(data, null, 2));
      toast({
        title: "JSON Copied!",
        description: "The JSON data has been copied to your clipboard.",
      });
    } catch (err) {
      toast({
        title: "Copy Failed",
        description: "Unable to copy JSON to clipboard.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="w-full">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Sample JSON</h3>
        <Button
          variant="outline"
          size="sm"
          onClick={copyToClipboard}
          className="flex items-center gap-2"
        >
          <Copy className="h-4 w-4" />
          Copy JSON
        </Button>
      </div>
      
      <div className="bg-white rounded-lg border border-gray-200 p-4 max-h-96 overflow-y-auto">
        <JsonNode data={data} keyName={name} level={level} />
      </div>
    </div>
  );
};
