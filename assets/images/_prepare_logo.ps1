$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

$src = "C:\Users\02720214159\.cursor\projects\c-Users-02720214159-Desktop-site-jmbike\assets\IMG-20261230-WA0132-d75edf01-4337-4ae6-9b52-02d6ba660eca.jpg"
$logoJpg = "C:\Users\02720214159\Desktop\site-jmbike\assets\images\logo.jpg"
$logoPng = "C:\Users\02720214159\Desktop\site-jmbike\assets\images\logo.png"
$faviconPng = "C:\Users\02720214159\Desktop\site-jmbike\assets\icons\favicon.png"
$applePng = "C:\Users\02720214159\Desktop\site-jmbike\assets\icons\apple-touch-icon.png"

Copy-Item -LiteralPath $src -Destination $logoJpg -Force

$code = @"
using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;

public static class LogoPrep {
    static int Clamp(int v) { return v < 0 ? 0 : (v > 255 ? 255 : v); }

    static bool IsGreen(byte r, byte g, byte b) {
        return g > r + 20 && g > b + 15 && g > 70;
    }

    static bool IsYellow(byte r, byte g, byte b) {
        return r > 180 && g > 120 && b < 100 && g > b + 40 && r > b + 80 && !IsGreen(r, g, b);
    }

    static bool IsWhite(byte r, byte g, byte b) {
        return r >= 245 && g >= 245 && b >= 245;
    }

    static bool IsBlack(byte r, byte g, byte b) {
        return r < 48 && g < 48 && b < 48;
    }

    static bool IsGray(byte r, byte g, byte b) {
        int max = Math.Max(r, Math.Max(g, b));
        int min = Math.Min(r, Math.Min(g, b));
        return (max - min) <= 28;
    }

    public static void MakeTransparentLogo(string srcPath, string destPath) {
        using (var src = new Bitmap(srcPath)) {
            int w = src.Width, h = src.Height;
            var srcData = src.LockBits(new Rectangle(0, 0, w, h), ImageLockMode.ReadOnly, PixelFormat.Format24bppRgb);
            int srcStride = srcData.Stride;
            byte[] srcBuf = new byte[srcStride * h];
            Marshal.Copy(srcData.Scan0, srcBuf, 0, srcBuf.Length);
            src.UnlockBits(srcData);

            byte[] argb = new byte[w * h * 4];
            int minX = w, minY = h, maxX = -1, maxY = -1;

            for (int y = 0; y < h; y++) {
                int row = y * srcStride;
                for (int x = 0; x < w; x++) {
                    int si = row + x * 3;
                    byte b = srcBuf[si];
                    byte g = srcBuf[si + 1];
                    byte r = srcBuf[si + 2];
                    int minc = Math.Min(r, Math.Min(g, b));
                    byte a, or, og, ob;
                    if (minc >= 248) {
                        a = 0; or = 0; og = 0; ob = 0;
                    } else {
                        int alpha = 255 - minc;
                        a = (byte)alpha;
                        or = (byte)Clamp((int)Math.Round((r - minc) * 255.0 / alpha));
                        og = (byte)Clamp((int)Math.Round((g - minc) * 255.0 / alpha));
                        ob = (byte)Clamp((int)Math.Round((b - minc) * 255.0 / alpha));
                    }
                    int di = (y * w + x) * 4;
                    argb[di] = ob;
                    argb[di + 1] = og;
                    argb[di + 2] = or;
                    argb[di + 3] = a;
                    if (a > 12) {
                        if (x < minX) minX = x;
                        if (y < minY) minY = y;
                        if (x > maxX) maxX = x;
                        if (y > maxY) maxY = y;
                    }
                }
            }

            int pad = 2;
            minX = Math.Max(0, minX - pad);
            minY = Math.Max(0, minY - pad);
            maxX = Math.Min(w - 1, maxX + pad);
            maxY = Math.Min(h - 1, maxY + pad);
            int cw = maxX - minX + 1;
            int ch = maxY - minY + 1;

            using (var dst = new Bitmap(cw, ch, PixelFormat.Format32bppArgb)) {
                var dstData = dst.LockBits(new Rectangle(0, 0, cw, ch), ImageLockMode.WriteOnly, PixelFormat.Format32bppArgb);
                int dstStride = dstData.Stride;
                byte[] dstBuf = new byte[dstStride * ch];
                for (int y = 0; y < ch; y++) {
                    for (int x = 0; x < cw; x++) {
                        int si = ((minY + y) * w + (minX + x)) * 4;
                        int di = y * dstStride + x * 4;
                        dstBuf[di] = argb[si];
                        dstBuf[di + 1] = argb[si + 1];
                        dstBuf[di + 2] = argb[si + 2];
                        dstBuf[di + 3] = argb[si + 3];
                    }
                }
                Marshal.Copy(dstBuf, 0, dstData.Scan0, dstBuf.Length);
                dst.UnlockBits(dstData);
                dst.Save(destPath, ImageFormat.Png);
            }
        }
    }

