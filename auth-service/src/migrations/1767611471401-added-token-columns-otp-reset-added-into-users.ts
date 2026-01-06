import { MigrationInterface, QueryRunner } from "typeorm";

export class AddedTokenColumnsOtpResetAddedIntoUsers1767611471401 implements MigrationInterface {
    name = 'AddedTokenColumnsOtpResetAddedIntoUsers1767611471401'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" ADD "otp_token" character varying`);
        await queryRunner.query(`ALTER TABLE "user" ADD "otp_token_expire_at" TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE "user" ADD "reset_token" character varying`);
        await queryRunner.query(`ALTER TABLE "user" ADD "reset_token_expire_at" TIMESTAMP`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "reset_token_expire_at"`);
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "reset_token"`);
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "otp_token_expire_at"`);
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "otp_token"`);
    }

}
