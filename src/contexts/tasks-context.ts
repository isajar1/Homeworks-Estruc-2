import { createContext } from "react";
import type { TasksContextType } from "../types";

export const TasksContext = createContext<TasksContextType | null>(null);
