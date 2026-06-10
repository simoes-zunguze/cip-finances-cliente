import React from 'react';


const Col: React.FC = ({ children }) => {
    return (
        <div className='col'>
            {children}
        </div>
    );
}

export default Col;