export interface IAlert {
    id?: number,
    //type: string,
    //is_read: boolean,
    message: string,
    //start_time: Date,
    //end_time: Date
    type: 'danger' | 'ok'
}