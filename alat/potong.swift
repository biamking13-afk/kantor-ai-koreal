// Memotong latar foto produk memakai Vision bawaan macOS: potong masuk.jpg keluar.png
import Foundation; import Vision; import CoreVideo; import CoreImage; import ImageIO; import UniformTypeIdentifiers
let a = CommandLine.arguments
func henti(_ s: String) -> Never { FileHandle.standardError.write((s + "\n").data(using: .utf8)!); exit(1) }
guard a.count == 3, let ci = CIImage(contentsOf: URL(fileURLWithPath: a[1]), options: [.applyOrientationProperty: true]) else { henti("pakai: potong foto.jpg hasil.png") }
do {
  let h = VNImageRequestHandler(ciImage: ci), r = VNGenerateForegroundInstanceMaskRequest(); try h.perform([r])
  guard let o = r.results?.first, !o.allInstances.isEmpty else { henti("produknya tidak terlihat jelas di foto ini") }
  let b = try o.generateMaskedImage(ofInstances: o.allInstances, from: h, croppedToInstancesExtent: true), k = CIImage(cvPixelBuffer: b)
  let c = CIContext(), g = c.createCGImage(k, from: k.extent)!, d = CGImageDestinationCreateWithURL(URL(fileURLWithPath: a[2]) as CFURL, UTType.png.identifier as CFString, 1, nil)!
  CGImageDestinationAddImage(d, g, nil); guard CGImageDestinationFinalize(d) else { henti("gagal menyimpan") }; 
  let m = try o.generateScaledMaskForImage(forInstances: o.allInstances, from: h); CVPixelBufferLockBaseAddress(m, .readOnly); defer { CVPixelBufferUnlockBaseAddress(m, .readOnly) } // letak produk di foto aslinya, untuk desain
  let w = CVPixelBufferGetWidth(m), t = CVPixelBufferGetHeight(m), s = CVPixelBufferGetBytesPerRow(m) / 4, p = CVPixelBufferGetBaseAddress(m)!.assumingMemoryBound(to: Float32.self)
  var x0 = w, y0 = t, x1 = 0, y1 = 0; for y in 0..<t { for x in 0..<w where p[y * s + x] > 0.5 { x0 = min(x0, x); x1 = max(x1, x + 1); y0 = min(y0, y); y1 = max(y1, y + 1) } }
  print("\(g.width)x\(g.height) \(w)x\(t) \(x0) \(y0) \(x1) \(y1)")
} catch { henti("gagal memotong: \(error.localizedDescription)") }
