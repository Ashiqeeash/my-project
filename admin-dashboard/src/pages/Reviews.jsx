import React, { useEffect, useState } from 'react';
import api from '../api';
import { Star, Trash, Check, ChevronRight, Search, Filter } from 'lucide-react';
import ConfirmationModal from '../components/ConfirmationModal';

const Reviews = () => {
    const [reviews, setReviews] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    // Modal State
    const [modalConfig, setModalConfig] = useState({
        isOpen: false,
        title: '',
        message: '',
        type: 'confirm',
        onConfirm: () => { }
    });

    const openModal = (config) => {
        setModalConfig({ ...config, isOpen: true });
    };

    const closeModal = () => {
        setModalConfig(prev => ({ ...prev, isOpen: false }));
    };

    const fetchReviews = async () => {
        try {
            const res = await api.get('/reviews');
            setReviews(res.data);
        } catch (err) {
            console.error("Error fetching reviews:", err);
        }
    };

    useEffect(() => {
        fetchReviews();
    }, []);

    const handleUpdateStatus = async (id, status) => {
        openModal({
            title: 'Update Review',
            message: `Are you sure you want to ${status.toLowerCase()} this review?`,
            type: 'confirm',
            confirmText: 'Confirm',
            onConfirm: async () => {
                setIsSaving(true);
                try {
                    await api.put(`/reviews/${id}`, { status });
                    fetchReviews();
                } catch (err) {
                    console.error("Error updating review status:", err);
                } finally {
                    setIsSaving(false);
                }
            }
        });
    };

    const handleDelete = async (id) => {
        openModal({
            title: 'Delete Review',
            message: 'Are you sure you want to delete this review?',
            type: 'danger',
            confirmText: 'Delete',
            onConfirm: async () => {
                setIsSaving(true);
                try {
                    await api.delete(`/reviews/${id}`);
                    fetchReviews();
                } catch (err) {
                    console.error("Error deleting review:", err);
                } finally {
                    setIsSaving(false);
                }
            }
        });
    };

    const filteredReviews = reviews.filter(r =>
        (r.user_name && r.user_name.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (r.comment && r.comment.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (r.product_name && r.product_name.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="reviews-page">
            <div className="page-header">
                <h2 style={{ fontSize: '24px', fontWeight: '700' }}>Reviews</h2>
                <div className="breadcrumb">
                    <span>Home</span>
                    <ChevronRight size={14} />
                    <span className="active">Reviews</span>
                </div>
            </div>

            <div className="table-container">
                <div className="table-control-bar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                        <h3 style={{ fontSize: '18px', fontWeight: '600' }}>Customer Reviews</h3>
                        <p style={{ fontSize: '14px', color: '#64748b' }}>Manage product feedback from customers.</p>
                    </div>
                </div>

                <div className="table-control-bar" style={{ borderBottom: 'none', paddingBottom: '0' }}>
                    <div className="search-input-group">
                        <Search size={18} color="#64748b" />
                        <input
                            placeholder="Search reviews..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button className="btn-outline">
                        <Filter size={16} /> Filter
                    </button>
                </div>

                <div style={{ padding: '20px' }}>
                    <table>
                        <thead>
                            <tr>
                                <th style={{ width: '50px' }}><div className="checkbox-wrapper"></div></th>
                                <th>Product</th>
                                <th>Customer</th>
                                <th>Rating</th>
                                <th>Comment</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th style={{ textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredReviews.length > 0 ? (
                                filteredReviews.map(r => (
                                    <tr key={r.id}>
                                        <td><div className="checkbox-wrapper"></div></td>
                                        <td style={{ fontWeight: '500' }}>{r.product_name}</td>
                                        <td>{r.user_name}</td>
                                        <td>
                                            <div style={{ display: 'flex', gap: '2px', color: '#f59e0b' }}>
                                                {[...Array(5)].map((_, i) => (
                                                    <Star key={i} size={14} fill={i < r.rating ? "#f59e0b" : "none"} />
                                                ))}
                                            </div>
                                        </td>
                                        <td style={{ maxWidth: '300px' }}><p style={{ fontSize: '13px', color: '#64748b' }}>{r.comment}</p></td>
                                        <td>{new Date(r.created_at).toLocaleDateString()}</td>
                                        <td>
                                            <span className={r.status === 'Published' ? 'badge-success' : 'badge-danger'}>
                                                {r.status}
                                            </span>
                                        </td>
                                        <td style={{ textAlign: 'right' }}>
                                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                                                {r.status !== 'Published' && (
                                                    <button
                                                        onClick={() => handleUpdateStatus(r.id, 'Published')}
                                                        title="Publish"
                                                        style={{ border: 'none', background: 'none', color: '#10b981', cursor: 'pointer' }}
                                                    >
                                                        <Check size={18} />
                                                    </button>
                                                )}
                                                <button
                                                    onClick={() => handleDelete(r.id)}
                                                    title="Delete"
                                                    style={{ border: 'none', background: 'none', color: '#ef4444', cursor: 'pointer' }}
                                                >
                                                    <Trash size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="8" style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>No reviews found</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <ConfirmationModal
                isOpen={modalConfig.isOpen}
                onClose={closeModal}
                onConfirm={modalConfig.onConfirm}
                title={modalConfig.title}
                message={modalConfig.message}
                type={modalConfig.type}
                confirmText={modalConfig.confirmText}
                isLoading={isSaving}
            />
        </div>
    );
};

export default Reviews;
