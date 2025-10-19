import React from 'react';
import type { ChatMessage } from '../types';

interface ChatDisplayProps {
  chatHistory: ChatMessage[];
  isLoading: boolean;
}

const UserIcon: React.FC = () => (
    <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
        U
    </div>
);

const ModelIcon: React.FC = () => (
    <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
        AI
    </div>
);

const renderMarkdown = (content: string) => {
    const RAG_REGEX = /\[RAG:\s*([^\]]+)\]/g;

    // FIX: Replaced JSX.Element with React.ReactElement to resolve "Cannot find namespace 'JSX'" error.
    const renderWithRAG = (text: string, keyPrefix: string): (string | React.ReactElement)[] => {
        const parts = text.split(RAG_REGEX);
        return parts.map((part, i) => {
            if (i % 2 === 1) { // This is the captured source
                return (
                    <span key={`${keyPrefix}-${i}`} className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 ml-1">
                        <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
                        {part}
                    </span>
                );
            }
            return part;
        });
    };
    
    const lines = content.split('\n');
    // FIX: Replaced JSX.Element with React.ReactElement to resolve "Cannot find namespace 'JSX'" error.
    const elements: React.ReactElement[] = [];
    let listItems: string[] = [];
    let listType: 'disc' | 'decimal' | null = null;
    let tableRows: string[][] = [];
    let tableHeaders: string[] = [];

    const flushList = () => {
        if (listItems.length > 0) {
            const ListTag = listType === 'decimal' ? 'ol' : 'ul';
            elements.push(
                <ListTag key={`list-${elements.length}`} className={`ml-5 list-${listType}`}>
                    {listItems.map((item, idx) => <li key={idx}>{renderWithRAG(item, `li-${idx}`)}</li>)}
                </ListTag>
            );
            listItems = [];
            listType = null;
        }
    };

    const flushTable = () => {
        if (tableHeaders.length > 0) {
             elements.push(
                <div key={`table-container-${elements.length}`} className="overflow-x-auto my-4">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-100">
                                {tableHeaders.map((header, hIndex) => (
                                    <th key={hIndex} className="border border-gray-300 px-3 py-2 font-semibold text-sm">{renderWithRAG(header, `th-${hIndex}`)}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {tableRows.map((row, rIndex) => (
                                <tr key={rIndex} className="hover:bg-gray-50">
                                    {row.map((cell, cIndex) => (
                                        <td key={cIndex} className="border border-gray-300 px-3 py-2">{renderWithRAG(cell, `td-${rIndex}-${cIndex}`)}</td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            );
            tableHeaders = [];
            tableRows = [];
        }
    };

    lines.forEach((line, index) => {
        const isTableLine = line.trim().startsWith('|') && line.trim().endsWith('|');
        const isTableSeparator = /\|-*\|/.test(line.replace(/ /g, ''));

        if (isTableLine) {
            flushList();
            const cells = line.split('|').slice(1, -1).map(c => c.trim());
            if (tableHeaders.length === 0) {
                tableHeaders = cells;
            } else if (!isTableSeparator) {
                tableRows.push(cells);
            }
            return;
        }
        
        flushTable();

        if (line.startsWith('### ')) {
            flushList();
            elements.push(<h3 key={index} className="font-semibold text-base mt-4 mb-2">{renderWithRAG(line.substring(4), `h3-${index}`)}</h3>);
        } else if (line.startsWith('## ')) {
            flushList();
            elements.push(<h2 key={index} className="font-bold text-lg mt-5 mb-2 border-b pb-1">{renderWithRAG(line.substring(3), `h2-${index}`)}</h2>);
        } else if (line.startsWith('# ')) {
            flushList();
            elements.push(<h1 key={index} className="font-bold text-xl mt-6 mb-3 border-b-2 pb-2">{renderWithRAG(line.substring(2), `h1-${index}`)}</h1>);
        } else if (line.startsWith('- ') || line.startsWith('* ')) {
            if (listType !== 'disc') { flushList(); listType = 'disc'; }
            listItems.push(line.substring(2));
        } else if (/^\d+\.\s/.test(line)) {
            if (listType !== 'decimal') { flushList(); listType = 'decimal'; }
            listItems.push(line.replace(/^\d+\.\s/, ''));
        } else if (line.trim() === '') {
            flushList();
             if (elements.length > 0 && elements[elements.length - 1].type !== 'br') {
                elements.push(<br key={index} />);
            }
        } else {
            flushList();
            elements.push(<p key={index} className="mb-2">{renderWithRAG(line, `p-${index}`)}</p>);
        }
    });

    flushList();
    flushTable();

    return <>{elements}</>;
};


const MarkdownRenderer: React.FC<{ content: string }> = ({ content }) => {
    return <div className="prose prose-sm max-w-none text-gray-800">{renderMarkdown(content)}</div>;
};


export const ChatDisplay: React.FC<ChatDisplayProps> = ({ chatHistory, isLoading }) => {
  return (
    <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        {chatHistory.length === 0 && !isLoading && (
            <div className="text-center text-gray-500 mt-10">
                <h2 className="text-2xl font-semibold">AI Medical Simulator</h2>
                <p>Fill in patient details, upload files, and ask a question to begin analysis.</p>
            </div>
        )}
        <div className="space-y-6">
          {chatHistory.map((message, index) => (
            <div key={index} className={`flex items-start gap-4 ${message.role === 'user' ? 'justify-end' : ''}`}>
              {message.role === 'model' && <ModelIcon />}
              <div className={`p-4 rounded-lg max-w-2xl ${
                  message.role === 'user'
                    ? 'bg-blue-500 text-white'
                    : 'bg-white shadow-md border border-gray-200'
                }`}>
                {message.files.length > 0 && (
                  <div className="mb-2 flex flex-wrap gap-2">
                    {message.files.map((fileSrc, fIndex) => (
                      <img key={fIndex} src={fileSrc} alt="uploaded content" className="w-24 h-24 rounded-md object-cover" />
                    ))}
                  </div>
                )}
                 {message.role === 'model' ? <MarkdownRenderer content={message.text} /> : <p>{message.text}</p>}
              </div>
               {message.role === 'user' && <UserIcon />}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-start gap-4">
              <ModelIcon />
              <div className="p-4 rounded-lg bg-white shadow-md border border-gray-200">
                <div className="flex items-center space-x-2 text-gray-600">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                  <span>Analyzing...</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
