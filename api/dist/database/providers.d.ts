import { DataSource } from 'typeorm';
export declare const databaseProviders: {
    provide: symbol;
    useFactory: () => Promise<DataSource>;
}[];
