import React, { useState } from 'react';

export const Exercise3 = () => {
    const [squaresList, setSquaresList] = useState<number[]>([]);
    const [currentInput, setCurrentInput] = useState("");

    const handleTextChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
        const value = event.target.value;
        if (value === "0" || value === "1" || value === "") {
            setCurrentInput(value);
        }
    };

    const handleAddSquare = () => {
        const num = parseInt(currentInput, 10);
        if (num === 0 || num === 1) {
            setSquaresList([...squaresList, num]);
            setCurrentInput("");
        }
    };

    const handleClearSquares = () => {
        setSquaresList([]);
        setCurrentInput("");
    };

    const styles: { [key: string]: React.CSSProperties } = {
        container: {
            padding: '1rem',
            backgroundColor: 'white',
            borderRadius: '8px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            maxWidth: '500px',
            margin: '2rem auto',
            fontFamily: 'Arial, sans-serif'
        },
        title: {
            fontSize: '1.5rem',
            fontWeight: 'bold',
            marginBottom: '1rem',
            color: '#5B21B6'
        },
        inputArea: {
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '1rem'
        },
        textarea: {
            padding: '0.5rem',
            width: '4rem',
            height: '3rem',
            textAlign: 'center',
            fontSize: '1.5rem',
            border: '1px solid #D1D5DB',
            borderRadius: '6px'
        },
        button: {
            padding: '0.8rem 1rem',
            color: 'white',
            fontWeight: '600',
            borderRadius: '6px',
            border: 'none',
            cursor: 'pointer'
        },
        addButton: {
            backgroundColor: '#7C3AED',
        },
        clearButton: {
            backgroundColor: '#6B7280',
        },
        disabledButton: {
            backgroundColor: '#D1D5DB',
            cursor: 'not-allowed'
        },
        resultsContainer: {
            padding: '1rem',
            backgroundColor: '#F9FAFB',
            borderRadius: '6px',
            minHeight: '6rem',
            border: '1px solid #E5E7EB'
        },
        squaresRow: {
            display: 'flex',
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: '8px'
        },
        squareBase: {
            height: '3rem',
            width: '3rem',
            borderRadius: '6px',
        },
        greenSquare: {
            backgroundColor: '#10B981'
        },
        yellowSquare: {
            backgroundColor: '#F59E0B'
        }
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>Exercise 3: Ряд квадратів</h2>
            <p style={{ marginBottom: '1rem' }}>Введіть 0 (жовтий) або 1 (зелений) і натисніть "Додати".</p>

            <div style={styles.inputArea}>
                <textarea
                    value={currentInput}
                    onChange={handleTextChange}
                    maxLength={1}
                    style={styles.textarea}
                />
                <button
                    onClick={handleAddSquare}
                    disabled={currentInput === ""}
                    style={{
                        ...styles.button,
                        ...(currentInput === "" ? styles.disabledButton : styles.addButton)
                    }}
                >
                    Додати
                </button>
                <button
                    onClick={handleClearSquares}
                    style={{...styles.button, ...styles.clearButton}}
                >
                    Очистити
                </button>
            </div>

            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.5rem' }}>Ваш ряд:</h3>
            <div style={styles.resultsContainer}>
                <div style={styles.squaresRow}>
                    {squaresList.map((num, index) => (
                        <div
                            key={index}
                            style={{
                                ...styles.squareBase,
                                ...(num === 1 ? styles.greenSquare : styles.yellowSquare)
                            }}
                        />
                    ))}
                    {squaresList.length === 0 && (
                        <p style={{ color: '#6B7280' }}>Поки що немає квадратів...</p>
                    )}
                </div>
            </div>
        </div>
    );
};
