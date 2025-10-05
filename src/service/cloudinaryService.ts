import cloudinary from 'cloudinary';
import { UploadApiResponse } from 'cloudinary';
import multer from 'multer';

cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export class CloudinaryService {
  static async uploadImage(file: Express.Multer.File, folder: string = 'logos'): Promise<string> {
    try {
      const base64Image = `data:${file.mimetype};base64,${file.buffer.toString('base64')}`;

      const result: UploadApiResponse = await cloudinary.v2.uploader.upload(base64Image, {
        folder: folder,
        public_id: `${Date.now()}-${file.originalname}`,
        transformation: [
          { width: 300, height: 300, crop: 'fill' }, 
          { quality: 'auto' } 
        ]
      });

      return result.secure_url;
    } catch (error) {
      console.error('Erreur lors de l\'upload Cloudinary:', error);
      throw new Error('Impossible d\'uploader l\'image');
    }
  }

  static async deleteImage(publicId: string): Promise<void> {
    try {
      await cloudinary.v2.uploader.destroy(publicId);
    } catch (error) {
      console.error('Erreur lors de la suppression Cloudinary:', error);
      throw new Error('Impossible de supprimer l\'image');
    }
  }

  static extractPublicId(url: string): string | null {
    try {
      const parts = url.split('/');
      const filenameWithExt = parts[parts.length - 1];
      if (!filenameWithExt) return null;

      const filename = filenameWithExt.split('.')[0];
      const folder = parts[parts.length - 2];
      return `${folder}/${filename}`;
    } catch (error) {
      console.error('Erreur lors de l\'extraction du publicId:', error);
      return null;
    }
  }
}