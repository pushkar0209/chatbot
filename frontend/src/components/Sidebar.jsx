import React, { useState } from 'react';
import { Upload, FileText, MessageSquare, Plus, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';
import { uploadDocument } from '../api';

const Sidebar = ({ onNewChat }) => {
    const [uploading, setUploading] = useState(false);
    const [status, setStatus] = useState(null);

    const handleFileUpload = async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        setUploading(true);
        setStatus(null);
        try {
            await uploadDocument(file);
            setStatus({ type: 'success', msg: 'Ready to chat!' });
            setTimeout(() => setStatus(null), 3000);
        } catch (error) {
            setStatus({ type: 'error', msg: 'Upload failed.' });
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="w-72 glass-panel h-full flex flex-col p-6 text-gray-300 relative overflow-hidden transition-all duration-300">
            {/* Ambient Background Glow */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />

            {/* Logo Area */}
            <div className="flex items-center gap-3 mb-10 relative z-10 group">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/30 group-hover:scale-105 transition-transform duration-300">
                    <Sparkles size={20} className="text-white" />
                </div>
                <div>
                    <h1 className="font-bold text-xl text-white tracking-tight">Aurora<span className="text-primary-glow">Chat</span></h1>
                    <p className="text-[10px] text-gray-500 font-medium tracking-wider uppercase">Enterprise RAG</p>
                </div>
            </div>

            {/* Main Action */}
            <button
                onClick={onNewChat}
                className="group relative flex items-center justify-center gap-2 w-full p-3.5 rounded-xl bg-gradient-to-r from-primary to-primary-hover text-white font-medium shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 z-10 overflow-hidden"
            >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <Plus size={18} />
                <span>New Conversation</span>
            </button>

            <div className="my-8 h-px bg-gradient-to-r from-transparent via-gray-700/50 to-transparent" />

            {/* Drop Zone */}
            <div className="mb-6 relative z-10">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4 px-1">Knowledge Source</h3>
                <label className={`relative flex flex-col items-center justify-center w-full h-36 border border-dashed rounded-2xl transition-all duration-300 cursor-pointer overflow-hidden group ${uploading ? 'border-primary bg-primary/5' : 'border-gray-700 hover:border-primary/50 hover:bg-gray-800/30'
                    }`}>
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                    <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4 relative z-10">
                        {uploading ? (
                            <div className="animate-spin mb-3">
                                <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full" />
                            </div>
                        ) : (
                            <Upload className="w-8 h-8 mb-3 text-gray-500 group-hover:text-primary-glow group-hover:scale-110 transition-all duration-300" />
                        )}
                        <p className="text-sm font-medium text-gray-400 group-hover:text-gray-300 transition-colors">
                            {uploading ? 'Ingesting Content...' : 'Drop PDF or Click'}
                        </p>
                        <p className="text-[10px] text-gray-600 mt-1 pb-1">Supports PDF, TXT, DOCX</p>
                    </div>
                    <input type="file" className="hidden" onChange={handleFileUpload} accept=".pdf,.txt,.docx" disabled={uploading} />
                </label>

                {status && (
                    <div className={`mt-3 text-xs font-medium flex items-center justify-center gap-2 p-2 rounded-lg animate-fade-in ${status.type === 'success' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
                        }`}>
                        {status.type === 'success' ? <CheckCircle size={14} /> : <AlertCircle size={14} />}
                        {status.msg}
                    </div>
                )}
            </div>

            {/* Recents */}
            <div className="flex-1 overflow-y-auto relative z-10 px-1 -mx-2">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 px-3">History</h3>
                <div className="space-y-1">
                    <div className="group p-2.5 mx-2 rounded-xl hover:bg-white/5 cursor-pointer text-sm flex items-center gap-3 text-gray-400 hover:text-white transition-all duration-200 border border-transparent hover:border-white/5">
                        <MessageSquare size={16} className="text-gray-500 group-hover:text-primary transition-colors" />
                        <span className="truncate">Project Guidelines</span>
                    </div>
                </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-800/50 text-[10px] text-center text-gray-600">
                v0.2.0 • Aurora UI
            </div>
        </div>
    );
};

export default Sidebar;
