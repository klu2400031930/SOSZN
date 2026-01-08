import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Shield, CheckCircle2, XCircle, RefreshCw } from 'lucide-react';

export default function AdminDashboard({ onLogout }) {
    const [pendingUsers, setPendingUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const fetchPendingUsers = async () => {
        setIsLoading(true);
        try {
            const res = await fetch('http://localhost:5000/api/admin/pending');
            const data = await res.json();
            setPendingUsers(data);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchPendingUsers();
    }, []);

    const handleApprove = async (id) => {
        try {
            await fetch(`http://localhost:5000/api/admin/approve/${id}`, { method: 'PUT' });
            fetchPendingUsers(); // Refresh list
        } catch (error) {
            alert('Failed to approve');
        }
    };

    const handleReject = async (id) => {
        if (!confirm('Are you sure you want to reject and delete this request?')) return;
        try {
            await fetch(`http://localhost:5000/api/admin/reject/${id}`, { method: 'DELETE' });
            fetchPendingUsers();
        } catch (error) {
            alert('Failed to reject');
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 p-6 md:p-12">
            <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">Admin Portal</h1>
                        <p className="text-slate-500">Manage Official Account Requests</p>
                    </div>
                    <div className="flex gap-4">
                        <Button onClick={fetchPendingUsers} variant="outline" className="gap-2">
                            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                            Refresh
                        </Button>
                        <Button onClick={onLogout} variant="ghost" className="text-red-500 hover:text-red-600 hover:bg-red-50">
                            Log Out
                        </Button>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                        <h2 className="font-semibold text-slate-800 flex items-center gap-2">
                            <Shield className="w-5 h-5 text-indigo-600" />
                            Pending Approvals ({pendingUsers.length})
                        </h2>
                    </div>

                    {pendingUsers.length === 0 ? (
                        <div className="p-12 text-center text-slate-400">
                            <CheckCircle2 className="w-12 h-12 mx-auto mb-4 text-slate-300" />
                            <p>No pending requests. All clear!</p>
                        </div>
                    ) : (
                        <div className="divide-y divide-slate-100">
                            {pendingUsers.map(user => (
                                <div key={user._id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50 transition-colors">
                                    <div className="flex items-start gap-4">
                                        <div className={`p-3 rounded-lg ${user.role === 'police' ? 'bg-blue-100 text-blue-600' : 'bg-emerald-100 text-emerald-600'}`}>
                                            <Shield className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-slate-900">{user.stationName}</h3>
                                            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-500 mt-1">
                                                <span className="flex items-center gap-1">
                                                    <span className="font-medium text-slate-700">ID:</span> {user.stationId}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <span className="font-medium text-slate-700">Officer:</span> {user.officerInCharge}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <span className="font-medium text-slate-700">Role:</span> <span className="uppercase text-xs font-bold">{user.role}</span>
                                                </span>
                                            </div>
                                            <div className="text-xs text-slate-400 mt-2">
                                                {user.email} • {user.phone} • {user.district}, {user.state}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex gap-2 self-end md:self-center">
                                        <Button
                                            onClick={() => handleReject(user._id)}
                                            variant="ghost"
                                            className="text-red-500 hover:text-red-600 hover:bg-red-50"
                                        >
                                            <XCircle className="w-5 h-5 mr-1" />
                                            Reject
                                        </Button>
                                        <Button
                                            onClick={() => handleApprove(user._id)}
                                            className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-100"
                                        >
                                            <CheckCircle2 className="w-5 h-5 mr-1" />
                                            Approve
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
