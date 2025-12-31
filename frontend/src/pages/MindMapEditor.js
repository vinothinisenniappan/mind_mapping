import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { Stage, Layer, Group, Rect, Text, Line } from 'react-konva';
import { v4 as uuidv4 } from 'uuid';
import LoadingSpinner from '../components/UI/LoadingSpinner';
import { fetchMindMap, updateMindMap } from '../store/slices/mindMapSlice';

const NODE_WIDTH = 160;
const NODE_HEIGHT = 80;

const MindMapEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentMindMap, loading, saving } = useSelector((state) => state.mindMap);
  const containerRef = useRef(null);
  const [stageSize, setStageSize] = useState({ width: 1200, height: 700 });
  const [nodes, setNodes] = useState([]);
  const [connections, setConnections] = useState([]);

  useEffect(() => {
    dispatch(fetchMindMap(id));
  }, [dispatch, id]);

  useEffect(() => {
    const onResize = () => {
      if (containerRef.current) {
        const { clientWidth, clientHeight } = containerRef.current;
        setStageSize({ width: clientWidth, height: clientHeight });
      }
    };
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (currentMindMap) {
      setNodes(currentMindMap.nodes || []);
      setConnections(currentMindMap.connections || []);
    }
  }, [currentMindMap]);

  const addNode = () => {
    const newNode = {
      id: uuidv4(),
      text: 'New Node',
      x: Math.round(stageSize.width / 2 - NODE_WIDTH / 2),
      y: Math.round(stageSize.height / 2 - NODE_HEIGHT / 2),
      width: NODE_WIDTH,
      height: NODE_HEIGHT,
      color: '#1f2937',
      backgroundColor: '#ffffff',
      fontSize: 14,
      fontWeight: 'normal',
      borderRadius: 8,
      isRoot: false,
    };
    setNodes((prev) => [...prev, newNode]);
  };

  const save = async () => {
    if (!currentMindMap) return;
    await dispatch(
      updateMindMap({ id: currentMindMap._id, data: { ...currentMindMap, nodes, connections } })
    ).unwrap().catch(() => {});
  };

  const centerOf = (node) => ({ x: node.x + (node.width || NODE_WIDTH) / 2, y: node.y + (node.height || NODE_HEIGHT) / 2 });

  const connectionLines = useMemo(() => {
    const byId = new Map(nodes.map((n) => [n.id, n]));
    return connections
      .map((c) => {
        const s = byId.get(c.source);
        const t = byId.get(c.target);
        if (!s || !t) return null;
        const sc = centerOf(s);
        const tc = centerOf(t);
        return { id: c.id, points: [sc.x, sc.y, tc.x, tc.y], color: c.color || '#95a5a6', strokeWidth: c.strokeWidth || 2, style: c.style || 'solid' };
      })
      .filter(Boolean);
  }, [nodes, connections]);

  if (loading && !currentMindMap) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="h-screen bg-gray-50">
      <div className="h-full flex flex-col">
        <div className="bg-white border-b border-gray-200 p-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-gray-900">Mind Map Editor</h1>
          <div className="flex items-center gap-2">
            <button className="btn btn-outline" onClick={() => navigate('/dashboard')}>Back</button>
            <button className="btn btn-outline" onClick={addNode}>Add Node</button>
            <button className="btn btn-primary" disabled={saving} onClick={save}>{saving ? 'Saving…' : 'Save'}</button>
          </div>
        </div>
        <div ref={containerRef} className="flex-1 p-4">
          <div className="h-full bg-white rounded-lg shadow border border-gray-200">
            {currentMindMap ? (
              <Stage width={stageSize.width} height={stageSize.height} style={{ width: '100%', height: '100%' }}>
                <Layer>
                  {connectionLines.map((ln) => (
                    <Line
                      key={ln.id}
                      points={ln.points}
                      stroke={ln.color}
                      strokeWidth={ln.strokeWidth}
                      dashEnabled={ln.style === 'dashed' || ln.style === 'dotted'}
                      dash={ln.style === 'dotted' ? [2, 6] : ln.style === 'dashed' ? [8, 8] : []}
                    />
                  ))}

                  {nodes.map((node) => (
                    <Group
                      key={node.id}
                      draggable
                      x={node.x}
                      y={node.y}
                      onDragEnd={(e) => {
                        const { x, y } = e.target.position();
                        setNodes((prev) => prev.map((n) => (n.id === node.id ? { ...n, x, y } : n)));
                      }}
                    >
                      <Rect
                        width={node.width || NODE_WIDTH}
                        height={node.height || NODE_HEIGHT}
                        fill={node.backgroundColor || '#ffffff'}
                        stroke={node.color || '#1f2937'}
                        cornerRadius={node.borderRadius || 8}
                        shadowBlur={4}
                      />
                      <Text
                        text={node.text}
                        width={node.width || NODE_WIDTH}
                        height={node.height || NODE_HEIGHT}
                        align="center"
                        verticalAlign="middle"
                        fontSize={node.fontSize || 14}
                        fontStyle={node.fontWeight === 'bold' ? 'bold' : 'normal'}
                        fill={node.color || '#1f2937'}
                      />
                    </Group>
                  ))}
                </Layer>
              </Stage>
            ) : (
              <div className="h-full flex items-center justify-center">
                <p className="text-gray-500">No mind map loaded</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MindMapEditor;