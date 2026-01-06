import { MigrationInterface, QueryRunner } from "typeorm";

export class AddedTokenDatatypeChangeIntoUsers1767609824357 implements MigrationInterface {
    name = 'AddedTokenDatatypeChangeIntoUsers1767609824357'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "token"`);
        await queryRunner.query(`ALTER TABLE "user" ADD "token" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "token"`);
        await queryRunner.query(`ALTER TABLE "user" ADD "token" integer`);
    }

}
