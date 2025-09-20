import React from 'react';
import '../css/component-css/PromptCard.css';

interface PromptCardProps {
    title: string;
    prompt: string;
    tags: string[];
}

const PromptCard: React.FC<PromptCardProps> = ({ title, prompt, tags }) => {
    return (
        <div className="prompt-card">
            <h2 className="prompt-card__title">{title}</h2>
            <p className="prompt-card__prompt">{prompt}</p>
            <div className="prompt-card__tags">
                {tags.map((tag, idx) => (
                    <span key={idx} className="prompt-card__tag">
                        #{tag}
                    </span>
                ))}
            </div>
        </div>
    );
};

export default PromptCard;