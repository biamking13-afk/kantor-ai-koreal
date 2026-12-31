// Memotong latar foto produk memakai Vision bawaan macOS: potong masuk.jpg keluar.png
import Foundation; import Vision; import CoreImage; import ImageIO; import UniformTypeIdentifiers
let a = CommandLine.arguments
func henti(_ s: String) -> Never { FileHandle.standardError.write((s + "\n").data(using: .utf8)!); exit(1) }
guard a.count == 3, let ci = CIImage(contentsOf: URL(fileURLWithPath: a[1]), options: [.applyOrientationProperty: true]) else { henti("pakai: potong foto.jpg hasil.png") }
do {
  let h = VNImageRequestHandler(ciImage: ci), r = VNGenerateForegroundInstanceMaskRequest(); try h.perform([r])
  guard let o = r.results?.first, !o.allInstances.isEmpty else { henti("produknya tidak terlihat jelas di foto ini") }
  let b = try o.generateMaskedImage(ofInstances: o.allInstances, from: h, croppedToInstancesExtent: true), k = CIImage(cvPixelBuffer: b)
  let c = CIContext(), g = c.createCGImage(k, from: k.extent)!, d = CGImageDestinationCreateWithURL(URL(fileURLWithPath: a[2]) as CFURL, UTType.png.identifier as CFString, 1, nil)!
  CGImageDestinationAddImage(d, g, nil); guard CGImageDestinationFinalize(d) else { henti("gagal menyimpan") }; print("\(g.width)x\(g.height)")
} catch { henti("gagal memotong: \(error.localizedDescription)") }
