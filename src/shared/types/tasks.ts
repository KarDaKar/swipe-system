export type TasksCategory = 'all' | 'daily' | 'unique';

export enum TaskStatus {
  DEFAULT,
  READY,
  COLLECTED,
}

export type TaskType = 'profile' | 'matching' | 'daily_bonus' | 'link_reward';

export interface ITask {
  id: number;
  title: string;
  progress: {
    current: number;
    required: number;
  };
  prize: number;
  status: TaskStatus;
  actionUrl: string;
  type: TaskType;
  linkUrl?: string;
  logo?: string;
  awardsType: 'coins' | 'vip' | 'ultra' | 'likes';
  awardsCount: number;
}
