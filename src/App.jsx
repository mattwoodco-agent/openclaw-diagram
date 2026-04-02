import React, { useCallback, useState } from 'react';
import {
  ReactFlow,
  useNodesState,
  useEdgesState,
  addEdge,
  Background,
  Controls,
  MiniMap,
  Panel,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Bot, MessageSquare, Zap, Shield, Database, Globe, Cpu, Users } from 'lucide-react';

const nodeTypes = {};

const initialNodes = [
  // Core OpenClaw Gateway
  {
    id: 'gateway',
    type: 'default',
    position: { x: 400, y: 50 },
    data: {
      label: (
        <div className="flex items-center gap-2 p-2">
          <Zap className="w-5 h-5 text-blue-500" />
          <div>
            <div className="font-bold">OpenClaw Gateway</div>
            <div className="text-xs text-gray-600">Central orchestration hub</div>
          </div>
        </div>
      ),
    },
    style: {
      background: '#3b82f6',
      color: 'white',
      border: '2px solid #1e40af',
      borderRadius: '12px',
      width: 200,
    },
  },

  // AI Agents
  {
    id: 'agents',
    type: 'default',
    position: { x: 100, y: 200 },
    data: {
      label: (
        <div className="flex items-center gap-2 p-2">
          <Bot className="w-5 h-5 text-green-500" />
          <div>
            <div className="font-bold">AI Agents</div>
            <div className="text-xs text-gray-600">Claude, GPT, Gemini, etc.</div>
          </div>
        </div>
      ),
    },
    style: {
      background: '#10b981',
      color: 'white',
      border: '2px solid #059669',
      borderRadius: '12px',
      width: 180,
    },
  },

  // Communication Channels
  {
    id: 'channels',
    type: 'default',
    position: { x: 700, y: 200 },
    data: {
      label: (
        <div className="flex items-center gap-2 p-2">
          <MessageSquare className="w-5 h-5 text-purple-500" />
          <div>
            <div className="font-bold">Chat Channels</div>
            <div className="text-xs text-gray-600">Telegram, Discord, WhatsApp</div>
          </div>
        </div>
      ),
    },
    style: {
      background: '#8b5cf6',
      color: 'white',
      border: '2px solid #7c3aed',
      borderRadius: '12px',
      width: 180,
    },
  },

  // Tools & Skills
  {
    id: 'tools',
    type: 'default',
    position: { x: 100, y: 350 },
    data: {
      label: (
        <div className="flex items-center gap-2 p-2">
          <Cpu className="w-5 h-5 text-orange-500" />
          <div>
            <div className="font-bold">Tools & Skills</div>
            <div className="text-xs text-gray-600">File ops, web, code, APIs</div>
          </div>
        </div>
      ),
    },
    style: {
      background: '#f97316',
      color: 'white',
      border: '2px solid #ea580c',
      borderRadius: '12px',
      width: 180,
    },
  },

  // Security & Permissions
  {
    id: 'security',
    type: 'default',
    position: { x: 400, y: 350 },
    data: {
      label: (
        <div className="flex items-center gap-2 p-2">
          <Shield className="w-5 h-5 text-red-500" />
          <div>
            <div className="font-bold">Security Layer</div>
            <div className="text-xs text-gray-600">Permissions & sandboxing</div>
          </div>
        </div>
      ),
    },
    style: {
      background: '#ef4444',
      color: 'white',
      border: '2px solid #dc2626',
      borderRadius: '12px',
      width: 180,
    },
  },

  // Memory & State
  {
    id: 'memory',
    type: 'default',
    position: { x: 700, y: 350 },
    data: {
      label: (
        <div className="flex items-center gap-2 p-2">
          <Database className="w-5 h-5 text-cyan-500" />
          <div>
            <div className="font-bold">Memory & State</div>
            <div className="text-xs text-gray-600">Session persistence</div>
          </div>
        </div>
      ),
    },
    style: {
      background: '#06b6d4',
      color: 'white',
      border: '2px solid #0891b2',
      borderRadius: '12px',
      width: 180,
    },
  },

  // External Services
  {
    id: 'external',
    type: 'default',
    position: { x: 400, y: 500 },
    data: {
      label: (
        <div className="flex items-center gap-2 p-2">
          <Globe className="w-5 h-5 text-indigo-500" />
          <div>
            <div className="font-bold">External Services</div>
            <div className="text-xs text-gray-600">GitHub, Google, APIs</div>
          </div>
        </div>
      ),
    },
    style: {
      background: '#6366f1',
      color: 'white',
      border: '2px solid #4f46e5',
      borderRadius: '12px',
      width: 180,
    },
  },

  // Users
  {
    id: 'users',
    type: 'default',
    position: { x: 400, y: -100 },
    data: {
      label: (
        <div className="flex items-center gap-2 p-2">
          <Users className="w-5 h-5 text-pink-500" />
          <div>
            <div className="font-bold">Users</div>
            <div className="text-xs text-gray-600">You and your team</div>
          </div>
        </div>
      ),
    },
    style: {
      background: '#ec4899',
      color: 'white',
      border: '2px solid #db2777',
      borderRadius: '12px',
      width: 180,
    },
  },
];

