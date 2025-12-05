import * as React from "react";
import type { Shift, Worker } from "./Schedule";
import { styles } from "./utils";

interface Props {
  daysOfWeek: string[];
  worker: Worker;
  shifts: Shift[];
}

export const ScheduleUserRow: React.FC<Props> = ({
  daysOfWeek,
  worker,
  shifts
}) => {
  return (
    <div style={styles.workerRow}>
      <div style={styles.workerName}>{worker.name}</div>
      {daysOfWeek.map((dayOfWeek) => {
        const shiftsForWorkerOnDay = shifts.filter(
          (shift) => shift.date === dayOfWeek && shift.workerId === worker.id
        );

        return (
          <div key={dayOfWeek} style={styles.dayDate}>
            <div>{dayOfWeek}</div>
            {shiftsForWorkerOnDay.map((shift) => {
              return <div key={shift.id}>
                <div>*SHIFT*</div>
              </div>
            })}
          </div>
        );
      })}
    </div>
  );
};

