import React from 'react';
import '../../../../app/shared/components/loader/loader.component.scss';

const Loader: React.FC = () => {
    return (
        <div className="loading-section">
            <div className="loader">Loading...</div>
        </div>
    );
};

export default Loader;
