import { MigrationInterface, QueryRunner } from "typeorm";

export class AddedOtpColumnIntoUsers1767606594673 implements MigrationInterface {
    name = 'AddedOtpColumnIntoUsers1767606594673'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" ADD "opt" integer`);
        await queryRunner.query(`ALTER TABLE "user" ADD "otp_expire_at" TIMESTAMP`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "otp_expire_at"`);
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "opt"`);
    }

}
