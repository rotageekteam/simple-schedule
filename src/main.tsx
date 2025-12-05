import * as ReactDOM from "react-dom/client";
import { Schedule } from "./Schedule";

export const workers = [
  {
    id: 1,
    name: "Dave",
    role: "Frontend development"
  },
  {
    id: 2,
    name: "Lewis",
    role: "Backend development"
  },
  {
    id: 3,
    name: "Flasum",
    role: "Putting out fires"
  }
];

export const shifts = [
  {
    id: 10,
    workerId: 1,
    date: "2022-02-02"
  },
  {
    id: 11,
    workerId: 2,
    date: "2022-02-03"
  },
  {
    id: 12,
    workerId: 3,
    date: "2022-02-04"
  },
  {
    id: 13,
    workerId: 3,
    date: "2022-02-04"
  }
];

export const daysOfWeek = ["2022-02-01", "2022-02-02", "2022-02-03", "2022-02-04"];

export const workerService = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(workers), 500);
  });
};

export const shiftService = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(shifts), 1500);
  });
};

const rootElement = document.getElementById("root");

ReactDOM.createRoot(rootElement!).render(<Schedule />);
