import { useState } from "react";
import style from "./style.module.css";
import { createOccasionEntry } from "../../controllers/entry";
import dayjs from "dayjs";

const Timer = () => {
    const [occasion, setOccasion] = useState("");
    const [targetDate, setTargetDate] = useState<Date | null>(null);
    const [targetTime, setTargetTime] = useState("");

    const createOccasion = async () => {
        if (occasion && targetDate && targetTime) {
            await createOccasionEntry(
                occasion,
                targetDate.toISOString().slice(0, 10),
                targetTime
            );
        } else {
            alert("Please fill all fields");
        }
    };

    return (
        <div className={style.timerContainer}>
            <input
                type="text"
                placeholder="Enter the special occasion"
                className={style.occasionInput}
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
            />
            <div>
                <input
                    type="date"
                    value={
                        targetDate ? targetDate.toISOString().slice(0, 10) : ""
                    }
                    onChange={(e) =>
                        setTargetDate(
                            e.target.value ? new Date(e.target.value) : null
                        )
                    }
                />
                <input
                    type="time"
                    value={targetTime}
                    onChange={(e) => setTargetTime(e.target.value)}
                />
            </div>
            <button onClick={createOccasion}>Save Occasion</button>
            <p>{dayjs("2026-12-13").diff(dayjs(), "day")} days remaining</p>
        </div>
    );
};

export default Timer;
