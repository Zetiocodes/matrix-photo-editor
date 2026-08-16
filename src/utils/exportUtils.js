import { renderCanvas } from './canvasRenderer';

/**
 * Export high-resolution rendered image as PNG
 */
export function exportImage(image, editingState, originalFilename = 'photo.jpg') {
  if (!image) return Promise.reject(new Error('No image loaded'));

  return new Promise((resolve, reject) => {
    try {
      const canvas = document.createElement('canvas');
      
      // Render full resolution
      renderCanvas(canvas, image, editingState, { isExport: true });

      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error('Failed to generate PNG blob'));
            return;
          }

          // Generate download filename
          const cleanName = originalFilename.replace(/\.[^/.]+$/, '');
          const filename = `frame_${cleanName}_${Date.now()}.png`;

          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = filename;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);

          setTimeout(() => {
            URL.revokeObjectURL(url);
          }, 1000);

          resolve(filename);
        },
        'image/png',
        1.0
      );
    } catch (err) {
      reject(err);
    }
  });
}