const initialEdges = [
  // User to Gateway
  {
    id: 'e1',
    source: 'users',
    target: 'gateway',
    animated: true,
    style: { strokeWidth: 2, stroke: '#3b82f6' },
    label: 'Commands',
  },

  // Gateway to Agents
  {
    id: 'e2',
    source: 'gateway',
    target: 'agents',
    animated: true,
    style: { strokeWidth: 2, stroke: '#10b981' },
    label: 'Prompts',
  },

  // Gateway to Channels
  {
    id: 'e3',
    source: 'gateway',
    target: 'channels',
    animated: true,
    style: { strokeWidth: 2, stroke: '#8b5cf6' },
    label: 'Messages',
  },

  // Agents to Tools
  {
    id: 'e4',
    source: 'agents',
    target: 'tools',
    animated: true,
    style: { strokeWidth: 2, stroke: '#f97316' },
    label: 'Tool calls',
  },

  // Gateway to Security
  {
    id: 'e5',
    source: 'gateway',
    target: 'security',
    style: { strokeWidth: 2, stroke: '#ef4444' },
    label: 'Auth',
  },

  // Gateway to Memory
  {
    id: 'e6',
    source: 'gateway',
    target: 'memory',
    style: { strokeWidth: 2, stroke: '#06b6d4' },
    label: 'State',
  },

  // Tools to External
  {
    id: 'e7',
    source: 'tools',
    target: 'external',
    animated: true,
    style: { strokeWidth: 2, stroke: '#6366f1' },
    label: 'API calls',
  },

  // Security to External
  {
    id: 'e8',
    source: 'security',
    target: 'external',
    style: { strokeWidth: 2, stroke: '#ef4444' },
    label: 'Permissions',
  },
];

function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedInfo, setSelectedInfo] = useState(null);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onNodeClick = useCallback((event, node) => {
    const nodeInfo = {
      gateway: {
        title: 'OpenClaw Gateway',
        description: 'The central orchestration hub that manages all communication between users, AI agents, and external services. It handles routing, security, session management, and tool execution.',
        features: ['Session management', 'Tool orchestration', 'Security enforcement', 'Message routing']
      },
      agents: {
        title: 'AI Agents',
        description: 'Multiple AI models (Claude, GPT, Gemini, etc.) that can be dynamically selected based on task requirements. Each agent has access to tools and can spawn sub-agents for complex workflows.',
        features: ['Multi-model support', 'Dynamic selection', 'Sub-agent spawning', 'Tool access']
      },
      channels: {
        title: 'Chat Channels',
        description: 'Unified interface for multiple communication platforms including Telegram, Discord, WhatsApp, Slack, and more. Enables seamless multi-platform agent interaction.',
        features: ['Multi-platform support', 'Real-time messaging', 'Rich media support', 'Group chat handling']
      },
      tools: {
        title: 'Tools & Skills',
        description: 'Extensible toolkit including file operations, web browsing, code execution, API integrations, and custom skills. Tools are sandboxed and permission-controlled.',
        features: ['File system access', 'Web automation', 'Code execution', 'Custom skills']
      },
      security: {
        title: 'Security Layer',
        description: 'Comprehensive security framework with permission management, sandboxing, audit trails, and user approval workflows for sensitive operations.',
        features: ['Permission system', 'Sandboxed execution', 'Audit logging', 'Approval workflows']
      },
      memory: {
        title: 'Memory & State',
        description: 'Persistent memory system that maintains context across sessions, stores user preferences, and enables long-term learning and relationship building.',
        features: ['Session persistence', 'Context retention', 'User preferences', 'Learning storage']
      },
      external: {
        title: 'External Services',
        description: 'Integrations with external APIs and services including GitHub, Google Workspace, cloud providers, and custom APIs. All interactions are permission-controlled.',
        features: ['API integrations', 'Cloud services', 'Authentication', 'Rate limiting']
      },
      users: {
        title: 'Users',
        description: 'Individual users and teams who interact with OpenClaw through various channels. Each user has their own workspace, preferences, and permission settings.',
        features: ['Personal workspaces', 'Team collaboration', 'Custom permissions', 'Multi-channel access']
      }
    };
    setSelectedInfo(nodeInfo[node.id]);
  }, []);

  return (
    <div style={{ width: '100vw', height: '100vh', fontFamily: 'Inter, sans-serif' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        nodeTypes={nodeTypes}
        fitView
      >
        <Controls />
        <MiniMap />
        <Background variant="dots" gap={12} size={1} />
        
        <Panel position="top-left" className="bg-white p-4 rounded-lg shadow-lg max-w-md">
          <h1 className="text-2xl font-bold mb-2 text-gray-800">OpenClaw Architecture</h1>
          <p className="text-sm text-gray-600 mb-3">
            An AI agent framework that connects multiple AI models to various communication platforms
            with secure tool access and persistent memory.
          </p>
          <p className="text-xs text-gray-500">
            Click on any component to learn more about its role in the system.
          </p>
        </Panel>

        {selectedInfo && (
          <Panel position="top-right" className="bg-white p-4 rounded-lg shadow-lg max-w-sm">
            <h3 className="text-lg font-bold mb-2 text-gray-800">{selectedInfo.title}</h3>
            <p className="text-sm text-gray-600 mb-3">{selectedInfo.description}</p>
            <div className="space-y-1">
              <h4 className="text-sm font-semibold text-gray-700">Key Features:</h4>
              {selectedInfo.features.map((feature, index) => (
                <div key={index} className="text-xs text-gray-600">• {feature}</div>
              ))}
            </div>
            <button 
              onClick={() => setSelectedInfo(null)}
              className="mt-3 text-xs text-blue-600 hover:text-blue-800"
            >
              Close
            </button>
          </Panel>
        )}

        <Panel position="bottom-center" className="bg-white p-3 rounded-lg shadow-lg">
          <div className="flex items-center gap-4 text-xs text-gray-600">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-blue-500 rounded"></div>
              <span>Core System</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-green-500 rounded"></div>
              <span>AI Layer</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-purple-500 rounded"></div>
              <span>Communication</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-orange-500 rounded"></div>
              <span>Tools</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-red-500 rounded"></div>
              <span>Security</span>
            </div>
          </div>
        </Panel>
      </ReactFlow>
    </div>
  );
}

export default App;