    public static void MakeIcon(string srcPath, string destPath, int size) {
        using (var src = new Bitmap(srcPath)) {
            int w = src.Width, h = src.Height;
            var srcData = src.LockBits(new Rectangle(0, 0, w, h), ImageLockMode.ReadOnly, PixelFormat.Format24bppRgb);
            int stride = srcData.Stride;
            byte[] buf = new byte[stride * h];
            Marshal.Copy(srcData.Scan0, buf, 0, buf.Length);
            src.UnlockBits(srcData);

            int yMinX = w, yMinY = h, yMaxX = 0, yMaxY = 0;
            int kMinX = w, kMinY = h, kMaxX = 0, kMaxY = 0;
            for (int y = 0; y < h; y++) {
                int row = y * stride;
                for (int x = 0; x < w; x++) {
                    int i = row + x * 3;
                    byte b = buf[i], g = buf[i + 1], r = buf[i + 2];
                    if (r >= 230 && g >= 170 && g <= 220 && b <= 40) {
                        if (x < yMinX) yMinX = x; if (y < yMinY) yMinY = y;
                        if (x > yMaxX) yMaxX = x; if (y > yMaxY) yMaxY = y;
                    }
                    if (IsBlack(r, g, b)) {
                        if (x < kMinX) kMinX = x; if (y < kMinY) kMinY = y;
                        if (x > kMaxX) kMaxX = x; if (y > kMaxY) kMaxY = y;
                    }
                }
            }

            double cx = (yMinX + yMaxX) / 2.0;
            double cy = (yMinY + yMaxY) / 2.0;
            double radius = Math.Max(yMaxX - yMinX, yMaxY - yMinY) / 2.0 + 1.5;

            int minX = Math.Min(yMinX, kMinX) - 4;
            int minY = Math.Min(yMinY, kMinY) - 4;
            int maxX = Math.Max(yMaxX, kMaxX) + 4;
            int maxY = Math.Max(yMaxY, kMaxY) + 4;
            minX = Math.Max(0, minX); minY = Math.Max(0, minY);
            maxX = Math.Min(w - 1, maxX); maxY = Math.Min(h - 1, maxY);
            int cw = maxX - minX + 1;
            int ch = maxY - minY + 1;

            using (var crop = new Bitmap(cw, ch, PixelFormat.Format32bppArgb)) {
                var cropData = crop.LockBits(new Rectangle(0, 0, cw, ch), ImageLockMode.WriteOnly, PixelFormat.Format32bppArgb);
                int cStride = cropData.Stride;
                byte[] cropBuf = new byte[cStride * ch];
                byte bgR = 0x07, bgG = 0x0a, bgB = 0x07;
                byte yelR = 254, yelG = 194, yelB = 2;

                for (int y = 0; y < ch; y++) {
                    int sy = minY + y;
                    int srow = sy * stride;
                    for (int x = 0; x < cw; x++) {
                        int sx = minX + x;
                        int si = srow + sx * 3;
                        byte b = buf[si], g = buf[si + 1], r = buf[si + 2];
                        double dx = sx - cx, dy = sy - cy;
                        double dist = Math.Sqrt(dx * dx + dy * dy);
                        bool inside = dist <= radius;
                        bool nearCircle = dist <= radius + 2.2;

                        byte or = bgR, og = bgG, ob = bgB, oa = 255;

                        bool black = IsBlack(r, g, b);
                        bool gray = IsGray(r, g, b);
                        bool white = IsWhite(r, g, b);
                        bool green = IsGreen(r, g, b);
                        bool yellow = IsYellow(r, g, b);

                        if (black) {
                            or = r; og = g; ob = b;
                        } else if (gray && !white) {
                            int avg = (r + g + b) / 3;
                            int alpha = 255 - avg;
                            or = (byte)((0 * alpha + bgR * (255 - alpha)) / 255);
                            og = (byte)((0 * alpha + bgG * (255 - alpha)) / 255);
                            ob = (byte)((0 * alpha + bgB * (255 - alpha)) / 255);
                            if (inside) {
                                or = (byte)((0 * alpha + yelR * (255 - alpha)) / 255);
                                og = (byte)((0 * alpha + yelG * (255 - alpha)) / 255);
                                ob = (byte)((0 * alpha + yelB * (255 - alpha)) / 255);
                            }
                        } else if (inside) {
                            if (yellow) {
                                or = r; og = g; ob = b;
                            } else if (green || white) {
                                or = yelR; og = yelG; ob = yelB;
                            } else {
                                // Mix of cyclist/yellow or text/yellow: keep dark cyclist tones, restore yellow otherwise.
                                int lum = (r * 30 + g * 59 + b * 11) / 100;
                                if (lum < 140 && r < 180 && !green) {
                                    or = r; og = g; ob = b;
                                } else {
                                    or = yelR; og = yelG; ob = yelB;
                                }
                            }
                        } else if (nearCircle && yellow) {
                            double t = Math.Max(0, Math.Min(1, (radius + 2.2 - dist) / 2.2));
                            or = (byte)Math.Round(yelR * t + bgR * (1 - t));
                            og = (byte)Math.Round(yelG * t + bgG * (1 - t));
                            ob = (byte)Math.Round(yelB * t + bgB * (1 - t));
                        } else if (nearCircle && !green && !white && r > 140 && g > 90 && b < 120) {
                            double t = Math.Max(0, Math.Min(1, (radius + 2.2 - dist) / 2.2));
                            or = (byte)Math.Round(r * t + bgR * (1 - t));
                            og = (byte)Math.Round(g * t + bgG * (1 - t));
                            ob = (byte)Math.Round(b * t + bgB * (1 - t));
                        }

                        int di = y * cStride + x * 4;
                        cropBuf[di] = ob;
                        cropBuf[di + 1] = og;
                        cropBuf[di + 2] = or;
                        cropBuf[di + 3] = oa;
                    }
                }
                Marshal.Copy(cropBuf, 0, cropData.Scan0, cropBuf.Length);
                crop.UnlockBits(cropData);

                using (var icon = new Bitmap(size, size, PixelFormat.Format32bppArgb))
                using (var gfx = Graphics.FromImage(icon)) {
                    gfx.Clear(Color.FromArgb(255, 0x07, 0x0a, 0x07));
                    gfx.InterpolationMode = InterpolationMode.HighQualityBicubic;
                    gfx.SmoothingMode = SmoothingMode.HighQuality;
                    gfx.PixelOffsetMode = PixelOffsetMode.HighQuality;
                    gfx.CompositingQuality = CompositingQuality.HighQuality;

                    int pad = Math.Max(6, size / 12);
                    int avail = size - pad * 2;
                    double scale = Math.Min(avail / (double)cw, avail / (double)ch);
                    int dw = Math.Max(1, (int)Math.Round(cw * scale));
                    int dh = Math.Max(1, (int)Math.Round(ch * scale));
                    int dx = (size - dw) / 2;
                    int dy = (size - dh) / 2;
                    gfx.DrawImage(crop, new Rectangle(dx, dy, dw, dh), new Rectangle(0, 0, cw, ch), GraphicsUnit.Pixel);
                    icon.Save(destPath, ImageFormat.Png);
                }
            }
        }
    }
}
"@

Add-Type -TypeDefinition $code -ReferencedAssemblies System.Drawing

[LogoPrep]::MakeTransparentLogo($src, $logoPng)
[LogoPrep]::MakeIcon($src, $faviconPng, 128)
[LogoPrep]::MakeIcon($src, $applePng, 180)

Write-Host "DONE"
Get-Item $logoJpg, $logoPng, $faviconPng, $applePng | Select-Object FullName, Length, Exists
