import { MigrationInterface, QueryRunner } from "typeorm";

export class AddedTokenColumnIntoUsers1767609719949 implements MigrationInterface {
    name = 'AddedTokenColumnIntoUsers1767609719949'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" ADD "token" integer`);
        await queryRunner.query(`ALTER TABLE "user" ADD "token_expire_at" TIMESTAMP`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "token_expire_at"`);
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "token"`);
    }

}
