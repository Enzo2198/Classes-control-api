import { Repository, SelectQueryBuilder } from "typeorm";
import { BaseEntity } from "@/modules/base/entities";
import { BaseServiceI, Role } from "@/share";
import { ClsService } from "nestjs-cls";
export declare abstract class BaseService<Entity extends BaseEntity, RequestI, ResponseI> implements BaseServiceI<any, any> {
    protected repository: Repository<Entity>;
    protected readonly cls: ClsService;
    protected constructor(repository: Repository<Entity>, cls: ClsService);
    protected getUserId(): number | null;
    protected getUserRole(): Role | null;
    protected getPublicColumns(): string[];
    protected getTableName(): string;
    protected handleSelect(): SelectQueryBuilder<Entity>;
    protected handleFind(query: SelectQueryBuilder<Entity>, condition: Partial<Record<keyof Entity, any>>): SelectQueryBuilder<Entity>;
    find(condition?: {}): Promise<ResponseI[]>;
    findOne(id: number): Promise<NonNullable<Awaited<ResponseI>>>;
    findOneBy(condition?: {}): Promise<NonNullable<Awaited<ResponseI>> | null>;
    create(data: RequestI): Promise<ResponseI>;
    updateOne(id: number, data: Partial<RequestI>): Promise<ResponseI>;
    softDelete(id: number): Promise<{
        msg: string;
    }>;
}
