import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchMindMaps, createMindMap, deleteMindMap, duplicateMindMap } from '../store/slices/mindMapSlice';
import LoadingSpinner from '../components/UI/LoadingSpinner';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { mindMaps, loading, pagination } = useSelector((state) => state.mindMap);
  const [search, setSearch] = useState('');

  useEffect(() => {
    dispatch(fetchMindMaps({ page: 1, limit: 12 }));
  }, [dispatch]);

  const handleSearch = (e) => {
    e.preventDefault();
    dispatch(fetchMindMaps({ page: 1, limit: 12, search }));
  };

  const handleCreate = async () => {
    await dispatch(
      createMindMap({
        title: 'Untitled Mind Map',
        description: '',
        nodes: [],
        connections: [],
        tags: [],
        isPublic: false,
      })
    );
  };

  const handleDelete = (id) => dispatch(deleteMindMap(id));
  const handleDuplicate = (id) => dispatch(duplicateMindMap(id));

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <button onClick={handleCreate} className="btn btn-primary">New Mind Map</button>
        </div>

        <form onSubmit={handleSearch} className="mb-6">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Search your mind maps..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input flex-1"
            />
            <button className="btn btn-outline" type="submit">Search</button>
          </div>
        </form>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <LoadingSpinner size="lg" />
          </div>
        ) : mindMaps.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <p className="text-gray-600 mb-4">No mind maps yet.</p>
            <button onClick={handleCreate} className="btn btn-primary">Create your first map</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mindMaps.map((mm) => (
              <div key={mm._id} className="card">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{mm.title}</h3>
                    <p className="text-sm text-gray-500">Last modified {new Date(mm.lastModified).toLocaleString()}</p>
                  </div>
                  {mm.isPublic && (
                    <span className="px-2 py-1 text-xs rounded bg-green-100 text-green-700">Public</span>
                  )}
                </div>
                {mm.description && (
                  <p className="text-gray-700 mt-3">{mm.description}</p>
                )}
                <div className="mt-4 flex items-center gap-2">
                  <Link to={`/mindmap/${mm._id}`} className="btn btn-outline">Open</Link>
                  <button onClick={() => handleDuplicate(mm._id)} className="btn btn-outline">Duplicate</button>
                  <button onClick={() => handleDelete(mm._id)} className="btn btn-outline text-red-600">Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {pagination.total > 12 && (
          <div className="mt-8 flex justify-center gap-2">
            <button
              className="btn btn-outline"
              disabled={!pagination.hasPrev}
              onClick={() => dispatch(fetchMindMaps({ page: pagination.current - 1, limit: 12, search }))}
            >
              Previous
            </button>
            <span className="px-3 py-2 text-sm text-gray-600">Page {pagination.current} of {pagination.pages}</span>
            <button
              className="btn btn-outline"
              disabled={!pagination.hasNext}
              onClick={() => dispatch(fetchMindMaps({ page: pagination.current + 1, limit: 12, search }))}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;