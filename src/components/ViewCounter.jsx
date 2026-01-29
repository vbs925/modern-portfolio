import React, { useEffect, useState } from 'react';
import { FaEye } from 'react-icons/fa';

const ViewCounter = () => {
    const [views, setViews] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        const fetchViews = async () => {
            try {
                const response = await fetch(
                    'https://api.counterapi.dev/v1/modern-portfolio-varun-2026/visits/up'
                );

                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }

                const data = await response.json();
                setViews(data.count);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching view count:', err);
                setError(true);
                setLoading(false);
            }
        };

        fetchViews();
    }, []);

    if (error) return null; // Don't show anything if there's an error

    return (
        <div className="flex items-center justify-center gap-2 mt-4 text-text-secondary font-mono text-sm opacity-80 hover:opacity-100 transition-opacity duration-300">
            <FaEye className="text-text-accent" />
            <span>
                {loading ? 'Counting...' : `${views} views`}
            </span>
        </div>
    );
};

export default ViewCounter;
