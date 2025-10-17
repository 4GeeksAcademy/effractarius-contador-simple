import React from 'react';

function BlackBox({ title, content }) {
    return (
        <div className="card bg-dark text-white p-3 m-3 shadow">
            <h4 className="card-title">{title}</h4>
            <div className="card-text">{content}</div>
        </div>
    );
}

export default BlackBox; 