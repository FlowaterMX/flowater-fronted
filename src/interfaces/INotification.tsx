export interface INotification {
    id: number;
    type: string;
    is_read: boolean;
    message: string;
    start_time: string;
    end_time: string;
}