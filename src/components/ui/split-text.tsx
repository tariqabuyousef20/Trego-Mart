'use client'
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface SplitTextProps {
    text: string;
    className?: string;
}

export default function SplitText({ text, className }: SplitTextProps) {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    if (!isClient) {
        return <span className={className}>{text}</span>;
    }

    const letters = text.split('');

    return (
        <span className={className}>
            {letters.map((letter, index) => (
                <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.5,
                        delay: index * 0.05,
                        ease: "easeOut"
                    }}
                    className="inline-block"
                >
                    {letter === ' ' ? '\u00A0' : letter}
                </motion.span>
            ))}
        </span>
    );
}
