import { ConfigService } from "@nestjs/config";
import { JwtModule, JwtModuleOptions } from "@nestjs/jwt";


export async function jwtConfig(
    configService: ConfigService,
): Promise<JwtModuleOptions> {
    return {
        secret: configService.getOrThrow<string>('JWT_SECRET'),
        signOptions: {
            algorithm: 'HS256',
        },
        verifyOptions: {
            algorithms: ['HS256'],
            ignoreExpiration: false,
        },
    };
}