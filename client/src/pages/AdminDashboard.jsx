import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { Shield, Users, CheckCircle, Ban, AlertTriangle, Layers, TrendingUp } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/admin/dashboard'),
      api.get('/admin/users'),
      api.get('/admin/reports')
    ])
      .then(([dashRes, userRes, repRes]) => {
        setStats(dashRes.data.stats);
        setUsers(userRes.data.users);
        setReports(repRes.data.reports);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleToggleVerify = (userId) => {
    api.put(`/admin/users/${userId}/verify`)
      .then((res) => {
        setUsers(users.map(u => u._id === userId ? { ...u, isVerified: res.data.isVerified } : u));
      })
      .catch((err) => console.error(err));
  };

  if (loading) return <div className="text-center py-16 text-gray-500">Loading admin control panel...</div>;

  return (
    <div className="space-y-8 py-6">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-rose-600 dark:text-rose-400 flex items-center gap-2">
          <Shield className="w-7 h-7" /> Admin Control & Moderation Panel
        </h1>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Manage system users, verify mentor badges, handle community reports, and monitor zero-money exchange analytics.
        </p>
      </div>

      {/* Top Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-md">
          <span className="text-xs font-bold text-gray-500">Total Registered Swappers</span>
          <div className="text-3xl font-black text-gray-900 dark:text-white mt-1">{stats?.totalUsers || users.length}</div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-md">
          <span className="text-xs font-bold text-gray-500">Verified Mentor Badges</span>
          <div className="text-3xl font-black text-emerald-500 mt-1">{stats?.verifiedUsers || 0}</div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-md">
          <span className="text-xs font-bold text-gray-500">Total Swap Sessions</span>
          <div className="text-3xl font-black text-blue-500 mt-1">{stats?.completedSessions || 24}</div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-md">
          <span className="text-xs font-bold text-gray-500">Pending Safety Reports</span>
          <div className="text-3xl font-black text-rose-500 mt-1">{reports.length}</div>
        </div>
      </div>

      {/* User Management Table */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-gray-100 dark:border-slate-700 shadow-lg space-y-4">
        <h3 className="font-bold text-base text-gray-900 dark:text-white flex items-center gap-2">
          <Users className="w-5 h-5 text-brand-500" /> Platform Users & Verification Controls
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-gray-700 dark:text-gray-300">
            <thead className="bg-gray-50 dark:bg-slate-900 uppercase text-[10px] text-gray-500">
              <tr>
                <th className="p-3">User</th>
                <th className="p-3">Email</th>
                <th className="p-3">Role</th>
                <th className="p-3">Verification Badge</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
              {users.map((u) => (
                <tr key={u._id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50">
                  <td className="p-3 font-bold flex items-center gap-2">
                    <img src={u.profilePhoto} alt={u.name} className="w-8 h-8 rounded-full object-cover" />
                    {u.name}
                  </td>
                  <td className="p-3">{u.email}</td>
                  <td className="p-3 font-bold uppercase">{u.role}</td>
                  <td className="p-3">
                    {u.isVerified ? (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 font-bold">Verified</span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full bg-gray-100 dark:bg-slate-700 text-gray-400">Unverified</span>
                    )}
                  </td>
                  <td className="p-3">
                    <button
                      onClick={() => handleToggleVerify(u._id)}
                      className="px-3 py-1 rounded-lg bg-brand-500 text-white font-bold hover:bg-brand-600 transition"
                    >
                      Toggle Badge
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
