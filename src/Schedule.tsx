import * as React from "react";
import { ScheduleUserRow } from "./ScheduleUserRow";
import { daysOfWeek, shiftService, workerService } from "./main";

export interface Worker {
  id: number;
  name: string;
  role: string;
}

export interface Shift {
  id: number;
  workerId: number;
  date: string;
}

export const Schedule: React.FC = () => {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const [scheduleHeight, setScheduleHeight] = React.useState<number | null>(null);
  const [workers, setWorkers] = React.useState<Worker[]>([]);
  const [shifts, setShifts] = React.useState<Shift[]>([]);
  const [loadTime, setLoadtime] = React.useState<number | null>(null);

  React.useEffect(() => {
    const fetchData = async () => {
      if (ref.current) {
        const bounds = ref.current.getBoundingClientRect();
        setScheduleHeight(bounds.height);
      }

      const t1 = performance.now();
      const workersResponse = (await workerService()) as any;
      const shiftsResponse = (await shiftService()) as any;
      const t2 = performance.now();

      setWorkers(workersResponse);
      setShifts(shiftsResponse);
      setLoadtime(t2 - t1);
    };

    fetchData();
  }, []);

  return (
    <div>
      <div>{`Schedule height: ${scheduleHeight}px`}</div>
      {loadTime && <div>{`Load time (ms): ${loadTime.toFixed(2)}`}</div>}
      <div ref={ref}>
        {workers.map((worker) => {
          return (
            <ScheduleUserRow
              key={worker.id}
              daysOfWeek={daysOfWeek}
              worker={worker}
              shifts={shifts}
            />
          );
        })}
      </div>
    </div>
  );
};

