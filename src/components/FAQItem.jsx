import React from 'react';

const FAQItem = ({ question, answer }) => {
    return (
        <div className="border-b border-slate-200 pb-4">
            <h4 className="font-bold text-lg mb-2 text-slate-800">{question}</h4>
            <p className="text-slate-600">{answer}</p>
        </div>
    );
};

export default FAQItem;