import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ImageKit } from '@imagekit/nodejs';

@Injectable()
export class UploadService {
  private imagekit: ImageKit;
  private publicKey: string;
  private urlEndpoint: string;

  constructor(private configService: ConfigService) {
    this.publicKey = this.configService.get<string>('IMAGEKIT_PUBLIC_KEY') || '';
    this.urlEndpoint = this.configService.get<string>('IMAGEKIT_URL_ENDPOINT') || '';

    this.imagekit = new ImageKit({
      privateKey: this.configService.get<string>('IMAGEKIT_PRIVATE_KEY'),
    });
  }

  getAuthenticationParameters() {
    const authParams = this.imagekit.helper.getAuthenticationParameters();
    return {
      ...authParams,
      publicKey: this.publicKey,
      urlEndpoint: this.urlEndpoint,
    };
  }

  async uploadFile(file: Buffer, fileName: string, folder: string = 'dishes') {
    const result = await this.imagekit.files.upload({
      file: file.toString('base64'),
      fileName,
      folder: `/${folder}`,
    });
    return result;
  }

  async deleteFile(fileId: string) {
    await this.imagekit.files.delete(fileId);
  }
}
