/* =========================================================
   Sangli Property Hub - Client-Side Auto Image Compressor
   Compresses large mobile photos (5-10MB) down to ~100-150KB
   ========================================================= */

window.SPH_IMG = {
  /**
   * Compress an image File to JPEG DataURL & Blob (~100-150KB)
   * @param {File} file
   * @param {Object} opts { maxWidth, maxSizeKB, quality }
   */
  compressImage(file, opts = {}) {
    const maxWidth = opts.maxWidth || 1200;
    const maxSizeKB = opts.maxSizeKB || 150;
    const initialQuality = opts.quality || 0.78;

    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith("image/")) {
        reject(new Error("कृपया फक्त JPG, PNG किंवा WEBP फोटो निवडा."));
        return;
      }

      if (file.size > 12 * 1024 * 1024) {
        reject(new Error("फोटो 12 MB पेक्षा मोठा आहे. कृपया लहान फोटो निवडा."));
        return;
      }

      const reader = new FileReader();
      reader.onerror = () => reject(new Error("फोटो वाचताना त्रुटी आली."));
      reader.onload = (e) => {
        const img = new Image();
        img.onerror = () => reject(new Error("अवैध इमेज फाईल."));
        img.onload = () => {
          let width = img.width;
          let height = img.height;

          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }

          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#FFFFFF";
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);

          let quality = initialQuality;
          let dataUrl = canvas.toDataURL("image/jpeg", quality);

          // Reduce quality iteratively until under maxSizeKB (floor 0.42)
          while ((dataUrl.length * 0.75) / 1024 > maxSizeKB && quality > 0.42) {
            quality -= 0.08;
            dataUrl = canvas.toDataURL("image/jpeg", quality);
          }

          const finalKB = Math.round((dataUrl.length * 0.75) / 1024);
          const origKB = Math.round(file.size / 1024);

          canvas.toBlob(
            (blob) => {
              resolve({
                dataUrl,
                blob,
                originalKB: origKB,
                compressedKB: finalKB,
                width,
                height
              });
            },
            "image/jpeg",
            quality
          );
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    });
  },

  /**
   * Validate Private Document (PDF / Image up to 3MB)
   */
  validatePrivateDoc(file) {
    const allowed = ["application/pdf", "image/jpeg", "image/png", "image/webp"];
    if (!file || !allowed.includes(file.type)) {
      return { ok: false, msg: "फक्त PDF, JPG किंवा PNG कागदपत्र अपलोड करा." };
    }
    if (file.size > 3 * 1024 * 1024) {
      return { ok: false, msg: "कागदपत्राची साईज 3 MB पेक्षा कमी असावी." };
    }
    return { ok: true, msg: "कागदपत्र सुरक्षित अपलोडसाठी तयार आहे." };
  }
};
