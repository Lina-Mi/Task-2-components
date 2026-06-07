import styles from "./app.module.css";
import data from "./data.json";
import { useState } from "react";

export const App = () => {
    const [steps, setSteps] = useState(data);
    const [activeIndex, setActiveIndex] = useState(0);

    const handlePrevious = () => {
        if (activeIndex > 0) {
            setActiveIndex(activeIndex - 1);
        }
    };

    const handleNext = () => {
        if (activeIndex < steps.length - 1) {
            setActiveIndex(activeIndex + 1);
        }
    };

    const handleReset = () => {
        setActiveIndex(0);
    };

    const isFirstStep = activeIndex === 0;
    const isLastStep = activeIndex === steps.length - 1;

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h1>Инструкция по готовке пельменей</h1>
                <div className={styles.steps}>
                    <div className={styles["steps-content"]}>
                        {steps[activeIndex].content}
                    </div>
                    <ul className={styles["steps-list"]}>
                        {steps.map((step, index) => (
                            <li
                                key={index}
                                className={`
               ${styles["steps-item"]}
               ${index <= activeIndex ? styles.done : ""}
               ${index === activeIndex ? styles.active : ""}
              `}
                            >
                                <button
                                    className={styles["steps-item-button"]}
                                    onClick={() => setActiveIndex(index)}
                                >
                                    {" "}
                                    {index + 1}
                                </button>{" "}
                                {step.title}
                            </li>
                        ))}
                    </ul>
                    <div className={styles["buttons-container"]}>
                        <button
                            className={styles.button}
                            onClick={handlePrevious}
                            disabled={isFirstStep}
                        >
                            Назад
                        </button>
                        <button
                            className={styles.button}
                            onClick={handleNext}
                            disabled={isLastStep}
                        >
                            Далее
                        </button>
                        <button className={styles.button} onClick={handleReset}>
                            Начать сначала
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
