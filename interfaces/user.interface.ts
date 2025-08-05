
export type IUser = {
    userId: string;
    firstName?: string;
    lastName?: string;
    email: string;
    weightPreferenceUnit?: 'lbs' | 'kg';
    password?: string;
    lastTimeUsed?: Date;
    steps?: number;
  }